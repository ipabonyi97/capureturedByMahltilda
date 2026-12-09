# CapturedByMahtilda

A responsive editorial portfolio for an event content creator, built with TypeScript and Vite. Includes an event-inspiration gallery with category filters and accessible dialogs, service selection, mobile navigation, and an email enquiry form.

The hero uses separate grid columns for the headline and image, with headline sizing based on its available column width. It stacks vertically on screens up to 580px wide.

## Develop

Requires Node.js 22.18+ (or a newer supported release).

```sh
npm install
npm run dev
```

## Validate and build

```sh
npm test
npm run build
npm run preview
```

Deploy the generated `dist/` directory to a static hosting provider.

## Hosting

The site is deployed on Cloudflare Pages' Free plan:

- Project: `capturedbymahtilda`
- Pages URL: https://capturedbymahtilda.pages.dev
- Production branch: `main`
- Automatic production deployments: enabled
- Preview branch deployments: disabled (only `main` automatically builds and deploys)
- Build command: `npm run build`
- Output directory: `dist`
- Build environment: `NODE_VERSION=22.22.0`

Pushing to `main` triggers an automatic deployment. Custom domains are configured through the project's **Custom domains** tab; DNS propagation and HTTPS certificate issuance must finish before a newly added domain is ready.

The GoDaddy-registered domain `capturedbymahtilda.com` uses Cloudflare nameservers `giancarlo.ns.cloudflare.com` and `nelly.ns.cloudflare.com`. Both `@` and `www` point to `capturedbymahtilda.pages.dev`. Existing verification CNAMEs and the DMARC TXT record were preserved. No MX, SPF, or Microsoft 365 autodiscover records were present during migration; domain email is not configured or verified by this deployment.

## Booking

Enquiries submit directly to Formspree at `https://formspree.io/f/mbgydglo`, configured to notify the verified receiving address `chiomachimaobi@yahoo.com`. The visitor's `email` field is used for replies. Name, email, occasion, date, venue, vision, and selected experience are sent to Formspree, which stores submissions in its dashboard and sends email notifications.

The form shows a sending state, prevents duplicate submissions while sending, and only shows success after Formspree confirms acceptance. Failed submissions retain the visitor's details and show an explicit error with direct email as an alternative. Acceptance does not guarantee inbox delivery or reserve a date.

The current free account allows 50 submissions per month. Monitor usage and spam in the Formspree dashboard, check the receiving inbox's spam folder, and upgrade if needed. Change notification recipients in Formspree; update the public contact address in `src/booking.ts` and the noscript fallback in `index.html` if it changes.

## Before launch

- Replace illustrative stock images with Mahtilda's own authorized work. The gallery explicitly labels the current images as inspiration, not client projects.
- Confirm service descriptions, delivery terms, availability, and pricing with the studio.
- The white theme uses Google Fonts for Inter and Space Grotesk, with system font fallbacks. Body text is 16px, controls and labels are 14px, and small details are at least 12px.
- Keep the Formspree recipient verified and monitor submission limits and email delivery.

## Images

Illustrative photographs are downloaded from Unsplash and served locally. See `public/images/credits.json` for source URLs. These are not presented as Mahtilda's work.

## GitHub

The repository is connected and pushed to https://github.com/ipabonyi97/capureturedByMahltilda.

```sh
git push -u origin main
```
