#!/bin/sh
set -e

cat > /usr/share/nginx/html/env.js <<EOF
window.__env = {
  TMDB_API_KEY: '${TMDB_API_KEY}'
};
EOF

exec "$@"
