# Les 4 tests du sujet (sur Proxmox)

L'architecture tourne dans des conteneurs **LXC Proxmox** :

| CT | Nom | Adresse | Rôle |
|---|---|---|---|
| 106 | front | 192.168.100.207 | le site (nginx) |
| 105 | lb | 192.168.100.201 | HAProxy : HTTP :80, stats :8404, SQL :3306 |
| 100 / 101 / 102 | app1 / app2 / app3 | .202 / .203 / .204 | backend .NET (port 3000) |
| 103 / 104 | db1 / db2 | .205 / .206 | MariaDB répliquée, bascule automatique |

## Avant de commencer

- Être sur le **même réseau** que le serveur Proxmox (même box / Wi-Fi), ou avoir reconstruit
  l'infrastructure chez soi avec [`infra/README.md`](infra/README.md).
- Ouvrir côte à côte :
  - **le site** : <http://192.168.100.207> → se connecter `admin` / `admin` ;
  - **les stats HAProxy** : <http://192.168.100.201:8404/stats> ;
  - **Proxmox** : <https://192.168.100.200:8006> → nœud `pve` → **Shell** (pour les commandes).
- **Première utilisation seulement :** sur le site, **Administration** → **Importer le catalogue**.

Toutes les commandes ci-dessous se tapent dans le **Shell de Proxmox**.

---

## Test 1 — Répartition des requêtes (load balancing)

**Dans le site :** Administration → onglet **Serveurs** → **Envoyer 30 requêtes de test**.

✅ Attendu : `app1 10 · app2 10 · app3 10` (33 % chacun).

**En ligne de commande :**

```bash
for n in 1 2 3 4 5 6; do pct exec 106 -- curl -s -o /dev/null -D - http://localhost/api/products | grep -i served; done
```

✅ Attendu : `app1, app2, app3, app1, app2, app3` (à tour de rôle).

```bash
pct exec 105 -- curl -s "http://localhost:8404/stats;csv" | cut -d, -f1,2,8,18 | grep serveurs_app
```

→ colonne 3 = nombre de requêtes reçues par chaque serveur (à peu près égal).

---

## Test 2 — Panne d'un serveur d'application

Simuler la panne (coupure brute) :

```bash
pct stop 101
```

✅ Attendu en ~9 secondes :
- dans les stats, **app2 passe en rouge (DOWN)** ;
- le site **continue de marcher** : catalogue, panier, commande ;
- le test de répartition donne **app1 50 % · app3 50 %**.

Suivre en direct :

```bash
for s in 1 2 3 4 5; do pct exec 105 -- curl -s "http://localhost:8404/stats;csv" | grep -E "serveurs_app,app" | cut -d, -f2,18 | xargs; sleep 2; done
```

Remettre app2 :

```bash
pct start 101
```

✅ app2 repasse **vert** tout seul (~15 s : démarrage + 2 contrôles réussis) et reçoit à nouveau des requêtes.

---

## Test 3 — Panne de la base principale (bascule automatique)

**Qui est la principale ?** (`0` = principale, `1` = réplique)

```bash
for i in 103 104; do pct exec $i -- mysql -N -e "SELECT @@hostname, @@read_only"; done
```

Dans les stats, section **mariadb** : la principale est **UP**, la réplique **DOWN (agent)** (c'est normal :
HAProxy n'envoie le SQL qu'à la principale).

Supposons que **db1 (103)** est la principale. Simuler la panne et suivre la bascule :

```bash
pct stop 103; for s in $(seq 1 10); do echo "$(date +%T) db2 read_only=$(pct exec 104 -- mysql -N -e 'SELECT @@read_only') | $(pct exec 105 -- curl -s 'http://localhost:8404/stats;csv' | grep -E 'mariadb,db' | cut -d, -f2,18 | xargs)"; sleep 2; done
```

✅ Attendu : après ~15 s, `db2 read_only=0` et `db1,DOWN db2,UP`. Le journal de db2 l'explique :

```bash
pct exec 104 -- journalctl -u db-auto -n 5 --no-pager -o cat
```

```
La base 192.168.100.205 ne repond pas (1/3)
La base 192.168.100.205 ne repond pas (2/3)
La base 192.168.100.205 ne repond pas (3/3)
BASCULE : je deviens la base PRINCIPALE (j'accepte les ecritures)
```

Sur le site, **passer une commande** : elle est acceptée (db2 a pris le relais).

Rallumer db1 :

```bash
pct start 103; sleep 25; pct exec 103 -- journalctl -u db-auto -n 3 --no-pager -o cat
```

✅ Attendu : `Je deviens la REPLIQUE de 192.168.100.206` — db1 revient **en réplique** toute seule
et récupère les commandes passées pendant sa panne. Vérifier que les deux bases sont identiques :

```bash
for i in 103 104; do pct exec $i -- mysql online_shop -N -e "SELECT @@hostname, COUNT(*) FROM Orders"; done
```

→ même nombre de commandes sur les deux.

---

## Test 4 — Cohérence des commandes et du stock, même après une bascule

Commande pour lire le stock et les commandes sur les **deux** bases (Shell de Proxmox) :

```bash
for ct in 103 104; do pct exec $ct -- mysql -N online_shop -e "SELECT @@hostname, IF(@@read_only=0,'PRIMARY','REPLICA'), (SELECT StockQuantity FROM Products WHERE Name='Eevee Plush'), (SELECT COUNT(*) FROM Orders)"; done
```

1. Noter le stock de l'Eevee Plush (12) : identique sur db1 et db2.
2. Sur le site, commander **2 Eevee** → ORD-00001. Les deux bases affichent stock 10, 1 commande.
3. `pct stop 103` (la base principale). Après ~14 s, db2 devient PRIMARY, toujours stock 10, 1 commande.
4. Sur le site, commander **1 Eevee** → ORD-00002. db2 : stock 9, 2 commandes.
5. `pct start 103`. db1 revient en **REPLICA** de db2 et rattrape la commande : stock 9, 2 commandes
   sur les deux bases (`SHOW SLAVE STATUS` : Master_Host .206, Yes / Yes).

**Résultat obtenu :** aucune commande perdue, 12 − 2 − 1 = 9 sur les deux bases. Dans « Mes commandes »,
le client voit ORD-00001 et ORD-00002.

## Captures à mettre dans le rapport

1. Test 1 : la page Administration → Serveurs (10 / 10 / 10) et/ou les en-têtes `X-Served-By`.
2. Test 2 : la page stats avec app2 en rouge, puis le site qui fonctionne (commande passée).
3. Test 3 : la sortie de la boucle (db2 `read_only` passe de 1 à 0) + le journal `BASCULE`, puis
   le même nombre de commandes sur db1 et db2.

## Commandes utiles

| Je veux… | Commande (Shell de Proxmox) |
|---|---|
| Voir l'état des conteneurs | `pct list` |
| Logs du backend d'app1 | `pct exec 100 -- journalctl -u backend -n 30 --no-pager` |
| Logs de la bascule sur db1 | `pct exec 103 -- journalctl -u db-auto -n 20 --no-pager` |
| État de la réplication (sur la réplique) | `pct exec 104 -- mysql -e "SHOW SLAVE STATUS\G" \| grep -E "Master_Host\|Running:"` |
| Ouvrir MariaDB | `pct exec 103 -- mysql online_shop` |
