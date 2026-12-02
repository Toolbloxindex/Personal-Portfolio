import type { Metadata } from "next";
import { profile } from "./data";

export const siteOrigin = "https://www.tomdco.com";
export const siteName = profile.name;
export const siteAuthor = { "@type": "Person", name: siteName, url: new URL("/about", siteOrigin).href };
export const socialImage = {
  url: new URL("/images/Home/ascii-portrait.png", siteOrigin).href,
  width: 1422,
  height: 1088,
  alt: `ASCII portrait of ${siteName}`,
};

export const siteUrl = (path: string) => new URL(path, siteOrigin).href;

export function pageMetadata(path: string, title: string, description: string, publishedTime?: string): Metadata {
  const url = siteUrl(path);
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      ...(publishedTime ? { type: "article", publishedTime } : { type: "website" }),
      url, title, description, siteName, images: [socialImage],
    },
    twitter: { card: "summary_large_image", title, description, images: [socialImage] },
  };
}
