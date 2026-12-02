# Tomás Correia

My personal portfolio website, showcasing my projects, startups, creative work, and experiments in software, design, photography, and engineering.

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

All rights reserved. The code, design, images, videos, and content in this repository may not be copied, modified, redistributed, or used in personal or commercial projects without explicit permission from the author.

© 2026 Tomás Correia

### Publishing a proof on the portfolio

The release publisher adds each verified result to the public portfolio manifest.
The factory updates `content/proof-data.json` when the public proof data changes.
Each deployment prerenders the site, sitemap, robots and `llms.txt` from that
archive revision and reads proof documents from the release tags. Include `proof_documents` when the proof spans several files.
List the main Markdown proof first, then its companions. For a formal release
with a proof in Lean, list the tagged `README.md` and the Lean modules in replay order.
An optional overview in `content/proofs` can give a short argument or example.

Set `GOOGLE_SITE_VERIFICATION` in the Vercel production build environment when
the owner supplies a Search Console HTML-tag token, then redeploy.
