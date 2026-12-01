"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

type WindowWithNavigation = Window & { navigation?: { canGoBack: boolean } };

export const proofsQueryKey = "proofs:last-query";

export function BackLink({ parent }: { parent: string }) {
  const router = useRouter();

  return (
    <Link href={parent} className="crumb back-link" aria-label="Back" onNavigate={event => {
      event.preventDefault();
      if ((window as WindowWithNavigation).navigation?.canGoBack) {
        window.history.back();
        return;
      }

      let destination = parent;
      if (parent.startsWith("/proofs")) {
        try {
          const query = sessionStorage.getItem(proofsQueryKey);
          if (query !== null) destination = query.startsWith("?") ? `/proofs${query}` : "/proofs";
        } catch {
          // The parent link also works when session storage is disabled.
        }
      }
      router.replace(destination);
    }}>
      <span aria-hidden="true">←</span> Back
    </Link>
  );
}
