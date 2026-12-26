# Sturzbiber-mobile-game

Handyspiel der Brauerei Sturzbiber.

## Branches

- `dev`: Hier wird gearbeitet. Kann unfertig sein.
- `production`: Diese Fassung sehen die Nutzer. Sie wird nur aus `dev` übernommen, nie direkt bearbeitet.

Bei jedem Push auf einen der beiden Branches veröffentlicht GitHub Actions die Webseite neu (`.github/workflows/pages.yml`):

- `production`: https://github-fabianmuller.github.io/Sturzbiber-mobile-game/
- `dev`: https://github-fabianmuller.github.io/Sturzbiber-mobile-game/test/

Nötige Einstellungen: *Settings → Pages → Source* steht auf *GitHub Actions*, und unter *Settings → Environments → github-pages* sind `production` und `dev` erlaubt.

## Neue Fassung freigeben

1. Auf `dev` in `freigabe.js` einstellen, bis zu welchem Level Nutzer spielen dürfen.
2. Testen.
3. `dev` nach `production` übernehmen (mergen).

## Testen

Am Handy die Testseite unter `/test/` öffnen, am Rechner `index.html` direkt oder über localhost: Dann sind alle Level und die Testknöpfe da.

## Merken für später

- **MAMPF-Ende:** Der Biber frisst den Wanderer (Staubwolke, satter Biber mit Hut, Rülpser). Mit Level 4 entwischt der Wanderer am Ende von Level 3 ins Boot, das MAMPF-Ende kommt dafür am Ende des letzten Levels wieder. Der Code bleibt in `index.html` bei `MAMPF_ENDE` erhalten.
