# Sturzbiber-mobile-game

Handyspiel der Brauerei Sturzbiber.

## Branches

- `dev`: Hier wird gearbeitet. Kann unfertig sein.
- `production`: Diese Fassung sehen die Nutzer. Sie wird nur aus `dev` übernommen, nie direkt bearbeitet.

Bei jedem Push auf einen der beiden Branches veröffentlicht GitHub Actions die Webseite neu (`.github/workflows/pages.yml`):

- `production`: https://github-fabianmuller.github.io/Sturzbiber-mobile-game/ (zeigt nur noch die Umzugsseite, gespielt wird unter https://mobile-game.sturzbiber.workers.dev)
- `dev`: https://github-fabianmuller.github.io/Sturzbiber-mobile-game/test/

Nötige Einstellungen: *Settings → Pages → Source* steht auf *GitHub Actions*, und unter *Settings → Environments → github-pages* sind `production` und `dev` erlaubt.

## Neue Fassung freigeben

1. Auf `dev` in `freigabe.js` einstellen, bis zu welchem Level Nutzer spielen dürfen.
2. Testen.
3. `dev` nach `production` übernehmen (mergen).

## Testen

Am Handy die Testseite unter `/test/` öffnen, am Rechner `index.html` direkt oder über localhost: Dann sind alle Level und die Testknöpfe da.

## Server für Bestenliste und Einladungen

Der Ordner `server/` läuft bei Cloudflare (`wrangler.jsonc`), die Datenbank beschreibt `server/schema.sql`. Es gibt zwei Fassungen mit je eigener Datenbank in der EU:

- Live: https://mobile-game.sturzbiber.workers.dev (Worker und Datenbank `mobile-game`)
- Test: https://sturzbiber-test.sturzbiber.workers.dev (Worker und Datenbank `sturzbiber-test`)

Cloudflare soll beide nach jedem Push selbst bauen (*Workers Builds*, im Worker unter *Settings → Builds*), Spiel und Server zusammen:

| Worker | Branch | Deploy command |
| --- | --- | --- |
| `sturzbiber-test` | `dev` | `npx wrangler deploy` |
| `mobile-game` | `production` | `npx wrangler deploy -c wrangler.live.jsonc` |

Builds für andere Branches bleiben aus. Solange ein Worker noch nicht verbunden ist, holt er die Spieldateien von GitHub Pages (Variable `QUELLE`). Das Repo darf erst privat werden, wenn beide verbunden sind und gebaut haben, denn dann schaltet GitHub die Seite dort ab.

Ohne persönlichen Einladungslink zeigt der Server nur einen Hinweis. Eingeladene mit Verwaltungsrecht erzeugen und sperren Links unter `/verwaltung`. Auf GitHub Pages ist `online.js` untätig, dort bleibt die Bestenliste auf dem Handy.

Ändert sich die Länge eines Levels oder kommt eines dazu, müssen `METER_BIS` und die erlaubten Level in `server/stand.js` mit.

## Merken für später

- **MAMPF-Ende:** Der Biber frisst den Wanderer (Staubwolke, satter Biber mit Hut, Rülpser). Mit Level 4 entwischt der Wanderer am Ende von Level 3 ins Boot, das MAMPF-Ende kommt dafür am Ende des letzten Levels wieder. Der Code bleibt in `index.html` bei `MAMPF_ENDE` erhalten.
