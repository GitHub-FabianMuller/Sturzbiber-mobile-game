# Grafik-Quelle

Erzeugt die Bilder in `assets/`. Braucht Python mit Playwright und Pillow.

    cd grafik-quelle
    python3 build_sprites.py ../assets

Die Bilder für Level 4 (`wasser.webp`, `wasser.js`, `bau.webp`) brauchen Node mit Playwright:

    node build_wasser.js ../assets

Das Spiel selbst braucht diesen Ordner nicht.
