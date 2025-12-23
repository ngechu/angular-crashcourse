import { Routes } from '@angular/router';
import { LayoutComponent } from './layout/layout';

export const routes: Routes = [
  { path: 'login', loadComponent: () => import('./pages/auth/auth').then(m => m.Auth) },

  {
    path: '',
    component: LayoutComponent,
    children: [
      { path: '', redirectTo: 'home', pathMatch: 'full' },
      {
        path: 'home',
        loadComponent: () => import('./pages/home/home').then(m => m.HomeComponent),
        title: 'Home'
      },
      {
        path: 'about',
        loadComponent: () => import('./pages/about/about').then(m => m.AboutComponent),
        title: 'About Us'
      },
      {
        path: 'contact',
        loadComponent: () => import('./pages/contact/contact').then(m => m.ContactComponent),
        title: 'Contact Us'
      },
      { path: '**', redirectTo: 'home' }
    ]
  }
];
