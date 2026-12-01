import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { releaseCheckPlan } from '../tools/release-check-plan.mjs';

test('release gate covers every unit file exactly once and retains all native/browser integration checks', () => {
    const root = fileURLToPath(new URL('../', import.meta.url));
    const plan = releaseCheckPlan(root, 'local');
    const executed = [...plan.regular, ...plan.security, plan.language];
    assert.deepEqual(executed.sort(), plan.all);
    assert.equal(new Set(executed).size, executed.length);
    const checks = plan.checks.map(check => check.join(' '));
    for (const name of ['security:check', 'test:security', 'test:manager-production', 'test:gui'])
        assert.ok(checks.includes(`npm run ${name}`));
    for (const file of ['gui-electron-smoke.mjs', 't3-launcher-electron-smoke.mjs',
        'desktop-electron-smoke.mjs', 'antigravity-electron-smoke.mjs'])
        assert.ok(checks.includes(`node test/${file}`));
    assert.equal(releaseCheckPlan(root, 'release').checks.length, plan.checks.length + 1);
});

test('unreviewed security test script syntax cannot silently reduce release coverage', t => {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), 'rasta-gate-plan-'));
    t.after(() => fs.rmSync(root, { recursive: true, force: true }));
    fs.writeFileSync(path.join(root, 'package.json'), JSON.stringify({ scripts: { 'test:security': 'echo skipped' } }));
    assert.throws(() => releaseCheckPlan(root, 'local'), /Review the changed security/);
});
