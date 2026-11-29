import { HttpClient } from '@angular/common/http';
import { Injectable, computed, effect, inject, signal } from '@angular/core';
import { Observable, catchError, map, of, switchMap } from 'rxjs';
import { environment } from '../../environments/environment';
import { Cart } from '../models';
import { ApiCart, toCart } from './api-mapping';
import { AuthService } from './auth.service';
import { ShopService } from './shop.service';

const EMPTY: Cart = { items: [], total: 0, count: 0 };

/**
 * Le panier est stocké côté serveur (tier 2 + base de données). Ce service ne garde
 * qu'une copie d'affichage, toujours remplacée par la réponse du serveur.
 */
@Injectable({ providedIn: 'root' })
export class CartService {
  private readonly http = inject(HttpClient);
  private readonly auth = inject(AuthService);
  private readonly shop = inject(ShopService);
  private readonly url = `${environment.apiUrl}/cart`;

  private readonly _cart = signal<Cart>(EMPTY);
  readonly cart = this._cart.asReadonly();
  readonly count = computed(() => this._cart().count);
  readonly loading = signal(false);

  constructor() {
    effect(() => {
      if (this.auth.user()) this.refresh();
      else this._cart.set(EMPTY);
    });
  }

  refresh(): void {
    this.loading.set(true);
    this.fetch().subscribe({
      next: () => this.loading.set(false),
      error: () => this.loading.set(false),
    });
  }

  add(productId: number, quantity = 1): Observable<Cart> {
    return this.http.post<ApiCart>(`${this.url}/items`, { productId, quantity }).pipe(map((c) => this.set(c)));
  }

  /** PUT /cart/items/{itemId} : itemId = identifiant de la ligne de panier, pas du produit. */
  update(itemId: number, quantity: number): Observable<Cart> {
    return this.http.put<ApiCart>(`${this.url}/items/${itemId}`, { quantity }).pipe(map((c) => this.set(c)));
  }

  /** DELETE /cart/items/{itemId} répond 204 (sans contenu) : on relit le panier. */
  remove(itemId: number): Observable<Cart> {
    return this.http.delete(`${this.url}/items/${itemId}`).pipe(switchMap(() => this.fetch()));
  }

  /** DELETE /cart répond 204, ou 404 si le panier était déjà vide. */
  clear(): Observable<Cart> {
    return this.http.delete(this.url).pipe(
      catchError(() => of(null)),
      map(() => this.set(null)),
    );
  }

  /** Après une commande, le serveur a vidé le panier : on aligne l'affichage. */
  markEmpty(): void {
    this._cart.set(EMPTY);
  }

  private fetch(): Observable<Cart> {
    return this.http.get<ApiCart>(this.url).pipe(
      // Les photos et le stock viennent de la liste des produits : on la charge si besoin.
      switchMap((c) =>
        c.items?.length && c.items.some((i) => !this.shop.known.has(i.productId))
          ? this.shop.getProducts().pipe(
              catchError(() => of([])),
              map(() => c),
            )
          : of(c),
      ),
      map((c) => this.set(c)),
    );
  }

  private set(c: ApiCart | null): Cart {
    const cart = toCart(c, this.shop.known);
    this._cart.set(cart);
    return cart;
  }
}
