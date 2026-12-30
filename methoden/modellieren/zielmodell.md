---
name: Zielmodell
kategorie: modellieren
vorgehen: klassisch
phase: verstehen
typ: Zielhierarchie
form: modell
aufwand: 2 bis 4 Stunden
werkzeuge: [Miro, draw.io]
reihenfolge: 14
status: entwurf
karte: V-18
---

Ordnet Ziele in einer Hierarchie vom Oberziel zu Teilzielen und Anforderungen, mit Abhängigkeiten und Konflikten.

## Wofür
Ein Zielmodell macht sichtbar, was ein Vorhaben erreichen soll und wie Ziele zusammenhängen. Oberziele werden in Teilziele zerlegt, bis daraus prüfbare Anforderungen entstehen. Beziehungen zeigen, welche Ziele sich stützen und welche sich widersprechen.

## Wann sinnvoll
- Wenn Stakeholder unterschiedliche oder widersprüchliche Ziele haben
- Wenn Anforderungen auf Ziele zurückführbar sein sollen
- Wenn der Zweck eines Vorhabens begründet werden muss

## Wann besser nicht
- Wenn die Ziele bereits in einer klaren Vision stehen und unstrittig sind
- Bei sehr kleinen Änderungen
- Wenn niemand bereit ist, Konflikte zu entscheiden

## Vorbereitung
- Stakeholder und ihre Interessen sammeln
- Oberziel formulieren
- Notation wählen (einfacher Baum oder KAOS, iStar)
- Zeit für Konfliktklärung einplanen

## Ablauf
1. Oberziel formulieren
2. In Teilziele zerlegen («wie?»)
3. Nach oben fragen («wozu?») und Lücken schliessen
4. Konflikte und Abhängigkeiten markieren
5. Blätter in Anforderungen überführen

## Regeln
- Ziele nutzen Verben und sind prüfbar
- Jede Ebene beantwortet «wie?» nach unten und «wozu?» nach oben
- Konflikte offen zeigen und entscheiden
- Jede Anforderung führt zu einem Ziel

## In der Praxis
Zielmodelle klären Diskussionen, weil sie Wunsch und Zweck trennen. Fragen Sie bei jeder Forderung «wozu?» und notieren Sie das Ziel dahinter. Zeigen Sie Konflikte, etwa Schnelligkeit gegen Sicherheit, im Modell, statt sie in einzelnen Anforderungen zu verstecken.

## Beispiel: Tourenplanung
Oberziel: Touren effizient planen. Teilziele: Konflikte früh erkennen, Auslastung sichtbar machen, Freigabe beschleunigen. Konflikt: Schnelle Freigabe gegen Vier-Augen-Prinzip. Anforderung unter Freigabe: Leitung bestätigt in der App.

## Empfehlung
Vorher liefern Stakeholder-Analyse und Produktvision die Ziele. Danach folgen Impact Mapping oder Anforderungen. Für ein reines Zielbild genügt die Produktvision.

## Lieferanten
- Auftraggeber
- Stakeholder
- Fachbereich

## Eingaben
- Beteiligte und Interessen >> [[stakeholder]] geliefert von
- Zielrichtung >> [[produktvision]] geliefert von

## Ergebnisse
- Zielhierarchie mit Konflikten
- Begründung für Anforderungen >> [[user-stories]] genutzt in
- Wirkungsziele >> [[impact-mapping]] weitergeführt in

## Konsumenten
- Auftraggeber
- Business Analysten
- Projektleitung

## Verknüpfungen
- vorher: [[stakeholder]] Wer verfolgt welche Ziele?
- vorher: [[produktvision]] Die Vision gibt die Richtung.
- danach: [[impact-mapping]] Wirkungen und Hebel werden konkret.
- danach: [[user-stories]] Anforderungen führen auf Ziele zurück.
- ergänzt: [[traceability]] Rückverfolgung zu den Zielen.
- vorher: [[konfliktloesung]] Geklärte Konflikte ändern Ziele.

## Karte
Teaser: Ziele von oben nach unten zerlegen, Konflikte zeigen und Anforderungen auf Ziele zurückführen.
Gut wenn: Ziele sind unklar oder widersprüchlich | Anforderungen brauchen Begründung | Der Zweck muss erklärt werden
Vorher: Stakeholder und Interessen sammeln | Oberziel formulieren
Besser nicht: Die Ziele stehen unstrittig in einer Vision
Regeln: Ziele sind prüfbar formuliert | Wie nach unten, wozu nach oben | Konflikte offen zeigen
- Oberziel formulieren
- In Teilziele zerlegen
- Nach oben prüfen
- Konflikte markieren
- Anforderungen ableiten

## Schaustück
Lage: Zwei Ziele beissen sich.
Form: baum
Gelungen weil: Der Konflikt steht im Modell und verschwindet nicht in einer Sitzung.

Wurzel: Mehr Familien bedienen
- Kürzer warten
  - Vorab reservieren
  - Grössen speichern
- Sicher fahren
  - Bindung immer im Laden prüfen
- !Konflikt
  - Prüfen kostet drei Minuten
  - Lösung: eigener Prüfplatz

## Quellen
- van Lamsweerde, A.: Requirements Engineering: From System Goals to UML Models to Software Specifications (Wiley, 2009)
- Pohl, K., Rupp, C.: Basiswissen Requirements Engineering (dpunkt.verlag, 5. Auflage 2021)
