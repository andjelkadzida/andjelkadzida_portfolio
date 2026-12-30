# andjelkadzida.dev

Personal website of Anđelka Džida. Plain HTML, CSS and JavaScript modules: no
framework, no build step. Whatever is in `public/` is what gets served.

## Structure

```
wrangler.jsonc               Cloudflare deployment settings
www/                         Small Worker that redirects www.andjelkadzida.dev to the site
public/                      The published site
  index.html                 Page content and structure only
  experience.html            Education and work experience (served at /experience)
  photography.html           Photography gallery page (served at /photography)
  privacy.html               Privacy policy (served at /privacy)
  404.html                   Page for unknown addresses (sr/ and de/ have their own)
  _headers                   Security headers Cloudflare adds to every response
  _redirects                 Permanent redirects from the .html addresses to the clean ones
  favicon.svg
  og-image.png               Social sharing preview
  images/photography/        Selected photography thumbnails
  images/projects/           Project icons, previews and screenshots
  images/og/                 Link-preview images (1200×630) for the photography and case-study pages
  projects/                  Project case-study pages
  sr/, de/                   Serbian and German copies of every page (same structure)
  fonts/                     Self-hosted fonts and their OFL license
  css/
    base.css                 Design tokens, the three themes, element defaults
    layout.css               Page shell, grid and header
    components.css           Reusable components, one block per pane, footer and notices
    detail.css               Shared layout of every page except the home page
  js/
    main.js                  Composition root for the home page
    detail.js                Composition root for every page except the home page
    theme-boot.js            Tiny blocking script that sets the theme before first paint
    config/analytics.js      Google Tag Manager and Analytics IDs
    config/content.js        Terminal text and links, per language
    config/messages.js       Interface text (terminal, chess, greeting), per language
    core/
      EventBus.js            Singleton publish/subscribe hub
      SafeStorage.js         Singleton localStorage wrapper that never throws
    utils/dom.js             DOM and media-query helpers
    features/
      keyboard-shortcuts.js  Keyboard navigation between sections and the terminal
      MobileMenu.js          Accessible compact-navigation toggle
      notices.js             Shows the cookie question, then the language hint
      analytics/             CookieConsent (banner) + Analytics (loads Google's tag)
      theme/                 ThemeManager (singleton, state) + ThemeSwitcher (buttons)
      hero/                  Greeting by time of day, Typewriter
      language/              LanguageHint: suggests the visitor's own language
      now/                   Years of experience, worked out from the start year
      terminal/              Terminal (view), CommandRegistry, commands
      chess/                 ChessGame (rules/state), ChessBoardView, puzzles (data),
                             puzzle-translations (Serbian and German solutions)
      contact/               CopyButton
```

## Design notes

- **Separation of concerns.** HTML holds content, CSS holds presentation, JS
  holds behaviour. There are no inline styles or inline scripts. JavaScript
  finds its elements through `data-*` hooks, so class names can change without
  breaking behaviour.
- **Singletons, used sparingly.** `EventBus`, `SafeStorage` and `ThemeManager`
  each represent one shared thing (the message hub, browser storage, the
  active theme), so each exposes `getInstance()` and refuses a second `new`.
  Everything else is an ordinary class.
- **Dependency injection.** Only `main.js` calls `getInstance()`. Features
  receive their collaborators as constructor arguments, which keeps them
  testable and free of hidden globals.
- **Single responsibility.** State and rules are separate from rendering:
  `ChessGame` vs `ChessBoardView`, `ThemeManager` vs `ThemeSwitcher`,
  `CommandRegistry`/`commands` vs `Terminal`.
- **Open/closed.** A new terminal command is one `registry.register({...})`
  call in `commands.js`; `Terminal` itself does not change. `help` builds its
  list from the registry.
- **Observer.** State owners emit events (`theme:changed`, `chess:changed`) on
  the bus and views re-render in response.

## Languages

The site is in English, Serbian (Latin script) and German. English pages sit at
the root; the translations live in `public/sr/` and `public/de/` with the same
file names, so `/projects/vapp` is `/sr/projects/vapp` and `/de/projects/vapp`.
Every page has a language switcher in its header, `hreflang` links to the other
two versions, and its own canonical URL. The sitemap lists all of them.

The interactive features read `<html lang>` and pick their text from
`config/messages.js`, `config/content.js` and `chess/puzzle-translations.js`.
`tests/i18n.test.mjs` fails if a language is missing a key or a puzzle solution,
and `tests/pages.test.mjs` fails if a Serbian or German page no longer matches
its English original (sections, links, images, element ids) or a local link
leads nowhere.

Visitors whose browser prefers another of the three languages see a one-line
suggestion with a link to that version. It never redirects, and it stays hidden
once they close it or pick a language.

When you change text on an English page, make the same change in the `sr/` and
`de/` copies.

## Analytics and consent

Google Analytics runs through Google Tag Manager (IDs in `config/analytics.js`).
Nothing is requested from Google until a visitor accepts in the cookie banner.
The answer is kept in `localStorage`; "Cookie settings" in the footer asks again,
and declining stops the tag and deletes its cookies. Only `andjelkadzida.dev`
sends data, so local copies and previews stay out of the reports. The 404 pages
have no Google Analytics.

Cloudflare Web Analytics counts page views without cookies, so it does not wait for
the banner. There is no code for it here: it is switched on in the Cloudflare
dashboard (Web Analytics, automatic setup), and Cloudflare adds its script to every
page on `andjelkadzida.dev`. `public/_headers` allows that script. Do not also paste
the snippet into the pages, and do not send `Cache-Control: no-transform`, which
stops Cloudflare from adding it.

A tag added later in Tag Manager may need its hosts in `public/_headers`, and the
privacy pages (`privacy.html` in each language) must describe it.

## Link previews and search

The photography and case-study pages carry Open Graph and Twitter tags, so a
link shared on LinkedIn, WhatsApp or Slack shows the page's own image from
`images/og/`, its title and its description, in the page's language. Each case
study also has a schema.org block (`SoftwareApplication`, `MobileApplication`
or `SoftwareSourceCode`) that names the app, its stores and its author.
`tests/pages.test.mjs` checks that every preview image exists and that the
structured data parses and matches its page.

Text colours meet WCAG AA in all three themes (at least 5.3:1). Borders that
mark a control, such as chips and the difficulty menu, use `--control`, which
reaches 3:1; `--line` is for decorative lines only.

## Common changes

| To change                                                   | Edit                                                                                                                                                       |
| ----------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Page text, projects, links                                  | `public/index.html`, `public/sr/index.html` and `public/de/index.html`                                                                                     |
| Terminal answers (`whoami`, `education`, `experience`, `projects`, `stack`, `hobbies`, `contact`) | `public/js/config/content.js` (all three languages)                                                                                                        |
| Add a terminal command                                      | `public/js/features/terminal/commands.js`                                                                                                                  |
| Add a chess puzzle                                          | `public/js/features/chess/puzzles.js`                                                                                                                      |
| Colours or add a theme                                      | `public/css/base.css`, plus the theme list in `public/js/features/theme/ThemeManager.js`, `public/js/theme-boot.js` and the buttons in `public/index.html` |

## Running locally

ES modules do not load from `file://`, and links between pages leave out `.html`
(`/experience`, not `/experience.html`), so use a server that handles both the way
Cloudflare does:

```
npx wrangler dev
```

Then open http://localhost:8787.

Write new links the same way: `experience`, `../`, `../#projects`. `public/_redirects` sends
the `.html` addresses to the clean ones with a permanent 301, and Google Search Console
reports each one it finds as "Page with redirect". That is expected and needs no validation.
`tests/pages.test.mjs` fails if a page links to an `.html` address, or if a page has no
redirect. A new page needs a line in `_redirects` for each language.

Smooth scrolling uses native browser behavior, with reduced-motion preferences
respected by the stylesheet and scroll helpers. Fonts are served locally from
`public/fonts/`.

The terminal suggests commands as you type; Tab completes a unique match and
Up/Down browse this session's command history. Use Alt+Shift+P, A, C or T to
jump to Projects, About, Contact or the terminal, respectively. Shortcuts do
not run while editing a form field.

Chess puzzles can be filtered by difficulty. Find mate in one, two or three
moves by selecting the destination square for each of your moves; the opponent's forced
reply is played automatically. Your pieces use the theme's accent colour, and the prompt
names that colour (`chess.sides` in `config/messages.js`): orange at night, blue by day,
green in forest. A solved puzzle shows an explanation before the next
puzzle in the selected difficulty loads five seconds later. The solved state
can pause or resume that countdown. The Next puzzle button advances immediately.
Hints mark both the piece's current square and its destination. Solved counts last for the session and
follow the selected filter.

Photography features four selected images, linked to their Instagram posts,
and a link to `@photography_by_andjelka`. Images are served locally so the
gallery does not depend on Instagram embeds. Responsive WebP variants with JPEG
fallbacks reduce mobile downloads, and the gallery uses a masonry layout without
cropping. The same photos appear larger on the dedicated photography page, which
the main navigation links to.

Projects are linked to factual case-study pages and include official product
previews.

Run the tests with `node --test tests/*.test.mjs` (Node.js 22+).

## Code scanning

CodeQL default setup scans JavaScript on pushes and pull requests to `master`
and on a weekly schedule. Results appear under the repository's Security tab.
To scan GitHub Actions workflows, select that language in the repository's
CodeQL default setup when configuring workflow scanning. Default setup and an
advanced CodeQL workflow cannot upload results at the same time.

## Deployment

The `cloudflare-workers-and-pages` GitHub Actions workflow runs `npx wrangler
deploy` on pushes to `master` and can also be started manually. Configure the
repository secrets `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` for
authentication. Production is served at https://andjelkadzida.dev and the
`*.workers.dev` address.

The workflow also deploys `www/`, a separate Worker that sends every
`www.andjelkadzida.dev` address to the same page on `andjelkadzida.dev` with a
permanent 301. Keeping one main address means one set of search results and
Analytics data.

Disable Cloudflare Workers Builds for this project to avoid duplicate
deployments. To change the domain or the published folder, edit `wrangler.jsonc`.

Unknown addresses are answered with the nearest `404.html` and a 404 status
(`not_found_handling` in `wrangler.jsonc`). `public/_headers` sets the security
headers, including a Content Security Policy that allows the site's own files
and the hosts Google Analytics and Cloudflare Web Analytics need: anything loaded
from another domain must be added there first.
