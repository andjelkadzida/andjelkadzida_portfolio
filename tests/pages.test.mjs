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

/** The file Cloudflare serves for a clean address: "sr/" is sr/index.html, "experience" is experience.html. */
function servedFile(address) {
  const [path, fragment] = address.split('#');
  const file = path.endsWith('/') ? `${path}index.html` : posix.extname(path) ? path : `${path}.html`;
  return fragment === undefined ? file : `${file}#${fragment}`;
}

/** Links and image sources, resolved to site files and with the language folder removed. */
function targets(html, page, language) {
  const folder = posix.dirname(page);
  const values = [...html.matchAll(/(?:href|src)="([^"]+)"/g)].map((match) => match[1]);
  for (const match of html.matchAll(/srcset="([^"]+)"/g)) {
    values.push(...match[1].split(',').map((entry) => entry.trim().split(/\s+/)[0]));
  }
  return values.map((value) => {
    if (/^(https?:|mailto:|#)/.test(value)) return value;
    const file = servedFile(value);
    const resolved = file.startsWith('/') ? file.slice(1) : posix.normalize(posix.join(folder, file));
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

test('local links use the clean addresses, because .html ones redirect', () => {
  for (const page of allPages()) {
    const redirecting = [...read(page).matchAll(/href="([^"]+)"/g)].map((match) => match[1])
      .filter((href) => /\.html(?:#|$)/.test(href) && (!/^https?:/.test(href) || href.startsWith('https://andjelkadzida.dev/')));
    assert.deepEqual(redirecting, [], `${page}: drop .html from these links`);
  }
});

test('every .html address redirects permanently to its clean address', () => {
  const rules = readFileSync(join(PUBLIC, '_redirects'), 'utf8').split('\n').filter((line) => line && !line.startsWith('#')).sort();
  const expected = allPages().map((page) => `/${page} /${page.replace(/(?:(^|\/)index)?\.html$/, '$1')} 301`).sort();
  assert.deepEqual(rules, expected);
});

const allPages = () => [...englishPages(), ...TRANSLATIONS.flatMap((language) => englishPages().map((page) => `${language}/${page}`))];
const meta = (html, key) => html.match(new RegExp(`<meta (?:property|name)="${key}"\\s+content="([^"]*)">`))?.[1];

test('every page has a link preview with an image that exists', () => {
  for (const page of allPages()) {
    const html = read(page);
    const image = meta(html, 'og:image');
    assert.ok(image, `${page}: og:image is missing`);
    assert.ok(image.startsWith('https://andjelkadzida.dev/'), `${page}: og:image must be an absolute URL`);
    assert.ok(existsSync(join(PUBLIC, image.replace('https://andjelkadzida.dev/', ''))), `${page}: ${image} does not exist`);
    for (const key of ['og:title', 'og:description', 'og:url', 'twitter:card']) {
      assert.ok(meta(html, key), `${page}: ${key} is missing`);
    }
  }
});

test('every case study has valid structured data for its own page', () => {
  for (const page of allPages().filter((name) => name.includes('projects/'))) {
    const html = read(page);
    const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
    assert.equal(blocks.length, 1, `${page}: expected one structured data block`);
    const data = JSON.parse(blocks[0][1]);
    assert.equal(data['@context'], 'https://schema.org');
    assert.ok(data.name && data.description, `${page}: name or description is missing`);
    assert.equal(data.url, meta(html, 'og:url'), `${page}: url must match the page`);
    assert.equal(data.inLanguage, html.match(/<html lang="([^"]+)"/)[1], `${page}: language must match the page`);
  }
});
