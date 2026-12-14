# LernPilot AI – Startversion

## Was enthalten ist
- Installierbare PWA-Oberfläche für iPhone (Safari → Teilen → Zum Home-Bildschirm)
- Startseite, Fachübersicht für acht Fächer, Offline-Lerncoach (regel-/inhaltsbasiert)
- Lernzettel-Generator mit lokal gespeicherter Sammlung
- Beispiel-Probeklausuren und Mini-Abfragen mit Feedback und Ergebnisübersicht
- Lernkarten, lokaler Fortschritt, Datenexport
- Service Worker für Offline-Caching nach dem ersten Laden

## Kostenlos veröffentlichen
Die App benötigt HTTPS, damit Installation und Offline-Caching zuverlässig funktionieren.
Eine kostenlose Möglichkeit ist GitHub Pages:
1. Auf github.com ein Konto erstellen/anmelden.
2. Neues öffentliches Repository `lernpilot-ai` erstellen.
3. `index.html`, `manifest.webmanifest`, `icon.svg` und `sw.js` hochladen.
4. Repository → Settings → Pages → Deploy from a branch → `main` / `root` → Save.
5. Die angezeigte HTTPS-Adresse auf dem iPhone in Safari öffnen.
6. Teilen → Zum Home-Bildschirm → Hinzufügen.

## Ehrliche Funktionsgrenzen
Der enthaltene Lerncoach ist offline und regel-/inhaltsbasiert. Er ist kein generatives großes Sprachmodell und kann nicht jede freie Frage beantworten. Die Fragen und Themen sind ein Starterbestand, keine vollständige oder amtlich geprüfte Abdeckung des LehrplanPLUS Bayern. Bitte mit Unterrichtsmaterialien und Lehrkraftangaben abgleichen.
