#!/usr/bin/env bash
# Install (or refresh) the Apache vhost for this site and reload Apache
# if it changed. Run from inside the extracted site directory after
# placing its contents at /var/www/accessvector:
#
#   sudo ./deploy/deploy.sh
#
# Static-file changes don't require a reload — Apache reads them on every
# request, so simply replacing files under the document root is enough.
set -euo pipefail

cd "$(dirname "$0")/.."

if [[ $EUID -ne 0 ]]; then
  echo "error: run as root (e.g. sudo $0)" >&2
  exit 1
fi

VHOST_SRC="deploy/accessvector.conf"
VHOST_DST="/etc/apache2/sites-available/accessvector.conf"

if [[ ! -f $VHOST_DST ]] || ! cmp -s "$VHOST_SRC" "$VHOST_DST"; then
  echo "==> installing vhost and reloading apache"
  cp "$VHOST_SRC" "$VHOST_DST"
  apache2ctl configtest
  systemctl reload apache2
  echo "==> done ($(date -u +%FT%TZ))"
else
  echo "==> vhost unchanged; static files are served live, nothing to reload"
fi
