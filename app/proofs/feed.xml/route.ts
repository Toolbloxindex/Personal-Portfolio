import { catalogueName, categoryLabel } from "@/lib/proof-catalogue";
import { getReleases, proofPath } from "@/lib/proofs";

export const dynamic = "force-static";
export const revalidate = 86400;

const escapeXml = (s: string) => s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");

export async function GET() {
  const items = (await getReleases()).map(r => {
    const url = escapeXml("https://tomdco.com" + proofPath(r));
    const category = categoryLabel("result_type", r.result_type);
    return `<item><title>${escapeXml(r.title)}</title><link>${url}</link><guid>${url}</guid>${category ? `<category>${escapeXml(category)}</category>` : ""}<description>${escapeXml(r.what_this_settles || r.summary)}</description></item>`;
  });
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>${escapeXml(catalogueName)}</title><link>https://tomdco.com/proofs</link><description>Published mathematical results</description>${items.join("")}</channel></rss>`,
    { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
