# GambleSpaß

Web-Slot-Demo (Schwarz/Gold) mit Supabase-Backend für Accounts, Leaderboard, Chat und Daily Rewards.

## Live / Deploy

- Repo: `https://github.com/syphon161/gamble`
- Live: `https://gamble.syphon161.workers.dev`
- Push auf `main` deployed automatisch (Cloudflare).

## Projektstruktur

```text
.
├── index.html          # App-Markup
├── styles.css          # Styles
├── game.js             # Client-Logik/UI
├── supabase-config.js  # Supabase Client Config
├── assets/             # Bilder, Audio, Avatare
├── supabase/           # SQL-Setup/Migrationen (manuell in Supabase ausführen)
├── docs/               # Notizen, Reports, Changelog
├── tools/              # Lokale Helper-Skripte
└── tests/              # Playwright Tests
```

## Lokal starten

Einfach `index.html` öffnen oder einen lokalen Static-Server starten.

## Supabase

SQL-Dateien liegen in `supabase/` und werden bei Bedarf manuell im Supabase SQL Editor ausgeführt (Reihenfolge nach Dateiname/Version).

## Hinweis

Projekt als Demo/Spielprojekt. Keine Echtgeld-Auszahlungen.
