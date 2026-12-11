"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

type WindowWithNavigation = Window & {
  navigation?: {
    currentEntry: NavigationHistoryEntry | null;
    entries(): NavigationHistoryEntry[];
  };
};

export function BackLink({ parent }: { parent: string }) {
  const router = useRouter();

  return (
    <Link href={parent} prefetch={false} className="crumb back-link" aria-label="Back" onNavigate={event => {
      event.preventDefault();
      const navigation = (window as WindowWithNavigation).navigation;
      const previous = navigation?.currentEntry && navigation.entries()[navigation.currentEntry.index - 1]?.url;
      if (previous) {
        const { origin, pathname } = new URL(previous);
        if (origin === window.location.origin && pathname !== window.location.pathname) {
          window.history.back();
          return;
        }
      }
      router.replace(parent);
    }}>
      <span aria-hidden="true">←</span> Back
    </Link>
  );
}
