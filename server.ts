import { existsSync, statSync } from "fs";
import path from "path";

const PORT = Number(process.env.PORT || 3000);
const DIST_DIR = path.resolve(import.meta.dir, "dist");

const MIME_TYPES: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".mjs": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".woff": "font/woff",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
};

const SECURITY_HEADERS: Record<string, string> = {
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "SAMEORIGIN",
  "Referrer-Policy": "strict-origin-when-cross-origin",
};

Bun.serve({
  port: PORT,
  fetch(req) {
    const url = new URL(req.url);
    const pathname = decodeURIComponent(url.pathname);

    if (pathname === "/api/health") {
      return Response.json(
        { status: "ok", service: "kirsehir-emlak", timestamp: new Date().toISOString() },
        { headers: SECURITY_HEADERS }
      );
    }

    const safeRel = path.normalize(pathname).replace(/^(\.\.[/\\])+/, "");
    const targetPath = path.join(DIST_DIR, safeRel === "/" ? "index.html" : safeRel);

    if (targetPath.startsWith(DIST_DIR) && existsSync(targetPath) && statSync(targetPath).isFile()) {
      const ext = path.extname(targetPath).toLowerCase();
      const isHashedAsset = pathname.startsWith("/assets/");
      return new Response(Bun.file(targetPath), {
        headers: {
          ...SECURITY_HEADERS,
          "Content-Type": MIME_TYPES[ext] || "application/octet-stream",
          "Cache-Control": isHashedAsset
            ? "public, max-age=31536000, immutable"
            : ext === ".html"
            ? "no-cache"
            : "public, max-age=86400",
        },
      });
    }

    // SPA Clean URL fallback
    const indexPath = path.join(DIST_DIR, "index.html");
    return new Response(Bun.file(indexPath), {
      headers: {
        ...SECURITY_HEADERS,
        "Content-Type": "text/html; charset=utf-8",
        "Cache-Control": "no-cache",
      },
    });
  },
});

console.log(`Kırşehir Emlak production server running on http://0.0.0.0:${PORT}`);
