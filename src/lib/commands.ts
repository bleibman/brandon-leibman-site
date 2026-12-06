import type { Profile } from "../data/profile";
import { LINK_LABELS, filledLinks, linkHref } from "./links";
import { TABS, isTabId, type TabId } from "./tabs";

export interface OutputLine {
  text: string;
  kind: "output" | "error" | "muted";
  href?: string;
}

export interface CommandResult {
  lines: OutputLine[];
  /** Wipe the screen before showing `lines`. */
  clear?: boolean;
  /** Switch to this tab. */
  navigate?: TabId;
}

export const HINT = "Type 'help' to see what I can do.";
const DEFAULT_INPUT_LIMIT = 80;

/** Input length limit: 80, or longer if needed so every intro command can be typed. */
export function inputLimit(introLines: string[]): number {
  const longest = Math.max(0, ...[...introCommands(introLines).keys()].map((c) => c.length));
  return Math.max(DEFAULT_INPUT_LIMIT, longest);
}

interface CommandInfo {
  /** How `help` shows it. */
  usage: string;
  /** A version visitors can copy and run as-is. */
  example: string;
  description: string;
}

/** Single source for both `help` and the copyable list on the page. */
export const COMMANDS: CommandInfo[] = [
  { usage: "help", example: "help", description: "show this list" },
  { usage: "about", example: "about", description: "who I am" },
  { usage: "experience", example: "experience", description: "where I've worked" },
  { usage: "projects", example: "projects", description: "things I've built" },
  { usage: "skills", example: "skills", description: "what I work with" },
  { usage: "education", example: "education", description: "where I've studied" },
  { usage: "contact", example: "contact", description: "how to reach me" },
  { usage: "cd <tab>", example: "cd projects", description: "open a tab, e.g. cd projects" },
  { usage: "whoami", example: "whoami", description: "print the current user" },
  { usage: "clear", example: "clear", description: "clear the screen" },
];

const out = (text: string): OutputLine => ({ text, kind: "output" });
const muted = (text: string): OutputLine => ({ text, kind: "muted" });
const error = (text: string): OutputLine => ({ text, kind: "error" });

function tabHint(tab: TabId): OutputLine {
  return muted(`→ more detail: cd ${tab}`);
}

function help(): OutputLine[] {
  const width = Math.max(...COMMANDS.map((c) => c.usage.length));
  return COMMANDS.map((c) => out(`${c.usage.padEnd(width)}  ${c.description}`));
}

function contact(profile: Profile): OutputLine[] {
  const lines: OutputLine[] = filledLinks(profile.links).map(({ kind, value }) => ({
    text: `${LINK_LABELS[kind]}: ${value}`,
    kind: "output",
    href: linkHref(kind, value),
  }));
  return lines.length > 0 ? lines : [muted("No contact links yet.")];
}

/**
 * The intro transcript as a lookup: "$ cat role.txt" -> the lines printed after it.
 * Lets visitors re-run anything they saw in the intro.
 */
export function introCommands(lines: string[]): Map<string, string[]> {
  const map = new Map<string, string[]>();
  let current: string[] | null = null;
  for (const line of lines) {
    if (line.startsWith("$")) {
      current = [];
      const command = line.slice(1).trim();
      if (command && !map.has(command)) map.set(command, current);
    } else if (current) {
      current.push(line);
    }
  }
  return map;
}

/** Turn whatever the visitor typed into terminal output. Pure: no DOM, no side effects. */
export function runCommand(input: string, profile: Profile): CommandResult {
  // Anything shown in the intro replays exactly what the intro printed: what you see is
  // what you get, even if it shares a name with a built-in (e.g. whoami).
  const replay = introCommands(profile.terminalLines).get(input.trim());
  if (replay) return { lines: replay.map(out) };

  const [rawName = "", ...args] = input.trim().split(/\s+/);
  const name = rawName.toLowerCase();

  switch (name) {
    case "":
      return { lines: [] };
    case "help":
      return { lines: help() };
    case "clear":
      return { lines: [], clear: true };
    case "whoami":
      return { lines: [out(profile.name.toLowerCase().replace(/\s+/g, "-"))] };
    case "about":
      return { lines: [...profile.about.map(out), tabHint("home")] };
    case "experience":
      return {
        lines: [
          ...profile.experience.map((job) =>
            out(`${job.start} – ${job.end}  ${job.title}, ${job.company}`),
          ),
          tabHint("experience"),
        ],
      };
    case "projects":
      return {
        lines: [
          ...profile.projects.map((p) => out(`${p.name}: ${p.tech.join(", ")}`)),
          tabHint("projects"),
        ],
      };
    case "skills":
      return {
        lines: [
          ...profile.skills.map((g) => out(`${g.group}: ${g.items.join(", ")}`)),
          tabHint("skills"),
        ],
      };
    case "education":
      return {
        lines: [
          ...profile.education.map((e) =>
            out(`${e.degree}, ${e.school}${e.dates ? ` (${e.dates})` : ""}`),
          ),
          tabHint("education"),
        ],
      };
    case "contact":
      return { lines: contact(profile) };
    case "cd":
    case "open": {
      const target = (args[0] ?? "").toLowerCase().replace(/^[~/.]+|\/+$/g, "");
      if (target === "") return { lines: [], navigate: "home" };
      if (isTabId(target)) return { lines: [], navigate: target };
      const options = TABS.map((t) => t.id).join(", ");
      return { lines: [error(`${name}: no such tab: ${args[0]}. Try one of: ${options}`)] };
    }
    default:
      return { lines: [error(`command not found: ${rawName}. ${HINT}`)] };
  }
}
