-- À exécuter sur db1 (la future principale), AVANT d'installer db2 :
--   mysql < create-db.sql
--   mysql online_shop < ../../backend/Data/Seed.sql
-- Les comptes sont ensuite recopiés automatiquement sur db2 par la réplication.
-- (mots de passe de démonstration : à changer hors TP)

CREATE DATABASE IF NOT EXISTS online_shop;

-- Compte utilisé par les serveurs d'application (via HAProxy, depuis le réseau local)
CREATE USER IF NOT EXISTS 'shop'@'192.168.100.%' IDENTIFIED BY 'shop123';
GRANT ALL ON online_shop.* TO 'shop'@'192.168.100.%';

-- Compte de réplication (une base recopie l'autre)
CREATE USER IF NOT EXISTS 'replicator'@'192.168.100.%' IDENTIFIED BY 'repl123';
GRANT REPLICATION SLAVE ON *.* TO 'replicator'@'192.168.100.%';

-- Compte de surveillance (db-auto vérifie si l'autre base est principale ou réplique)
CREATE USER IF NOT EXISTS 'monitor'@'192.168.100.%' IDENTIFIED BY 'monitor123';
