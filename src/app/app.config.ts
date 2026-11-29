import { registerLocaleData } from '@angular/common';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import localeFr from '@angular/common/locales/fr';
import {
  ApplicationConfig,
  LOCALE_ID,
  provideBrowserGlobalErrorListeners,
  provideZoneChangeDetection,
} from '@angular/core';
import { provideRouter, withComponentInputBinding, withInMemoryScrolling } from '@angular/router';
import { routes } from './app.routes';
import { authInterceptor, serverInfoInterceptor } from './core/interceptors';
import { mockBackendInterceptor } from './mock/mock-backend.interceptor';

registerLocaleData(localeFr);

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes, withComponentInputBinding(), withInMemoryScrolling({ scrollPositionRestoration: 'top' })),
    // L'ordre compte : auth -> lecture du serveur -> faux backend (désactivable dans environment.ts)
    provideHttpClient(withInterceptors([authInterceptor, serverInfoInterceptor, mockBackendInterceptor])),
    { provide: LOCALE_ID, useValue: 'fr-FR' },
  ],
};
