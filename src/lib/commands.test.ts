import { describe, expect, it } from "vitest";
import type { Profile } from "../data/profile";
import realProfile from "../data/profile";
import { COMMANDS, inputLimit, introCommands, runCommand } from "./commands";

// A small fixed profile so tests don't break when the real content changes.
const profile: Profile = {
  name: "Ada Lovelace",
  firstName: "Ada",
  initials: "AL",
  headline: "Analyst",
  tagline: "Tagline",
  about: ["First paragraph.", "Second paragraph."],
  location: "London",
  links: { linkedin: "https://linkedin.com/in/ada", email: "ada@example.com" },
  experience: [
    {
      company: "Engine Co",
      title: "Programmer",
      start: "1842",
      end: "1843",
      location: "London",
      bullets: [],
    },
  ],
  projects: [{ name: "Notes", description: "Notes on the engine", tech: ["Math", "Cards"] }],
  skills: [{ group: "Math", items: ["Algebra", "Analysis"] }],
  education: [{ school: "Home", degree: "Tutoring", dates: "1820s" }, { school: "Self", degree: "Reading" }],
  terminalLines: ["$ cat notes.txt", "Engines can weave patterns.", "$ echo $ERA", "1840s"],
};

const texts = (input: string) => runCommand(input, profile).lines.map((l) => l.text);

describe("runCommand", () => {
  it("does nothing for empty input", () => {
    expect(runCommand("   ", profile)).toEqual({ lines: [] });
  });

  it("lists every command in help", () => {
    const help = texts("help").join("\n");
    for (const cmd of ["about", "experience", "skills", "education", "contact", "cd", "clear"]) {
      expect(help).toContain(cmd);
    }
  });

  it("is case-insensitive and ignores surrounding spaces", () => {
    expect(texts("  SKILLS ")).toEqual(texts("skills"));
  });

  it("whoami prints a username from the profile name", () => {
    expect(texts("whoami")).toEqual(["ada-lovelace"]);
  });

  it("about prints the about paragraphs plus a hint", () => {
    expect(texts("about")).toEqual(["First paragraph.", "Second paragraph.", "→ more detail: cd home"]);
  });

  it("experience, skills and education read from the profile", () => {
    expect(texts("experience")[0]).toBe("1842 – 1843  Programmer, Engine Co");
    expect(texts("skills")[0]).toBe("Math: Algebra, Analysis");
    expect(texts("education").slice(0, 2)).toEqual(["Tutoring, Home (1820s)", "Reading, Self"]);
  });

  it("section commands print without switching tabs", () => {
    expect(runCommand("skills", profile).navigate).toBeUndefined();
  });

  it("projects is hidden for now: no command, no tab", () => {
    expect(runCommand("projects", profile).lines[0].kind).toBe("error");
    expect(runCommand("cd projects", profile).navigate).toBeUndefined();
    expect(texts("help").join("\n")).not.toContain("projects");
  });

  it("contact links are clickable, with mailto for email", () => {
    const lines = runCommand("contact", profile).lines;
    expect(lines.map((l) => l.href)).toEqual(["https://linkedin.com/in/ada", "mailto:ada@example.com"]);
  });

  it("contact says so when there are no links", () => {
    const lines = runCommand("contact", { ...profile, links: {} }).lines;
    expect(lines).toHaveLength(1);
    expect(lines[0].kind).toBe("muted");
  });

  it("cd opens a tab", () => {
    expect(runCommand("cd experience", profile).navigate).toBe("experience");
    expect(runCommand("open Skills", profile).navigate).toBe("skills");
    expect(runCommand("cd /education/", profile).navigate).toBe("education");
  });

  it("cd with no tab, ~ or .. goes home", () => {
    expect(runCommand("cd", profile).navigate).toBe("home");
    expect(runCommand("cd ~", profile).navigate).toBe("home");
    expect(runCommand("cd ..", profile).navigate).toBe("home");
  });

  it("cd to an unknown tab is an error and does not navigate", () => {
    const result = runCommand("cd moon", profile);
    expect(result.navigate).toBeUndefined();
    expect(result.lines[0].kind).toBe("error");
    expect(result.lines[0].text).toContain("moon");
  });

  it("clear asks to clear the screen", () => {
    expect(runCommand("clear", profile)).toEqual({ lines: [], clear: true });
  });

  it("unknown commands are errors that point to help", () => {
    const [line] = runCommand("rm -rf /", profile).lines;
    expect(line.kind).toBe("error");
    expect(line.text).toContain("command not found: rm");
    expect(line.text).toContain("help");
  });

  it("works with the real profile for every command", () => {
    for (const cmd of ["help", "about", "experience", "skills", "education", "contact", "whoami"]) {
      expect(runCommand(cmd, realProfile).lines.length).toBeGreaterThan(0);
    }
  });
});

describe("introCommands", () => {
  it("maps each intro command to the lines after it", () => {
    const map = introCommands(["$ a", "1", "2", "$ b", "3", "$ c"]);
    expect(map.get("a")).toEqual(["1", "2"]);
    expect(map.get("b")).toEqual(["3"]);
    expect(map.get("c")).toEqual([]);
  });

  it("ignores output before the first command and blank prompts", () => {
    const map = introCommands(["orphan", "$", "$ x", "y"]);
    expect([...map.keys()]).toEqual(["x"]);
  });
});

describe("runCommand replays intro commands", () => {
  it("re-runs a command shown in the intro", () => {
    expect(texts("cat notes.txt")).toEqual(["Engines can weave patterns."]);
    expect(texts("  echo $ERA ")).toEqual(["1840s"]);
  });

  it("intro output wins over a built-in with the same name", () => {
    const withWhoami = { ...profile, terminalLines: ["$ whoami", "countess"] };
    expect(runCommand("whoami", withWhoami).lines.map((l) => l.text)).toEqual(["countess"]);
    // Without it in the intro, the built-in answers.
    expect(texts("whoami")).toEqual(["ada-lovelace"]);
  });

  it("only matches the exact command", () => {
    expect(runCommand("cat other.txt", profile).lines[0].kind).toBe("error");
  });

  it("every command in the real intro works", () => {
    for (const command of introCommands(realProfile.terminalLines).keys()) {
      const lines = runCommand(command, realProfile).lines;
      expect(lines.every((l) => l.kind !== "error")).toBe(true);
    }
  });
});

describe("inputLimit", () => {
  it("is 80 by default", () => {
    expect(inputLimit([])).toBe(80);
    expect(inputLimit(["$ short", "out"])).toBe(80);
  });

  it("grows to fit the longest intro command", () => {
    const long = "x".repeat(120);
    expect(inputLimit([`$ ${long}`, "out"])).toBe(120);
  });
});

describe("COMMANDS (the copyable list on the page)", () => {
  it("every example runs without an error", () => {
    for (const c of COMMANDS) {
      const result = runCommand(c.example, realProfile);
      expect(result.lines.every((l) => l.kind !== "error")).toBe(true);
    }
  });

  it("help lists every command", () => {
    const help = runCommand("help", realProfile).lines.map((l) => l.text).join("\n");
    for (const c of COMMANDS) expect(help).toContain(c.usage);
  });
});
