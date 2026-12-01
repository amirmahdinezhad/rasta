import test from 'node:test';
import assert from 'node:assert/strict';
import { claudeChatURL, inspectorEndpoint } from '../bin/lib/claude-inspector.js';
import { rendererSource } from '../bin/t3-launcher.js';

test('Claude inspector surface excludes login, guests with credentials and foreign origins', () => {
    for (const href of ['https://claude.ai/new', 'https://claude.ai/chat/test', 'app://localhost/chat/test']) assert.equal(claudeChatURL(href), true);
    for (const href of ['https://claude.ai/login', 'https://claude.ai/oauth/test', 'https://other.example/chat/a', 'https://claude.ai:123/chat/a', 'https://u@claude.ai/chat/a', 'file:///chat/a']) assert.equal(claudeChatURL(href), false, href);
});

test('an inspector endpoint must belong exclusively to the selected Claude PID', async () => {
    const run = (_file, args) => args.includes('-Fn') ? 'p42\nn127.0.0.1:9229\n' : '42\n43\n';
    let fetched = false;
    assert.equal(await inspectorEndpoint(42, { run, fetcher: () => { fetched = true; } }), null);
    assert.equal(fetched, false);
});

test('inspector discovery rejects foreign socket addresses and oversized metadata', async () => {
    const run = (_file, args) => args.includes('-Fn') ? 'p42\nn127.0.0.1:9229\n' : '42\n';
    for (const socket of ['ws://example.com:9229/a', 'ws://127.0.0.1:9999/a', 'wss://127.0.0.1:9229/a']) {
        const result = await inspectorEndpoint(42, { run, fetcher: async () => Response.json([{ type: 'node', webSocketDebuggerUrl: socket }]) });
        assert.equal(result, null);
    }
    assert.equal(await inspectorEndpoint(42, { run, fetcher: async () => new Response('x'.repeat(65537)) }), null);
    assert.equal(await inspectorEndpoint(42, { run, fetcher: async () => Response.json([{ type: 'node', webSocketDebuggerUrl: 'ws://127.0.0.1:9229/test' }]) }), 'ws://127.0.0.1:9229/test');
});

test('Claude bootstrap uses its own isolated binding and adds the shared font chooser only there', () => {
    const claude = rendererSource('void 0;', '()=>true', 'rastaClaudeRequest');
    const other = rendererSource('void 0;', '()=>true');
    assert.match(claude, /window\.rastaClaudeRequest/);
    assert.match(claude, /chooseFonts/);
    assert.doesNotMatch(other, /chooseFonts/);
});
