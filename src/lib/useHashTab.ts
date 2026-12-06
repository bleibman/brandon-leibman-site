import { useSyncExternalStore } from "react";
import { DEFAULT_TAB, tabFromHash, type TabId } from "./tabs";

function subscribe(onChange: () => void) {
  window.addEventListener("hashchange", onChange);
  return () => window.removeEventListener("hashchange", onChange);
}

/** The tab named in the URL hash (e.g. /#projects). Back/forward and shared links just work. */
export function useHashTab(): TabId {
  return useSyncExternalStore(
    subscribe,
    () => tabFromHash(window.location.hash),
    () => DEFAULT_TAB,
  );
}
