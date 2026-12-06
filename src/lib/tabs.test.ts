import { describe, expect, it } from "vitest";
import { TABS, hashForTab, headingId, isTabId, tabFromHash } from "./tabs";

describe("tabFromHash", () => {
  it("reads a tab from the hash", () => {
    expect(tabFromHash("#skills")).toBe("skills");
  });

  it("the hidden projects tab falls back to home", () => {
    expect(isTabId("projects")).toBe(false);
    expect(tabFromHash("#projects")).toBe("home");
  });

  it("defaults to home for an empty hash", () => {
    expect(tabFromHash("")).toBe("home");
    expect(tabFromHash("#")).toBe("home");
  });

  it("defaults to home for unknown hashes", () => {
    expect(tabFromHash("#nope")).toBe("home");
    expect(tabFromHash("#main")).toBe("home");
  });

  it("ignores case and a leading slash", () => {
    expect(tabFromHash("#Skills")).toBe("skills");
    expect(tabFromHash("#/education")).toBe("education");
  });

  it("round-trips with hashForTab for every tab", () => {
    for (const t of TABS) expect(tabFromHash(hashForTab(t.id))).toBe(t.id);
  });
});

describe("isTabId", () => {
  it("accepts known tabs only", () => {
    expect(isTabId("experience")).toBe(true);
    expect(isTabId("Experience")).toBe(false);
    expect(isTabId("")).toBe(false);
  });
});

describe("headingId", () => {
  it("never equals the tab id, so hash changes don't jump-scroll", () => {
    for (const t of TABS) expect(headingId(t.id)).not.toBe(t.id);
  });
});
