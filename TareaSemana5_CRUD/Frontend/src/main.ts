import { bootstrapApplication } from '@angular/platform-browser';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter, Routes } from '@angular/router';
import { AppComponent } from './app/app.component';

const routes: Routes = [
  { path: '', loadComponent: () => import('./app/product-list.component').then(m => m.ProductListComponent) },
  { path: 'crear', loadComponent: () => import('./app/product-form.component').then(m => m.ProductFormComponent) },
  { path: 'editar/:id', loadComponent: () => import('./app/product-form.component').then(m => m.ProductFormComponent) },
  { path: '**', redirectTo: '' }
];

bootstrapApplication(AppComponent, {
  providers: [
    provideHttpClient(),
    provideRouter(routes)
  ]
}).catch(err => console.error(err));
