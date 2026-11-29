# Lumina website

A single-page, English-language agency website. Node.js 22.9 or newer serves the HTML, fonts and brand images and handles the sample-request form. There are no third-party dependencies.

## Folder structure

```
index.html            The whole page and its copy
server.mjs            Web server: serves only the listed public files and the form endpoint
server/contact.mjs    Form validation and email sending (the recipient address lives here)
styles/               site.css (layout) and fonts.css (Bodoni font setup)
scripts/site.js       Mobile menu and form feedback
assets/fonts/         Bodoni FLF, one copy of each style (WOFF2 for the web, TTF as fallback)
assets/brand/         Web-sized logo, symbol, favicon and share image used by the page
brand-source/         Full-size original logos and slogans (black and white versions). Not served
docs/                 The content brief the site was built from. Not served
test/                 Automated tests (npm test)
PRODUCT.md, DESIGN.md Product and design notes (also used by the Impeccable design tool)
.impeccable/          Design-tool review files
_extras/              Design-tool installer and its index. Not part of the website
```

Only the files listed in `server.mjs` are ever sent to visitors. Everything else (brand-source, docs, tests, extras) stays private even if it is on the server.

## Run locally

```sh
npm start
```

Open http://127.0.0.1:3000. Set `PORT` or `HOST` to change the address. `npm test` runs the automated tests using a simulated mail service, so it sends no real email.

## Make the "Request My Free Sample" form send email

The form sends mail through [Resend](https://resend.com). If you see **"We couldn't send your request just now"** (the server answered 503), the site simply has no Resend API key yet. Nothing is broken in the code. To switch it on:

1. **Create a Resend account** and open **Domains → Add Domain**. Enter `luminalens.site`.
2. **Add the DNS records** Resend shows you (SPF and DKIM entries) wherever the domain's DNS is managed, then click **Verify**. This can take a few minutes up to a few hours.
3. **Create an API key** under **API Keys** with "Sending access" for that domain. Copy it once and keep it private. Never put it in `index.html`, never commit it, and never paste it into a chat.
4. **Give the key to the server** as an environment variable called `RESEND_API_KEY`:
   - On your computer: copy `.env.example` to `.env` and put the key after `RESEND_API_KEY=`, then restart `npm start`.
   - On your hosting service: add `RESEND_API_KEY` in its dashboard under Environment Variables, then redeploy or restart.
5. **Make sure `website@luminalens.site` can receive mail.** Resend only sends. The mailbox or forwarding for that address has to exist with whoever hosts your domain's email (a real mailbox, an alias, or a forwarding rule to your own inbox). If it does not exist, requests will be accepted but never arrive.
6. **Send a test** from the live website, then check the inbox (and spam folder the first time).

Notes:
- Emails are sent from `website@luminalens.site` (change with `MAIL_FROM`, which must be on the verified domain) to `website@luminalens.site`. The visitor's address is set as Reply-To, so you can answer with one click.
- The recipient is set in `server/contact.mjs` (`recipient`). To send requests elsewhere, change that one line.
- The server must run as a Node process on the public domain over HTTPS, because the form posts to `/api/contact`. A static-only host cannot run the form. For a container use `HOST=0.0.0.0`. Set `TRUST_PROXY=1` only behind a trusted proxy that sets `X-Real-IP` and blocks direct access to the Node port.
- The form checks every field, limits request size, limits how often one visitor can submit, and protects against double sends. If email fails, the visitor keeps what they typed and sees the direct email link.

## Notes

- The page scrollbar is hidden on purpose (the page still scrolls with the mouse wheel, trackpad, touch and keyboard). To show it again, delete the `scrollbar-width: none` and `::-webkit-scrollbar` lines near the top of `styles/site.css`.
- The Bodoni FLF font files came without a web license document. Check that the license allows use on a website before launch.
- The sample grid, founder portrait and social links can be added when ready. The Work section currently shows its launch state, as described in `docs/lumina-website-content.md`.
