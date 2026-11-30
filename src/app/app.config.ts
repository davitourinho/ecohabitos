import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  // provideRouter liga o sistema de rotas no app, usando a lista de rotas do app.routes.ts
  providers: [provideRouter(routes)],
};