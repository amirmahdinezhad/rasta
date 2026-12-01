import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { createNativeStage } from '../bin/lib/native-stage.js';
import { discardNativeStage } from '../bin/lib/codex-native.js';

test('staging avoids app names and recovers abandoned copies without removing live or rollback data', t => {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), 'rasta-native-stage-'));
    t.after(() => fs.rmSync(root, { recursive: true, force: true }));
    const app = path.join(root, 'Host.app');
    fs.mkdirSync(app);
    const other = path.join(root, 'Other.app');
    const helper = new URL('../bin/lib/native-stage.js', import.meta.url);
    const abandoned = (host, preserve) => JSON.parse(execFileSync(process.execPath, ['--input-type=module', '-e', `
        import fs from 'node:fs';
        import path from 'node:path';
        import { createNativeStage } from ${JSON.stringify(helper.href)};
        const stage = createNativeStage(${JSON.stringify(host)});
        fs.mkdirSync(stage.stagedApp);
        if (${preserve}) fs.mkdirSync(path.join(stage.staging, 'previous-app'));
        console.log(JSON.stringify(stage));
    `], { encoding: 'utf8' }));

    const running = createNativeStage(app);
    const otherStage = abandoned(other, false);
    const rollback = abandoned(app, true);
    const leftover = abandoned(app, false);
    const legacy = fs.mkdtempSync(path.join(root, '.rasta-stage-'));
    const current = createNativeStage(app);

    assert.equal(path.extname(current.stagedApp), '');
    assert.equal(fs.existsSync(leftover.staging), false);
    for (const retained of [app, running.staging, otherStage.staging, rollback.staging, legacy])
        assert.equal(fs.existsSync(retained), true);

    assert.throws(() => discardNativeStage({ ...rollback, bundle: { app } }), /kept for recovery/);
    discardNativeStage({ ...current, bundle: { app } });
    assert.equal(fs.existsSync(current.staging), false);
});
