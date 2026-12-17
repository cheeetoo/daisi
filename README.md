# DAISI website

The site for the Dartmouth AI Safety Initiative, at https://dartmouthaisafety.org.
Built with [Astro](https://astro.build). One page: who we are, this term's reading group and its
curriculum. Design exploration lives in `design/`; poster assets in `poster/`.

## Run it

```sh
npm install
npm run dev       # http://localhost:4321, reloads as you edit
npm run build     # static site in dist/
```

## Where things live

| What | Where |
| --- | --- |
| Sign-up form link, deadline, start date, email, GroupMe, booking link | `src/data/site.ts` |
| Where dartmouthaisafety.org/qr goes (QR image in `poster/site-qr.*`) | `qrUrl` in `src/data/site.ts` |
| Weekly topics, readings and packet links | `src/data/curriculum.ts` |
| Home page | `src/components/Home.astro` and `Curriculum.astro`, styled by `src/styles/syllabus.css` |
| Which header picture the home page uses (1834 lithograph, fog, or none) | `src/pages/index.astro` |
| Header pictures (2400 by 1000, faded into white at the bottom). The lithograph is public domain; the fog photo needs its credit, which the footer adds | `public/header-1834.jpg`, `public/header-fog.jpg` |
| Alternatives to compare, listed at /drafts (not linked, not indexed) | `src/pages/drafts/` |
| GroupMe QR code on the home page (encodes dartmouthaisafety.org/qr) | `public/groupme-qr.svg` |
| Sign-up form questions and settings | `poster/signup-form.md` |
| GroupMe messages, text for others to forward, email to professors | `poster/messages.md` |
| Poster (letter): edit `poster.html`, print to PDF from Chrome; `#plain` for no photo. `poster.png` is for attaching to messages | `poster/poster.pdf`, `poster/poster-plain.pdf`, `poster/poster.png` |
| `<head>`, link preview, copy-to-clipboard email links | `src/layouts/Base.astro` |
| Link preview image (1200 by 630, with the fog photo's credit in the corner) | `public/og.png` |
| Redirects: /signup, /qr and old URLs | `astro.config.mjs` |

## Each term

1. Make the term's Google Form and paste its link into `signupUrl` in `src/data/site.ts`.
   dartmouthaisafety.org/signup redirects to it, so it's the link to put on posters and in emails.
   The build warns while the link is still the placeholder.
2. Update `group` in the same file: term, sign-up deadline, start, session length.
3. If the readings change, edit `src/data/curriculum.ts`. Packets must be shared as "Anyone
   with the link can view".

## Deploy (Cloudflare Pages)

The domain is on Cloudflare, so Pages is the simplest host. No GitHub needed:

```sh
npm run build
npx wrangler login
npx wrangler pages deploy dist --project-name dartmouthaisafety
```

Then in the Cloudflare dashboard: Workers & Pages → dartmouthaisafety → Custom domains → add
`dartmouthaisafety.org` (and `www`). Repeat the build and deploy commands to publish changes.
