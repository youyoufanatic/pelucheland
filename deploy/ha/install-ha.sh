#!/bin/bash
# Installation de la bascule automatique de la base (à lancer sur l'hôte Proxmox, dans /root/ha).
# db1 = CT 103 (192.168.100.205), db2 = CT 104 (192.168.100.206), lb = CT 105, app1-3 = CT 100-102.
set -e
cd /root/ha

install_db() {
  ct=$1
  pct push $ct db-auto.sh /usr/local/bin/db-auto.sh --perms 755
  pct push $ct db-agent.sh /usr/local/bin/db-agent.sh --perms 755
  pct push $ct db-auto.service /etc/systemd/system/db-auto.service
  pct push $ct db-agent.socket /etc/systemd/system/db-agent.socket
  pct push $ct db-agent@.service /etc/systemd/system/db-agent@.service
  # Au démarrage, MariaDB est toujours en lecture seule : c'est db-auto qui décide du rôle.
  pct exec $ct -- bash -c "grep -q read_only /etc/mysql/mariadb.conf.d/60-replication.cnf || echo 'read_only     = 1' >> /etc/mysql/mariadb.conf.d/60-replication.cnf"
  pct exec $ct -- systemctl daemon-reload
  pct exec $ct -- systemctl enable --now db-agent.socket db-auto.service
}

echo "== 1. db1 est eteinte : db2 devient la principale"
pct exec 104 -- mysql -e "STOP SLAVE; RESET SLAVE ALL; SET GLOBAL read_only = 0;"
pct exec 104 -- mysql -e "CREATE USER IF NOT EXISTS 'monitor'@'192.168.100.%' IDENTIFIED BY 'monitor123';"

echo "== 2. Surveillance automatique sur db2"
install_db 104

echo "== 3. HAProxy : le port 3306 mene toujours a la base principale"
if ! pct exec 105 -- grep -q "listen mariadb" /etc/haproxy/haproxy.cfg; then
  pct push 105 haproxy-db.cfg /tmp/haproxy-db.cfg
  pct exec 105 -- bash -c "cat /tmp/haproxy-db.cfg >> /etc/haproxy/haproxy.cfg"
fi
pct exec 105 -- haproxy -c -q -f /etc/haproxy/haproxy.cfg
pct exec 105 -- systemctl restart haproxy

echo "== 4. Les serveurs d'application passent par HAProxy (192.168.100.201:3306)"
for ct in 100 101 102; do
  pct exec $ct -- sed -i 's/^ConnectionStrings__MariaDb=.*/ConnectionStrings__MariaDb="Server=192.168.100.201;Port=3306;Database=online_shop;User=shop;Password=shop123;Connection Timeout=5;"/' /etc/backend.env
  pct exec $ct -- systemctl restart backend
done

echo "== 5. db1 redemarre en lecture seule, puis devient replique de db2 toute seule"
if [ "$(pct status 103)" = "status: stopped" ]; then
  pct mount 103
  CNF=/var/lib/lxc/103/rootfs/etc/mysql/mariadb.conf.d/60-replication.cnf
  grep -q read_only $CNF || echo "read_only     = 1" >> $CNF
  pct unmount 103
  pct start 103
fi
for n in $(seq 1 30); do pct exec 103 -- mysql -e "SELECT 1" > /dev/null 2>&1 && break; sleep 2; done
install_db 103

echo "== INSTALLATION TERMINEE"
