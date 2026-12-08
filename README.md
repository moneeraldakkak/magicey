# Magicey

Bilingual Nuxt 4 landing page for the Magicey creative agency. The working plan and progress tracker are in `../WEBSITE-PLAN.md`.

## Development

Use Node.js 22 or newer. Run `npm ci`, then `npm run dev`. Run `npm run typecheck` to check TypeScript and `npm run build` to generate the English and Arabic pages in `.output/public`.

## Content

Contact details come from Nuxt public runtime configuration. Copy `.env.example` to `.env`, fill in the fields you want to show, and restart the local server. Empty fields stay hidden; the WhatsApp button stays disabled until a valid number is configured.

| Variable | Value |
| --- | --- |
| `NUXT_PUBLIC_CONTACT_WHATSAPP` | International WhatsApp number including country code, such as `905551234567`. A leading `+`, spaces, and punctuation are accepted. |
| `NUXT_PUBLIC_CONTACT_EMAIL` | Footer email address. |
| `NUXT_PUBLIC_CONTACT_PHONE` | Footer phone number including country code. |
| `NUXT_PUBLIC_CONTACT_INSTAGRAM` | Full Instagram profile URL. |
| `NUXT_PUBLIC_CONTACT_TIKTOK` | Full TikTok profile URL. |
| `NUXT_PUBLIC_CONTACT_LINKEDIN` | Full LinkedIn profile URL. |
| `NUXT_PUBLIC_CONTACT_YOUTUBE` | Full YouTube profile URL. |

These values are public website content. `.env` is ignored by Git. Static generation reads them during `npm run build`; regenerate the site after changing them. The shared header/footer logo is `public/Vector.svg` and the favicon is `public/favicon.svg`.

The portfolio uses an explicit, ordered manifest in `app/data/portfolio.json` (198 videos imported from Drive on 2026-12-05). It is a snapshot, not an automatic sync. Add video records with localized titles and categories, poster URLs, and either a public Google Drive file ID or a direct video URL. Add ordered video IDs to `featuredIds` and each folder's `videoIds`, then set the status to `ready`. The folder URL is retained as source metadata; this static site does not scrape private Drive folders or expose credentials.

Select featured IDs in the manifest. The inline folder browser shows the complete selected collection as thumbnail rows. Keep folder IDs unique and do not use the reserved ID `featured`. Verify all video and poster URLs in a signed-out browser before launch.

The portfolio supports `loading`, `empty`, `unavailable`, and `ready` states. The supplied Drive videos are configured and open in macOS-style player windows. Drive embeds depend on visitor access and network support.

Copy and accessibility labels live in `i18n/locales/en.json` and `ar.json`. Arabic website copy uses Modern Standard Arabic. English uses `/`; Arabic uses `/ar`.

## Effects

The five Vue Bits components are vendored from DavidHDev/vue-bits, revision `2c2abc6e78f3e98df22e62e99e04d1be8cbdcb16`. Their license is preserved at `app/components/bits/LICENSE.md`. Backgrounds and Pixel Card are replaced with static surfaces for reduced motion; Tilted Card has zero rotation/scale and GSAP reveals respect the same preference. Webcam and gyroscope features are disabled.

## Local-only workflow

Run `npm run dev -- --port 3100 --host 127.0.0.1` and open http://127.0.0.1:3100/. Do not deploy or push updates to ChatGPT Sites. The historical hosting manifest is retained only to identify the earlier deployment.


