"use client";

import { useEffect, useState } from "react";

type Status = { status?: string; id?: string; url?: string };
type StatusFeed = Record<string, Status>;

const feedUrl = "https://raw.githubusercontent.com/Toolbloxindex/solved-problems/main/palomar-status.json";
const idPattern = /^PALOMAR-\d{4}-\d{2}-\d{2}-\d{6}$/;
let feed: Promise<StatusFeed> | undefined;

function registryLink(record?: Status) {
  if (record?.status?.toLowerCase() !== "registered" || typeof record.id !== "string" || !idPattern.test(record.id)) return;
  const url = new URL("https://palomar-registry.org/entry.html");
  url.searchParams.set("id", record.id);
  if (record.url) {
    const version = /^https:\/\/palomar-registry\.org\/entry\.html\?id=PALOMAR-\d{4}-\d{2}-\d{2}-\d{6}&version=([1-9]\d*)$/
      .exec(record.url)?.[1];
    if (version) url.searchParams.set("version", version);
  }
  return url.href;
}

function statuses() {
  feed ??= fetch(feedUrl, { signal: AbortSignal.timeout(8_000) })
    .then(async response => {
      if (!response.ok) throw new Error("Palomar status unavailable");
      return await response.json() as StatusFeed;
    })
    .catch(error => {
      feed = undefined;
      throw error;
    });
  return feed;
}

export default function PalomarRegistration({ address }: { address: string }) {
  const [registration, setRegistration] = useState<{ address: string; href: string }>();
  useEffect(() => {
    let current = true;
    void statuses().then(records => {
      const href = registryLink(records[address]);
      if (current && href) setRegistration({ address, href });
    }).catch(() => undefined);
    return () => { current = false; };
  }, [address]);
  return registration?.address === address
    ? <a href={registration.href}>Registered in Palomar</a>
    : null;
}
