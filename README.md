# tharun.ceo

A personal Astro website for Tharun: an editorial homepage, a dedicated photography collection, invention notes, selected projects, and social links. The build is static and can be hosted by any static site provider.

## Run locally

Requires Node.js 22.23.4 or newer.

```sh
npm install
npm run dev
```

Astro prints the local address when the development server starts.

## Build and preview

```sh
npm run build
npm run preview
```

The production site is written to `dist/`.

## Update your content

- Edit navigation, About copy, Dreams & Ambitions, hobbies, Currently notes, Invention Lab, projects, and social links in `src/data/site.ts`.
- Add a photograph to `public/images/photography/`, then add an entry to `src/data/photography.ts` with its image path, your caption, your description, and optional date and location. Optional `alt` text and an aspect ratio are also supported. The gallery starts empty and contains no sample photographs.
- Set `aboutPortraitImage` and `aboutPortraitAlt` in `src/data/site.ts` after adding the selected original portrait. The About portrait is left empty until that image is present; no replacement portrait is used.
- The supplied cyclist image remains the large homepage visual. Its original file is preserved.
- The Steam profile link and Harvard University ambition are already configured in `src/data/site.ts`.

When photographs are added, the gallery opens each one in a full-screen viewer. Use Escape to close it and the arrow keys to move through the collection.

## Deploy to Vercel and connect tharun.ceo

This is a static Astro site. Vercel can deploy it with the Astro framework preset and the `npm run build` command; the output directory is `dist/`.

In the Vercel project, add `tharun.ceo` as the primary production domain and add `www.tharun.ceo` with a permanent redirect to `tharun.ceo`. Copy the exact DNS records Vercel displays for the project into the domain's DNS provider. Do not substitute generic Vercel record values: the dashboard is authoritative and may also request a TXT ownership check. Vercel issues HTTPS after DNS verification succeeds.

To enable automatic production deployments, import the website's GitHub repository in Vercel and select its production branch. This checkout currently has no Git remote configured.

## Stack

- Astro 7.5
- Semantic HTML and plain CSS
- Small browser scripts for the image viewer and tab title
- No UI framework or image service dependency
