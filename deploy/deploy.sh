#!/usr/bin/env bash
# Pull the latest main and, if the vhost has changed, reinstall it and
# reload Apache. Static-file changes don't require a reload — Apache reads
# them on every request.
#
# Usage:  sudo ./deploy/deploy.sh
set -euo pipefail

cd "$(dirname "$0")/.."

if [[ $EUID -ne 0 ]]; then
  echo "error: run as root (e.g. sudo $0)" >&2
  exit 1
fi

echo "==> git pull"
git pull --ff-only

VHOST_SRC="deploy/accessvector.conf"
VHOST_DST="/etc/apache2/sites-available/accessvector.conf"

if [[ ! -f $VHOST_DST ]] || ! cmp -s "$VHOST_SRC" "$VHOST_DST"; then
  echo "==> installing vhost and reloading apache"
  cp "$VHOST_SRC" "$VHOST_DST"
  apache2ctl configtest
  systemctl reload apache2
fi

echo "==> deployed $(git rev-parse --short HEAD)"
