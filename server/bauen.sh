#!/bin/sh
# Legt nur das Spiel selbst nach dist/. Server, Grafikquellen und Anleitung kommen nicht auf die Webseite.
set -e
cd "$(dirname "$0")/.."
rm -rf dist
mkdir dist
cp -r index.html *.js manifest.webmanifest assets dist/
