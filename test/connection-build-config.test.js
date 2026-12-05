import test from 'node:test';
import assert from 'node:assert/strict';
import { connectionBuildConfiguration } from '../tools/connection-build-config.mjs';

const config = {
    feedUrl: 'https://example.test/codex.json',
    t3FeedUrl: 'https://example.test/t3.json',
    antigravityFeedUrl: 'https://example.test/antigravity.json',
    publicKey: 'fixture-key',
    supportedAppVersions: ['codex-version'],
    supportedT3Versions: ['t3-version'],
};

for (const target of ['codex', 't3', 'antigravity', 'opencode', 'zcode', 'grokbot']) {
    test(`ordinary ${target} packages select the Applications launcher installation path`, () => {
        const packaged = connectionBuildConfiguration(structuredClone(config), target, { releaseBuildId: 'reviewed-source' });
        assert.equal(packaged.launcherTarget, target);
        assert.equal(packaged.launcherOnly, true);
        assert.equal(packaged.libraryUpdatesOnly, true);
        assert.equal(packaged.publicKey, config.publicKey);
        assert.equal(packaged.feedUrl, target === 'codex' ? config.feedUrl : config[`${target}FeedUrl`] || null);
    });
}

test('local test packages also select launchers without an extra opt-in', () => {
    for (const target of ['codex', 't3', 'antigravity']) {
        const packaged = connectionBuildConfiguration(structuredClone(config), target, { localTestBuildId: 'local-source' });
        assert.equal(packaged.launcherTarget, target);
        assert.equal(packaged.launcherOnly, true);
    }
});

test('Claude debugger trials retain their explicit selection', () => {
    const ordinary = connectionBuildConfiguration(structuredClone(config), 'claude');
    assert.equal(ordinary.launcherTarget, undefined);
    assert.equal(ordinary.claudeInspector, undefined);
    const trial = connectionBuildConfiguration(structuredClone(config), 'claude', { launcherTrial: true });
    assert.equal(trial.launcherTarget, 'claude');
    assert.equal(trial.launcherOnly, true);
    assert.equal(trial.claudeInspector, true);
});
