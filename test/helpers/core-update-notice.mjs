import assert from 'node:assert/strict';

export async function testCoreUpdateNotice(browser, base, engine) {
    const context = await browser.newContext({ viewport: { width: 940, height: 780 }, reducedMotion: 'reduce' });
    try {
        const page = await context.newPage();
        page.setDefaultTimeout(10_000);
        const errors = []; page.on('pageerror', error => errors.push(error.message));
        await page.clock.install();
        await page.addInitScript(() => {
            window.fixtureVersion = sessionStorage.getItem('fixtureVersion') || '1.0.5';
            window.fixtureOffer = sessionStorage.getItem('fixtureOffer') || '1.0.6';
            window.fixtureOffline = sessionStorage.getItem('fixtureOffline') === 'true';
            window.fixtureCore = JSON.parse(sessionStorage.getItem('fixtureCore') || 'null');
            // Existing acknowledgements must not suppress an uninstalled release.
            localStorage.setItem('rasta.seenUpdateVersions', '["1.0.6"]');
            window.fixtureCalls = [];
            window.rastaPreview = async request => {
                window.fixtureCalls.push(request.action);
                if (request.action === 'core-check') {
                    if (window.fixtureOffline) throw Error('Simulated offline check');
                    return { version: window.fixtureOffer };
                }
                if (request.action === 'core-update') {
                    window.fixtureCore = { phase: 'ready', version: window.fixtureOffer };
                    sessionStorage.setItem('fixtureCore', JSON.stringify(window.fixtureCore));
                }
                if (request.action === 'core-install') {
                    window.fixtureVersion = window.fixtureCore.version;
                    window.fixtureCore = null;
                    sessionStorage.setItem('fixtureVersion', window.fixtureVersion);
                    sessionStorage.removeItem('fixtureCore');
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

        // A failed silent daily check keeps the authenticated offer and marker.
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
        assert.equal(await page.locator('[data-slot=update-dot]').count(), 1, 'viewing settings does not acknowledge installation');
        assert.deepEqual(await page.evaluate(() => JSON.parse(localStorage.getItem('rasta.seenUpdateVersions'))), ['1.0.6']);
        await settings.getByRole('button', { name: 'Simulate download', exact: true }).click();
        const confirmation = page.getByRole('alertdialog', { name: 'Download Rasta 1.0.6?' });
        await confirmation.waitFor();
        await confirmation.getByRole('button', { name: 'Cancel' }).click();
        assert.equal(await page.evaluate(() => window.fixtureCalls.includes('core-update')), false, 'view and cancellation never download');
        await page.keyboard.press('Escape');
        await page.evaluate(() => sessionStorage.setItem('fixtureOffline', 'true'));
        await page.reload();
        await settingsButton.waitFor();
        await page.waitForFunction(() => window.fixtureCalls.includes('core-check'), null, { timeout: 10_000 });
        assert.equal(await page.locator('[data-slot=update-dot]').count(), 1, 'pending update survives an offline reopen');
        assert.equal(await page.evaluate(() => localStorage.getItem('rasta.pendingUpdateVersion')), '1.0.6');
        assert.equal(await page.locator('[data-sonner-toast]').count(), 0);

        // A newer authenticated offer replaces the saved version.
        await page.evaluate(() => {
            window.fixtureOffline = false;
            sessionStorage.removeItem('fixtureOffline');
            window.fixtureOffer = '1.0.7';
            sessionStorage.setItem('fixtureOffer', '1.0.7');
        });
        await page.clock.fastForward(86_400_000);
        await page.waitForFunction(() => localStorage.getItem('rasta.pendingUpdateVersion') === '1.0.7');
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
        assert.equal(await page.locator('[data-slot=update-dot]').count(), 1, 'download alone does not clear the marker');
        await page.keyboard.press('Escape');
        await page.evaluate(() => sessionStorage.setItem('fixtureOffline', 'true'));
        await page.reload();
        await settingsButton.click();
        await restart.waitFor();
        assert.equal(await page.locator('[data-slot=update-dot]').count(), 1, 'ready-to-install update survives reopening offline');
        await restart.click();
        await settings.getByRole('button', { name: 'Check for update', exact: true }).waitFor();
        assert.equal(await page.locator('[data-slot=update-dot]').count(), 0);
        assert.equal(await page.evaluate(() => localStorage.getItem('rasta.pendingUpdateVersion')), null);
        await page.reload();
        await page.getByRole('button', { name: 'Rasta settings', exact: true }).waitFor();
        await page.waitForFunction(() => window.fixtureCalls.includes('core-check'));
        assert.equal(await page.locator('[data-slot=update-dot]').count(), 0, 'installed update stays clear after offline reopen');
        assert.deepEqual(errors, [], engine + ': update notice has no browser errors');
        console.log('PASS: ' + engine + ' pending update persists through settings, cancellation, offline reopen and download; clears only after installation.');
    } finally { await context.close(); }
}
