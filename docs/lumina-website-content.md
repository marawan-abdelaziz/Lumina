# Lumina — Website Content Brief

This file contains ALL the content and structure for the Lumina website. Build the website from it.

## Instructions for the builder (read first)

- Build a **single-page website** (one scrolling page with a sticky top navigation that jumps to each section). Make it fully **responsive**, with mobile as a priority, because most visitors will arrive from social media on their phones.
- Use the copy below **exactly as written**. Do not rewrite it, shorten it, or add more.
- **Do NOT invent anything.** No fake testimonials, client logos, statistics, awards, team members, office addresses, phone numbers, or pricing. Lumina is a brand-new business, and every claim on the site must be true.
- Anything written as `[PLACEHOLDER: ...]` is information that will be supplied later. Build the space for it, and keep it hidden or clearly marked until it is filled in. Never make up content to fill it.
- Sample videos and images are **concept samples** and must be labeled that way on the page.
- The contact form must send submissions to **website@luminalens.site**.
- The website is **English only**. Do not add a language switcher or an Arabic version.
- Follow the **Brand assets, Logo rules, Typography and Design direction** in section 1 exactly. The brand is monochrome (black, white, greys) and uses the Bodoni FLF font for headings.

---

## 1. Brand basics

| Item | Value |
|---|---|
| Brand name | Lumina |
| Domain | luminalens.site |
| Business email | website@luminalens.site |
| Tagline (use in hero and meta) | AI-Generated Videos and Visuals for Brands |
| Slogan | **Beyond the Lens** |
| Meaning of the name | "Lumina" comes from the Latin word for light |
| Markets served | UK and the Middle East |
| Website language | English only (no Arabic version of the site) |
| Service languages | Lumina can communicate with clients in English and Arabic |
| Brand font | **Bodoni FLF** (Roman, Italic, Bold, Bold Italic), files supplied |
| LinkedIn company page | [PLACEHOLDER: LinkedIn company page URL] |
| Instagram | [PLACEHOLDER: Instagram URL, if created] |
| WhatsApp | [PLACEHOLDER: WhatsApp number or link, if used] |

### Brand assets (files supplied with this brief)

| File | What it is | Where to use it |
|---|---|---|
| `lumina-logo-white.png` | Full logo (symbol + LUMINA wordmark), white, transparent background | Footer, any dark background |
| `lumina-logo-black.png` | Full logo, black, transparent background | Any light background |
| `lumina-symbol-white.png` | Symbol only, white, transparent background | Navigation bar, favicon, loading screen |
| `lumina-symbol-black.png` | Symbol only, black, transparent background | Light backgrounds |
| `beyond-the-lens-white.png` / `-black.png` | The slogan as an image | Social/Open Graph use only (see rules below) |
| `Logo.jpg`, `Logo_1.jpg`, `Logo_1-removebg-preview.png` | Original logo files (black on white) | Reference only. Prefer the transparent versions above |
| `Slogan_2.jpg` | "BEYOND THE LENS" in white on a dark gradient | Open Graph / link-preview image, and the reference for the hero background look |
| `Slogan_1.jpg` | Slogan, black on white | Reference only |
| `BodoniFLF-Roman.ttf`, `-Italic.ttf`, `-Bold.ttf`, `-BoldItalic.ttf` | Brand font | Headings and logo-related text (see Typography) |

**Logo rules**
- The logo is a pair of curved black crescents (a lens/eclipse shape) above the word LUMINA in spaced capitals.
- Never recolor, stretch, rotate, add effects to, or redraw the logo. Only use the white or black versions provided.
- On dark backgrounds use the **white** version. On light backgrounds use the **black** version.
- Keep clear space around the logo equal to at least half the height of the symbol.
- The symbol alone may be used as the favicon (white symbol on a dark rounded square, or black symbol on white).

### Typography

- **Headings, hero text, section titles, logo-adjacent text, the slogan:** Bodoni FLF. Load the supplied TTF files with `@font-face` (convert them to WOFF2 for the web) and use `font-display: swap`.
- Fallback stack for headings: `"Bodoni FLF", "Bodoni 72", Didot, Georgia, serif`.
- Bodoni has very thin strokes, which become hard to read at small sizes. So for **body text, form fields, buttons, FAQ answers and the navigation links**, use a clean, neutral sans-serif (for example Inter or system-ui) in regular weight.
- Slogan and section titles: uppercase with slightly wide letter-spacing, the way the logo and slogan files look.
- Use Roman for most headings, Italic sparingly for emphasis, Bold only for the slogan and short accents.

### Design direction

- Look: minimal, elegant, high-fashion, premium. It should feel like a luxury editorial brand, not a tech startup.
- **Colors: strictly black, white, and greys.** No accent colors. The logo and slogan files are monochrome, so the site should be too.
- Backgrounds: dark gradient from near-black (`#000`–`#0a0a0a`) at the top to dark grey (`#3a3a3a`-ish) at the bottom, like in `Slogan_2.jpg`. Alternate with solid black sections for rhythm. Use white text on dark. If a light section is used, make it off-white with black text, and use the black logo.
- Light is the brand idea (Lumina = light). Use soft, subtle white glows or gentle light gradients. Keep it understated.
- Plenty of empty space, large type, short lines. Avoid clutter, avoid long paragraphs, avoid stock-style icons with colors.
- The curved crescent shape of the symbol can be echoed subtly in the design (for example, as a faint large background shape or a section divider), but never as a replacement for the logo.
- Video and image samples should be the visual centerpiece of the page.

---

## 2. Navigation bar

Left: Lumina symbol + wordmark (white version, small).
Links (in order): **Services · Work · How It Works · About · FAQ · Contact**
Right: a button labeled **Get a Free Sample** that scrolls to the Contact section.

---

## 3. Hero section

**Headline** (large, uppercase, Bodoni, centered, as live text and not an image):
> BEYOND THE LENS

**Subheadline:**
> Lumina creates AI-generated videos and visuals for brands, from short-form clips for TikTok and Instagram to video ads for Meta campaigns. Premium-looking content, without the cost of a production crew.

**Primary button:** Get a Free Sample (scrolls to Contact)
**Secondary button:** See Our Work (scrolls to Work)

**Small line under the buttons:**
> Serving brands across the UK and the Middle East

Background: the dark gradient from `Slogan_2.jpg` (near-black at the top to dark grey at the bottom). If a looping sample video is available, it may play behind the text with a strong dark overlay so the headline stays readable. Without a video, use the gradient with a subtle light glow.

---

---

## 4. Services section

**Section title:** What We Create

**Intro line:**
> Everything you need to fill your feed and your ads with content that stops the scroll.

Four cards:

**Card 1: Short-Form Videos**
> Short, punchy videos made for TikTok, Instagram Reels, and Facebook. Built to grab attention in the first two seconds.

**Card 2: Video Ads for Meta**
> Longer, ad-ready videos designed for Facebook and Instagram campaigns, with a clear message and a call to action.

**Card 3: Product Videos**
> Cinematic shots that show your product in real-life settings: worn, held, used, and admired.

**Card 4: AI Lifestyle Images**
> Polished lifestyle images for your feed, website, and ads, with no photoshoot needed.

**Line under the cards:**
> Not sure what you need? Tell us about your product and we'll suggest what fits best.

---

## 5. Work section (samples)

**Section title:** Our Work

**Intro line:**
> A look at what Lumina can create. These are concept samples made to show our style and quality.

Layout: a grid or carousel of **4–6 items** (videos and images). Videos should autoplay muted on hover or when in view, with a play control.

Each item has a small label: **Concept Sample**.

Items:
- [PLACEHOLDER: sample 1 — short-form product video]
- [PLACEHOLDER: sample 2 — short-form product video]
- [PLACEHOLDER: sample 3 — lifestyle image]
- [PLACEHOLDER: sample 4 — lifestyle image]
- [PLACEHOLDER: sample 5 and 6 — optional]

**Line under the grid:**
> Want to see your own product in a video like this? Request a free sample.

(Button: Get a Free Sample, scrolls to Contact)

If no samples are available at launch, hide the grid and show only the heading, the intro line, and the button.

---

## 6. How It Works section

**Section title:** How It Works

Four steps, shown as a horizontal row on desktop and a vertical list on mobile:

**1. Tell us about your product**
> Share your product, your brand, and who you want to reach. Photos or links are enough to get started.

**2. We create a concept**
> We make a sample video or image for your product, so you can see the result before committing.

**3. We refine it**
> Tell us what to adjust. We tweak the look, the style, and the message until it fits your brand.

**4. You get content ready to post**
> You receive your final videos and images in the right formats for your platforms.

---

## 7. Why Lumina section

**Section title:** Why Brands Choose Lumina

Four points, as icons with short text:

**Premium look, smaller budget**
> Cinematic content without the cost of a traditional shoot.

**Made for social media**
> Formats and pacing built for TikTok, Instagram, and Facebook.

**Fast to start**
> Share your product and see a concept without a long production process.

**Bilingual support**
> We work in English and Arabic, for brands in the UK and the Middle East.

---

## 8. About section

**Section title:** About Lumina

**Text:**
> Lumina comes from the Latin word for light, and that is exactly what we aim to do for your brand: make it stand out.
>
> We are an AI-powered creative studio that produces videos and visuals for small brands, e-commerce stores, and local businesses. We believe good-looking content should not require a large budget or a full production crew.
>
> Behind Lumina is **Marawan Galal**, founder. Marawan is a Business Administration student at The British University in Egypt and a member of the Presentation Committee at Enactus BUE. Before starting Lumina, he worked in phone-based customer service, supporting UK and Irish customers, which taught him how to listen carefully and communicate clearly. He brings the same approach to every client: understand the product, understand the audience, then create something people want to watch.

Include a professional photo of Marawan next to the text: [PLACEHOLDER: founder photo].

---

## 9. FAQ section

**Section title:** Frequently Asked Questions

Use an accordion (click to expand).

**Is the content really AI-generated?**
> Yes. Lumina creates videos and images using AI tools, guided by our own creative direction, so we can deliver premium-looking content faster and at a lower cost than a traditional shoot.

**What do I need to provide?**
> Just tell us about your product and your brand. Product photos, a link to your store or page, and a few words about your audience are enough to start.

**What can you create?**
> Short-form videos for TikTok, Instagram, and Facebook, longer video ads for Meta campaigns, product videos, and AI lifestyle images.

**How much does it cost?**
> It depends on what you need: the number of videos or images and the format. Send us a message with your idea and we will come back with a clear quote.

**Can I see a sample before I commit?**
> Yes. Request a free sample through the contact form and we will create a concept for your product.

**Do you manage posting or ad campaigns?**
> Our focus is creating the content. If you would also like help with publishing or running your videos as Meta ads, mention it in your message and we will discuss what is possible.

**Which countries do you work with?**
> We work with brands across the UK and the Middle East, and we can communicate in English and Arabic.

**How do I get started?**
> Fill in the contact form below or email us at website@luminalens.site.

---

## 10. Contact section

**Section title:** Let's Create Something Your Brand Will Be Proud Of

**Intro line:**
> Tell us about your product and we'll put together a free sample for you.

### Contact form

Fields:
1. **Your name** (required)
2. **Email** (required)
3. **Brand or business name** (required)
4. **Website or Instagram link** (optional)
5. **What do you need?** (checkboxes, select any):
   - Short-form videos
   - Video ads for Meta
   - Product videos
   - AI lifestyle images
   - Not sure yet
6. **Tell us about your product** (text area, required)

Button: **Request My Free Sample**

After submission, show: *"Thank you! We have received your message and will get back to you soon."*

Small note under the form:
> We only use your details to reply to your request.

### Direct contact details (beside the form)

- Email: **website@luminalens.site**
- WhatsApp: [PLACEHOLDER: only show if provided]
- LinkedIn: [PLACEHOLDER: company page link]
- Instagram: [PLACEHOLDER: only show if provided]

> Working with brands across the UK and the Middle East.

Do not show a physical address.

---

## 11. Footer

- Lumina logo (white version), the slogan **BEYOND THE LENS**, and the tagline: *AI-Generated Videos and Visuals for Brands*
- Links: Services · Work · How It Works · About · FAQ · Contact
- Social icons (LinkedIn, Instagram if available)
- Email: website@luminalens.site
- Copyright line: **© 2026 Lumina. All rights reserved.**

---

## 12. SEO and page settings

- **Page title:** Lumina | Beyond the Lens: AI-Generated Videos and Visuals for Brands
- **Meta description:** Lumina creates AI-generated short-form videos, Meta ad videos, and product visuals for brands in the UK and the Middle East. Request a free sample.
- **Keywords (for headings/alt text, naturally):** AI-generated videos, short-form video, product videos, Meta ad videos, AI lifestyle images, UK, Middle East
- Add descriptive alt text to every image.
- Add a favicon from the Lumina symbol (`lumina-symbol-white.png` on a dark background, or the black symbol on white).
- Set the Open Graph title, description, and image to match the above, so links look good when shared on LinkedIn and WhatsApp. Use `Slogan_2.jpg` as the Open Graph image (crop to 1200x630 if needed, keeping the text centered).
- Fast loading: compress images and use lazy loading for videos below the hero.

---

## 13. Final checklist for the builder

- [ ] All `[PLACEHOLDER]` items are hidden or clearly marked, not filled with invented content
- [ ] No fake testimonials, numbers, clients, or addresses anywhere
- [ ] Every sample is labeled "Concept Sample"
- [ ] The contact form delivers to website@luminalens.site
- [ ] Mobile layout tested (navigation, hero, forms, video grid)
- [ ] Logo (white on dark, black on light), favicon, page title, and meta description set
- [ ] Bodoni FLF loaded for headings, with a readable sans-serif for body text
- [ ] Colors are only black, white, and greys
- [ ] No Arabic content or language switcher
- [ ] All "Get a Free Sample" buttons scroll to the Contact section
