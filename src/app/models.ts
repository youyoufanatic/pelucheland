export interface Product {
  id: number;
  name: string;
  description: string;
  price: number; // en dinars algériens (DA)
  stock: number;
  category: string;
  emoji: string; // affiché si la photo ne charge pas
  image?: string; // URL de la photo
  imageFit?: 'cover' | 'contain'; // contain = image entière (photos verticales sur fond blanc)
  color: string;
  size: string;
}

export type Role = 'client' | 'admin';

export interface User {
  id: number;
  username: string;
  fullName: string;
  role: Role;
}

export interface AuthResponse {
  token: string;
  user: User;
}

export interface CartLine {
  /** Identifiant de la ligne de panier côté serveur (PUT/DELETE /cart/items/{itemId}). */
  itemId: number;
  product: Product;
  quantity: number;
  subtotal: number;
}

export interface Cart {
  items: CartLine[];
  total: number;
  count: number;
}

export interface OrderItem {
  productId: number;
  name: string;
  emoji: string;
  price: number;
  quantity: number;
}

export type OrderStatus = 'EN_ATTENTE' | 'CONFIRMEE' | 'ANNULEE';

export interface Order {
  id: number;
  reference: string;
  userId: number;
  username: string;
  items: OrderItem[];
  total: number;
  status: OrderStatus;
  createdAt: string;
  servedBy?: string;
}
