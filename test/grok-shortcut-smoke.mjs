// Simulated Grok Bot layout only; installed apps and account data are untouched.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

if (!process.env.ARTL_PLAYWRIGHT_MODULE) throw Error('Provide ARTL_PLAYWRIGHT_MODULE and start npm run preview:manager.');
const engines = await import(pathToFileURL(process.env.ARTL_PLAYWRIGHT_MODULE).href);
const base = process.env.RASTA_MANAGER_URL || 'http://127.0.0.1:5173/';
const evidence = 'dist/grok-shortcut-review';
fs.mkdirSync(evidence, { recursive: true });

for (const engine of ['chromium', 'webkit']) {
    const browser = await engines[engine].launch({ headless: true });
    try {
        for (const width of [940, 390]) {
            const page = await browser.newPage({ viewport: { width, height: 780 }, reducedMotion: 'reduce' });
            const errors = [];
            page.on('pageerror', error => errors.push(error.message));
            try {
                await page.goto(new URL('panel-preview?host=grokbot', base).href);
                const trigger = page.getByRole('button', { name: 'Open Rasta panel', exact: true });
                await trigger.waitFor();
                const layout = () => page.evaluate(() => {
                    const rect = selector => {
                        const { left, right, top, bottom } = document.querySelector(selector).getBoundingClientRect();
                        return { left, right, top, bottom };
                    };
                    return { trigger: rect('.artl-widget-trigger'), dock: rect('.sand-chat-input-dock') };
                });
                const clearsComposer = async () => {
                    await page.waitForFunction(() => {
                        const button = document.querySelector('.artl-widget-trigger').getBoundingClientRect();
                        const dock = document.querySelector('.sand-chat-input-dock').getBoundingClientRect();
                        return button.bottom + 8 <= dock.top && button.top >= 8
                            && button.left >= 8 && button.right <= innerWidth - 8;
                    }, null, { timeout: 2000 });
                    const send = page.getByRole('button', { name: 'Simulated send', exact: true });
                    assert.equal(await send.evaluate(button => {
                        const { left, top, width, height } = button.getBoundingClientRect();
                        return document.elementFromPoint(left + width / 2, top + height / 2) === button;
                    }), true, 'the host Send button remains reachable');
                };
                try { await clearsComposer(); }
                catch (error) {
                    await page.screenshot({ path: path.join(evidence, `${engine}-${width}-overlap.png`) });
                    throw new Error('Grok Bot shortcut overlaps its composer: ' + JSON.stringify(await layout()), { cause: error });
                }
                for (const theme of ['light', 'dark']) {
                    await page.evaluate(theme => document.documentElement.className = theme, theme);
                    await clearsComposer();
                    await page.screenshot({ path: path.join(evidence, `${engine}-${width}-${theme}.png`) });
                }
                await page.getByRole('textbox', { name: 'Message' }).evaluate(input => input.style.height = '240px');
                await clearsComposer();
                await page.setViewportSize({ width: Math.max(342, width - 140), height: 600 });
                await clearsComposer();
                await page.evaluate(() => {
                    const dock = document.querySelector('.sand-chat-input-dock');
                    dock.replaceWith(dock.cloneNode(true));
                });
                await clearsComposer();
                await trigger.focus();
                await page.keyboard.press('Enter');
                const dialog = page.getByRole('dialog', { name: 'Rasta', exact: true });
                await dialog.waitFor();
                await clearsComposer();
                const panelBox = await dialog.boundingBox(), triggerBox = await trigger.boundingBox();
                assert.ok(panelBox.y >= 8 && panelBox.y + panelBox.height + 8 <= triggerBox.y,
                    'the panel opens above the moved shortcut and fits the viewport');
                await page.screenshot({ path: path.join(evidence, `${engine}-${width}-panel.png`) });
                await page.keyboard.press('Escape');
                await dialog.waitFor({ state: 'hidden' });
                assert.equal(await trigger.evaluate(button => document.activeElement === button), true);
                await page.evaluate(() => document.querySelector('.sand-chat-input-dock').hidden = true);
                await page.waitForFunction(() => {
                    const button = document.querySelector('.artl-widget-trigger').getBoundingClientRect();
                    return Math.abs(innerHeight - button.bottom - 16) < 1;
                });
                await page.evaluate(() => document.querySelector('.sand-chat-input-dock').hidden = false);
                await clearsComposer();
                await page.locator('#surface').click();
                await trigger.waitFor({ state: 'hidden' });
                await page.locator('#surface').click();
                await trigger.waitFor();
                await clearsComposer();
                assert.deepEqual(errors, []);
                console.log(`PASS: ${engine} Grok Bot ${width}px, themes, growing/replaced composer, resize, Send hit target, keyboard panel and chat visibility.`);
            } finally { await page.close(); }
        }
    } finally { await browser.close(); }
}
