import { Routes } from '@angular/router';
import { HomePage } from './pages/home-page/home-page';
import { WorksPage } from './pages/works-page/works-page';
import { SingleWorkPage } from './pages/single-work-page/single-work-page';

export const routes: Routes = [
  { path: 'home', component: HomePage },
  { path: 'works', component: WorksPage },
  { path: 'works/:id', component: SingleWorkPage },
];
