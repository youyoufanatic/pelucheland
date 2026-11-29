import { CATALOGUE } from '../data/catalogue';

/**
 * Base de données SIMULÉE (stockée dans le localStorage du navigateur).
 * Elle reproduit les tables du vrai backend (Customers, Products, Carts/CartItems,
 * Orders/OrderItems) pour faire tourner le frontend sans serveur.
 * Dans l'architecture finale, ces données vivent dans MariaDB (db1 + réplique db2).
 */

export interface StoredUser {
  id: number;
  username: string;
  password: string;
  role: 'Admin' | 'Customer';
}

export interface StoredProduct {
  id: number;
  name: string;
  description: string;
  price: number;
  stockQuantity: number;
  imageUrl: string | null;
}

export interface StoredCartItem {
  id: number;
  productId: number;
  quantity: number;
}

export interface StoredOrder {
  id: number;
  customerId: number;
  idempotencyKey: string;
  status: 'Pending' | 'Confirmed' | 'Cancelled';
  totalPrice: number;
  createdAt: string;
  items: { productId: number; productName: string; quantity: number; unitPrice: number; subtotal: number }[];
}

export interface MockDb {
  users: StoredUser[];
  products: StoredProduct[];
  carts: Record<number, StoredCartItem[]>;
  orders: StoredOrder[];
  nextUserId: number;
  nextProductId: number;
  nextItemId: number;
  nextOrderId: number;
}

// v9 : format identique à l'API du backend ASP.NET (changer la clé régénère la base de démo)
const KEY = 'pelucheland-mock-db-v9';

function seedDb(): MockDb {
  return {
    users: [
      { id: 1, username: 'admin', password: 'admin', role: 'Admin' },
      { id: 2, username: 'client', password: 'client123', role: 'Customer' },
    ],
    products: CATALOGUE.map((p) => ({
      id: p.id,
      name: p.name,
      description: p.description,
      price: p.price,
      stockQuantity: p.stock,
      imageUrl: null,
    })),
    carts: {},
    orders: [],
    nextUserId: 3,
    nextProductId: CATALOGUE.length + 1,
    nextItemId: 1,
    nextOrderId: 1,
  };
}

export function loadDb(): MockDb {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return JSON.parse(raw) as MockDb;
  } catch {
    /* base corrompue : on la régénère */
  }
  const db = seedDb();
  saveDb(db);
  return db;
}

export function saveDb(db: MockDb): void {
  localStorage.setItem(KEY, JSON.stringify(db));
}

export function resetDb(): void {
  localStorage.removeItem(KEY);
}
