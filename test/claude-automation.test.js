import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { automaticConnectionAgent, removeAutomaticConnection, enableAutomaticDebugger, checkClaudeAccess } from '../bin/lib/claude-automation.js';

function fixture(t) {
    const home = fs.mkdtempSync(path.join(os.tmpdir(), 'rasta-claude-agent-'));
    t.after(() => fs.rmSync(home, { recursive: true, force: true }));
    const launcher = path.join(home, 'Claude (with Rasta).app');
    fs.mkdirSync(path.join(launcher, 'Contents'), { recursive: true });
    fs.writeFileSync(path.join(launcher, 'Contents/Info.plist'), JSON.stringify({ CFBundleIdentifier: 'dev.rasta.claude.launcher', CFBundleExecutable: 'Claude (with Rasta)' }));
    const calls = [];
    const run = (file, args, options) => {
        calls.push([file, args]);
        if (file === '/usr/bin/codesign' || file === '/bin/launchctl') return '';
        if (file === '/usr/bin/plutil') return execFileSync(file, args, options);
        return '';
    };
    return { home, launcher, calls, run, app: '/Applications/Claude.app' };
}

test('two registrations keep one scoped login agent; removal preserves other connections', t => {
    const f = fixture(t);
    const other = path.join(f.home, 'Library/LaunchAgents/unrelated.plist');
    for (let i = 0; i < 2; i++) {
        const result = automaticConnectionAgent(f.app, f.launcher, f);
        fs.writeFileSync(other, 'unrelated');
        const agent = JSON.parse(execFileSync('/usr/bin/plutil', ['-convert', 'json', '-o', '-', result.file], { encoding: 'utf8' }));
        assert.deepEqual(agent.ProgramArguments, [path.join(f.launcher, 'Contents/MacOS/Claude (with Rasta)'), '--observe']);
        assert.equal(agent.RastaApp, f.app);
        assert.equal(agent.RunAtLoad, true);
        assert.deepEqual(fs.readdirSync(path.dirname(result.file)).sort(), ['dev.rasta.claude.autoconnect.plist', 'unrelated.plist']);
    }
    assert.equal(removeAutomaticConnection(f.app, f), true);
    assert.equal(fs.readFileSync(other, 'utf8'), 'unrelated');
    assert.equal(removeAutomaticConnection(f.app, f), false);
});

test('an agent owned by another Claude installation cannot be replaced or removed', t => {
    const f = fixture(t);
    automaticConnectionAgent('/Other/Claude.app', f.launcher, f);
    assert.throws(() => automaticConnectionAgent(f.app, f.launcher, f), /another installation/);
    assert.throws(() => removeAutomaticConnection(f.app, f), /another installation/);
});

test('automatic debugger can execute only the helper selected by its verified launcher', async t => {
    const f = fixture(t);
    const previous = process.env.ARTL_CLAUDE_AUTOMATION_HELPER;
    t.after(() => { if (previous === undefined) delete process.env.ARTL_CLAUDE_AUTOMATION_HELPER; else process.env.ARTL_CLAUDE_AUTOMATION_HELPER = previous; });
    delete process.env.ARTL_CLAUDE_AUTOMATION_HELPER;
    await assert.rejects(enableAutomaticDebugger({ app: f.app }, f, 42, f), /Open Claude/);
    const helper = path.join(f.launcher, 'Contents/MacOS/Claude (with Rasta)');
    process.env.ARTL_CLAUDE_AUTOMATION_HELPER = helper;
    const result = await enableAutomaticDebugger({ app: f.app }, f, 42, { ...f, endpoint: async pid => pid === 42 ? 'ws://127.0.0.1:9229/trial' : null });
    assert.equal(result, 'ws://127.0.0.1:9229/trial');
    assert.ok(f.calls.some(([file, args]) => file === helper && JSON.stringify(args) === JSON.stringify(['--claude-enable-debugger', f.app, '42'])));
});

test('access preflight invokes only the validated helper, without a host PID or debugger request', async t => {
    const f = fixture(t), previous = process.env.ARTL_CLAUDE_AUTOMATION_HELPER;
    t.after(() => { if (previous === undefined) delete process.env.ARTL_CLAUDE_AUTOMATION_HELPER; else process.env.ARTL_CLAUDE_AUTOMATION_HELPER = previous; });
    const helper = path.join(f.launcher, 'Contents/MacOS/Claude (with Rasta)');
    process.env.ARTL_CLAUDE_AUTOMATION_HELPER = helper;
    await checkClaudeAccess({ app: f.app }, f, { ...f, requestAccess: true, endpoint: () => { throw Error('Must not inspect'); } });
    assert.ok(f.calls.some(([file, args]) => file === helper && JSON.stringify(args) === JSON.stringify(['--claude-check-access', f.app, '--request-access'])));
    assert.equal(f.calls.some(([, args]) => args.includes('--claude-enable-debugger')), false);
});
