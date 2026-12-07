import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'products' },
  {
    path: 'products',
    loadComponent: () =>
      import('./features/products/products.component').then((m) => m.ProductsComponent),
  },
  {
    path: 'cart',
    loadComponent: () => import('./features/products/cart.component').then((m) => m.CartComponent),
  },
  { path: '**', redirectTo: 'products' },
];
