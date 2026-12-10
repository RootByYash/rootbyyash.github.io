import { contact } from "../content/contact";
import { profile } from "../content/profile";
import { readTerminalFile, terminalFiles, terminalFilenames } from "./terminal-files";

export const terminalPrompt = "yash@rootbyyash:~$";
export const terminalInputLimit = 256;
export const terminalHistoryLimit = 50;

type PortfolioLink = {
  href: "/projects/" | "/writeups/" | "/journal/" | "/contact/";
  label: string;
};

export type TerminalOutput = {
  kind: "output";
  lines: readonly string[];
  link?: PortfolioLink;
};

type TerminalResult = TerminalOutput | { kind: "clear" };

type Command = {
  description: string;
  run: (context: { argument: string; history: readonly string[]; now: Date }) => TerminalResult;
};

function output(...lines: string[]): TerminalOutput {
  return { kind: "output", lines };
}

function help(): TerminalOutput {
  return output(...Object.entries(commands).map(([name, { description }]) => `${name} — ${description}`));
}

const commands = {
  help: { description: "List available commands", run: help },
  whoami: { description: "Show the portfolio username", run: () => output(profile.terminalUsername) },
  about: { description: "Read the profile", run: () => output(...terminalFiles["about.txt"]) },
  skills: { description: "List technical interests", run: () => output(...terminalFiles["skills.txt"]) },
  projects: {
    description: "Open the project showcase link",
    run: () => ({
      kind: "output",
      lines: ["Explore cybersecurity project concepts, experiments, and learning goals."],
      link: { href: "/projects/", label: "View projects" },
    }),
  },
  writeups: {
    description: "Open the write-ups link",
    run: () => ({
      kind: "output",
      lines: ["Read educational write-ups from self-contained practice exercises."],
      link: { href: "/writeups/", label: "View write-ups" },
    }),
  },
  journal: {
    description: "Open the Security Journal link",
    run: () => ({
      kind: "output",
      lines: ["Browse learning notes on web security, Linux, and networking."],
      link: { href: "/journal/", label: "View the Security Journal" },
    }),
  },
  contact: {
    description: "Show contact information and the contact page link",
    run: () => ({
      kind: "output",
      lines: [
        contact.name,
        `Email: ${contact.email}`,
        ...contact.socials.map(({ label, href }) => `${label}: ${href}`),
        `Website: ${contact.website}`,
      ],
      link: { href: "/contact/", label: "View contact page" },
    }),
  },
  ls: { description: "List virtual files", run: () => output(terminalFilenames.join("  ")) },
  pwd: { description: "Show the virtual working directory", run: () => output("/home/yash") },
  cat: {
    description: "Read a virtual file with cat filename",
    run: ({ argument }) => {
      if (!argument) return output("Usage: cat filename. Run 'ls' to see available files.");
      const lines = readTerminalFile(argument);
      return lines ? output(...lines) : output(`cat: ${argument}: No such file or directory`);
    },
  },
  date: {
    description: "Show your local date and time",
    run: ({ now }) => output(new Intl.DateTimeFormat(undefined, {
      dateStyle: "medium",
      timeStyle: "medium",
    }).format(now)),
  },
  echo: { description: "Print text as entered", run: ({ argument }) => output(argument) },
  history: {
    description: "Show this session’s retained commands",
    run: ({ history }) => output(...history.map((command, index) => `${index + 1}  ${command}`)),
  },
  clear: { description: "Clear visible output", run: () => ({ kind: "clear" }) },
} satisfies Record<string, Command>;

export function executeTerminal(input: string, history: readonly string[], now = new Date()): TerminalResult | undefined {
  const line = input.slice(0, terminalInputLimit).trim();
  if (!line) return undefined;

  const separator = line.search(/\s/u);
  const name = separator === -1 ? line : line.slice(0, separator);
  const argument = separator === -1 ? "" : line.slice(separator).trimStart();
  const command: Command | undefined = Object.hasOwn(commands, name)
    ? commands[name as keyof typeof commands]
    : undefined;

  return command
    ? command.run({ argument, history, now })
    : output(`${name}: command not found. Type 'help' for available commands.`);
}

export function completeTerminal(input: string): string | undefined {
  const filename = /^(\s*cat\s+)(\S+)$/u.exec(input);
  const command = /^(\s*)(\S+)$/u.exec(input);
  const match = filename ?? command;
  if (!match) return undefined;

  const [, start, prefix] = match;
  const candidates = filename ? terminalFilenames : Object.keys(commands);
  const matches = candidates.filter((candidate) => candidate.startsWith(prefix));
  if (matches.length !== 1 || matches[0] === prefix) return undefined;
  const completion = start + matches[0];
  return completion.length <= terminalInputLimit ? completion : undefined;
}
