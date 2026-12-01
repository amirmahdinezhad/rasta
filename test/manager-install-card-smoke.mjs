import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

if (!process.env.ARTL_PLAYWRIGHT_MODULE) throw Error('Provide ARTL_PLAYWRIGHT_MODULE and start npm run preview:manager.');
const engines = await import(pathToFileURL(process.env.ARTL_PLAYWRIGHT_MODULE).href);
const output = path.resolve('dist/shadcn-preview/installation-cards');
fs.mkdirSync(output, { recursive: true });

for (const engine of ['chromium', 'webkit']) {
    const browser = await engines[engine].launch({ headless: true });
    try {
        for (const colorScheme of ['light', 'dark']) {
            const page = await browser.newPage({ colorScheme, viewport: { width: 940, height: 780 } });
            const errors = [];
            page.on('pageerror', error => errors.push(error.message));
            await page.addInitScript(() => {
                const app = { id: 't3', name: 'T3 Code', app: '/Preview/T3 Code.app', hostVersion: '0.1.11', installed: false };
                window.cardFixture = app;
                let preview;
                Object.defineProperty(window, 'rastaPreview', {
                    get: () => preview && (async request => {
                        if (request.action === 'status') {
                            const state = await preview(request);
                            return { ...state, apps: state.apps.map(item => item.id === app.id ? structuredClone(app) : item) };
                        }
                        if (request.target === app.id && request.action === 'install') {
                            app.operation = { id: 'install-card-job', action: 'install', phase: 'downloading-agent', downloaded: 370, total: 1000, startedAt: Date.now() };
                            return { id: app.operation.id };
                        }
                        if (request.target === app.id && request.action === 'launch') {
                            if (request.job !== app.operation.id) throw Error('Wrong prepared installation.');
                            app.operation.phase = 'installing';
                            return {};
                        }
                        return preview(request);
                    }),
                    set: implementation => { preview = implementation; },
                });
            });
            await page.goto(process.env.RASTA_MANAGER_URL || 'http://127.0.0.1:5173/');
            const trigger = page.getByRole('button', { name: 'Open T3 Code settings', exact: true });
            const card = page.locator('#card-t3');
            const progress = card.getByRole('progressbar', { name: 'T3 Code installation progress' });
            const dialog = page.getByRole('dialog', { name: 'T3 Code', exact: true });
            await trigger.click();
            await dialog.getByRole('button', { name: 'Install Rasta for T3 Code', exact: true }).click();
            await dialog.getByRole('heading', { name: 'Downloading Rasta for T3 Code', exact: true }).waitFor();
            await page.keyboard.press('Escape');
            await dialog.waitFor({ state: 'hidden' });
            await progress.waitFor();
            assert.equal(await progress.getAttribute('aria-valuenow'), '37');
            assert.match(await progress.getAttribute('aria-valuetext'), /Downloading Rasta.*37%/);
            await page.waitForFunction(() => document.activeElement?.id === 'tab-t3');
            assert.equal(await page.locator('#card-codex [role="progressbar"]').count(), 0, 'other cards retain their own state');
            const contrast = await card.locator('[data-slot="card-footer"]').evaluate(element => ({ color: getComputedStyle(element).color, background: getComputedStyle(element).backgroundColor }));
            assert.equal(contrast.color, colorScheme === 'dark' ? 'rgb(32, 32, 32)' : 'rgb(255, 255, 255)');
            assert.equal(contrast.background, colorScheme === 'dark' ? 'rgb(232, 232, 232)' : 'rgb(48, 48, 48)', 'activity stays in the achromatic product palette');
            await page.screenshot({ path: path.join(output, `${engine}-${colorScheme}-download.png`), fullPage: true });

            await page.evaluate(() => Object.assign(window.cardFixture.operation, { phase: 'preparing', preparationStep: 'signing-app', progress: 1 }));
            await card.getByText('Signing app copy…', { exact: true }).waitFor();
            assert.equal(await progress.getAttribute('aria-valuenow'), null, 'preparation never presents the retained download value as 100%');
            assert.equal(await progress.getAttribute('data-state'), 'indeterminate');
            const indicator = progress.locator('[data-slot="progress-indicator"]');
            assert.equal(await indicator.evaluate(element => getComputedStyle(element).animationTimingFunction), 'linear');
            await page.emulateMedia({ reducedMotion: 'reduce' });
            assert.equal(await indicator.evaluate(element => getComputedStyle(element).animationName), 'none');
            assert.ok(await indicator.evaluate(element => element.getBoundingClientRect().width > 0), 'reduced motion keeps a visible progress segment');
            for (const width of [720, 390]) {
                await page.setViewportSize({ width, height: 780 });
                assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${width}px has no horizontal overflow`);
                assert.ok(await progress.evaluate(element => element.getBoundingClientRect().width > 200));
                await page.screenshot({ path: path.join(output, `${engine}-${colorScheme}-${width}.png`), fullPage: true });
            }
            await page.setViewportSize({ width: 940, height: 780 });

            await page.evaluate(() => { window.cardFixture.operation.phase = 'ready-to-install'; });
            await card.getByText('Ready for Launch', { exact: true }).waitFor();
            assert.equal(await progress.count(), 0, 'waiting for approval does not pretend work is running');
            await card.getByText('Continue installation', { exact: true }).waitFor();
            await trigger.focus();
            await page.keyboard.press('Enter');
            await dialog.getByRole('button', { name: 'Simulate Launch', exact: true }).click();
            await page.keyboard.press('Escape');
            await dialog.waitFor({ state: 'hidden' });
            await card.getByText('Installing Rasta…', { exact: true }).waitFor();
            assert.equal(await progress.getAttribute('aria-valuenow'), null);

            await page.evaluate(() => {
                window.cardFixture.installed = true;
                window.cardFixture.version = '1.1.37';
                window.cardFixture.operation.phase = 'complete';
            });
            await card.getByText('Rasta installed', { exact: true }).waitFor();
            assert.equal(await progress.count(), 0);
            await card.getByText('Reading preferences', { exact: true }).waitFor();
            await page.evaluate(() => {
                window.cardFixture.installed = false;
                window.cardFixture.operation = { phase: 'failed', action: 'install', error: 'Simulated failed installation.' };
            });
            await card.getByText('Action needed', { exact: true }).waitFor();
            assert.equal(await progress.count(), 0);
            await trigger.click();
            await dialog.getByRole('heading', { name: 'Couldn’t install Rasta for T3 Code', exact: true }).waitFor();
            await dialog.getByRole('button', { name: 'Prepare Rasta', exact: true }).waitFor();
            await page.keyboard.press('Escape');
            await page.evaluate(() => { window.cardFixture.operation = { phase: 'cancelled' }; });
            await card.getByText('Rasta not installed', { exact: true }).waitFor();
            assert.equal(await progress.count(), 0);
            await page.evaluate(() => { window.cardFixture.operation = { phase: 'installing', action: 'restore' }; });
            await card.getByText('Removing Rasta', { exact: true }).waitFor();
            assert.equal(await progress.count(), 0, 'removal does not show installation progress');
            assert.deepEqual(errors, []);
            console.log(`PASS: ${engine} ${colorScheme}: progress survives dismissal, tracks stages and bytes, preserves Launch, and clears on completion, failure, cancellation and removal; keyboard, narrow layouts and reduced motion pass.`);
            await page.close();
        }
    } finally {
        await browser.close();
    }
}
