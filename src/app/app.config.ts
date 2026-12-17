import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { InterceptorPrueba } from './core/interceptor';
import { provideHttpClient, withInterceptors } from '@angular/common/http';

export const appConfig: ApplicationConfig = {
  providers: [
    provideHttpClient(withInterceptors([InterceptorPrueba])),
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes)
  ]
};
