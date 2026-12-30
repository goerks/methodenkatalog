---
name: Kosten-Nutzen-Analyse
kurz: Kosten-Nutzen
kategorie: priorisieren
vorgehen: klassisch
phase: bewerten
typ: Wirtschaftlichkeitsrechnung
form: methode
aufwand: 0,5 bis 2 Tage
werkzeuge: [Excel]
reihenfolge: 9
status: entwurf
karte: B-09
---

Stellt erwartete Kosten und Nutzen einer Anforderung oder Lösung gegenüber, um deren Wirtschaftlichkeit zu beurteilen.

## Wofür
Die Kosten-Nutzen-Analyse stellt für eine Anforderung, ein Vorhaben oder eine Lösungsvariante die erwarteten Kosten und den erwarteten Nutzen gegenüber. So lässt sich begründen, ob und in welcher Reihenfolge investiert wird. Sie eignet sich besonders, wenn Entscheider Zahlen verlangen.

## Wann sinnvoll
- Wenn Entscheider eine begründete Investition verlangen
- Beim Vergleich mehrerer Lösungsvarianten
- Wenn Kosten und Nutzen sich in Geld ausdrücken lassen

## Wann besser nicht
- Wenn sich der Nutzen nicht sinnvoll beziffern lässt: dann Kano oder MoSCoW
- Wenn die Zahlen nur geraten sind und nie überprüft werden
- Bei gesetzlich vorgeschriebenen Massnahmen

## Vorbereitung
- Fragestellung und Varianten festlegen
- Zeitraum und Annahmen vereinbaren
- Kostenarten und Nutzenarten sammeln
- Fachbereich und Finanzen einbeziehen
- Vorlage in einer Tabelle anlegen

## Ablauf
1. Varianten und Betrachtungszeitraum festlegen
2. Einmalige und laufende Kosten sammeln
3. Nutzen bewerten und in Geld ausdrücken
4. Kosten und Nutzen gegenüberstellen
5. Annahmen und Risiken prüfen, Empfehlung formulieren

## Regeln
- Annahmen werden offen genannt
- Einmalige und laufende Kosten getrennt zeigen
- Nutzen nur zählen, wenn jemand ihn beanspruchen kann
- Ein Szenario genügt nicht, mindestens eine Spanne zeigen

## In der Praxis
Der häufigste Fehler ist ein zu optimistischer Nutzen. Verlangen Sie für jeden Nutzenposten eine Person, die ihn verantwortet. Rechnen Sie mindestens mit einer vorsichtigen, einer erwarteten und einer optimistischen Variante. Zeigen Sie, welche Annahme das Ergebnis am stärksten bestimmt, und prüfen Sie sie als erstes.

## Beispiel: Automatische Konfliktwarnung
Kosten: einmalig 40 000, laufend 5 000 im Jahr. Nutzen: 120 Fehlerfälle weniger, pro Fall 300 Franken Ersparnis, also 36 000 im Jahr. Über drei Jahre ergeben sich 108 000 Nutzen gegen 55 000 Kosten. Empfehlung: umsetzen, wenn die Fehlerzahl für die Annahme belegt wird.

## Empfehlung
Vorher liefern Schätzung und Stakeholder-Analyse die Zahlen. Danach fliesst das Ergebnis in Roadmap und Backlog. Für agile Teams genügt oft eine schlankere Methode wie RICE.

## Lieferanten
- Fachbereich mit Zahlen
- Finanzen und Controlling

## Eingaben
- Aufwandsschätzung >> [[story-points]] geliefert von
- Risiken >> [[risikoanalyse]] geliefert von
- Nutzenannahmen aus dem Fachbereich

## Ergebnisse
- Gegenüberstellung von Kosten und Nutzen
- Entscheidungsgrundlage >> [[roadmap]] genutzt in
- Priorisierung >> [[product-backlog]] übernommen in

## Konsumenten
- Auftraggeber
- Management
- Projektleitung

## Verknüpfungen
- vorher: [[risikoanalyse]] Risiken fliessen in die Kosten ein.
- vorher: [[story-points]] Die Schätzung liefert den Aufwand.
- danach: [[roadmap]] Entscheid und Reihenfolge landen in der Roadmap.
- alternative: [[rice]] RICE ist leichter und kommt ohne Geldbeträge aus.
- alternative: [[kano]] Kano fragt nach Zufriedenheit statt nach Geld.
- vorher: [[gap-analyse]] Die Lücke zeigt, wofür das Geld gebraucht wird.
## Karte
Teaser: Kosten und Nutzen einer Lösung gegenüberstellen: Investitionen mit Zahlen begründen.
Gut wenn: Entscheider verlangen Zahlen | Mehrere Lösungsvarianten vergleichen | Kosten und Nutzen in Geld darstellbar
Vorher: Varianten und Zeitraum festlegen | Annahmen vereinbaren
Besser nicht: Nutzen lässt sich nicht beziffern
Regeln: Annahmen offen nennen | Einmalige und laufende Kosten trennen | Nutzen braucht einen Verantwortlichen
- Varianten und Zeitraum festlegen
- Kosten sammeln
- Nutzen in Geld ausdrücken
- Gegenüberstellen
- Annahmen prüfen, empfehlen

## Schaustück
Lage: Lohnt sich das für einen kleinen Betrieb?
Form: tabelle
Gelungen weil: Der Nutzen ist hergeleitet: 12 Familien mehr pro Samstag, 20 Samstage, 200 Franken.

| Posten | Franken |
| --- | --- |
| Einmalige Kosten | 90’000 |
| Laufende Kosten pro Jahr | 10’000 |
| Nutzen pro Jahr | 48’000 |
| Netto pro Jahr | 38’000 |
| Zurückbezahlt nach | !2,4 Jahren |

## Quellen
- Boardman, A. E., Greenberg, D. H., Vining, A. R., Weimer, D. L.: Cost-Benefit Analysis (Cambridge University Press, 5. Auflage 2018)
- IIBA: BABOK Guide, Version 3 (2015), Technik «Financial Analysis»
- PMI: A Guide to the Project Management Body of Knowledge (PMBOK Guide), 7. Auflage (2021)
