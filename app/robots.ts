import type { MetadataRoute } from "next";
import { siteOrigin, siteUrl } from "@/lib/site-metadata";

export const dynamic = "force-static";

const allowedSearchBots = [
  "Googlebot",
  "Bingbot",
  "DuckDuckBot",
  "Applebot",
  "Slurp",
  "ia_archiver",
];

const allowedAiBots = [
  "GPTBot",
  "ChatGPT-User",
  "OAI-SearchBot",
  "ClaudeBot",
  "Claude-Web",
  "Claude-SearchBot",
  "anthropic-ai",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot-Extended",
  "MistralAI-User",
  "YouBot",
  "Cohere-ai",
  "meta-externalagent",
  "FacebookBot",
  "Amazonbot",
  "CCBot",
  "Diffbot",
  "Omgilibot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: allowedSearchBots,
        allow: "/",
        disallow: ["/videos/"],
      },
      {
        userAgent: allowedAiBots,
        allow: "/",
        disallow: ["/videos/"],
      },
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/videos/"],
      },
    ],
    sitemap: siteUrl("/sitemap.xml"),
    host: siteOrigin,
  };
}
