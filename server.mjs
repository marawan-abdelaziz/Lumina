import { createServer, STATUS_CODES } from "node:http";
import { readFile } from "node:fs/promises";
import { extname } from "node:path";
import { pathToFileURL } from "node:url";
import { ContactError, createContactHandler, recipient } from "./server/contact.mjs";

const directory = new URL("./", import.meta.url);
const page = await readFile(new URL("index.html", directory), "utf8");
const brandDir = "/assets/brand/";
const types = { ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".png": "image/png", ".jpg": "image/jpeg", ".ttf": "font/ttf", ".woff2": "font/woff2" };
const publicPaths = new Set(["/styles/fonts.css", "/styles/site.css", "/scripts/site.js"]);
for (const name of ["favicon.png", "lumina-logo-white.png", "lumina-symbol-white.png", "Slogan_2.jpg"]) publicPaths.add(brandDir + name);
for (const style of ["Roman", "Italic", "Bold", "BoldItalic"]) {
  for (const extension of ["ttf", "woff2"]) publicPaths.add("/assets/fonts/BodoniFLF-" + style + "." + extension);
}

function send(response, method, status, type, content, cache = "no-store") {
  response.writeHead(status, { "Content-Type": type, "Cache-Control": cache, "Content-Length": Buffer.byteLength(content) });
  response.end(method === "HEAD" ? undefined : content);
}

function resultPage(status) {
  const success = page.match(/<template id="sent">([\s\S]*?)<\/template>/)[1];
  const message = status === 200 ? success
    : status >= 500 ? "We couldn't send your request just now. Please email us directly."
    : status + " " + STATUS_CODES[status];
  return `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Lumina | Contact</title><link rel="stylesheet" href="/styles/fonts.css"><link rel="stylesheet" href="/styles/site.css"><main class="section wrap result"><h1>Lumina</h1><p>${message}</p><p><a href="mailto:${recipient}">${recipient}</a></p><a class="text-link" href="/#contact">Contact</a></main></html>`;
}

export function createApp(options) {
  const contact = createContactHandler(options);
  return createServer(async (req, res) => {
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
    res.setHeader("Content-Security-Policy", "default-src 'self'; base-uri 'none'; form-action 'self'; frame-ancestors 'none'; object-src 'none'; script-src 'self'; style-src 'self'");
    let route;
    try { route = new URL(req.url, "http://localhost").pathname; }
    catch { return send(res, req.method, 400, "text/plain", "400 Bad Request"); }
    if (route === "/api/contact" && req.method === "POST") {
      let status = 200;
      try { await contact(req); }
      catch (error) { status = error instanceof ContactError ? error.status : 500; }
      if (status === 429) res.setHeader("Retry-After", "600");
      if (req.headers.accept?.includes("application/json")) {
        return send(res, req.method, status, "application/json", JSON.stringify({ accepted: status === 200 }));
      }
      return send(res, req.method, status, types[".html"], resultPage(status));
    }
    if (!["GET","HEAD"].includes(req.method) || route === "/api/contact") {
      res.setHeader("Allow", route === "/api/contact" ? "POST" : "GET, HEAD");
      return send(res, req.method, 405, "text/plain", "405 Method Not Allowed");
    }
    if (route === "/" || route === "/index.html") return send(res, req.method, 200, types[".html"], page, "no-cache");
    if (publicPaths.has(route)) {
      try {
        const content = await readFile(new URL("." + route, directory));
        return send(res, req.method, 200, types[extname(route)], content, "public, max-age=3600");
      } catch { return send(res, req.method, 500, "text/plain", "500 Internal Server Error"); }
    }
    return send(res, req.method, 404, types[".html"], resultPage(404));
  });
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const port = Number(process.env.PORT || 3000);
  const host = process.env.HOST || "127.0.0.1";
  createApp().listen(port, host, () => console.log("Lumina listening on http://" + host + ":" + port));
}
