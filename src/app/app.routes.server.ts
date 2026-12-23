import { RenderMode, ServerRoute } from '@angular/ssr';
import { PROJECTS } from '../content/projects';

const slugs = (items: { slug: string }[]) => async () => items.map(({ slug }) => ({ slug }));

/** Every page is written to HTML at build time. New content adds its own page. */
export const serverRoutes: ServerRoute[] = [
  { path: 'work/:slug', renderMode: RenderMode.Prerender, getPrerenderParams: slugs(PROJECTS) },
  { path: '**', renderMode: RenderMode.Prerender },
];
