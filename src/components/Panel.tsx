import type { ReactNode } from "react";
import { headingId, type TabId } from "../lib/tabs";

interface Props {
  tab: TabId;
  title: string;
  active: boolean;
  children: ReactNode;
}

/**
 * One tab's content. Inactive panels stay mounted but hidden, so the terminal
 * keeps its history when you switch tabs and come back.
 * Ids deliberately differ from the tab name so the browser never jump-scrolls on hash change.
 */
export default function Panel({ tab, title, active, children }: Props) {
  return (
    <section
      id={`panel-${tab}`}
      className="panel"
      hidden={!active}
      aria-labelledby={headingId(tab)}
    >
      <h2 id={headingId(tab)} className="section-title" tabIndex={-1}>
        {title}
      </h2>
      {children}
    </section>
  );
}
