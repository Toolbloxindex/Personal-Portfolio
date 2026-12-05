# Tomás Correia

My personal portfolio website, showcasing my projects, startups, creative work, and experiments in software, design, photography, and engineering.

## Mathematical Research

[Browse Mathematical Research](https://www.tomdco.com/research).

To publish a standalone paper, add the reviewed result, claim status, scope, source credit, references, DOI, certificate and replay links to `lib/research-papers.ts`. Set `short_description` to one complete plain-language sentence of at most 220 characters. Reuse an existing one-sentence summary verbatim when it fits. Keep the claim’s scope, and omit provenance, Markdown and trailing ellipses. Set `published_at` to the release timestamp in ISO 8601 UTC. Add the published PDF as `public/research/<slug>.pdf` and the readable proof or a faithful mathematical excerpt as `content/research/<slug>.md`. Use a unique lowercase slug and retain it across editions. The same template generates the page, canonical metadata, directory card, RSS item and sitemap URL.

Link the archive README to `https://www.tomdco.com/research/<slug>`. Build and check the GitHub branch preview before promoting it. Verify the production page and PDF before submitting the canonical URL to IndexNow.

Factory entries use the pinned `portfolio.json`, `formalizations.json` and proof edition Markdown. Every directory entry must have a valid `short_description` for the static build to succeed. The templates use that sentence for the description, `published_at` for publication order, and published Markdown headings to place the theorem, proof, references and credits. The site exports static files to `out/`. Vercel handles the legacy `/proofs` redirects.

## Tech Stack

- Next.js
- React
- TypeScript
- Tailwind CSS

## Development

```bash
npm install
npm run dev
```

## License

This repository is public for viewing and educational purposes only.

The licenses shown on Mathematical Research pages apply to those publications. Other rights are reserved. The remaining code, design, images, videos, and content in this repository may not be copied, modified, redistributed, or used in personal or commercial projects without explicit permission from the author.

© 2026 Tomás Correia
