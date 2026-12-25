# Änderungen

## 1.6.18
- Die englische Ergebnisansicht mit „Next Round“ wird erkannt. Die Zeile „Wrong 0“ beendet die Automatik auch bei verzögertem Seitenaufbau nicht.
- Ergebnisfenster auch nach dem Laden eines neuen Ergebnisdokuments und kurz vor einer automatischen Wiederholung.
- Erkennt den Prozentwert auch vor der Beschriftung sowie Ergebnisseiten ohne Dashboard-Schaltfläche.

## 1.6.17
- Wochenautomatik entfernt. Der Test wird wieder per START ausgelöst.
- Grüner Fortschrittsbalken für jede PLU-Eingabe und Ergebnisfenster mit dem Gesamtstand.

## 1.6.16
- Wöchentliche Prüfung des sichtbaren PLU-Wissens mit automatischem Teststart unter 100 %.

## 1.6.14
- Automatische Wiederholung unter 100 % PLU-Wissen, Abschluss bei 100 %.
- Die Ergebnisseite wird erkannt, bevor ihre Statistik als Fehlermeldung fehlinterpretiert wird.

## 1.6.13
- Nach der Gruppenauswahl wartet der Helper auf „Alle vorhandenen“ bzw. „All available“, bevor er einen weiteren Startknopf betätigt.

## 1.6.12
- START erkennt „Alle außer Gold PLU“ und „All except GoldPLU“ mit und ohne Artikelzahl. Der Status zeigt den gewählten Gruppennamen in der Sprache der Kachel.

## 1.6.11
- START öffnet „PLU Test“, wählt „All except GoldPLU“ und wartet auf die erste Eingabe. STOPP funktioniert auch während der Auswahl.

## 1.6.10
- Aufklappbare PLU-Übersicht mit Artikelsuche und PLU-Suche im Entwicklermodus.

## 1.6.9
- PLU-Liste 3 erkennt „Quitten“ und „Quitte“ als PLU 74.

## 1.6.8
- PLU-Liste 2 erkennt „Dinkelbursche“, „Brot Dinkelbursche“ und „Dinkel-Bursche“ als PLU 682. Die Kurzform „Brot Dinkelbur“ bleibt gültig.

## 1.6.7
- UI-Änderungen von 1.6.6 zurückgenommen; Oberfläche und Bedienung entsprechen wieder 1.6.5.
- Versionsnummer erhöht, damit bereits aktualisierte Clients die Rücknahme automatisch erhalten.

## 1.6.6
- Neues kompaktes Bedienfenster mit deutlich sichtbarem Status, größeren Touch-Zielen und minimierbarer Leiste.
- Zähler für Bestätigungsversuche und klar beschriftete Detailansicht; der Stoppknopf bleibt während eines Laufs verfügbar.

## 1.6.5
- Jede PLU bekommt ein eigenes Grundtempo. Die Abstände zwischen den Ziffern und die Pausen vor Eingabe und Bestätigung variieren.
- Auch im editierbaren Eingabefeld erscheinen die Ziffern einzeln.

## 1.6.4
- In der Kopfzeile ersetzt ein eingebettetes Bild das grüne PLU-Symbol. Es ist auch offline verfügbar.

## 1.6.3
- Die Updateprüfung vergleicht GitHub Raw und API auch bei einer gültigen, aber veralteten Antwort.
- Bei falscher Paketversion oder Prüfsumme versucht der neue Loader die zweite Quelle.
- Die Statuszeile zeigt die aktive und die von GitHub gemeldete Skriptversion getrennt von der PLU-Listennummer an.

## 1.6.2
- Sichtbarer Zusatz „Update-Test“ in der Versionszeile zur Kontrolle des automatischen Runtime-Updates; keine Änderungen an PLU-Daten oder Bedienlogik.

## 1.6.1
- Loader für automatische Skriptaktualisierungen beim Seitenstart und per Update-Button.
- SHA-256-Prüfung, Runtime-Cache und Fallback bei fehlender Browserunterstützung.

## 1.6.0
- Kompaktes, mobilfreundliches UI mit Start-/Stopp-, Update- und Entwickler-Aktionen.
- PIN-geschützter lokaler Entwicklermodus, Sperre bei Minimierung, Teststart und Seitenwechsel.
- Einstellungen, Import/Export und manuelle Zuordnungen im Entwicklermodus.

## 1.5.15
- Robuster GitHub-Abruf über Userscripts und Safari-Fetch mit GitHub-API als Ersatzweg.
- Cache-Busting, tolerant gegenüber unterschiedlichen Response-Formaten, genaue Abruffehler.
- Erreichbare, aber ältere Antworten werden nicht mehr als Netzwerkfehler gemeldet.

## 1.5.14
- Manueller Update-Button im auch minimiert sichtbaren Bereich.
- Aktualisiert den Katalog ohne Neuladen und zeigt verfügbare Skriptversionen mit Installationslink an.
- Während eines Testlaufs ist die Update-Prüfung gesperrt.

## 1.5.13
- GitHub-Updateprüfung beim Laden und automatische Aktualisierung des PLU-Katalogs.
- Offline-Fallback und validierter Katalog-Cache.
- Update-/Download-Metadaten für Safari Userscripts.
- 218 Einträge aus 1.5.12, Start-/Stopp-Bedienung unverändert.
