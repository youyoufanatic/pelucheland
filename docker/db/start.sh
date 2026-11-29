#!/bin/bash
# Démarre MariaDB (entrypoint officiel) + l'agent HAProxy (port 3307) + la surveillance db-auto.
# Ces deux derniers ne démarrent qu'une fois le VRAI serveur prêt (pas le serveur temporaire
# d'initialisation, qui n'écoute pas sur le réseau).
export MYSQL_PWD="$MARIADB_ROOT_PASSWORD"   # pour le client mariadb local de db-auto / db-agent
(
  until (exec 3<>/dev/tcp/127.0.0.1/3306) 2>/dev/null; do sleep 1; done
  sleep 2
  if [ -f /var/lib/mysql/.pelucheland-fresh ]; then
    # 1er démarrage : on repart d'un journal binaire vide sur les deux bases (positions GTID identiques)
    mariadb -uroot -e "RESET MASTER;" && rm -f /var/lib/mysql/.pelucheland-fresh
  fi
  socat TCP-LISTEN:3307,reuseaddr,fork EXEC:/usr/local/bin/db-agent.sh &
  exec /usr/local/bin/db-auto.sh
) &
unset MYSQL_PWD
exec docker-entrypoint.sh "$@"
