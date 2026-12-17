const http = require("http");
const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "top", "dikshantgaikwad.in");
const PORT = Number(process.env.PORT) || 3000;

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".woff2": "font/woff2",
  ".bin": "application/octet-stream",
  ".webp": "image/webp",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".pdf": "application/pdf",
};

function resolveFile(urlPathname) {
  const safePath = path.normalize(decodeURIComponent(urlPathname)).replace(/^(\.\.[/\\])+/, "");
  let candidate = path.join(ROOT, safePath === "/" ? "index.html" : safePath);

  if (fs.existsSync(candidate) && fs.statSync(candidate).isDirectory()) {
    candidate = path.join(candidate, "index.html");
  } else if (!fs.existsSync(candidate) && !path.extname(candidate)) {
    const htmlCandidate = candidate + ".html";
    const dirIndex = path.join(candidate, "index.html");
    if (fs.existsSync(htmlCandidate)) {
      candidate = htmlCandidate;
    } else if (fs.existsSync(dirIndex)) {
      candidate = dirIndex;
    }
  }
  return candidate;
}

function renderPlaceholderSvg(pathname) {
  const label = path.basename(pathname, path.extname(pathname))
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase())
    .slice(0, 48);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800">
  <rect width="1200" height="800" fill="#141416"/>
  <rect x="24" y="24" width="1152" height="752" fill="none" stroke="#ece9e3" stroke-opacity="0.18" stroke-width="1"/>
  <text x="600" y="395" fill="#ece9e3" fill-opacity="0.72" font-family="monospace" font-size="24" text-anchor="middle">${label.replace(/[<>&"]/g, "")}</text>
  <text x="600" y="432" fill="#ece9e3" fill-opacity="0.38" font-family="monospace" font-size="14" text-anchor="middle">Local placeholder preview</text>
</svg>`;
  return svg;
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url || "/", `http://${req.headers.host || "localhost"}`);
  if (url.pathname === "/favicon.ico") {
    res.writeHead(200, { "Content-Type": "image/svg+xml; charset=utf-8", "Cache-Control": "public, max-age=86400" });
    res.end('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="6" fill="#0c0c0d"/><circle cx="16" cy="16" r="5" fill="#ece9e3"/></svg>');
    return;
  }
  const filePath = resolveFile(url.pathname);

  if (!filePath.startsWith(ROOT)) {
    res.writeHead(403, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("403 Forbidden");
    return;
  }

  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    if (
      (url.pathname.startsWith("/work/") || url.pathname.startsWith("/photos/")) &&
      /\.(jpg|jpeg|png|webp)$/i.test(url.pathname)
    ) {
      res.writeHead(200, { "Content-Type": "image/svg+xml; charset=utf-8", "Cache-Control": "no-cache" });
      res.end(renderPlaceholderSvg(url.pathname));
      return;
    }
    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("404 Not Found");
    return;
  }

  const ext = path.extname(filePath).toLowerCase();
  const contentType = MIME_TYPES[ext] || "application/octet-stream";

  res.writeHead(200, {
    "Content-Type": contentType,
    "Cache-Control": "no-cache",
  });
  fs.createReadStream(filePath).pipe(res);
});

server.listen(PORT, "127.0.0.1", () => {
  console.log(`Portfolio server running at http://localhost:${PORT}`);
});
