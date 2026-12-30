# Methodenkatalog RE und BA

> Arbeitsanweisung für Claude und Vorgehensmodell: siehe `CLAUDE.md` und `docs/`.

**Online ansehen: https://goerks.github.io/methodenkatalog/**

Statische Webseite für Requirements Engineering und Business Analyse (klassisch und agil). Kein Build für die Seite selbst nötig: `index.html` im Browser öffnen oder per GitHub Pages veröffentlichen.

## Aufbau
- `methoden/<kategorie>/<id>.md` eine Datei pro Methode (hier wird gearbeitet)
- `tools/build.mjs` liest die Methoden, prüft sie und erzeugt `data/catalog.js`
- `data/catalog.js` erzeugt, nicht von Hand bearbeiten
- `js/app.js` Ansichten (Beispiele, Vergleichen, Landkarte, Karten drucken) und Artikel
- `js/schaustueck.js` zeichnet die ausgefüllten Beispiele, `methoden/vergleiche.json` enthält die Entscheidungssätze
- `js/visuals.js` kleine Grafiken zu einzelnen Methoden (Feld `grafik`)
- `css/style.css` Design mit hellem und dunklem Thema

## Neue Methode anlegen
1. Datei `methoden/<kategorie>/<id>.md` erstellen. Die ID ist der Dateiname: klein, mit Bindestrichen, ohne Umlaute.
2. Vorlage:

```markdown
---
name: Planning Poker
kategorie: priorisieren   # ermitteln, dokumentieren, modellieren, priorisieren, planen, absichern
vorgehen: agil            # klassisch, agil, beide
phase: bewerten           # verstehen, ermitteln, spezifizieren, bewerten, planen, absichern
typ: Schätzung
aufwand: 2 bis 5 Min. pro Story
werkzeuge: [Karten, Jira-Plugin]
grafik: poker             # optional, Name aus js/visuals.js
reihenfolge: 4            # optional, Position in der Kategorie
status: entwurf           # entwurf, geprueft, veroeffentlicht
---

Kurzbeschreibung in zwei Sätzen.

## Ablauf
1. Erster Schritt
2. Zweiter Schritt

## Regeln
- Eine Regel

## Beispiel: Titel des Beispiels
Text des Beispiels.

## Verknüpfungen
- vorher: [[user-stories]] Begründung in einem Satz.
- danach: [[product-backlog]] Begründung in einem Satz.
```

Arten der Verknüpfung: `vorher`, `danach`, `alternative` und `ergaenzt`. Die Detailseite zeigt nur Davor (bis 2), Danach (bis 3) und Alternativen (bis 2, mit Begründung) im Block «Einordnung»; die Reihenfolge der Einträge in der Methodendatei entscheidet, was bei Hubs gezeigt wird. `ergaenzt` erscheint nur auf der Wissenslandkarte (Schalter «Ergänzt-Linien») und im Seitenpanel. Die Begründung ist nur bei Alternativen wichtig. Der Build warnt, wenn sich Gegenrichtungen widersprechen.

3. `node tools/build.mjs` ausführen (Node 18 oder neuer). Der Prüfer meldet fehlende Pflichtfelder, unbekannte Verknüpfungen, doppelte IDs und Methoden, auf die niemand verweist. Pro Methode sind 3 bis 7 Verknüpfungen erlaubt.
4. Geänderte Dateien und `data/catalog.js` committen.

## Veröffentlichen mit GitHub Pages
Der Workflow `.github/workflows/pages.yml` prüft und baut den Katalog bei jedem Push auf `main` und veröffentlicht die Seite.
Einmalig einstellen: Repo-Einstellungen, Bereich Pages, Source auf **GitHub Actions** setzen.
Die Seite ist danach unter `https://<konto>.github.io/methodenkatalog/` erreichbar. Der Lauf ist unter Actions sichtbar. Schlägt der Prüfer an, wird nichts veröffentlicht.
Alternativ ohne Workflow: Source «Deploy from a branch», Branch `main`, Ordner `/ (root)`.


## Stand 0.2: Wissenslandkarte

- Startseite ist die **Wissenslandkarte**: Methoden als Punkte, organisch angeordnet (Kräftemodell in `js/graph.js`). Stark vernetzte Methoden liegen zentral. Farbe = Phase, Form = Typ.
- Neues Feld `form` (methode, artefakt, modell, meeting, werkzeug) und optional `kurz` (Kurzbezeichnung für die Karte).
- Werkzeuge liegen in `methoden/werkzeuge/`, haben keine eigenen Verknüpfungen und ergeben sich aus dem Feld `werkzeuge` der Methoden (mindestens zwei Methoden je Werkzeug).
- Rückverweise entstehen automatisch aus den Verknüpfungen (`js/core.js`).
- Dateien: `js/core.js` (Modell, Filter), `js/graph.js` (Karte), `js/app.js` (Ansichten), `js/visuals.js` (Grafiken).

## Stand 0.3

- Methodenseiten mit Wofür, Wann sinnvoll und besser nicht, Vorbereitung, Praxis, Empfehlung, Quellen.
- Abschnitte `Lieferanten`, `Eingaben`, `Ergebnisse`, `Konsumenten` (SIPOC). Eingaben und Ergebnisse verweisen mit `Text >> [[id]] Verb` auf andere Methoden. Die Seite zeigt sie in vier umschaltbaren Darstellungen (Weg, Tabelle, Artefaktfluss, Sätze).
- Karte für Touch: Antippen wählt, «Methode öffnen» öffnet, zwei Finger zoomen.

## Stand 0.4: Methodenkarten zum Drucken

- Ansicht «Karten»: Karten antippen (Warenkorb), 5 Sets nach Situation (`methoden/sets.json`), Legendenkarte, Bogenvorschau, Testblatt.
- Pro Methode: Front-Matter `karte: X-NN` (stabile Nummer, Präfix = Phase) und Abschnitt `## Karte` mit `Teaser:` (max. 105 Zeichen), `Gut wenn: A | B | C` (je 60), optional `Regeln: A | B | C` (je 62, sonst automatisch aus «Regeln»), `Vorher:` und `Besser nicht:` (derzeit ungenutzt) und 3 bis 5 Schritten (je 38). Kartenzusammenfassung: erste zwei Sätze aus «Wofür». `tools/build.mjs` prüft das.
- Format: A4 quer, 4 × 2 Karten à 65,75 × 94 mm, 6 mm Abstand für den Siegelrand, 8 mm Rand. Rückseiten sind gespiegelt angeordnet (Duplex, Wenden an der kurzen Kante). Testblatt zur Kontrolle der Wendekante.
- QR-Codes: `js/vendor/qrcode.js` (qrcode-generator 1.4.4, MIT); Ziel-URL in `js/cards.js` (`SITE`).
- Drucken: Browser-Druckdialog (A4 quer, 100 %, Hintergrund an), «Als PDF speichern» möglich.

### Kartengrafiken und 20 neue Methoden

- `js/kartengrafik.js`: eigene Grafiken (grosse Schrift) für Karten und Detailseiten, Schlüssel = Methoden-ID. Ausschnitte werden mit `tools/crop-kartengrafik.mjs` neu berechnet (Playwright), wenn Grafiken geändert werden.
- Neu: Customer Journey Map, Jobs to be Done, Value Proposition Canvas, Rich Picture, Empathy Map, Fokusgruppe, Brainstorming, Contextual Inquiry, Spike, Example Mapping, Entscheidungstabelle, Datenmodell, Sequenzdiagramm, Dot Voting, RICE, Kosten-Nutzen-Analyse, Affinity Estimation, Release-Planung, Usability-Test, Retrospektive (alle Entwurf).

## Stand 0.5

- 82 Methoden, 10 Werkzeuge, 92 Karten. Grafikstil «Dezent», Design «Linie und Schatten», Canvas-Grafiken mit benannten Teilbereichen, Factsheet je Methode (A4), Responsive-Skala.
- Prüfwerkzeuge in `tools/test/`, Vorschau-Build `tools/preview.py`, Dokumentation der Zusammenarbeit in `docs/`.

## Stand 0.6: Schaufenster

- **Beispiele** ist die Startseite: Die Wand zeigt ausgefüllte Ergebnisse, gefiltert nach Art des Ergebnisses, Phase und Zeit. Zuerst erscheinen zwölf, der Rest auf Knopfdruck oder über die Suche.
- **Artikel** beginnen mit dem Schaustück, dann folgen Ablauf, Vergleich, Ergebnisse davor und danach. Alles Weitere steht aufklappbar unter «Mehr dazu».
- **Vergleichen** stellt zwei Methoden nebeneinander (`#vergleich-moscow--wsjf`). `methoden/vergleiche.json` enthält die Paare mit Entscheidungssatz: `{"a": "id", "b": "id", "satz": "…"}`.
- Alte Adressen und die QR-Codes der gedruckten Karten gelten weiter. Kein dunkles Thema mehr.

### Abschnitt «Schaustück» (Pflicht für Methoden)
Alle Beispiele spielen im selben erfundenen Skiverleih. Der Abschnitt steht vor «Quellen»:

```markdown
## Schaustück
Lage: Zwölf Wochen bis zum Saisonstart.
Form: felder
Gelungen weil: Das Bezahlen liegt draussen, weil Gäste ohnehin zur Bindungsprüfung kommen müssen.

- Must :: Reservieren, Grössen, Rüstliste
- Won’t :: Online bezahlen, diese Saison
```

| Form | Schreibweise |
| --- | --- |
| `liste`, `ablauf`, `bildschirm` | `- Zeile` (Ablauf: `?` für eine Entscheidung) |
| `felder`, `gespraech` | `- Feld :: Text` |
| `tabelle` | Markdown-Tabelle |
| `vierfelder`, `baum` | `- Titel`, darunter eingerückt `  - Punkt` (Baum zuerst `Wurzel: …`) |
| `balken` | `- Name :: Wert 0 bis 100 :: Beschriftung` |
| `sequenz` | `Beteiligte: A \| B`, dann `- A > B :: Nachricht` |
| `stern` | `Mitte: …`, dann `- Name :: Text` |
| `klassen` | `- Name :: Feld \| Feld`, dann `Beziehung: …` |
| `zustaende` | `- von > nach :: Ereignis` |
| `code` | Block zwischen ``` |

Ein `!` am Anfang eines Textes hebt ihn hervor.

### Render
`render.yaml` beschreibt die Seite als statischen Dienst mit Vorschau je Pull Request. Einmalig in Render: New, Blueprint, dieses Repo wählen. `node tools/dist.mjs` stellt die Webseite im Ordner `dist/` zusammen.
