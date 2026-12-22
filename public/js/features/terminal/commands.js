import { THEMES } from '../theme/ThemeManager.js';

const NAME_COLUMN = 12;

const text = (value) => ({ text: value });
const link = ({ label, href }) => ({ text: label, href });

/**
 * Registers the site's commands. Everything a command needs is passed in, so
 * each one can be tested on its own.
 *
 * @param {import('./CommandRegistry.js').CommandRegistry} registry
 * @param {{content: object, messages: object, themeManager: object, chess: object, clear: () => void, focusChess: () => void}} services
 */
export function registerCommands(registry, { content, messages, themeManager, chess, clear, focusChess }) {
  const describe = messages.describe;
  const sideToMove = () => messages.sides[themeManager.current];
  registry
    .register({
      name: 'help',
      run: () => registry.listed().map((command) => text(command.name.padEnd(NAME_COLUMN) + command.description)),
    })
    .register({
      name: 'whoami',
      description: describe.whoami,
      run: () => [text(content.PROFILE.summary), link(content.ABOUT_SECTION)],
    })
    .register({
      name: 'education',
      description: describe.education,
      run: () => [...content.EDUCATION.map(text), link(content.CAREER_PAGE)],
    })
    .register({
      name: 'experience',
      description: describe.experience,
      run: () => [...content.EXPERIENCE.map(text), link(content.CAREER_PAGE)],
    })
    .register({
      name: 'projects',
      aliases: ['ls'],
      description: describe.projects,
      run: () => content.PROJECTS.map(link),
    })
    .register({
      name: 'stack',
      description: describe.stack,
      run: () => [...content.STACK.map(text), link(content.CAREER_PAGE)],
    })
    .register({
      name: 'hobbies',
      description: describe.hobbies,
      run: () => [text(content.HOBBIES), link(content.PHOTO_PAGE)],
    })
    .register({
      name: 'contact',
      aliases: ['email'],
      description: describe.contact,
      run: () => content.CONTACT.map(link),
    })
    .register({
      name: 'theme',
      description: describe.theme(THEMES.join(', ')),
      run: ([requested]) => {
        const theme = themeManager.set(requested) ? requested : themeManager.cycle();
        return [text(messages.themeSet(messages.themes[theme] ?? theme))];
      },
    })
    .register({
      name: 'chess',
      description: describe.chess,
      run: () => {
        focusChess();
        return [text(messages.chess(sideToMove()))];
      },
    })
    .register({
      name: 'puzzle',
      description: describe.puzzle,
      run: () => {
        chess.next();
        focusChess();
        return [text(messages.puzzle(sideToMove()))];
      },
    })
    .register({
      name: 'clear',
      description: describe.clear,
      run: () => {
        clear();
        return null;
      },
    })
    // Unlisted extras.
    .register({ name: 'date', run: () => [text(messages.date(new Date()))] })
    .register({ name: 'sudo', run: () => [text(messages.sudo)] })
    .register({
      name: 'hello',
      aliases: ['hi', 'hey'],
      run: () => [text(messages.hello)],
    });
}
