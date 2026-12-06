import { describe, expect, it } from "vitest";
import { MAX_TYPING_MS, charsTypedAt, msPerChar, totalChars, visibleLines } from "./typing";

const lines = ["$ whoami", "brandon"];

describe("totalChars", () => {
  it("sums line lengths", () => {
    expect(totalChars(lines)).toBe(15);
  });

  it("is 0 for no lines", () => {
    expect(totalChars([])).toBe(0);
  });
});

describe("visibleLines", () => {
  it("shows nothing before typing starts", () => {
    expect(visibleLines(lines, 0)).toEqual([]);
  });

  it("treats negative counts as zero", () => {
    expect(visibleLines(lines, -5)).toEqual([]);
  });

  it("cuts off the line currently being typed", () => {
    expect(visibleLines(lines, 3)).toEqual(["$ w"]);
  });

  it("shows a whole line exactly when it is finished", () => {
    expect(visibleLines(lines, 8)).toEqual(["$ whoami"]);
  });

  it("moves on to the next line", () => {
    expect(visibleLines(lines, 10)).toEqual(["$ whoami", "br"]);
  });

  it("shows everything when count exceeds the total", () => {
    expect(visibleLines(lines, 999)).toEqual(lines);
  });

  it("does not drop empty lines in the middle", () => {
    expect(visibleLines(["a", "", "b"], 2)).toEqual(["a", "", "b"]);
  });
});

describe("msPerChar", () => {
  it("uses the normal speed for short text", () => {
    expect(msPerChar(10)).toBe(35);
  });

  it("speeds up so long text finishes within the cap", () => {
    expect(msPerChar(400) * 400).toBeLessThanOrEqual(MAX_TYPING_MS);
  });

  it("handles empty text", () => {
    expect(msPerChar(0)).toBe(35);
  });
});

describe("charsTypedAt", () => {
  it("shows nothing at the start", () => {
    expect(charsTypedAt(0, 100)).toBe(0);
  });

  it("advances with elapsed time", () => {
    expect(charsTypedAt(35 * 3, 10)).toBe(3);
  });

  it("is complete once the cap has passed, even after a long delay", () => {
    expect(charsTypedAt(MAX_TYPING_MS, 190)).toBe(190);
    expect(charsTypedAt(60_000, 190)).toBe(190);
  });

  it("never exceeds the total or goes negative", () => {
    expect(charsTypedAt(-50, 10)).toBe(0);
    expect(charsTypedAt(10_000, 10)).toBe(10);
  });

  it("returns 0 for empty text", () => {
    expect(charsTypedAt(1000, 0)).toBe(0);
  });
});
