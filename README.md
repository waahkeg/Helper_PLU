# Helper_PLU

Userscript für die eigene PLU-Übungsumgebung. Nur dort verwenden, wo die Automatisierung erlaubt ist.

## Installation (Safari Userscripts)
1. In Safari [easyPLU.user.js](https://raw.githubusercontent.com/waahkeg/Helper_PLU/main/easyPLU.user.js) öffnen.
2. Die Userscripts-Erweiterung öffnen und das Skript installieren. Ältere Versionen vorher deaktivieren.
3. Geeignete Website öffnen. Über „Updates prüfen“ lässt sich die Prüfung auch im minimierten Fenster jederzeit außerhalb eines laufenden Tests auslösen. Die PLU-Liste wird beim Laden geprüft und bei Bedarf aktualisiert. Der Test wird wie bisher über START gestartet.

## Entwicklermodus
Die erweiterten Einstellungen sind nur nach Eingabe der vereinbarten vierstelligen PIN sichtbar. Die Sperre gilt für die aktuelle Seite und wird beim Minimieren, Teststart oder Neuladen zurückgesetzt. Sie dient ausschließlich dem Schutz vor versehentlicher Bedienung (kein serverseitiger Zugriffsschutz, öffentlicher Quellcode).

## Updates
- `catalog.json`: enthält den vollständigen PLU-Katalog, erlaubte Codes, `schema`, `catalogVersion` und `scriptVersion`.
- PLU-Daten ändern, die neue PLU gegebenenfalls in `codes` eintragen, `catalogVersion` um eins erhöhen und committen/pushen. Die Clients übernehmen eine neuere gültige Liste beim nächsten Seitenstart.
- Die letzte gültige Liste wird im Userscripts-Speicher behalten; ohne Verbindung wird der Cache oder die eingebettete Liste genutzt.
- Eigene Zuordnungen und importierte Lernlisten bleiben lokal und haben weiterhin Vorrang.
- Bei Änderungen am Programmcode beide JS-Versionsangaben, die Metadatei und `catalog.json:scriptVersion` aktualisieren. Safari Userscripts kann den Code über seine Update-Funktion installieren; eine neue Programmversion wird in der ausgeklappten Hilfe angezeigt. Das Skript lädt bewusst keinen fremden ausführbaren Code nach und überschreibt sich nicht selbst.
- Keine Bilder, Zugangsdaten, Sitzungsdaten oder personenbeziehbaren Metadaten committen. Das Repository ist öffentlich.

## Prüfungen
`node --check easyPLU.user.js` und `node test-updates.cjs`.
