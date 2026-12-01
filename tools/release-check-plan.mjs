import fs from 'node:fs';
import path from 'node:path';

export function releaseCheckPlan(root, mode) {
    const scripts = JSON.parse(fs.readFileSync(path.join(root, 'package.json'))).scripts;
    const match = scripts['test:security'].match(/^node --test --test-concurrency=1 ((?:test\/[\w.-]+\.test\.js ?)+)$/);
    if (!match) throw Error('Review the changed security test command before building a release.');
    const security = match[1].trim().split(/\s+/);
    for (const [name, expected] of Object.entries({
        'test:language': 'node --test test/language-policy.test.js',
        'test:desktop': 'node --test test/desktop-connections.test.js test/desktop-bridge.test.js && node test/desktop-electron-smoke.mjs',
        'test:antigravity': 'node --test test/google-apps.test.js test/antigravity-bridge.test.js && node test/antigravity-electron-smoke.mjs',
    })) if (scripts[name] !== expected) throw Error(`Review release coverage for changed ${name}.`);
    const language = 'test/language-policy.test.js';
    const all = fs.readdirSync(path.join(root, 'test')).filter(name => name.endsWith('.test.js')).sort().map(name => `test/${name}`);
    if (new Set(security).size !== security.length || !all.includes(language) || security.some(file => !all.includes(file)))
        throw Error('Release test inventory is incomplete or duplicated.');
    const regular = all.filter(file => file !== language && !security.includes(file));
    return { all, regular, security, language, checks: [
        ['npm', 'run', 'security:check'],
        ['npm', 'run', 'test:language'],
        ['node', '--test', '--test-concurrency=1', ...regular],
        ['npm', 'run', 'test:security'],
        ['npm', '--prefix', 'ui/manager', 'run', 'typecheck'],
        ['npm', 'run', 'test:manager-production'],
        ['npm', 'run', 'build:panel-ui'],
        ...(mode === 'release' ? [['git', 'diff', '--exit-code', 'HEAD', '--', 'bin/panel/panel.js']] : []),
        ['npm', 'run', 'test:gui'],
        ['node', 'test/gui-electron-smoke.mjs'], // T3; test:gui covers Codex and fonts.
        ['node', 'test/t3-launcher-electron-smoke.mjs'],
        // Unit files from the npm wrappers are already covered above. Keep every integration fixture.
        ['node', 'test/desktop-electron-smoke.mjs'],
        ['node', 'test/antigravity-electron-smoke.mjs'],
    ] };
}
