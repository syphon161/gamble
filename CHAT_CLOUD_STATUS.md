# GambleSpaß Chat / Cloud – Diagnose & Fix

## Tatsächliche Architektur (vorhanden)
- **Frontend/Hosting:** statische Seite (Cloudflare Static Assets via `wrangler.jsonc`), kein Cloudflare Worker-Chat, keine WebSockets, keine Durable Objects.
- **Chat/Accounts/DB:** Supabase (`supabase-config.js`) mit `@supabase/supabase-js` (CDN) und anonymer Auth.
- **Chat-Speicher:** Tabelle `public.chat_messages` (Polling alle 4s im Chat-Modal, Hintergrund-Polling alle 10s für Badges/Sync).
- **Moderation:** RLS/Policies + RPC/Trigger (SQL v4/v11/v12).

## Gefundene Code-Ursache(n)
1. **Fehlende Funktion `startChatBackgroundPolling()`** (wurde aufgerufen, aber nicht definiert) → `cloudBoot()` konnte mit Runtime-Fehler abbrechen.
2. **Fehlerbehandlung zu hart:** bei Auth-Fehler wurde Cloud dauerhaft als deaktiviert markiert, kein Reconnect/Retry.
3. **Kein sichtbarer Verbindungsstatus/Retry im Chat-UI** bei Verbindungsproblemen.

## Umgesetzte Fixes (bestehende Architektur)
- `startChatBackgroundPolling()` implementiert (Hintergrund-Sync, kein manueller Reload nötig).
- Cloud-Connect robuster: `ensureConnected()` + Reconnect mit Backoff, keine dauerhafte Deaktivierung bei transienten Fehlern.
- Chat lädt bei Bedarf automatisch neu/verbindet neu (`loadChatMessages()` triggert Reconnect).
- Chat-UI zeigt Verbindungsstatus + **Retry**-Button.
- Senden versucht bei Offline-Status automatisch Reconnect.
- Doppelte Anzeige wird vermieden (Render-Signatur + ID-basierte Verarbeitung).

## Wenn weiterhin „Cloud nicht verbunden“ erscheint
Dann ist die Ursache wahrscheinlich **Supabase-Konfiguration/Dashboard**, nicht der Frontend-Code:

1. **Supabase Projekt erreichbar?** URL/Key in `supabase-config.js` korrekt.
2. **Anonymous Auth aktiviert?** Supabase Dashboard → Authentication → Providers → Anonymous Sign-Ins aktivieren.
3. **Tabellen/RLS vorhanden?** `chat_messages`, `profiles`, `chat_timeouts` + Policies (SQL-Setup v1/v2/v4/v11).
4. **Browser-Netzwerk/CDN:** `cdn.jsdelivr.net` darf `@supabase/supabase-js` laden (sonst kein SDK).
5. **Fehlermeldung im Chat beachten:** Der konkrete Fehler wird jetzt im Chat/Status angezeigt (z. B. anon auth disabled / policy / network).

## Verifikation
- `node --check game.js` OK
- `node --test tests/game.logic.test.js` OK (6/6)