import { describe, expect, it } from "vitest";
import { totalChars, visibleLines } from "./typing";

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
