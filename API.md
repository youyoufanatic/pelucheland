# Contrat d'API attendu par le frontend PelucheLand

Toutes les routes sont préfixées par `/api`. Corps et réponses en JSON.
Les erreurs renvoient `{ "message": "texte lisible en français" }` avec le bon code HTTP.
Chaque réponse devrait porter l'en-tête **`X-Served-By: <nom-du-serveur>`** (affiché dans l'interface
pour démontrer la répartition de charge).

| Méthode | Route | Auth | Corps | Réponse |
|---|---|---|---|---|
| GET | `/health` | non | – | `{ status: "UP", server }` (utilisé aussi par le load balancer) |
| POST | `/auth/login` | non | `{ username, password }` | `{ token, user }` — 401 si invalide |
| POST | `/auth/register` | non | `{ fullName, username, password }` | `{ token, user }` — 201 / 409 si pris |
| GET | `/products` | non | – | `Product[]` |
| GET | `/products/:id` | non | – | `Product` — 404 |
| GET | `/cart` | oui | – | `Cart` |
| POST | `/cart/items` | oui | `{ productId, quantity }` | `Cart` — 409 si stock insuffisant |
| PUT | `/cart/items/:productId` | oui | `{ quantity }` | `Cart` |
| DELETE | `/cart/items/:productId` | oui | – | `Cart` |
| DELETE | `/cart` | oui | – | `Cart` (vide) |
| POST | `/orders` | oui | `{}` + en-tête `Idempotency-Key` | `Order` — 201 ; 200 si la clé existe déjà ; 409 si stock insuffisant |
| GET | `/orders` | oui | – | `Order[]` de l'utilisateur |
| GET | `/admin/orders` | admin | – | `Order[]` (toutes) |
| PUT | `/admin/products/:id/stock` | admin | `{ stock }` | `Product` |

Authentification : en-tête `Authorization: Bearer <token>` (JWT conseillé : le token étant
autoporté, n'importe quel serveur d'application peut le vérifier → serveurs sans état).

## Règles métier à appliquer côté serveur

- **Idempotence** : `POST /orders` avec une `Idempotency-Key` déjà vue renvoie la commande existante,
  sans en créer une seconde (protège contre double clic et ré-essai après panne).
- **Stock jamais négatif** : dans une transaction, `UPDATE products SET stock = stock - :q
  WHERE id = :id AND stock >= :q` ; si une ligne n'est pas mise à jour → rollback + 409.
- Le total est **calculé par le serveur** à partir des prix en base (jamais depuis le client).
- Le panier est lu côté serveur : il doit être stocké en base (ou Redis), pas en mémoire d'un serveur,
  sinon il disparaît si le load balancer change de serveur.

## Modèles

```ts
Product { id, name, description, price, stock, category, emoji, color, size,
          image?, imageFit?: 'cover' | 'contain' }   // image = URL ou "images/peluches/xxx.jpg"
User    { id, username, fullName, role: 'client' | 'admin' }
Cart    { items: { product: Product, quantity, subtotal }[], total, count }
Order   { id, reference, userId, username, items: { productId, name, emoji, price, quantity }[],
          total, status: 'CONFIRMEE', createdAt (ISO), servedBy? }
```
