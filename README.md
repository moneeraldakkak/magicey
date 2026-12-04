# Magicey

Bilingual Nuxt 4 landing page for the Magicey creative agency. The working plan and progress tracker are in `../WEBSITE-PLAN.md`.

## Development

Use Node.js 22 or newer. Run `npm ci`, then `npm run dev`. Run `npm run typecheck` to check TypeScript and `npm run build` to generate the English and Arabic pages in `.output/public`.

## Content

Edit `app/config/site.ts` to add the confirmed email, optional phone and social links, and original ivory/plum logo paths. Place logo files in `public/` and use root-relative paths. The current text brand is a temporary placeholder, not a reconstruction of the original logo.

The portfolio uses an explicit, ordered manifest. Add video records with localized titles and categories, poster URLs, and either a public Google Drive file ID or a direct video URL. Add ordered video IDs to `featuredIds` and each folder's `videoIds`, then set the status to `ready`. The folder URL is retained as source metadata; this static site does not scrape private Drive folders or expose credentials.

Select six featured IDs. Each collection displays its first six unique valid IDs; See more contains only the remaining videos. Keep folder IDs unique and do not use the reserved ID `featured`. Verify all video and poster URLs in a signed-out browser before launch.

The portfolio supports `loading`, `empty`, `unavailable`, and `ready` states. Until real content is supplied, the site presents an honest empty state and leaves the email action disabled.

Copy and accessibility labels live in `i18n/locales/en.json` and `ar.json`. Arabic copy is a draft for review. English uses `/`; Arabic uses `/ar`.

## Effects

The five Vue Bits components are vendored from DavidHDev/vue-bits, revision `2c2abc6e78f3e98df22e62e99e04d1be8cbdcb16`. Their license is preserved at `app/components/bits/LICENSE.md`. Backgrounds and Pixel Card are replaced with static surfaces for reduced motion; Tilted Card has zero rotation/scale and GSAP reveals respect the same preference. Webcam and gyroscope features are disabled.

## Deployment

The Sites identity and static output directory are in `.openai/hosting.json`. Regenerate output after content changes. Public launch still requires the original logo, real portfolio selections, confirmed email, and final copy/accessibility review.
