import { Routes } from '@angular/router';
import { Home } from './inventory-form/inventory-form';

export const routes: Routes = [
  { path: '', component: Home },
  { path: '**', redirectTo: '' },
];
