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
- Bei Änderungen am Programmcode beide JS-Versionsangaben, die Metadatei und `catalog.json:scriptVersion` aktualisieren, anschließend `node build-release.cjs` ausführen und alle geänderten Dateien gemeinsam committen.
- Der ab 1.6.1 installierte Loader prüft beim Seitenstart und Update-Klick auf eine neuere Runtime aus genau diesem Repository, prüft deren SHA-256 und aktiviert sie, sofern der Browser dies erlaubt. Die Runtime bleibt im privaten Userscripts-Speicher erhalten. Bei blockierter Ausführung bleibt die vorherige Version aktiv; dann ist das native Userscripts-Update nötig.
- Vertrauen: Jede Person mit Schreibzugriff auf dieses Repository kann eine neue ausführbare Runtime veröffentlichen. SHA-256 schützt vor Datenfehlern, nicht vor kompromittiertem Repository-Schreibzugriff. Loader- oder Berechtigungsänderungen erfordern weiterhin eine native Installation.
- Keine Bilder, Zugangsdaten, Sitzungsdaten oder personenbeziehbaren Metadaten committen. Das Repository ist öffentlich.

## Prüfungen
`node --check easyPLU.user.js`, `node build-release.cjs`, `node test-updates.cjs` und `node test-loader.cjs`.
