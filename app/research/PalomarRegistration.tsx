"use client";

import { useEffect, useState } from "react";

type Status = { status?: string; id?: string; url?: string };
type StatusFeed = Record<string, Status>;

const feedUrl = "https://raw.githubusercontent.com/Toolbloxindex/solved-problems/main/palomar-status.json";
const idPattern = /^PALOMAR-\d{4}-\d{2}-\d{2}-\d{6}$/;
let feed: Promise<StatusFeed> | undefined;

const statusLabels: Record<string, string> = {
  "revision queued": "Palomar revision queued",
  "registration pending": "Palomar registration pending",
  "submission withdrawn": "Palomar submission withdrawn",
};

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
  const [registration, setRegistration] = useState<{ address: string; record?: Status }>();
  useEffect(() => {
    let current = true;
    void statuses().then(records => {
      if (current) setRegistration({ address, record: records[address] });
    }).catch(() => undefined);
    return () => { current = false; };
  }, [address]);
  const record = registration?.address === address ? registration.record : undefined;
  const href = registryLink(record);
  if (href) return <a href={href}>Registered in Palomar</a>;
  const status = record?.status?.toLowerCase();
  const label = status && Object.hasOwn(statusLabels, status) ? statusLabels[status] : undefined;
  return label ? <span className="research-palomar-status">{label}</span> : null;
}
