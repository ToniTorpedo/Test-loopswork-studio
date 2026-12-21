## Purpose

Vor einem CSV-Import lässt sich die erste Zeile lokal prüfen. Bei einer leeren oder unlesbaren Datei kann die Person sofort eine andere Datei auswählen.

## ADDED Requirements

### Requirement: Leere CSV erkennen

The preview SHALL reject empty or whitespace-only content, including a UTF-8 byte order mark, and offer another selection.

#### Scenario: Leere Datei

- **WHEN** eine Datei mit null Bytes gewählt wird
- **THEN** erscheint „Die CSV-Datei ist leer. Wähle eine andere Datei.“ ohne Vorschau

#### Scenario: Unsichtbarer Inhalt

- **WHEN** nur Leerraum, Zeilenumbrüche oder eine UTF-8-BOM enthalten sind
- **THEN** erscheint derselbe Hinweis und die Dateiauswahl bleibt verfügbar

### Requirement: Auswahl wiederholen

The preview SHALL display the first nonblank line as plain text and only show the result of the most recent selection.

#### Scenario: Erneute Auswahl

- **WHEN** auf eine leere Datei eine CSV mit einer Überschrift folgt
- **THEN** ersetzt die erste nicht leere Zeile als reiner Text den Hinweis

#### Scenario: Verzögerte Antwort

- **WHEN** die zuvor gewählte Datei erst nach der neuen Auswahl fertig gelesen wird
- **THEN** bleibt das Ergebnis der neuen Auswahl sichtbar

#### Scenario: Lesefehler

- **WHEN** der Browser die Datei nicht lesen kann
- **THEN** erscheint ein erneuter Auswahlhinweis ohne alte Vorschau oder technische Details
