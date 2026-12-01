import { releaseCheckPlan } from './release-check-plan.mjs';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { save } from './development-release.js';

const root = fileURLToPath(new URL('../', import.meta.url));
const [mode, reportFile] = process.argv[2] === '--local' ? ['local', process.argv[3]] : ['release', process.argv[2]];
const run = (file, args, options = {}) => execFileSync(file, args, { cwd: root, stdio: 'inherit', ...options });
const plan = releaseCheckPlan(root, mode);
const { checks } = plan;
const durations = [];
for (const [command, ...args] of checks) {
    const started = performance.now();
    const t3 = args[0] === 'test/gui-electron-smoke.mjs';
    run(command, args, { env: { ...process.env, ARTL_TARGET: 'codex', ARTL_TEST_TARGET: t3 ? 't3' : 'codex' } });
    const seconds = (performance.now() - started) / 1000;
    durations.push({ check: [command, ...args].join(' '), seconds });
    console.error(`[phase] ${command} ${args[0]}: ${seconds.toFixed(2)}s`);
}
if (reportFile) {
    const capture = (file, args) => run(file, args, { encoding: 'utf8', stdio: 'pipe' }).trim();
    save(reportFile, {
        sourceCommit: capture('git', ['rev-parse', 'HEAD']),
        checkedAt: new Date().toISOString(),
        node: process.version,
        npm: capture('npm', ['--version']),
        gitleaks: capture('gitleaks', ['version']),
        checks: checks.map(check => check.join(' ')),
        unitTestFiles: plan.all,
        durations,
        result: 'passed',
    });
}
