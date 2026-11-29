import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, catchError, concatMap, from, map, of, tap, throwError, toArray } from 'rxjs';
import { environment } from '../../environments/environment';
import { CATALOGUE } from '../data/catalogue';
import { Order, Product } from '../models';
import { ApiOrder, ApiProduct, catalogueInfo, sortOrders, toOrder, toProduct } from './api-mapping';

export interface ImportResult {
  created: number;
  skipped: number;
}

@Injectable({ providedIn: 'root' })
export class ShopService {
  private readonly http = inject(HttpClient);
  private readonly api = environment.apiUrl;

  /** Derniers produits reçus : le panier s'en sert pour afficher photo et stock. */
  readonly known = new Map<number, Product>();

  getProducts(): Observable<Product[]> {
    return this.http.get<ApiProduct[]>(`${this.api}/products`).pipe(
      map((list) => list.map(toProduct)),
      tap((list) => list.forEach((p) => this.known.set(p.id, p))),
    );
  }

  getProduct(id: number): Observable<Product> {
    return this.http.get<ApiProduct>(`${this.api}/products/${id}`).pipe(
      map(toProduct),
      tap((p) => this.known.set(p.id, p)),
    );
  }

  /**
   * Valide le panier côté serveur. La clé d'idempotence permet au serveur
   * d'ignorer une double soumission (double clic, nouvel essai après une panne…).
   * Si la clé a déjà été utilisée, le serveur répond 409 : la commande existe déjà,
   * on la retrouve dans « mes commandes » au lieu d'afficher une erreur.
   */
  placeOrder(idempotencyKey: string): Observable<Order> {
    const headers = new HttpHeaders({ 'Idempotency-Key': idempotencyKey });
    return this.http.post<ApiOrder>(`${this.api}/orders`, {}, { headers }).pipe(
      map(toOrder),
      catchError((e: unknown) =>
        e instanceof HttpErrorResponse && e.status === 409
          ? this.myOrders().pipe(map((list) => list[0]))
          : throwError(() => e),
      ),
    );
  }

  /** GET /orders/my : commandes du client connecté. */
  myOrders(): Observable<Order[]> {
    return this.http.get<ApiOrder[]>(`${this.api}/orders/my`).pipe(map((l) => sortOrders(l.map(toOrder))));
  }

  /** GET /orders : toutes les commandes (page d'administration). */
  allOrders(): Observable<Order[]> {
    return this.http.get<ApiOrder[]>(`${this.api}/orders`).pipe(map((l) => sortOrders(l.map(toOrder))));
  }

  /**
   * Crée dans la base les peluches du catalogue qui n'y sont pas encore
   * (POST /products en multipart/form-data, réservé à l'admin).
   */
  importCatalogue(existing: Product[]): Observable<ImportResult> {
    const present = new Set(existing.map((p) => catalogueInfo(p.name)?.name ?? p.name));
    const missing = CATALOGUE.filter((p) => !present.has(p.name));
    return from(missing).pipe(
      concatMap((p) => {
        const form = new FormData();
        form.append('Name', p.name);
        form.append('Description', p.description);
        form.append('Price', String(p.price));
        form.append('StockQuantity', String(p.stock));
        return this.http.post(`${this.api}/products`, form);
      }),
      toArray(),
      map((created) => ({ created: created.length, skipped: CATALOGUE.length - missing.length })),
    );
  }

  /** Requête légère utilisée pour le test de répartition de charge. */
  ping(): Observable<unknown> {
    return this.http.get(`${this.api}/products`).pipe(catchError(() => of(null)));
  }
}
