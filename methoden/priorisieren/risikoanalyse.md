---
name: Risikoanalyse
kurz: Risiken
kategorie: priorisieren
vorgehen: beide
phase: bewerten
typ: Analyse
form: methode
aufwand: 1 bis 2 Stunden
werkzeuge: [Excel, Miro]
grafik: risiko
reihenfolge: 6
status: entwurf
karte: B-06
---

Erfasst mögliche Risiken, bewertet Eintrittswahrscheinlichkeit und Auswirkung und legt Gegenmassnahmen fest.

## Wofür
Die Risikoanalyse identifiziert mögliche Ereignisse, die dem Vorhaben schaden, und bewertet sie nach Eintrittswahrscheinlichkeit und Auswirkung. Sie legt fest, welche Risiken zuerst behandelt werden, und macht Annahmen sichtbar.

## Wann sinnvoll
- Zu Beginn und bei grossen Änderungen
- Wenn das Vorhaben von Technik, Terminen oder Dritten abhängt
- Bei regulierten Bereichen

## Wann besser nicht
- Wenn die Liste nie angeschaut wird
- Wenn Zahlen nur geraten sind und keine Entscheidung folgt

## Vorbereitung
- Risikokategorien festlegen: Fachlich, technisch, organisatorisch, rechtlich
- Teilnehmende mit unterschiedlichen Sichten einladen
- Bewertungsskalen für Wahrscheinlichkeit und Auswirkung vereinbaren
- Vorlage mit Risiko, Ursache, Wirkung, Massnahme, Verantwortliche

## Ablauf
1. Risiken sammeln (Workshop, Checkliste)
2. Wahrscheinlichkeit und Auswirkung bewerten (z. B. 1 bis 3)
3. In der Risikomatrix einordnen
4. Gegenmassnahmen und Verantwortliche festlegen
5. Regelmässig überprüfen

## Regeln
- Jedes Risiko hat eine verantwortliche Person
- Gegenmassnahme oder bewusste Akzeptanz festhalten
- Hohe Risiken früh angehen

## In der Praxis
Formulieren Sie Risiken als Ursache-Wirkung-Satz («Wenn der Partner spät liefert, verschiebt sich der Start»). Bewerten Sie in einer Matrix und konzentrieren Sie sich auf die obersten. Jede Massnahme hat eine verantwortliche Person und ein Datum. Prüfen Sie die Liste regelmässig, zum Beispiel in jedem Sprint.

## Beispiel: Risiko Schnittstelle ERP
Wahrscheinlichkeit 3, Auswirkung 3 → hohes Risiko. Massnahme: früh einen Prototyp der Schnittstelle bauen.

## Empfehlung
Vorher liefern SWOT oder die 5-Whys-Analyse Kandidaten. Danach fliessen die Risiken in die Priorisierung (WSJF) und das Backlog, etwa als Spike-Stories.

## Lieferanten
- Projektleitung
- Fachbereich
- Technik

## Eingaben
- Lagebild >> [[swot]] geliefert von
- Ursachen >> [[five-whys]] geliefert von
- Erfahrungen aus ähnlichen Vorhaben

## Ergebnisse
- Risikoliste mit Bewertung und Massnahmen
- Risikominderung als Wert >> [[wsjf]] genutzt in
- Massnahmen als Einträge >> [[product-backlog]] aufgenommen in

## Konsumenten
- Projektleitung
- Product Owner
- Management

## Verknüpfungen
- vorher: [[swot]] Bedrohungen aus der SWOT-Analyse aufnehmen.
- vorher: [[five-whys]] Ursachen als Risiken erfassen.
- ergaenzt: [[wsjf]] Risikoreduktion ist Teil von WSJF.
- danach: [[product-backlog]] Risikoreiche Einträge früh einplanen.
- ergaenzt: [[nfr]] Viele Risiken betreffen Qualität.
- ergaenzt: [[change-management]] Änderungen verändern Risiken.

## Karte
Teaser: Mögliche Schäden finden, nach Wahrscheinlichkeit und Wirkung bewerten.
Gut wenn: Zu Beginn und bei grossen Änderungen | Abhängig von Technik, Terminen, Dritten | In regulierten Bereichen
Vorher: Kategorien und Skalen vereinbaren | Verschiedene Sichten einladen
Besser nicht: Die Liste wird nie angeschaut
- Risiken sammeln
- Als Wenn-dann-Satz formulieren
- Wahrscheinlichkeit und Wirkung
- Massnahme und Eigner
- Regelmässig überprüfen

## Schaustück
Lage: Was könnte den 12. Dezember verderben?
Form: tabelle
Gelungen weil: Zu jedem Risiko gibt es eine Massnahme, die vor dem Start erledigt sein kann.

| Risiko | Wahrsch. | Schaden | Massnahme |
| --- | --- | --- | --- |
| Gäste messen falsch | hoch | mittel | Messhilfe, Reservepaare |
| Kein Internet am Schalter | mittel | hoch | !Liste um 17 Uhr drucken |
| Beni fällt aus | tief | hoch | zweite Person einarbeiten |

## Quellen
- ISO 31000:2018, Risk management guidelines
- PMI: A Guide to the Project Management Body of Knowledge (PMBOK Guide), Risikomanagement
- IIBA: BABOK Guide, Version 3 (2015), Technik «Risk Analysis and Management»
