#!/bin/bash
# Exécuté UNE SEULE FOIS, au tout premier démarrage de db1 et de db2 (volume vide).
# Les deux bases reçoivent exactement la même chose, sans l'écrire dans le journal de
# réplication (sql_log_bin = 0) : elles partent donc identiques.
set -e
{
  echo "SET SESSION sql_log_bin = 0;"
  echo "CREATE DATABASE IF NOT EXISTS online_shop;"
  echo "CREATE USER IF NOT EXISTS 'shop'@'%' IDENTIFIED BY 'shop123';"
  echo "GRANT ALL ON online_shop.* TO 'shop'@'%';"
  echo "CREATE USER IF NOT EXISTS 'replicator'@'%' IDENTIFIED BY '${REPL_PASSWORD:-repl123}';"
  echo "GRANT REPLICATION SLAVE ON *.* TO 'replicator'@'%';"
  echo "CREATE USER IF NOT EXISTS 'monitor'@'%' IDENTIFIED BY '${MONITOR_PASSWORD:-monitor123}';"
  echo "USE online_shop;"
  cat /seed/Seed.sql
} | mariadb -uroot -p"$MARIADB_ROOT_PASSWORD"
touch /var/lib/mysql/.pelucheland-fresh   # repère : 1er démarrage → effacer le journal binaire une fois prêt
