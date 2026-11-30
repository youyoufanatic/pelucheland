# Reconstruire l'infrastructure sur Proxmox, de zéro

Ce guide reconstruit **exactement** l'architecture du projet sur un hôte **Proxmox VE** (testé avec
Proxmox VE 9 dans VirtualBox). Une fois l'infrastructure en place, les 3 tests du sujet sont
décrits dans [`../TESTS.md`](../TESTS.md).

> Pas de serveur ? Proxmox s'installe aussi dans **VirtualBox** sur un PC (c'est ce qui a été fait
> pour ce projet) : ISO sur <https://www.proxmox.com/en/downloads>, VM avec 2 cœurs, 6 Go de RAM,
> 64 Go de disque et une carte réseau en **accès par pont** (bridged).

| CT | Nom | IP | Rôle | Fichiers |
|---|---|---|---|---|
| 100-102 | app1, app2, app3 | .202 / .203 / .204 | backend .NET (port 3000) | [`app/`](app) + [`../backend/`](../backend) |
| 103-104 | db1, db2 | .205 / .206 | MariaDB répliquée + bascule automatique | [`db/`](db) + [`../deploy/ha/`](../deploy/ha) |
| 105 | lb | .201 | HAProxy : HTTP :80, stats :8404, SQL :3306 | [`lb/haproxy.cfg`](lb/haproxy.cfg) |
| 106 | front | .207 | nginx : le site Angular | [`../deploy/nginx.conf`](../deploy/nginx.conf) |

> Les adresses `192.168.100.x` sont celles du réseau du projet. Si votre réseau est différent
> (ex. `192.168.1.x`), remplacez-les partout (`create-containers.sh`, `haproxy.cfg`,
> `backend.env`, `create-db.sql`, `deploy/nginx.conf`, `deploy/ha/db-auto.sh`).

Dans tout ce guide, **« Shell de Proxmox »** = interface web → nœud `pve` → **Shell**, et
**« console de appX »** = clic sur le conteneur → **Console**. Collez **un bloc à la fois**.

---

## Étape 0 — Récupérer le dépôt sur l'hôte Proxmox

Shell de Proxmox :

```bash
apt install -y git
git clone https://github.com/youyoufanatic/pelucheland.git /root/pelucheland
```

## Étape 1 — Créer les 7 conteneurs

```bash
bash /root/pelucheland/infra/proxmox/create-containers.sh
```

Puis, pour copier le dépôt dans chaque conteneur (plus simple que de le recloner partout) :

```bash
cd /root && tar czf pelucheland.tgz pelucheland
for ct in 100 101 102 103 104 105 106; do pct push $ct /root/pelucheland.tgz /root/pelucheland.tgz && pct exec $ct -- tar xzf /root/pelucheland.tgz -C /root; done
```

## Étape 2 — La base de données (db1 puis db2)

**Console de db1 :**

```bash
apt update && apt install -y mariadb-server
cp /root/pelucheland/infra/db/60-replication-db1.cnf /etc/mysql/mariadb.conf.d/60-replication.cnf
systemctl restart mariadb
mysql < /root/pelucheland/infra/db/create-db.sql
mysql online_shop < /root/pelucheland/backend/Data/Seed.sql
```

**Console de db2 :**

```bash
apt update && apt install -y mariadb-server
cp /root/pelucheland/infra/db/60-replication-db2.cnf /etc/mysql/mariadb.conf.d/60-replication.cnf
systemctl restart mariadb
```

**Shell de Proxmox — bascule automatique** (installe `db-auto` et l'agent HAProxy sur db1 et db2) :

```bash
cd /root/pelucheland/deploy/ha
for ct in 103 104; do
  pct push $ct db-auto.sh /usr/local/bin/db-auto.sh --perms 755
  pct push $ct db-agent.sh /usr/local/bin/db-agent.sh --perms 755
  pct push $ct db-auto.service /etc/systemd/system/db-auto.service
  pct push $ct db-agent.socket /etc/systemd/system/db-agent.socket
  pct push $ct db-agent@.service /etc/systemd/system/db-agent@.service
  pct exec $ct -- systemctl daemon-reload
  pct exec $ct -- systemctl enable --now db-agent.socket db-auto.service
done
```

Au bout de ~10 s, db1 devient **principale** et db2 sa **réplique**, toutes seules. Vérifier :

```bash
for ct in 103 104; do pct exec $ct -- mysql -N -e "SELECT @@hostname, @@read_only"; done
pct exec 104 -- mysql -e "SHOW SLAVE STATUS\G" | grep -E "Running:"
```

Attendu : `db1 0` (principale), `db2 1` (réplique) et `Slave_IO_Running: Yes` / `Slave_SQL_Running: Yes`.

## Étape 3 — Le load balancer (lb)

**Console de lb :**

```bash
apt update && apt install -y haproxy curl
cp /root/pelucheland/infra/lb/haproxy.cfg /etc/haproxy/haproxy.cfg
haproxy -c -f /etc/haproxy/haproxy.cfg && systemctl restart haproxy
```

## Étape 4 — Les 3 serveurs d'application

**Console de app1, puis app2, puis app3** (5 à 10 minutes chacun : téléchargement de .NET + compilation) :

```bash
bash /root/pelucheland/infra/app/install-backend.sh
```

Attendu à la fin : `Backend : HTTP 401`. Le compte `admin / admin` est créé tout seul.

## Étape 5 — Le site (front)

Le site se compile sur un PC avec Node.js (`npm install` puis `npm run build`), puis on copie le
**contenu** de `dist/peluche-shop/browser/` dans le conteneur. Depuis le PC, le plus simple est de
compiler puis d'envoyer l'archive sur l'hôte Proxmox (WinSCP, clé USB…), ou de compiler directement
dans le conteneur :

**Console de front :**

```bash
apt update && apt install -y nginx curl nodejs npm
cd /root/pelucheland && npm install && npx ng build
rm -rf /usr/share/nginx/html/* && cp -r dist/peluche-shop/browser/* /usr/share/nginx/html/
cp deploy/nginx.conf /etc/nginx/sites-available/pelucheland
rm -f /etc/nginx/sites-enabled/default && ln -sf /etc/nginx/sites-available/pelucheland /etc/nginx/sites-enabled/
nginx -t && systemctl reload nginx
```

> Si `npm` de Debian est trop ancien pour Angular 22, installez Node.js 22 depuis
> <https://nodejs.org> (ou compilez sur votre PC).

## Étape 6 — Remplir la base et vérifier

1. Ouvrir <http://192.168.100.207> → se connecter `admin` / `admin`.
2. **Administration** → **Importer le catalogue** : les 191 peluches sont créées dans la base.
3. Stats HAProxy : <http://192.168.100.201:8404/stats> (app1-3 et la base principale en vert).
4. Faire les 3 tests : [`../TESTS.md`](../TESTS.md).

---

## Dépannage rapide

| Symptôme | Cause probable | Commande utile |
|---|---|---|
| Connexion `admin` refusée | le compte n'a pas encore été créé (base pas prête) | `journalctl -u backend -n 30` sur app1 ; attendre 1 min ou `systemctl restart backend` |
| Erreur 500 à la commande | ancien backend sans le correctif `@Id` | réinstaller avec `install-backend.sh` (dossier `backend/` de ce dépôt) |
| Tout le site en erreur | aucune base principale | `pct exec 103 -- journalctl -u db-auto -n 20` |
| app2 « DOWN » dans les stats | backend arrêté | `pct exec 101 -- systemctl status backend` |
| `apt` n'arrive pas à télécharger | DNS du conteneur | `echo "nameserver 192.168.100.1" > /etc/resolv.conf` |
