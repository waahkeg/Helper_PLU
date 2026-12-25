# Helper_PLU

Userscript für die eigene PLU-Übungsumgebung. Nur dort verwenden, wo die Automatisierung erlaubt ist.

## Installation (Safari Userscripts)
1. In Safari [easyPLU.user.js](https://raw.githubusercontent.com/waahkeg/Helper_PLU/main/easyPLU.user.js) öffnen.
2. Die Userscripts-Erweiterung öffnen und das Skript installieren. Ältere Versionen vorher deaktivieren.
3. Geeignete Website öffnen. Über „Updates prüfen“ lässt sich die Prüfung auch im minimierten Fenster jederzeit außerhalb eines laufenden Tests auslösen. Die PLU-Liste wird beim Laden geprüft und bei Bedarf aktualisiert. Nach dem Login auf der easyPLU-Startseite **START** antippen.

## Test starten
Der Helper öffnet **PLU Test** und wählt **Alle außer Gold PLU** oder **All except GoldPLU** anhand der sichtbaren Beschriftung. Danach wählt er **Alle vorhandenen** bzw. **All available**. Die Artikelzahl in Klammern darf sich ändern. Falls ein zusätzlicher Startknopf erscheint, betätigt der Helper ihn einmal. Sobald der erste Artikel und die Eingabefelder bereit sind, beginnt die PLU-Eingabe. Ein bereits geöffneter Test wird fortgesetzt.

Bei mehrdeutiger Auswahl oder nach 15 Sekunden ohne startbereite Testansicht hält der Helper an. STOPP bricht auch die Startphase ab. Wird die Kachel auf der Startseite nicht erkannt, unter Entwickler „PLU Test wählen“ antippen und die Kachel einmal markieren. „Automatisch erkennen“ löscht diese Auswahl.

## Wiederholung
Auf der Ergebnisseite wird das angezeigte **PLU-Wissen** (PLU knowledge) geprüft. Bei weniger als 100 % wählt der Helper „Noch eine Runde“ bzw. „One more round“ und wartet auf die nächste Testansicht. Bei 100 % endet der Lauf. Ist die Prozentanzeige oder die Wiederholung nicht eindeutig erkennbar, hält der Helper an. STOPP bleibt verfügbar. Die Statistikzeile „Falsch“ bzw. „Wrong“ wird auf der Ergebnisseite nicht als Eingabefehler gewertet.

## Wöchentliche Prüfung
Beim ersten Öffnen und danach alle sieben Tage prüft der Helper das sichtbare PLU-Wissen auf der Start- oder Ergebnisseite. Liegt es unter 100 %, startet der Test automatisch. Bei 100 % beginnt die nächste Sieben-Tage-Frist ohne Test. Ist der Stand unklar oder die Seite geschlossen, bleibt die Prüfung fällig, bis easyPLU wieder sichtbar ist und einen eindeutigen Stand anzeigt. Ein manueller Start setzt die Frist ebenfalls neu. Der Termin wird in diesem Browser für die easyPLU-Website gespeichert.

## Eingabetempo
Bei jeder PLU wählt das Skript ein Grundtempo von 240 bis 400 ms pro Taste. Die einzelnen Abstände weichen davon um höchstens 40 ms ab. Das gilt für die Bildschirmtastatur und das editierbare Feld. Im automatischen Test wartet das Skript vor der Eingabe 0,9 bis 1,5 Sekunden und nach der letzten Tastenpause weitere 0,5 bis 0,8 Sekunden bis zur Bestätigung. Wartezeiten für die Anzeige und den Artikelwechsel kommen bei Bedarf hinzu.

## Update prüfen
In der Kopfzeile steht die laufende Version. Nach dem Prüfen zeigt die Statuszeile zum Beispiel „Aktiv v1.6.14 · GitHub v1.6.14 · PLU-Liste 3“. Die Nummer der PLU-Liste bleibt bei reinen Skriptupdates gleich.

Ab der installierten Version 1.6.3 fragt das Skript GitHub Raw und die GitHub-API parallel ab. Bei abweichenden Antworten übernimmt es die jeweils höhere gültige Skript- und Listenversion. Ist nur eine Quelle erreichbar, zeigt es das an. Passt das Paket von Raw nicht zur gesuchten Version oder stimmt die Prüfsumme nicht, versucht das Skript die API.

Bei einer Installation von 1.6.1 oder 1.6.2 zuerst „Updates prüfen“ antippen. Der ältere Loader kann eine zwischengespeicherte Antwort akzeptieren. Bleibt die alte Version aktiv oder blockiert Safari die Ausführung, das aktuelle Skript einmal über die Erweiterung installieren und die Seite neu laden. Das Update im Panel ersetzt nur die laufende Version und ihren Cache. Die installierte Datei in Userscripts bleibt dabei unverändert.

## Entwicklermodus
Nach dem Entsperren lässt sich die PLU-Übersicht aufklappen. Die Suche findet Artikelnamen, Kurzformen und PLU-Nummern. Die Liste zeigt Katalog, Learning und eigene Zuordnungen mit ihrer jeweiligen Quelle. Beim Sperren wird die Suche geleert.

Die erweiterten Einstellungen sind nur nach Eingabe der vereinbarten vierstelligen PIN sichtbar. Die Sperre gilt für die aktuelle Seite und wird beim Minimieren, Teststart oder Neuladen zurückgesetzt. Sie dient ausschließlich dem Schutz vor versehentlicher Bedienung (kein serverseitiger Zugriffsschutz, öffentlicher Quellcode).

## Updates
- `catalog.json`: enthält den vollständigen PLU-Katalog, erlaubte Codes, `schema`, `catalogVersion` und `scriptVersion`.
- PLU-Daten ändern, die neue PLU gegebenenfalls in `codes` eintragen, `catalogVersion` um eins erhöhen und committen/pushen. Die Clients übernehmen eine neuere gültige Liste beim nächsten Seitenstart.
- Die letzte gültige Liste wird im Userscripts-Speicher behalten; ohne Verbindung wird der Cache oder die eingebettete Liste genutzt.
- Eigene Zuordnungen und importierte Lernlisten bleiben lokal und haben weiterhin Vorrang.
- Bei Änderungen am Programmcode beide JS-Versionsangaben, die Metadatei und `catalog.json:scriptVersion` aktualisieren, anschließend `node build-release.cjs` ausführen und alle geänderten Dateien gemeinsam committen.
- Der ab 1.6.1 installierte Loader prüft beim Seitenstart und Update-Klick auf eine neuere Runtime aus genau diesem Repository, prüft deren SHA-256 und aktiviert sie, sofern der Browser dies erlaubt. Die Runtime bleibt im privaten Userscripts-Speicher erhalten. Bei blockierter Ausführung bleibt die vorherige Version aktiv; dann ist das native Userscripts-Update nötig.
- Vertrauen: Jede Person mit Schreibzugriff auf dieses Repository kann eine neue ausführbare Runtime veröffentlichen. SHA-256 schützt vor Datenfehlern, nicht vor kompromittiertem Repository-Schreibzugriff. Loader- oder Berechtigungsänderungen erfordern weiterhin eine native Installation.
- Außer dem freigegebenen, eingebetteten Icon keine Bilder, Zugangsdaten, Sitzungsdaten oder personenbeziehbaren Metadaten committen. Das Repository ist öffentlich.

## Prüfungen
`node --check easyPLU.user.js`, `node build-release.cjs`, `node test-updates.cjs` und `node test-loader.cjs`.
