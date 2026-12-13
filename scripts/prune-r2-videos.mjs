import { rm, stat } from "node:fs/promises";
import path from "node:path";

// Keep full video files during Vercel builds so pre-cutover Vercel deployments stay intact.
if (process.env.VERCEL === "1") {
  console.log("Skipping R2 video pruning on Vercel build.");
  process.exit(0);
}

// Only the three >25 MiB uncompressed MP4 files served from Cloudflare R2 (tomdco-media)
// are pruned from out/ so Workers Static Assets stays strictly under 25 MiB per file.
// public/videos/ remains untouched and uncompressed in the repository.
const R2_OFFLOADED_VIDEOS = [
  "videos/echoes-of-the-forgotten/chapter-1-alpha.mp4",
  "videos/Veblen/showoff.mp4",
  "videos/Veblen/veblenAd.mp4",
];

for (const rel of R2_OFFLOADED_VIDEOS) {
  const target = path.join("out", rel);
  try {
    const info = await stat(target);
    await rm(target);
    console.log(`Pruned R2-served video from out/: ${rel} (${info.size} bytes)`);
  } catch {
    // Already absent
  }
}
