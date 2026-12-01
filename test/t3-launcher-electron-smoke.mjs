import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createRequire } from 'node:module';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { pathToFileURL } from 'node:url';
import { buildCodexPayload } from '../bin/lib/codex.js';
import { attachWindowReading, desktopSurface } from '../bin/t3-launcher.js';

function fixture(root, html, entry, excluded) {
    const { app, BrowserWindow, protocol } = require('electron');
    const assert = require('node:assert/strict');
    const path = require('node:path');
    const { setTimeout: pause } = require('node:timers/promises');
    const scheme = new URL(entry).protocol.slice(0, -1);
    if (!['file', 'https'].includes(scheme)) protocol.registerSchemesAsPrivileged([{ scheme, privileges: { standard: true, secure: true } }]);
    app.setPath('userData', path.join(root, 'profile'));
    app.dock?.hide();
    app.whenReady().then(async () => {
        if (scheme !== 'file') protocol.handle(scheme, () => new Response(html, { headers: {
            'content-type': 'text/html; charset=utf-8',
            'content-security-policy': "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; font-src 'self'",
        } }));
        const preload = path.join(root, 'preload.cjs');
        require('node:fs').writeFileSync(preload, "const {contextBridge}=require('electron');for(const key of ['electronNative','nativeStorage','agent'])contextBridge.exposeInMainWorld(key, {});");
        const window = new BrowserWindow({ show: false, webPreferences: { sandbox: true, contextIsolation: true, preload } });
        const evaluate = source => window.webContents.executeJavaScript(source, true);
        await window.loadURL(entry);
        const check = async () => {
            const visibleTrigger = "!!document.querySelector('.artl-widget-container:not([hidden]) .artl-widget-trigger[data-panel]:not([hidden])')";
            for (let attempt = 0; attempt < 120 && !(await evaluate(visibleTrigger)); attempt++) await pause(50);
            assert.equal(await evaluate(visibleTrigger), true, 'The chat must expose a visible Rasta control.');
            assert.equal(await evaluate("getComputedStyle(document.querySelector('.chat-markdown p')).direction"), 'rtl');
            assert.equal(await evaluate("getComputedStyle(document.querySelector('pre')).direction"), 'ltr');
            assert.equal(await evaluate('typeof window.rastaNative'), 'undefined');
            await evaluate("document.querySelector('.artl-widget-trigger').click()");
            for (let attempt = 0; attempt < 100; attempt++) {
                if (await evaluate("!!document.querySelector('.artl-widget-container div').shadowRoot?.querySelector('[role=dialog]')")) return;
                await pause(30);
            }
            throw Error('The shared reading panel did not open.');
        };
        await check();
        if (scheme === 'https') await evaluate("history.pushState({}, '', '/c/695aa039-e304-4752-b314-6fb5827c3cfc?project=outside-of-project')");
        const shadow = "document.querySelector('.artl-widget-container div').shadowRoot";
        await evaluate(shadow + ".querySelector('[role=switch]').click()");
        for (let n=0;n<100 && await evaluate("document.querySelector('.artl-widget-trigger').dataset.active") !== 'false';n++) await pause(30);
        assert.equal(await evaluate("document.querySelector('.artl-widget-trigger').dataset.active"), 'false', 'Reading actions must update the host');
        await evaluate(shadow + ".querySelector('[role=switch]').click()");
        for (let n=0;n<100 && await evaluate("document.querySelector('.artl-widget-trigger').dataset.active") !== 'true';n++) await pause(30);
        await window.webContents.loadURL(scheme === 'https'
            ? new URL('/c/695aa039-e304-4752-b314-6fb5827c3cfc?project=outside-of-project', entry).href
            : entry + '?reload=1');
        await check();
        await window.webContents.loadURL(excluded);
        await pause(300);
        assert.equal(await evaluate("!!document.querySelector('.artl-widget-trigger')"), false);
        app.exit(0);
    }).catch(error => { console.error(error); app.exit(1); });
}

// The host uses a custom protocol for sessions and file URLs for two desktop renderers.
const archiveURL = 'file:///Applications/Example%20Host.app/Contents/Resources/app.asar';
assert.equal(desktopSurface('oc://renderer/index.html', 'opencode'), true);
assert.equal(desktopSurface('oc://renderer/server/c2lkZWNhcg/session/ses_fixture', 'opencode'), true);
assert.equal(desktopSurface('oc://renderer/settings', 'opencode'), false);
assert.equal(desktopSurface('oc://guest/index.html', 'opencode'), false);
assert.equal(desktopSurface(archiveURL + '/out/renderer/index.html', 'zcode', archiveURL), true);
assert.equal(desktopSurface(archiveURL + '/out/renderer/index.html?windowKind=update-status', 'zcode', archiveURL), false);
assert.equal(desktopSurface(archiveURL + '/dist/renderer/index.html', 'grokbot', archiveURL), true);
assert.equal(desktopSurface(archiveURL + '/dist/renderer/index.html', 'grokbot', archiveURL + '.other'), false);
assert.equal(desktopSurface('https://127.0.0.1/index.html', 'grokbot', archiveURL), false);

assert.equal(desktopSurface('https://127.0.0.1:49123/', 'antigravity', 'https://127.0.0.1:49123'), true);
assert.equal(desktopSurface('https://127.0.0.1:49124/', 'antigravity', 'https://127.0.0.1:49123'), false);
assert.equal(desktopSurface('https://127.0.0.1:49123/other', 'antigravity', 'https://127.0.0.1:49123'), false);
for (const route of ['/c/695aa039-e304-4752-b314-6fb5827c3cfc', '/c/695aa039-e304-4752-b314-6fb5827c3cfc?project=outside-of-project']) {
    assert.equal(desktopSurface('https://127.0.0.1:49123' + route, 'antigravity', 'https://127.0.0.1:49123'), true);
    assert.equal(desktopSurface('https://127.0.0.1:49124' + route, 'antigravity', 'https://127.0.0.1:49123'), false);
}
for (const route of ['/customizations', '/c/not-a-conversation', '/c/695aa039-e304-4752-b314-6fb5827c3cfc/guest'])
    assert.equal(desktopSurface('https://127.0.0.1:49123' + route, 'antigravity', 'https://127.0.0.1:49123'), false);
assert.equal(desktopSurface('http://127.0.0.1:49123/', 'antigravity', 'http://127.0.0.1:49123'), false);
assert.equal(desktopSurface('https://localhost:49123/', 'antigravity', 'https://localhost:49123'), false);

const require = createRequire(import.meta.url);
async function checkHost(target) {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), `rasta-${target}-launcher-`));
    let processUnderTest;
    try {
        const html = '<!doctype html><textarea data-testid="composer-editor"></textarea><div class="messages-timeline-scroll"><div data-timeline-row-kind="message" data-message-role="assistant" data-message-id="fixture"><div class="chat-markdown"><p>متن آزمایشی فارسی</p><pre>let a = 1;</pre></div></div></div>';
        const fileBase = pathToFileURL(root).href;
        const document = target === 'zcode' ? 'out/renderer/index.html' : 'dist/renderer/index.html';
        const schemes = { t3: 't3code://app/index.html', codex: 'app://-/index.html', opencode: 'oc://renderer/index.html', antigravity: 'https://127.0.0.1:49123/', antigravity: 'https://127.0.0.1:49123/' };
        const entry = schemes[target] || fileBase + '/' + document;
        const denied = target === 'antigravity' ? entry + 'other' : entry.startsWith('file:') ? fileBase + '/other.html' : entry.replace('://', '://other.');
        const content = html.replace('<textarea ', '<textarea data-codex-composer data-component="composer-editor" data-v4-composer-dock class="sand-chat-input-dock" ')
            .replace('class="chat-markdown"', 'class="chat-markdown sand-message-prose" data-component="markdown" data-markdown-text-style')
            .replace('<p>', '<p data-slot="user-message-text">')
            .replace('<textarea ', '<textarea data-testid="agent-input-box" ')
            .replace('<div class="chat-markdown', '<div data-testid="agent-response" class="chat-markdown');
        fs.mkdirSync(path.dirname(path.join(root, document)), { recursive: true });
        fs.writeFileSync(path.join(root, document), content);
        fs.writeFileSync(path.join(root, 'other.html'), content);
        const main = path.join(root, 'main.cjs');
        fs.writeFileSync(main, `(${fixture})(${JSON.stringify(root)},${JSON.stringify(content)},${JSON.stringify(entry)},${JSON.stringify(denied)});`);
        const env = { ...process.env };
        delete env.ELECTRON_RUN_AS_NODE;
        processUnderTest = spawn(require('electron'), ['--remote-debugging-pipe', main], { env, stdio: ['ignore', 'ignore', 'pipe', 'pipe', 'pipe'] });
        processUnderTest.stderr.pipe(process.stderr);
        const exit = once(processUnderTest, 'exit');
        const calls = new Set();
        const timeout = setTimeout(() => processUnderTest.kill(), 30000);
        try {
            await attachWindowReading(processUnderTest.stdio[3], processUnderTest.stdio[4], buildCodexPayload({ all: [], fa: [], en: [] }, { target }), (action, input) => {
                calls.add(action);
                if (action === 'reading-save') return {isRTL: false, forceRTL: false, fixAtSign: false, fs: '16', lh: '1.6', [input.key]: input.value};
                if (action === 'preferences') return { selected: 'vazir', fonts: [], active: null };
                return { available: false };
            }, target, fileBase, async () => true);
            assert.deepEqual(await exit, [0, null]);
            assert.ok(calls.has('preferences'));
            assert.ok(calls.has('ready'));
        } finally { clearTimeout(timeout); }
        console.log(target + ' launcher pipe, renderer isolation, reading panel and navigation passed.');
    } finally {
        if (processUnderTest && processUnderTest.exitCode === null && processUnderTest.signalCode === null) {
            processUnderTest.kill();
            await once(processUnderTest, 'exit');
        }
        fs.rmSync(root, { recursive: true, force: true });
    }
}

for (const target of ['t3', 'codex', 'opencode', 'zcode', 'grokbot', 'antigravity']) await checkHost(target);
