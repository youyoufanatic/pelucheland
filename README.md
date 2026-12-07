# 🧸 Plushie Land — a distributed online shop

University project **M1-RSE** (University of Algiers): an online plush toy shop built as a
**highly available distributed system** and deployed on **Proxmox VE**:

- an **Angular** front-end;
- **3 application servers** (ASP.NET Core 10 back-end) behind an **HAProxy load balancer** with health checks;
- a **replicated MariaDB database** (primary + replica) with **automatic failover**.

The catalogue contains **191 plushies** in 14 categories (bears, bunnies, Genshin Impact, Pokémon,
League of Legends, Overwatch, anime, webtoon…), each with its photo.

## 👥 Team

**M1 RSE · Section A · Group 3**

- Rehab Youcef Mohamed El Amine
- Rais Sami
- Nacer Bey Anis
- Rym Lemmouchi

📄 **Final report:** [`Plushie_Land_Final_Report.pdf`](Plushie_Land_Final_Report.pdf)

**Everything is in this repository:**

| Folder | Content |
|---|---|
| `src/`, `public/` | the Angular website (front-end) |
| [`backend/`](backend) | the .NET + MariaDB back-end (fixed copy of the [back-end team's repository](https://github.com/rryyyymmmmmmmm/OnlineShopAssignementBackend), see [`backend/CHANGEMENTS.md`](backend/CHANGEMENTS.md)) |
| [`TESTS.md`](TESTS.md) | how to run **the tests of the assignment** (app server failure, database failure, load balancing) |
| [`infra/`](infra) | rebuild the **Proxmox** infrastructure from scratch (containers, HAProxy, app, db) |
| [`deploy/`](deploy) | nginx configuration of the front + automatic database failover scripts |
| [`docs/final-screenshots/`](docs/final-screenshots) | screenshots used in the report |

> 🧪 **To run the tests:** on the project network, open <http://192.168.100.207> (website) and
> <http://192.168.100.201:8404/stats> (HAProxy), then follow [`TESTS.md`](TESTS.md).
> To build your own infrastructure: install Proxmox and follow [`infra/README.md`](infra/README.md).

> 🇫🇷 The original French version of the website is kept on the branch
> [`french-version`](https://github.com/youyoufanatic/pelucheland/tree/french-version).

---

## Contents

1. [Architecture](#1-architecture)
2. [Get the project on another PC](#2-get-the-project-on-another-pc)
3. [Run the website in demo mode](#3-run-the-website-in-demo-mode-no-server)
4. [Change the project and push your changes](#4-change-the-project-and-push-your-changes)
5. [Where to change what](#5-where-to-change-what)
6. [Deploy on the infrastructure (Proxmox)](#6-deploy-on-the-infrastructure-proxmox)
7. [The 4 tests of the assignment](#7-the-4-tests-of-the-assignment)
8. [Repository content](#8-repository-content)
9. [Credits and limits](#9-credits-and-limits)

---

## 1. Architecture

```
                   ┌──────────────────────────┐
   Browser    ──►  │ front  192.168.100.207   │  nginx: serves the Angular website
                   └────────────┬─────────────┘  and forwards /api to the load balancer
                                ▼
                   ┌──────────────────────────┐
                   │ lb     192.168.100.201   │  HAProxy :80   → app1/app2/app3 (round robin)
                   │                          │  HAProxy :3306 → the PRIMARY database only
                   └──────┬─────────┬─────────┘
               ┌──────────┘         │         └──────────┐
               ▼                    ▼                    ▼
     app1 .202 (back-end)  app2 .203 (back-end)  app3 .204 (back-end)
                                    │
                                    ▼  (through HAProxy :3306)
            db1 .205 MariaDB  ◄── replication ──►  db2 .206 MariaDB
            (primary or replica: the db-auto service decides by itself)
```

| Machine (Proxmox LXC container) | Role | Software |
|---|---|---|
| `front` (CT 106) | Tier 1: website | nginx |
| `lb` (CT 105) | Load balancer + database access | HAProxy |
| `app1`, `app2`, `app3` (CT 100-102) | Tier 2: application servers | ASP.NET Core 10 back-end |
| `db1`, `db2` (CT 103-104) | Tier 3: replicated database | MariaDB 10.11 |

All seven containers run on one Proxmox VE 9.3 host (`192.168.100.200`), created from a Debian 12
template with [`infra/proxmox/create-containers.sh`](infra/proxmox/create-containers.sh).

---

## 2. Get the project on another PC

### a) Install the tools (once)

| Tool | Why | Download |
|---|---|---|
| **Git** | get the code and push changes | <https://git-scm.com/download/win> |
| **Node.js 22 LTS or later** | build and run the Angular website | <https://nodejs.org> |
| **VS Code** (recommended) | edit the code | <https://code.visualstudio.com> |

Check in a terminal (PowerShell):

```powershell
git --version
node --version
npm --version
```

### b) Clone the repository

```powershell
cd $HOME\Desktop
git clone https://github.com/youyoufanatic/pelucheland.git
cd pelucheland
```

> The repository is **public**: no account is needed to clone it.

### c) Install the dependencies

```powershell
npm install
```

This downloads Angular and the libraries into `node_modules/` (this folder is not in the
repository, it is recreated by `npm install`).

---

## 3. Run the website in demo mode (no server)

```powershell
npm start
```

Then open <http://localhost:4200>.

In development, a **fake back-end** runs directly in the browser (`src/app/mock/`). It behaves
**exactly** like the real API (same routes, same JSON, same HTTP codes) and answers in turn as
`app1`, `app2`, `app3`. The data is kept in the browser's `localStorage`.

Demo accounts:

| Role | Username | Password |
|---|---|---|
| Administrator | `admin` | `admin` |
| Customer | `client` | `client123` |

The website reloads by itself every time a file changes.

---

## 4. Change the project and push your changes

### The usual workflow

```powershell
git pull                      # 1. get the latest changes from the others
# ... edit the files in VS Code ...
git status                    # 2. see what changed
git add .                     # 3. stage all the changed files
git commit -m "Add plushie X" # 4. save a version with a clear message
git push                      # 5. send it to GitHub
```

### To be allowed to `git push`

- **The owner of the repository** can push directly.
- **A teammate** must be added as a collaborator: on GitHub → *Settings* → *Collaborators* →
  *Add people*. They accept the invitation received by e-mail.
- **Anyone else** can make a *fork*, change their copy, then propose their changes with a
  *Pull Request*.

The first time, Git asks you to sign in to GitHub in a browser window (never paste a password in the
terminal).

### Working together without conflicts (recommended)

```powershell
git checkout -b my-change              # create a branch
# ... edit, then add / commit ...
git push -u origin my-change           # send the branch
```

Then on GitHub: **Compare & pull request** → review → **Merge**.

---

## 5. Where to change what

| I want to… | File(s) |
|---|---|
| Add / change a plushie (name, price, photo, category) | [`src/app/data/catalogue.ts`](src/app/data/catalogue.ts) + the photo in `public/images/peluches/` |
| Change the general look (colours, fonts) | [`src/styles.scss`](src/styles.scss) |
| Change a page | `src/app/pages/<page>/` (catalogue, product-detail, login, cart, orders, admin) |
| Adapt the front-end to an API change | [`src/app/core/api-mapping.ts`](src/app/core/api-mapping.ts) (the only file that knows the API format) |
| Change the fake back-end of the demo mode | `src/app/mock/` |
| Switch between demo mode and the real back-end | `src/environments/environment*.ts` (`useMockBackend`) |
| Configure nginx (front) | [`deploy/nginx.conf`](deploy/nginx.conf) |
| Automatic database failover | [`deploy/ha/`](deploy/ha) |

### Example: add a plushie

1. Put the photo in `public/images/peluches/my-plushie.jpg`.
2. Add a line at the end of `CATALOGUE` in `src/app/data/catalogue.ts`:

   ```ts
   p(192, 'my-plushie', 'My Plushie', '🧸', 'Bears', 2500, 10, '#f6d1a8', '25 cm', 'My description.'),
   ```
   (unique id, photo file name without `.jpg`, name, emoji, category, price in DA, stock, background colour, size, description)
3. In production: redeploy the website, then in **Admin** click **Import catalogue**: the plushie is
   created in the MariaDB database.

> The front-end finds the display information (photo, category, emoji) of a product from the
> database **by its name**, so every name must be unique.

---

## 6. Deploy on the infrastructure (Proxmox)

The full step-by-step guide is in [`infra/README.md`](infra/README.md). In short:

### a) The website (`front` container)

```powershell
npm run build       # production version: real back-end, fake back-end disabled
```

The result is in `dist/peluche-shop/browser/`. Copy its **content** into `/usr/share/nginx/html/`
of the `front` container, with the configuration `deploy/nginx.conf`, then `systemctl reload nginx`.

### b) The back-end (`app1`, `app2`, `app3` containers)

On each application server: systemd service `backend` on port 3000, configuration in
`/etc/backend.env`:

```ini
ASPNETCORE_URLS=http://0.0.0.0:3000
ConnectionStrings__MariaDb="Server=192.168.100.201;Port=3306;Database=online_shop;User=shop;Password=<password>;"
Jwt__Secret=<the same long secret on the 3 servers>
```

### c) The replicated database with automatic failover (`db1`, `db2`, `lb`)

Everything is in [`deploy/ha/`](deploy/ha):

| File | Role |
|---|---|
| `db-auto.sh` + `db-auto.service` | runs on db1 and db2: if the primary does not answer 3 times, the replica promotes itself; a database that comes back becomes a replica by itself |
| `db-agent.sh` + `db-agent.socket` | answers `up` to HAProxy only if the database accepts writes |
| `haproxy-db.cfg` | HAProxy port 3306 → always the primary database |
| `install-ha.sh` | installs everything from the Proxmox host (`bash install-ha.sh`) |

> ⚠️ The passwords in these scripts (`repl123`, `monitor123`, `shop123`…) are **demo passwords**
> for a local lab network. Change them for any other use.

---

## 7. The 4 tests of the assignment

| Test | How | Result |
|---|---|---|
| **Application server failure** | stop `app2` in Proxmox | HAProxy removes it in ~9 s, the site keeps working with app1 + app3; it comes back by itself when restarted |
| **Primary database failure** | stop the primary database | the replica promotes itself in ~13 s, writes keep working; the old primary becomes a replica when it comes back |
| **Load balancing** | *Admin → Servers → Send 30 test requests* | 10 / 10 / 10 between app1, app2, app3 |
| **Orders and stock after a failover** | order 2 Eevee, stop the primary database, order 1 more, restart the old primary | both orders kept, stock 12 → 10 → 9, identical on db1 and db2; the old primary comes back as a replica |

HAProxy statistics page: <http://192.168.100.201:8404/stats>

---

## 8. Repository content

```
src/app/
  core/          services (auth, cart, shop…), interceptors, guards,
                 api-mapping.ts (API ⇄ front-end translation)
  data/          catalogue.ts: the 191 plushies (display information)
  mock/          fake back-end of the demo mode (same API as the real one)
  pages/         catalogue, product-detail, login, cart, orders, admin
public/images/peluches/   plushie photos (+ LISEZMOI.txt: sources)
backend/         ASP.NET Core back-end
infra/           rebuild the Proxmox infrastructure
deploy/          nginx.conf + ha/ (automatic database failover)
kit-backend/     SQL schema, test data and guide given to the back-end team
docs/            screenshots and extra documentation
API.md / API.pdf initial API contract
```

---

## 9. Credits and limits

- The plushie photos come from official or specialised shops (HoYoverse, Riot Games, Blizzard,
  Youtooz, WEBTOON, Gund, Wild Republic, Pokémon Center via ichiba-japan…): see
  [`public/images/peluches/LISEZMOI.txt`](public/images/peluches/LISEZMOI.txt). They are protected
  works, used **only** for this non-commercial university project.
- Known limits: database failover in ~13 s (professional tools such as Galera or MaxScale do
  better), risk of *split-brain* if the network between db1 and db2 is cut, asynchronous
  replication, a single HAProxy and a single Proxmox host.
