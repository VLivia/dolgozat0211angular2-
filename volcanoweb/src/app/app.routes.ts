/*
* File: app.router.ts
* Author: Varga Lívia 
* Copyright: 2025, Varga Lívia
* Group: Szoft II/2/E
* Date: 2026-03-10
* Github: Varga Lívia
* Licenc: MIT
*/

import { Routes } from '@angular/router';
import { HomeComponent } from './home/home';
import { ResearcherComponent } from './researcher/researcher';
import { AboutComponent } from './about/about';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'researchers', component: ResearcherComponent },
  { path: 'about', component: AboutComponent }
];

