-- =====================================================================
-- PelucheLand — schéma de la base de données (PostgreSQL 14+)
-- À exécuter sur la base PRINCIPALE, puis seed.sql.
--   psql -U postgres -c "CREATE DATABASE pelucheland;"
--   psql -U postgres -d pelucheland -f schema.sql
--   psql -U postgres -d pelucheland -f seed.sql
-- =====================================================================

BEGIN;

-- bcrypt dans seed.sql (crypt / gen_salt)
CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- ---------------------------------------------------------------------
-- Utilisateurs
-- ---------------------------------------------------------------------
CREATE TABLE users (
  id            BIGSERIAL PRIMARY KEY,
  username      VARCHAR(50)  NOT NULL,
  password_hash TEXT         NOT NULL,                -- bcrypt, jamais le mot de passe en clair
  full_name     VARCHAR(100) NOT NULL,
  role          VARCHAR(10)  NOT NULL DEFAULT 'client' CHECK (role IN ('client', 'admin')),
  created_at    TIMESTAMPTZ  NOT NULL DEFAULT now(),
  CHECK (char_length(username) >= 3)
);
-- Nom d'utilisateur unique sans tenir compte des majuscules ("Admin" = "admin")
CREATE UNIQUE INDEX users_username_lower_uq ON users (lower(username));

-- ---------------------------------------------------------------------
-- Produits (peluches)
-- ---------------------------------------------------------------------
CREATE TABLE products (
  id          INTEGER PRIMARY KEY,                      -- ids fixes, fournis par seed.sql
  name        VARCHAR(120) NOT NULL,
  description TEXT         NOT NULL,
  price       INTEGER      NOT NULL CHECK (price >= 0),  -- en dinars algériens (DA), entier
  stock       INTEGER      NOT NULL CHECK (stock >= 0),  -- filet de sécurité : jamais négatif
  category    VARCHAR(50)  NOT NULL,
  emoji       VARCHAR(16)  NOT NULL,
  color       VARCHAR(9)   NOT NULL,                     -- ex. '#ffd6e7'
  size        VARCHAR(40)  NOT NULL,                     -- ex. '30 cm'
  image       TEXT,                                      -- URL ou chemin servi par le front
  image_fit   VARCHAR(7)   NOT NULL DEFAULT 'cover' CHECK (image_fit IN ('cover', 'contain'))
);

-- ---------------------------------------------------------------------
-- Panier (stocké en base => n'importe quel serveur d'application peut le lire)
-- ---------------------------------------------------------------------
CREATE TABLE cart_items (
  user_id    BIGINT  NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  product_id INTEGER NOT NULL REFERENCES products(id),
  quantity   INTEGER NOT NULL CHECK (quantity > 0),
  added_at   TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, product_id)
);

-- ---------------------------------------------------------------------
-- Commandes
-- ---------------------------------------------------------------------
CREATE TABLE orders (
  id              BIGSERIAL PRIMARY KEY,               -- référence affichée = 'CMD-' || lpad(id, 5, '0')
  user_id         BIGINT      NOT NULL REFERENCES users(id),
  idempotency_key VARCHAR(64) NOT NULL,
  total           INTEGER     NOT NULL CHECK (total >= 0),
  status          VARCHAR(12) NOT NULL DEFAULT 'CONFIRMEE' CHECK (status IN ('CONFIRMEE', 'EXPEDIEE', 'LIVREE')),
  served_by       VARCHAR(50),                         -- nom du serveur d'application qui l'a traitée
  created_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
  -- Anti double-soumission : une même clé ne peut créer qu'UNE commande par utilisateur
  CONSTRAINT orders_idempotency_uq UNIQUE (user_id, idempotency_key)
);
CREATE INDEX orders_user_created_idx ON orders (user_id, created_at DESC);

-- Lignes de commande : on COPIE nom / emoji / prix au moment de l'achat
-- (si le prix change plus tard, l'historique reste juste)
CREATE TABLE order_items (
  order_id   BIGINT       NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  product_id INTEGER      NOT NULL REFERENCES products(id),
  name       VARCHAR(120) NOT NULL,
  emoji      VARCHAR(16)  NOT NULL,
  price      INTEGER      NOT NULL CHECK (price >= 0),
  quantity   INTEGER      NOT NULL CHECK (quantity > 0),
  PRIMARY KEY (order_id, product_id)
);

COMMIT;
