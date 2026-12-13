import { THEMES } from '../theme/ThemeManager.js';

const NAME_COLUMN = 11;

const text = (value) => ({ text: value });
const link = ({ label, href }) => ({ text: label, href });

/**
 * Registers the site's commands. Everything a command needs is passed in, so
 * each one can be tested on its own.
 *
 * @param {import('./CommandRegistry.js').CommandRegistry} registry
 * @param {{content: object, themeManager: object, chess: object, clear: () => void, focusChess: () => void}} services
 */
export function registerCommands(registry, { content, themeManager, chess, clear, focusChess }) {
  registry
    .register({
      name: 'help',
      run: () => registry.listed().map((command) => text(command.name.padEnd(NAME_COLUMN) + command.description)),
    })
    .register({
      name: 'whoami',
      description: 'who I am',
      run: () => [text(content.PROFILE.summary)],
    })
    .register({
      name: 'projects',
      aliases: ['ls'],
      description: 'apps and packages I built',
      run: () => content.PROJECTS.map(link),
    })
    .register({
      name: 'stack',
      description: 'what I work with',
      run: () => content.STACK.map(text),
    })
    .register({
      name: 'contact',
      aliases: ['email'],
      description: 'how to reach me',
      run: () => content.CONTACT.map(link),
    })
    .register({
      name: 'theme',
      description: `switch colours (${THEMES.join(', ')})`,
      run: ([requested]) => {
        const theme = themeManager.set(requested) ? requested : themeManager.cycle();
        return [text(`Theme set to ${theme}.`)];
      },
    })
    .register({
      name: 'chess',
      description: 'jump to the puzzle',
      run: () => {
        focusChess();
        return [text('White to move. Good luck.')];
      },
    })
    .register({
      name: 'puzzle',
      description: 'load another chess puzzle',
      run: () => {
        chess.next();
        focusChess();
        return [text('New puzzle loaded. White to move.')];
      },
    })
    .register({
      name: 'clear',
      description: 'clear the screen',
      run: () => {
        clear();
        return null;
      },
    })
    // Unlisted extras.
    .register({ name: 'date', run: () => [text(new Date().toString())] })
    .register({ name: 'sudo', run: () => [text('Permission denied. Emailing me works better.')] })
    .register({
      name: 'hello',
      aliases: ['hi', 'hey'],
      run: () => [text('Hey! Type contact if you want to say more than that.')],
    });
}
