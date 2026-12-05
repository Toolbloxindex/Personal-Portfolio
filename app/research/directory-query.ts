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
const staticSearch = () => null;

export function useDirectoryQuery() {
  // Use the default directory view until hydration can read the live URL.
  const search = useSyncExternalStore(subscribe, browserSearch, staticSearch);
  return search === null ? undefined : new URLSearchParams(search);
}

export function replaceDirectoryQuery(href: string) {
  window.history.replaceState(null, "", href);
  window.dispatchEvent(new Event(changed));
}
