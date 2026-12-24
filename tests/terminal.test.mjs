import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import test from 'node:test';
import { CONTENT } from '../public/js/config/content.js';
import { LANGUAGES, MESSAGES } from '../public/js/config/messages.js';
import { CommandRegistry } from '../public/js/features/terminal/CommandRegistry.js';
import { registerCommands } from '../public/js/features/terminal/commands.js';

for (const language of LANGUAGES) {
  const page = readFileSync(new URL(`../public/${language === 'en' ? '' : `${language}/`}index.html`, import.meta.url), 'utf8');
  const registry = new CommandRegistry();
  registerCommands(registry, { content: CONTENT[language], messages: MESSAGES[language].terminal });
  const run = (name) => registry.find(name).run([]).map((line) => line.text);

  test(`${language}: the terminal lists hobbies, and the page shows the same ones`, () => {
    assert.ok(run('help').some((line) => line.startsWith('hobbies')));
    for (const hobby of run('hobbies')[0].split(', ')) {
      assert.match(page, new RegExp(`<li class="tag">${hobby}</li>`, 'i'));
    }
  });

  test(`${language}: the stack in the terminal matches the page`, () => {
    for (const line of CONTENT[language].STACK) {
      assert.ok(page.includes(`<dd>${line.split(/:\s+/)[1]}</dd>`), line);
    }
  });

  test(`${language}: education and experience match their page`, () => {
    const career = readFileSync(new URL(`../public/${language === 'en' ? '' : `${language}/`}experience.html`, import.meta.url), 'utf8').replaceAll('&shy;', '');
    const lines = [...CONTENT[language].EDUCATION, ...CONTENT[language].EXPERIENCE];
    assert.equal(lines.length, (career.match(/<article class="job">/g) ?? []).length);
    for (const line of lines) {
      const [, name, dates] = line.match(/^(.+?)(?:, ITS|:).*\((.+)\)$/);
      assert.ok(career.includes(`>${name}</h3>`), name);
      assert.ok(career.includes(`>${dates}</p>`), dates);
    }
  });

  test(`${language}: terminal answers link to pages that exist`, () => {
    const folder = new URL(`../public/${language === 'en' ? '' : `${language}/`}`, import.meta.url);
    for (const name of ['whoami', 'education', 'experience', 'projects', 'stack', 'hobbies']) {
      const links = registry.find(name).run([]).filter((line) => line.href).map((line) => line.href);
      assert.ok(links.length > 0, `${name} has no link`);
      for (const href of links) {
        if (href.startsWith('#')) assert.ok(page.includes(`id="${href.slice(1)}"`), href);
        else assert.ok(existsSync(new URL(`${href}.html`, folder)), href);
      }
    }
  });

  test(`${language}: every terminal shortcut runs a known command`, () => {
    for (const [, name] of page.matchAll(/data-command="([^"]+)"/g)) assert.ok(registry.find(name), name);
  });
}
