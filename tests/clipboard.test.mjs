import test from 'node:test';
import assert from 'node:assert/strict';
import { copyText } from '../src/utils/clipboard.ts';

function mockBrowser(t, clipboard) {
  const prompt = t.mock.fn();
  for (const [name, value] of Object.entries({ navigator: { clipboard }, window: { prompt } })) {
    const previous = Object.getOwnPropertyDescriptor(globalThis, name);
    Object.defineProperty(globalThis, name, { configurable: true, value });
    t.after(() => {
      if (previous) Object.defineProperty(globalThis, name, previous);
      else delete globalThis[name];
    });
  }
  return prompt;
}

test('returns success only after the complete text is written', async t => {
  let written;
  const prompt = mockBrowser(t, { async writeText(value) {
    await new Promise(resolve => setImmediate(resolve));
    written = value;
  } });
  assert.equal(await copyText('token'), true);
  assert.equal(written, 'token');
  assert.equal(prompt.mock.callCount(), 0);
});

for (const [reason, clipboard] of [
  ['denied', { async writeText() { throw new Error('NotAllowedError'); } }],
  ['unavailable', undefined],
]) {
  test('offers the original text for manual copying when ' + reason, async t => {
    const prompt = mockBrowser(t, clipboard);
    const json = JSON.stringify({ sample: 1 }, null, 2);
    assert.equal(await copyText(json), false);
    assert.equal(prompt.mock.calls[0].arguments[1], json);
  });
}
