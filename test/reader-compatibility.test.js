import test from 'node:test';
import assert from 'node:assert/strict';
import { readerCompatibility } from '../bin/lib/t3-launcher-install.js';

test('Claude requires its explicit inspector mode and reports in-app reading', () => {
    const bundle = { target: 'claude', version: '6.28899.6' };
    assert.equal(readerCompatibility(bundle, { launcherTarget: 'claude' }), null);
    const config = { launcherTarget: 'claude', claudeInspector: true };
    assert.equal(readerCompatibility(bundle, { ...config, blockedAppVersions: [bundle.version] }).compatible, false);
    assert.equal(readerCompatibility(bundle, config, { blockedAppVersions: [bundle.version] }).compatible, false);
    assert.equal(readerCompatibility({ target: 't3', version: '9.0.0' }, config), null);
    assert.match(readerCompatibility(bundle, { launcherTarget: 'claude', claudeInspector: true }).message, /inside Claude automatically/);
});
