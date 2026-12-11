import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site-metadata";

export const dynamic = "force-static";

const allowedSearchBots = [
  "Googlebot",
  "Bingbot",
  "DuckDuckBot",
  "Applebot",
  "Slurp",
  "ia_archiver",
];

const blockedScraperBots = [
  "Bytespider",
  "PetalBot",
  "SemrushBot",
  "AhrefsBot",
  "MJ12bot",
  "DotBot",
  "BLEXBot",
  "DataForSeoBot",
  "CCBot",
  "GPTBot",
  "ChatGPT-User",
  "OAI-SearchBot",
  "ClaudeBot",
  "Claude-Web",
  "anthropic-ai",
  "Amazonbot",
  "meta-externalagent",
  "FacebookBot",
  "PerplexityBot",
  "Applebot-Extended",
  "Google-Extended",
  "Omgilibot",
  "Diffbot",
  "Scrapy",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: allowedSearchBots,
        allow: "/",
      },
      {
        userAgent: blockedScraperBots,
        disallow: "/",
      },
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/videos/"],
      },
    ],
    sitemap: siteUrl("/sitemap.xml"),
  };
}
