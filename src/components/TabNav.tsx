import { useEffect, type MouseEvent, type RefObject } from "react";
import { TABS, hashForTab, type TabId } from "../lib/tabs";

interface Props {
  active: TabId;
  navRef: RefObject<HTMLElement | null>;
  /** Called when a tab link is clicked, before navigating (not on Back/Forward). */
  onOpen: (tab: TabId) => void;
}

/** True for a plain left click that navigates this page (not Cmd/Ctrl/Shift-click to a new tab). */
function isPlainClick(event: MouseEvent): boolean {
  return (
    !event.defaultPrevented &&
    event.button === 0 &&
    !event.metaKey &&
    !event.ctrlKey &&
    !event.shiftKey &&
    !event.altKey
  );
}

/** Plain links to #tab hashes: shareable, bookmarkable, and the back button works. */
export default function TabNav({ active, navRef, onOpen }: Props) {
  // The nav is sticky and its height changes when tabs wrap. Tell the browser, so it
  // scrolls keyboard-focused elements clear of the nav instead of leaving them behind it.
  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;
    const root = document.documentElement;
    const update = () => {
      root.style.scrollPaddingTop = `${nav.offsetHeight + 16}px`;
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(nav);
    return () => {
      observer.disconnect();
      root.style.scrollPaddingTop = "";
    };
  }, [navRef]);

  return (
    <nav className="tabs" aria-label="Site sections" ref={navRef}>
      <ul role="list">
        {TABS.map((t) => (
          <li key={t.id}>
            <a
              className="tab"
              href={hashForTab(t.id)}
              aria-current={t.id === active ? "page" : undefined}
              onClick={(event) => {
                if (!isPlainClick(event)) return;
                // Already here: just scroll to the top, without adding a history entry.
                if (t.id === active) event.preventDefault();
                onOpen(t.id);
              }}
            >
              {t.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
