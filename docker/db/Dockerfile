# Base MariaDB PelucheLand (db1 et db2) : réplication + bascule automatique
FROM mariadb:10.11
RUN apt-get update && apt-get install -y --no-install-recommends socat && rm -rf /var/lib/apt/lists/*
COPY docker/db/60-replication.cnf /etc/mysql/conf.d/60-replication.cnf
COPY docker/db/init/ /docker-entrypoint-initdb.d/
COPY backend/Data/Seed.sql /seed/Seed.sql
COPY deploy/ha/db-auto.sh deploy/ha/db-agent.sh /usr/local/bin/
COPY docker/db/start.sh /usr/local/bin/pelucheland-start.sh
RUN chmod 755 /usr/local/bin/db-auto.sh /usr/local/bin/db-agent.sh /usr/local/bin/pelucheland-start.sh
ENTRYPOINT ["/usr/local/bin/pelucheland-start.sh"]
CMD ["mariadbd"]
