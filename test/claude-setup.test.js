import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { writeClaudeConnectionStatus, readClaudeConnectionStatus } from '../bin/lib/claude-connection-status.js';
import { continueClaudeSetup } from '../bin/lib/claude-setup.js';
import { enableAutomaticDebugger } from '../bin/lib/claude-automation.js';
import { execFileSync } from 'node:child_process';

test('Claude setup status is scoped to current runtime and refuses stale, redirected or exposed records', t => {
    const home = fs.mkdtempSync(path.join(os.tmpdir(), 'rasta-setup-status-'));
    t.after(() => fs.rmSync(home, { recursive: true, force: true }));
    const runtime = path.join(home, 'Library/Application Support/Rasta Claude/ui-runtimes/current'); fs.mkdirSync(runtime, { recursive: true });
    const receipt = { target: 'claude', app: '/Applications/Claude.app', runtime };
    const file = path.join(path.dirname(path.dirname(runtime)), 'claude-connection-status.json');
    const status = writeClaudeConnectionStatus(receipt, 'needs-action', 'claude-accessibility-required');
    assert.equal(readClaudeConnectionStatus(receipt).code, 'claude-accessibility-required');
    assert.equal(fs.statSync(file).mode & 0o777, 0o600);
    assert.equal(readClaudeConnectionStatus({ ...receipt, runtime: runtime + '-new' }), null);
    assert.equal(readClaudeConnectionStatus({ ...receipt, app: '/Other.app' }), null);
    for (const changed of [{ code: 'unknown' }, { at: Date.now() + 60000 }, { schema: 3 }]) {
        fs.writeFileSync(file, JSON.stringify({ ...status, ...changed })); assert.equal(readClaudeConnectionStatus(receipt), null);
    }
    fs.writeFileSync(file, JSON.stringify(status)); fs.chmodSync(file, 0o644); assert.equal(readClaudeConnectionStatus(receipt), null); fs.chmodSync(file, 0o600);
    const other = file + '.other'; fs.renameSync(file, other); fs.symlinkSync(other, file); assert.equal(readClaudeConnectionStatus(receipt), null); fs.unlinkSync(file);
    writeClaudeConnectionStatus(receipt, 'attached'); assert.equal(readClaudeConnectionStatus(receipt).phase, 'attached');
    assert.throws(() => writeClaudeConnectionStatus({ ...receipt, target: 't3' }, 'attached'), /owner/);
});

test('setup buttons verify the installed connection and use only fixed local actions and paths', () => {
    const bundle = { app: '/Applications/Claude.app' }, launcher = '/Applications/Claude (with Rasta).app';
    const calls = [], checks = [];
    const options = { resolve: () => bundle, receipt: () => ({ app: bundle.app, launcher }), verify: value => checks.push(value), run: (file, args) => calls.push([file, args]) };
    for (const action of ['open-settings', 'show-app', 'retry']) assert.equal(continueClaudeSetup(action, options).opened, true);
    assert.equal(checks.length, 3);
    assert.deepEqual(calls, [
        ['/usr/bin/open', ['x-apple.systempreferences:com.apple.preference.security?Privacy_Accessibility']],
        ['/usr/bin/open', ['-R', launcher]], ['/usr/bin/open', [launcher]],
    ]);
    assert.throws(() => continueClaudeSetup('reset-permissions', options), /Unknown/);
    assert.throws(() => continueClaudeSetup('retry', { ...options, receipt: () => null }), /Prepare/);
    assert.throws(() => continueClaudeSetup('retry', { ...options, verify: () => { throw Error('Invalid publisher'); } }), /Invalid publisher/);
    assert.equal(calls.length, 3, 'no OS action after refused ownership or signature');
});

test('structured native permission reasons reach the connection instead of a generic startup error', async t => {
    const home = fs.mkdtempSync(path.join(os.tmpdir(), 'rasta-setup-code-'));
    const launcher = path.join(home, 'Claude (with Rasta).app'); fs.mkdirSync(path.join(launcher, 'Contents'), { recursive: true });
    fs.writeFileSync(path.join(launcher, 'Contents/Info.plist'), JSON.stringify({ CFBundleIdentifier: 'dev.rasta.claude.launcher', CFBundleExecutable: 'helper' }));
    const previous = process.env.ARTL_CLAUDE_AUTOMATION_HELPER; process.env.ARTL_CLAUDE_AUTOMATION_HELPER = path.join(launcher, 'Contents/MacOS/helper');
    t.after(() => { fs.rmSync(home, { recursive: true, force: true }); if (previous === undefined) delete process.env.ARTL_CLAUDE_AUTOMATION_HELPER; else process.env.ARTL_CLAUDE_AUTOMATION_HELPER = previous; });
    for (const code of ['claude-accessibility-required', 'claude-developer-mode-required', 'claude-menu-unavailable']) {
        const run = (file, args, opts) => {
            if (file === '/usr/bin/plutil') return execFileSync(file, args, opts);
            if (file === '/usr/bin/codesign') return '';
            throw Object.assign(Error('helper failed'), { stderr: JSON.stringify({ code, message: 'Complete this setup step.' }) });
        };
        await assert.rejects(enableAutomaticDebugger({ app: '/Applications/Claude.app' }, { launcher }, 42, { run }), error => error.code === code);
    }
});

test('Claude connection publishes real steps, clears the old permission reason and times out interrupted work', t => {
    const home = fs.mkdtempSync(path.join(os.tmpdir(), 'rasta-connect-progress-'));
    t.after(() => fs.rmSync(home, { recursive: true, force: true }));
    const runtime = path.join(home, 'ui-runtimes/current'); fs.mkdirSync(runtime, { recursive: true });
    const receipt = { target: 'claude', app: '/Applications/Claude.app', runtime };
    writeClaudeConnectionStatus(receipt, 'needs-action', 'claude-accessibility-required');
    for (const step of ['checking-access', 'opening-claude', 'applying-reading']) {
        writeClaudeConnectionStatus(receipt, 'connecting', undefined, step);
        const value = readClaudeConnectionStatus(receipt);
        assert.equal(value.phase, 'connecting'); assert.equal(value.step, step); assert.equal(value.code, undefined);
    }
    const file = path.join(path.dirname(path.dirname(runtime)), 'claude-connection-status.json');
    const value = readClaudeConnectionStatus(receipt);
    fs.writeFileSync(file, JSON.stringify({ ...value, step: 'unknown' })); assert.equal(readClaudeConnectionStatus(receipt), null);
    fs.writeFileSync(file, JSON.stringify({ ...value, at: Date.now() - 61000 }));
    assert.equal(readClaudeConnectionStatus(receipt).code, 'claude-connection-failed');
    writeClaudeConnectionStatus(receipt, 'needs-action', 'claude-developer-mode-required');
    assert.equal(readClaudeConnectionStatus(receipt).phase, 'needs-action');
    writeClaudeConnectionStatus(receipt, 'attached'); assert.equal(readClaudeConnectionStatus(receipt).step, undefined);
});
