import { installReadingBridge, setReading } from './helpers/browser-reading.js';
// T3 presentation fixture with CSS from the selected T3 bundle; no live
// conversations, servers or account state are opened by this test.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import http from 'node:http';
import { pathToFileURL } from 'node:url';
import * as asar from '@electron/asar';
import { resolveT3App } from '../bin/lib/t3.js';
import { buildCodexPayload } from '../bin/lib/codex.js';
const { chromium } = await import(pathToFileURL(process.env.ARTL_PLAYWRIGHT_MODULE).href);
const archive = process.env.ARTL_T3_ASAR || resolveT3App()?.archive;
if (!archive || !fs.existsSync(archive)) throw new Error('Install T3 Code or provide ARTL_T3_ASAR.');
const client = 'apps/server/dist/client';
const assets = asar.listPackage(archive).filter(name => new RegExp('^/' + client + '/assets/[^/]+\\.css$').test(name));
const css = assets.find(name => /\/(?:main|themeResolver|diffRendering)-[^/]+\.css$/.test(name))
    || assets.find(name => asar.extractFile(archive, name.slice(1)).includes('--background'));
assert.ok(css, 'real T3 stylesheet');
const payload = buildCodexPayload(undefined, { target: 't3' });
const html = `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><link rel="stylesheet" href="/t3.css"></head><body><main><button id="host">T3 action</button><div class="messages-timeline-scroll"><div data-timeline-row-kind="message" data-message-role="assistant" data-message-id="fixture"><div class="chat-markdown"><p>سلام T3</p></div></div></div><div data-chat-composer-main-surface="true"><div class="composer-tiptap"><div class="ProseMirror" contenteditable="true"><p>سلام</p></div></div><button id="model-picker" class="text-xs"><span data-chat-provider-model-picker-label="true" class="min-w-0 flex-1 overflow-hidden truncate max-w-56">4 Neon High</span></button><div data-chat-composer-top-drawer="true"><button id="pending-option">Choose an option</button></div></div></main><script src="/payload.js"></script></body></html>`;
const liveThinkingRow = (id, label) => {
    const content = highlighted => `<div class="group/timeline-row relative w-full min-w-0 rounded-md px-0.5 text-left transition-colors py-0.5"><div class="flex min-h-6 min-w-0 gap-1.5 text-sm leading-relaxed select-none items-center"><div class="flex min-w-0 flex-1 items-baseline gap-1.5"><span class="relative w-6 shrink-0 leading-0"><span class="inline-block size-6 overflow-hidden align-[calc(0.5cap_-_0.75rem)]"><span class="flex size-full items-center justify-center"><span class="flex size-4 items-center justify-center ${highlighted ? 'text-foreground' : 'text-icon-muted'}"><svg class="block size-4 shrink-0 stroke-2" width="16" height="16" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor"/></svg></span></span></span></span><div class="min-w-0 flex-1 text-secondary-label truncate"><span class="block truncate ${highlighted ? 'text-foreground' : ''}" data-role="${highlighted ? 'overlay-label' : 'base-label'}">${label}</span></div></div></div></div>`;
    return `<div data-timeline-row-id="${id}" data-timeline-row-kind="thinking"><div id="${id}" class="relative min-h-6 w-fit max-w-full min-w-0 overflow-hidden rounded-md text-sm leading-relaxed" style="--visible-animation-state:running">${content(false)}<span aria-hidden="true" class="live-activity-focus pointer-events-none absolute inset-y-0 select-none"><span class="live-activity-focus-counter block"><span class="live-activity-focus-aligned block text-foreground">${content(true)}</span></span></span></div></div>`;
};
const subagentTimelineRows = `
<div data-timeline-row-id="row-working" data-timeline-row-kind="working"><span id="working-label" class="relative shrink-0 overflow-hidden whitespace-nowrap text-sm leading-relaxed">Working for <span class="tabular-nums">6m 57s</span></span></div>
<div data-timeline-row-id="row-work-toggle" data-timeline-row-kind="work-toggle"><button id="work-toggle-btn" type="button" class="flex items-center gap-2 text-xs"><span id="work-toggle-label" class="block truncate">Read 10 files, ran 2 commands, and performed 1 other action</span></button></div>
<div data-timeline-row-id="row-subagent-group" data-timeline-row-kind="event"><div data-subagent-group="true"><button id="subagent-group-btn" type="button" class="flex w-full min-w-0 items-center gap-2.5 py-2 pr-3.25 text-left"><span class="flex shrink-0 items-center -space-x-1.5" aria-hidden="true"><span aria-hidden="true" class="relative inline-flex size-6 shrink-0 items-center justify-center rounded-full border border-border/70 bg-muted ring-2 ring-background"><span class="relative isolate z-30 inline-flex shrink-0 items-center justify-center overflow-visible z-auto"><svg class="size-5 shrink-0 size-3.5" aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/></svg><span id="badge-xq-group" class="pointer-events-none absolute right-0 bottom-0 z-10 flex h-3.5 min-w-3.5 items-center justify-center rounded-full border px-0.5 text-4xs font-semibold leading-none shadow-sm bg-card text-muted-foreground right-[-0.1875rem] bottom-[-0.1875rem] h-3 min-w-3 px-0.5 text-5xs" aria-hidden="true">XQ</span></span></span><span id="badge-plus5" class="relative inline-flex size-6 items-center justify-center rounded-full bg-muted text-3xs font-medium text-muted-foreground ring-2 ring-background">+5</span></span><span class="min-w-0 flex-1"><span id="subagent-group-title" class="block text-xs font-semibold">8 subagents</span><span id="subagent-group-summary" class="block truncate text-3xs text-muted-foreground text-info">5 working · 1 failed · 2 idle</span></span><span id="subagent-group-time" class="shrink-0 text-xs text-muted-foreground tabular-nums">4m 18s</span></button></div></div>
<div data-timeline-row-id="row-subagent-item" data-timeline-row-kind="event"><button id="subagent-item-btn" type="button" data-v2-item-type="subagent" class="group/subagent flex w-full min-w-0 items-center gap-2.5 rounded-md px-2 py-1.5 text-left"><span aria-hidden="true" class="relative inline-flex size-6 shrink-0 items-center justify-center rounded-full border border-border/70 bg-muted ring-2 ring-background"><span class="relative isolate z-30 inline-flex shrink-0 items-center justify-center overflow-visible z-auto" data-provider-accent-color="#5b87bf"><svg class="size-5 shrink-0 size-3.5" aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/></svg><span id="badge-xq-single" class="pointer-events-none absolute right-0 bottom-0 z-10 flex h-3.5 min-w-3.5 items-center justify-center rounded-full border px-0.5 text-4xs font-semibold leading-none shadow-sm bg-card text-muted-foreground right-[-0.1875rem] bottom-[-0.1875rem] h-3 min-w-3 px-0.5 text-5xs" aria-hidden="true">XQ</span></span><span class="absolute -right-px size-2 rounded-full ring-2 ring-background -top-px bg-muted-foreground/50"></span></span><span class="min-w-0 flex-1"><span class="flex items-baseline gap-2"><span id="subagent-name" class="min-w-0 truncate text-xs font-medium text-foreground">@verifier</span></span><span class="block text-2xs leading-relaxed text-muted-foreground"><span id="subagent-status">Idle · resumable</span><span id="subagent-inline-md" class="chat-markdown">Inline preview</span></span></span><span id="subagent-time" class="shrink-0 text-xs text-muted-foreground tabular-nums">18s</span></button></div>
<div data-timeline-row-id="row-meta" data-timeline-row-kind="assistant-meta" data-message-id="meta-fixture"><p id="meta-ts" class="text-muted-foreground text-xs tabular-nums">12:34 AM</p></div>
<div data-timeline-row-id="row-codeblock" data-timeline-row-kind="message" data-message-id="msg-code" data-message-role="assistant"><div data-thread-find-text="true"><div class="chat-markdown"><div class="chat-markdown-codeblock" dir="ltr"><div class="chat-markdown-codeblock-header flex items-center justify-between gap-2"><span id="codeblock-lang" class="inline-flex min-w-0 items-center gap-1.5 font-mono text-2xs">ts</span></div><pre><code>const ok = true;</code></pre></div></div></div><div class="flex items-center gap-2 text-xs tabular-nums mt-1.5"><p id="inline-assistant-ts" class="text-muted-foreground text-xs tabular-nums">12:34 AM</p></div></div>
`.replace(/\n/g, '');
const persianSample = html.match(/<p>([^<]+)<\/p>/)[1];
const pageHtml = html.replace(
    '<div class="messages-timeline-scroll">',
    '<div class="messages-timeline-scroll" data-timeline-root="true">'
).replace(
    '</div><div data-chat-composer-main-surface="true">',
    `${subagentTimelineRows}${liveThinkingRow('thinking-en', 'Thinking')}${liveThinkingRow('thinking-fa', persianSample)}</div><div data-chat-composer-main-surface="true">`
);
const server = http.createServer((req, res) => {
    const isCSS = req.url === '/t3.css', isJS = req.url === '/payload.js';
    res.setHeader('Content-Type', isCSS ? 'text/css' : isJS ? 'text/javascript' : 'text/html; charset=utf-8');
    res.end(isCSS ? asar.extractFile(archive, css.slice(1)) : isJS ? payload : req.url === '/baseline' ? pageHtml.replace('<script src="/payload.js"></script>', '') : pageHtml);
});
await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
const browser = await chromium.launch({ headless: true, executablePath: process.env.ARTL_CHROMIUM_EXECUTABLE });
try {
    for (const theme of ['Light', 'Dark']) {
        const context = await browser.newContext({ viewport: { width: 760, height: 1000 }, reducedMotion: 'no-preference', colorScheme: theme.toLowerCase() });
        await installReadingBridge(context);
        await context.addInitScript(() => { window.rastaNative.saveReading = async () => ({}); });
        const page = await context.newPage();
        await page.goto(`http://127.0.0.1:${server.address().port}/baseline`);
        const protectedSelectors = [
            '[data-chat-provider-model-picker-label]',
            '#badge-xq-group',
            '#badge-plus5',
            '#badge-xq-single',
            '#subagent-group-btn',
            '#subagent-group-title',
            '#subagent-group-summary',
            '#subagent-group-time',
            '#subagent-item-btn',
            '#subagent-name',
            '#subagent-status',
            '#subagent-inline-md',
            '#subagent-time',
            '#work-toggle-btn',
            '#work-toggle-label',
            '#working-label',
            '#meta-ts',
            '#inline-assistant-ts',
            '#codeblock-lang',
        ];
        const measureProtected = () => page.evaluate(selectors => Object.fromEntries(selectors.map(selector => {
            const el = document.querySelector(selector);
            const style = getComputedStyle(el);
            return [selector, { fontSize: style.fontSize, lineHeight: style.lineHeight }];
        })), protectedSelectors);
        const baselineProtected = await measureProtected();
        const modelTypography = baselineProtected['[data-chat-provider-model-picker-label]'];
        const errors = []; page.on('pageerror', error => errors.push(error.message));
        await page.goto(`http://127.0.0.1:${server.address().port}`);
        for (let opening = 0; opening < 30; opening++) {
            await page.getByRole('button', { name: 'Open Rasta panel' }).click();
            const dialog = page.getByRole('dialog', { name: 'Rasta', exact: true });
            await dialog.waitFor();
            await page.waitForFunction(() => {
                const panel = document.querySelector('.artl-widget-container div')?.shadowRoot?.querySelector('[data-rasta-panel]');
                return panel && !panel.getAnimations().some(animation => animation.playState === 'running');
            });
            const presentation = await dialog.evaluate(el => {
                const style = getComputedStyle(el);
                return { opacity: style.opacity, background: style.backgroundColor, color: style.color };
            });
            assert.equal(presentation.opacity, '1', 'T3 panel remains fully visible after entry');
            assert.notEqual(presentation.background, 'rgba(0, 0, 0, 0)', 'T3 panel has a visible background');
            assert.equal(presentation.color, theme === 'Dark' ? 'rgb(242, 242, 242)' : 'rgb(36, 36, 36)',
                'T3 panel keeps readable foreground colors in the selected appearance');
            await dialog.getByRole('button', { name: 'Close', exact: true }).click();
            await dialog.waitFor({state:'hidden'});
        }
        await page.locator('[data-message-id="fixture"]').evaluate(row => {
            const english = document.createElement('p');
            english.id = 'english-reply'; english.textContent = 'An English assistant reply.';
            const code = document.createElement('pre');
            code.id = 'code-reply'; code.textContent = 'const answer = 42;';
            row.append(english, code);
        });
        await page.waitForFunction(() => document.querySelector('#english-reply').getAttribute('dir') === 'ltr');
        for (const selector of ['.chat-markdown p', '.ProseMirror p']) {
            assert.equal(await page.locator(selector).getAttribute('dir'), 'rtl');
            assert.equal(await page.locator(selector).evaluate(el => getComputedStyle(el).direction), 'rtl');
        }
        assert.equal(await page.locator('#code-reply').getAttribute('dir'), null);
        assert.equal(await page.locator('#host').getAttribute('dir'), null);
        const assertLiveThinkingAligned = async contextLabel => {
            const report = await page.evaluate(() => ['thinking-en', 'thinking-fa'].map(id => {
                const root = document.getElementById(id);
                for (const anim of root.getAnimations({ subtree: true })) { anim.pause(); anim.currentTime = 950; }
                const wrappers = [...root.querySelectorAll('.live-activity-focus, .live-activity-focus-counter, .live-activity-focus-aligned')];
                const [baseIcon, overlayIcon] = [...root.querySelectorAll('svg')].map(el => el.getBoundingClientRect());
                const baseLabel = root.querySelector('[data-role="base-label"]').getBoundingClientRect();
                const overlayLabel = root.querySelector('[data-role="overlay-label"]').getBoundingClientRect();
                return {
                    id,
                    wrapperDirs: wrappers.map(el => el.getAttribute('dir')),
                    wrapperMarked: wrappers.some(el => el.classList.contains('artl-text-node')),
                    dxIcon: Math.abs(overlayIcon.x - baseIcon.x),
                    dyIcon: Math.abs(overlayIcon.y - baseIcon.y),
                    dxLabel: Math.abs(overlayLabel.x - baseLabel.x),
                    dyLabel: Math.abs(overlayLabel.y - baseLabel.y),
                    dwLabel: Math.abs(overlayLabel.width - baseLabel.width),
                };
            }));
            for (const row of report) {
                assert.deepEqual(row.wrapperDirs, [null, null, null], `${contextLabel} ${row.id} shimmer wrappers stay undirected`);
                assert.equal(row.wrapperMarked, false, `${contextLabel} ${row.id} shimmer wrappers omit artl-text-node`);
                assert.ok(row.dxIcon <= 0.5 && row.dyIcon <= 0.5, `${contextLabel} ${row.id} icons stay aligned (${row.dxIcon}, ${row.dyIcon})`);
                assert.ok(row.dxLabel <= 0.5 && row.dyLabel <= 0.5 && row.dwLabel <= 0.5, `${contextLabel} ${row.id} labels stay aligned (${row.dxLabel}, ${row.dyLabel}, ${row.dwLabel})`);
            }
        };
        await assertLiveThinkingAligned(`${theme} auto`);
        await setReading(page, { forceRTL: true });
        await assertLiveThinkingAligned(`${theme} forceRTL`);
        assert.equal(await page.locator('#english-reply').getAttribute('dir'), 'rtl');
        assert.equal(await page.locator('#code-reply').getAttribute('dir'), null);
        assert.equal(await page.locator('#host').getAttribute('dir'), null);
        await setReading(page, { forceRTL: false });
        assert.equal(await page.locator('#english-reply').getAttribute('dir'), 'ltr');
        await setReading(page, { isRTL: false });
        for (const selector of ['.chat-markdown p', '.ProseMirror p', '#english-reply']) {
            assert.equal(await page.locator(selector).getAttribute('dir'), null);
        }
        await setReading(page, { isRTL: true });
        assert.equal(await page.locator('.ProseMirror p').getAttribute('dir'), 'rtl');
        assert.equal(await page.locator('.artl-widget-panel,.artl-version,.artl-accent-swatch,#artl-font-add').count(), 0);
        assert.equal(await page.locator('.artl-widget-trigger').isVisible(), true);
        for (const fs of ['14', '16', '18']) {
            await setReading(page, { fs, forceRTL: true }); await page.reload();
            await page.waitForFunction(fs => getComputedStyle(document.querySelector('.chat-markdown p')).fontSize === fs + 'px', fs);
            assert.deepEqual(await measureProtected(), baselineProtected,
                `T3 icons, subagent cards, work rows and metadata keep vendor typography at fs=${fs}`);
            for (const selector of ['#model-picker', ...protectedSelectors]) {
                assert.equal(await page.locator(selector).getAttribute('dir'), null, `${selector} stays undirected at fs=${fs}`);
                assert.equal(await page.locator(selector).evaluate(el => el.classList.contains('artl-text-node')), false, `${selector} stays unmarked at fs=${fs}`);
            }
            assert.equal(await page.locator('.ProseMirror p').evaluate(el => getComputedStyle(el).fontSize), fs + 'px');
            assert.equal(await page.locator('#pending-option').getAttribute('dir'), 'rtl');
            assert.equal(await page.locator('#pending-option').evaluate(el => getComputedStyle(el).fontSize), fs + 'px');
            await assertLiveThinkingAligned(`${theme} forceRTL fs=${fs}`);
        }
        assert.deepEqual(errors, []); await context.close();
    }
    const context = await browser.newContext({ reducedMotion: 'reduce' });
    await context.addInitScript(() => {
        const id = 'a'.repeat(32);
        const defaultFont = { selected: 'vazir', fonts: [], active: null };
        let saved = defaultFont;
        window.rastaNative = {
            status: async () => ({}), check: async () => ({}),
            saveReading: async () => ({}),
            preferences: () => new Promise(resolve => {
                const snapshot = saved;
                window.finishPreferences = () => resolve(snapshot);
            }),
            importFont: async (_name, data) => (saved = {
                selected: id, fonts: [{ id, label: 'Imported font' }], active: { id, data },
            }),
            selectFont: async () => (saved = { ...defaultFont, fonts: saved.fonts }),
        };
    });
    const page = await context.newPage();
    await page.goto(`http://127.0.0.1:${server.address().port}`);
    await page.waitForFunction(() => typeof window.finishPreferences === 'function');
    await page.getByRole('button', { name: 'Open Rasta panel' }).click();
    await page.getByRole('button', { name: 'Typography' }).click();
    await page.getByRole('button', { name: 'Font', exact: true }).click();
    const [chooser] = await Promise.all([
        page.waitForEvent('filechooser'),
        page.getByRole('menuitem', { name: 'Add font', exact: true }).click(),
    ]);
    const font = fs.readFileSync(new URL('../bin/assets/Vazir-Bold.ttf', import.meta.url));
    await chooser.setFiles({
        name: 'Custom.ttf', mimeType: 'font/ttf', buffer: font,
    });
    await page.getByRole('button', { name: 'Font', exact: true }).getByText('Imported font').waitFor();
    for (const selector of ['.chat-markdown p', '.ProseMirror p']) {
        assert.match(await page.locator(selector).evaluate(el => getComputedStyle(el).fontFamily), /RastaUser_/);
    }
    const cdp = await context.newCDPSession(page);
    await cdp.send('DOM.enable');
    await cdp.send('CSS.enable');
    const { root } = await cdp.send('DOM.getDocument');
    const { nodeId } = await cdp.send('DOM.querySelector', { nodeId: root.nodeId, selector: '.chat-markdown p' });
    const { fonts } = await cdp.send('CSS.getPlatformFontsForNode', { nodeId });
    assert.ok(fonts.some(face => face.isCustomFont && face.postScriptName === 'Vazir-Bold' && face.glyphCount > 0));
    await page.evaluate(() => window.finishPreferences());
    assert.match(await page.locator('.chat-markdown p').evaluate(el => getComputedStyle(el).fontFamily), /RastaUser_/);
    await page.getByRole('button', { name: 'Font', exact: true }).click();
    await page.getByRole('menuitemradio', { name: 'Vazir', exact: true }).click();
    await page.getByRole('button', { name: 'Font', exact: true }).getByText('Vazir', { exact: true }).waitFor();
    assert.doesNotMatch(await page.locator('.chat-markdown p').evaluate(el => getComputedStyle(el).fontFamily), /RastaUser_/);
    await context.close();
    console.log('PASS: real T3 CSS, visible shared panel in both appearances, original model-label sizes at all reading sizes, mixed-language replies, RTL composer, code isolation, preferences and live custom glyphs during a pending settings read.');
} finally { await browser.close(); await new Promise(resolve => server.close(resolve)); }
