---
name: 5 Whys
kurz: 5 Whys
kategorie: ermitteln
vorgehen: beide
phase: verstehen
typ: Ursachenanalyse
form: methode
aufwand: 15 bis 30 Min.
werkzeuge: [Miro]
grafik: fivewhys
reihenfolge: 7
status: entwurf
karte: V-04
---

Fragt fünfmal nacheinander nach dem Warum, um von einem Symptom zur eigentlichen Ursache eines Problems zu kommen.

## Wofür
Die 5-Whys-Technik fragt mehrfach «Warum?», um von einem Symptom zur Ursache vorzudringen. Sie verhindert, dass ein Problem mit einer Lösung beantwortet wird, die an der eigentlichen Ursache vorbeigeht, und deckt oft den wahren Bedarf hinter einer Forderung auf.

## Wann sinnvoll
- Wenn jemand eine Lösung fordert, das Problem aber unklar ist
- Bei wiederkehrenden Fehlern oder Störungen
- Bei der Frage, warum eine Anforderung wichtig ist

## Wann besser nicht
- Bei komplexen Problemen mit mehreren gleichzeitigen Ursachen reicht eine Kette nicht
- Wenn Schuldzuweisung statt Ursachenforschung droht
- Wenn die Frage in zeitlichen Druck gerät

## Vorbereitung
- Problem oder Forderung in einem klaren Satz formulieren
- Teilnehmende, die das Problem kennen, einladen
- Whiteboard oder Haftnotizen bereitlegen
- 15 bis 30 Minuten einplanen

## Ablauf
1. Problem in einem Satz beschreiben
2. Fragen: Warum ist das passiert?
3. Zur Antwort erneut Warum fragen
4. Wiederholen, bis eine beeinflussbare Ursache erreicht ist
5. Massnahme gegen die Ursache festlegen und prüfen

## Regeln
- Von Fakten ausgehen, nicht von Vermutungen
- Nach Prozessen fragen, nicht nach Schuldigen
- Bei mehreren Ursachen mehrere Ketten bilden

## In der Praxis
Fünf ist ein Richtwert, nicht eine Pflicht: Hören Sie auf, wenn eine beeinflussbare Ursache erreicht ist. Fragen Sie nach Prozess und System, nicht nach Personen («Warum konnte das passieren?» statt «Wer war es?»). Prüfen Sie die Kette rückwärts: Würde die Ursache das Problem wirklich erklären? Bei verzweigten Ursachen verfolgen Sie mehrere Ketten.

## Beispiel: Falsch zugewiesene Touren
1 Fahrzeug doppelt vergeben. 2 Excel-Liste war nicht aktuell. 3 Änderungen kamen per Telefon. 4 Es gibt keinen gemeinsamen Stand. 5 Kein System für Tourenänderungen. Ursache: fehlendes zentrales System.

## Empfehlung
Vorher steht meist eine Beobachtung oder ein Interview, das ein Problem sichtbar gemacht hat. Danach formulieren Sie User Stories, die die Ursache beheben, und bewerten verbleibende Risiken in der Risikoanalyse.

## Lieferanten
- Fachanwender mit dem Problem
- Betrieb und Support

## Eingaben
- Beobachtetes Problem oder Forderung >> [[beobachtung]] geliefert von
- Konkrete Vorfälle und Daten
- Hintergrund aus Gesprächen >> [[interview]] geliefert von

## Ergebnisse
- Ursachenkette bis zur beeinflussbaren Ursache
- Neu formulierte Anforderung >> [[user-stories]] formuliert als
- Verbleibende Unsicherheiten >> [[risikoanalyse]] bewertet in

## Konsumenten
- Requirements Engineer
- Product Owner
- Entwicklungsteam

## Verknüpfungen
- vorher: [[beobachtung]] Beobachtete Probleme hinterfragen.
- ergaenzt: [[interview]] Im Interview nachfragen.
- ergaenzt: [[workshop]] Im Workshop gemeinsam durchführen.
- danach: [[risikoanalyse]] Ursachen fliessen in die Risiken ein.
- danach: [[user-stories]] Ursachen führen zu besseren Stories.
- alternative: [[root-cause-analyse]] Ishikawa hilft, wenn mehrere Ursachen zusammenwirken.
## Karte
Teaser: Mehrmals «Warum?» fragen, bis die beeinflussbare Ursache sichtbar wird.
Gut wenn: Eine Lösung wird gefordert, Problem unklar | Fehler oder Störungen kehren wieder | Wenn die Frage lautet: Warum ist das wichtig?
Vorher: Problem in einem Satz formulieren | Leute einladen, die es kennen
Besser nicht: Mehrere Ursachen: eine Kette reicht nicht
- Problem in einem Satz nennen
- Warum? Antwort aufschreiben
- Wiederholen bis zur Ursache
- Kette rückwärts prüfen
- Gegenmassnahme ableiten

## Schaustück
Lage: «Die Schlange ist zu lang.» Fünfmal nachfragen.
Form: ablauf
Gelungen weil: Am Ende steht etwas, das man ändern kann, und keine Person, die schuld ist.

- Die Schlange reicht bis zur Tür.
- Jede Person braucht am Schalter sechs Minuten.
- Beni misst und notiert Grösse, Gewicht und Schuh.
- Die Angaben vom letzten Jahr sind nicht auffindbar.
- !Mietzettel werden nach dem Datum abgelegt, nicht nach dem Namen.

## Quellen
- Ohno, T.: Toyota Production System (Productivity Press, 1988)
- Liker, J.: The Toyota Way (McGraw-Hill, 2004)
- IIBA: BABOK Guide, Version 3 (2015), Technik «Root Cause Analysis»
