import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { ANALYTICS } from '../public/js/config/analytics.js';
import { Analytics } from '../public/js/features/analytics/Analytics.js';
import { CookieConsent } from '../public/js/features/analytics/CookieConsent.js';

function fakeWindow(hostname = ANALYTICS.host) {
  const scripts = [];
  const expired = [];
  const document = {
    createElement: () => ({}),
    head: { append: (script) => scripts.push(script.src) },
    get cookie() { return 'other=1; _ga=GA1.1; _ga_PJMFGEQ8GR=GS2; _gallery=1'; },
    set cookie(value) { expired.push(value.split('=')[0]); },
  };
  return { window: { location: { hostname }, document }, scripts, expired };
}

const storageWith = (value) => ({ get: () => value, set: () => {} });
const emptyDocument = { querySelectorAll: () => [] };

test('creating Analytics loads nothing', () => {
  const { window, scripts } = fakeWindow();
  new Analytics({ window, config: ANALYTICS });
  assert.deepEqual(scripts, []);
  assert.equal(window.dataLayer, undefined);
});

test('enabling loads the container once, with advertising denied', () => {
  const { window, scripts } = fakeWindow();
  const analytics = new Analytics({ window, config: ANALYTICS });
  analytics.enable();
  analytics.enable();
  assert.deepEqual(scripts, [`https://www.googletagmanager.com/gtm.js?id=${ANALYTICS.containerId}`]);
  const [command, action, settings] = window.dataLayer[0];
  assert.deepEqual([command, action], ['consent', 'default']);
  assert.deepEqual(settings, {
    analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied',
  });
});

test('previews and local copies never load the container', () => {
  for (const hostname of ['localhost', 'andjelkadzida-portfolio.example.workers.dev']) {
    const { window, scripts } = fakeWindow(hostname);
    new Analytics({ window, config: ANALYTICS }).enable();
    assert.deepEqual(scripts, [], hostname);
  }
});

test('disabling stops the tag and deletes only its cookies', () => {
  const { window, expired } = fakeWindow();
  const analytics = new Analytics({ window, config: ANALYTICS });
  analytics.enable();
  analytics.disable();
  assert.equal(window[`ga-disable-${ANALYTICS.measurementId}`], true);
  assert.deepEqual([...new Set(expired)], ['_ga', '_ga_PJMFGEQ8GR']);
});

test('a remembered answer is applied without asking', () => {
  for (const [choice, enabled] of [['granted', 1], ['denied', 0]]) {
    let calls = 0;
    let decided = 0;
    const analytics = { enable: () => { calls += 1; }, disable: () => {} };
    new CookieConsent({ document: emptyDocument, storage: storageWith(choice), analytics, messages: {}, privacyHref: '' })
      .start({ onDecided: () => { decided += 1; } });
    assert.equal(calls, enabled, choice);
    assert.equal(decided, 1, choice);
  }
});

test('the security policy allows the two analytics scripts but no inline scripts', () => {
  const headers = readFileSync(new URL('../public/_headers', import.meta.url), 'utf8');
  const scripts = headers.match(/script-src ([^;]+)/)[1];
  assert.equal(scripts, "'self' https://www.googletagmanager.com https://static.cloudflareinsights.com");
});

test('nothing stops Cloudflare Web Analytics from adding its script or reporting back', () => {
  const headers = readFileSync(new URL('../public/_headers', import.meta.url), 'utf8');
  assert.match(headers, /connect-src 'self'/);
  assert.doesNotMatch(headers, /no-transform/);
});

test('every privacy page describes both analytics tools', () => {
  for (const page of ['privacy.html', 'sr/privacy.html', 'de/privacy.html']) {
    const html = readFileSync(new URL(`../public/${page}`, import.meta.url), 'utf8');
    for (const tool of ['Google Analytics', 'Cloudflare Web Analytics']) {
      assert.match(html, new RegExp(`<h2>${tool}`), `${page}: ${tool} has no section`);
    }
  }
});
