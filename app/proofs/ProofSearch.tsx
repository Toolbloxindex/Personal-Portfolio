"use client";

import { useRouter } from "next/navigation";
import { useTransition, type FormEvent, type ReactNode } from "react";

export default function ProofSearch({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const params = new URLSearchParams();
    for (const [name, value] of new FormData(event.currentTarget)) {
      if (typeof value === "string" && value.trim()) params.set(name, value.trim());
    }
    params.set("page", "1");
    startTransition(() => router.push(`/proofs?${params}`, { scroll: false }));
  }

  return (
    <form action="/proofs" role="search" className="proof-filters" aria-busy={pending}
      onSubmit={submit} onChange={event => {
        if (event.target instanceof HTMLSelectElement) event.currentTarget.requestSubmit();
      }}>
      {children}
    </form>
  );
}
