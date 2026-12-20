# andjelkadzida.dev

Personal website of Anđelka Džida. Plain HTML, CSS and JavaScript modules: no
framework, no build step. Whatever is in `public/` is what gets served.

## Structure

```
wrangler.jsonc               Cloudflare deployment settings
public/                      The published site
  index.html                 Page content and structure only
  photography.html           Photography gallery page (served at /photography)
  favicon.svg
  og-image.png               Social sharing preview
  images/photography/        Selected photography thumbnails
  images/projects/           Project icons and previews
  projects/                  Project case-study pages
  fonts/                     Self-hosted fonts and their OFL license
  css/
    base.css                 Design tokens, the three themes, element defaults
    layout.css               Page shell, grid, header and footer
    components.css           Reusable components, then one block per pane
    detail.css               Shared case-study and photography-page layout
  js/
    main.js                  Composition root: creates and wires everything
    theme-boot.js            Tiny blocking script that sets the theme before first paint
    config/content.js        Text and links used by the interactive features
    core/
      EventBus.js            Singleton publish/subscribe hub
      SafeStorage.js         Singleton localStorage wrapper that never throws
    utils/dom.js             DOM and media-query helpers
    features/
      keyboard-shortcuts.js  Keyboard navigation between sections and the terminal
      MobileMenu.js          Accessible compact-navigation toggle
      theme/                 ThemeManager (singleton, state) + ThemeSwitcher (buttons)
      hero/                  Greeting by time of day, Typewriter
      terminal/              Terminal (view), CommandRegistry, commands
      chess/                 ChessGame (rules/state), ChessBoardView, puzzles (data)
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

## Common changes

| To change                                                   | Edit                                                                                                                                                       |
| ----------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Page text, projects, links                                  | `public/index.html`                                                                                                                                        |
| Terminal answers (`whoami`, `projects`, `stack`, `contact`) | `public/js/config/content.js`                                                                                                                              |
| Add a terminal command                                      | `public/js/features/terminal/commands.js`                                                                                                                  |
| Add a chess puzzle                                          | `public/js/features/chess/puzzles.js`                                                                                                                      |
| Colours or add a theme                                      | `public/css/base.css`, plus the theme list in `public/js/features/theme/ThemeManager.js`, `public/js/theme-boot.js` and the buttons in `public/index.html` |

## Running locally

ES modules do not load from `file://`, so serve the folder:

```
python3 -m http.server 8000 --directory public
```

Then open http://localhost:8000.

Smooth scrolling uses native browser behavior, with reduced-motion preferences
respected by the stylesheet and scroll helpers. Fonts are served locally from
`public/fonts/`.

The terminal suggests commands as you type; Tab completes a unique match and
Up/Down browse this session's command history. Use Alt+Shift+P, A, C or T to
jump to Projects, About, Contact or the terminal, respectively. Shortcuts do
not run while editing a form field.

Chess puzzles can be filtered by difficulty. Find mate in one, two or three
moves by selecting the destination square for each White move; Black's forced reply is
played automatically. A solved puzzle shows an explanation before the next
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

Run the chess state tests with `node --test tests/chess.test.mjs` (Node.js 22+).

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

Disable Cloudflare Workers Builds for this project to avoid duplicate
deployments. To change the domain or the published folder, edit `wrangler.jsonc`.
