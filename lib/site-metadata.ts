import type { Metadata } from "next";
import { profile } from "./data";

export const siteOrigin = "https://www.tomdco.com";
export const siteName = profile.name;
export const citationAuthor = "Correia, Tomás";
export const orcidId = "0009-0002-4052-0142";
export const orcidUrl = `https://orcid.org/${orcidId}`;
export const zenodoCommunityUrl = "https://zenodo.org/communities/tomas-correia-research";
export const githubProfileUrl = "https://github.com/Toolbloxindex";
export const githubResearchUrl = "https://github.com/Toolbloxindex/solved-problems";
export const palomarSearchUrl = "https://palomar-registry.org/?q=Correia";

export const siteAffiliation = {
  "@type": "CollegeOrUniversity",
  name: "Delft University of Technology",
  alternateName: "TU Delft",
  url: "https://www.tudelft.nl",
};

export const siteAuthor = {
  "@type": "Person",
  "@id": `${siteOrigin}/#person`,
  name: siteName,
  url: siteOrigin,
  affiliation: siteAffiliation,
  identifier: {
    "@type": "PropertyValue",
    propertyID: "ORCID",
    value: orcidId,
    url: orcidUrl,
  },
  sameAs: [
    orcidUrl,
    githubProfileUrl,
    githubResearchUrl,
    zenodoCommunityUrl,
    palomarSearchUrl,
    profile.linkedin,
    "https://x.com/tomdcore",
  ],
};

export const socialImage = {
  url: new URL("/images/Home/ascii-portrait.png", siteOrigin).href,
  width: 1422,
  height: 1088,
  alt: `ASCII portrait of ${siteName}`,
};

export const siteUrl = (path: string) => new URL(path, siteOrigin).href;

export const siteAlternateTypes = {
  "text/plain": [{ url: siteUrl("/llms.txt"), title: "LLMs.txt" }],
  "application/rss+xml": [{ url: siteUrl("/research/feed.xml"), title: "Agentic Research RSS" }],
};

export const siteStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      ...siteAuthor,
      jobTitle: "Computer Science Student and Independent STEM Researcher",
      description:
        "Tomás Correia is a founder, full-stack developer, and Computer Science student at Delft University of Technology (TU Delft) building an autonomous AI-assisted STEM research laboratory.",
      image: socialImage.url,
      mainEntityOfPage: siteUrl("/"),
    },
    {
      "@type": "WebSite",
      "@id": `${siteOrigin}/#website`,
      url: siteOrigin,
      name: siteName,
      description:
        "Personal website and Agentic Research catalog of Tomás Correia at Delft University of Technology (TU Delft), publishing Lean 4 proofs and computer-verified results across mathematics, physics, biology, and computer science.",
      inLanguage: "en",
      author: { "@id": `${siteOrigin}/#person` },
      publisher: { "@id": `${siteOrigin}/#person` },
    },
  ],
};

export function pageMetadata(path: string, title: string, description: string, publishedTime?: string): Metadata {
  const url = siteUrl(path);
  return {
    title,
    description,
    alternates: { canonical: url, types: siteAlternateTypes },
    openGraph: {
      ...(publishedTime ? { type: "article", publishedTime } : { type: "website" }),
      url,
      title,
      description,
      siteName,
      images: [socialImage],
    },
    twitter: { card: "summary_large_image", title, description, images: [socialImage] },
  };
}
