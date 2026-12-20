# Leere CSV vor der Vorschau erkennen

[Testfall #19](../../issues/19) · [Vorschlag](openspec/changes/guard-empty-csv/proposal.md) · [Szenarien](openspec/changes/guard-empty-csv/specs/csv-preview/spec.md) · [Entwurf](openspec/changes/guard-empty-csv/design.md) · [Aufgaben](openspec/changes/guard-empty-csv/tasks.md)

## Manuell ausprobieren

1. Die Dateien dieses Zweigs lokal speichern und `index.html` im Browser öffnen.
2. Mit Tab zur Dateiauswahl gehen und mit der Eingabetaste eine leere CSV wählen. Der Hinweis benennt die leere Datei und fordert zur erneuten Auswahl auf.
3. Am selben Bedienelement eine Datei mit der ersten Zeile `Name,Ort` wählen. Die Vorschau zeigt nur diese Zeile und der Hinweis verschwindet.
4. Eine Datei mit Leerzeichen, BOM und Zeilenumbrüchen wählen. Die alte Zeile verschwindet, der Hinweis kehrt zurück.

Die Vorschau arbeitet offline mit Testdateien bis 1 MiB. Es wird keine Datei hochgeladen.

## Technische Prüfung

Für die Demo genügt ein Browser. Für die automatisierten Prüfungen werden Node 24.22.3 und für die Spezifikation zusätzlich pnpm 11.25.0 mit OpenSpec 2.4.1 verwendet.

```sh
node --test
pnpm install --frozen-lockfile --ignore-scripts
pnpm run validate
```

Der Workflow läuft nur bei einem Push auf den Pilotzweig. Für jede Zeile der folgenden Tabelle sollen am aktuellen Commit sowohl `CSV preview tests` als auch `OpenSpec strict` erfolgreich sein. Der erste Job prüft Verhalten, der zweite die Struktur der Spezifikation und die Archivierung in einer temporären Kopie. Diese Pilotregel ändert keine Repository-Regeln.

Die erste Archivprobe ergab einen Platzhalter für den Zweck der neuen Fähigkeit. Deshalb enthält die Delta-Spezifikation den Zweck ausdrücklich. Nach dem probeweisen Archivieren müssen die Hauptspezifikation und alle fünf Szenarien erhalten sein.

| Szenario und gleichnamiger Test | Beobachtung |
| --- | --- |
| Leere Datei | Hinweis ohne Vorschau |
| Unsichtbarer Inhalt | Leerraum oder BOM werden abgewiesen |
| Erneute Auswahl | Nur die erste Textzeile erscheint |
| Verzögerte Antwort | Späte Ergebnisse und Fehler werden ignoriert |
| Lesefehler | Erneute Auswahl ohne interne Fehlerdetails |

## Review und Wirkung

Vor dem Übernehmen den aktuellen Commit, beide Checks und alle fünf Szenarien unabhängig prüfen. Eine Änderung am Zweig erfordert eine neue Prüfung. Bei Abweichungen zur betroffenen Aufgabe zurückkehren. Bei konkurrierenden Änderungen an der Spezifikation zuerst den Konflikt klären.

Der Change bleibt bis zur Freigabe und Auslieferung aktiv. Danach die Archivänderung separat prüfen, insbesondere die Beschreibung des Zwecks und beide Anforderungen in der neuen Hauptspezifikation. Für die Wirkung zählen beobachtete erneute Auswahlen mit korrekter Vorschau im Verhältnis zu den Versuchen nach einer leeren Datei. Rückmeldungen zum Verständnis des Hinweises getrennt dokumentieren. Es gibt keine automatische Messung.
