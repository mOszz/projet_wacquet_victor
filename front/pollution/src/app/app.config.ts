import { registerLocaleData } from '@angular/common';
import { provideHttpClient, withFetch, withInterceptors } from '@angular/common/http';
import localeFr from '@angular/common/locales/fr';
import { ApplicationConfig, LOCALE_ID, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { withNgxsStoragePlugin } from '@ngxs/storage-plugin';
import { provideStore } from '@ngxs/store';
import { environment } from '../environments/environment';
import { routes } from './app.routes';
import { FavoritesState } from './core/states/favorites/favorites.state';
import { mockApiInterceptor } from './mocks/mock-api.interceptor';

registerLocaleData(localeFr);

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    // Route parameters (e.g. `:id`) are passed to the page components as inputs.
    provideRouter(routes, withComponentInputBinding()),
    // The mock is plugged in at the HTTP layer: services keep using HttpClient
    // and will hit the real API as soon as `useMockApi` is set to false.
    provideHttpClient(
      withFetch(),
      withInterceptors(environment.useMockApi ? [mockApiInterceptor] : []),
    ),
    // Global NGXS store; the "favorites" state is saved to and restored from localStorage.
    provideStore([FavoritesState], withNgxsStoragePlugin({ keys: ['favorites'] })),
    { provide: LOCALE_ID, useValue: 'fr-FR' },
  ],
};
