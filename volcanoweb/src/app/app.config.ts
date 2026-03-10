/*
* File: researcher.config.ts
* Author: Varga Lívia 
* Copyright: 2025, Varga Lívia
* Group: Szoft II/2/E
* Date: 2026-03-10
* Github: Varga Lívia
* Licenc: MIT
*/

import { ApplicationConfig } from '@angular/core';
import { importProvidersFrom } from '@angular/core';
import { provideRouter } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [provideRouter(routes), importProvidersFrom(HttpClientModule)]
};

