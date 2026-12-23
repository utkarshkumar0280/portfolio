import { ApplicationConfig, inject, provideBrowserGlobalErrorListeners } from '@angular/core';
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
];

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    ...routerProviders,
    provideClientHydration(withIncrementalHydration()),
  ],
};
