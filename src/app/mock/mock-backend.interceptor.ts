import {
  HttpErrorResponse,
  HttpEvent,
  HttpHeaders,
  HttpInterceptorFn,
  HttpRequest,
  HttpResponse,
} from '@angular/common/http';
import { Observable, delay, mergeMap, of, throwError } from 'rxjs';
import { environment } from '../../environments/environment';
import { MockDb, StoredOrder, StoredUser, loadDb, saveDb } from './mock-db';

/**
 * Faux backend (tier 2 simulé) : intercepte les appels vers /api et y répond
 * directement dans le navigateur, avec EXACTEMENT les mêmes routes, formats JSON,
 * codes HTTP et messages que le vrai backend ASP.NET (dépôt OnlineShopAssignementBackend).
 * Il ajoute aussi l'en-tête X-Served-By en tournant sur 3 « serveurs ».
 *
 * Désactivé automatiquement quand environment.useMockBackend = false.
 */

const SERVERS = ['app1', 'app2', 'app3'];
let roundRobin = 0;

export const mockBackendInterceptor: HttpInterceptorFn = (req, next) => {
  if (!environment.useMockBackend || !req.url.startsWith(environment.apiUrl)) {
    return next(req);
  }
  const server = SERVERS[roundRobin++ % SERVERS.length];
  return of(null).pipe(
    delay(150 + Math.random() * 250),
    mergeMap(() => handle(req, server)),
  );
};

type Res = Observable<HttpEvent<unknown>>;

function handle(req: HttpRequest<unknown>, server: string): Res {
  const headers = new HttpHeaders({ 'X-Served-By': server });
  const ok = (body: unknown, status = 200): Res =>
    of(new HttpResponse({ status, body, headers, url: req.url }));
  const fail = (status: number, message?: string): Res =>
    throwError(
      () => new HttpErrorResponse({ status, error: message ? { message } : null, headers, url: req.url }),
    );

  const path = req.url.slice(environment.apiUrl.length).split('?')[0];
  const method = req.method;
  const body = (req.body ?? {}) as Record<string, unknown>;
  const db = loadDb();
  let m: RegExpMatchArray | null;

  // ---------- Authentification (publique) ----------
  if (method === 'POST' && path === '/auth/login') {
    const u = db.users.find((x) => x.username === body['username']);
    if (!u || u.password !== body['password']) return fail(401, 'Invalid username or password.');
    return ok({ token: tokenFor(u), username: u.username, role: u.role });
  }

  if (method === 'POST' && path === '/auth/register') {
    const username = String(body['username'] ?? '').trim();
    if (db.users.some((x) => x.username === username)) {
      return fail(409, `Username '${username}' is already taken.`);
    }
    db.users.push({ id: db.nextUserId++, username, password: String(body['password'] ?? ''), role: 'Customer' });
    saveDb(db);
    return ok({ message: 'Account created successfully.' }, 201);
  }

  // ---------- Tout le reste exige un jeton ([Authorize]) ----------
  const user = userFromToken(req, db);
  if (!user) return fail(401);

  // Produits
  if (method === 'GET' && path === '/products') return ok(db.products);

  if (method === 'GET' && (m = path.match(/^\/products\/(\d+)$/))) {
    const p = db.products.find((x) => x.id === Number(m![1]));
    return p ? ok(p) : fail(404);
  }

  if (method === 'POST' && path === '/products') {
    if (user.role !== 'Admin') return fail(403);
    const form = req.body as FormData;
    const price = Number(form.get('Price'));
    const stock = Number(form.get('StockQuantity'));
    if (!(price > 0)) return fail(400, 'Price must be greater than 0.');
    if (stock < 0) return fail(400, 'Stock quantity cannot be negative.');
    const p = {
      id: db.nextProductId++,
      name: String(form.get('Name')),
      description: String(form.get('Description')),
      price,
      stockQuantity: stock,
      imageUrl: null,
    };
    db.products.push(p);
    saveDb(db);
    return ok(p, 201);
  }

  // Panier
  if (path === '/cart' && method === 'GET') {
    const items = db.carts[user.id];
    return items ? ok(cartDto(db, user.id)) : ok({ message: 'Cart is empty.', items: [] });
  }

  if (path === '/cart' && method === 'DELETE') {
    if (!db.carts[user.id]) return fail(404);
    delete db.carts[user.id];
    saveDb(db);
    return ok(null, 204);
  }

  if (path === '/cart/items' && method === 'POST') {
    const productId = Number(body['productId']);
    const quantity = Number(body['quantity']);
    if (!(quantity >= 1)) return fail(400, 'Quantity must be at least 1.');
    if (!db.products.some((x) => x.id === productId)) return fail(404, `Product ${productId} not found.`);
    const items = (db.carts[user.id] ??= []);
    const line = items.find((i) => i.productId === productId);
    if (line) line.quantity += quantity;
    else items.push({ id: db.nextItemId++, productId, quantity });
    saveDb(db);
    return ok(cartDto(db, user.id));
  }

  if ((m = path.match(/^\/cart\/items\/(\d+)$/))) {
    const itemId = Number(m[1]);
    const items = db.carts[user.id] ?? [];
    const line = items.find((i) => i.id === itemId);
    if (method === 'PUT') {
      const quantity = Number(body['quantity']);
      if (!(quantity >= 1)) return fail(400, 'Quantity must be at least 1.');
      if (!line) return fail(404);
      line.quantity = quantity;
      saveDb(db);
      return ok(cartDto(db, user.id));
    }
    if (method === 'DELETE') {
      if (!line) return fail(404);
      db.carts[user.id] = items.filter((i) => i.id !== itemId);
      saveDb(db);
      return ok(null, 204);
    }
  }

  // Commandes
  if (path === '/orders' && method === 'POST') {
    const key = req.headers.get('Idempotency-Key');
    if (!key?.trim()) return fail(400, "The 'Idempotency-Key' header is required.");

    const items = db.carts[user.id] ?? [];
    if (!items.length) return fail(400, 'Cart is empty.');

    // Double soumission : même clé => 409, aucune 2e commande n'est créée.
    if (db.orders.some((o) => o.idempotencyKey === key)) {
      return fail(409, 'This order was already submitted (duplicate Idempotency-Key).');
    }

    // Vérification de TOUT le stock avant de modifier quoi que ce soit.
    for (const i of items) {
      const p = db.products.find((x) => x.id === i.productId);
      if (!p) return fail(400, `Product ${i.productId} not found.`);
      if (p.stockQuantity < i.quantity) {
        return fail(400, `Insufficient stock for '${p.name}': requested ${i.quantity}, available ${p.stockQuantity}.`);
      }
    }

    const orderItems = items.map((i) => {
      const p = db.products.find((x) => x.id === i.productId)!;
      p.stockQuantity -= i.quantity;
      return { productId: p.id, productName: p.name, quantity: i.quantity, unitPrice: p.price, subtotal: p.price * i.quantity };
    });
    const order: StoredOrder = {
      id: db.nextOrderId++,
      customerId: user.id,
      idempotencyKey: key,
      status: 'Confirmed',
      totalPrice: orderItems.reduce((s, i) => s + i.subtotal, 0),
      createdAt: new Date().toISOString().slice(0, 19), // comme le backend : UTC sans « Z »
      items: orderItems,
    };
    db.orders.push(order);
    delete db.carts[user.id];
    saveDb(db);
    return ok(orderDto(order), 201);
  }

  if (path === '/orders' && method === 'GET') return ok(db.orders.map(orderDto));

  if (path === '/orders/my' && method === 'GET') {
    return ok(db.orders.filter((o) => o.customerId === user.id).map(orderDto));
  }

  if (method === 'GET' && (m = path.match(/^\/orders\/(\d+)$/))) {
    const o = db.orders.find((x) => x.id === Number(m![1]));
    return o ? ok(orderDto(o)) : fail(404);
  }

  return fail(404);
}

/** Faux JWT (en-tête.contenu.signature) : le front y lit « sub » comme avec le vrai backend. */
function tokenFor(u: StoredUser): string {
  const b64 = (o: object) => btoa(JSON.stringify(o)).replace(/=+$/, '').replace(/\+/g, '-').replace(/\//g, '_');
  return `${b64({ alg: 'none', typ: 'JWT' })}.${b64({ sub: String(u.id), username: u.username, role: u.role })}.mock`;
}

function userFromToken(req: HttpRequest<unknown>, db: MockDb): StoredUser | undefined {
  const token = (req.headers.get('Authorization') ?? '').replace(/^Bearer\s+/i, '');
  try {
    const payload = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
    const id = Number(JSON.parse(atob(payload)).sub);
    return db.users.find((u) => u.id === id);
  } catch {
    return undefined;
  }
}

function cartDto(db: MockDb, userId: number) {
  const items = (db.carts[userId] ?? []).map((i) => {
    const p = db.products.find((x) => x.id === i.productId);
    const unitPrice = p?.price ?? 0;
    return { id: i.id, productId: i.productId, productName: p?.name ?? '', unitPrice, quantity: i.quantity, subtotal: unitPrice * i.quantity };
  });
  return { id: userId, items, total: items.reduce((s, i) => s + i.subtotal, 0) };
}

function orderDto(o: StoredOrder) {
  return { id: o.id, status: o.status, totalPrice: o.totalPrice, createdAt: o.createdAt, items: o.items };
}
