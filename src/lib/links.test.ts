import { describe, expect, it } from "vitest";
import { filledLinks, linkHref } from "./links";

describe("filledLinks", () => {
  it("keeps only filled links, in display order", () => {
    expect(
      filledLinks({ email: "a@b.co", linkedin: "https://linkedin.com/in/x", github: "" }),
    ).toEqual([
      { kind: "linkedin", value: "https://linkedin.com/in/x" },
      { kind: "email", value: "a@b.co" },
    ]);
  });

  it("is empty when nothing is filled", () => {
    expect(filledLinks({})).toEqual([]);
  });
});

describe("linkHref", () => {
  it("turns email into a mailto link", () => {
    expect(linkHref("email", "a@b.co")).toBe("mailto:a@b.co");
  });

  it("leaves URLs alone", () => {
    expect(linkHref("github", "https://github.com/x")).toBe("https://github.com/x");
  });
});
