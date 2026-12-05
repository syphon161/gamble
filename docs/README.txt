GambleSpaß Web Edition v16 — REAL ART
=====================================

START
1. ZIP vollständig entpacken.
2. START_GambleSpass_Web.bat doppelklicken.
3. Beim ersten Start lädt das Setup das echte Slot-Sprite-Sheet und die echten
   Fotos von Wikimedia Commons lokal herunter. Dafür ist Internet nötig.
4. Das Browserfenster öffnet sich automatisch. Das Konsolenfenster geöffnet lassen.

BEDIENUNG
- SPIN: neue Runde starten
- TURBO: schnellere Walzenanimation
- AUTO: automatische Runden starten/stoppen (beim Start immer AUS)
- MAX: höchster Einsatz, der mit dem aktuellen Guthaben möglich ist
- ?: Regeln und Tastaturkürzel
- Ton: aktiviert/deaktiviert Musik und Effekte
- F11: Vollbild; ESC: Dialoge schließen / Vollbild verlassen

NEU IN V16
- Einheitliche, von Ville Seppänen gezeichnete 3D-Slot-Symbole. Das Asset-Projekt
  nennt ausdrücklich, dass keine generative KI verwendet wurde. Lizenz: CC BY 4.0.
- Das Sprite-Sheet enthält Diamant, Trauben, Wassermelone, Sieben, Glocke,
  Kleeblatt, Kirschen, Zitrone, BAR, Hufeisen (WILD) und Goldmünze (SCATTER).
- Krone und Hammer/Sichel sind eigens gezeichnete, passende SVG-Sondersymbole.
- Jonas-Easter-Egg verwendet echte Fotos von Yacht, Porsche 911, Villa,
  Münzstapeln und Karl Marx. Laserstrahlen kommen aus den beiden Augenmarkern.
- Jede Anlage wird einzeln beschossen, bekommt Lichtblitz, Partikelsplitter und
  Beschlagnahmungs-Stempel.
- Danach wird Jonas' Kontostand auf 1 Coin gesetzt und der Game-Over-Bildschirm
  mit Neustartoption gezeigt.
- Echte Bildquellen, Fotografen und Lizenzen sind in assets/PHOTO_CREDITS.txt.

TECHNIK
- Browser-App mit lokalem Python-HTTP-Server; kein Pygame/SDL nötig.
- 23 WAV-Musik- und Effektdateien befinden sich in assets/audio.
- Nur virtuelle Spielcoins, keine Echtgeldfunktion.
- Gewinnberechnung und Auszahlungswerte wurden nicht verändert.
- Offline nach dem ersten Asset-Download; falls die Downloads beim ersten Start
  nicht möglich sind, erscheint ein Hinweis für fehlende Fotos statt einer
  künstlichen Ersatzgrafik.
