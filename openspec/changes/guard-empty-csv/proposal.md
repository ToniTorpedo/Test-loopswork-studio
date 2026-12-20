## Why

Bei einer leeren CSV bleibt unklar, wie die Vorschau gestartet werden kann. In Testfall #19 soll die Person die Ursache direkt an der Dateiauswahl erkennen und die Auswahl wiederholen können.

## What Changes

- Ein lokaler Dateidialog zeigt einen konkreten Hinweis für leere Dateien.
- Die erste nicht leere Zeile dient als Textvorschau. Beim Dateiwechsel verschwindet das alte Ergebnis sofort.

## Capabilities

### New Capabilities

- `csv-preview` zeigt eine erste Zeile oder einen verständlichen nächsten Schritt.

### Modified Capabilities

Keine.

## Impact

Eine kleine Browser-Demo und lokale Tests. Die Datei bleibt im Browser. Der Pilot speichert keine Inhalte und löst keinen Import aus.
