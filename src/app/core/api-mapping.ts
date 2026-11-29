import { CATALOGUE } from '../data/catalogue';
import { Cart, CartLine, Order, OrderStatus, Product, Role, User } from '../models';

/*
 * Traduction entre l'API du backend (ASP.NET + MariaDB) et les modèles du front.
 *
 * Le backend renvoie des objets « bruts » (ex. stockQuantity, productName, totalPrice).
 * Les pages du front, elles, utilisent les modèles de models.ts. Tout passe par ici :
 * si l'API change, il n'y a que ce fichier à modifier.
 */

// ---------- Formes renvoyées par l'API (voir README du backend) ----------

export interface ApiProduct {
  id: number;
  name: string;
  description: string;
  price: number;
  stockQuantity: number;
  imageUrl?: string | null;
}

export interface ApiLoginResponse {
  token: string;
  username: string;
  role: string; // "Admin" | "Customer"
}

export interface ApiCartItem {
  id: number; // identifiant de la LIGNE de panier (utilisé par PUT/DELETE /cart/items/{id})
  productId: number;
  productName: string;
  unitPrice: number;
  quantity: number;
  subtotal: number;
}

/** GET /cart renvoie { message, items: [] } quand le panier n'existe pas encore. */
export interface ApiCart {
  id?: number;
  items: ApiCartItem[];
  total?: number;
}

export interface ApiOrderItem {
  productId: number;
  productName: string;
  quantity: number;
  unitPrice: number;
  subtotal: number;
}

export interface ApiOrder {
  id: number;
  status: string; // "Pending" | "Confirmed" | "Cancelled"
  totalPrice: number;
  createdAt: string;
  items: ApiOrderItem[];
}

// ---------- Infos d'affichage retrouvées dans le catalogue du front ----------

const BY_NAME = new Map(CATALOGUE.map((p) => [key(p.name), p]));

/** Clé de comparaison : minuscules, sans accents ni ponctuation. */
function key(name: string): string {
  return name
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

export function catalogueInfo(name: string): Product | undefined {
  return BY_NAME.get(key(name));
}

// ---------- Produits ----------

export function toProduct(p: ApiProduct): Product {
  const info = catalogueInfo(p.name);
  return {
    id: p.id,
    name: p.name,
    description: p.description,
    price: Number(p.price),
    stock: p.stockQuantity,
    category: info?.category ?? 'Peluches',
    emoji: info?.emoji ?? '🧸',
    // Photo du catalogue en priorité : une image envoyée au backend n'est enregistrée
    // que sur le disque du serveur d'application qui a reçu l'envoi (voir README du projet).
    image: info?.image ?? p.imageUrl ?? undefined,
    imageFit: info?.imageFit ?? 'cover',
    color: info?.color ?? '#ffe4ec',
    size: info?.size ?? '—',
  };
}

// ---------- Authentification ----------

export function toUser(r: ApiLoginResponse): User {
  return {
    id: Number(jwtClaim(r.token, 'sub')) || 0,
    username: r.username,
    fullName: r.username,
    role: toRole(r.role),
  };
}

function toRole(role: string): Role {
  return role.toLowerCase() === 'admin' ? 'admin' : 'client';
}

/** Lit une information (claim) dans le jeton JWT, sans le vérifier (c'est le rôle du serveur). */
function jwtClaim(token: string, claim: string): unknown {
  try {
    const payload = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
    return JSON.parse(atob(payload))[claim];
  } catch {
    return undefined;
  }
}

// ---------- Panier ----------

/**
 * @param products produits connus (pour la photo et le stock) ; une ligne dont le produit
 *                 n'est pas encore chargé est affichée avec les infos du panier seulement.
 */
export function toCart(c: ApiCart | null, products: ReadonlyMap<number, Product>): Cart {
  const items: CartLine[] = (c?.items ?? []).map((i) => {
    const product =
      products.get(i.productId) ??
      toProduct({ id: i.productId, name: i.productName, description: '', price: i.unitPrice, stockQuantity: 99 });
    return {
      itemId: i.id,
      product: { ...product, price: Number(i.unitPrice) },
      quantity: i.quantity,
      subtotal: Number(i.subtotal),
    };
  });
  return {
    items,
    total: items.reduce((s, i) => s + i.subtotal, 0),
    count: items.reduce((s, i) => s + i.quantity, 0),
  };
}

// ---------- Commandes ----------

export function toOrder(o: ApiOrder): Order {
  return {
    id: o.id,
    reference: 'CMD-' + String(o.id).padStart(5, '0'),
    userId: 0,
    username: '',
    items: o.items.map((i) => ({
      productId: i.productId,
      name: i.productName,
      emoji: catalogueInfo(i.productName)?.emoji ?? '🧸',
      price: Number(i.unitPrice),
      quantity: i.quantity,
    })),
    total: Number(o.totalPrice),
    status: toStatus(o.status),
    createdAt: asUtc(o.createdAt),
  };
}

export function sortOrders(list: Order[]): Order[] {
  return [...list].sort((a, b) => b.createdAt.localeCompare(a.createdAt) || b.id - a.id);
}

function toStatus(s: string): OrderStatus {
  switch (s.toLowerCase()) {
    case 'cancelled':
      return 'ANNULEE';
    case 'pending':
      return 'EN_ATTENTE';
    default:
      return 'CONFIRMEE';
  }
}

/** Le backend enregistre les dates en UTC (UTC_TIMESTAMP) mais les renvoie sans « Z ». */
function asUtc(date: string): string {
  return /Z|[+-]\d\d:?\d\d$/.test(date) ? date : date + 'Z';
}

// ---------- Messages d'erreur du backend (en anglais) ----------

const MESSAGES: [RegExp, (m: RegExpMatchArray) => string][] = [
  [/^Invalid username or password/i, () => 'Identifiant ou mot de passe incorrect.'],
  [/^Username '(.*)' is already taken/i, (m) => `Le nom d'utilisateur « ${m[1]} » est déjà pris.`],
  [/^Insufficient stock for '(.*)': requested (\d+), available (\d+)/i,
    (m) => `Stock insuffisant pour « ${m[1]} » : ${m[3]} disponible(s), ${m[2]} demandé(s).`],
  [/^Cart is empty/i, () => 'Votre panier est vide.'],
  [/^Product (\d+) not found/i, () => "Cette peluche n'existe plus."],
  [/^Quantity must be at least 1/i, () => 'La quantité doit être au moins 1.'],
  [/^Price must be greater than 0/i, () => 'Le prix doit être supérieur à 0.'],
  [/^An unexpected error occurred/i, () => 'Le serveur a rencontré une erreur. Réessayez dans un instant.'],
];

export function translateMessage(message: string): string {
  for (const [re, fr] of MESSAGES) {
    const m = message.match(re);
    if (m) return fr(m);
  }
  return message;
}
