import { Routes } from '@angular/router';
import { Home } from './home';
import { Impacto } from './impacto';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'impacto', component: Impacto },
  { path: '**', redirectTo: '' },
];