import { Routes } from '@angular/router';
import { adminGuard, authGuard } from './core/guards';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'catalogue' },
  {
    path: 'catalogue',
    title: 'Catalogue · PelucheLand',
    canActivate: [authGuard], // l'API exige un compte pour lister les produits
    loadComponent: () => import('./pages/catalogue/catalogue').then((m) => m.CataloguePage),
  },
  {
    path: 'peluche/:id',
    title: 'Peluche · PelucheLand',
    canActivate: [authGuard],
    loadComponent: () => import('./pages/product-detail/product-detail').then((m) => m.ProductDetailPage),
  },
  {
    path: 'connexion',
    title: 'Connexion · PelucheLand',
    loadComponent: () => import('./pages/login/login').then((m) => m.LoginPage),
  },
  {
    path: 'panier',
    title: 'Mon panier · PelucheLand',
    canActivate: [authGuard],
    loadComponent: () => import('./pages/cart/cart').then((m) => m.CartPage),
  },
  {
    path: 'commandes',
    title: 'Mes commandes · PelucheLand',
    canActivate: [authGuard],
    loadComponent: () => import('./pages/orders/orders').then((m) => m.OrdersPage),
  },
  {
    path: 'admin',
    title: 'Administration · PelucheLand',
    canActivate: [adminGuard],
    loadComponent: () => import('./pages/admin/admin').then((m) => m.AdminPage),
  },
  { path: '**', redirectTo: 'catalogue' },
];
