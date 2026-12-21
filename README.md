# DAISI website

The site for the Dartmouth AI Safety Initiative, at https://dartmouthaisafety.org.
Built with [Astro](https://astro.build). One page: who we are, this term's reading group and its
curriculum. The poster is in `poster/`. Outreach messages, the curriculum and other loose material live in the DAISI Misc Google Doc (https://docs.google.com/document/d/13vSgqCZ2g8QoZpUkWCVlxC-lAl2nh4_IHcB_Fx0agug/edit); leave suggestions there, not direct edits.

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
| Where dartmouthaisafety.org/qr goes | `qrUrl` in `src/data/site.ts` |
| Weekly topics, readings and packet links | `src/data/curriculum.ts` |
| Home page | `src/components/Home.astro` and `Curriculum.astro`, styled by `src/styles/syllabus.css` |
| Header picture: an 1834 lithograph of the campus, public domain (2400 by 1000, faded into white at the bottom) | `public/header-1834.jpg` |
| GroupMe QR code on the home page and the poster (encodes dartmouthaisafety.org/qr) | `public/groupme-qr.svg` |
| Sign-up QR code on the poster (encodes dartmouthaisafety.org/signup) | `poster/signup-qr.svg` |
| GroupMe messages, text for others to forward, email to professors | "Outreach Materials" tab of the DAISI Misc Google Doc |
| Poster (letter): edit `poster.html`, print to PDF from Chrome; `#plain` for no photo. `poster.png` is for attaching to messages. The photo needs the credit line it carries | `poster/poster.pdf`, `poster/poster.png` |
| `<head>`, link preview, copy-to-clipboard email links | `src/layouts/Base.astro` |
| Link preview image (1200 by 630, the header picture; made from `design/og.html`) | `public/og.png` |
| Redirects: /signup and /qr | `astro.config.mjs` |

## Each term

1. Make the term's Google Form and paste its link into `signupUrl` in `src/data/site.ts`.
   dartmouthaisafety.org/signup redirects to it, so it's the link to put on posters and in emails.
   The build warns while the link is still the placeholder.
2. Update `group` in the same file: sign-up deadline, start, session length.
3. If the readings change, edit `src/data/curriculum.ts`. Packets must be shared as "Anyone
   with the link can view".
4. When sign-ups close, turn off "Accepting responses" in the form and take the sign-up button
   off the home page.

## Deploy (Cloudflare Pages)

Pushing to `main` deploys the site: `.github/workflows/deploy.yml` builds it and uploads `dist/` to
the `dartmouthaisafety` Pages project, which serves dartmouthaisafety.org. Watch a deploy under the
repository's Actions tab. It uses two repository secrets: `CLOUDFLARE_API_TOKEN` (a Cloudflare API
token with Account › Cloudflare Pages › Edit) and `CLOUDFLARE_ACCOUNT_ID`.

To deploy by hand instead, without pushing:

```sh
npm run build
npx wrangler login
npx wrangler pages deploy dist --project-name dartmouthaisafety
```
