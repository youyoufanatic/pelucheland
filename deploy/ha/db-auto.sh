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

# Réglages : par défaut ceux du projet (Proxmox, 192.168.100.205/206) ; modifiables par variables d'environnement.
#   SELF / PEER         : adresse (ou nom) de cette base et de l'autre base
#   FIRST_PRIMARY       : la base qui devient principale en cas d'égalité (installation neuve)
#   MONITOR_USER / _PASSWORD, REPL_USER / _PASSWORD : comptes MariaDB utilisés
#   (pour la base locale, le client lit MYSQL_PWD si l'accès root par socket n'est pas possible)
ME=${SELF:-$(hostname -I | awk '{print $1}')}
if [ -z "$PEER" ]; then
  if [ "$ME" = "192.168.100.205" ]; then PEER=192.168.100.206; else PEER=192.168.100.205; fi
fi
FIRST_PRIMARY=${FIRST_PRIMARY:-192.168.100.205}
MONITOR_USER=${MONITOR_USER:-monitor}; MONITOR_PASSWORD=${MONITOR_PASSWORD:-monitor123}
REPL_USER=${REPL_USER:-replicator}; REPL_PASSWORD=${REPL_PASSWORD:-repl123}
SQL=$(command -v mysql || command -v mariadb)
MAX_FAILS=3
fails=0
both_ro=0

log() { echo "$*"; }
local_ro() { $SQL -N -e "SELECT @@read_only" 2>/dev/null; }
peer_ro() { MYSQL_PWD= $SQL -h "$PEER" -u "$MONITOR_USER" -p"$MONITOR_PASSWORD" --connect-timeout=2 -N -e "SELECT @@read_only" 2>/dev/null; }
master_host() { $SQL -e "SHOW SLAVE STATUS\G" 2>/dev/null | awk '/Master_Host:/ {print $2}'; }

promote() {
  log "BASCULE : je deviens la base PRINCIPALE (j'accepte les ecritures)"
  $SQL -e "STOP SLAVE; RESET SLAVE ALL; SET GLOBAL read_only = 0;"
}

follow() {
  log "Je deviens la REPLIQUE de $PEER"
  $SQL -e "STOP SLAVE; CHANGE MASTER TO MASTER_HOST='$PEER', MASTER_USER='$REPL_USER', MASTER_PASSWORD='$REPL_PASSWORD', MASTER_USE_GTID=current_pos; START SLAVE;"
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
      if [ "$ME" = "$FIRST_PRIMARY" ] || [ "$both_ro" -ge 5 ]; then promote; both_ro=0; fi
    fi
  fi
  sleep 2
done
