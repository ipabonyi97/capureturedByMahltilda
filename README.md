# CapturedByMahtilda

A responsive editorial portfolio for an event content creator, built with TypeScript and Vite. Includes an event-inspiration gallery with category filters and accessible dialogs, service selection, mobile navigation, and an email enquiry form.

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

## Booking

Enquiries prepare a `mailto:` draft to `chiomachimaobi@yahoo.com`. The visitor must open and send the draft in their own mail app; no data is stored or submitted to a server, and no date is automatically reserved. The email can be changed in `src/booking.ts` and the noscript fallback in `index.html`.

## Before launch

- Replace illustrative stock images with Mahtilda's own authorized work. The gallery explicitly labels the current images as inspiration, not client projects.
- Confirm service descriptions, delivery terms, availability, and pricing with the studio.
- Google Fonts is used for DM Sans and Manrope; the page has system font fallbacks.
- Add a form backend only if server-side delivery is desired.

## Images

Illustrative photographs are downloaded from Unsplash and served locally. See `public/images/credits.json` for source URLs. These are not presented as Mahtilda's work.

## Connect GitHub

Git is initialized locally on `main` with an initial commit. Once you create an empty GitHub repository:

```sh
git remote add origin https://github.com/YOUR-USERNAME/captured-by-mahtilda.git
git push -u origin main
```

No remote is configured until a repository URL is supplied.
