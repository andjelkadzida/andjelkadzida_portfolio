import assert from 'node:assert/strict';
import test from 'node:test';
import worker from '../www/redirect.js';

test('www redirects permanently to the same page on the main address', () => {
  const pages = {
    'https://www.andjelkadzida.dev/': 'https://andjelkadzida.dev/',
    'http://www.andjelkadzida.dev/sr/experience': 'https://andjelkadzida.dev/sr/experience',
    'https://www.andjelkadzida.dev/projects/vapp?from=cv': 'https://andjelkadzida.dev/projects/vapp?from=cv',
    'https://www.andjelkadzida.dev//example.com/': 'https://andjelkadzida.dev//example.com/',
  };
  for (const [from, to] of Object.entries(pages)) {
    const response = worker.fetch(new Request(from));
    assert.equal(response.status, 301, from);
    assert.equal(response.headers.get('location'), to);
  }
});
