# 🧸 PelucheLand — plateforme de vente en ligne distribuée

Projet universitaire **M1-RSE** (Université d'Alger) : une boutique de peluches en ligne construite
comme un **système distribué** :

- un **frontend** Angular ;
- **3 serveurs d'application** (backend ASP.NET Core 10) derrière un **load balancer** HAProxy avec contrôles de santé ;
- une **base de données répliquée** MariaDB (principale + réplique) avec **bascule automatique**.

Le catalogue compte **191 peluches** dans 14 catégories (ours, lapins, Genshin Impact, Pokémon,
League of Legends, Overwatch, anime, webtoon…), chacune avec sa photo.

**Tout est dans ce dépôt :**

| Dossier | Contenu |
|---|---|
| `src/`, `public/` | le site Angular (front) |
| [`backend/`](backend) | le backend .NET + MariaDB (copie corrigée du [dépôt de l'équipe backend](https://github.com/rryyyymmmmmmmm/OnlineShopAssignementBackend), voir [`backend/CHANGEMENTS.md`](backend/CHANGEMENTS.md)) |
| [`docker-compose.yml`](docker-compose.yml), [`docker/`](docker) | **toute l'architecture sur un seul PC avec Docker** (7 conteneurs) |
| [`TESTS.md`](TESTS.md) | **faire les 3 tests du sujet depuis son PC** |
| [`infra/`](infra) | reconstruire l'infrastructure **Proxmox** de zéro (HAProxy, app, db, création des conteneurs) |
| [`deploy/`](deploy) | nginx du front + scripts de bascule automatique de la base |

> 🚀 **Pour tout tester sur votre PC :** installez Docker Desktop, puis
> `git clone https://github.com/youyoufanatic/pelucheland.git`, `cd pelucheland`,
> `docker compose up -d --build` → <http://localhost:8080>. Détails dans [`TESTS.md`](TESTS.md).
>
> ⚠️ La version Docker vient d'être ajoutée et est **en cours de vérification** : si quelque chose
> ne démarre pas, signalez-le (onglet *Issues*). La version Proxmox, elle, a été testée.

---

## Sommaire

1. [Architecture](#1-architecture)
2. [Récupérer le projet sur un autre PC](#2-récupérer-le-projet-sur-un-autre-pc)
3. [Lancer le site en mode démo](#3-lancer-le-site-en-mode-démo-sans-serveur)
4. [Modifier le projet et envoyer ses changements](#4-modifier-le-projet-et-envoyer-ses-changements)
5. [Où modifier quoi ?](#5-où-modifier-quoi-)
6. [Déployer sur l'infrastructure (Proxmox)](#6-déployer-sur-linfrastructure-proxmox)
7. [Les 3 tests du sujet](#7-les-3-tests-du-sujet)
8. [Contenu du dépôt](#8-contenu-du-dépôt)
9. [Crédits et limites](#9-crédits-et-limites)

---

## 1. Architecture

```
                   ┌──────────────────────────┐
  Navigateur  ──►  │ front  192.168.100.207   │  nginx : sert le site Angular
                   └────────────┬─────────────┘  et relaie /api vers le load balancer
                                ▼
                   ┌──────────────────────────┐
                   │ lb     192.168.100.201   │  HAProxy :80  → app1/app2/app3 (round-robin)
                   │                          │  HAProxy :3306 → la base PRINCIPALE seulement
                   └──────┬─────────┬─────────┘
               ┌──────────┘         │         └──────────┐
               ▼                    ▼                    ▼
     app1 .202 (backend)   app2 .203 (backend)   app3 .204 (backend)
                                    │
                                    ▼  (via HAProxy :3306)
            db1 .205 MariaDB  ◄── réplication ──►  db2 .206 MariaDB
            (principale ou réplique : le service db-auto décide tout seul)
```

| Machine (conteneur Proxmox) | Rôle | Logiciel |
|---|---|---|
| `front` (CT 106) | Tier 1 : site web | nginx |
| `lb` (CT 105) | Load balancer + accès à la base | HAProxy |
| `app1`, `app2`, `app3` (CT 100-102) | Tier 2 : serveurs d'application | backend ASP.NET Core 10 |
| `db1`, `db2` (CT 103-104) | Tier 3 : base répliquée | MariaDB 10.11 |

---

## 2. Récupérer le projet sur un autre PC

### a) Installer les outils (une seule fois)

| Outil | Pourquoi | Téléchargement |
|---|---|---|
| **Git** | récupérer le code et envoyer ses modifications | <https://git-scm.com/download/win> |
| **Node.js 22 LTS ou plus** | compiler et lancer le site Angular | <https://nodejs.org> |
| **VS Code** (conseillé) | modifier le code | <https://code.visualstudio.com> |

Vérifier dans un terminal (PowerShell) :

```powershell
git --version
node --version
npm --version
```

### b) Cloner le dépôt

```powershell
cd $HOME\Desktop
git clone https://github.com/youyoufanatic/pelucheland.git
cd pelucheland
```

> Le dépôt est **public** : pas besoin de compte pour le cloner.

### c) Installer les dépendances

```powershell
npm install
```

Cette commande télécharge Angular et les bibliothèques dans le dossier `node_modules/`
(il n'est pas dans le dépôt, c'est normal : il est recréé par `npm install`).

---

## 3. Lancer le site en mode démo (sans serveur)

```powershell
npm start
```

Puis ouvrir <http://localhost:4200>.

En développement, un **faux backend** tourne directement dans le navigateur
(`src/app/mock/`). Il imite **exactement** l'API du vrai backend (mêmes routes, mêmes JSON, mêmes
codes HTTP) et répond à tour de rôle au nom de `app1`, `app2`, `app3`. Les données sont gardées dans
le `localStorage` du navigateur.

Comptes de démonstration :

| Rôle | Identifiant | Mot de passe |
|---|---|---|
| Administrateur | `admin` | `admin` |
| Client | `client` | `client123` |

Le site se recharge tout seul à chaque modification d'un fichier.

---

## 4. Modifier le projet et envoyer ses changements

### Le cycle de travail habituel

```powershell
git pull                      # 1. récupérer les derniers changements des autres
# ... modifier les fichiers dans VS Code ...
git status                    # 2. voir ce qui a changé
git add .                     # 3. préparer tous les fichiers modifiés
git commit -m "Ajout de la peluche X"   # 4. enregistrer une version avec un message clair
git push                      # 5. envoyer sur GitHub
```

### Pour pouvoir faire `git push`

- **Le propriétaire du dépôt** peut pousser directement.
- **Un camarade** doit être ajouté comme collaborateur :
  sur GitHub → *Settings* → *Collaborators* → *Add people*. Il accepte l'invitation reçue par e-mail.
- **N'importe qui d'autre** peut faire un *fork* (bouton **Fork**), modifier sa copie, puis proposer
  ses changements avec une *Pull Request*.

La première fois, Git demande de se connecter à GitHub : une fenêtre de connexion s'ouvre
(ne jamais coller un mot de passe dans le terminal ; GitHub utilise une connexion par navigateur
ou un *token*).

### Travailler à plusieurs sans se gêner (conseillé)

```powershell
git checkout -b ma-modification        # créer une branche
# ... modifier, puis add / commit ...
git push -u origin ma-modification     # envoyer la branche
```

Puis sur GitHub : **Compare & pull request** → relire → **Merge**.

---

## 5. Où modifier quoi ?

| Je veux… | Fichier(s) |
|---|---|
| Ajouter / modifier une peluche (nom, prix, photo, catégorie) | [`src/app/data/catalogue.ts`](src/app/data/catalogue.ts) + la photo dans `public/images/peluches/` |
| Changer l'apparence générale (couleurs, polices) | [`src/styles.scss`](src/styles.scss) |
| Modifier une page | `src/app/pages/<page>/` (catalogue, product-detail, login, cart, orders, admin) |
| Adapter le front à un changement de l'API | [`src/app/core/api-mapping.ts`](src/app/core/api-mapping.ts) (le seul fichier qui connaît le format de l'API) |
| Modifier le faux backend du mode démo | `src/app/mock/` |
| Passer du mode démo au vrai backend | `src/environments/environment*.ts` (`useMockBackend`) |
| Configurer nginx (front) | [`deploy/nginx.conf`](deploy/nginx.conf) |
| Bascule automatique de la base | [`deploy/ha/`](deploy/ha) |

### Ajouter une peluche : exemple

1. Mettre la photo dans `public/images/peluches/ma-peluche.jpg`.
2. Ajouter une ligne à la fin de `CATALOGUE` dans `src/app/data/catalogue.ts` :

   ```ts
   p(192, 'ma-peluche', 'Peluche Ma Peluche', '🧸', 'Ours', 2500, 10, '#f6d1a8', '25 cm', 'Ma description.'),
   ```
   (id unique, nom du fichier photo sans `.jpg`, nom, emoji, catégorie, prix en DA, stock, couleur de fond, taille, description)
3. En production : redéployer le site puis, dans **Administration**, cliquer sur
   **Importer le catalogue** : la peluche est créée dans la base MariaDB.

> Le front retrouve les informations d'affichage (photo, catégorie, emoji) d'un produit de la base
> **grâce à son nom** : un nom doit donc être unique.

---

## 6. Déployer sur l'infrastructure (Proxmox)

### a) Le site (conteneur `front`)

```powershell
npm run build       # version de production : vrai backend, faux backend désactivé
```

Le résultat est dans `dist/peluche-shop/browser/`. Il faut copier son **contenu** dans
`/usr/share/nginx/html/` du conteneur `front`, avec la configuration `deploy/nginx.conf`
(`/etc/nginx/sites-available/pelucheland`), puis `systemctl reload nginx`.

### b) Le backend (conteneurs `app1`, `app2`, `app3`)

Voir le dépôt du backend. Sur chaque serveur d'application : service systemd `backend` sur le port
3000, configuration dans `/etc/backend.env` :

```ini
ASPNETCORE_URLS=http://0.0.0.0:3000
ConnectionStrings__MariaDb="Server=192.168.100.201;Port=3306;Database=online_shop;User=shop;Password=<mot de passe>;"
Jwt__Secret=<le même secret long sur les 3 serveurs>
```

### c) La base répliquée avec bascule automatique (`db1`, `db2`, `lb`)

Tout est dans [`deploy/ha/`](deploy/ha) :

| Fichier | Rôle |
|---|---|
| `db-auto.sh` + `db-auto.service` | tourne sur db1 et db2 : si la principale ne répond plus 3 fois, la réplique se promeut ; une base qui revient redevient réplique toute seule |
| `db-agent.sh` + `db-agent.socket` | répond `up` à HAProxy seulement si la base accepte les écritures |
| `haproxy-db.cfg` | HAProxy port 3306 → toujours la base principale |
| `install-ha.sh` | installe tout depuis l'hôte Proxmox (`bash install-ha.sh`) |

> ⚠️ Les mots de passe présents dans ces scripts (`repl123`, `monitor123`, `shop123`…) sont des
> **mots de passe de démonstration** pour un réseau local de TP. Changez-les pour tout autre usage.

---

## 7. Les 3 tests du sujet

| Test | Comment le faire | Résultat obtenu |
|---|---|---|
| **Panne d'un serveur d'application** | éteindre `app2` dans Proxmox | HAProxy le retire en ~9 s, le site continue avec app1 + app3 ; il revient seul au redémarrage |
| **Panne de la base principale** | éteindre la base principale | la réplique se promeut seule en ~15 s, les commandes continuent ; l'ancienne principale redevient réplique au retour |
| **Répartition des requêtes** | *Administration → Serveurs → Envoyer 30 requêtes* | 10 / 10 / 10 entre app1, app2, app3 |

Page de statistiques HAProxy : <http://192.168.100.201:8404/stats>

---

## 8. Contenu du dépôt

```
src/app/
  core/          services (auth, panier, boutique…), intercepteurs, guards,
                 api-mapping.ts (traduction API ⇄ front)
  data/          catalogue.ts : les 191 peluches (infos d'affichage)
  mock/          faux backend du mode démo (même API que le vrai)
  pages/         catalogue, product-detail, login, cart, orders, admin
public/images/peluches/   photos des peluches (+ LISEZMOI.txt : sources)
deploy/          nginx.conf + ha/ (bascule automatique de la base)
kit-backend/     schéma SQL, données de test et guide remis à l'équipe backend
docs/            documentation complémentaire
API.md / API.pdf contrat d'API initial
```

---

## 9. Crédits et limites

- Les photos de peluches proviennent des boutiques officielles ou spécialisées (HoYoverse, Riot
  Games, Blizzard, Youtooz, WEBTOON, Gund, Wild Republic, Pokémon Center via ichiba-japan…) :
  voir [`public/images/peluches/LISEZMOI.txt`](public/images/peluches/LISEZMOI.txt). Ce sont des
  œuvres protégées, utilisées **uniquement** pour ce projet universitaire non commercial.
- Limites connues (à discuter dans le rapport) : bascule de la base en ~15 s (les outils
  professionnels comme Galera ou MaxScale font mieux), risque de *split-brain* si le réseau entre
  db1 et db2 est coupé, réplication asynchrone, images envoyées au backend stockées sur un seul
  serveur d'application.
