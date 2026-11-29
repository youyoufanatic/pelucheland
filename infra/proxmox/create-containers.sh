#!/bin/bash
# =====================================================================
#  Crée les 7 conteneurs LXC du projet sur un hôte Proxmox VE (à lancer dans le Shell de Proxmox).
#  Adapter les 3 variables ci-dessous à VOTRE réseau.
# =====================================================================
set -e
NET=192.168.100          # les 3 premiers nombres de votre réseau local
GW=192.168.100.1         # passerelle (votre box)
TEMPLATE=$(pveam list local | awk '/debian-12-standard/ {print $1; exit}')

if [ -z "$TEMPLATE" ]; then
  echo "Téléchargement du modèle Debian 12…"
  pveam update
  pveam download local "$(pveam available --section system | awk '/debian-12-standard/ {print $2; exit}')"
  TEMPLATE=$(pveam list local | awk '/debian-12-standard/ {print $1; exit}')
fi

#      ID  nom    IP   mémoire(Mo)
create() {
  pct create "$1" "$TEMPLATE" --hostname "$2" --cores 1 --memory "$4" --swap 512 \
    --rootfs local-lvm:8 --net0 "name=eth0,bridge=vmbr0,ip=$NET.$3/24,gw=$GW" \
    --nameserver "$GW" --unprivileged 1 --features nesting=1 --onboot 1 --start 1
  echo "CT $1 ($2) créé : $NET.$3"
}

create 100 app1  202 2048   # 2 Go : la compilation .NET en a besoin (1 Go suffit ensuite)
create 101 app2  203 1024
create 102 app3  204 1024
create 103 db1   205 1024
create 104 db2   206 1024
create 105 lb    201 512
create 106 front 207 512

pct list
