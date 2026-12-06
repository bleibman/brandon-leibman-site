export const TABS = [
  { id: "home", label: "Home" },
  { id: "experience", label: "Experience" },
  // Projects tab hidden while in progress. To bring it back, re-add
  // { id: "projects", label: "Projects" } here, its Panel in App.tsx, and the `projects` command.
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
] as const;

export type TabId = (typeof TABS)[number]["id"];

export const DEFAULT_TAB: TabId = "home";

export function isTabId(value: string): value is TabId {
  return TABS.some((t) => t.id === value);
}

/** "#skills" -> "skills". Empty or unknown hashes fall back to the home tab. */
export function tabFromHash(hash: string): TabId {
  const id = hash.replace(/^#\/?/, "").toLowerCase();
  return isTabId(id) ? id : DEFAULT_TAB;
}

export function hashForTab(tab: TabId): string {
  return `#${tab}`;
}

/** Id of a tab's heading; focus moves here when a tab opens. Never equal to the tab id. */
export function headingId(tab: TabId): string {
  return `${tab}-title`;
}
