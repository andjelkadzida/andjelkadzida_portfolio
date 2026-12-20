import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { dirname, join, posix } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { LANGUAGES } from '../public/js/config/messages.js';

/*
 * The Serbian and German pages are copies of the English ones with the text
 * translated. These tests fail when a copy drifts from its original: a
 * missing section, link, image or element, or a link that leads nowhere.
 */

const PUBLIC = join(dirname(fileURLToPath(import.meta.url)), '..', 'public');
const TRANSLATIONS = LANGUAGES.filter((language) => language !== 'en');
const COUNTED_TAGS = ['section', 'article', 'figure', 'picture', 'img', 'a', 'button', 'li', 'dt', 'dd', 'option', 'h1', 'h2', 'h3', 'h4', 'script', 'link'];

function englishPages() {
  const pages = readdirSync(PUBLIC).filter((name) => name.endsWith('.html') && name !== '404.html');
  const projects = readdirSync(join(PUBLIC, 'projects')).filter((name) => name.endsWith('.html')).map((name) => `projects/${name}`);
  return [...pages, ...projects];
}

const read = (page) => readFileSync(join(PUBLIC, page), 'utf8');
// The switcher links and the canonical URL differ on purpose (each page points at itself and the other languages).
const withoutSwitcher = (html) => html
  .replace(/<nav class="language-switcher"[\s\S]*?<\/nav>/, '')
  .replace(/<link rel="canonical" href="[^"]+">/, '');

/** Links and image sources, resolved to site paths and with the language folder removed. */
function targets(html, page, language) {
  const folder = posix.dirname(page);
  const values = [...html.matchAll(/(?:href|src)="([^"]+)"/g)].map((match) => match[1]);
  for (const match of html.matchAll(/srcset="([^"]+)"/g)) {
    values.push(...match[1].split(',').map((entry) => entry.trim().split(/\s+/)[0]));
  }
  return values.map((value) => {
    if (/^(https?:|mailto:|#)/.test(value)) return value;
    const resolved = value.startsWith('/') ? value.slice(1) : posix.normalize(posix.join(folder, value));
    const unprefixed = language ? resolved.replace(new RegExp(`^${language}/`), '') : resolved;
    return unprefixed.replace(/-(en|sr|de)-(\d+\.\w+)$/, '-xx-$2');
  }).sort();
}

const tagCounts = (html) => Object.fromEntries(COUNTED_TAGS.map((tag) => [tag, (html.match(new RegExp(`<${tag}[\\s>]`, 'g')) ?? []).length]));
const ids = (html) => [...html.matchAll(/\sid="([^"]+)"/g)].map((match) => match[1]).sort();

for (const page of englishPages()) {
  const english = withoutSwitcher(read(page));
  for (const language of TRANSLATIONS) {
    test(`${language}/${page} matches ${page}`, () => {
      assert.ok(existsSync(join(PUBLIC, language, page)), `${language}/${page} is missing`);
      const copy = withoutSwitcher(read(`${language}/${page}`));
      assert.deepEqual(tagCounts(copy), tagCounts(english), 'element counts differ');
      assert.deepEqual(ids(copy), ids(english), 'element ids differ');
      assert.deepEqual(targets(copy, `${language}/${page}`, language), targets(english, page, null), 'links or images differ');
    });
  }
}

test('every local link and image exists', () => {
  const missing = [];
  const pages = [...englishPages(), ...TRANSLATIONS.flatMap((language) => englishPages().map((page) => `${language}/${page}`))];
  for (const page of pages) {
    for (const target of targets(read(page), page, null)) {
      if (/^(https?:|mailto:|#)/.test(target)) continue;
      const file = target.split('#')[0];
      const actual = page.includes('vapp') ? file.replace('-xx-', `-${page.split('/')[0].length === 2 ? page.split('/')[0] : 'en'}-`) : file;
      if (!existsSync(join(PUBLIC, actual))) missing.push(`${page} -> ${target}`);
    }
  }
  assert.deepEqual(missing, []);
});
