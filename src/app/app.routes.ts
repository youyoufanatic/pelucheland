import { Routes } from '@angular/router';
import { adminGuard, authGuard } from './core/guards';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'catalogue' },
  {
    path: 'catalogue',
    title: 'Shop · Plushie Land',
    canActivate: [authGuard], // l'API exige un compte pour lister les produits
    loadComponent: () => import('./pages/catalogue/catalogue').then((m) => m.CataloguePage),
  },
  {
    path: 'peluche/:id',
    title: 'Plush · Plushie Land',
    canActivate: [authGuard],
    loadComponent: () => import('./pages/product-detail/product-detail').then((m) => m.ProductDetailPage),
  },
  {
    path: 'connexion',
    title: 'Log in · Plushie Land',
    loadComponent: () => import('./pages/login/login').then((m) => m.LoginPage),
  },
  {
    path: 'panier',
    title: 'My cart · Plushie Land',
    canActivate: [authGuard],
    loadComponent: () => import('./pages/cart/cart').then((m) => m.CartPage),
  },
  {
    path: 'commandes',
    title: 'My orders · Plushie Land',
    canActivate: [authGuard],
    loadComponent: () => import('./pages/orders/orders').then((m) => m.OrdersPage),
  },
  {
    path: 'admin',
    title: 'Admin · Plushie Land',
    canActivate: [adminGuard],
    loadComponent: () => import('./pages/admin/admin').then((m) => m.AdminPage),
  },
  { path: '**', redirectTo: 'catalogue' },
];
