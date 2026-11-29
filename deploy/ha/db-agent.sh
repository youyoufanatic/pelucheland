#!/bin/bash
# Agent interrogé par HAProxy (port 3307) toutes les 2 secondes.
# Répond "up" si cette base accepte les écritures (principale), "down" sinon.
# HAProxy n'envoie donc les requêtes SQL qu'à la base principale.
SQL=$(command -v mysql || command -v mariadb)
ro=$($SQL -N -e "SELECT @@read_only" 2>/dev/null)
if [ "$ro" = "0" ]; then echo "up"; else echo "down"; fi
