import type { Profile } from "../data/profile";

export type LinkKind = keyof Profile["links"];

/** Display order and labels for profile links. */
export const LINK_LABELS: Record<LinkKind, string> = {
  linkedin: "LinkedIn",
  github: "GitHub",
  email: "Email",
  resume: "Résumé",
};

export function linkHref(kind: LinkKind, value: string): string {
  return kind === "email" ? `mailto:${value}` : value;
}

/** Only the links that are filled in, in display order. */
export function filledLinks(links: Profile["links"]): { kind: LinkKind; value: string }[] {
  return (Object.keys(LINK_LABELS) as LinkKind[]).flatMap((kind) => {
    const value = links[kind];
    return value ? [{ kind, value }] : [];
  });
}
