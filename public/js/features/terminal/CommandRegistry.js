/**
 * Holds the terminal's commands. New commands are added by registering them,
 * not by editing the terminal (open for extension, closed for modification).
 *
 * @typedef {{text: string, href?: string}} OutputLine
 * @typedef {Object} Command
 * @property {string} name
 * @property {string} [description]  Shown by `help`; leave out to hide the command.
 * @property {string[]} [aliases]
 * @property {(args: string[]) => OutputLine[] | null} run  Return null to print nothing.
 */
export class CommandRegistry {
  #commands = new Map();
  #aliases = new Map();

  /** @param {Command} command */
  register(command) {
    this.#commands.set(command.name, command);
    (command.aliases ?? []).forEach((alias) => this.#aliases.set(alias, command.name));
    return this;
  }

  /** @returns {Command | undefined} */
  find(name) {
    return this.#commands.get(name) ?? this.#commands.get(this.#aliases.get(name));
  }

  /** Commands that have a description, in registration order. */
  listed() {
    return [...this.#commands.values()].filter((command) => command.description);
  }

  /** Visible command names and aliases that begin with the given prefix. */
  suggestions(prefix) {
    return [...this.#commands.values()]
      .filter((command) => command.description || command.name === 'help')
      .flatMap((command) => [command.name, ...(command.aliases ?? [])])
      .filter((name) => name.startsWith(prefix.toLowerCase()));
  }
}
