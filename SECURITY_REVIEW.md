# GambleSpaß – Sicherheitsreview / Hardening (v14)

## Zusammenfassung
Diese Prüfung bezieht sich auf die aktuelle Architektur (statisches Frontend auf Cloudflare, Supabase Auth/DB/RPC, anonyme Anmeldung). Es wurden praktische Sicherheitsverbesserungen umgesetzt, ohne bestehende Features absichtlich zu brechen.

## Gefundene Risiken
1. **Client-authoritative Spielökonomie (kritisch, Bestandsarchitektur)**
   - Kontostand/Spins/Statistiken wurden bisher vom Client berechnet und per `profiles.upsert` gespeichert.
   - Dadurch kann ein manipulierter Client unrealistische Werte schreiben (z. B. Balance/Spins).
2. **Privilege Escalation über Profilfelder**
   - Client konnte theoretisch Flags wie `admin/god/isHeadAdmin/luckMult` mitschicken.
3. **Unzureichende Server-Validierung bei normalen Spins**
   - Jackpot/XP/Daily sind serverseitig, normale Spin-Auszahlung jedoch nicht vollständig serverseitig.
4. **Replay-/Doppelaktions-Risiken**
   - Ohne Idempotenz können Aktionen doppelt ausgeführt werden (z. B. Rewards/Logs) bei Retry/Race.
5. **Admin-Aktionen ohne durchgängige Server-Autorisierung (vor Hardening)**
   - Kritische Aktionen müssen serverseitig geprüft und auditiert werden.
6. **Chat-Missbrauch / XSS / Spam**
   - Risiken: Spam, Injection in UI, unautorisierte Moderationsaktionen.

## Umgesetzte Maßnahmen

### Client (Frontend)
- `profileFromState()` sendet keine vertrauenswürdigen Admin-Flags mehr (`admin/god/isHeadAdmin/luckMult` werden nicht mehr als echte Rechte hochgeladen).
- Chat-Rendering bleibt escaped (`escapeHtml`) gegen XSS im Nachrichteninhalt.
- Clientseitiges Chat-Rate-Limit + bessere Fehlerbehandlung (Server bleibt maßgeblich).

### Server/DB (Supabase SQL v14 + vorherige v5-v13)
- **RLS/Ownership**: Profile nur eigener Benutzer (`auth.uid() = id`).
- **Profil-Hardening Trigger (`harden_profile_write`)**:
  - Clamping von numerischen Feldern (z. B. Balance/Spins/XP/Level).
  - Sanitisierung von `player_name`.
  - Erzwingt `admin/god/isHeadAdmin/luckMult` auf sichere Werte (kein Client-Privilege-Escalation).
- **Serverseitige Admin-Autorisierung** (v12):
  - `is_head_admin()` + Admin-RPCs (`admin_delete_chat_message`, `admin_timeout_user`, `admin_delete_account`, `admin_get_audit_log`).
- **Audit-Log** (v12):
  - `admin_audit_log` für kritische Admin-Aktionen.
- **Idempotenz / Replay-Schutz**:
  - `xp_events` Unique (v8) gegen doppelte XP-Vergabe pro Spin.
  - `daily_reward_state` + serverseitige Tagesprüfung (v9).
  - Jackpot-Roll-Guard + serverseitige RPC (v5).
  - `coin_transactions` Ledger + `apply_coin_transaction()` (v14) für idempotente Coin-Gutschriften.
  - `spin_logs` Unique Index `(user_id, spin_seq)` empfohlen/gesetzt (v14).
- **Chat-Hardening** (v11):
  - Serverseitige RLS/Policies, Timeout-Prüfung, Rate-Limit-Trigger, Inhaltsbegrenzung/Sanitizing.
- **Settings/Admin-Settings** (v13):
  - Schreibzugriff nur über Head-Admin-RPC.

## Noch offene Architektur-Risiken (ehrlich)
- **Normale Slot-Spins sind noch nicht vollständig server-authoritative.**
  - Das bedeutet: visuelles Spiel läuft weiter, aber Economy-Manipulation ist auf DB-Ebene nur teilweise begrenzt.
- **Vollständige Lösung (Breaking Change, empfohlen):**
  1. Spin-Start/Ergebnis serverseitig per RPC (`start_spin`/`resolve_spin`) berechnen.
  2. Balance nur über serverseitige Transaktionen ändern (kein direktes client `upsert balance`).
  3. Client nur noch Animation/Anzeige des serverseitigen Ergebnisses.

## Fehlerbehandlung / Betrieb
- RPCs geben strukturierte Fehler/Status zurück (`ok`, `duplicate`, reason).
- Client zeigt bei fehlenden SQL-Setups verständliche Fallback-Meldungen.
- Kritische Admin-Fehler werden geloggt (Audit + Console).

## SQL-Dateien / Reihenfolge
Im Repo vorhanden: `supabase_setup.sql`, `supabase_setup_v2_chat_profiles.sql`, `supabase_setup_v4_chat_moderation.sql`.

Lokal (Downloads, vom User auszuführen): v5–v14 (`supabase_setup_v5_jackpots.sql` bis `supabase_setup_v14_security_hardening.sql`).

Empfohlene Reihenfolge: v1/v2/v4/v5/v6/v7/v8/v9/v10/v11/v12/v13/v14.