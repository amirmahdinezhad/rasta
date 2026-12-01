import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { openClaudeForRequest, prepareClaudeForRequest } from '../bin/claude-launcher.js';

test('explicit Claude opens launch or foreground the host; observers never open a closed host', () => {
    const opened = [], app = '/Applications/Claude.app';
    const open = value => opened.push(value);
    assert.equal(openClaudeForRequest(app, { observe: true, running: () => null, open }), false);
    assert.equal(openClaudeForRequest(app, { observe: true, running: () => 42, open }), true);
    assert.deepEqual(opened, []);
    assert.equal(openClaudeForRequest(app, { running: () => null, open }), true);
    assert.equal(openClaudeForRequest(app, { running: () => 42, open }), true);
    assert.deepEqual(opened, [app, app]);
});

test('first setup checks access before opening Claude and passive observers never request permission', async () => {
    const bundle = { app: '/Applications/Claude.app' }, calls = [];
    const open = () => calls.push('open');
    const onAccessGranted = () => calls.push('granted');
    const denied = async () => { calls.push('access'); throw Error('Access denied'); };
    await assert.rejects(prepareClaudeForRequest(bundle, {}, { access: denied, open, onAccessGranted }), /Access denied/);
    assert.deepEqual(calls, ['access']);
    calls.length = 0;
    const access = async (_bundle, _receipt, options) => calls.push(options.requestAccess ? 'request' : 'check');
    assert.equal(await prepareClaudeForRequest(bundle, {}, { access, open, onAccessGranted }), true);
    assert.deepEqual(calls, ['request', 'granted', 'open']);
    calls.length = 0;
    assert.equal(await prepareClaudeForRequest(bundle, {}, { observe: true, running: () => null, access, open }), false);
    assert.deepEqual(calls, []);
    assert.equal(await prepareClaudeForRequest(bundle, {}, { observe: true, running: () => 42, access, open }), true);
    assert.deepEqual(calls, ['check']);
});

test('native delegate reopens after quit, activates an existing host and keeps clicks queued during attachment', { skip: process.platform !== 'darwin' }, () => {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), 'rasta-reopen-test-'));
    try {
        const main = path.join(root, 'main.swift'), binary = path.join(root, 'test');
        fs.writeFileSync(main, `import AppKit
import Foundation
let runtime = URL(fileURLWithPath: CommandLine.arguments[1]).appendingPathComponent("runtime")
try FileManager.default.createDirectory(at: runtime, withIntermediateDirectories: true)
FileManager.default.createFile(atPath: runtime.appendingPathComponent("node").path, contents: Data())
let data = try JSONSerialization.data(withJSONObject: ["runtime": runtime.path])
func settle(_ controller: ClaudeAutoConnection) {
    let deadline = Date().addingTimeInterval(3)
    while controller.busy && Date() < deadline { RunLoop.current.run(until: Date().addingTimeInterval(0.01)) }
    precondition(!controller.busy, "Native reopen did not finish")
}
let lock = NSLock()
var observations: [Bool] = []
func record(_ observe: Bool) { lock.lock(); observations.append(observe); lock.unlock() }
var pid: pid_t? = nil
let controller = ClaudeAutoConnection(app: "/Applications/Claude.app", runtime: runtime.path,
    connect: record, connectionData: { data }, runningPID: { _ in pid })
controller.check()
precondition(observations.isEmpty, "Observer launched a closed host")
_ = controller.applicationShouldHandleReopen(NSApplication.shared, hasVisibleWindows: false)
settle(controller)
precondition(observations == [false], "Second icon click must explicitly open Claude")
pid = 42
controller.check(); settle(controller)
controller.check(); settle(controller)
precondition(observations == [false, true], "One observer attach per host process")
_ = controller.applicationShouldHandleReopen(NSApplication.shared, hasVisibleWindows: false)
settle(controller)
precondition(observations == [false, true, false], "Existing host must foreground on explicit reopen")
pid = nil; controller.check()
precondition(controller.lastProcess == nil)
precondition(observations == [false, true, false], "Quit must not reopen Claude")
_ = controller.applicationShouldHandleReopen(NSApplication.shared, hasVisibleWindows: false)
settle(controller)
precondition(observations == [false, true, false, false], "Repeated close/open must still launch")
let started = DispatchSemaphore(value: 0), resume = DispatchSemaphore(value: 0)
let queued = ClaudeAutoConnection(app: "/Applications/Claude.app", runtime: runtime.path,
    connect: { observe in record(observe); if observe { started.signal(); resume.wait() } },
    connectionData: { data }, runningPID: { _ in 84 })
queued.check()
precondition(started.wait(timeout: .now() + 3) == .success)
_ = queued.applicationShouldHandleReopen(NSApplication.shared, hasVisibleWindows: false)
_ = queued.applicationShouldHandleReopen(NSApplication.shared, hasVisibleWindows: false)
resume.signal(); settle(queued)
precondition(Array(observations.suffix(2)) == [true, false], "Queued icon clicks must coalesce into one explicit launch")
var granted = false
let permissionController = ClaudeAutoConnection(app: "/Applications/Claude.app", runtime: runtime.path,
    connect: record, connectionData: { data }, permissionCheck: { granted }, runningPID: { _ in 90 })
permissionController.check(); settle(permissionController)
let countBeforeGrant = observations.count
permissionController.check(); settle(permissionController)
precondition(observations.count == countBeforeGrant, "Denied permission must not retry every timer tick")
granted = true
permissionController.check(); settle(permissionController)
precondition(observations.count == countBeforeGrant + 1 && observations.last == true, "Permission grant must automatically retry the same PID")
granted = false
let pending = ClaudeAutoConnection(app: "/Applications/Claude.app", runtime: runtime.path,
    connect: record, connectionData: { data }, permissionCheck: { granted }, runningPID: { _ in nil })
pending.openAfterPermission = true
pending.check(); settle(pending)
let beforeApproval = observations.count
granted = true
pending.check(); settle(pending)
precondition(observations.count == beforeApproval + 1 && observations.last == false, "Approval must resume the explicit first launch of a closed Claude")
pending.check(); settle(pending)
precondition(observations.count == beforeApproval + 1, "Approval must open only once")
let passive = ClaudeAutoConnection(app: "/Applications/Claude.app", runtime: runtime.path,
    connect: record, connectionData: { data }, permissionCheck: { granted }, runningPID: { _ in nil })
granted = false; passive.check(); granted = true; passive.check(); settle(passive)
precondition(observations.count == beforeApproval + 1, "A passive approval must not open a closed host")
let raced = ClaudeAutoConnection(app: "/Applications/Claude.app", runtime: runtime.path,
    connect: record, connectionData: { data }, permissionCheck: { true }, runningPID: { _ in nil })
raced.openAfterPermission = true; raced.check(); settle(raced)
precondition(observations.count == beforeApproval + 2 && observations.last == false, "Approval before observer startup must not lose the pending launch")
print("PASS: native reopen and observer intent, same-PID foreground, repeated quit/open and busy-click queue")
`);
        execFileSync('/usr/bin/xcrun', ['swiftc', '-swift-version', '5', main, path.resolve('native/ClaudeAutoConnect.swift'), '-o', binary], { stdio: 'pipe' });
        const result = execFileSync(binary, [root], { encoding: 'utf8', timeout: 10000 });
        assert.match(result, /PASS: native reopen/);
    } finally { fs.rmSync(root, { recursive: true, force: true }); }
});
