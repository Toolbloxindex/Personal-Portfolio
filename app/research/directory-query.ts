import { useSyncExternalStore } from "react";

const changed = "research-directory-query";

function subscribe(listener: () => void) {
  window.addEventListener(changed, listener);
  window.addEventListener("popstate", listener);
  return () => {
    window.removeEventListener(changed, listener);
    window.removeEventListener("popstate", listener);
  };
}

const browserSearch = () => window.location.search;
const staticSearch = () => "";

export function useDirectoryQuery() {
  // Match the static HTML on the first render, then read the live URL.
  const search = useSyncExternalStore(subscribe, browserSearch, staticSearch);
  return new URLSearchParams(search);
}

export function replaceDirectoryQuery(href: string) {
  window.history.replaceState(null, "", href);
  window.dispatchEvent(new Event(changed));
}
