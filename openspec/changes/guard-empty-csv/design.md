## Context

Das Testrepository hat keine Importanwendung. Die Demo lässt sich durch Öffnen von `index.html` lokal prüfen.

## Goals / Non-Goals

Die Person kann einen Fehler beheben, ohne die Seite zu verlassen. Die Vorschau zeigt eine Textzeile. Feldtrennung, Zeichensatzerkennung und ein vollständiger CSV-Import gehören zu einem eigenen Vorhaben.

## Decisions

1. Die Dateiauswahl bleibt sichtbar. Ein Live-Bereich kündigt die Änderung an und die Ausgabe verwendet `textContent`.
2. Der Browser liest höchstens eine Datei von 1 MiB pro Auswahl. Größere Dateien werden vor dem Lesen abgewiesen.
3. Eine laufende Nummer je Auswahl schützt den aktuellen Zustand vor verspäteten Ergebnissen und Lesefehlern.

## Risks / Trade-offs

Eine einzelne Zeile kann sehr lang sein. Die Ausgabe bricht im verfügbaren Platz um. Mehrzeilige Felder werden als physische Zeilen angezeigt.

## Rollback

Den Pilotzweig verwerfen oder die Demo schließen. Es gibt keine Datenmigration.
