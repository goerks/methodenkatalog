---
name: Kano-Modell
kurz: Kano
kategorie: priorisieren
vorgehen: beide
phase: bewerten
typ: Priorisierung
form: methode
aufwand: 2 bis 4 Stunden mit Umfrage
werkzeuge: [Umfrage-Tool, Excel]
reihenfolge: 2
grafik: kano
status: entwurf
karte: B-02
---

Ordnet Merkmale nach Wirkung auf die Zufriedenheit ein: Basis-, Leistungs- und Begeisterungsfaktoren.

## Wofür
Das Kano-Modell ordnet Merkmale danach, wie sie die Zufriedenheit beeinflussen: Basismerkmale werden erwartet, Leistungsmerkmale steigern linear, Begeisterungsmerkmale überraschen. Es zeigt, wo Aufwand sich lohnt und was nur Pflicht ist.

## Wann sinnvoll
- Bei Produkten für viele Nutzer mit freier Wahl
- Wenn Features nach Wirkung auf Zufriedenheit sortiert werden sollen
- Wenn der Verdacht besteht, dass Teile zu viel Aufmerksamkeit bekommen

## Wann besser nicht
- Bei internen Pflichtsystemen ohne Wahlmöglichkeit
- Wenn keine Befragung möglich ist
- Wenn Merkmale technisch gebunden sind

## Vorbereitung
- Liste der Merkmale zusammenstellen
- Fragenpaar je Merkmal formulieren: funktional (wenn vorhanden) und dysfunktional (wenn nicht vorhanden)
- Stichprobe der Zielgruppe befragen
- Auswertungstabelle vorbereiten

## Ablauf
1. Merkmale auswählen
2. Je Merkmal zwei Fragen stellen (funktional / dysfunktional)
3. Antworten in Kano-Tabelle auswerten
4. Merkmale den Kategorien zuordnen
5. Entscheidung ableiten

## Regeln
- Basisfaktoren sind Pflicht, sorgen aber nicht für Begeisterung
- Begeisterungsfaktoren werden mit der Zeit zu Basisfaktoren
- Befragung mit echten Nutzern

## In der Praxis
Je Merkmal stellen Sie zwei Fragen und lassen aus den Antworten ablesen, ob es erwartet, linear oder begeisternd ist. Begeisterungsmerkmale von heute sind morgen Basis. Wiederholen Sie die Erhebung deshalb von Zeit zu Zeit. Mit mindestens 15 bis 20 Befragten je Zielgruppe sind Muster erkennbar.

## Beispiel: Kundenportal
Basis: Login. Leistung: Suchgeschwindigkeit. Begeisterung: automatische Terminvorschläge.

## Empfehlung
Vorher helfen Personas, die richtigen Befragten zu wählen. Danach ordnen Sie die Merkmale im Backlog ein. Basismerkmale sind Pflicht und gehören zu den Qualitätsanforderungen.

## Lieferanten
- Zielgruppe der Befragung
- Product Owner

## Eingaben
- Zielgruppenprofile >> [[persona]] geliefert von
- Merkmalsliste
- Befragungsdaten >> [[fragebogen]] geliefert von

## Ergebnisse
- Einteilung in Basis-, Leistungs- und Begeisterungsmerkmale
- Qualitätsmerkmale >> [[nfr]] genutzt in
- Reihenfolge der Merkmale >> [[product-backlog]] übernommen in

## Konsumenten
- Product Owner
- UX-Design
- Management

## Verknüpfungen
- alternative: [[moscow]] MoSCoW ist schneller, aber ohne Nutzerdaten.
- vorher: [[persona]] Personas als Befragungsgruppe.
- ergaenzt: [[nfr]] Basisfaktoren sind oft Qualitätsanforderungen.
- danach: [[product-backlog]] Ergebnis fliesst in die Reihenfolge.

## Karte
Teaser: Merkmale nach Wirkung auf die Zufriedenheit ordnen: Basis, Leistung, Begeisterung.
Gut wenn: Viele Nutzer mit freier Wahl | Features nach Wirkung sortieren | Wenn Teile zu viel Aufmerksamkeit bekommen
Vorher: Fragenpaare je Merkmal formulieren | Stichprobe der Zielgruppe befragen
Besser nicht: Interne Pflichtsysteme ohne Wahl
- Merkmale auflisten
- Pro Merkmal zwei Fragen stellen
- Zielgruppe befragen
- Antworten auswerten
- Einordnen, später wiederholen

## Schaustück
Lage: Was erwarten Familien, was begeistert sie?
Form: tabelle
Gelungen weil: Der Name auf dem Ski kostet fast nichts und begeistert Kinder.

| Merkmal | Art | Folge |
| --- | --- | --- |
| Ski sind bereit | Basis | fehlt es, kommen sie nie wieder |
| Kurze Wartezeit | Leistung | je kürzer, desto besser |
| Name steht auf dem Ski | !Begeisterung | erzählen sie weiter |
| Schneebericht | egal | weglassen |

## Quellen
- Kano, N. u. a.: Attractive Quality and Must-be Quality (Journal of the Japanese Society for Quality Control 14(2), 1984)
- Berger, C. u. a.: Kano's Methods for Understanding Customer-defined Quality (Center for Quality of Management Journal 2(4), 1993)
- Pichler, R.: Agile Product Management with Scrum (Addison-Wesley, 2010)
