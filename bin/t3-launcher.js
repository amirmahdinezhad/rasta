import path from 'node:path';
import { realpathSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { spawn, execFile, execFileSync } from 'node:child_process';
import { once } from 'node:events';
import { promisify } from 'node:util';
import { targetDefinition } from './lib/targets.js';
import { isCodexRunning, verifyOfficialBundle } from './lib/codex-native.js';
import { hostCompatibility } from './lib/host-compatibility.js';
import { buildCodexPayload } from './lib/codex.js';
import { installedFonts } from './lib/gui-runtime.js';
import { t3LauncherReceipt, resolveLauncherHost } from './lib/t3-launcher-install.js';
import bridge from './host/bridge.cjs';

const world = 'RastaLauncherControls';
const binding = 'rastaLauncherRequest';
const maxFrame = 16 * 1024 * 1024;
const allowedActions = new Set(['status', 'check', 'ready', 'preferences', 'reading-save', 'font-select', 'font-remove', 'font-import', 'manager-open']);

// Match only the installed, app-owned chat document. Reject network pages and guests.
export function desktopSurface(href, target, archiveURL) {
    try {
        const url = new URL(href);
        if (url.username || url.password) return false;
        if (target === 'antigravity') return url.protocol === 'https:' && url.hostname === '127.0.0.1'
            && url.port !== '' && (url.pathname === '/' || /^\/c\/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}\/?$/i.test(url.pathname))
            && url.origin === archiveURL;
        if (url.port) return false;
        if (target === 'opencode') {
            const chat = /^\/server\/[A-Za-z0-9_-]+\/session\/ses_[A-Za-z0-9_-]+\/?$/.test(url.pathname);
            return url.protocol === 'oc:' && url.host === 'renderer' && (url.pathname === '/index.html' || chat);
        }
        if (url.protocol !== 'file:' || url.host || !archiveURL) return false;
        const documentURL = 'file://' + url.pathname;
        if (target === 'zcode') return documentURL === archiveURL + '/out/renderer/index.html' && url.searchParams.get('windowKind') !== 'update-status';
        return target === 'grokbot' && documentURL === archiveURL + '/dist/renderer/index.html';
    } catch { return false; }
}

const runProcess = promisify(execFile);

// The loopback backend must be the signed app's child, not another local server.
export async function ownsAntigravityHub(href, bundle, hostPid) {
    try {
        const url = new URL(href);
        if (!desktopSurface(href, 'antigravity', url.origin) || !Number.isSafeInteger(hostPid) || hostPid <= 1) return false;
        const { stdout: listeners } = await runProcess('/usr/sbin/lsof',
            ['-nP', '-t', '-iTCP:' + url.port, '-sTCP:LISTEN'], { timeout: 3000 });
        const pids = [...new Set(listeners.trim().split(/\s+/))];
        if (pids.length !== 1 || !/^\d+$/.test(pids[0])) return false;
        const { stdout } = await runProcess('/bin/ps', ['-p', pids[0], '-o', 'ppid=,comm='], { timeout: 3000 });
        const match = stdout.trim().match(/^(\d+)\s+(.+)$/);
        return Boolean(match && Number(match[1]) === hostPid
            && realpathSync(match[2]) === realpathSync(path.join(bundle.app, 'Contents/Resources/bin/language_server')));
    } catch { return false; }
}

export function rendererSource(payload, guard, binding = 'rastaLauncherRequest') {
    return `(() => {
        if (window !== window.top || !(${guard})(location.href) || window.rastaNative) return;
        const pending = new Map();
        let id = 0;
        const call = (action, input) => new Promise((resolve, reject) => {
            const requestId = ++id;
            const timer = setTimeout(() => { pending.delete(requestId); reject(Error('Rasta did not respond.')); }, 47000);
            pending.set(requestId, { resolve, reject, timer });
            window.${binding}(JSON.stringify({ id: requestId, action, input }));
        });
        window.rastaLauncherReply = (id, result) => {
            const request = pending.get(id);
            if (!request) return;
            clearTimeout(request.timer);
            pending.delete(id);
            if (result.ok) request.resolve(result.value);
            else request.reject(Error(result.error));
        };
        window.rastaNative = Object.freeze({
            status: () => call('status'), check: () => call('check'), preferences: () => call('preferences'),
            saveReading: (key, value, baseline) => call('reading-save', { key, value, baseline }),
            selectFont: id => call('font-select', { id }), removeFont: id => call('font-remove', { id }),
            importFont: (name, data) => call('font-import', { name, data }),
            ${binding === 'rastaClaudeRequest' ? "chooseFonts: () => call('font-choose')," : ''}
            openManager: view => call('manager-open', { view }),
        });
        const install = () => {
            ${payload}
            const confirm = () => {
                if (!document.querySelector('.artl-widget-trigger')) return false;
                call('ready').catch(() => {});
                return true;
            };
            if (confirm()) return;
            let attempts = 0;
            const timer = setInterval(() => {
                if (confirm() || ++attempts === 100) clearInterval(timer);
            }, 250);
        };
        if (document.readyState === 'loading') window.addEventListener('DOMContentLoaded', install, { once: true });
        else install();
    })()`;
}

// Chromium uses inherited file descriptors and NUL-delimited JSON. No socket is bound.
export function connectLauncher(input, output, onEvent) {
    const pending = new Map();
    let id = 0, buffer = '';
    const fail = error => {
        for (const request of pending.values()) { clearTimeout(request.timer); request.reject(error); }
        pending.clear();
    };
    input.on('error', fail);
    output.on('error', fail);
    output.on('close', () => fail(Error('The app closed its local connection.')));
    output.setEncoding('utf8');
    output.on('data', chunk => {
        buffer += chunk;
        try {
            let boundary;
            while ((boundary = buffer.indexOf('\0')) >= 0) {
                if (boundary > maxFrame) throw Error('Oversized launcher response.');
                const message = JSON.parse(buffer.slice(0, boundary));
                buffer = buffer.slice(boundary + 1);
                if (message.method) onEvent(message);
                else {
                    const request = pending.get(message.id);
                    if (!request) continue;
                    pending.delete(message.id);
                    clearTimeout(request.timer);
                    if (message.error) request.reject(Error('The app rejected a local renderer request.'));
                    else request.resolve(message.result);
                }
            }
            if (buffer.length > maxFrame) throw Error('Oversized launcher response.');
        } catch (error) { buffer = ''; fail(error); output.destroy(); }
    });
    return (method, params = {}, sessionId) => new Promise((resolve, reject) => {
        if (input.destroyed || output.destroyed) { reject(Error('The launcher connection has closed.')); return; }
        const requestId = ++id;
        const timer = setTimeout(() => { pending.delete(requestId); reject(Error('The app did not respond to the local launcher.')); }, 10000);
        pending.set(requestId, { resolve, reject, timer });
        input.write(JSON.stringify({ id: requestId, method, params, sessionId }) + '\0');
    });
}

export function attachT3Reading(input, output, payload, control) {
    return attachWindowReading(input, output, payload, control, 't3', '');
}

export async function attachWindowReading(input, output, payload, control, target, archiveURL, authorizeOrigin = async () => false) {
    const targets = new Set(), sessions = new Map();
    const builtIn = target === 'codex' || target === 't3';
    const eligible = (href, origin = archiveURL) => builtIn ? bridge.eligible(href, target) : desktopSurface(href, target, origin);
    const isHub = target === 'antigravity';
    const guard = builtIn
        ? `href => (${bridge.eligible.toString()})(href, ${JSON.stringify(target)})`
        : `href => (${desktopSurface.toString()})(href, ${JSON.stringify(target)}, ${JSON.stringify(archiveURL)})`;
    const source = rendererSource(payload, guard);
    const send = connectLauncher(input, output, event => {
        const { method, params, sessionId } = event;
        const session = sessions.get(sessionId);
        if (method === 'Target.targetCreated' || method === 'Target.targetInfoChanged') {
            attach(params.targetInfo).catch(() => {});
        } else if (method === 'Target.detachedFromTarget') {
            sessions.delete(params.sessionId);
        } else if (method === 'Target.targetDestroyed') {
            targets.delete(params.targetId);
        } else if (session && method === 'Runtime.executionContextCreated') {
            if (params.context.name === world && params.context.auxData?.frameId === session.frame)
                session.contexts.add(params.context.id);
        } else if (session && method === 'Runtime.executionContextDestroyed') {
            session.contexts.delete(params.executionContextId);
        } else if (session && method === 'Runtime.executionContextsCleared') {
            session.contexts.clear();
        } else if (session && method === 'Runtime.bindingCalled' && params.name === binding && session.contexts.has(params.executionContextId)) {
            answer(params, sessionId, session).catch(() => {});
        }
    });
    async function answer(params, sessionId, session) {
        if (params.payload.length > 3 * 1024 * 1024) return;
        const { id, action, input } = JSON.parse(params.payload);
        if (!Number.isSafeInteger(id) || !allowedActions.has(action)) return;
        const contextId = params.executionContextId;
        const location = await send('Runtime.evaluate', { contextId, expression: 'location.href', returnByValue: true }, sessionId);
        if (!session.contexts.has(contextId) || !eligible(location.result?.value, session.origin) || (isHub && !(await authorizeOrigin(location.result?.value)))) return;
        let value;
        try { value = { ok: true, value: await control(action, input) }; }
        catch { value = { ok: false, error: 'Rasta could not complete this action. Try again from Library.' }; }
        if (session.contexts.has(contextId)) await send('Runtime.evaluate', { contextId, expression: `window.rastaLauncherReply(${id},${JSON.stringify(value)})` }, sessionId);
    }
    async function attach(info) {
        const origin = isHub ? new URL(info.url || 'about:blank').origin : archiveURL;
        if (info.type !== 'page' || info.openerId || info.subtype || !eligible(info.url, origin) || targets.has(info.targetId)) return;
        if (isHub && !(await authorizeOrigin(info.url))) return;
        targets.add(info.targetId);
        let sessionId;
        try {
            ({ sessionId } = await send('Target.attachToTarget', { targetId: info.targetId, flatten: true }));
            await send('Page.enable', {}, sessionId);
            const { frameTree } = await send('Page.getFrameTree', {}, sessionId);
            if (isHub) {
                const native = await send('Runtime.evaluate', { expression: "Boolean(window.electronNative && window.nativeStorage && window.agent)", returnByValue: true }, sessionId);
                if (native.result?.value !== true) throw Error('The Hub native integration is unavailable.');
            }
            sessions.set(sessionId, { origin, frame: frameTree.frame.id, contexts: new Set() });
            await send('Runtime.enable', {}, sessionId);
            await send('Runtime.addBinding', { name: binding, executionContextName: world }, sessionId);
            const installedSource = isHub ? rendererSource(payload,
                `href => (${desktopSurface.toString()})(href, "antigravity", ${JSON.stringify(origin)})`) : source;
            await send('Page.addScriptToEvaluateOnNewDocument', { source: installedSource, worldName: world, runImmediately: true }, sessionId);
        } catch (error) {
            targets.delete(info.targetId);
            if (sessionId) { sessions.delete(sessionId); await send('Target.detachFromTarget', { sessionId }).catch(() => {}); }
            throw error;
        }
    }
    await send('Target.setDiscoverTargets', { discover: true });
    const { targetInfos } = await send('Target.getTargets');
    await Promise.all(targetInfos.map(attach));
}

async function main(app) {
    const target = process.env.ARTL_TARGET || 't3';
    const name = targetDefinition(target).name;
    const bundle = resolveLauncherHost(target, app);
    const receipt = bundle && t3LauncherReceipt(bundle);
    const runtime = fileURLToPath(new URL('../', import.meta.url)).replace(/\/$/, '');
    if (!receipt || realpathSync(receipt.runtime) !== realpathSync(runtime)) throw Error(`Prepare the ${name} launcher again from Rasta Library.`);
    try { verifyOfficialBundle(bundle); }
    catch { throw Error('The publisher signature could not be verified. Prepare the connection again in Rasta Library.'); }
    if (isCodexRunning(bundle)) throw Error(`${name} is already running. Quit it, then open ${name} with Rasta again.`);
    const compatibility = hostCompatibility(bundle, { launcherTarget: target });
    if (!compatibility.compatible) {
        if (target === 't3' || target === 'codex')
            throw Error(`${name} needs a compatible Rasta connection. Open Rasta Library and check for updates.`);
        execFileSync('/usr/bin/open', [bundle.app]);
        throw Error(`${name} opened normally. This version needs a compatible Rasta connection.`);
    }
    const payload = buildCodexPayload(installedFonts(), { target, binaryFonts: true });
    const child = spawn(bundle.executable, ['--remote-debugging-pipe'], { stdio: ['ignore', 'ignore', 'ignore', 'pipe', 'pipe'] });
    const exited = once(child, 'exit');
    const exitCode = exited.then(([code]) => code);
    await Promise.race([attachWindowReading(child.stdio[3], child.stdio[4], payload, (action, data) => bridge.runControl(receipt, action, data), target, pathToFileURL(bundle.archive).href, href => ownsAntigravityHub(href, bundle, child.pid)), exitCode]);
    if (await exitCode) throw Error(`${name} stopped unexpectedly.`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) main(process.argv[2]).catch(error => {
    console.error(error.message);
    process.exitCode = 1;
});
