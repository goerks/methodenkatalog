# Protokoll der Schicht vom 29.12.2026

> **Nachtrag vom 30.12.2026:** Michael hat das Redesign aus dieser Schicht verworfen. Dieser Stand enthält nur Quellen und Verknüpfungen. Alles, was unten zur Webseite, zum Pull Request und zu `css/cards.css` steht, gilt nur für den Zweig `schicht/2026-12-29`.

Zweig `schicht/2026-12-29`, abgezweigt von `main` (462a332). Zeiten in UTC.

## Ausgangslage (21:10)
- Build fehlerfrei, 82 Methoden und 10 Werkzeuge, 9 Warnungen zu widersprüchlichen Verknüpfungen.
- Quellen: 251 Einträge, 195 Schreibweisen, zusammengeführt 145 Werke.
- `check.js`: kein Überlauf, keine JS-Fehler. `factsheets.js`: 92 Factsheets, alle einseitig.
- Websuche läuft. Deutsche Nationalbibliothek und Library of Congress erreichbar, K10plus nicht erreichbar, Crossref antwortet mit 429.
- Rückverweise: Die 19 Fälle sind Verknüpfungen der 18 neuen Methoden auf Ziele mit schon 7 Verknüpfungen. Dazu 3 weitere mit freiem Platz.

## Ablauf
| Zeit (UTC) | Wer | Was | Ergebnis |
|---|---|---|---|
| 21:10 | Leitung | Ausgangslage, Zweig angelegt | siehe oben |
| 21:12 | Verknüpfungen | Aufgabe 1 und 2 | 9 Paare aufgelöst, 3 Rückverweise ergänzt, 19 belassen |
| bis 21:17 | Quellenprüfung, Gegenprüfung | Probe 1 (10 Werke) | 3 Abweichungen, Auftrag verbessert |
| bis 21:17 | Quellenprüfung, Gegenprüfung | Probe 2 (10 andere Werke) | 0 Abweichungen je Werk, 1 bei einer Teilangabe, Pakete freigegeben |
| bis 21:25 | Quellenprüfung (3 Agenten) | Pakete 1 bis 3, 42 Werke | 34 bestätigt, 8 nicht bestätigt |
| bis 21:26 | Quellenprüfung (3 Agenten) | Pakete 4 bis 6, 42 Werke | 33 bestätigt, 2 korrigiert, 7 nicht bestätigt |
| bis 21:28 | Quellenprüfung (3 Agenten) | Pakete 7 bis 9, 41 Werke | 29 bestätigt, 9 korrigiert, 3 nicht bestätigt |
| bis 21:28 | Leitung | Nachprüfung offener Angaben | 5 Werke und 1 Teilangabe geklärt |
| 21:26 | Leitung | Redesign der Webseite (Auftrag von Michael während der Schicht) | umgesetzt, Druck verglichen |
| danach | Gegenprüfung (frischer Kontext) | Schlusskontrolle: 20 zufällige Quellen, 12 Verknüpfungen | 3 Abweichungen, 0 falsche Verknüpfungen |

## Aufgabe 1: widersprüchliche Paare
| Paar | Jetzt | Grund |
|---|---|---|
| change-management / traceability | beidseitig ergaenzt | Die Traceability-Matrix wird laufend gepflegt und dient bei Änderungen als Hilfsmittel; sie ist kein vorgelagerter Schritt. |
| change-management / pflichtenheft | change-management vorher pflichtenheft, pflichtenheft danach change-management | Änderungsmanagement setzt eine freigegebene Basis voraus. |
| dor-dod / review | review vorher dor-dod, dor-dod danach review | Die Definition of Done steht vor dem Review fest und ist dort Prüfmassstab (so auch Eingaben und Ergebnisse beider Dateien). |
| customer-journey-map / empathy-map | customer-journey-map vorher empathy-map, empathy-map danach customer-journey-map | Die Schmerzpunkte der Empathy Map gehen in die Journey Map ein (Ergebnisse der Empathy Map). |
| kontextdiagramm / use-case-diagramm | use-case-diagramm vorher kontextdiagramm, kontextdiagramm danach use-case-diagramm | Das Kontextdiagramm liefert die Systemgrenze für das Use-Case-Diagramm. |
| kontextdiagramm / pflichtenheft | pflichtenheft vorher kontextdiagramm, kontextdiagramm danach pflichtenheft | Das Kontextdiagramm entsteht vorher und wird als Kapitel übernommen. |
| use-case-diagramm / use-cases | use-cases vorher use-case-diagramm, use-case-diagramm danach use-cases | Das Diagramm liefert die Liste der Use Cases, die danach einzeln beschrieben werden. |
| product-backlog / story-mapping | product-backlog vorher story-mapping, story-mapping danach product-backlog | Die Story Map entsteht zuerst und wird in das Backlog übernommen. |
| planning-poker / story-points | planning-poker danach story-points, story-points vorher planning-poker | Die Story Points sind das Ergebnis der Schätzrunde. |

## Aufgabe 2: Rückverweise
Alle übrigen fehlenden Gegeneinträge im Katalog (173 von 195) sind nicht beurteilt. Sie gehörten nicht zum Auftrag, die Karte zeigt sie trotzdem in beide Richtungen.

| Ziel | Neue Methode | Ausgang | Grund |
|---|---|---|---|
| gap-analyse | capability-map | ergänzt | Platz frei; die Capability Map liefert Kandidaten für die Lückenanalyse. |
| value-vs-effort | mvp-poc | ergänzt | Platz frei; die Matrix wählt die Idee für das MVP. |
| zielmodell | konfliktloesung | ergänzt | Platz frei; geklärte Konflikte führen zu angepassten Zielen. |
| abnahmetest | anforderungsreview | belassen | Die vorhandenen Vorgänger und Ergänzungen (Kriterien, Use Cases, SRS, Gherkin) liegen näher am Test als das Anforderungsreview. |
| geschaeftsregeln | anforderungsschablonen | belassen | Alle sieben Einträge sind fachlich mindestens gleich stark. |
| glossar | anforderungsschablonen | belassen | Alle sieben Einträge sind fachlich mindestens gleich stark. |
| pflichtenheft | anforderungsreview | belassen | Kein Eintrag ist klar schwächer. |
| pflichtenheft | srs | belassen | Die Alternative wäre wertvoll, aber keiner der sieben Einträge ist klar schwächer. |
| product-backlog | cost-of-delay | belassen | MoSCoW und Wert-Aufwand-Matrix decken die Priorisierung bereits ab. |
| produktvision | capability-map | belassen | Die vorhandenen Einträge sind stärker. |
| produktvision | lean-canvas | belassen | Das Business Model Canvas vertritt das Geschäftsmodell bereits. |
| produktvision | zielmodell | belassen | Impact Mapping deckt den Übergang zu Zielen bereits ab. |
| roadmap | cost-of-delay | belassen | WSJF vertritt die Reihenfolge nach Verzögerungskosten bereits. |
| roadmap | mvp-poc | belassen | Die vorhandenen Einträge sind stärker. |
| roadmap | value-vs-effort | belassen | Die vorhandenen Einträge sind gleich gut oder stärker. |
| stakeholder | konfliktloesung | belassen | Die vorhandenen Nachfolger der Stakeholder-Analyse sind stärker. |
| user-stories | anforderungsschablonen | belassen | Use Cases stehen bereits als Alternative da. |
| user-stories | feature-tree | belassen | Die vorhandenen Einträge sind stärker. |
| user-stories | gherkin-bdd | belassen | Akzeptanzkriterien decken den Weg zu Gherkin bereits ab. |
| user-stories | root-cause-analyse | belassen | Die vorhandenen Einträge sind stärker. |
| user-stories | wireframes | belassen | Die vorhandenen Einträge sind stärker. |
| user-stories | zielmodell | belassen | Die vorhandenen Einträge sind stärker. |

## Eigene Entscheide der Leitung
- **Kein Pull Request:** «Nichts veröffentlichen» gilt auch dafür.
- **Commit-Trailer ohne Modellname:** Die Arbeitsumgebung lässt Modellnamen in Commits nicht zu, daher `Co-Authored-By: Claude`.
- **Probe wiederholt mit 10 anderen Werken:** So prüfte die Wiederholung den Auftrag und nicht die Erinnerung an die ersten Fälle.
- **Neu in den Regeln:** genaue Ausgabeneinträge der Open Library zählen als Katalog, OpenAlex zählt für Aufsätze als Katalog. Beides ist schwächer als Verlag oder Nationalbibliothek und steht je Werk in `quellen.csv`.
- **Passung bei blossem Zweifel:** Das Ergebnis bleibt, der Zweifel steht in `fragen.md`.
- **PlantUML:** Zwei Einträge meinten dasselbe Handbuch, einer entfällt (Auftrag «gleiche Werke zusammenführen»). Darum 250 statt 251 Einträge.
- **SWOT-Artikel:** Der Prüfer hatte ihn bestätigt. Am Original fehlte die Mitautorschaft von Merba Tat, darum korrigiert.
- **BABOK, Wissensgebiet «Requirements Life Cycle Management»:** in der Schlusskontrolle auf der IIBA-Seite belegt, von «nicht bestätigt» auf «bestätigt» gesetzt.
- **Redesign:** Die freie Hand ersetzt zwei frühere Entscheide (Startseite, Stil «Linie und Schatten»), festgehalten in `docs/entscheide.md`. Der Druck blieb bewusst unberührt.

## Prüfung des Druckbilds
- Vergleich alt gegen neu bei gleichen Daten: 92 Factsheets pixelgleich (70 dpi). Von 26 Kartenseiten sind 21 gleich, auf 5 weichen 4 bis 14 Pixel in der Kantenglättung ab.
- Der erste Vergleich zeigte Abweichungen auf allen Factsheets: Sie hingen an allgemeinen Regeln der Webseite. Diese Werte stehen jetzt fest in `css/cards.css`.
- Durch neue Quellenangaben und Verknüpfungen ändert sich Text auf einzelnen Factsheets (Quellen, Einordnung). Alle 92 bleiben einseitig.

## Regelabweichungen
- Obergrenze von 4 Abrufen je Werk überschritten: BABOK (6 und 7) und Cohn, Agile Estimating (5 und 7), beide in Probe 1.
- Paketlimit um je 1 Abruf überschritten: Pakete 2 und 5.
- Commits nach Paketgruppen statt nach jedem einzelnen Paket, weil je drei Pakete gleichzeitig liefen.
- Beim Nachprüfen riet die Leitung zwei Webadressen, beide Abrufe waren nutzlos.
