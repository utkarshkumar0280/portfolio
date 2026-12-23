import { LocationStrategy } from '@angular/common';
import { bootstrapApplication } from '@angular/platform-browser';
import { App } from '../app/app';
import { routerProviders } from '../app/app.config';
import { PreviewLocation } from './preview-location';

// The same app and routes as the live site. Only the address handling differs.
bootstrapApplication(App, {
  providers: [...routerProviders, { provide: LocationStrategy, useClass: PreviewLocation }],
}).catch((error) => console.error(error));
