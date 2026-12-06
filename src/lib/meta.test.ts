import { describe, expect, it } from "vitest";
import type { Profile } from "../data/profile";
import { escapeHtml, fillPlaceholders, htmlPlaceholders } from "./meta";

describe("escapeHtml", () => {
  it("escapes characters that could break HTML", () => {
    expect(escapeHtml(`<a href="x">Tom & Jerry's</a>`)).toBe(
      "&lt;a href=&quot;x&quot;&gt;Tom &amp; Jerry&#39;s&lt;/a&gt;",
    );
  });

  it("leaves plain text alone", () => {
    expect(escapeHtml("Brandon Leibman")).toBe("Brandon Leibman");
  });
});

describe("htmlPlaceholders", () => {
  it("takes title and description from the profile, escaped", () => {
    const fixture = { name: "Ann O'Neil & Co", tagline: "Builds <fast> things" } as Profile;
    expect(htmlPlaceholders(fixture)).toEqual({
      "%SITE_TITLE%": "Ann O&#39;Neil &amp; Co",
      "%SITE_DESCRIPTION%": "Builds &lt;fast&gt; things",
    });
  });
});

describe("fillPlaceholders", () => {
  it("replaces every occurrence", () => {
    const html = "<title>%T%</title><meta content=\"%T%\">";
    expect(fillPlaceholders(html, { "%T%": "Hi" })).toBe('<title>Hi</title><meta content="Hi">');
  });

  it("throws when a placeholder is missing from the HTML", () => {
    expect(() => fillPlaceholders("<title></title>", { "%T%": "Hi" })).toThrow(/%T%/);
  });
});
