const test = require('node:test');
const assert = require('node:assert');

delete process.env.GEMINI_API_KEY;
const { getTip } = require('./tips');

test('low mood saves without forcing support routing', async () => {
  const result = await getTip({ mood: 1, energy: 3 });
  assert.strictEqual(result.showSupport, false);
  assert.strictEqual(result.source, 'fallback');
  assert.ok(result.tip.length > 0);
});

test('without an API key it falls back to a hand-written tip', async () => {
  const result = await getTip({ mood: 4, energy: 3 });
  assert.strictEqual(result.showSupport, false);
  assert.strictEqual(result.source, 'fallback');
  assert.ok(result.tip.length > 0);
  assert.ok(result.tip.length <= 250);
  assert.match(result.tip, /^(Que tal|Talvez|Se estiver|Se fizer sentido)/);
});
