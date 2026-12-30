---
name: Affinity Estimation
kurz: Affinity Estimation
kategorie: priorisieren
vorgehen: agil
phase: bewerten
typ: Schätzverfahren
form: methode
aufwand: 30 bis 60 Min.
werkzeuge: [Miro, Jira]
reihenfolge: 10
status: entwurf
karte: B-10
---

Das Team sortiert viele Stories schweigend nach Grösse in eine Reihe und ordnet ihnen danach Punktewerte zu.

## Wofür
Bei der Affinity Estimation sortiert das Team viele Stories ohne Diskussion von klein nach gross auf eine Wand. Anschliessend werden Gruppen gebildet und mit Punktewerten versehen. So schätzt ein Team Dutzende Stories in einer Stunde relativ zueinander, statt jede einzeln zu besprechen.

## Wann sinnvoll
- Wenn ein ganzes Backlog erstmals geschätzt werden soll
- Wenn viele Stories in kurzer Zeit eine grobe Grösse brauchen
- Zu Beginn eines Vorhabens für die Planung

## Wann besser nicht
- Wenn Stories noch unklar sind: zuerst klären
- Wenn einzelne Stories genau besprochen werden sollen: dann Planning Poker
- Wenn das Team die Stories nicht kennt

## Vorbereitung
- Stories auf Karten schreiben (20 bis 60 Stück)
- Wand oder Board mit Skala von klein bis gross vorbereiten
- Skala mit Punktewerten (1, 2, 3, 5, 8, 13) bereithalten
- Ganzes Team einladen
- Eine Referenzstory festlegen

## Ablauf
1. Stories gut sichtbar aufhängen
2. Team ordnet still von klein nach gross
3. Gruppen prüfen und Unstimmiges verschieben
4. Gruppen mit Punktewerten versehen
5. Ergebnis im Backlog erfassen

## Regeln
- Zuerst still sortieren, dann sprechen
- Alle dürfen jede Karte verschieben
- Relative Grösse zählt, nicht absolute Stunden
- Stories über 13 werden geteilt

## In der Praxis
Das stille Sortieren hält Diskussionen klein und die Zeit kurz. Wer nicht einverstanden ist, verschiebt die Karte, statt zu argumentieren. Erst wenn eine Karte ständig hin und her wandert, wird gesprochen. Wählen Sie eine Referenzstory, die alle kennen. Für Stories mit hohem Risiko zeigt anschliessend Planning Poker genauer.

## Beispiel: Erstschätzung eines Backlogs
Das Team hat 32 Stories. In 20 Minuten sortiert es sie in eine Reihe, bildet vier Gruppen und vergibt 2, 3, 5 und 8 Punkte. Drei Stories wandern mehrmals und werden besprochen. Danach liegt eine Schätzung für das ganze Release vor.

## Empfehlung
Vorher ist das Backlog verfeinert und die Stories sind verständlich. Danach prüfen Sie kritische Stories mit Planning Poker und planen das Release.

## Lieferanten
- Entwicklungsteam
- Product Owner

## Eingaben
- Stories >> [[product-backlog]] geliefert von
- Referenzstory >> [[story-points]] ergänzt durch
- Verständnis der Stories >> [[refinement]] geliefert von

## Ergebnisse
- Geschätzte Stories mit Punktewerten
- Schätzung >> [[release-planning]] genutzt in
- Offene Fälle >> [[planning-poker]] genauer geschätzt mit

## Konsumenten
- Product Owner
- Team
- Projektleitung

## Verknüpfungen
- vorher: [[refinement]] Verständliche Stories sind die Voraussetzung.
- vorher: [[product-backlog]] Das Backlog liefert die Stories.
- danach: [[release-planning]] Die Schätzung trägt die Release-Planung.
- alternative: [[planning-poker]] Planning Poker schätzt einzelne Stories genauer.
- ergaenzt: [[story-points]] Story Points sind die Einheit der Schätzung.

## Karte
Teaser: Team sortiert viele Stories still nach Grösse und gibt den Gruppen Punkte. Schätzung in einer Stunde.
Gut wenn: Ein ganzes Backlog erstmals schätzen | Viele Stories, wenig Zeit | Grobe Grösse zu Projektbeginn
Vorher: Stories auf Karten schreiben | Skala und Wand vorbereiten
Besser nicht: Stories sind noch unklar
Regeln: Zuerst still sortieren | Alle dürfen jede Karte verschieben | Relative Grösse zählt
- Stories aufhängen
- Still von klein nach gross sortieren
- Gruppen prüfen
- Punktewerte vergeben
- Im Backlog erfassen

## Schaustück
Lage: 40 Stories in 30 Minuten, schweigend sortiert.
Form: tabelle
Gelungen weil: Die Spalte «Unklar» zeigt, worüber man als Nächstes reden muss.

| Klein | Mittel | Gross | Unklar |
| --- | --- | --- | --- |
| Grösse ändern | Rüstliste | Zeitfenster | !Rückzahlung |
| Name anzeigen | Absagen | Import Skischule | Hotel-Lieferung |
| Bestätigung | Messhilfe | Online bezahlen |  |

## Quellen
- Cohn, M.: Agile Estimating and Planning (Prentice Hall, 2005)
