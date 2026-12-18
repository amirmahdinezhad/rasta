import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createRequire } from 'node:module';
import { spawn, execFileSync } from 'node:child_process';
import { once } from 'node:events';
import { pathToFileURL } from 'node:url';
import { buildCodexPayload } from '../bin/lib/codex.js';
import { attachWindowReading, desktopSurface } from '../bin/t3-launcher.js';

function fixture(root, html, entry, excluded, nativeEngine = false) {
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
        const window = new BrowserWindow({ show: nativeEngine, width: 900, height: 800, webPreferences: { sandbox: true, contextIsolation: true, preload } });
        if (nativeEngine) console.log(JSON.stringify({ electron: process.versions.electron, chromium: process.versions.chrome }));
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
        // A background/occluded native window can stop the animation timeline.
        // Hold the first frame: the settings must remain readable and dismissible.
        await evaluate(`(() => {
            const root = document.querySelector('.artl-widget-container div').shadowRoot;
            const panel = root.querySelector('[role=dialog]');
            for (const animation of panel.getAnimations()) {
                animation.pause();
                animation.currentTime = 0;
            }
        })()`);
        assert.equal(await evaluate("getComputedStyle(document.querySelector('.artl-widget-container div').shadowRoot.querySelector('[role=dialog]')).opacity"), '1', 'panel remains readable when the native animation timeline stops');
        for (let opening = 0; opening < (nativeEngine ? 32 : 8); opening++) {
            await pause(300);
            const shadow = "document.querySelector('.artl-widget-container div').shadowRoot";
            const presentation = await evaluate(`(() => {const p=${shadow}.querySelector('[role=dialog]');return p && {state:p.dataset.state,opacity:getComputedStyle(p).opacity};})()`);
            assert.deepEqual(presentation, {state:'open',opacity:'1'}, 'each native panel opening remains readable');
            if (nativeEngine) {
                const bounds = await evaluate(`(() => {const r=${shadow}.querySelector('[role=dialog]').getBoundingClientRect();return {x:Math.round(r.x+8),y:Math.round(r.y+r.height/2),width:4,height:4};})()`);
                const pixels = (await window.webContents.capturePage(bounds)).toBitmap();
                let brightness = 0;
                for (let i = 0; i < pixels.length; i += 4) brightness += pixels[i] + pixels[i+1] + pixels[i+2];
                assert.ok(brightness / (pixels.length / 4 * 3) > 20, 'the native window paints the panel over the black fixture background');
            }
            if (nativeEngine && opening % 8 === 7) window.hide();
            await evaluate(shadow + ".querySelector('[data-slot=dialog-close]').click()");
            await pause(250);
            assert.equal(await evaluate(shadow + ".querySelector('[role=dialog]') === null"), true, 'closed native panel unmounts');
            if (nativeEngine) window.show();
            await check();
        }
        if (scheme === 'https') await evaluate("history.pushState({}, '', '/c/695aa039-e304-4752-b314-6fb5827c3cfc?project=outside-of-project')");
        const shadow = "document.querySelector('.artl-widget-container div').shadowRoot";
        await evaluate(shadow + ".querySelector('[role=switch]').click()");
        for (let n=0;n<100 && await evaluate("document.querySelector('.artl-widget-trigger').dataset.active") !== 'false';n++) await pause(30);
        assert.equal(await evaluate("document.querySelector('.artl-widget-trigger').dataset.active"), 'false', 'Reading actions must update the host');
        await evaluate(shadow + ".querySelector('[role=switch]').click()");
        for (let n=0;n<100 && await evaluate("document.querySelector('.artl-widget-trigger').dataset.active") !== 'true';n++) await pause(30);
        if (scheme === 't3code') {
            // Mirror T3's focusout rescue and window-focus composer restoration.
            // A stale Sonner toast or zero-sized shadow host used to drop focus to body,
            // letting the host refocus the composer and immediately dismiss the panel.
            const clickAt = async rect => {
                window.webContents.sendInputEvent({ type: 'mouseMove', x: rect.x, y: rect.y });
                await pause(15);
                window.webContents.sendInputEvent({ type: 'mouseDown', x: rect.x, y: rect.y, button: 'left', clickCount: 1 });
                await pause(15);
                window.webContents.sendInputEvent({ type: 'mouseUp', x: rect.x, y: rect.y, button: 'left', clickCount: 1 });
            };
            await evaluate(`(() => {
                const modalSelector = '[role="dialog"]:not([aria-modal="false"]), [role="alertdialog"]:not([aria-modal="false"]), [aria-modal="true"], dialog[open]';
                const isVisible = el => {
                    if (!el.isConnected || el.closest('[hidden], [inert], [data-closed], [aria-hidden="true"]')) return false;
                    const style = getComputedStyle(el);
                    if (style.display === 'none' || style.visibility === 'hidden') return false;
                    const root = el.getRootNode();
                    if (root instanceof ShadowRoot && root.host instanceof HTMLElement && !isVisible(root.host)) return false;
                    return [...el.getClientRects()].some(rect => rect.width > 0 && rect.height > 0);
                };
                const shouldFocusComposer = el => {
                    if (!el || el.tagName === 'BODY') return true;
                    if (['INPUT', 'TEXTAREA', 'SELECT', 'IFRAME', 'WEBVIEW'].includes(el.tagName) || el.isContentEditable) return false;
                    return el.closest('[role="dialog"], [role="alertdialog"], [role="menu"], [role="listbox"], [data-slot$="-popup"]') === null;
                };
                window.__t3RescueCount = 0;
                const rescueComposer = () => {
                    window.__t3RescueCount++;
                    document.querySelector('textarea')?.focus({ preventScroll: true });
                };
                document.addEventListener('focusout', event => {
                    const target = event.target;
                    if (!(target instanceof HTMLElement) || event.relatedTarget) return;
                    const modal = target.closest(modalSelector);
                    requestAnimationFrame(() => {
                        if (document.activeElement !== document.body || (isVisible(target) && !target.matches(':disabled'))) return;
                        if (modal && isVisible(modal)) { modal.focus({ preventScroll: true }); if (document.activeElement === modal) return; }
                        rescueComposer();
                    });
                });
                window.addEventListener('focus', () => {
                    requestAnimationFrame(() => requestAnimationFrame(() => {
                        if (shouldFocusComposer(document.activeElement)) rescueComposer();
                    }));
                });
            })()`);
            const rectOf = expr => evaluate(`(() => { const r = (${expr}).getBoundingClientRect(); return { x: Math.round(r.x + r.width / 2), y: Math.round(r.y + r.height / 2) }; })()`);
            const triggerPoint = await rectOf("document.querySelector('.artl-widget-trigger')");
            const composerPoint = await rectOf("document.querySelector('textarea')");
            const refreshPoint = await rectOf(`[...${shadow}.querySelectorAll('button')].find(b => b.textContent.includes('Refresh'))`);
            await clickAt(refreshPoint);
            for (let n = 0; n < 60 && !(await evaluate(`!!${shadow}.querySelector('[data-sonner-toast]')`)); n++) await pause(20);
            assert.equal(await evaluate(`!!${shadow}.querySelector('[data-sonner-toast]')`), true, 'Refresh shows a toast inside the open panel');
            await clickAt(composerPoint);
            for (let n = 0; n < 60 && await evaluate(`!!${shadow}.querySelector('[role=dialog]')`); n++) await pause(20);
            assert.equal(await evaluate(`document.querySelector('.artl-widget-container div').dataset.slot`), undefined, 'closing clears the popup slot marker');
            for (let attempt = 0; attempt < 3; attempt++) {
                await clickAt(triggerPoint);
                await pause(120);
                const state = await evaluate(`(() => {
                    const host = document.querySelector('.artl-widget-container div');
                    const sr = host.shadowRoot;
                    return {
                        open: !!sr.querySelector('[role=dialog]'),
                        toasts: sr.querySelectorAll('[data-sonner-toast]').length,
                        slot: host.dataset.slot,
                        rescues: window.__t3RescueCount,
                    };
                })()`);
                assert.deepEqual(state, { open: true, toasts: 0, slot: 'rasta-popup', rescues: 0 },
                    'reopening after a toast stays open without stale toast replay or focus rescue');
                if (attempt < 2) {
                    await clickAt(composerPoint);
                    await pause(80);
                }
            }
            await evaluate("window.dispatchEvent(new Event('focus'))");
            await pause(120);
            assert.equal(await evaluate('window.__t3RescueCount'), 0, 'window focus keeps the open panel focused');
            await evaluate(`${shadow}.querySelector('[data-slot=dialog-close]').focus()`);
            await evaluate(`[...${shadow}.querySelectorAll('button')].find(b => b.textContent.includes('Refresh')).click()`);
            await evaluate(`${shadow}.querySelector('[data-slot=dialog-close]').focus()`);
            await pause(180);
            assert.equal(await evaluate(`!!${shadow}.querySelector('[role=dialog]')`), true, 'fresh toast while Close is focused keeps the panel open');
            assert.equal(await evaluate('window.__t3RescueCount'), 0, 'hiding Close for a toast never drops focus to body');
        }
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
        let content = html.replace('<textarea ', '<textarea data-codex-composer data-component="composer-editor" data-v4-composer-dock class="sand-chat-input-dock" ')
            .replace('class="chat-markdown"', 'class="chat-markdown sand-message-prose" data-component="markdown" data-markdown-text-style')
            .replace('<p>', '<p data-slot="user-message-text">')
            .replace('<textarea ', '<textarea data-testid="agent-input-box" ')
            .replace('<div class="chat-markdown', '<div data-testid="agent-response" class="chat-markdown');
        fs.mkdirSync(path.dirname(path.join(root, document)), { recursive: true });
        fs.writeFileSync(path.join(root, document), content);
        fs.writeFileSync(path.join(root, 'other.html'), content);
        const main = path.join(root, 'main.cjs');
        const nativeBundle = target === 't3' && process.env.RASTA_T3_ENGINE_BUNDLE;
        let executable = require('electron');
        if (nativeBundle) {
            assert.equal(process.platform, 'darwin');
            execFileSync('codesign', ['--verify', '--deep', '--strict', nativeBundle]);
            const asar = await import('@electron/asar');
            const archive = path.join(nativeBundle, 'Contents/Resources/app.asar');
            const css = asar.listPackage(archive).find(file => /(?:main|themeResolver|diffRendering)-[^/]+\.css$/.test(file));
            assert.ok(css, 'the installed T3 stylesheet must be present');
            content = '<!doctype html><html class="dark"><head><style>' + asar.extractFile(archive, css.slice(1)) + '</style></head><body style="background:black">' + content.replace('<!doctype html>', '') + '</body></html>';
            const clone = path.join(root, 'Rasta Native Panel Fixture.app');
            execFileSync('cp', ['-cR', nativeBundle, clone]);
            const plist = path.join(clone, 'Contents/Info.plist');
            execFileSync('/usr/libexec/PlistBuddy', ['-c', 'Set :CFBundleIdentifier dev.rasta.native-panel-fixture', plist]);
            execFileSync('/usr/libexec/PlistBuddy', ['-c', 'Set :CFBundleDisplayName Rasta Native Panel Fixture', plist]);
            const source = path.join(root, 'fixture-source');
            fs.mkdirSync(source);
            fs.writeFileSync(path.join(source, 'package.json'), JSON.stringify({name:'rasta-panel-fixture',version:'1.0.2',main:'main.cjs'}));
            fs.writeFileSync(path.join(source, 'main.cjs'), `(${fixture})(${JSON.stringify(root)},${JSON.stringify(content)},${JSON.stringify(entry)},${JSON.stringify(denied)},true);`);
            await asar.createPackage(source, path.join(clone, 'Contents/Resources/app.asar'));
            execFileSync('codesign', ['--force', '--deep', '--sign', '-', clone], {stdio:'pipe'});
            execFileSync('codesign', ['--verify', '--deep', '--strict', clone]);
            const name = execFileSync('/usr/libexec/PlistBuddy', ['-c', 'Print :CFBundleExecutable', plist], {encoding:'utf8'}).trim();
            executable = path.join(clone, 'Contents/MacOS', name);
        }
        fs.writeFileSync(main, `(${fixture})(${JSON.stringify(root)},${JSON.stringify(content)},${JSON.stringify(entry)},${JSON.stringify(denied)});`);
        const env = { ...process.env };
        delete env.ELECTRON_RUN_AS_NODE;
        processUnderTest = spawn(executable, ['--remote-debugging-pipe', ...(nativeBundle ? [] : [main])], { env, stdio: ['ignore', 'pipe', 'pipe', 'pipe', 'pipe'] });
        processUnderTest.stdout.pipe(process.stdout);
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

for (const target of process.env.RASTA_T3_ENGINE_BUNDLE ? ['t3'] : ['t3', 'codex', 'opencode', 'zcode', 'grokbot', 'antigravity']) await checkHost(target);
