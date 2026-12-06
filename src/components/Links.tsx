import type { Profile } from "../data/profile";

const LABELS: Record<keyof Profile["links"], string> = {
  linkedin: "LinkedIn",
  github: "GitHub",
  email: "Email",
  resume: "Résumé",
};

function href(kind: keyof Profile["links"], value: string): string {
  return kind === "email" ? `mailto:${value}` : value;
}

/** Renders only the links that are filled in on the profile. */
export default function Links({ links }: { links: Profile["links"] }) {
  const entries = (Object.keys(LABELS) as (keyof Profile["links"])[])
    .map((kind) => [kind, links[kind]] as const)
    .filter((entry): entry is [keyof Profile["links"], string] => Boolean(entry[1]));

  if (entries.length === 0) return null;

  return (
    <ul className="links" role="list">
      {entries.map(([kind, value]) => {
        const external = kind !== "email";
        return (
          <li key={kind}>
            <a
              className="link-button"
              href={href(kind, value)}
              {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            >
              {LABELS[kind]}
            </a>
          </li>
        );
      })}
    </ul>
  );
}
