#!/bin/bash
# =====================================================================
#  Bascule AUTOMATIQUE de la base MariaDB (projet PelucheLand)
#  Ce script tourne en permanence sur db1 ET sur db2 (service db-auto).
#
#  Toutes les 2 secondes, il regarde :
#    - si MA base est en lecture seule (réplique) ou non (principale) ;
#    - si l'AUTRE base répond, et si elle est principale ou réplique.
#
#  Règles :
#    1. Je suis principale                        -> rien à faire.
#    2. Je suis réplique et l'autre est principale -> je la suis (réplication).
#    3. Je suis réplique et l'autre ne répond plus 3 fois de suite
#                                                 -> je deviens principale (BASCULE).
#    4. Les deux sont en lecture seule (redémarrage) :
#       celle qui n'était la réplique de personne redevient principale.
#
#  Au démarrage, MariaDB est TOUJOURS en lecture seule (read_only = 1 dans
#  60-replication.cnf) : une base qui revient d'une panne ne peut donc pas
#  accepter d'écritures avant que ce script ait décidé de son rôle.
# =====================================================================

ME=$(hostname -I | awk '{print $1}')
if [ "$ME" = "192.168.100.205" ]; then PEER=192.168.100.206; else PEER=192.168.100.205; fi
MAX_FAILS=3
fails=0
both_ro=0

log() { echo "$*"; }
local_ro() { mysql -N -e "SELECT @@read_only" 2>/dev/null; }
peer_ro() { mysql -h "$PEER" -u monitor -pmonitor123 --connect-timeout=2 -N -e "SELECT @@read_only" 2>/dev/null; }
master_host() { mysql -e "SHOW SLAVE STATUS\G" 2>/dev/null | awk '/Master_Host:/ {print $2}'; }

promote() {
  log "BASCULE : je deviens la base PRINCIPALE (j'accepte les ecritures)"
  mysql -e "STOP SLAVE; RESET SLAVE ALL; SET GLOBAL read_only = 0;"
}

follow() {
  log "Je deviens la REPLIQUE de $PEER"
  mysql -e "STOP SLAVE; CHANGE MASTER TO MASTER_HOST='$PEER', MASTER_USER='replicator', MASTER_PASSWORD='repl123', MASTER_USE_GTID=current_pos; START SLAVE;"
}

log "Demarrage de la surveillance : moi = $ME, l'autre base = $PEER"

while true; do
  me=$(local_ro)
  if [ -z "$me" ]; then sleep 2; continue; fi        # MariaDB locale pas encore prete
  peer=$(peer_ro)

  if [ "$me" = "0" ]; then                            # 1. je suis principale
    fails=0; both_ro=0

  elif [ -z "$peer" ]; then                           # 3. l'autre ne repond plus
    fails=$((fails + 1)); both_ro=0
    log "La base $PEER ne repond pas ($fails/$MAX_FAILS)"
    if [ "$fails" -ge "$MAX_FAILS" ]; then promote; fails=0; fi

  elif [ "$peer" = "0" ]; then                        # 2. l'autre est principale
    fails=0; both_ro=0
    if [ "$(master_host)" != "$PEER" ]; then follow; fi

  else                                                # 4. les deux en lecture seule
    fails=0; both_ro=$((both_ro + 1))
    if [ -z "$(master_host)" ]; then
      # Je n'etais la replique de personne : c'est moi l'ancienne principale.
      # En cas d'egalite (installation neuve), db1 passe en premier.
      if [ "$ME" = "192.168.100.205" ] || [ "$both_ro" -ge 5 ]; then promote; both_ro=0; fi
    fi
  fi
  sleep 2
done
