'use strict';
const path = require('node:path');
const fs = require('node:fs');
const { execFileSync } = require('node:child_process');
const { ACTIONS, runControl, chooseFonts } = require('./bridge.cjs');
const { eligible } = require('./desktop-bridge.cjs');
const WORLD = 'RastaClaudeReading';
const BINDING = 'rastaClaudeRequest';

// The signed host loads this only after its owner enables the official debugger.
async function install(electron, config, source) {
    if (config.target !== 'claude' || !path.isAbsolute(config.app) || !path.isAbsolute(config.runtime)
        || fs.realpathSync(process.execPath) !== fs.realpathSync(path.join(config.app, 'Contents/MacOS/Claude')))
        throw Error('Invalid Claude connection.');
    const adapter = config.desktopAdapter;
    if (!/^\.vite\/build\/index\.chunk-[\w-]+\.js$/.test(adapter?.registryModule || '') || !/^[\w$]+$/.test(adapter?.registryExport || ''))
        throw Error('Claude needs a compatible view adapter.');
    const stateKey = Symbol.for('dev.rasta.claude.inspector');
    if (globalThis[stateKey]?.runtime === config.runtime) return { attached: true, reused: true };
    await globalThis[stateKey]?.dispose();
    const sessions = new Map();
    let closing = false;
    function registry() {
        return require.cache[path.join(config.app, 'Contents/Resources/app.asar', adapter.registryModule)]?.exports?.[adapter.registryExport];
    }
    function trusted(contents) {
        return !contents.isDestroyed() && eligible(contents, contents.mainFrame, config, { BrowserWindow: electron.BrowserWindow, registry: registry() });
    }
    async function attach(contents) {
        if (closing || sessions.has(contents.id) || !trusted(contents)) return;
        const debug = contents.debugger;
        if (debug.isAttached()) return; // Never take over another debugging session.
        debug.attach('1.3');
        const state = { contents, contexts: new Set(), frame: null, requests: 0, detached: false };
        sessions.set(contents.id, state);
        async function send(method, params = {}) { return debug.sendCommand(method, params); }
        async function answer(params) {
            if (closing || !trusted(contents) || params.name !== BINDING || !state.contexts.has(params.executionContextId)
                || typeof params.payload !== 'string' || params.payload.length > 3 * 1024 * 1024 || state.requests >= 12) return;
            let request; try { request = JSON.parse(params.payload); } catch { return; }
            const { id, action, input } = request;
            if (!Number.isSafeInteger(id) || id < 0 || (!ACTIONS.has(action) && action !== 'font-choose')) return;
            const location = await send('Runtime.evaluate', { contextId: params.executionContextId, expression: 'location.href', returnByValue: true });
            if (!trusted(contents) || location.result?.value !== contents.mainFrame.url || !state.contexts.has(params.executionContextId)) return;
            state.requests++;
            let result;
            try {
                const value = action === 'font-choose'
                    ? await chooseFonts(electron.dialog, contents, electron.BrowserWindow.fromWebContents(contents))
                    : await runControl(config, action, input);
                result = { ok: true, value };
            } catch { result = { ok: false, error: 'Rasta could not complete this action. Try again in Library.' }; }
            finally { state.requests--; }
            if (trusted(contents) && state.contexts.has(params.executionContextId))
                await send('Runtime.evaluate', { contextId: params.executionContextId, expression: `window.rastaLauncherReply(${id},${JSON.stringify(result)})` });
        }
        const listener = (_event, method, params) => {
            if (method === 'Runtime.executionContextCreated' && params.context.name === WORLD
                && params.context.auxData?.frameId === state.frame) state.contexts.add(params.context.id);
            if (method === 'Runtime.executionContextDestroyed') state.contexts.delete(params.executionContextId);
            if (method === 'Runtime.executionContextsCleared') state.contexts.clear();
            if (method === 'Page.frameNavigated' && !params.frame.parentId) state.frame = params.frame.id;
            if (method === 'Runtime.bindingCalled') answer(params).catch(() => {});
        };
        debug.on('message', listener);
        debug.once('detach', () => { state.detached = true; sessions.delete(contents.id); debug.removeListener('message', listener); });
        try {
            await send('Page.enable');
            const { frameTree } = await send('Page.getFrameTree'); state.frame = frameTree.frame.id;
            await send('Runtime.enable');
            await send('Runtime.addBinding', { name: BINDING, executionContextName: WORLD });
            const script = await send('Page.addScriptToEvaluateOnNewDocument', { source, worldName: WORLD, runImmediately: true });
            state.script = script.identifier;
        } catch (error) { sessions.delete(contents.id); debug.removeListener('message', listener); if (!state.detached) debug.detach(); throw error; }
    }
    async function scan() {
        const contents = registry()?.mainView?.webContents;
        if (contents && trusted(contents)) await attach(contents);
    }
    const timer = setInterval(() => {
        if (!fs.existsSync(path.join(config.runtime, 'node'))) { dispose().catch(() => {}); return; }
        scan().catch(() => {});
    }, 1200);
    timer.unref();
    const marker = path.join(config.runtime, 'claude-bridge.json');
    const dispose = async () => {
        closing = true; clearInterval(timer);
        for (const state of sessions.values()) if (!state.detached && !state.contents.isDestroyed()) {
            const debug = state.contents.debugger;
            try {
                for (const contextId of state.contexts) await debug.sendCommand('Runtime.evaluate', {
                    contextId, expression: 'window.__rastaPro?.dispose();delete window.rastaNative;delete window.rastaLauncherReply;',
                });
                if (state.script) await debug.sendCommand('Page.removeScriptToEvaluateOnNewDocument', { identifier: state.script });
                await debug.sendCommand('Runtime.removeBinding', { name: BINDING });
                debug.detach();
            } catch { /* A destroyed renderer has already released its connection. */ }
        }
        try { fs.unlinkSync(marker); } catch {}
        sessions.clear(); delete globalThis[stateKey];
    };
    globalThis[stateKey] = { dispose, runtime: config.runtime };
    try {
        await scan();
        fs.writeFileSync(marker, JSON.stringify({ schema: 1, pid: process.pid,
            startedAt: execFileSync('/bin/ps', ['-p', String(process.pid), '-o', 'lstart='], { encoding: 'utf8' }).trim() }), { mode: 0o600 });
    } catch (error) { await dispose(); throw error; }
    return { attached: sessions.size > 0, waitingForChat: sessions.size === 0 };
}
module.exports = { install };
