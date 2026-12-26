import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/app/research/JsonLd";
import { Gallery } from "@/components/Gallery";
import { RichText } from "@/components/RichText";
import { projects } from "@/lib/data";
import { siteAuthor, siteName, siteOrigin, siteUrl, socialImage as defaultSocialImage } from "@/lib/site-metadata";

const projectSlugAliases: Record<string, string> = {
  "solved-problems": "openstriker",
};

function resolveProjectIndex(slug: string): { index: number; isAlias: boolean } {
  const canonicalSlug = projectSlugAliases[slug] ?? slug;
  const index = projects.findIndex((p) => p.slug === canonicalSlug);
  return { index, isAlias: slug in projectSlugAliases };
}

export function generateStaticParams() {
  return [
    ...projects.map((project) => ({ slug: project.slug })),
    ...Object.keys(projectSlugAliases).map((slug) => ({ slug })),
  ];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const { index, isAlias } = resolveProjectIndex(slug);
  if (index === -1) return {};
  const project = projects[index];
  const url = siteUrl(`/projects/${project.slug}`);
  const firstGalleryImage = project.gallery?.[0]?.images?.[0];
  const ogImage = project.socialImage
    ? {
        url: new URL(project.socialImage.src, siteOrigin).href,
        width: project.socialImage.width,
        height: project.socialImage.height,
        alt: project.socialImage.alt,
      }
    : firstGalleryImage
      ? {
          url: new URL(firstGalleryImage.src, siteOrigin).href,
          width: firstGalleryImage.width,
          height: firstGalleryImage.height,
          alt: firstGalleryImage.caption || project.title,
        }
      : defaultSocialImage;
  const fullTitle = `${project.title} · ${siteName}`;
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: url },
    ...(isAlias ? { robots: { index: false, follow: true } } : {}),
    openGraph: {
      type: "article",
      url,
      title: fullTitle,
      description: project.summary,
      siteName,
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: project.summary,
      images: [ogImage],
    },
  };
}

export default async function ProjectDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const { index } = resolveProjectIndex(slug);
  if (index === -1) notFound();
  const project = projects[index];
  const prev = projects[index - 1];
  const next = projects[index + 1];
  const pageUrl = siteUrl(`/projects/${project.slug}`);
  const softwareJsonLd = project.software
    ? {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "SoftwareSourceCode",
            "@id": `${pageUrl}#source`,
            name: project.title,
            description: project.summary,
            codeRepository: project.software.repoUrl,
            ...(project.software.programmingLanguage
              ? { programmingLanguage: project.software.programmingLanguage }
              : {}),
            ...(project.software.licenseUrl ? { license: project.software.licenseUrl } : {}),
            ...(project.software.version ? { version: project.software.version } : {}),
            author: siteAuthor,
          },
          {
            "@type": "SoftwareApplication",
            "@id": `${pageUrl}#application`,
            name: project.title,
            url: pageUrl,
            description: project.summary,
            applicationCategory: project.software.applicationCategory || "DeveloperApplication",
            ...(project.software.operatingSystem
              ? { operatingSystem: project.software.operatingSystem }
              : {}),
            ...(project.software.version ? { softwareVersion: project.software.version } : {}),
            ...(project.software.licenseUrl ? { license: project.software.licenseUrl } : {}),
            ...(project.socialImage
              ? { image: new URL(project.socialImage.src, siteOrigin).href }
              : {}),
            downloadUrl: project.software.repoUrl,
            isAccessibleForFree: true,
            offers: {
              "@type": "Offer",
              price: "0",
              priceCurrency: "USD",
            },
            author: siteAuthor,
          },
        ],
      }
    : null;

  return (
    <main id="main" className="main container">
      {softwareJsonLd && <JsonLd value={softwareJsonLd} />}
      <Link href="/projects" className="crumb">
        ← All projects
      </Link>
      <article>
        <header className="page-head project-head">
          <div className="page-head-main">
            <p className="eyebrow">
              {project.year} ⬩ {project.role}
              {project.startup && <span className="tl-small"> ⬩ startup</span>}
              {project.small && <span className="tl-small"> ⬩ small project</span>}
            </p>
            <h1 className="page-title">{project.title}</h1>
            {project.icon && (
              <div className={`project-head-icon${project.icon.large ? " project-head-icon-large" : ""}`}>
                <Image
                  className={`project-icon${project.icon.large ? " project-icon-large" : ""}`}
                  src={project.icon.src}
                  alt={project.icon.alt}
                  width={project.icon.large ? 160 : 88}
                  height={project.icon.large ? 160 : 88}
                  sizes={project.icon.large ? "(max-width: 640px) 80px, 160px" : "(max-width: 640px) 44px, 88px"}
                />
              </div>
            )}
            <p className="sub">{project.summary}</p>
            {project.primaryLink && (
              <a className="project-action" href={project.primaryLink.href}>
                {project.primaryLink.label} <span aria-hidden="true">→</span>
              </a>
            )}
          </div>
        </header>
        <div className="article-grid">
          <div className="prose">
            {project.body.map((section) => (
              <section key={section.heading}>
                <h2>{section.heading}</h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>
                    <RichText text={paragraph} />
                  </p>
                ))}
              </section>
            ))}
          </div>
          <dl className="spec">
            {project.stack.length > 0 && (
              <div className="spec-row">
                <dt>Tools</dt>
                <dd className="spec-list">
                  {project.stack.map((item) => (
                    <span className="spec-item" key={item}>
                      {item}
                    </span>
                  ))}
                </dd>
              </div>
            )}
            {project.skills && (
              <div className="spec-row">
                <dt>Skills</dt>
                <dd className="spec-list">
                  {project.skills.map((item) => (
                    <span className="spec-item" key={item}>
                      {item}
                    </span>
                  ))}
                </dd>
              </div>
            )}
            {project.links.length > 0 && (
              <div className="spec-row">
                <dt>{project.linksLabel ?? "Links"}</dt>
                <dd>
                  <span className="spec-links">
                    {project.links.map((link) => (
                      <a
                        key={link.label}
                        href={link.href}
                        target={link.external ? "_blank" : undefined}
                        rel={link.external ? "noopener noreferrer" : undefined}
                      >
                        {link.label}
                        {link.external && (
                          <span className="ext" aria-hidden="true">
                            ↗
                          </span>
                        )}
                      </a>
                    ))}
                  </span>
                </dd>
              </div>
            )}
        </dl>
        </div>
        {(project.gallery || project.videos || project.youtube) && (
          <Gallery
            note={project.galleryNote}
            groups={project.gallery ?? []}
            videos={project.videos}
            videoBeforeImages={project.videoBeforeImages}
            videoLayout={project.videoLayout}
            youtube={project.youtube}
          />
        )}
        <nav className="page-nav" aria-label="Project navigation">
          {prev && (
            <Link href={`/projects/${prev.slug}`} className="nav-link prev">
              <span className="nav-label">← Previous</span>
              <span className="nav-title">{prev.title}</span>
            </Link>
          )}
          {next && (
            <Link href={`/projects/${next.slug}`} className="nav-link next">
              <span className="nav-label">Next →</span>
              <span className="nav-title">{next.title}</span>
            </Link>
          )}
        </nav>
      </article>
    </main>
  );
}
