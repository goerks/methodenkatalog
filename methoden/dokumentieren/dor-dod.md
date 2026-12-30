---
name: Definition of Ready / Done
kurz: DoR / DoD
kategorie: dokumentieren
vorgehen: agil
phase: spezifizieren
typ: Qualitätsvereinbarung
form: artefakt
aufwand: 1 Stunde zur Einführung, danach laufend
werkzeuge: [Teamboard, Jira-Workflow, Wiki]
reihenfolge: 4
status: entwurf
karte: S-04
---

Zwei Checklisten des Teams: Wann ist eine Story bereit für den Sprint (Ready) und wann gilt sie als fertig (Done).

## Wofür
Die Definition of Ready (DoR) legt fest, wann eine Story bereit für den Sprint ist. Die Definition of Done (DoD) legt fest, wann sie wirklich fertig ist. Beide sind gemeinsame Qualitätsvereinbarungen des Teams und verhindern endlose Diskussionen über «fast fertig».

## Wann sinnvoll
- Wenn Stories unfertig in den Sprint kommen oder halbfertig bleiben
- Beim Aufbau eines neuen Teams
- Wenn mehrere Teams auf ein Produkt hinarbeiten

## Wann besser nicht
- Wenn die DoR zur starren Hürde wird, die Zusammenarbeit blockiert
- Wenn die Liste so lang ist, dass niemand sie liest

## Vorbereitung
- Aktuelle Probleme im Ablauf sammeln (Retrospektive)
- Das ganze Team einladen
- Beispiele aus anderen Teams oder dem Scrum Guide ansehen
- Sichtbaren Aushang oder Wikiseite vorsehen

## Ablauf
1. Im Team die Kriterien sammeln
2. Als kurze Checkliste formulieren
3. Sichtbar aufhängen oder im Tool hinterlegen
4. In Refinement und Review anwenden
5. In der Retrospektive anpassen

## Regeln
- Vom ganzen Team gemeinsam beschlossen
- Kurz halten (5 bis 8 Punkte)
- Done gilt für jede Story, ohne Ausnahme

## In der Praxis
Starten Sie klein mit fünf bis acht Punkten und erweitern Sie nur, wenn Fehler auftreten. DoD-Beispiele: Code geprüft, Tests grün, Dokumentation aktualisiert, vom Product Owner angeschaut. DoR-Beispiele: Nutzen klar, Akzeptanzkriterien vorhanden, geschätzt, Abhängigkeiten bekannt. Behandeln Sie die DoD als verbindlich und die DoR als Leitplanke.

## Beispiel: Beispiel DoR / DoD
Ready: Akzeptanzkriterien vorhanden, geschätzt, Abhängigkeiten geklärt, Mockup vorhanden.
Done: Code reviewt, Tests grün, Doku aktualisiert, vom Product Owner abgenommen.

## Empfehlung
Vorher helfen Stories und Akzeptanzkriterien, damit die Kriterien konkret werden. Danach prüfen Sie im Refinement gegen die DoR und im Review gegen die DoD.

## Lieferanten
- Das Team
- Product Owner
- Qualitätssicherung

## Eingaben
- Stories und Kriterien >> [[user-stories]] geliefert von
- Erfahrungen aus der Retrospektive
- Qualitätsanforderungen >> [[nfr]] geliefert von

## Ergebnisse
- Checkliste DoR
- Checkliste DoD
- Prüfmassstab für Reviews >> [[review]] genutzt in
- Bereitschaftsprüfung >> [[refinement]] genutzt in

## Konsumenten
- Entwicklungsteam
- Product Owner
- Scrum Master

## Verknüpfungen
- ergaenzt: [[user-stories]] Gilt für jede Story im Backlog.
- ergaenzt: [[refinement]] Im Refinement wird Ready hergestellt.
- ergaenzt: [[akzeptanzkriterien]] Erfüllte Kriterien sind Teil von Done.
- danach: [[review]] Prüfung im Sprint Review.

## Karte
Teaser: Zwei Checklisten: wann ist eine Story bereit (DoR), wann ist sie fertig (DoD).
Gut wenn: Stories bleiben halbfertig liegen | Neues Team oder mehrere Teams | Wenn mehrere Teams ein Produkt bauen
Vorher: Probleme im Ablauf sammeln | Ganzes Team einladen
Besser nicht: Die DoR wird zur starren Hürde
- Probleme im Ablauf sammeln
- Kurze Liste gemeinsam festlegen
- Sichtbar aushängen
- Bei Fehlern erweitern
- Regelmässig überprüfen

## Schaustück
Lage: Zwei Listen am Teamboard.
Form: tabelle
Gelungen weil: «Beni hat es ausprobiert» ist konkreter als jedes «getestet».

| Bereit, wenn | Fertig, wenn |
| --- | --- |
| Nutzen in einem Satz | Kriterien geprüft |
| Beispiel vom Schalter liegt vor | Beni hat es ausprobiert |
| Grösse höchstens 8 | Läuft auf Ritas altem Handy |
| Offene Fragen haben einen Namen | Hilfetext geschrieben |

## Quellen
- Schwaber, K., Sutherland, J.: The Scrum Guide (scrumguides.org, 2020)
- Rubin, K.: Essential Scrum (Addison-Wesley, 2012)
- Cohn, M.: Succeeding with Agile (Addison-Wesley, 2009)
