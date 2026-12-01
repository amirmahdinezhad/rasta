import test, { mock } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import childProcess, { execFileSync, spawnSync } from 'node:child_process';
import { syncBuiltinESMExports } from 'node:module';
import { nativeFixture } from './helpers/native-fixture.js';
import { resolveDesktopApp } from '../bin/lib/desktop-apps.js';
import { stageT3Launcher, commitT3Launcher, t3LauncherReceipt, removeT3Launcher } from '../bin/lib/t3-launcher-install.js';
import { automaticConnectionAgent, checkClaudeAccess } from '../bin/lib/claude-automation.js';
import { continueClaudeSetup } from '../bin/lib/claude-setup.js';
const run = childProcess.execFileSync;

test('Claude installs through Rasta itself, migrates old launcher transactionally and never removes the manager', async t => {
    const home = fs.mkdtempSync(path.join(os.tmpdir(), 'rasta-manager-owned-'));
    const keys = ['ARTL_CODEX_STATE_HOME', 'ARTL_MANAGER_APP', 'ARTL_CLAUDE_AUTOMATION_HELPER'];
    const prior = Object.fromEntries(keys.map(key => [key, process.env[key]]));
    process.env.ARTL_CODEX_STATE_HOME = home; delete process.env.ARTL_MANAGER_APP;
    t.after(() => { mock.restoreAll(); syncBuiltinESMExports(); for (const key of keys) { if (prior[key] === undefined) delete process.env[key]; else process.env[key] = prior[key]; } fs.rmSync(home, { recursive: true, force: true }); });
    mock.method(childProcess, 'execFileSync', (file, args, options) => {
        if (file === '/usr/bin/codesign' && args.some(arg => typeof arg === 'string' && arg.includes('anchor apple generic'))) return '';
        return run(file, args, options);
    }); syncBuiltinESMExports();
    const fixture = await nativeFixture(path.join(home, 'vendor'), '6.28899.6', true, 'claude');
    const info = path.join(fixture.app, 'Contents/Info.plist');
    const metadata = JSON.parse(run('/usr/bin/plutil', ['-convert', 'json', '-o', '-', info], { encoding: 'utf8' }));
    fs.writeFileSync(info, JSON.stringify({ ...metadata, CFBundleIconFile: 'Host.icns' }));
    run('/usr/bin/plutil', ['-convert', 'xml1', info]); fs.writeFileSync(path.join(fixture.app, 'Contents/Resources/Host.icns'), 'icon');
    const bundle = resolveDesktopApp('claude', fixture.app), archive = fs.readFileSync(bundle.archive);
    const support = path.join(home, 'Library/Application Support/Rasta Claude');
    const runtime = path.join(support, 'ui-runtimes/first'); fs.mkdirSync(runtime, { recursive: true }); fs.copyFileSync('/usr/bin/true', path.join(runtime, 'rasta-ui'));
    const config = { runtime, agentVersion: '1.0.0' };
    const old = stageT3Launcher(bundle, config); commitT3Launcher(old); fs.rmSync(old.staging, { recursive: true });
    const manager = path.join(home, 'Applications/Rasta.app'); fs.mkdirSync(path.join(manager, 'Contents/MacOS'), { recursive: true });
    fs.copyFileSync('/usr/bin/true', path.join(manager, 'Contents/MacOS/Rasta'));
    fs.writeFileSync(path.join(manager, 'Contents/Info.plist'), JSON.stringify({ CFBundleIdentifier: 'dev.rasta.manager', CFBundleExecutable: 'Rasta' }));
    run('/usr/bin/plutil', ['-convert', 'xml1', path.join(manager, 'Contents/Info.plist')]); run('/usr/bin/codesign', ['--force', '--sign', '-', manager]);
    const seal = fs.readFileSync(path.join(manager, 'Contents/_CodeSignature/CodeResources'));
    process.env.ARTL_MANAGER_APP = manager;
    const stage = stageT3Launcher(bundle, config); assert.equal(stage.managerConnection, true); assert.equal(stage.stagedApp, undefined);
    const rename = fs.renameSync, external = path.join(support, 'launcher-connection.json');
    const oldReceipt = fs.readFileSync(external);
    mock.method(fs, 'renameSync', (from, to) => { if (to === external) throw Error('Simulated state failure'); return rename(from, to); });
    assert.throws(() => commitT3Launcher(stage), /state failure/); fs.renameSync.mock.restore();
    assert.ok(fs.existsSync(old.launcher)); assert.deepEqual(fs.readFileSync(external), oldReceipt);
    commitT3Launcher(stage); fs.rmSync(stage.staging, { recursive: true });
    assert.equal(fs.existsSync(old.launcher), false);
    const receipt = t3LauncherReceipt(bundle); assert.equal(receipt.connectionMode, 'manager'); assert.equal(receipt.launcher, manager);
    for (let i = 0; i < 2; i++) { const next = stageT3Launcher(bundle, config); commitT3Launcher(next); fs.rmSync(next.staging, { recursive: true }); }
    assert.deepEqual(fs.readFileSync(path.join(manager, 'Contents/_CodeSignature/CodeResources')), seal);
    assert.deepEqual(fs.readFileSync(bundle.archive), archive);
    const agent = automaticConnectionAgent(bundle.app, manager);
    const plist = JSON.parse(run('/usr/bin/plutil', ['-convert', 'json', '-o', '-', agent.file], { encoding: 'utf8' }));
    assert.deepEqual(plist.ProgramArguments, ['/usr/bin/open', '-g', '-a', manager, '--args', '--claude-background']);
    const calls = [];
    continueClaudeSetup('retry', { resolve: () => bundle, verify: () => {}, run: (file, args) => calls.push([file, args]) });
    assert.deepEqual(calls, [['/usr/bin/open', ['-a', manager, 'rasta://connection/claude?connect=1']]]);
    process.env.ARTL_CLAUDE_AUTOMATION_HELPER = path.join(manager, 'Contents/MacOS/Rasta');
    const checks = [];
    await checkClaudeAccess(bundle, receipt, { requestAccess: true, run: (file, args, options) => { checks.push([file, args]); if (file === '/usr/bin/plutil') return run(file, args, options); return ''; } });
    assert.ok(checks.some(([file, args]) => file.endsWith('/MacOS/Rasta') && args[0] === '--claude-check-access'));
    assert.equal(removeT3Launcher(bundle), true); assert.ok(fs.existsSync(manager)); assert.equal(fs.existsSync(external), false);
});

test('native manager receipt validates exact Rasta ownership and rejects redirected or foreign state', t => {
    const home = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'rasta-manager-receipt-')));
    t.after(() => fs.rmSync(home, { recursive: true, force: true }));
    const app = path.join(home, 'Rasta.app'), contents = path.join(app, 'Contents'); fs.mkdirSync(contents, { recursive: true });
    fs.writeFileSync(path.join(contents, 'Info.plist'), JSON.stringify({ CFBundleIdentifier: 'dev.rasta.manager', CFBundleExecutable: 'Rasta' }));
    run('/usr/bin/plutil', ['-convert', 'xml1', path.join(contents, 'Info.plist')]);
    const support = path.join(home, 'Library/Application Support/Rasta Claude'); fs.mkdirSync(support, { recursive: true });
    const file = path.join(support, 'launcher-connection.json'), receipt = { schema: 3, connectionMode: 'manager', target: 'claude', launcher: app, app: '/Applications/Claude.app', runtime: path.join(support, 'ui-runtimes/current') };
    fs.mkdirSync(receipt.runtime, { recursive: true }); fs.writeFileSync(file, JSON.stringify(receipt), { mode: 0o600 });
    const main = path.join(home, 'main.swift'), binary = path.join(home, 'check');
    fs.writeFileSync(main, 'import Foundation\ndo { let data = try launcherConnectionData(bundle: Bundle(path: CommandLine.arguments[1])!, home: URL(fileURLWithPath: CommandLine.arguments[2])); print(data.count) } catch { exit(20) }\n');
    run('/usr/bin/xcrun', ['swiftc', '-swift-version', '5', main, path.resolve('native/ClaudeAutoConnect.swift'), '-o', binary], { stdio: 'pipe' });
    const check = () => spawnSync(binary, [app, home], { timeout: 3000 }).status;
    assert.equal(check(), 0);
    for (const changed of [{ launcher: '/Other/Rasta.app' }, { runtime: '/Other/runtime' }, { target: 't3' }, { schema: 2 }, { connectionMode: 'launcher' }]) { fs.writeFileSync(file, JSON.stringify({ ...receipt, ...changed })); assert.equal(check(), 20); }
    fs.writeFileSync(file, JSON.stringify(receipt)); fs.chmodSync(file, 0o644); assert.equal(check(), 20); fs.chmodSync(file, 0o600);
    fs.renameSync(file, file + '.other'); fs.symlinkSync(file + '.other', file); assert.equal(check(), 20);
});

test('the detached Library worker receives the exact manager location and no unrelated environment', async t => {
    const { launchGUIJob, guiPaths, releaseGUIJob } = await import('../bin/lib/gui-runtime.js');
    const home = fs.mkdtempSync(path.join(os.tmpdir(), 'rasta-manager-worker-'));
    const previous = process.env.ARTL_MANAGER_APP;
    t.after(() => { if (previous === undefined) delete process.env.ARTL_MANAGER_APP; else process.env.ARTL_MANAGER_APP = previous; fs.rmSync(home, { recursive: true, force: true }); });
    process.env.ARTL_MANAGER_APP = '/Applications/Rasta.app';
    const paths = guiPaths(path.join(home, 'support'));
    const job = await launchGUIJob('repair', { app: '/Applications/Claude.app', runtime: '/scoped/runtime' }, { paths, run: (file, args, opts) => { if (file === '/usr/bin/plutil') return execFileSync(file, args, opts); } });
    const plist = JSON.parse(fs.readFileSync(path.join(paths.jobs, job.id, 'once.plist'), 'utf8').startsWith('{')
        ? fs.readFileSync(path.join(paths.jobs, job.id, 'once.plist'), 'utf8')
        : execFileSync('/usr/bin/plutil', ['-convert', 'json', '-o', '-', path.join(paths.jobs, job.id, 'once.plist')], { encoding: 'utf8' }));
    assert.equal(plist.EnvironmentVariables.ARTL_MANAGER_APP, '/Applications/Rasta.app');
    assert.equal(plist.EnvironmentVariables.NODE_OPTIONS, undefined);
    releaseGUIJob(job.id, paths);
});
