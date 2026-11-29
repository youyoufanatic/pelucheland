#!/bin/bash
# =====================================================================
#  Installe le backend sur UN serveur d'application (à lancer DANS app1, puis app2, puis app3).
#  Prérequis : ce dépôt cloné dans /root/pelucheland  (apt install -y git ; git clone …)
# =====================================================================
set -e
REPO=/root/pelucheland

systemctl disable --now app 2>/dev/null || true        # ancien serveur de test, s'il existe
apt-get update && apt-get install -y curl libicu72

# .NET 10 (SDK, pour compiler)
if [ ! -x /opt/dotnet/dotnet ]; then
  curl -sSL https://dot.net/v1/dotnet-install.sh -o /root/dotnet-install.sh
  bash /root/dotnet-install.sh --channel 10.0 --install-dir /opt/dotnet
  ln -sf /opt/dotnet/dotnet /usr/local/bin/dotnet
fi

# Compilation du backend (dossier backend/ du dépôt, avec les correctifs)
export HOME=/root DOTNET_ROOT=/opt/dotnet DOTNET_CLI_TELEMETRY_OPTOUT=1
cd "$REPO/backend" && dotnet publish -c Release -o /opt/backend

# Configuration + service
[ -f /etc/backend.env ] || cp "$REPO/infra/app/backend.env.example" /etc/backend.env
cp "$REPO/infra/app/backend.service" /etc/systemd/system/backend.service
systemctl daemon-reload
systemctl enable --now backend
sleep 5
curl -s -o /dev/null -w "Backend : HTTP %{http_code} (401 = vivant, il faut être connecté)\n" http://localhost:3000/api/products
