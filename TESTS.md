# Faire les 3 tests du sujet depuis son PC (Docker)

Ce guide lance **toute l'architecture du projet sur un seul PC**, avec Docker :

```
front (nginx) ─► lb (HAProxy) ─► app1 / app2 / app3 (backend .NET)
                 lb :3306      ─► db1 / db2 (MariaDB répliquée, bascule automatique)
```

C'est la même architecture que sur Proxmox (voir [`infra/README.md`](infra/README.md)), mais chaque
machine est un **conteneur Docker** au lieu d'un conteneur Proxmox.

---

## 1. Installer Docker (une seule fois)

- **Windows / Mac** : installer **Docker Desktop** → <https://www.docker.com/products/docker-desktop/>
  (sous Windows, accepter l'installation de WSL 2 si elle est proposée, puis redémarrer).
- **Linux** : `curl -fsSL https://get.docker.com | sh`

Lancer Docker Desktop, attendre qu'il soit prêt (baleine verte), puis vérifier dans PowerShell :

```powershell
docker --version
docker compose version
```

Il faut environ **4 Go de RAM libres** et **5 Go d'espace disque**.

## 2. Récupérer le projet

```powershell
git clone https://github.com/youyoufanatic/pelucheland.git
cd pelucheland
```

## 3. Tout démarrer

```powershell
docker compose up -d --build
```

La **première fois**, Docker télécharge et compile tout : **5 à 10 minutes**. Les fois suivantes :
quelques secondes.

Vérifier que les 7 conteneurs tournent :

```powershell
docker compose ps
```

Attendre ~1 minute (les bases choisissent leur rôle, le compte admin est créé), puis :

| Quoi | Adresse |
|---|---|
| **Le site** | <http://localhost:8080> → se connecter `admin` / `admin` |
| **Stats HAProxy** | <http://localhost:8404/stats> |

**Première utilisation :** sur le site, aller dans **Administration** → **Importer le catalogue**
(crée les 191 peluches dans la base). À faire une seule fois.

---

## 4. Test 1 — Répartition des requêtes (load balancing)

**Dans le site :** Administration → onglet **Serveurs** → **Envoyer 30 requêtes de test**.

✅ Attendu : `app1 10 · app2 10 · app3 10` (33 % chacun).

**En ligne de commande :**

```powershell
1..6 | ForEach-Object { (Invoke-WebRequest http://localhost:8080/api/products -SkipHttpErrorCheck).Headers['X-Served-By'] }
```

✅ Attendu : `app1 app2 app3 app1 app2 app3` (à tour de rôle).

> Sous Windows PowerShell 5 (sans `-SkipHttpErrorCheck`), utilisez simplement le bouton de la page Administration.

## 5. Test 2 — Panne d'un serveur d'application

Ouvrir <http://localhost:8404/stats> à côté, puis :

```powershell
docker compose stop app2
```

✅ Attendu en quelques secondes :
- dans les stats, **app2 passe en rouge (DOWN)** ;
- le site **continue de marcher** (catalogue, panier, commande) ;
- le test de répartition donne **app1 50 % · app3 50 %**.

Remettre app2 :

```powershell
docker compose start app2
```

✅ app2 repasse **vert** tout seul (~10 s) et reçoit à nouveau des requêtes.

## 6. Test 3 — Panne de la base principale (bascule automatique)

Qui est la principale ? Dans les stats, section **mariadb** : la base **UP** est la principale,
l'autre est **DOWN (agent)** = réplique (c'est normal).

```powershell
docker compose exec db1 mariadb -uroot -prootpass -N -e "SELECT @@hostname, @@read_only"
docker compose exec db2 mariadb -uroot -prootpass -N -e "SELECT @@hostname, @@read_only"
```

`read_only = 0` → principale ; `1` → réplique. Supposons que **db1** est la principale :

```powershell
docker compose stop db1
docker compose logs -f db2
```

✅ Attendu dans les logs de db2 (Ctrl+C pour quitter) :

```
La base db1 ne repond pas (1/3)
La base db1 ne repond pas (2/3)
La base db1 ne repond pas (3/3)
BASCULE : je deviens la base PRINCIPALE (j'accepte les ecritures)
```

Puis, sur le site, **passer une commande** : elle est acceptée (la base db2 a pris le relais
en ~15 s, et HAProxy envoie maintenant le SQL vers db2).

Rallumer db1 :

```powershell
docker compose start db1
docker compose logs db1 | Select-String "REPLIQUE"
```

✅ Attendu : `Je deviens la REPLIQUE de db2` — db1 revient **en réplique** toute seule et récupère
les commandes passées pendant sa panne. Vérifier :

```powershell
docker compose exec db1 mariadb -uroot -prootpass online_shop -e "SELECT COUNT(*) AS commandes FROM Orders"
docker compose exec db2 mariadb -uroot -prootpass online_shop -e "SELECT COUNT(*) AS commandes FROM Orders"
```

→ même nombre sur les deux bases.

---

## 7. Commandes utiles

| Je veux… | Commande |
|---|---|
| Voir l'état des conteneurs | `docker compose ps` |
| Voir les logs d'un service | `docker compose logs -f app1` (ou `db1`, `lb`…) |
| Arrêter tout (en gardant les données) | `docker compose stop` |
| Relancer | `docker compose start` |
| Reconstruire après une modification du code | `docker compose up -d --build` |
| **Tout effacer** (conteneurs + base) pour repartir de zéro | `docker compose down -v` |
| Ouvrir MariaDB | `docker compose exec db1 mariadb -uroot -prootpass online_shop` |

## 8. Problèmes fréquents

| Symptôme | Solution |
|---|---|
| `admin / admin` refusé juste après le démarrage | attendre 1 minute (la base choisit sa principale) puis réessayer |
| Port 8080 ou 8404 déjà utilisé | changer `"8080:80"` en `"8081:80"` dans `docker-compose.yml` |
| Erreur bizarre au démarrage d'une base (`\r: command not found`) | le dépôt a été cloné avec des fins de ligne Windows : `git config --global core.autocrlf input`, recloner |
| Tout repartir de zéro | `docker compose down -v` puis `docker compose up -d --build` |
