# Offene Punkte

Stand 2026-12-29.

## Inhalt
- **Quellen:** 145 Werke am 2026-12-29 geprüft (`docs/schicht/2026-12-29/quellen.csv`). Offen: 14 nicht bestätigte Werke, 4 unpassende Einträge, einige Teilangaben und Zweifel an der Passung, siehe `docs/schicht/2026-12-29/fragen.md`. Danach Quellenliste kürzen. Inhalte der Werke sind nicht geprüft.
- **Verknüpfungen:** Die 9 Widersprüche sind aufgelöst. Die 19 fehlenden Rückverweise sind geprüft und bewusst nicht gesetzt (Grenze 7 je Methode).
- **Anrede:** Bedienung «du», Methodentexte «Sie». Vereinheitlichen?
- Daten «ergänzt» und 339 SIPOC-Rolleneinträge sind noch gespeichert; Entscheid steht aus, ob sie gelöscht werden (SIPOC-Ansicht gibt es noch als Umschalter).
- Weitere Kandidaten für Methoden: Stakeholder-Kommunikationsplan, Change-Impact-Analyse, Kanban, OKR, Business Case, Szenario-Analyse (aus der Liste vom 2026-11-02 nicht in der ersten Welle).
- Weitere strukturierte Grafiken prüfen: Lean Canvas ist neu, Stakeholder Map, Impact Mapping, User Story Map, Persona auf benannte Teilbereiche kontrollieren.

## Darstellung
- **Schaustücke gegenlesen:** 82 Beispiele, 24 Entscheidungssätze und 49 Begründungen sind Entwürfe. Michael liest in Etappen zu etwa 15, danach Übernahme auf `main` (Zweig `claude/schaufenster`).
- **Zwei Beispielwelten:** Webseite zeigt den Skiverleih, die Factsheets noch die Tourenplanung. Entscheiden, ob der Druck nachzieht.
- **Pistenplan als Plakat** für Schulungen, eigener Auftrag.
- Der erste Entwurf der Webseite vom 29.12.2026 (Zweig `schicht/2026-12-29`) ist verworfen.
- Wissenslandkarte auf dem Handy: Beschriftungen nur etwa 9 px, weil die Karte eingepasst wird; Idee: Beschriftung erst beim Antippen.
- BMC und Lean Canvas auf der gedruckten Karte klein; Probedruck auf Papier steht aus (macht Michael).
- Echter Duplex-Testdruck nach den letzten Änderungen steht aus (Michael).

## Betrieb
- Deployment auf GitHub Pages ist aus der Claude-Sitzung nicht prüfbar; immer Hinweis geben.
- Die Prüfskripte brauchen Playwright mit Chromium und poppler (`pdfinfo`).
