// Standalone, loopback-only preview of the compiled site. No dependencies.
import { createServer } from "node:http";
import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { resolve, extname } from "node:path";
const root = fileURLToPath(new URL("./dist/", import.meta.url));
const port = Number(process.env.PORT || 4173);
const mime = {
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".svg": "image/svg+xml",
  ".glb": "model/gltf-binary",
  ".woff2": "font/woff2",
  ".txt": "text/plain; charset=utf-8",
  ".pdf": "application/pdf",
  ".jpg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
};
const server = createServer(async (req, res) => {
  try {
    const path = decodeURIComponent(
      new URL(req.url, "http://localhost/").pathname,
    );
    const name = resolve(
      root,
      "." + (path.endsWith("/") ? path + "index.html" : path),
    );
    if (
      !name.startsWith(root) ||
      !mime[extname(name)] ||
      !["GET", "HEAD"].includes(req.method)
    )
      throw Error();
    const s = await stat(name);
    if (!s.isFile()) throw Error();
    res.setHeader("Content-Type", mime[extname(name)]);
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader("Cache-Control", "no-cache");
    const etag = '"' + s.size + "-" + Math.round(s.mtimeMs) + '"';
    res.setHeader("ETag", etag);
    if (req.headers["if-none-match"] === etag) {
      res.writeHead(304);
      res.end();
      return;
    }
    res.setHeader("Content-Length", s.size);
    if (req.method === "HEAD") {
      res.end();
      return;
    }
    createReadStream(name)
      .on("error", () => res.destroy())
      .pipe(res);
  } catch {
    res.writeHead(404);
    res.end("404");
  }
});
server.listen(port, "127.0.0.1", () =>
  console.log("JP OS • http://127.0.0.1:" + port),
);
