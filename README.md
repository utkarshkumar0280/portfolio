# Utkarsh Kumar's portfolio

Angular 22 with Angular Material (Material 3), written to static HTML at build time.

## Run it

You need Node 22.22.3 or newer.

```bash
npm install
npm start        # http://localhost:4200
npm test         # unit, keyboard and accessibility tests
npm run build    # the site, in dist/portfolio/browser
npm run preview  # the whole site as one file, dist/preview/index.html
```

## Change the content

| What | File |
| --- | --- |
| Name, pitch, links, jobs, skills, principles | `src/content/site.ts` |
| Projects and their case studies | `src/content/projects.ts` |
| Colours and type | `src/styles.scss` |

A new project is one new entry. The build writes its page.

## Before going live

1. Check that `SHOW_DRAFT_NOTES` in `src/content/site.ts` is `false`. Set it to `true` to see what content is still missing.
2. Set `SITE_URL` in the same file to the live address. That adds canonical links, a sitemap and `robots.txt`.
3. Run `npm test` and `npm run build`.

## Put it on Cloudflare Pages

Going live makes the site public. Both ways need a free Cloudflare account.

**From GitHub, so every push updates the site**

1. The code is in a private GitHub repo already. A private repo works, only the built site is public.
2. In the Cloudflare dashboard, open **Workers & Pages**, create a Pages application and connect the repo.
3. Set the build command to `npm run build` and the output directory to `dist/portfolio/browser`. The Node version comes from `.nvmrc`.
4. Save and deploy.

**By upload, with no repo**

1. Run `npm run build`.
2. In **Workers & Pages**, choose **Create application**, **Get started**, **Drag and drop your files**, and drop the `dist/portfolio/browser` folder.

An upload project cannot be switched to GitHub later, you would make a new one. So start with GitHub if you plan to keep editing.

Links to inner pages and refreshes work without redirect rules, because every page is a real file. Unknown addresses get `404.html`. `public/_headers` sets caching and a few security headers.

## How the preview differs

`npm run preview` runs the same components and content. It keeps page addresses after a `#`, has everything in one file, and hides the print button when shown inside another page.
