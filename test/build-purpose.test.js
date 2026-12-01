import { test } from 'node:test';
import assert from 'node:assert/strict';
import { buildPurpose } from '../tools/build-purpose.mjs';

test('same-version test output skips release suites; explicit release and version changes require them', () => {
    const base = { currentVersion: '1.0.0', requestedVersion: '1.0.0' };
    const local = buildPurpose(base);
    assert.equal(local.purpose, 'local-test');
    assert.equal(local.full, false);
    assert.ok(local.skipped.includes('security-scans'));
    assert.equal(buildPurpose({ ...base, requested: 'release' }).full, true);
    const changed = buildPurpose({ ...base, requestedVersion: '1.0.1', requested: 'test' });
    assert.equal(changed.full, true);
    assert.equal(changed.reason, 'version-change');
    assert.deepEqual(changed.skipped, []);
    assert.throws(() => buildPurpose({ ...base, requested: 'skip-all' }), /test or release/);
});
