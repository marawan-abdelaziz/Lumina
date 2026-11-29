import test from "node:test";
import assert from "node:assert/strict";
import { once } from "node:events";
import { readFile, readdir } from "node:fs/promises";
import { createApp } from "../dev-server.mjs";
import { createContactApi } from "../lib/api.mjs";
import { securityHeaders } from "../lib/headers.mjs";
import { sentMessage } from "../lib/respond.mjs";

const fields = { name: "Browser test", email: "test@example.org", brand: "Local test", message: "Local delivery test." };
async function listen(t, options) {
  const server = createApp(options).listen(0, "127.0.0.1");
  await once(server, "listening");
  t.after(() => new Promise(resolve => server.close(resolve)));
  return "http://127.0.0.1:" + server.address().port;
}
function submit(base, data = fields, headers = {}) {
  return fetch(base + "/api/contact", { method: "POST", headers: { Accept: "application/json", ...headers }, body: new URLSearchParams(data) });
}

test("accepts only after the mail service confirms and keeps retries idempotent", async t => {
  const messages = [];
  const base = await listen(t, { env: { RESEND_API_KEY: "local-test" }, deliver: async (_url, options) => {
    messages.push(options);
    return Response.json({ id: "local-receipt" });
  } });
  const data = new URLSearchParams(fields);
  data.append("needs", "Product videos");
  data.append("needs", "Short-form videos");
  for (let attempt = 0; attempt < 2; attempt++) {
    const result = await submit(base, data);
    assert.equal(result.status, 200);
    assert.deepEqual(await result.json(), { accepted: true });
  }
  const sent = JSON.parse(messages[0].body);
  assert.deepEqual(sent.to, ["website@luminalens.site"]);
  assert.equal(sent.reply_to, fields.email);
  assert.match(sent.text, /Product videos, Short-form videos/);
  assert.equal(messages[0].headers["Idempotency-Key"], messages[1].headers["Idempotency-Key"]);
});

test("validates required details and delivery status before showing success", async t => {
  let sent = 0;
  const base = await listen(t, { env: { RESEND_API_KEY: "local-test" }, deliver: async () => {
    sent++;
    return new Response("", { status: 500 });
  } });
  for (const change of [{ email: "incomplete" }, { message: " " }, { website: "invalid" }, { needs: "Unknown" }]) {
    assert.equal((await submit(base, { ...fields, ...change })).status, 422);
  }
  assert.equal((await submit(base, fields, { Origin: "https://example.org" })).status, 403);
  assert.equal(sent, 0);
  const result = await submit(base);
  assert.equal(result.status, 502);
  assert.deepEqual(await result.json(), { accepted: false });
  assert.equal(sent, 1);
});

test("missing credentials return a recoverable failure for native and enhanced forms", async t => {
  const base = await listen(t, { env: {} });
  const api = await submit(base);
  assert.equal(api.status, 503);
  assert.deepEqual(await api.json(), { accepted: false });
  const native = await submit(base, fields, { Accept: "text/html" });
  const html = await native.text();
  assert.equal(native.status, 503);
  assert.match(html, /mailto:website@luminalens.site/);
  assert.doesNotMatch(html, /We have received/);
  assert.match(html, /couldn't send your request/);
  assert.doesNotMatch(html, /503 Service Unavailable/);
  assert.equal((await fetch(base + "/.env")).status, 404);
  assert.equal((await fetch(base + "/docs/lumina-website-content.md")).status, 404);
});

test("the only contact address on the site is website@luminalens.site", async () => {
  const html = await readFile(new URL("../public/index.html", import.meta.url), "utf8");
  const found = new Set(html.match(/[\w.+-]+@[\w-]+\.[\w.-]+/g));
  assert.deepEqual([...found], ["website@luminalens.site"]);
});

test("the page scrollbar is hidden while scrolling still works", async () => {
  const css = await readFile(new URL("../public/styles/site.css", import.meta.url), "utf8");
  assert.match(css, /scrollbar-width:\s*none/);
  assert.match(css, /html::-webkit-scrollbar[^{]*\{[^}]*display:\s*none/);
  assert.doesNotMatch(css, /overflow(-y)?:\s*hidden[^}]*\}\s*body/);
});

test("every file the page links to is served", async t => {
  const html = await readFile(new URL("../public/index.html", import.meta.url), "utf8");
  const base = await listen(t, { env: {} });
  const paths = new Set([...html.matchAll(/(?:src|href)="((?:assets|styles|scripts)\/[^"#?]+)"/g)].map(m => "/" + m[1]));
  assert.ok(paths.size >= 6);
  for (const path of paths) assert.equal((await fetch(base + path)).status, 200, path);
  for (const style of ["Roman", "Italic", "Bold", "BoldItalic"]) {
    assert.equal((await fetch(base + "/assets/fonts/BodoniFLF-" + style + ".woff2")).status, 200);
  }
});

// ---- Vercel (live site) ----

const vercelRequest = (data = fields, headers = {}) => new Request("https://luminalens.site/api/contact", {
  method: "POST",
  headers: { Accept: "application/json", Origin: "https://luminalens.site", Host: "luminalens.site", "X-Forwarded-For": "203.0.113.7", ...headers },
  body: new URLSearchParams(data)
});

test("the Vercel function sends mail and replies like the local server", async () => {
  const messages = [];
  const api = createContactApi({ env: { RESEND_API_KEY: "vercel-test" }, deliver: async (_url, options) => {
    messages.push(JSON.parse(options.body));
    return Response.json({ id: "receipt" });
  } });
  const ok = await api.fetch(vercelRequest());
  assert.equal(ok.status, 200);
  assert.deepEqual(await ok.json(), { accepted: true });
  assert.deepEqual(messages[0].to, ["website@luminalens.site"]);
  assert.equal(messages[0].reply_to, fields.email);
  assert.equal((await api.fetch(vercelRequest({ ...fields, email: "bad" }))).status, 422);
  assert.equal((await api.fetch(vercelRequest(fields, { Origin: "https://example.org" }))).status, 403);
});

test("the Vercel function shows a friendly message when no API key is set", async () => {
  const api = createContactApi({ env: {} });
  const json = await api.fetch(vercelRequest());
  assert.equal(json.status, 503);
  assert.deepEqual(await json.json(), { accepted: false });
  const html = await api.fetch(vercelRequest(fields, { Accept: "text/html" }));
  assert.equal(html.status, 503);
  const page = await html.text();
  assert.match(page, /couldn't send your request/);
  assert.match(page, /mailto:website@luminalens.site/);
  const wrong = await api.fetch(new Request("https://luminalens.site/api/contact"));
  assert.equal(wrong.status, 405);
  assert.equal(wrong.headers.get("Allow"), "POST");
});

test("the Vercel function limits repeated submissions from one visitor", async () => {
  const api = createContactApi({ env: { RESEND_API_KEY: "vercel-test" }, deliver: async () => Response.json({ id: "x" }) });
  const statuses = [];
  for (let i = 0; i < 10; i++) statuses.push((await api.fetch(vercelRequest())).status);
  assert.deepEqual(statuses.slice(0, 8), Array(8).fill(200));
  assert.equal(statuses[8], 429);
});

test("vercel.json publishes only public/ and repeats the local security headers", async () => {
  const config = JSON.parse(await readFile(new URL("../vercel.json", import.meta.url), "utf8"));
  assert.equal(config.outputDirectory, "public");
  const sent = Object.fromEntries(config.headers.find(rule => rule.source === "/(.*)").headers.map(h => [h.key, h.value]));
  assert.deepEqual(sent, securityHeaders);
});

test("nothing private can end up in the public folder", async () => {
  const names = [];
  async function walk(dir) {
    for (const entry of await readdir(dir, { withFileTypes: true })) {
      if (entry.isDirectory()) await walk(new URL(entry.name + "/", dir));
      else names.push(entry.name);
    }
  }
  await walk(new URL("../public/", import.meta.url));
  assert.ok(names.includes("index.html"));
  assert.deepEqual(names.filter(n => n.startsWith(".") || /\.(mjs|md|zip|env)$/.test(n)), []);
  const apiFiles = await readdir(new URL("../api/", import.meta.url));
  assert.deepEqual(apiFiles, ["contact.mjs"]);
});

test("the success message on the page matches the message the server sends", async () => {
  const html = await readFile(new URL("../public/index.html", import.meta.url), "utf8");
  assert.equal(html.match(/<template id="sent">([^<]*)<\/template>/)[1].trim(), sentMessage);
});
