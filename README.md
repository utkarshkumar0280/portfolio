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

| What                                         | File                      |
| -------------------------------------------- | ------------------------- |
| Name, pitch, links, jobs, skills, principles | `src/content/site.ts`     |
| Projects and their case studies              | `src/content/projects.ts` |
| Colours and type                             | `src/styles.scss`         |

A new project is one new entry. The build writes its page.

## Put it on Cloudflare

Deploying makes the site public. It needs a free Cloudflare account. `wrangler.jsonc` tells Cloudflare to serve the built files as they are, with no server code.

1. Run `npm test` and `npm run build`, then push.
2. In the Cloudflare dashboard, open **Workers & Pages**, choose **Create application** and pick this repo from GitHub. A private repo works, only the built site is public.
3. Keep the project name `portfolio`. It has to match `name` in `wrangler.jsonc`, so change both or neither.
4. Set the build command to `npm run build` and the deploy command to `npx wrangler deploy`. The Node version comes from `.nvmrc`.
5. Press **Deploy**. Every later push to `main` updates the site.
6. Set `SITE_URL` in `src/content/site.ts` to the live address and push. That adds canonical links, a sitemap and `robots.txt`.

To check the settings without publishing, run `npm run build` and `npx wrangler deploy --dry-run`. To try the site the way Cloudflare serves it, run `npx wrangler dev`.

Links to inner pages and refreshes work without redirect rules, because every page is a real file. Unknown addresses get `404.html`. `public/_headers` sets caching and a few security headers.

## How the preview differs

`npm run preview` runs the same components and content. It keeps page addresses after a `#`, has everything in one file, and hides the print button when shown inside another page.
