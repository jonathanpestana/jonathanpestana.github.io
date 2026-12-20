#!/usr/bin/env bash
# Start the already compiled site on this machine. No installs or network needed.
set -eu
cd "$(dirname "$0")"
url='http://127.0.0.1:4173/'
if curl --max-time 2 -fsS "$url" 2>/dev/null | grep -q 'Jonathan Pestana'; then
  echo "JP OS já está ativo em $url"
  exit 0
fi
echo "Acesse $url"
if command -v node >/dev/null; then
  exec node serve.mjs
elif [ -x /usr/lib/chatgpt/resources/node ]; then
  exec /usr/lib/chatgpt/resources/node serve.mjs
else
  exec python3 -m http.server 4173 --bind 127.0.0.1 --directory dist
fi
