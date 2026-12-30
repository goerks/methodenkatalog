---
name: Root-Cause-Analyse (Ishikawa)
kurz: Ishikawa
kategorie: ermitteln
vorgehen: beide
phase: verstehen
typ: Ursachenanalyse
form: methode
aufwand: 1 bis 2 Stunden
werkzeuge: [Miro, Haftnotizen]
reihenfolge: 15
status: entwurf
karte: V-15
---

Sucht systematisch die Ursachen eines Problems und ordnet sie in Gruppen, im Ursache-Wirkungs-Diagramm nach Ishikawa.

## Wofür
Die Methode geht von einem klar benannten Problem aus und fragt nach möglichen Ursachen in festen Gruppen, etwa Mensch, Methode, Technik, Material, Umfeld und Organisation. Das Diagramm sieht aus wie eine Fischgräte, daher der Zweitname. Es verhindert, dass ein Team beim ersten Verdacht stehen bleibt.

## Wann sinnvoll
- Wenn ein Problem mehrere mögliche Ursachen haben kann
- Wenn ein Team verschiedene Sichten zusammentragen soll
- Wenn die eigentliche Ursache vor einer Lösung geklärt werden muss

## Wann besser nicht
- Wenn die Ursache offensichtlich und belegt ist
- Wenn das Problem unscharf formuliert ist: zuerst das Problem klären
- Als Ersatz für Messung und Daten

## Vorbereitung
- Problem als konkrete Wirkung formulieren
- Gruppen für Ursachen wählen
- Teilnehmende aus verschiedenen Bereichen einladen
- Fläche mit Fischgräte vorbereiten

## Ablauf
1. Problem als Wirkung an den Kopf schreiben
2. Ursachengruppen als Hauptäste anlegen
3. Mögliche Ursachen je Gruppe sammeln
4. Mit «Warum?» in die Tiefe fragen
5. Wahrscheinliche Ursachen markieren und prüfen

## Regeln
- Das Problem steht messbar am Kopf
- Zuerst sammeln, dann bewerten
- Ursachen sind Vermutungen, bis sie geprüft sind
- Keine Schuldzuweisung an Personen

## In der Praxis
Das Diagramm liefert Hypothesen, keine Wahrheit. Wählen Sie die zwei bis drei plausibelsten Ursachen und prüfen Sie diese mit Daten oder Beobachtung, bevor Sie Massnahmen planen. Wenn eine Kette von Gründen sehr linear wirkt, ist die Fünf-Warum-Frage oft schneller.

## Beispiel: Verspätete Touren
Problem: Touren starten im Schnitt 20 Minuten zu spät. Gruppe Mensch: Disponenten wechseln oft. Gruppe Methode: Freigabe erst am Morgen. Gruppe Technik: Karte lädt langsam. Gruppe Organisation: Fahrzeuge werden spät übergeben. Geprüft wird zuerst die späte Freigabe.

## Empfehlung
Vorher klärt die Gap-Analyse oder eine Beobachtung, wo das Problem liegt. Danach prüfen Sie die Ursachen und leiten Anforderungen oder Massnahmen ab. Bei einfachen Ketten reicht Five Whys.

## Lieferanten
- Betroffene Fachbereiche
- Team mit Prozesswissen

## Eingaben
- Beschriebenes Problem >> [[gap-analyse]] geliefert von
- Beobachtungen aus dem Alltag >> [[beobachtung]] geliefert von

## Ergebnisse
- Ursache-Wirkungs-Diagramm
- Liste geprüfter Ursachen
- Anforderungen und Massnahmen >> [[user-stories]] übernommen in

## Konsumenten
- Auftraggeber
- Team
- Prozessverantwortliche

## Verknüpfungen
- vorher: [[gap-analyse]] Die Lücke zeigt das Problem.
- vorher: [[beobachtung]] Beobachtung liefert Fakten zum Problem.
- danach: [[user-stories]] Aus geprüften Ursachen entstehen Anforderungen.
- alternative: [[five-whys]] Fünfmal Warum für einfache Ursachenketten.
- ergänzt: [[workshop]] Das Diagramm entsteht gut im Workshop.

## Karte
Teaser: Problem an den Kopf der Fischgräte, Ursachen in Gruppen sammeln und die wahrscheinlichsten prüfen.
Gut wenn: Mehrere Ursachen möglich | Sichten sollen zusammenkommen | Vor einer Lösung klären
Vorher: Problem messbar formulieren | Ursachengruppen wählen
Besser nicht: Die Ursache ist offensichtlich und belegt
Regeln: Problem messbar am Kopf | Erst sammeln, dann bewerten | Ursachen sind Vermutungen bis zur Prüfung
- Problem an den Kopf
- Gruppen als Äste anlegen
- Ursachen sammeln
- Mit Warum vertiefen
- Wahrscheinliche prüfen

## Schaustück
Lage: Warum passen jedes fünfte Mal die Schuhe nicht?
Form: baum
Gelungen weil: Geprüft statt geraten: Bei 14 von 20 Fällen war es die Reihenfolge der Anprobe.

Wurzel: Schuhe passen nicht
- Mensch
  - Gäste nennen die Strassenschuhgrösse
- Material
  - Zwei Marken fallen verschieden aus
- Ablauf
  - !Anprobe erst nach dem Bezahlen
- Umfeld
  - Zu wenig Sitzbänke

## Quellen
- Ishikawa, K.: Guide to Quality Control (Asian Productivity Organization, 1976)
- IIBA: BABOK Guide, Version 3 (2015), Technik «Root Cause Analysis»
