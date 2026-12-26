#!/bin/sh
# Legt nur das Spiel selbst nach dist/. Server, Grafikquellen und Anleitung kommen nicht auf die Webseite.
# Aufruf: bauen.sh test (wrangler.jsonc) oder bauen.sh live (wrangler.live.jsonc)
set -e
cd "$(dirname "$0")/.."

# Cloudflare nennt beim Bauen den Branch. Passt er nicht zur Fassung, bricht der Bau ab,
# damit das Live-Spiel nie mit der Testdatenbank läuft und umgekehrt.
case "$1" in
  live) branch=production ;;
  test) branch=dev ;;
  *) echo "Bitte live oder test angeben." >&2; exit 1 ;;
esac
if [ -n "$WORKERS_CI_BRANCH" ] && [ "$WORKERS_CI_BRANCH" != "$branch" ]; then
  echo "Die Fassung $1 wird nur aus $branch gebaut, nicht aus $WORKERS_CI_BRANCH. Stimmt der Deploy command?" >&2
  exit 1
fi

rm -rf dist
mkdir dist
cp -r index.html *.js manifest.webmanifest assets dist/

if [ "$1" = test ]; then
  sed -i.alt 's#<title>Sturzbiber</title>#<title>Sturzbiber Test</title>#' dist/index.html
  sed -i.alt -e 's#"name": "Sturzbiber"#"name": "Sturzbiber Test"#' -e 's#"short_name": "Sturzbiber"#"short_name": "Biber Test"#' dist/manifest.webmanifest
  rm dist/*.alt
fi
