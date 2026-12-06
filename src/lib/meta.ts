import type { Profile } from "../data/profile.ts";

/** Escape text so it is safe inside HTML element content and attribute values. */
export function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** Placeholders in index.html and the profile-derived values that replace them. */
export function htmlPlaceholders(profile: Profile): Record<string, string> {
  return {
    "%SITE_TITLE%": escapeHtml(profile.name),
    "%SITE_DESCRIPTION%": escapeHtml(profile.tagline),
  };
}

/** Replace every placeholder in the HTML; throws if one is missing, so typos fail the build. */
export function fillPlaceholders(html: string, values: Record<string, string>): string {
  let out = html;
  for (const [key, value] of Object.entries(values)) {
    if (!out.includes(key)) throw new Error(`index.html is missing placeholder ${key}`);
    out = out.split(key).join(value);
  }
  return out;
}
