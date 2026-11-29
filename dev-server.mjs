// Local development server (npm start). On Vercel the files in public/ are served directly
// and api/contact.mjs handles the form, so this file is not used there.
import { createServer, STATUS_CODES } from "node:http";
import { readFile } from "node:fs/promises";
import { extname } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { isIP } from "node:net";
import { ContactError, bodyLimit, createContactHandler } from "./lib/contact.mjs";
import { contactReply, resultPage } from "./lib/respond.mjs";
import { securityHeaders } from "./lib/headers.mjs";

const publicDir = new URL("./public/", import.meta.url);
const types = { ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".png": "image/png", ".jpg": "image/jpeg", ".ttf": "font/ttf", ".woff2": "font/woff2" };

function send(response, method, status, type, content, cache = "no-store", extra = {}) {
  response.writeHead(status, { "Content-Type": type, "Cache-Control": cache, "Content-Length": Buffer.byteLength(content), ...extra });
  response.end(method === "HEAD" ? undefined : content);
}

async function readBody(request) {
  const chunks = [];
  let length = 0;
  for await (const chunk of request) {
    length += chunk.length;
    if (length > bodyLimit) throw new ContactError(413);
    chunks.push(chunk);
  }
  return Buffer.concat(chunks).toString("utf8");
}

// Only files inside public/ can be served; dotfiles and parent folders never can.
function publicFile(route) {
  let path;
  try { path = decodeURIComponent(route); } catch { return null; }
  if (path === "/") path = "/index.html";
  const parts = path.split("/").slice(1);
  if (!parts.length || parts.some(part => !part || part.startsWith(".") || part.includes("\\") || part.includes("\0"))) return null;
  const url = new URL(parts.map(encodeURIComponent).join("/"), publicDir);
  return fileURLToPath(url).startsWith(fileURLToPath(publicDir)) ? url : null;
}

export function createApp(options = {}) {
  const env = options.env ?? process.env;
  const contact = createContactHandler(options);
  return createServer(async (req, res) => {
    for (const [name, value] of Object.entries(securityHeaders)) res.setHeader(name, value);
    let route;
    try { route = new URL(req.url, "http://localhost").pathname; }
    catch { return send(res, req.method, 400, "text/plain", "400 Bad Request"); }

    if (route === "/api/contact" && req.method === "POST") {
      let status = 200;
      try {
        if (Number(req.headers["content-length"]) > bodyLimit) throw new ContactError(413);
        const forwarded = req.headers["x-real-ip"];
        const address = env.TRUST_PROXY === "1" && typeof forwarded === "string" && isIP(forwarded) ? forwarded : req.socket.remoteAddress;
        await contact({ headers: req.headers, body: await readBody(req), address });
      } catch (error) { status = error instanceof ContactError ? error.status : 500; }
      const reply = contactReply(status, req.headers.accept);
      return send(res, req.method, reply.status, reply.type, reply.body, "no-store", reply.headers);
    }
    if (!["GET", "HEAD"].includes(req.method) || route === "/api/contact") {
      res.setHeader("Allow", route === "/api/contact" ? "POST" : "GET, HEAD");
      return send(res, req.method, 405, "text/plain", "405 Method Not Allowed");
    }
    const file = publicFile(route);
    if (file) {
      try {
        const content = await readFile(file);
        const type = types[extname(file.pathname)] || "application/octet-stream";
        return send(res, req.method, 200, type, content, type.startsWith("text/html") ? "no-cache" : "public, max-age=3600");
      } catch { /* fall through to 404 */ }
    }
    return send(res, req.method, 404, types[".html"], resultPage(404));
  });
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const port = Number(process.env.PORT || 3000);
  const host = process.env.HOST || "127.0.0.1";
  createApp().listen(port, host, () => console.log("Lumina listening on http://" + host + ":" + port));
}
