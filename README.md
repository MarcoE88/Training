# Training – 5/3/1 Pervertor Web-App

App-Adresse (nach Aktivierung von GitHub Pages): https://marcoe88.github.io/Training/

## Installation (einmalig, am iPhone, ohne Mac)
Dateien der App: index.html, app.js, styles.css, manifest.webmanifest, sw.js,
icon-180.png, icon-192.png, icon-512.png

1. Im Repository: Settings → Pages → „Deploy from a branch“ → claude/web-app / (root) → Save. 1–2 Min. warten.
2. https://marcoe88.github.io/Training/ in **Safari** öffnen → Teilen → „Zum Home-Bildschirm“.
3. In der App: „Excel-Plan importieren“ → Workout_Cycle_061.xlsx wählen → Startdatum → anlegen.

## Ablauf alle 4 Wochen
1. In der App: Zyklus → „Bericht für Claude“ → kopieren.
2. Im Claude-Projekt „Sport“: Bericht einfügen + deine Wünsche („tausche Dips gegen …“).
   Claude erstellt Workout_Cycle_0XX.xlsx → in der Dateien-App speichern.
3. In der App: „Angepasste Excel importieren“ → Datei wählen → Änderungen prüfen → anlegen.

Tipp: CLAUDE-PROJEKT-ANWEISUNG.md in die Projekt-Anweisungen von „Sport“ kopieren,
damit Claude das Excel-Format immer einhält.

## Wichtig
- Trainingsdaten bleiben nur auf dem iPhone → ab und zu „Zyklen → Sicherung exportieren“.
- Das GitHub-Repository ist öffentlich: Wer die Adresse kennt, sieht den eingebauten Startplan
  (Zyklus 061), aber keine Trainings und keine importierten Excel-Pläne.
- Die Excel-Datei musst du NICHT zu GitHub hochladen – nur in der App importieren.

## Körperwerte (Fitdays-Waage)
Tab „Körper“: Gewicht, Körperfett, Muskelmasse, Körperwasser, Viszeralfett, Grundumsatz u. a.
- **Kopieren & Einfügen:** In Fitdays die Werte kopieren → „＋ Messung eintragen“ →
  „Aus Zwischenablage einfügen“ → erkannte Werte prüfen → speichern.
- **Von Hand** oder als **CSV** (Spalte „Datum“ + Werte wie „Gewicht“, „Körperfett“).
Die Entwicklung je Zyklus erscheint auch im „Bericht für Claude“.

## Stoppuhr
Tab „Stoppuhr“ wie bei iOS: Start/Stopp, Runden (schnellste grün, langsamste rot), Zurücksetzen.
Läuft im Hintergrund weiter; eine kleine Anzeige unten rechts führt zurück.
„Zyklen“ ist jetzt oben rechts im Tab „Plan“.

## Wochenplan, Ruhetage, Einheiten
- Plan und Training zeigen alle 7 Tage der gewählten Woche mit Datum; „Heute“ erscheint nur am echten heutigen Datum.
- Plan → Tag antippen → „Woche N planen“: anderen Wochentag wählen (belegte Tage werden getauscht) oder „Als Ruhetag markieren“. Optional für alle folgenden Wochen.
- Plan → unten „Maßeinheiten“: Metrisch (kg, km) oder Imperial (lb, mi). Nur die Anzeige wird umgerechnet; Bericht für Claude bleibt in kg.
