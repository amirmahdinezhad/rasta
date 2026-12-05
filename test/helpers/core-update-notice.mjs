import assert from 'node:assert/strict';

export async function testCoreUpdateNotice(browser, base, engine) {
    const context = await browser.newContext({ viewport: { width: 940, height: 780 }, reducedMotion: 'reduce' });
    try {
        const page = await context.newPage();
        page.setDefaultTimeout(10_000);
        const errors = []; page.on('pageerror', error => errors.push(error.message));
        await page.clock.install();
        await page.addInitScript(() => {
            window.fixtureVersion = '1.0.5';
            window.fixtureOffer = '1.0.6';
            window.fixtureOffline = false;
            window.fixtureCalls = [];
            window.rastaPreview = async request => {
                window.fixtureCalls.push(request.action);
                if (request.action === 'core-check') {
                    if (window.fixtureOffline) throw Error('Simulated offline check');
                    return { version: window.fixtureOffer };
                }
                if (request.action === 'core-update') window.fixtureCore = { phase: 'ready', version: window.fixtureOffer };
                if (request.action === 'core-install') {
                    window.fixtureVersion = window.fixtureCore.version;
                    window.fixtureCore = null;
                }
                return { version: window.fixtureVersion, apps: [], coreUpdate: window.fixtureCore };
            };
        });
        await page.goto(base);
        const settingsButton = page.getByRole('button', { name: 'Rasta settings · Update available', exact: true });
        await settingsButton.waitFor();
        const dot = settingsButton.locator('[data-slot=update-dot]');
        assert.equal(await dot.getAttribute('aria-hidden'), 'true');
        for (const [scheme, color] of [['light', 'rgb(38, 112, 79)'], ['dark', 'rgb(150, 211, 179)']]) {
            await page.emulateMedia({ colorScheme: scheme });
            await page.waitForFunction(expected => getComputedStyle(document.querySelector('[data-slot=update-dot]')).backgroundColor === expected, color, { timeout: 10_000 });
            assert.equal(await dot.evaluate(el => getComputedStyle(el).animationName), 'none');
        }
        assert.equal(await page.getByRole('alertdialog').count(), 0, 'discovery does not open a confirmation');
        assert.equal(await page.evaluate(() => window.fixtureCalls.filter(x => x === 'core-check').length), 1);
        assert.equal(await page.evaluate(() => window.fixtureCalls.includes('core-update')), false);

        // A failed silent daily check keeps the authenticated offer and unread marker.
        await page.evaluate(() => { window.fixtureOffline = true; });
        await page.clock.fastForward(86_400_000);
        await page.waitForFunction(() => window.fixtureCalls.filter(x => x === 'core-check').length === 2, null, { timeout: 10_000 });
        assert.equal(await settingsButton.count(), 1);
        assert.equal(await page.locator('[data-sonner-toast]').count(), 0);
        await page.evaluate(() => { window.fixtureOffline = false; });

        await settingsButton.press('Enter');
        const settings = page.getByRole('dialog', { name: 'Rasta settings', exact: true });
        await settings.getByText('Rasta 1.0.6 is available.', { exact: true }).waitFor();
        await page.clock.runFor(50);
        await page.locator('header button[aria-label="Rasta settings"]').waitFor({ state: 'attached' });
        assert.equal(await page.locator('[data-slot=update-dot]').count(), 0);
        assert.deepEqual(await page.evaluate(() => JSON.parse(localStorage.getItem('rasta.seenUpdateVersions'))), ['1.0.6']);
        await settings.getByRole('button', { name: 'Simulate download', exact: true }).click();
        const confirmation = page.getByRole('alertdialog', { name: 'Download Rasta 1.0.6?' });
        await confirmation.waitFor();
        await confirmation.getByRole('button', { name: 'Cancel' }).click();
        assert.equal(await page.evaluate(() => window.fixtureCalls.includes('core-update')), false, 'view and cancellation never download');
        await page.keyboard.press('Escape');
        await page.reload();
        await page.getByRole('button', { name: 'Rasta settings', exact: true }).waitFor();
        await page.waitForFunction(() => window.fixtureCalls.includes('core-check'), null, { timeout: 10_000 });
        assert.equal(await page.locator('[data-slot=update-dot]').count(), 0, 'acknowledgement survives reload');

        // A later version gets a fresh notice; the existing version is still downloadable.
        await page.evaluate(() => { window.fixtureOffer = '1.0.7'; });
        await page.clock.fastForward(86_400_000);
        await settingsButton.waitFor();
        await page.setViewportSize({ width: 390, height: 640 });
        await settingsButton.click();
        await settings.getByText('Rasta 1.0.7 is available.', { exact: true }).waitFor();
        await page.clock.runFor(50);
        await settings.getByRole('button', { name: 'Simulate download', exact: true }).click();
        await page.getByRole('alertdialog').getByRole('button', { name: 'Simulate download', exact: true }).click();
        const restart = settings.getByRole('button', { name: 'Simulate restart and update', exact: true });
        await restart.waitFor();
        assert.equal(await page.evaluate(() => window.fixtureCalls.includes('core-install')), false, 'download never installs automatically');
        await page.keyboard.press('Escape');
        await page.getByRole('button', { name: 'Rasta settings', exact: true }).click();
        await restart.waitFor();
        await restart.click();
        await settings.getByRole('button', { name: 'Check for update', exact: true }).waitFor();
        assert.equal(await page.locator('[data-slot=update-dot]').count(), 0);
        assert.deepEqual(errors, [], engine + ': update notice has no browser errors');
        console.log('PASS: ' + engine + ' silent daily discovery, offline retention, version acknowledgement, new notice, narrow settings and explicit download/restart.');
    } finally { await context.close(); }
}
