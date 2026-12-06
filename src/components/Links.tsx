import type { Profile } from "../data/profile";
import { LINK_LABELS, filledLinks, linkHref } from "../lib/links";

/** Renders only the links that are filled in on the profile. */
export default function Links({ links }: { links: Profile["links"] }) {
  const entries = filledLinks(links);
  if (entries.length === 0) return null;

  return (
    <ul className="links" role="list">
      {entries.map(({ kind, value }) => {
        const external = kind !== "email";
        return (
          <li key={kind}>
            <a
              className="link-button"
              href={linkHref(kind, value)}
              {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            >
              {LINK_LABELS[kind]}
            </a>
          </li>
        );
      })}
    </ul>
  );
}
