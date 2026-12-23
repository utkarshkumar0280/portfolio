import { ViewportScroller } from '@angular/common';
import {
  ApplicationConfig,
  inject,
  provideBrowserGlobalErrorListeners,
  provideEnvironmentInitializer,
} from '@angular/core';
import { provideClientHydration, withIncrementalHydration } from '@angular/platform-browser';
import {
  TitleStrategy,
  provideRouter,
  withComponentInputBinding,
  withInMemoryScrolling,
  withViewTransitions,
} from '@angular/router';
import { routes } from './app.routes';
import { Appearance } from './core/appearance';
import { PageMeta } from './core/page-meta';

/** Shared by the live site and the shareable preview, so both run the same app. */
export const routerProviders = [
  provideRouter(
    routes,
    withComponentInputBinding(),
    withInMemoryScrolling({ scrollPositionRestoration: 'enabled', anchorScrolling: 'enabled' }),
    withViewTransitions({
      skipInitialTransition: true,
      onViewTransitionCreated: ({ transition }) => {
        if (inject(Appearance).reduceMotion()) transition.skipTransition();
      },
    }),
  ),
  { provide: TitleStrategy, useExisting: PageMeta },
  // Keeps headings clear of the fixed bar when a link jumps to a section.
  provideEnvironmentInitializer(() => inject(ViewportScroller).setOffset([0, 88])),
];

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    ...routerProviders,
    provideClientHydration(withIncrementalHydration()),
  ],
};
