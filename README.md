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
- **Apple Health:** Fitdays → Apple Health erlauben. Health-App → Profilbild →
  „Alle Gesundheitsdaten exportieren“ → „In Dateien sichern“ → in der App „Importieren“ → export.zip.
  Übernommen werden Gewicht, Körperfett, BMI, fettfreie Masse. Mehrfach-Import erzeugt keine Duplikate.
- **CSV:** Spalte „Datum“ (+ optional „Uhrzeit“) und Werte wie „Gewicht“, „Körperfett“, „Muskelmasse“.
- **Von Hand:** „＋ Messung eintragen“ – für Werte, die nur Fitdays anzeigt.
Die Entwicklung je Zyklus erscheint auch im „Bericht für Claude“.
