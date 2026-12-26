-- Datenbank für Einladungen, Bestenliste und Spielstände. Mehr als das hier wird über Spieler nicht gespeichert.
CREATE TABLE IF NOT EXISTS personen (
  id INTEGER PRIMARY KEY,
  code TEXT NOT NULL UNIQUE,            -- steht im Einladungslink
  name TEXT NOT NULL,                   -- Spitzname
  admin INTEGER NOT NULL DEFAULT 0,     -- darf Einladungen verwalten
  gesperrt INTEGER NOT NULL DEFAULT 0,
  spielstand TEXT NOT NULL DEFAULT '{}',
  punkte INTEGER NOT NULL DEFAULT 0,    -- bester Lauf
  meter INTEGER NOT NULL DEFAULT 0,
  biere INTEGER NOT NULL DEFAULT 0,
  level INTEGER NOT NULL DEFAULT 0
);
