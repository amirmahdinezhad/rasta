import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
if (!process.env.ARTL_PLAYWRIGHT_MODULE) throw Error('Provide ARTL_PLAYWRIGHT_MODULE.');
const engines = await import(pathToFileURL(process.env.ARTL_PLAYWRIGHT_MODULE));
const engine = process.env.ARTL_SETUP_BROWSER || "chromium";
const browser = await engines[engine].launch();
const base = process.env.ARTL_MANAGER_PREVIEW_URL || 'http://127.0.0.1:5173/';
const output = process.env.ARTL_SETUP_EVIDENCE;
const reports = [];
try {
    for (const colorScheme of ['light', 'dark']) for (const width of [1040, 380]) {
        const page = await browser.newPage({ colorScheme, viewport: { width, height: width === 380 ? 700 : 900 }, reducedMotion: 'reduce' });
        const errors = []; page.on('pageerror', error => errors.push(error.message));
        try {
            await page.goto(base + '?preview=claude-setup');
            await page.getByRole('heading', { name: 'Allow access' }).waitFor();
            await page.evaluate(() => { window.__setupCalls = []; const original = window.rastaPreview; window.rastaPreview = async request => { if (request.action === 'claude-setup') window.__setupCalls.push(request.input.step); return original(request); }; });
            await page.getByRole('button', { name: 'Close', exact: true }).click();
            await page.getByRole('button', { name: 'Open Claude settings', exact: true }).click();
            const guide = page.getByRole('region', { name: 'Claude setup' });
            await guide.waitFor();
            const explanation = page.getByRole('button', { name: 'Why Rasta needs access', exact: true });
            assert.equal(await explanation.getAttribute('aria-expanded'), 'false');
            await explanation.focus(); await page.keyboard.press('Enter');
            assert.equal(await explanation.getAttribute('aria-expanded'), 'true');
            await page.getByText(/Accessibility is a broad macOS permission/).waitFor();
            assert.equal(await page.getByText(/keeps its files and signature unchanged/).isVisible(), true);
            const stages = page.getByRole('list', { name: 'Installation stages' });
            assert.equal(await stages.getByRole('listitem').count(), 5);
            assert.match(await stages.locator('[aria-current=step]').innerText(), /^Access/);
            assert.equal(await page.getByRole('region', { name: 'Installation status' }).getByRole('region', { name: 'Claude setup' }).count(), 1);
            assert.equal(await guide.getByRole('img', { name: /^Illustration: turn on/ }).count(), 1);
            assert.equal(await guide.getByRole('button').count(), 2, 'default access has only help and settings');
            assert.equal(await guide.getByRole('button', { name: 'Check & continue', exact: true }).count(), 0);
            assert.ok(await guide.evaluate(element => element.getBoundingClientRect().height) < 400, 'default access remains compact');
            await guide.getByText('Need help?', { exact: true }).click();
            await guide.getByRole('button', { name: 'Simulate showing the current app' }).focus();
            await page.keyboard.press('Enter');
            await page.waitForTimeout(100);
            assert.equal(await guide.getByRole('button', { name: 'Simulate showing the current app' }).evaluate(element => document.activeElement === element), true);
            await guide.getByRole('button', { name: 'Simulate showing the current app' }).isEnabled();
            await page.waitForTimeout(650);
            assert.equal(await guide.locator('[data-slot=accordion-trigger]').getAttribute('data-state'), 'open');
            await guide.getByRole('button', { name: 'Simulate opening System Settings' }).click();
            await page.waitForTimeout(650);
            assert.equal(await guide.locator('[data-slot=accordion-trigger]').getAttribute('data-state'), 'open', 'guide remains open across native action');
            assert.deepEqual(await page.evaluate(() => window.__setupCalls), ['show-app', 'open-settings']);
            assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
            assert.equal(await guide.evaluate(element => element.scrollWidth <= element.clientWidth + 1), true);
            await guide.getByRole('button', { name: 'Check & continue', exact: true }).scrollIntoViewIfNeeded();
            if (output && width === 1040) { fs.mkdirSync(output, { recursive: true }); await page.screenshot({ path: path.join(output, `setup-${colorScheme}.png`) }); }
            await guide.getByRole('button', { name: 'Check & continue', exact: true }).click();
            await page.getByRole('heading', { name: 'Rasta is installed in Claude' }).waitFor();
            assert.equal(await page.getByRole('region', { name: 'Claude setup' }).count(), 0);
            assert.equal(await stages.locator('[aria-current=step]').count(), 0, 'Access is complete only after readiness');
            assert.equal(await explanation.getAttribute('aria-expanded'), 'true', 'access explanation survives setup completion');
            assert.deepEqual(errors, []);
            reports.push({ accessExplanation: true, colorScheme, width, guideActions: true, noOverflow: true, continued: true });
            await page.goto(base + '?preview=claude-connecting');
            await page.getByRole('heading', { name: 'Allow access', exact: true }).waitFor();
            await page.evaluate(() => { window.__progressStages = document.querySelector('ol[aria-label="Installation stages"]'); });
            await page.getByRole('button', { name: 'Simulate opening System Settings', exact: true }).click();
            await page.getByRole('heading', { name: 'Opening Claude…', exact: true }).waitFor();
            const progress = page.getByRole('region', { name: 'Installation status' });
            assert.equal(await progress.getAttribute('aria-busy'), 'true');
            assert.equal(await progress.getByRole('button', { name: 'Opening Claude…', exact: true }).isDisabled(), true);
            assert.equal(await page.getByRole('region', { name: 'Claude setup' }).count(), 0);
            assert.match(await page.getByRole('list', { name: 'Installation stages' }).locator('[aria-current=step]').innerText(), /^Access/);
            assert.equal(await page.evaluate(() => window.__progressStages === document.querySelector('ol[aria-label="Installation stages"]')), true);
            await page.getByRole('heading', { name: 'Applying reading settings…', exact: true }).waitFor();
            assert.equal(await progress.getAttribute('aria-busy'), 'true');
            assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
            await page.getByRole('heading', { name: 'Rasta is installed in Claude', exact: true }).waitFor();
            assert.equal(await progress.getAttribute('aria-busy'), null);
            assert.equal(await page.getByRole('list', { name: 'Installation stages' }).locator('[aria-current=step]').count(), 0);
            await page.evaluate(() => {
                const original = window.rastaPreview;
                window.__forcedStartup = { phase: 'connecting', step: 'applying-reading', at: Date.now() };
                window.rastaPreview = async request => {
                    const value = await original(request);
                    if (request.action === 'status') value.apps.find(app => app.id === 'claude').startup = window.__forcedStartup;
                    return value;
                };
            });
            await page.getByRole('heading', { name: 'Applying reading settings…', exact: true }).waitFor();
            await page.evaluate(() => { window.__forcedStartup = { phase: 'needs-action', code: 'claude-developer-mode-required', at: Date.now() }; });
            await page.getByRole('heading', { name: 'Enable Developer Mode to continue', exact: true }).waitFor();
            assert.equal(await progress.getAttribute('aria-busy'), null, 'a real setup failure must stop loading and expose recovery');
            assert.deepEqual(errors, []);
            reports.push({ colorScheme, width, approvalToProgress: true, openingThenReading: true, trackerPreserved: true, completesOnReadiness: true, failureStopsLoading: true });
        } finally { await page.close(); }
    }
    const page = await browser.newPage({ reducedMotion: 'reduce' });
    try {
        await page.goto(base + '?preview=claude-developer');
        await page.getByRole('heading', { name: 'Enable Developer Mode to continue' }).waitFor();
        await page.getByRole('button', { name: 'Check & continue', exact: true }).click();
        await page.getByRole('heading', { name: 'Rasta is installed in Claude' }).waitFor();
        reports.push({ developerModeGuide: true });
        await page.goto(base + '?preview=claude-upgrade');
        await page.getByRole('heading', { name: 'Update your Claude connection' }).waitFor();
        await page.getByRole('button', { name: 'Update Claude connection', exact: true }).click();
        await page.getByRole('button', { name: 'Simulate Launch', exact: true }).waitFor();
        await page.evaluate(() => { window.__installationStages = document.querySelector('ol[aria-label="Installation stages"]'); });
        await page.getByRole('button', { name: 'Simulate Launch', exact: true }).click();
        await page.getByRole('heading', { name: 'Allow access' }).waitFor();
        assert.equal(await page.evaluate(() => window.__installationStages === document.querySelector('ol[aria-label="Installation stages"]')), true, 'same stage tracker remains mounted from preparation through approval');
        assert.match(await page.getByRole('list', { name: 'Installation stages' }).locator('[aria-current=step]').innerText(), /^Access/);
        reports.push({ existingConnectionUpgrade: true, automaticGuideAfterLaunch: true, sameInstallationStageTracker: true, activeStage: 'Access' });
        await page.getByRole('button', { name: 'Close', exact: true }).click();
        await page.getByRole('button', { name: 'Open T3 Code settings', exact: true }).click();
        assert.equal(await page.getByRole('list', { name: 'Installation stages' }).getByRole('listitem').count(), 4, 'other connections retain four steps');
        assert.equal(await page.getByRole('button', { name: 'Why Rasta needs access', exact: true }).count(), 0);
        reports.push({ otherConnectionsUnchanged: true });
        const priorities = await page.evaluate(async () => {
            const { connectionPhase } = await import('/src/model.ts');
            const app = { id: 'claude', installed: true, startup: { phase: 'connecting', at: 200 }, operation: { phase: 'failed', startedAt: 100 } };
            return {
                oldFailure: connectionPhase(app).phase,
                newerFailure: connectionPhase({ ...app, operation: { phase: 'failed', startedAt: 300 } }).phase,
                newerInstall: connectionPhase({ ...app, operation: { phase: 'ready-to-install', startedAt: 300 } }).phase,
                removal: connectionPhase({ ...app, removalPhase: 'removing' }).phase,
                newerRequestFailure: connectionPhase({ ...app, requestFailure: { phase: 'failed', startedAt: 300 } }).phase,
                attachedWithoutReadiness: connectionPhase({ ...app, startup: { phase: 'attached', at: 200 } }).phase,
            };
        });
        assert.deepEqual(priorities, { oldFailure: 'reopening', newerFailure: 'failed', newerInstall: 'ready-to-install', removal: 'starting', newerRequestFailure: 'failed', attachedWithoutReadiness: 'failed' });
        reports.push({ freshStatusPrecedence: priorities });
    } finally { await page.close(); }
    console.log(JSON.stringify({ result: 'passed', engine, source: 'Localhost simulated connections only; no host data or OS settings changed', reports }, null, 2));
} finally { await browser.close(); }
