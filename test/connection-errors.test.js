import test from 'node:test';
import assert from 'node:assert/strict';
import { connectionFailure } from '../bin/lib/connection-errors.js';

const publisherFailure = 'Command failed: /usr/bin/codesign --verify --deep --strict --test-requirement =identifier "com.google.antigravity" and anchor apple generic and certificate leaf[subject.OU] = "EQHXZ8M8AV" /Applications/Antigravity.app\ntest-requirement: code failed to satisfy specified code requirement(s)\n';

test('a saved publisher verification failure requests an official host reinstall', () => {
    const result = connectionFailure({ code: 'installation-failed', message: publisherFailure });
    assert.equal(result.code, 'app-verification-failed');
    assert.equal(result.error, publisherFailure);
});

test('package signing and unrelated errors retain their own recovery reason', () => {
    for (const message of [
        'Command failed: /usr/bin/codesign --verify --strict --test-requirement =identifier "dev.rasta.manager" /Applications/Rasta.app',
        'Command failed: /usr/bin/codesign --force --sign - /Applications/Antigravity.app',
        'Installation was interrupted.',
    ]) assert.equal(connectionFailure({ message }).code, 'installation-failed');
    assert.equal(connectionFailure({ code: 'verification-failed', message: publisherFailure }).code, 'verification-failed');
    assert.equal(connectionFailure({ message: publisherFailure + 'No space left on device\n' }).code, 'insufficient-disk-space');
});
