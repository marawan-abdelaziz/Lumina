# Lumina website

A single-page, English-language agency website with a sample-request form. It runs on **Vercel** (live site) and locally with Node.js. There are no third-party dependencies.

## Folder structure

```
public/               Everything that goes online. Vercel serves only this folder
  index.html          The whole page and its copy
  styles/             site.css (layout) and fonts.css (Bodoni font setup)
  scripts/site.js     Mobile menu and form feedback
  assets/fonts/       Bodoni FLF, one copy of each style (WOFF2 for the web, TTF as fallback)
  assets/brand/       Web-sized logo, symbol, favicon and share image
api/contact.mjs       The form endpoint on Vercel (/api/contact). Intentionally tiny
lib/                  Shared form logic: validation, sending email, replies, security headers
dev-server.mjs        Local development server (npm start). Not used on Vercel
vercel.json           Tells Vercel to publish public/ and adds the security headers
test/                 Automated tests (npm test)
brand-source/         Full-size original logos and slogans. Private, never published
docs/                 The content brief the site was built from. Private, never published
PRODUCT.md, DESIGN.md Product and design notes (also used by the Impeccable design tool)
.impeccable/          Design-tool review files
_extras/              Design-tool installer. Not part of the website, not uploaded to GitHub
```

Anything outside `public/` and `api/` is never reachable by visitors.

## Run locally

```sh
npm start
```

Open the address it prints (default http://127.0.0.1:3000). Set `PORT` or `HOST` in `.env` to change it. Do not use the VS Code "Live Server" extension: it can't run the form. `npm test` runs the automated tests with a simulated mail service, so it sends no real email.

## Put it online with Vercel

**1. GitHub.** The repository root must contain `vercel.json`, `public/`, `api/` and `lib/` directly (not inside another folder). Never upload `.env`. Do not upload `_extras/` either (the included `.gitignore` already skips both when you use Git).

**2. Create the Vercel project** (Add New → Project → import the GitHub repository), then open **Settings → Build and Deployment** and set:

| Setting | Value |
|---|---|
| Framework Preset | **Other** (not "Node") |
| Build Command | leave empty / None |
| Output Directory | leave empty (`vercel.json` already sets it to `public`) |
| Install Command | leave default |
| Development Command | leave empty |
| Root Directory | `./` (leave empty) |
| Node.js Version | leave as is (any version Vercel offers works) |

Everything else on that page (build machine, deployment checks, rolling releases, retention) can stay on its default. Click **Save** in each card you change. The "Node" preset makes Vercel look for a server to run, which this project does not use, and that is what produces the error page.

**3. Email key.** Open **Settings → Environment Variables** and add:

| Name | Value | Environments |
|---|---|---|
| `RESEND_API_KEY` | your Resend API key | Production and Preview (mark it Sensitive) |

`MAIL_FROM` is optional (it defaults to `website@luminalens.site`). Do not add `HOST` or `PORT`. Environment variables only apply to **new** deployments, so after adding the key open **Deployments**, choose the three dots on the latest one and click **Redeploy**.

**4. Domain.** Open **Settings → Domains**, add `luminalens.site`, and add the DNS records Vercel shows at wherever the domain's DNS is managed. Keep the email records Resend gave you as they are.

**5. Test.** Open the live site, send a sample request, and check the `website@luminalens.site` inbox (and spam folder the first time).

## Make the form send email (Resend)

The form sends mail through [Resend](https://resend.com). If visitors see "We couldn't send your request just now", the site has no working Resend key or the sending domain is not verified yet.

1. In Resend, open **Domains → Add Domain** and enter `luminalens.site`.
2. Add the DNS records Resend shows, then click **Verify**.
3. Create an **API key** with sending access. Keep it private: never put it in code, never commit it, never share a screenshot of it.
4. Give the key to the site: locally in a `.env` file (copy `.env.example`, add the key after `RESEND_API_KEY=`, restart `npm start`), and on Vercel as the environment variable above.
5. Make sure `website@luminalens.site` can receive mail. Resend only sends. The mailbox, alias or forwarding rule has to exist with whoever hosts your domain's email.

Notes:
- Emails are sent from `website@luminalens.site` (change with `MAIL_FROM`, which must be on the verified domain) to `website@luminalens.site`. The visitor's address is set as Reply-To.
- The recipient is set in `lib/contact.mjs` (`recipient`). To send requests elsewhere, change that one line.
- The form checks every field, limits request size, and limits how often one visitor can submit. On Vercel the submission limit is best-effort, because each server instance keeps its own count.

## Notes

- The page scrollbar is hidden on purpose (the page still scrolls with the wheel, trackpad, touch and keyboard). To show it again, delete the `scrollbar-width: none` and `::-webkit-scrollbar` lines near the top of `public/styles/site.css`.
- The Bodoni FLF font files came without a web license document. Check that the license allows use on a website before launch.
- The sample grid, founder portrait and social links can be added when ready. The Work section currently shows its launch state, as described in `docs/lumina-website-content.md`.
