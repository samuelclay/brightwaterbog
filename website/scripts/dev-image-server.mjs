#!/usr/bin/env node
// Local stand-in for Cloudflare image transformations. Serves resized WebP
// straight from the repo photos/ tree so dev matches prod URL shape:
//   GET /img/<key>?w=800&fit=cover&q=78
// Cropping (cover/contain) is done client-side with CSS object-fit, so this
// only resizes by width. Results are cached on disk under .img-cache/.

import http from "node:http";
import { createHash } from "node:crypto";
import { readFile, writeFile, mkdir, stat } from "node:fs/promises";
import { existsSync, createReadStream } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const SITE = path.resolve(HERE, "..");
const REPO = path.resolve(SITE, "..");
const PHOTOS = path.join(REPO, "photos");
const CACHE = path.join(SITE, ".img-cache");
const PORT = Number(process.env.DEV_IMG_PORT ?? 8788);

await mkdir(CACHE, { recursive: true });

function send(res, status, body, headers = {}) {
  res.writeHead(status, headers);
  res.end(body);
}

// Resolve a key inside PHOTOS, refusing traversal outside it.
function resolveKey(key) {
  const abs = path.resolve(PHOTOS, key);
  return abs.startsWith(PHOTOS + path.sep) && existsSync(abs) ? abs : null;
}

// Videos are served as-is (already transcoded at ingest), with byte ranges —
// Safari won't play a clip from a source that can't answer a Range request.
async function serveMedia(req, res, abs, archive = false) {
  if (!abs || !existsSync(abs)) return send(res, 404, "not found");
  const st = await stat(abs);
  const size = st.size;
  // Revalidate every time (dev iterates on clips in place): a cheap 304 when
  // nothing changed, the new bytes the moment a re-cut lands.
  const etag = `"${size}-${Math.round(st.mtimeMs)}"`;
  if (req.headers["if-none-match"] === etag) return send(res, 304, "", { ETag: etag });
  const base = {
    "Content-Type": abs.endsWith(".pdf") ? "application/pdf" : "video/mp4",
    "Accept-Ranges": "bytes",
    "Cache-Control": "no-cache",
    ETag: etag,
    "Last-Modified": st.mtime.toUTCString(),
    ...(archive ? { "Cross-Origin-Resource-Policy": "same-site" } : { "Access-Control-Allow-Origin": "*" }),
  };
  const m = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range ?? "");
  if (m) {
    const start = m[1] ? Number(m[1]) : 0;
    const end = m[2] ? Math.min(Number(m[2]), size - 1) : size - 1;
    if (start >= size || start > end) {
      return send(res, 416, "", { ...base, "Content-Range": `bytes */${size}` });
    }
    res.writeHead(206, {
      ...base,
      "Content-Range": `bytes ${start}-${end}/${size}`,
      "Content-Length": end - start + 1,
    });
    return createReadStream(abs, { start, end }).pipe(res);
  }
  res.writeHead(200, { ...base, "Content-Length": size });
  createReadStream(abs).pipe(res);
}

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, `http://localhost:${PORT}`);
    if (url.pathname.startsWith("/video/")) {
      return await serveMedia(req, res, resolveKey(decodeURIComponent(url.pathname.slice("/video/".length))));
    }
    if (url.pathname.startsWith("/archive/")) {
      // Only local browsers may open the personal copies. Never expose these
      // through a LAN preview, a forwarded host or the public image ladder.
      const key = url.pathname.slice("/archive/".length);
      if (!["::1", "127.0.0.1", "::ffff:127.0.0.1"].includes(req.socket.remoteAddress)
          || !/^(localhost|127\.0\.0\.1|\[::1\])(:[0-9]+)?$/.test(req.headers.host ?? "")
          || !/^(films\/[a-zA-Z0-9_-]+\.mp4|(articles|maps|records)\/[a-zA-Z0-9_-]+\.pdf)$/.test(key)) {
        return send(res, 404, "not found");
      }
      return await serveMedia(req, res, path.resolve(REPO, "../brightwaterbog-archive", key), true);
    }
    if (!url.pathname.startsWith("/img/")) return send(res, 404, "not found");

    const key = decodeURIComponent(url.pathname.slice("/img/".length));
    const w = Math.min(4000, Math.max(16, Number(url.searchParams.get("w")) || 800));
    const q = Math.min(100, Math.max(1, Number(url.searchParams.get("q")) || 78));

    // Resolve + contain within PHOTOS (no traversal).
    const abs = path.resolve(PHOTOS, key);
    if (!abs.startsWith(PHOTOS + path.sep) || !existsSync(abs)) {
      return send(res, 404, `no such image: ${key}`);
    }

    // The render cache is keyed by the source's size + mtime too, so a photo
    // or poster replaced at the same path gets re-rendered, not served stale.
    const st = await stat(abs);
    const hash = createHash("sha1")
      .update(`${key}|${w}|${q}|${st.size}|${Math.round(st.mtimeMs)}`)
      .digest("hex");
    const etag = `"${hash}"`;
    if (req.headers["if-none-match"] === etag) return send(res, 304, "", { ETag: etag });
    const cached = path.join(CACHE, `${hash}.webp`);
    let buf;
    if (existsSync(cached)) {
      buf = await readFile(cached);
    } else {
      buf = await sharp(abs)
        .rotate() // honor EXIF orientation
        .resize({ width: w, withoutEnlargement: true })
        .webp({ quality: q })
        .toBuffer();
      await writeFile(cached, buf);
    }
    send(res, 200, buf, {
      "Content-Type": "image/webp",
      "Cache-Control": "no-cache",
      ETag: etag,
      "Access-Control-Allow-Origin": "*",
    });
  } catch (err) {
    send(res, 500, String(err?.message ?? err));
  }
});

server.listen(PORT, () => {
  console.log(`dev-image-server: http://localhost:${PORT}/img/<key>?w=800`);
});
