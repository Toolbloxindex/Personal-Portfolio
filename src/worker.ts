interface R2RangeSpec {
  offset?: number;
  length?: number;
  suffix?: number;
}

interface R2ObjectLite {
  key: string;
  size: number;
  etag: string;
  httpEtag: string;
  body?: ReadableStream;
  writeHttpMetadata(headers: Headers): void;
}

interface R2BucketLite {
  head(key: string): Promise<R2ObjectLite | null>;
  get(key: string, options?: { range?: R2RangeSpec }): Promise<R2ObjectLite | null>;
}

interface WorkerExecutionContext {
  waitUntil(promise: Promise<unknown>): void;
}

interface Env {
  ASSETS: { fetch(request: Request): Promise<Response> };
  MEDIA: R2BucketLite;
}

interface VideoMeta {
  size: number;
  httpEtag: string;
  contentType: string;
}

// Strict allowlist of the three >25 MiB uncompressed videos hosted in R2.
// Any other missing path bypasses R2 completely (zero R2 Class B operations on 404 scans).
const R2_VIDEO_KEYS = new Set<string>([
  "videos/echoes-of-the-forgotten/chapter-1-alpha.mp4",
  "videos/Veblen/showoff.mp4",
  "videos/Veblen/veblenAd.mp4",
]);

const MAX_EDGE_CACHED_CHUNK_BYTES = 8 * 1024 * 1024;

function parseSingleByteRange(header: string, totalSize: number): { start: number; end: number } | "invalid" {
  const m = /^bytes=(\d*)-(\d*)$/.exec(header.trim());
  if (!m) return "invalid";
  const [, startStr, endStr] = m;
  if (!startStr && !endStr) return "invalid";
  if (!startStr) {
    const suffix = Number(endStr);
    if (!Number.isFinite(suffix) || suffix <= 0) return "invalid";
    const start = Math.max(0, totalSize - suffix);
    return { start, end: totalSize - 1 };
  }
  const start = Number(startStr);
  const end = endStr ? Math.min(Number(endStr), totalSize - 1) : totalSize - 1;
  if (!Number.isFinite(start) || !Number.isFinite(end) || start < 0 || start >= totalSize || end < start) {
    return "invalid";
  }
  return { start, end };
}

async function getVideoMeta(
  url: URL,
  key: string,
  env: Env,
  cache: Cache,
  ctx: WorkerExecutionContext
): Promise<VideoMeta | null> {
  const metaKey = new Request(`${url.origin}/__r2meta/${key}`, { method: "GET" });
  const cached = await cache.match(metaKey);
  if (cached) {
    try {
      return (await cached.json()) as VideoMeta;
    } catch {
      // Fall through to R2 head
    }
  }
  const headObj = await env.MEDIA.head(key);
  if (!headObj) return null;
  const h = new Headers();
  headObj.writeHttpMetadata(h);
  const meta: VideoMeta = {
    size: headObj.size,
    httpEtag: headObj.httpEtag,
    contentType: h.get("Content-Type") || "video/mp4",
  };
  const metaResp = new Response(JSON.stringify(meta), {
    status: 200,
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "public, max-age=86400",
    },
  });
  ctx.waitUntil(cache.put(metaKey, metaResp).catch(() => {}));
  return meta;
}

export default {
  async fetch(request: Request, env: Env, ctx: WorkerExecutionContext): Promise<Response> {
    const url = new URL(request.url);
    let key: string;
    try {
      key = decodeURIComponent(url.pathname).replace(/^\/+/, "");
    } catch {
      return new Response("Bad Request", { status: 400 });
    }

    if (!R2_VIDEO_KEYS.has(key)) {
      return env.ASSETS.fetch(request);
    }

    if (request.method !== "GET" && request.method !== "HEAD") {
      return new Response("Method Not Allowed", {
        status: 405,
        headers: { Allow: "GET, HEAD" },
      });
    }

    const cache = (caches as unknown as { default: Cache }).default;
    const meta = await getVideoMeta(url, key, env, cache, ctx);
    if (!meta) {
      return new Response("Not Found", { status: 404 });
    }

    const ifNoneMatch = request.headers.get("If-None-Match");
    if (ifNoneMatch && ifNoneMatch === meta.httpEtag) {
      return new Response(null, {
        status: 304,
        headers: {
          ETag: meta.httpEtag,
          "Cache-Control": "public, max-age=31536000, immutable",
        },
      });
    }

    const baseHeaders = new Headers({
      "Content-Type": meta.contentType,
      "Cache-Control": "public, max-age=31536000, immutable",
      "Accept-Ranges": "bytes",
      ETag: meta.httpEtag,
    });

    if (request.method === "HEAD") {
      baseHeaders.set("Content-Length", String(meta.size));
      return new Response(null, { status: 200, headers: baseHeaders });
    }

    const rangeHeader = request.headers.get("Range");
    if (rangeHeader) {
      const parsed = parseSingleByteRange(rangeHeader, meta.size);
      if (parsed === "invalid") {
        return new Response("Range Not Satisfiable", {
          status: 416,
          headers: { "Content-Range": `bytes */${meta.size}` },
        });
      }
      const length = parsed.end - parsed.start + 1;
      const contentRange = `bytes ${parsed.start}-${parsed.end}/${meta.size}`;
      const rangeCacheKey = new Request(`${url.origin}${url.pathname}?__r=${parsed.start}-${parsed.end}`, {
        method: "GET",
      });

      if (length <= MAX_EDGE_CACHED_CHUNK_BYTES) {
        const cachedChunk = await cache.match(rangeCacheKey);
        if (cachedChunk) {
          baseHeaders.set("Content-Range", contentRange);
          baseHeaders.set("Content-Length", String(length));
          return new Response(cachedChunk.body, { status: 206, headers: baseHeaders });
        }
      }

      const part = await env.MEDIA.get(key, { range: { offset: parsed.start, length } });
      if (!part || !part.body) {
        return new Response("Not Found", { status: 404 });
      }
      baseHeaders.set("Content-Range", contentRange);
      baseHeaders.set("Content-Length", String(length));

      // Cloudflare Cache API only accepts 200 responses, so cache small chunks as 200 under
      // rangeCacheKey and unwrap to 206 on hit (zero R2 reads on replay/scrubs, safe RAM cap).
      if (length <= MAX_EDGE_CACHED_CHUNK_BYTES) {
        const [clientStream, cacheStream] = part.body.tee();
        const cacheHeaders = new Headers({
          "Content-Type": meta.contentType,
          "Cache-Control": "public, max-age=31536000, immutable",
          "Content-Length": String(length),
          ETag: meta.httpEtag,
        });
        ctx.waitUntil(
          cache.put(rangeCacheKey, new Response(cacheStream, { status: 200, headers: cacheHeaders })).catch(() => {})
        );
        return new Response(clientStream, { status: 206, headers: baseHeaders });
      }

      return new Response(part.body, { status: 206, headers: baseHeaders });
    }

    // Stream full >25 MiB GET directly from R2 without cloning into isolate memory.
    const full = await env.MEDIA.get(key);
    if (!full || !full.body) {
      return new Response("Not Found", { status: 404 });
    }
    baseHeaders.set("Content-Length", String(full.size));
    return new Response(full.body, { status: 200, headers: baseHeaders });
  },
};
