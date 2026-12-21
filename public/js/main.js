/**
 * Composition root: the only file that knows how the pieces fit together.
 * Every feature receives what it needs here instead of reaching for globals.
 */
import { CONTENT } from './config/content.js';
import { MESSAGES, languageOf } from './config/messages.js';
import { EventBus } from './core/EventBus.js';
import { SafeStorage } from './core/SafeStorage.js';
import { ChessBoardView } from './features/chess/ChessBoardView.js';
import { ChessGame } from './features/chess/ChessGame.js';
import { pieceNamesFor, puzzlesFor } from './features/chess/puzzle-translations.js';
import { CopyButton } from './features/contact/CopyButton.js';
import { renderGreeting } from './features/hero/Greeting.js';
import { LanguageHint } from './features/language/LanguageHint.js';
import { renderYearsSince } from './features/now/years-since.js';
import { Typewriter } from './features/hero/Typewriter.js';
import { registerKeyboardShortcuts } from './features/keyboard-shortcuts.js';
import { registerMobileMenu } from './features/MobileMenu.js';
import { CommandRegistry } from './features/terminal/CommandRegistry.js';
import { registerCommands } from './features/terminal/commands.js';
import { Terminal } from './features/terminal/Terminal.js';
import { ThemeManager } from './features/theme/ThemeManager.js';
import { ThemeSwitcher } from './features/theme/ThemeSwitcher.js';
import { prefersLightScheme, prefersReducedMotion, scrollIntoView } from './utils/dom.js';

function start() {
  const language = languageOf(document.documentElement.lang);
  const content = CONTENT[language];
  const messages = MESSAGES[language];

  document.querySelector('[data-current-year]').textContent = String(new Date().getFullYear());
  renderYearsSince(document);

  const bus = EventBus.getInstance();
  const storage = SafeStorage.getInstance();

  const themeManager = ThemeManager.getInstance({ storage, bus, prefersLight: prefersLightScheme() });
  themeManager.init();
  new ThemeSwitcher(document.querySelector('[data-theme-switcher]'), { themeManager, bus });

  renderGreeting(document.querySelector('[data-greeting]'), { greetings: messages.greetings });
  new Typewriter(document.querySelector('[data-typewriter]'), content.PROFILE.typingPhrases)
    .start({ animate: !prefersReducedMotion() });

  const chessPane = document.querySelector('[data-chess]');
  const chess = new ChessGame({ puzzles: puzzlesFor(language), storage, bus });
  new ChessBoardView(chessPane, {
    game: chess,
    bus,
    themeManager,
    pieceNames: pieceNamesFor(language),
    messages: messages.chess,
  });

  const registry = new CommandRegistry();
  const terminal = new Terminal(document.querySelector('[data-terminal]'), registry, { messages: messages.terminal });
  registerCommands(registry, {
    content,
    messages: { ...messages.terminal, themes: messages.themes, sides: messages.chess.sides },
    themeManager,
    chess,
    clear: () => terminal.clear(),
    focusChess: () => scrollIntoView(chessPane),
  });
  terminal.execute('help', { recordHistory: false });

  document.querySelectorAll('[data-copy]').forEach((button) => new CopyButton(button, { copiedLabel: messages.copied }));
  registerMobileMenu();
  new LanguageHint({ document, storage }).show({
    pageLanguage: language,
    browserLanguages: navigator.languages ?? [navigator.language],
    messages: MESSAGES,
  });
  registerKeyboardShortcuts();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', start);
} else {
  start();
}
