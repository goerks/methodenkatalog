// Erzeugt von tools/build.mjs aus methoden/*/*.md, methoden/sets.json und methoden/vergleiche.json. Nicht von Hand bearbeiten.
const M = [
 {
  "id": "interview",
  "n": "Interview",
  "c": "erm",
  "f": "methode",
  "m": "beide",
  "ph": "ermitteln",
  "t": "Einzelgespräch",
  "kz": "Interview",
  "k": "Strukturiertes Einzelgespräch, um Wünsche, Probleme und Rahmenbedingungen einer Person aus erster Hand zu erfahren.",
  "aufwand": "30 bis 60 Min. pro Gespräch",
  "ab": [
   "Ziel und Leitfragen festlegen, Gesprächspartner auswählen",
   "Termin vereinbaren, Kontext kurz erklären",
   "Offene Fragen stellen, nachfragen, Beispiele verlangen",
   "Gesagtes am Ende zusammenfassen und bestätigen lassen",
   "Protokoll innerhalb von 24 Stunden erstellen und auswerten"
  ],
  "re": [
   "Offene Fragen vor geschlossenen Fragen",
   "Keine Lösungen vorschlagen, bevor das Problem klar ist",
   "Eine Person führt, eine zweite protokolliert"
  ],
  "bsp": {
   "t": "Interview mit Disponentin",
   "x": "Frage: «Erzählen Sie mir von der letzten Tourenplanung, die schiefging.» Antwort liefert drei konkrete Anforderungen: Warnung bei doppelter Fahrzeugbelegung, Ersatzfahrer-Vorschlag, Änderungsprotokoll."
  },
  "zw": "Das Interview holt Wissen, Erwartungen und Probleme direkt von einzelnen Personen. Es eignet sich besonders für Dinge, die in Dokumenten fehlen: unausgesprochene Annahmen, informelle Abläufe und persönliche Prioritäten. Ziel ist ein belastbares Bild der Bedürfnisse einer Person, nicht eine fertige Anforderungsliste.",
  "wa": [
   "Zu Beginn, wenn der Bereich noch fremd ist und Hintergrundwissen fehlt",
   "Bei Personen mit Schlüsselwissen, die in der Gruppe wenig sagen würden",
   "Bei heiklen Themen, die man nicht vor Kolleginnen und Kollegen bespricht"
  ],
  "wn": [
   "Wenn viele Personen dieselben Fragen beantworten sollen: dann Fragebogen",
   "Wenn Beteiligte sich erst untereinander einigen müssen: dann Workshop",
   "Wenn jemand sein Tun nicht in Worte fassen kann: dann Beobachtung"
  ],
  "vb": [
   "Ziel des Gesprächs und gewünschte Erkenntnisse in einem Satz festhalten",
   "Leitfaden mit offenen Fragen vorbereiten, grob nach Themen gegliedert",
   "Gesprächspartner und Rolle vorab recherchieren",
   "30 bis 60 Minuten in ruhigem Raum oder Videocall einplanen",
   "Notizbuch oder Aufnahme, bei Aufnahme vorab das Einverständnis einholen"
  ],
  "nr": "E-01",
  "kt": "Gespräch mit einer Person: was sie braucht, tut und stört.",
  "ks": [
   "Ziel und Leitfaden festlegen",
   "Offene Fragen stellen, zuhören",
   "Zu zweit: fragen und mitschreiben",
   "Notizen gleich ergänzen",
   "Protokoll bestätigen lassen"
  ],
  "gw": [
   "Der Bereich ist neu, Hintergrund fehlt",
   "Heikle Themen, die nicht in die Gruppe gehören",
   "Mit Schlüsselpersonen, die in Gruppen schweigen"
  ],
  "rg": [
   "Offene Fragen vor geschlossenen Fragen",
   "Keine Lösungen vorschlagen, bevor das Problem klar ist",
   "Eine Person führt, eine zweite protokolliert"
  ],
  "vk": [
   "Ziel in einem Satz festhalten",
   "Leitfaden mit offenen Fragen"
  ],
  "bn": "Viele gleiche Fragen: besser Fragebogen",
  "pr": "Offene Fragen («Erzählen Sie, wie der letzte Auftrag ablief») liefern mehr als Ja-Nein-Fragen. Wer Lösungen vorschlägt, lenkt das Gespräch: erst das Problem verstehen, dann über Lösungen reden. Bewährt hat sich, zu zweit zu gehen, eine Person fragt, die andere schreibt mit. Direkt nach dem Gespräch die Notizen ergänzen, solange die Erinnerung frisch ist, und der Person das Protokoll zur Bestätigung schicken.",
  "em": "Vorher sollten Sie wissen, wer die Beteiligten sind und wen Sie zuerst sprechen (Stakeholder-Analyse). Danach lohnt es sich, die Aussagen mehrerer Interviews zu Personas zu verdichten oder offene Streitpunkte in einem Workshop zu klären. Interviews allein bilden selten ein vollständiges Bild, kombinieren Sie sie mit Beobachtung oder Dokumentenanalyse.",
  "qu": [
   "Wiegers, K., Beatty, J.: Software Requirements (Microsoft Press, 3. Auflage 2013), Kapitel zu Interviews",
   "IIBA: BABOK Guide, Version 3 (2015), Technik «Interviews»",
   "Pohl, K., Rupp, C.: Basiswissen Requirements Engineering (dpunkt.verlag, 5. Auflage 2021), Kapitel «Arten von Ermittlungstechniken»"
  ],
  "io": {
   "lf": [
    "Fachanwender und Schlüsselpersonen",
    "Auftraggeber",
    "Fachbereichsleitung"
   ],
   "in": [
    {
     "t": "Stakeholderliste mit Ansprechpersonen",
     "to": "stakeholder",
     "v": "geliefert von"
    },
    {
     "t": "Interviewleitfaden"
    },
    {
     "t": "Hintergrunddokumente zum Fachbereich",
     "to": "dokumentenanalyse",
     "v": "aufbereitet durch"
    }
   ],
   "out": [
    {
     "t": "Gesprächsprotokoll mit bestätigten Aussagen"
    },
    {
     "t": "Rohe Anforderungen und Probleme",
     "to": "user-stories",
     "v": "formuliert als"
    },
    {
     "t": "Erkenntnisse für Zielgruppenprofile",
     "to": "persona",
     "v": "verdichtet zu"
    }
   ],
   "ko": [
    "Requirements Engineer und Business Analyst",
    "Produktverantwortliche",
    "Das Entwicklungsteam"
   ]
  },
  "li": [
   [
    "stakeholder",
    "vorher",
    "Wen interviewen? Die Stakeholder-Analyse liefert die Liste."
   ],
   [
    "workshop",
    "alternative",
    "Bei vielen Beteiligten und Konflikten ist ein Workshop effizienter."
   ],
   [
    "persona",
    "danach",
    "Aus mehreren Interviews lassen sich Personas verdichten."
   ],
   [
    "user-stories",
    "danach",
    "Erkenntnisse werden als User Stories festgehalten."
   ],
   [
    "prozessanalyse",
    "danach",
    "Die Aussagen werden am echten Ablauf gemessen."
   ],
   [
    "lean-canvas",
    "vorher",
    "Die riskantesten Annahmen liefern die Fragen."
   ],
   [
    "feature-tree",
    "danach",
    "Genannte Bedürfnisse werden zu Ästen im Baum."
   ]
  ],
  "tools": [
   "Interviewleitfaden",
   "Aufnahmegerät (mit Einverständnis)",
   "Miro"
  ],
  "s": "entwurf",
  "sb": [
   "Du fragst Beni nicht nach Wünschen, sondern nach dem letzten Samstag.",
   "q",
   [
    [
     "Du",
     "Wann ist es das letzte Mal schiefgegangen?"
    ],
    [
     "Beni",
     "Letzten Samstag. Eine Mutter ging ohne Ski, der Kurs hatte schon begonnen."
    ],
    [
     "Du",
     "Was hast du da gerade gemacht?"
    ],
    [
     "Beni",
     "!Einen Mietzettel vom Vorjahr gesucht. Zehn Minuten."
    ]
   ],
   "Eine Geschichte mit Zeit, Ort und Folge. Daraus wird eine Anforderung."
  ]
 },
 {
  "id": "workshop",
  "n": "Anforderungsworkshop",
  "c": "erm",
  "f": "meeting",
  "m": "beide",
  "ph": "ermitteln",
  "t": "Gruppenarbeit",
  "kz": "Workshop",
  "k": "Moderierte Sitzung mit mehreren Beteiligten, in der Anforderungen gemeinsam gesammelt, geklärt und abgestimmt werden.",
  "aufwand": "2 bis 4 Stunden, Vorbereitung 1 Tag",
  "ab": [
   "Ziel, Agenda und Teilnehmer festlegen",
   "Einstieg: Ziel und Spielregeln klären",
   "Ideen sammeln (z. B. Brainwriting), dann clustern",
   "Cluster diskutieren und gemeinsam bewerten",
   "Ergebnisse fotografieren, Aktionen und Verantwortliche festhalten"
  ],
  "re": [
   "Moderator ist neutral und gehört nicht zum Entscheiderkreis",
   "Zeitboxen für jeden Block",
   "Entscheidungen sofort sichtbar festhalten"
  ],
  "bsp": {
   "t": "Workshop «Kundenportal»",
   "x": "Acht Personen aus Vertrieb, Support und IT sammeln in 15 Minuten 40 Karten. Nach dem Clustern bleiben 6 Themenblöcke, die direkt in Epics überführt werden."
  },
  "zw": "Der Anforderungsworkshop bringt Beteiligte mit unterschiedlichen Sichten für eine begrenzte Zeit zusammen, um gemeinsam Anforderungen zu erarbeiten, Konflikte zu klären und Entscheidungen zu treffen. Sein Vorteil gegenüber Einzelgesprächen: Widersprüche kommen sofort auf den Tisch und werden vor Ort aufgelöst.",
  "wa": [
   "Wenn mehrere Bereiche betroffen sind und sich einigen müssen",
   "Wenn ein gemeinsames Verständnis wichtiger ist als Detailtiefe",
   "Zum Priorisieren, Modellieren oder Planen mit mehreren Beteiligten"
  ],
  "wn": [
   "Wenn keine Entscheidungsträger teilnehmen können",
   "Wenn Beteiligte stark hierarchisch zueinander stehen und offene Aussagen nicht zu erwarten sind",
   "Wenn das Ziel unklar ist: ohne Ziel wird es eine lange Besprechung"
  ],
  "vb": [
   "Ziel, erwartetes Ergebnis und Agenda schriftlich festlegen",
   "Teilnehmende gezielt einladen, mit Entscheidungsbefugnis, nicht mehr als 8 bis 10",
   "Moderation und Protokollführung trennen",
   "Raum mit Wänden oder digitales Whiteboard, Haftnotizen, Stifte, Flipchart, Timer",
   "Pausen und Zeitboxen je Agendapunkt planen",
   "Vorab kurze Einführung oder Unterlagen an alle senden"
  ],
  "nr": "E-02",
  "kt": "Moderierte Sitzung, in der Beteiligte Anforderungen gemeinsam klären und entscheiden.",
  "ks": [
   "Ziel und Agenda festlegen",
   "Richtige Leute einladen",
   "Ideen sammeln, Zeitboxen setzen",
   "Ergebnisse sofort sichtbar machen",
   "Protokoll mit Entscheiden senden"
  ],
  "gw": [
   "Mehrere Bereiche müssen sich einigen",
   "Gemeinsames Bild zählt mehr als Detail",
   "Zum Priorisieren und Modellieren im Team"
  ],
  "rg": [
   "Moderator ist neutral und gehört nicht zum Entscheiderkreis",
   "Zeitboxen für jeden Block",
   "Entscheidungen sofort sichtbar festhalten"
  ],
  "vk": [
   "Ziel und Agenda schriftlich festlegen",
   "Moderation und Protokoll trennen"
  ],
  "bn": "Entscheider können nicht teilnehmen",
  "pr": "Ein guter Workshop hat eine klare Regel: Alle Beiträge zählen, Diskussionen werden zeitlich begrenzt, offene Punkte kommen auf einen Themenspeicher. Die Moderation steuert den Prozess, nicht den Inhalt. Visualisieren Sie Zwischenergebnisse sofort (Clustern, Punkte kleben), das macht Einigkeit sichtbar. Typische Fehler sind zu viele Themen, fehlende Entscheider und ein Ergebnis, das niemand nachträglich zusammenträgt.",
  "em": "Vorher sollten die Stakeholder bekannt sein und möglichst einige Einzelinterviews stattgefunden haben, damit nicht alle bei null starten. Direkt danach das Protokoll mit Entscheidungen und offenen Punkten verschicken. Meist folgen Priorisierung (MoSCoW) oder Story Mapping, je nachdem ob agil oder klassisch gearbeitet wird.",
  "qu": [
   "Gottesdiener, E.: Requirements by Collaboration (Addison-Wesley, 2002)",
   "IIBA: BABOK Guide, Version 3 (2015), Technik «Workshops»",
   "Wiegers, K., Beatty, J.: Software Requirements (Microsoft Press, 3. Auflage 2013)"
  ],
  "io": {
   "lf": [
    "Stakeholder und Fachexperten",
    "Auftraggeber",
    "Moderation"
   ],
   "in": [
    {
     "t": "Teilnehmerliste mit Rollen",
     "to": "stakeholder",
     "v": "geliefert von"
    },
    {
     "t": "Agenda und Ziel des Workshops"
    },
    {
     "t": "Vorgängige Interviewergebnisse",
     "to": "interview",
     "v": "geliefert von"
    }
   ],
   "out": [
    {
     "t": "Gemeinsame Anforderungsliste",
     "to": "moscow",
     "v": "priorisiert durch"
    },
    {
     "t": "Story Map als Ausgangspunkt",
     "to": "story-mapping",
     "v": "weitergeführt in"
    },
    {
     "t": "Entscheidungsprotokoll und offene Punkte"
    }
   ],
   "ko": [
    "Product Owner und Requirements Engineer",
    "Entwicklungsteam",
    "Auftraggeber"
   ]
  },
  "li": [
   [
    "stakeholder",
    "vorher",
    "Teilnehmerkreis aus der Stakeholder-Analyse ableiten."
   ],
   [
    "moscow",
    "danach",
    "Gesammelte Anforderungen im Workshop mit MoSCoW einordnen."
   ],
   [
    "story-mapping",
    "danach",
    "Ergebnisse als Story Map ordnen."
   ],
   [
    "interview",
    "alternative",
    "Für sensible Themen sind Einzelgespräche offener."
   ],
   [
    "root-cause-analyse",
    "ergaenzt",
    "«Root-Cause-Analyse (Ishikawa)» ergänzt diese Methode."
   ],
   [
    "konfliktloesung",
    "ergaenzt",
    "«Konfliktlösung bei Anforderungen» ergänzt diese Methode."
   ]
  ],
  "tools": [
   "Miro",
   "Mural",
   "Haftnotizen",
   "Flipchart"
  ],
  "s": "entwurf",
  "sb": [
   "Drei Stunden, sechs Leute, ein Ziel.",
   "t",
   [
    [
     "Zeit",
     "Was",
     "Ergebnis"
    ],
    [
     "13:00",
     "Samstag nachspielen, mit echten Ski",
     "Liste der Engpässe"
    ],
    [
     "13:50",
     "Einzeln Ideen notieren",
     "24 Zettel"
    ],
    [
     "14:30",
     "Punkte kleben",
     "3 Favoriten"
    ],
    [
     "15:10",
     "Entscheiden und verteilen",
     "!Wer macht was bis Freitag"
    ]
   ],
   "Jeder Block endet mit etwas, das man fotografieren kann."
  ]
 },
 {
  "id": "beobachtung",
  "n": "Beobachtung (Contextual Inquiry)",
  "c": "erm",
  "f": "methode",
  "m": "beide",
  "ph": "ermitteln",
  "t": "Feldstudie",
  "kz": "Beobachtung",
  "k": "Anwender bei der echten Arbeit beobachten und dabei Fragen stellen. Zeigt, was Menschen tun, nicht nur, was sie sagen.",
  "aufwand": "Halber bis ganzer Tag pro Person",
  "ab": [
   "Beobachtungsziel und Arbeitsumgebung klären",
   "Person bei der Arbeit begleiten, möglichst wenig stören",
   "Auffälligkeiten, Umwege und Workarounds notieren",
   "Kurze Nachfragen an passenden Stellen",
   "Beobachtungen in Probleme und Anforderungen übersetzen"
  ],
  "re": [
   "Beobachten, nicht bewerten",
   "Echte Arbeitssituation statt Vorführung",
   "Datenschutz und Einverständnis vorher klären"
  ],
  "bsp": {
   "t": "Lagerarbeiter",
   "x": "Beobachtung: Scanner wird zweimal pro Palette abgelegt, weil der Bildschirm im Sonnenlicht unlesbar ist. Anforderung: kontrastreicher Modus und grosse Schrift."
  },
  "zw": "Bei der Beobachtung schauen Sie Menschen bei ihrer Arbeit zu, in ihrer echten Umgebung. Dadurch erfahren Sie, was Menschen tun, nicht nur, was sie sagen, dass sie tun. Besonders wertvoll ist sie für eingeübte Abläufe, Umgehungslösungen und Medienbrüche, die im Interview kaum zur Sprache kommen.",
  "wa": [
   "Bei Abläufen, die sich schwer beschreiben lassen",
   "Wenn Sie vermuten, dass Menschen anders arbeiten als dokumentiert",
   "Vor dem Entwurf einer neuen Lösung, um echte Probleme zu finden"
  ],
  "wn": [
   "Wenn die Arbeit vertraulich ist und keine Beobachtung erlaubt wird",
   "Wenn der Ablauf selten oder über Wochen verteilt stattfindet",
   "Wenn die Beobachtung die Arbeit stark stört"
  ],
  "vb": [
   "Beobachtungsziel und Fokus festlegen, etwa «Auftragserfassung»",
   "Genehmigung von Führung und Betroffenen einholen",
   "Beobachtungsbogen mit Spalten für Zeit, Handlung, Auffälligkeit",
   "Notizblock, bei Fotos vorher Einverständnis",
   "Mindestens einen halben Arbeitstag pro Person einplanen"
  ],
  "nr": "E-03",
  "kt": "Menschen bei der echten Arbeit zusehen: Was sie tun, nicht was sie sagen.",
  "ks": [
   "Fokus und Erlaubnis klären",
   "Ruhig mitgehen, nichts erklären",
   "Handlung und Deutung trennen",
   "Auffälligkeiten festhalten",
   "Eindrücke im Gespräch prüfen"
  ],
  "gw": [
   "Abläufe lassen sich schwer beschreiben",
   "Verdacht: Alltag weicht von Doku ab",
   "Vor dem Lösungsentwurf, um echte Probleme zu sehen"
  ],
  "rg": [
   "Beobachten, nicht bewerten",
   "Echte Arbeitssituation statt Vorführung",
   "Datenschutz und Einverständnis vorher klären"
  ],
  "vk": [
   "Fokus und Ziel festlegen",
   "Erlaubnis der Betroffenen holen"
  ],
  "bn": "Arbeit ist vertraulich, kein Zutritt",
  "pr": "Ankommen und zurückhalten: Sie sind Gast, nicht Prüfer. Notieren Sie Beobachtungen und Deutungen getrennt. Fragen stellen Sie am besten in Pausen oder in der Variante «Meister und Lehrling», bei der die Person erklärt, was sie tut. Achten Sie auf Medienbrüche, Zettel am Bildschirm, doppelte Eingaben und Wartezeiten. Das sind meist die besten Hinweise auf Verbesserungen.",
  "em": "Vorher helfen ein erstes Interview und eine Stakeholder-Analyse, um die richtigen Personen zu wählen. Nachher werden die Beobachtungen zu Aktivitätsdiagrammen und Personas verdichtet. Gleichen Sie Ihre Eindrücke in einem Folgeinterview ab, um Fehldeutungen zu vermeiden.",
  "qu": [
   "Beyer, H., Holtzblatt, K.: Contextual Design (Morgan Kaufmann, 1998)",
   "IIBA: BABOK Guide, Version 3 (2015), Technik «Observation»",
   "Pohl, K., Rupp, C.: Basiswissen Requirements Engineering (dpunkt.verlag, 5. Auflage 2021)"
  ],
  "io": {
   "lf": [
    "Fachanwender am Arbeitsplatz",
    "Teamleitungen"
   ],
   "in": [
    {
     "t": "Beobachtungsfokus und Zielgruppe"
    },
    {
     "t": "Beobachtungsbogen"
    },
    {
     "t": "Gespräche zur Vorbereitung",
     "to": "interview",
     "v": "ergänzt durch"
    }
   ],
   "out": [
    {
     "t": "Beobachtungsnotizen mit Fotos"
    },
    {
     "t": "Ist-Ablauf der Tätigkeit",
     "to": "aktivitaetsdiagramm",
     "v": "dargestellt als"
    },
    {
     "t": "Hinweise für Zielgruppenprofile",
     "to": "persona",
     "v": "einfliessend in"
    }
   ],
   "ko": [
    "Business Analyst",
    "UX-Design",
    "Entwicklungsteam"
   ]
  },
  "li": [
   [
    "interview",
    "ergaenzt",
    "Im Anschluss ein Interview, um das Beobachtete zu klären."
   ],
   [
    "persona",
    "danach",
    "Beobachtungen fliessen in Personas ein."
   ],
   [
    "aktivitaetsdiagramm",
    "danach",
    "Den beobachteten Ablauf als Aktivitätsdiagramm modellieren."
   ],
   [
    "root-cause-analyse",
    "danach",
    "Beobachtete Störungen sind der Kopf des Fischs."
   ],
   [
    "prozessanalyse",
    "ergaenzt",
    "«Prozessanalyse (Ist-Aufnahme)» ergänzt diese Methode."
   ]
  ],
  "tools": [
   "Notizen",
   "Foto (mit Einverständnis)",
   "Beobachtungsbogen"
  ],
  "s": "entwurf",
  "sb": [
   "Eine Stunde neben dem Schalter, nur schauen.",
   "l",
   [
    "08:31 Beni misst ein Kind und schreibt auf den Handrücken.",
    "08:36 Nadja ruft eine Nummer, niemand hört sie.",
    "!08:44 Drei Familien ziehen die Schuhe selbst aus dem Regal.",
    "08:52 Beni räumt falsche Grössen zurück."
   ],
   "Dass Gäste sich selbst bedienen, hat in keinem Gespräch jemand erwähnt."
  ]
 },
 {
  "id": "stakeholder",
  "n": "Stakeholder-Analyse",
  "c": "erm",
  "f": "methode",
  "m": "beide",
  "ph": "verstehen",
  "t": "Analyse",
  "kz": "Stakeholder",
  "k": "Identifiziert alle Personen und Gruppen mit Einfluss oder Interesse am Vorhaben und legt fest, wie man mit ihnen umgeht.",
  "aufwand": "1 bis 2 Stunden, laufend aktualisieren",
  "ab": [
   "Alle Betroffenen und Beteiligten sammeln",
   "Nach Einfluss und Interesse einordnen",
   "Erwartungen und mögliche Konflikte notieren",
   "Kommunikationsstrategie je Gruppe festlegen",
   "Regelmässig überprüfen"
  ],
  "re": [
   "Auch stille und indirekt Betroffene aufnehmen",
   "Liste ist nicht öffentlich, wenn sie Bewertungen enthält"
  ],
  "bsp": {
   "t": "Einfluss-Interesse-Matrix",
   "x": "Geschäftsleitung: hoher Einfluss, mittleres Interesse, eng informieren. Support-Team: geringer Einfluss, hohes Interesse, früh einbinden und Feedback holen."
  },
  "zw": "Die Stakeholder-Analyse klärt, wer vom Vorhaben betroffen ist oder es beeinflusst, was diese Personen erwarten und wie stark sie einbezogen werden sollten. Sie verhindert, dass wichtige Stimmen vergessen werden und dass Anforderungen nur aus der Sicht der lautesten Person entstehen.",
  "wa": [
   "Ganz am Anfang, bevor Anforderungen erhoben werden",
   "Wenn das Vorhaben viele Bereiche oder externe Parteien betrifft",
   "Bei Konflikten über Ziele oder Prioritäten, um Positionen zu verstehen"
  ],
  "wn": [
   "Bei sehr kleinen Vorhaben mit einem klaren Nutzerkreis genügt eine kurze Liste",
   "Wenn die Analyse zum Selbstzweck wird und nie aktualisiert wird"
  ],
  "vb": [
   "Erste Liste durch Brainstorming mit Auftraggeber und Team sammeln",
   "Matrix mit Einfluss und Interesse vorbereiten (Whiteboard oder Tabelle)",
   "Vertrauliche Behandlung klären, denn die Bewertung einzelner Personen ist sensibel",
   "30 bis 90 Minuten mit zwei bis vier Personen einplanen"
  ],
  "nr": "V-01",
  "kt": "Wer ist betroffen, wer entscheidet, wer kann blockieren? Einfluss und Interesse sichtbar machen.",
  "ks": [
   "Betroffene sammeln",
   "Einfluss und Interesse bewerten",
   "Einbindung je Gruppe festlegen",
   "Vertraulich dokumentieren",
   "Bei Meilensteinen aktualisieren"
  ],
  "gw": [
   "Ganz am Anfang, vor der Erhebung",
   "Viele Bereiche oder externe Parteien",
   "Bei Konflikten über Ziele oder Prioritäten"
  ],
  "rg": [
   "Liste regelmässig aktualisieren",
   "Einfluss und Interesse getrennt bewerten",
   "Bewertung vertraulich behandeln"
  ],
  "vk": [
   "Erste Liste im Team sammeln",
   "Vertraulichkeit der Bewertung klären"
  ],
  "bn": "Sehr kleines Vorhaben: Liste genügt",
  "pr": "Fragen Sie sich je Gruppe: Wer nutzt, wer bezahlt, wer entscheidet, wer wird betroffen, wer kann blockieren? Bewerten Sie nach Einfluss und Interesse und leiten Sie daraus die Strategie ab: eng einbinden, informieren, zufriedenstellen oder beobachten. Die Analyse ist ein lebendes Dokument. Prüfen Sie sie bei jedem Meilenstein und gehen Sie vertraulich damit um.",
  "em": "Vorher ist ein Kontextdiagramm nützlich, weil es externe Parteien sichtbar macht. Danach folgen Interviews mit den Schlüsselpersonen und der Anforderungsworkshop. Aus den Gruppen entstehen später Personas, wenn Nutzer im Zentrum stehen.",
  "qu": [
   "Mendelow, A.: Environmental Scanning – The Impact of the Stakeholder Concept (ICIS, 1981)",
   "IIBA: BABOK Guide, Version 3 (2015), Technik «Stakeholder List, Map, or Personas»",
   "Pohl, K., Rupp, C.: Basiswissen Requirements Engineering (dpunkt.verlag, 5. Auflage 2021)"
  ],
  "io": {
   "lf": [
    "Auftraggeber",
    "Projektleitung",
    "Fachbereiche"
   ],
   "in": [
    {
     "t": "Projektauftrag und Ziele"
    },
    {
     "t": "Organigramm"
    },
    {
     "t": "Systemgrenzen und externe Parteien",
     "to": "kontextdiagramm",
     "v": "ergänzt durch"
    }
   ],
   "out": [
    {
     "t": "Stakeholderliste mit Rolle, Interessen und Einfluss"
    },
    {
     "t": "Einbindungsplan je Gruppe"
    },
    {
     "t": "Reihenfolge der Gespräche",
     "to": "interview",
     "v": "genutzt für"
    }
   ],
   "ko": [
    "Requirements Engineer",
    "Projektleitung",
    "Product Owner"
   ]
  },
  "li": [
   [
    "kontextdiagramm",
    "ergaenzt",
    "Das Kontextdiagramm zeigt die externen Akteure."
   ],
   [
    "interview",
    "danach",
    "Schlüsselpersonen einzeln befragen."
   ],
   [
    "workshop",
    "danach",
    "Teilnehmer für Workshops auswählen."
   ],
   [
    "persona",
    "danach",
    "Nutzergruppen zu Personas verdichten."
   ],
   [
    "design-thinking",
    "danach",
    "Die Liste zeigt, mit wem man zuerst spricht."
   ],
   [
    "zielmodell",
    "danach",
    "Jede Gruppe bringt eigene Ziele ein."
   ],
   [
    "capability-map",
    "danach",
    "Die Fachverantwortlichen beurteilen die Reife."
   ]
  ],
  "tools": [
   "Matrix (Einfluss/Interesse)",
   "Miro",
   "Excel"
  ],
  "s": "entwurf",
  "vis": "stakeholder",
  "sb": [
   "Rita, die Inhaberin, will online reservieren lassen. Wen betrifft das?",
   "t",
   [
    [
     "Wer",
     "Einfluss",
     "Will",
     "Einbinden"
    ],
    [
     "Rita, Inhaberin",
     "hoch",
     "kürzere Schlange",
     "wöchentlich entscheiden"
    ],
    [
     "Beni, Schalter",
     "mittel",
     "weniger Hektik",
     "jede Demo"
    ],
    [
     "Nadja, Werkstatt",
     "!hoch",
     "Ski am Vorabend bereit",
     "!bisher vergessen"
    ],
    [
     "Skischule",
     "mittel",
     "Gruppen vor neun",
     "einmal im Monat"
    ],
    [
     "Gäste",
     "tief",
     "schnell auf die Piste",
     "Tests am Samstag"
    ]
   ],
   "Die Werkstatt fehlte auf jeder Liste. Ohne sie sind reservierte Ski nicht eingestellt."
  ]
 },
 {
  "id": "persona",
  "n": "Persona",
  "c": "erm",
  "f": "artefakt",
  "m": "agil",
  "ph": "verstehen",
  "t": "Nutzerprofil",
  "kz": "Persona",
  "k": "Fiktive, aber datenbasierte Beschreibung einer typischen Nutzerin mit Zielen, Frust und Kontext. Hilft dem Team, für echte Menschen zu entscheiden.",
  "aufwand": "2 bis 3 Stunden pro Persona",
  "ab": [
   "Interviews und Beobachtungen auswerten",
   "Muster in Zielen und Verhalten erkennen",
   "Typische Profile mit Name, Rolle, Zielen und Frust beschreiben",
   "Im Team teilen und aufhängen",
   "Mit neuen Erkenntnissen aktualisieren"
  ],
  "re": [
   "Auf Daten stützen, nicht auf Annahmen",
   "Wenige Personas (2 bis 4) statt viele",
   "Keine Stereotype, sondern Verhalten beschreiben"
  ],
  "bsp": {
   "t": "Persona «Rosa, Disponentin»",
   "x": "52 Jahre, plant täglich 30 Touren, will schnelle Übersicht. Frust: Änderungen kommen per Telefon und gehen verloren."
  },
  "zw": "Eine Persona ist ein erfundenes, aber aus echten Daten abgeleitetes Profil einer typischen Nutzergruppe mit Namen, Zielen, Frustrationen und Kontext. Sie gibt dem Team ein gemeinsames Bild, für wen es baut, und ersetzt die vage Aussage «der Benutzer».",
  "wa": [
   "Wenn das Team unterschiedliche Vorstellungen von den Nutzern hat",
   "Vor dem Schreiben von User Stories oder Entwerfen von Oberflächen",
   "Wenn mehrere sehr verschiedene Nutzergruppen bedient werden"
  ],
  "wn": [
   "Wenn keine echten Daten vorliegen: dann zuerst Interviews oder Beobachtung",
   "Wenn nur ein sehr kleiner, bekannter Nutzerkreis existiert",
   "Wenn die Persona als Dekoration dient und nie verwendet wird"
  ],
  "vb": [
   "Interviews, Beobachtungen oder Nutzungsdaten sammeln",
   "Muster in Zielen, Aufgaben und Hindernissen suchen (Affinitätsdiagramm)",
   "Vorlage vorbereiten: Name, Foto, Rolle, Ziele, Frust, Zitat, Kontext",
   "1 bis 2 Stunden Workshop mit dem Team einplanen"
  ],
  "nr": "V-02",
  "kt": "Ein erfundenes, datenbasiertes Profil einer typischen Nutzergruppe mit Zielen und Frust.",
  "ks": [
   "Interviews und Daten sammeln",
   "Muster in Zielen suchen",
   "3 bis 5 Profile ausarbeiten",
   "Zitate aus Gesprächen nutzen",
   "Sichtbar aufhängen, verwenden"
  ],
  "gw": [
   "Das Team sieht die Nutzer verschieden",
   "Vor User Stories und Oberflächen",
   "Bei mehreren sehr verschiedenen Nutzergruppen"
  ],
  "rg": [
   "Auf Daten stützen, nicht auf Annahmen",
   "Wenige Personas (2 bis 4) statt viele",
   "Keine Stereotype, sondern Verhalten beschreiben"
  ],
  "vk": [
   "Interviews und Nutzungsdaten sammeln",
   "Muster in Zielen und Frust suchen"
  ],
  "bn": "Ohne echte Daten: erst Interviews führen",
  "pr": "Drei bis fünf Personas reichen. Eine Persona pro Nutzergruppe, mit klarer primärer Persona, die Entscheidungen leitet. Verwenden Sie Zitate und Details aus echten Gesprächen, erfundene Eigenschaften ohne Datenbasis führen in die Irre. Hängen Sie die Personas sichtbar auf und beziehen Sie sich in Diskussionen darauf («Würde Frau Keller das so tun?»).",
  "em": "Vorher müssen Interviews oder Beobachtungen vorliegen, sonst entsteht ein Wunschbild. Danach schreiben Sie User Stories aus der Sicht der Persona und prüfen Entwürfe an Prototypen mit echten Vertretern der Gruppe.",
  "qu": [
   "Cooper, A.: The Inmates Are Running the Asylum (Sams, 1999)",
   "Pruitt, J., Adlin, T.: The Persona Lifecycle (Morgan Kaufmann, 2006)",
   "IIBA: BABOK Guide, Version 3 (2015), Technik «Stakeholder List, Map, or Personas»"
  ],
  "io": {
   "lf": [
    "Interviewpartner und beobachtete Nutzer",
    "UX-Research",
    "Support und Vertrieb als Datenquellen"
   ],
   "in": [
    {
     "t": "Interviewnotizen",
     "to": "interview",
     "v": "geliefert von"
    },
    {
     "t": "Beobachtungsnotizen",
     "to": "beobachtung",
     "v": "geliefert von"
    },
    {
     "t": "Nutzungsdaten und Umfragen"
    }
   ],
   "out": [
    {
     "t": "Personenprofile mit Zielen und Frust"
    },
    {
     "t": "Rolle in User Stories («Als …»)",
     "to": "user-stories",
     "v": "verwendet in"
    },
    {
     "t": "Testpersonen für Prototypen",
     "to": "prototyping",
     "v": "genutzt in"
    }
   ],
   "ko": [
    "Das ganze Team",
    "Product Owner",
    "UX-Design"
   ]
  },
  "li": [
   [
    "interview",
    "vorher",
    "Interviews liefern die Datengrundlage."
   ],
   [
    "beobachtung",
    "vorher",
    "Beobachtungen zeigen echtes Verhalten."
   ],
   [
    "user-stories",
    "danach",
    "Personas sind Rollen in User Stories («Als Disponentin ...»)."
   ],
   [
    "lean-canvas",
    "danach",
    "Die Rolle füllt das Feld Kundensegment."
   ],
   [
    "wireframes",
    "danach",
    "Die Rolle bestimmt, was zuerst auf dem Bildschirm steht."
   ]
  ],
  "tools": [
   "Persona-Vorlage",
   "Miro",
   "Figma"
  ],
  "s": "entwurf",
  "sb": [
   "Aus acht Gesprächen am Schalter entsteht eine Rolle.",
   "f",
   [
    [
     "Name",
     "Sandra Keller, mit zwei Kindern"
    ],
    [
     "Ziel",
     "Um neun stehen die Kinder bei der Skilehrerin."
    ],
    [
     "Hindernis",
     "Sie weiss die Schuhgrössen nicht auswendig."
    ],
    [
     "Verhalten",
     "Bucht am Vorabend im Bett, am Handy."
    ],
    [
     "Zitat",
     "«Der Kurs wartet nicht auf unsere Schuhe.»"
    ]
   ],
   "Jede Zeile verändert einen Entscheid: Handy zuerst, Grössen speichern, Termin um neun."
  ]
 },
 {
  "id": "fragebogen",
  "n": "Fragebogen und Umfrage",
  "c": "erm",
  "f": "methode",
  "m": "beide",
  "ph": "ermitteln",
  "t": "Befragung",
  "kz": "Fragebogen",
  "k": "Standardisierte Fragen an viele Personen, um Bedürfnisse, Häufigkeiten und Meinungen zahlenmässig zu erfassen.",
  "aufwand": "1 bis 3 Tage",
  "ab": [
   "Ziel und Zielgruppe festlegen",
   "Fragen formulieren (kurz, eindeutig, eine Aussage je Frage)",
   "Mit wenigen Personen testen",
   "Versenden und Rücklauf verfolgen",
   "Auswerten und Ergebnisse mit Interviews absichern"
  ],
  "re": [
   "Höchstens 10 Minuten Bearbeitungszeit",
   "Keine Suggestivfragen",
   "Offene Fragen sparsam einsetzen"
  ],
  "bsp": {
   "t": "Befragung Disponenten",
   "x": "«Wie oft müssen Sie eine Tour nach dem Versand ändern?» täglich, wöchentlich, selten. 62 % antworten täglich. Folge: Änderungsfunktion bekommt hohe Priorität."
  },
  "zw": "Ein Fragebogen oder eine Umfrage erhebt Einschätzungen und Fakten bei vielen Personen gleichzeitig und vergleichbar. Er zeigt, wie verbreitet ein Bedarf oder Problem ist, und liefert Zahlen, wo Interviews nur Einzelstimmen bieten.",
  "wa": [
   "Wenn viele Personen oder verteilte Standorte befragt werden müssen",
   "Um eine Aussage aus Interviews auf ihre Verbreitung zu prüfen",
   "Für Bewertungen wie Kano oder Prioritäten"
  ],
  "wn": [
   "Wenn die Fragen noch unklar sind: zuerst Interviews, sonst fragen Sie das Falsche",
   "Wenn Sie Gründe und Hintergründe brauchen",
   "Bei sehr kleinen Gruppen, dort ist ein Gespräch besser"
  ],
  "vb": [
   "Forschungsfrage und Zielgruppe festlegen",
   "Fragen formulieren, überwiegend geschlossen, wenige offene Felder",
   "Pilot mit 3 bis 5 Personen durchführen",
   "Werkzeug wählen, Datenschutz und Anonymität klären",
   "Rücklaufziel und Frist setzen"
  ],
  "nr": "E-04",
  "kt": "Viele Personen vergleichbar befragen, um Bedarf und Verbreitung zu messen.",
  "ks": [
   "Frage und Zielgruppe festlegen",
   "Fragen neutral formulieren",
   "Mit 3 bis 5 Personen testen",
   "Verschicken, Rücklauf verfolgen",
   "Auswerten, Verzerrung prüfen"
  ],
  "gw": [
   "Viele Personen an mehreren Standorten",
   "Aussagen aus Interviews überprüfen",
   "Als Grundlage für Kano oder Prioritäten"
  ],
  "rg": [
   "Höchstens 10 Minuten Bearbeitungszeit",
   "Keine Suggestivfragen",
   "Offene Fragen sparsam einsetzen"
  ],
  "vk": [
   "Zielgruppe und Frage festlegen",
   "Pilot mit 3 bis 5 Personen"
  ],
  "bn": "Fragen noch unklar: erst Interviews",
  "pr": "Kurz halten: Unter zehn Minuten sinkt die Abbruchquote deutlich. Formulieren Sie neutral und eindeutig, vermeiden Sie doppelte Fragen («schnell und günstig?») und Suggestivfragen. Schliessen Sie mit einem offenen Feld für Anmerkungen. Werten Sie ehrlich aus: Ein kleiner Rücklauf von nur engagierten Personen ist verzerrt.",
  "em": "Vorher klären Interviews, welche Fragen überhaupt relevant sind, und die Stakeholder-Analyse, wen Sie befragen. Danach fliessen die Ergebnisse in Personas, oder in Kano und Priorisierung. Auffällige Antworten besprechen Sie anschliessend im Gespräch nach.",
  "qu": [
   "Dillman, D., Smyth, J., Christian, L.: Internet, Phone, Mail, and Mixed-Mode Surveys (Wiley, 2014)",
   "IIBA: BABOK Guide, Version 3 (2015), Technik «Survey or Questionnaire»",
   "Wiegers, K., Beatty, J.: Software Requirements (Microsoft Press, 3. Auflage 2013)"
  ],
  "io": {
   "lf": [
    "Befragte Nutzer und Mitarbeitende",
    "Fachbereiche für Verteiler",
    "Datenschutz"
   ],
   "in": [
    {
     "t": "Zielgruppe und Verteiler",
     "to": "stakeholder",
     "v": "geliefert von"
    },
    {
     "t": "Offene Fragen aus Gesprächen",
     "to": "interview",
     "v": "geliefert von"
    },
    {
     "t": "Fragenkatalog"
    }
   ],
   "out": [
    {
     "t": "Auswertung mit Zahlen und Kommentaren"
    },
    {
     "t": "Rohdaten für Zielgruppenprofile",
     "to": "persona",
     "v": "verdichtet zu"
    },
    {
     "t": "Antworten zur Zufriedenheit",
     "to": "kano",
     "v": "genutzt in"
    }
   ],
   "ko": [
    "Business Analyst",
    "Product Owner",
    "Auftraggeber"
   ]
  },
  "li": [
   [
    "stakeholder",
    "vorher",
    "Zielgruppe bestimmen."
   ],
   [
    "interview",
    "alternative",
    "Interview bei wenigen, Fragebogen bei vielen Personen."
   ],
   [
    "kano",
    "ergaenzt",
    "Die Kano-Befragung ist ein spezieller Fragebogen."
   ],
   [
    "persona",
    "danach",
    "Daten zu Personas verdichten."
   ],
   [
    "dokumentenanalyse",
    "ergaenzt",
    "Dokumente und Befragung ergänzen sich."
   ]
  ],
  "tools": [
   "Umfrage-Tool",
   "Excel"
  ],
  "s": "entwurf",
  "sb": [
   "120 Gäste antworten an der Rückgabe.",
   "r",
   [
    [
     "Würde am Vorabend reservieren",
     78,
     "78 %"
    ],
    [
     "Kennt die eigene Schuhgrösse in cm",
     31,
     "31 %"
    ],
    [
     "Würde online bezahlen",
     54,
     "54 %"
    ]
   ],
   "Die kleine Zahl ist die wichtige: Ohne Messhilfe scheitert das Profil."
  ]
 },
 {
  "id": "swot",
  "n": "SWOT-Analyse",
  "c": "erm",
  "f": "methode",
  "m": "beide",
  "ph": "verstehen",
  "t": "Analyse",
  "kz": "SWOT",
  "k": "Stellt Stärken, Schwächen, Chancen und Risiken eines Vorhabens, Produkts oder Bereichs in vier Feldern gegenüber und zeigt, wo Handlungsbedarf besteht.",
  "aufwand": "1 bis 2 Stunden",
  "ab": [
   "Untersuchungsgegenstand und Zeithorizont festlegen",
   "Stärken und Schwächen (intern) sammeln",
   "Chancen und Risiken (extern) sammeln",
   "Punkte gewichten und die wichtigsten je Feld auswählen",
   "Daraus Massnahmen und offene Fragen ableiten"
  ],
  "re": [
   "Intern und extern sauber trennen",
   "Pro Feld höchstens fünf Punkte",
   "Aussagen mit Beobachtung oder Zahl belegen"
  ],
  "bsp": {
   "t": "SWOT für ein Kundenportal",
   "x": "Stärke: eigene Kundendaten. Schwäche: veraltete Schnittstellen. Chance: Selbstbedienung senkt Supportkosten. Risiko: Wettbewerber startet früher."
  },
  "zw": "Die SWOT-Analyse stellt Stärken und Schwächen (innen) sowie Chancen und Risiken (aussen) einer Organisation, eines Produkts oder eines Vorhabens gegenüber. Sie schafft in kurzer Zeit eine strategische Ausgangslage und hilft, Ziele und Prioritäten zu begründen.",
  "wa": [
   "Zu Beginn eines Vorhabens, um Ausgangslage und Ziel zu klären",
   "Vor der Produktvision oder einer Strategiediskussion",
   "Wenn die Beteiligten unterschiedliche Lagebilder haben"
  ],
  "wn": [
   "Wenn Sie Details für die Umsetzung suchen: sie bleibt auf Strategieebene",
   "Wenn Aussagen nur Meinungen ohne Belege sind",
   "Als Alibi ohne Konsequenzen für Entscheidungen"
  ],
  "vb": [
   "Untersuchungsgegenstand klar abgrenzen",
   "Vier Felder auf Whiteboard oder Miro vorbereiten",
   "Teilnehmende mit unterschiedlichen Sichten einladen",
   "Daten zu Markt und Wettbewerb bereithalten",
   "Rund 90 Minuten einplanen"
  ],
  "nr": "V-03",
  "kt": "Stärken, Schwächen, Chancen, Risiken in vier Feldern: die Ausgangslage klären.",
  "ks": [
   "Gegenstand abgrenzen",
   "Punkte still sammeln",
   "In vier Felder ordnen",
   "Stärken und Chancen kombinieren",
   "3 bis 5 Folgerungen ableiten"
  ],
  "gw": [
   "Zu Beginn, um die Lage zu klären",
   "Die Lagebilder gehen auseinander",
   "Vor Vision oder Strategiediskussion"
  ],
  "rg": [
   "Intern und extern sauber trennen",
   "Pro Feld höchstens fünf Punkte",
   "Aussagen mit Beobachtung oder Zahl belegen"
  ],
  "vk": [
   "Gegenstand klar abgrenzen",
   "Teilnehmende mit unterschiedlichen Sichten"
  ],
  "bn": "Für Details der Umsetzung zu grob",
  "pr": "Erst sammeln, dann ordnen: Jeder schreibt still Punkte auf Zettel, danach gruppieren. Trennen Sie strikt zwischen innen (Stärken, Schwächen) und aussen (Chancen, Risiken). Die Analyse wird erst nützlich, wenn Sie Kombinationen betrachten: Welche Stärke nutzt welche Chance? Welche Schwäche verstärkt welches Risiko? Leiten Sie daraus drei bis fünf konkrete Folgerungen ab.",
  "em": "Vorher helfen Stakeholder-Analyse und Business Model Canvas für ein gemeinsames Bild der Lage. Danach schärfen Sie die Produktvision und vertiefen die wichtigsten Risiken in der Risikoanalyse.",
  "qu": [
   "Gürel, E., Tat, M.: SWOT Analysis: A Theoretical Review (Journal of International Social Research 10(51), 2017)",
   "IIBA: BABOK Guide, Version 3 (2015), Technik «SWOT Analysis»",
   "Pichler, R.: Agile Product Management with Scrum (Addison-Wesley, 2010)"
  ],
  "io": {
   "lf": [
    "Management und Fachbereiche",
    "Marketing und Vertrieb",
    "Externe Marktdaten"
   ],
   "in": [
    {
     "t": "Marktdaten und Wettbewerbsanalyse"
    },
    {
     "t": "Selbsteinschätzung des Teams"
    },
    {
     "t": "Geschäftsmodell",
     "to": "business-model-canvas",
     "v": "ergänzt durch"
    }
   ],
   "out": [
    {
     "t": "Ausgefülltes Vier-Felder-Raster"
    },
    {
     "t": "Strategische Folgerungen",
     "to": "produktvision",
     "v": "genutzt in"
    },
    {
     "t": "Wichtige Risiken",
     "to": "risikoanalyse",
     "v": "vertieft in"
    }
   ],
   "ko": [
    "Product Owner",
    "Management",
    "Projektleitung"
   ]
  },
  "li": [
   [
    "stakeholder",
    "ergaenzt",
    "Einfluss der Stakeholder fliesst in Chancen und Risiken ein."
   ],
   [
    "workshop",
    "ergaenzt",
    "Im Workshop gemeinsam erarbeiten."
   ],
   [
    "business-model-canvas",
    "ergaenzt",
    "Das Geschäftsmodell zeigt, wo Stärken wirken."
   ],
   [
    "produktvision",
    "danach",
    "Aus der Lage ergibt sich die Vision."
   ],
   [
    "risikoanalyse",
    "danach",
    "Bedrohungen werden als Risiken weiterverfolgt."
   ],
   [
    "gap-analyse",
    "alternative",
    "Die Gap-Analyse misst den Abstand, SWOT ordnet nur ein."
   ]
  ],
  "tools": [
   "Miro",
   "Excel"
  ],
  "s": "entwurf",
  "vis": "swot",
  "sb": [
   "Rita fragt sich, ob sich der Aufwand lohnt.",
   "m",
   [
    [
     "Stärken",
     [
      "Werkstatt im Haus",
      "Stammgäste seit 20 Jahren"
     ]
    ],
    [
     "Schwächen",
     [
      "Alles auf Papier",
      "Samstags zu wenig Leute"
     ]
    ],
    [
     "Chancen",
     [
      "Skischule sucht einen Partner"
     ]
    ],
    [
     "Gefahren",
     [
      "Kette eröffnet an der Talstation"
     ]
    ]
   ],
   "Die Folgerung steht dabei: Mit Werkstatt und Skischule zuerst Gruppen gewinnen."
  ]
 },
 {
  "id": "five-whys",
  "n": "5 Whys",
  "c": "erm",
  "f": "methode",
  "m": "beide",
  "ph": "verstehen",
  "t": "Ursachenanalyse",
  "kz": "5 Whys",
  "k": "Fragt fünfmal nacheinander nach dem Warum, um von einem Symptom zur eigentlichen Ursache eines Problems zu kommen.",
  "aufwand": "15 bis 30 Min.",
  "ab": [
   "Problem in einem Satz beschreiben",
   "Fragen: Warum ist das passiert?",
   "Zur Antwort erneut Warum fragen",
   "Wiederholen, bis eine beeinflussbare Ursache erreicht ist",
   "Massnahme gegen die Ursache festlegen und prüfen"
  ],
  "re": [
   "Von Fakten ausgehen, nicht von Vermutungen",
   "Nach Prozessen fragen, nicht nach Schuldigen",
   "Bei mehreren Ursachen mehrere Ketten bilden"
  ],
  "bsp": {
   "t": "Falsch zugewiesene Touren",
   "x": "1 Fahrzeug doppelt vergeben. 2 Excel-Liste war nicht aktuell. 3 Änderungen kamen per Telefon. 4 Es gibt keinen gemeinsamen Stand. 5 Kein System für Tourenänderungen. Ursache: fehlendes zentrales System."
  },
  "zw": "Die 5-Whys-Technik fragt mehrfach «Warum?», um von einem Symptom zur Ursache vorzudringen. Sie verhindert, dass ein Problem mit einer Lösung beantwortet wird, die an der eigentlichen Ursache vorbeigeht, und deckt oft den wahren Bedarf hinter einer Forderung auf.",
  "wa": [
   "Wenn jemand eine Lösung fordert, das Problem aber unklar ist",
   "Bei wiederkehrenden Fehlern oder Störungen",
   "Bei der Frage, warum eine Anforderung wichtig ist"
  ],
  "wn": [
   "Bei komplexen Problemen mit mehreren gleichzeitigen Ursachen reicht eine Kette nicht",
   "Wenn Schuldzuweisung statt Ursachenforschung droht",
   "Wenn die Frage in zeitlichen Druck gerät"
  ],
  "vb": [
   "Problem oder Forderung in einem klaren Satz formulieren",
   "Teilnehmende, die das Problem kennen, einladen",
   "Whiteboard oder Haftnotizen bereitlegen",
   "15 bis 30 Minuten einplanen"
  ],
  "nr": "V-04",
  "kt": "Mehrmals «Warum?» fragen, bis die beeinflussbare Ursache sichtbar wird.",
  "ks": [
   "Problem in einem Satz nennen",
   "Warum? Antwort aufschreiben",
   "Wiederholen bis zur Ursache",
   "Kette rückwärts prüfen",
   "Gegenmassnahme ableiten"
  ],
  "gw": [
   "Eine Lösung wird gefordert, Problem unklar",
   "Fehler oder Störungen kehren wieder",
   "Wenn die Frage lautet: Warum ist das wichtig?"
  ],
  "rg": [
   "Von Fakten ausgehen, nicht von Vermutungen",
   "Nach Prozessen fragen, nicht nach Schuldigen",
   "Bei mehreren Ursachen mehrere Ketten bilden"
  ],
  "vk": [
   "Problem in einem Satz formulieren",
   "Leute einladen, die es kennen"
  ],
  "bn": "Mehrere Ursachen: eine Kette reicht nicht",
  "pr": "Fünf ist ein Richtwert, nicht eine Pflicht: Hören Sie auf, wenn eine beeinflussbare Ursache erreicht ist. Fragen Sie nach Prozess und System, nicht nach Personen («Warum konnte das passieren?» statt «Wer war es?»). Prüfen Sie die Kette rückwärts: Würde die Ursache das Problem wirklich erklären? Bei verzweigten Ursachen verfolgen Sie mehrere Ketten.",
  "em": "Vorher steht meist eine Beobachtung oder ein Interview, das ein Problem sichtbar gemacht hat. Danach formulieren Sie User Stories, die die Ursache beheben, und bewerten verbleibende Risiken in der Risikoanalyse.",
  "qu": [
   "Ohno, T.: Toyota Production System (Productivity Press, 1988)",
   "Liker, J.: The Toyota Way (McGraw-Hill, 2004)",
   "IIBA: BABOK Guide, Version 3 (2015), Technik «Root Cause Analysis»"
  ],
  "io": {
   "lf": [
    "Fachanwender mit dem Problem",
    "Betrieb und Support"
   ],
   "in": [
    {
     "t": "Beobachtetes Problem oder Forderung",
     "to": "beobachtung",
     "v": "geliefert von"
    },
    {
     "t": "Konkrete Vorfälle und Daten"
    },
    {
     "t": "Hintergrund aus Gesprächen",
     "to": "interview",
     "v": "geliefert von"
    }
   ],
   "out": [
    {
     "t": "Ursachenkette bis zur beeinflussbaren Ursache"
    },
    {
     "t": "Neu formulierte Anforderung",
     "to": "user-stories",
     "v": "formuliert als"
    },
    {
     "t": "Verbleibende Unsicherheiten",
     "to": "risikoanalyse",
     "v": "bewertet in"
    }
   ],
   "ko": [
    "Requirements Engineer",
    "Product Owner",
    "Entwicklungsteam"
   ]
  },
  "li": [
   [
    "beobachtung",
    "vorher",
    "Beobachtete Probleme hinterfragen."
   ],
   [
    "interview",
    "ergaenzt",
    "Im Interview nachfragen."
   ],
   [
    "workshop",
    "ergaenzt",
    "Im Workshop gemeinsam durchführen."
   ],
   [
    "risikoanalyse",
    "danach",
    "Ursachen fliessen in die Risiken ein."
   ],
   [
    "user-stories",
    "danach",
    "Ursachen führen zu besseren Stories."
   ],
   [
    "root-cause-analyse",
    "alternative",
    "Ishikawa hilft, wenn mehrere Ursachen zusammenwirken."
   ]
  ],
  "tools": [
   "Miro"
  ],
  "s": "entwurf",
  "vis": "fivewhys",
  "sb": [
   "«Die Schlange ist zu lang.» Fünfmal nachfragen.",
   "w",
   [
    "Die Schlange reicht bis zur Tür.",
    "Jede Person braucht am Schalter sechs Minuten.",
    "Beni misst und notiert Grösse, Gewicht und Schuh.",
    "Die Angaben vom letzten Jahr sind nicht auffindbar.",
    "!Mietzettel werden nach dem Datum abgelegt, nicht nach dem Namen."
   ],
   "Am Ende steht etwas, das man ändern kann, und keine Person, die schuld ist."
  ]
 },
 {
  "id": "dokumentenanalyse",
  "n": "Dokumentenanalyse",
  "c": "erm",
  "f": "methode",
  "m": "klassisch",
  "ph": "ermitteln",
  "t": "Analyse",
  "kz": "Dokumenten-analyse",
  "k": "Wertet vorhandene Unterlagen wie Handbücher, Verträge, Berichte und Altsysteme aus, um Anforderungen, Regeln und Begriffe zu finden.",
  "aufwand": "Stunden bis Tage",
  "ab": [
   "Relevante Dokumente sammeln und nach Aktualität ordnen",
   "Dokumente sichten und Auszüge markieren",
   "Anforderungen, Regeln und Begriffe herausschreiben",
   "Widersprüche und Lücken als Fragen notieren",
   "Offene Fragen in Interviews klären"
  ],
  "re": [
   "Quelle jeder Aussage festhalten",
   "Alte Dokumente nicht ungeprüft übernehmen",
   "Lücken sichtbar machen"
  ],
  "bsp": {
   "t": "Altes Bedienhandbuch",
   "x": "Das Handbuch nennt eine Regel: Eine Tour darf höchstens 9 Stunden dauern. Das Interview zeigt, dass heute 10 Stunden gelten. Regel wird angepasst und mit Datum vermerkt."
  },
  "zw": "Die Dokumentenanalyse wertet bestehende Unterlagen aus: Handbücher, Prozessbeschreibungen, Verträge, Gesetze, Altsystem-Dokumentation und Auswertungen. Sie liefert Fakten und Fachbegriffe, bevor Sie Zeit der Beteiligten beanspruchen, und bereitet gezielte Fragen vor.",
  "wa": [
   "Zu Beginn, um Fachgebiet und Begriffe zu verstehen",
   "Bei regulierten Bereichen mit gesetzlichen Vorgaben",
   "Bei der Ablösung eines Altsystems mit vorhandener Dokumentation"
  ],
  "wn": [
   "Wenn Dokumente veraltet oder unzuverlässig sind und niemand es merkt",
   "Wenn der tatsächliche Ablauf bekanntermassen vom Papier abweicht: Beobachtung ergänzen"
  ],
  "vb": [
   "Relevante Dokumente mit den Fachbereichen identifizieren",
   "Zugriff und Vertraulichkeit klären",
   "Version und Aktualität je Dokument notieren",
   "Leitfragen festlegen, was Sie herausfinden wollen"
  ],
  "nr": "E-05",
  "kt": "Bestehende Unterlagen auswerten: Regeln, Begriffe, Zahlen, Widersprüche.",
  "ks": [
   "Dokumente und Aktualität klären",
   "Gezielt lesen, markieren",
   "Fundstellen notieren",
   "Widersprüche klären",
   "Begriffe ins Glossar"
  ],
  "gw": [
   "Fachgebiet und Begriffe verstehen",
   "Gesetzliche Vorgaben oder Altsystem",
   "Bei der Ablösung eines Altsystems"
  ],
  "rg": [
   "Quelle jeder Aussage festhalten",
   "Alte Dokumente nicht ungeprüft übernehmen",
   "Lücken sichtbar machen"
  ],
  "vk": [
   "Relevante Dokumente finden",
   "Zugriff und Vertraulichkeit klären"
  ],
  "bn": "Dokumente sind veraltet und niemand merkt es",
  "pr": "Lesen Sie gezielt, nicht vollständig: Markieren Sie Regeln, Begriffe, Zahlen und Widersprüche. Führen Sie eine Quellenliste mit Fundstelle, damit sich später jede Anforderung belegen lässt. Fragen Sie bei Widersprüchen nach, bevor Sie sich entscheiden. Begriffe sammeln Sie direkt für das Glossar.",
  "em": "Vorher klären Sie mit den Stakeholdern, welche Dokumente gelten. Danach gehen Sie mit konkreten Fragen in Interviews und übernehmen Begriffe ins Glossar und Regeln in die Geschäftsregeln.",
  "qu": [
   "IIBA: BABOK Guide, Version 3 (2015), Technik «Document Analysis»",
   "Pohl, K., Rupp, C.: Basiswissen Requirements Engineering (dpunkt.verlag, 5. Auflage 2021)",
   "Wiegers, K., Beatty, J.: Software Requirements (Microsoft Press, 3. Auflage 2013)"
  ],
  "io": {
   "lf": [
    "Fachbereiche und Archiv",
    "Compliance und Recht",
    "Betrieb des Altsystems"
   ],
   "in": [
    {
     "t": "Dokumentenliste von den Beteiligten",
     "to": "stakeholder",
     "v": "geliefert von"
    },
    {
     "t": "Vorhandene Prozess- und Systemunterlagen"
    },
    {
     "t": "Gesetzliche und interne Vorgaben"
    }
   ],
   "out": [
    {
     "t": "Fundstellenliste mit Auszügen"
    },
    {
     "t": "Begriffssammlung",
     "to": "glossar",
     "v": "weiterverwendet in"
    },
    {
     "t": "Regelkandidaten",
     "to": "geschaeftsregeln",
     "v": "geprüft in"
    }
   ],
   "ko": [
    "Requirements Engineer",
    "Fachbereich",
    "Entwicklungsteam"
   ]
  },
  "li": [
   [
    "stakeholder",
    "vorher",
    "Dokumentenbesitzer finden."
   ],
   [
    "interview",
    "danach",
    "Offene Fragen im Interview klären."
   ],
   [
    "glossar",
    "danach",
    "Begriffe sammeln."
   ],
   [
    "geschaeftsregeln",
    "danach",
    "Regeln aus Dokumenten ableiten."
   ],
   [
    "fragebogen",
    "ergaenzt",
    "Dokumente und Befragung ergänzen sich."
   ]
  ],
  "tools": [
   "Confluence",
   "Excel"
  ],
  "s": "entwurf",
  "sb": [
   "Vier Ordner Mietzettel aus der letzten Saison.",
   "l",
   [
    "Auf 9 von 10 Zetteln fehlt das Gewicht.",
    "«Gr. 27» heisst mal Zentimeter, mal Marke.",
    "!Rückseite: handschriftlich «Stammgast, 10 %». Die Regel kennt nur Beni.",
    "Preisliste 2019 und 2023 hängen beide aus."
   ],
   "Gefunden ist eine Regel, die niemand genannt hätte."
  ]
 },
 {
  "id": "event-storming",
  "n": "Event Storming",
  "c": "erm",
  "f": "meeting",
  "m": "agil",
  "ph": "ermitteln",
  "t": "Workshop",
  "kz": "Event Storming",
  "k": "Ein Workshop, in dem Fachleute und Entwicklung alle Ereignisse eines Geschäftsbereichs auf einer langen Zeitachse sammeln und daraus Zusammenhänge ableiten.",
  "aufwand": "2 bis 4 Stunden",
  "ab": [
   "Grosse Fläche und orange Haftnotizen bereitstellen",
   "Ereignisse in der Vergangenheitsform sammeln («Tour freigegeben»)",
   "Ereignisse auf der Zeitachse ordnen",
   "Befehle, Akteure und Regeln ergänzen",
   "Offene Fragen und Bereichsgrenzen markieren"
  ],
  "re": [
   "Ereignisse in der Vergangenheit formulieren",
   "Fachleute und Entwicklung arbeiten gemeinsam",
   "Unklarheiten sofort als Frage festhalten"
  ],
  "bsp": {
   "t": "Ereignisse der Tourenplanung",
   "x": "Tour angelegt → Fahrzeug zugewiesen → Konflikt erkannt → Tour freigegeben → Fahrer benachrichtigt."
  },
  "zw": "Event Storming ist ein Workshop, in dem Fachleute und Entwickelnde gemeinsam auf einer langen Wand die Ereignisse eines Geschäftsprozesses sammeln und in zeitliche Reihenfolge bringen. Es macht Wissen sichtbar, deckt Lücken und Missverständnisse auf und liefert eine Grundlage für Domänenmodelle.",
  "wa": [
   "Beim Einstieg in einen komplexen oder unbekannten Geschäftsbereich",
   "Wenn Fachleute und Technik verschiedene Sprachen sprechen",
   "Vor dem Entwurf von Systemgrenzen oder Services"
  ],
  "wn": [
   "Wenn nicht alle Schlüsselpersonen teilnehmen können",
   "Bei trivialen Abläufen",
   "Wenn der Prozess schon gut modelliert und allen bekannt ist"
  ],
  "vb": [
   "Raum mit einer langen freien Wand von 8 bis 10 Metern Papierrolle oder unbegrenztes digitales Whiteboard",
   "Sehr viele orange Haftnotizen für Ereignisse, dazu andere Farben für Befehle, Akteure und Fragen",
   "Dicke Filzstifte für jede Person",
   "Fachleute, Entwickelnde, Product Owner und Moderation einladen, 6 bis 15 Personen",
   "Halben bis ganzen Tag einplanen, Stehtische statt Stühle"
  ],
  "nr": "E-06",
  "kt": "Fachleute kleben Ereignisse auf eine lange Wand. So wird Prozesswissen sichtbar.",
  "ks": [
   "Grosse Wand, orange Zettel",
   "Ereignisse chaotisch sammeln",
   "Zeitlich ordnen, Doppelte streichen",
   "Befehle, Akteure, Regeln ergänzen",
   "Offene Fragen markieren"
  ],
  "gw": [
   "Komplexer, unbekannter Geschäftsbereich",
   "Fachleute und Technik reden aneinander vorbei",
   "Vor dem Entwurf von Systemgrenzen"
  ],
  "rg": [
   "Ereignisse in der Vergangenheit formulieren",
   "Fachleute und Entwicklung arbeiten gemeinsam",
   "Unklarheiten sofort als Frage festhalten"
  ],
  "vk": [
   "Lange freie Wand oder digitales Board",
   "Orange Zettel und dicke Stifte"
  ],
  "bn": "Schlüsselpersonen können nicht kommen",
  "pr": "Beginnen Sie mit dem «Chaos»: Alle schreiben Ereignisse in der Vergangenheitsform («Auftrag erfasst») und kleben sie ohne viel Reden an die Wand. Danach sortieren Sie nach Zeit, entfernen Doppelte und markieren offene Fragen mit lila Zetteln. Ergänzen Sie Befehle, Akteure und Regeln erst, wenn die Ereignislinie steht. Offene Fragen sind kein Fehler, sondern das wertvollste Ergebnis.",
  "em": "Vorher klären Workshop-Grundlagen und Stakeholder-Analyse, wer dabei sein muss. Nachher überführen Sie die Ergebnisse in Domänenmodell, Glossar und Aktivitätsdiagramme und leiten User Stories ab.",
  "qu": [
   "Brandolini, A.: Introducing EventStorming (Leanpub, 2021)",
   "Evans, E.: Domain-Driven Design (Addison-Wesley, 2003)",
   "Vernon, V.: Domain-Driven Design Distilled (Addison-Wesley, 2016)"
  ],
  "io": {
   "lf": [
    "Fachleute aus allen beteiligten Bereichen",
    "Entwickelnde",
    "Moderation"
   ],
   "in": [
    {
     "t": "Teilnehmerliste",
     "to": "stakeholder",
     "v": "geliefert von"
    },
    {
     "t": "Grobe Prozessbeschreibung",
     "to": "workshop",
     "v": "vorbereitet in"
    },
    {
     "t": "Fachbegriffe",
     "to": "dokumentenanalyse",
     "v": "gesammelt in"
    }
   ],
   "out": [
    {
     "t": "Ereigniszeitlinie auf der Wand"
    },
    {
     "t": "Fachbegriffe und Aggregate",
     "to": "domaenenmodell",
     "v": "weiterentwickelt zu"
    },
    {
     "t": "Offene Fragen und Hotspots"
    },
    {
     "t": "Kandidaten für Stories",
     "to": "user-stories",
     "v": "formuliert als"
    }
   ],
   "ko": [
    "Das gesamte Team",
    "Software-Architektur",
    "Product Owner"
   ]
  },
  "li": [
   [
    "workshop",
    "ergaenzt",
    "Ein besonderer Workshop-Typ."
   ],
   [
    "domaenenmodell",
    "danach",
    "Begriffe und Zusammenhänge als Modell darstellen."
   ],
   [
    "aktivitaetsdiagramm",
    "danach",
    "Ablauf als Diagramm darstellen."
   ],
   [
    "user-stories",
    "danach",
    "Ereignisse werden zu Stories."
   ],
   [
    "bpmn",
    "alternative",
    "BPMN ist formaler, Event Storming schneller."
   ],
   [
    "glossar",
    "danach",
    "Gemeinsame Begriffe festhalten."
   ]
  ],
  "tools": [
   "Miro",
   "Haftnotizen"
  ],
  "s": "entwurf",
  "vis": "event",
  "sb": [
   "Schalter, Werkstatt und Skischule kleben den Samstag an die Wand.",
   "w",
   [
    "Ski reserviert",
    "Grössen angegeben",
    "Rüstliste gedruckt",
    "!Was, wenn die Ski noch nicht zurück sind?",
    "Bindung geprüft",
    "Ski abgeholt",
    "Ski zurückgegeben"
   ],
   "Der rote Zettel ist das wertvollste Ergebnis. Er wird zur nächsten Story."
  ]
 },
 {
  "id": "fokusgruppe",
  "n": "Fokusgruppe",
  "c": "erm",
  "f": "meeting",
  "m": "beide",
  "ph": "ermitteln",
  "t": "Gruppengespräch",
  "kz": "Fokusgruppe",
  "k": "Moderierte Diskussion mit 6 bis 10 Personen einer Zielgruppe, um Meinungen, Erwartungen und Gründe zu verstehen.",
  "aufwand": "1,5 bis 2 Stunden je Gruppe",
  "ab": [
   "Ziel und Ablauf erklären, Regeln vereinbaren",
   "Mit einer einfachen Einstiegsfrage beginnen",
   "Kernfragen im Wechsel von Gruppe und Einzelnen stellen",
   "Unterschiede und Gemeinsamkeiten festhalten",
   "Ergebnisse zusammenfassen und bestätigen lassen"
  ],
  "re": [
   "Die Gruppe ist ähnlich genug, um offen zu sprechen",
   "Eine Moderation lenkt, bewertet aber nicht",
   "Alle kommen zu Wort, niemand dominiert",
   "Mehrere Gruppen, wenn die Aussagen verallgemeinert werden"
  ],
  "bsp": {
   "t": "Neue Tourenplanung",
   "x": "Sechs Disponenten diskutieren 90 Minuten über den ersten Prototyp. Auffällig: Alle wollen die Fahrzeugwarnung, aber zwei lehnen eine automatische Sperre ab. Daraus folgt eine Anforderung: Warnung anzeigen, Entscheidung beim Menschen lassen."
  },
  "zw": "In einer Fokusgruppe diskutieren Vertreterinnen und Vertreter einer Zielgruppe unter Moderation ein Thema. Die Gruppendynamik bringt Meinungen, Erwartungen und Begründungen hervor, die in Einzelgesprächen oft fehlen. Sie eignet sich, um Bedürfnisse und Reaktionen auf Ideen früh zu verstehen.",
  "wa": [
   "Wenn Meinungen und Erwartungen einer Zielgruppe gefragt sind",
   "Um Reaktionen auf Konzepte oder Entwürfe früh zu hören",
   "Wenn die Diskussion neue Gesichtspunkte liefern soll"
  ],
  "wn": [
   "Bei heiklen Themen, die man nicht vor anderen bespricht: dann Interview",
   "Wenn belastbare Zahlen nötig sind: dann Fragebogen",
   "Wenn einzelne Personen die Runde dominieren würden und die Moderation fehlt"
  ],
  "vb": [
   "Forschungsfrage und Zielgruppe festlegen",
   "Teilnehmende gezielt auswählen und einladen (6 bis 10)",
   "Leitfaden mit 5 bis 8 offenen Fragen vorbereiten",
   "Moderation und Protokollführung trennen",
   "Raum, Aufnahme und Einwilligung klären"
  ],
  "nr": "E-07",
  "kt": "Moderierte Diskussion mit 6 bis 10 Personen der Zielgruppe: Meinungen und Gründe erfahren.",
  "ks": [
   "Ziel und Regeln erklären",
   "Einfache Einstiegsfrage stellen",
   "Kernfragen im Wechsel stellen",
   "Unterschiede festhalten",
   "Ergebnisse bestätigen lassen"
  ],
  "gw": [
   "Meinungen einer Zielgruppe sind gefragt",
   "Reaktionen auf Entwürfe früh hören",
   "Die Diskussion soll Neues liefern"
  ],
  "rg": [
   "Die Gruppe ist ähnlich genug",
   "Die Moderation lenkt, bewertet nicht",
   "Alle kommen zu Wort"
  ],
  "vk": [
   "Zielgruppe und Fragen festlegen",
   "Moderation und Protokoll trennen"
  ],
  "bn": "Heikle Themen: besser Einzelinterview",
  "pr": "Planen Sie lieber zwei kleinere Gruppen als eine grosse. Starten Sie mit einer leichten Frage, damit sich alle äussern. Dominante Personen bremsen Sie durch eine Runde, in der jeder zuerst aufschreibt. Wichtig: Gruppenaussagen sind Meinungen, kein Beweis für Verhalten. Prüfen Sie Erkenntnisse später mit Beobachtung oder Zahlen.",
  "em": "Vorher sammeln Stakeholder-Analyse und Interviews Fragen. Danach prüft ein Fragebogen die Aussagen an vielen Personen, oder ein Prototyp macht sie testbar.",
  "qu": [
   "Krueger, R. A., Casey, M. A.: Focus Groups: A Practical Guide for Applied Research (SAGE, 5. Auflage 2015)",
   "Morgan, D. L.: Focus Groups as Qualitative Research (SAGE, 2. Auflage 1997)",
   "IIBA: BABOK Guide, Version 3 (2015), Technik «Focus Groups»"
  ],
  "io": {
   "lf": [
    "Zielgruppe der Nutzer",
    "Fachbereich"
   ],
   "in": [
    {
     "t": "Liste möglicher Teilnehmender",
     "to": "stakeholder",
     "v": "geliefert von"
    },
    {
     "t": "Leitfaden",
     "to": "interview",
     "v": "ergänzt durch"
    },
    {
     "t": "Prototyp oder Konzept zum Zeigen"
    }
   ],
   "out": [
    {
     "t": "Protokoll mit Meinungen und Begründungen"
    },
    {
     "t": "Erkenntnisse",
     "to": "persona",
     "v": "verdichtet in"
    },
    {
     "t": "Offene Fragen",
     "to": "fragebogen",
     "v": "geprüft mit"
    }
   ],
   "ko": [
    "Produktteam",
    "Auftraggeber",
    "Design"
   ]
  },
  "li": [
   [
    "stakeholder",
    "vorher",
    "Die Analyse zeigt, wen man einlädt."
   ],
   [
    "interview",
    "alternative",
    "Interviews gehen tiefer, Fokusgruppen sind breiter."
   ],
   [
    "fragebogen",
    "danach",
    "Ein Fragebogen prüft Aussagen an vielen Personen."
   ],
   [
    "prototyping",
    "ergaenzt",
    "Prototypen geben der Gruppe etwas zum Diskutieren."
   ],
   [
    "workshop",
    "alternative",
    "Ein Workshop erarbeitet Ergebnisse, die Fokusgruppe sammelt Meinungen."
   ]
  ],
  "tools": [
   "Miro",
   "Excel"
  ],
  "s": "entwurf",
  "sb": [
   "Sieben Eltern, ein Tisch, 90 Minuten.",
   "q",
   [
    [
     "Vater",
     "Ich messe doch meine Kinder nicht am Abend."
    ],
    [
     "Mutter",
     "Ich schon, wenn ich dafür nicht anstehen muss."
    ],
    [
     "Grossmutter",
     "!Können die Ski ins Hotel kommen?"
    ],
    [
     "Vater",
     "Dann würde ich sogar bezahlen."
    ]
   ],
   "Die Meinung kippt im Gespräch. Das zeigt keine Umfrage."
  ]
 },
 {
  "id": "jobs-to-be-done",
  "n": "Jobs to be Done",
  "c": "erm",
  "f": "methode",
  "m": "beide",
  "ph": "verstehen",
  "t": "Methode",
  "kz": "Jobs to be Done",
  "k": "Fragt, welchen Fortschritt Menschen in einer Situation erreichen wollen, statt wer sie sind oder was sie wünschen.",
  "aufwand": "1 bis 3 Stunden",
  "ab": [
   "Interviews zur letzten Entscheidung führen",
   "Situation, Motivation und Hindernisse notieren",
   "Jobs in einem Satz formulieren",
   "Jobs nach Wichtigkeit und Unzufriedenheit ordnen",
   "Anforderungen aus den wichtigsten Jobs ableiten"
  ],
  "re": [
   "Ein Job beschreibt ein Ziel, keine Lösung",
   "Die Situation gehört zum Job",
   "Jobs entstehen aus echten Entscheidungen, nicht aus Meinungen",
   "Ein Job gilt für Menschen mit gleichem Ziel, nicht für ein Segment"
  ],
  "bsp": {
   "t": "Tourenplanung",
   "x": "Job: Wenn ich am Abend die Touren für morgen plane, will ich sicher sein, dass kein Fahrzeug doppelt eingesetzt ist, damit ich am Morgen keine Notlösungen suchen muss. Hindernis: Die Belegung steht in zwei Tabellen. Anforderung: Konflikte vor dem Speichern anzeigen."
  },
  "zw": "Jobs to be Done beschreibt Anforderungen als Fortschritt, den eine Person in einer bestimmten Situation erreichen will. Statt Eigenschaften der Nutzer oder gewünschte Funktionen zu sammeln, fragt die Methode, welche Aufgabe jemand «anheuert» und was ihn davon abhält. So werden Ziele sichtbar, die Lösungen unabhängig sind.",
  "wa": [
   "Wenn Funktionswünsche vorliegen, das eigentliche Ziel aber unklar ist",
   "Bei neuen Produkten oder wenn Nutzer wegbleiben",
   "Wenn Segmente nach Alter oder Branche nichts erklären"
  ],
  "wn": [
   "Wenn die Lösung bereits feststeht und nur umgesetzt wird",
   "Wenn keine Gespräche mit Nutzern möglich sind",
   "Bei rein technischen Aufgaben ohne Nutzerbezug"
  ],
  "vb": [
   "Gesprächspartner suchen, die kürzlich gewechselt oder gekauft haben",
   "Interviewleitfaden zur Entscheidungsgeschichte vorbereiten",
   "Vorlage für den Job festlegen (Wenn …, will ich …, damit …)",
   "Aufnahme oder Protokollführung klären",
   "Zeit für 5 bis 8 Gespräche einplanen"
  ],
  "nr": "V-10",
  "kt": "Welchen Fortschritt will jemand in einer Situation erreichen? Ziel zuerst, Lösung später.",
  "ks": [
   "Interviews zur letzten Entscheidung",
   "Situation und Hindernisse notieren",
   "Jobs in einem Satz formulieren",
   "Jobs nach Wichtigkeit ordnen",
   "Anforderungen ableiten"
  ],
  "gw": [
   "Funktionswünsche, aber unklares Ziel",
   "Neue Produkte oder abwandernde Nutzer",
   "Segmente erklären das Verhalten nicht"
  ],
  "rg": [
   "Ein Job nennt ein Ziel, keine Lösung",
   "Die Situation gehört zum Job",
   "Jobs entstehen aus echten Entscheidungen"
  ],
  "vk": [
   "Leute finden, die kürzlich entschieden",
   "Leitfaden zur Entscheidung"
  ],
  "bn": "Die Lösung steht schon fest",
  "pr": "Fragen Sie nach dem letzten Mal, nicht nach dem Normalfall: «Wann haben Sie zuletzt …? Was war vorher? Was hat Sie bewegt?» Die Erinnerung an eine konkrete Entscheidung liefert ehrlichere Antworten als Prognosen. Formulieren Sie den Job so, dass keine Lösung darin steckt. Probieren Sie die Frage: Würde der Job auch gelten, wenn es das Produkt nicht gäbe?",
  "em": "Vorher klärt die Persona, wen Sie befragen. Danach schreiben Sie Stories aus den Jobs oder ordnen sie in einer Story Map an. Die Job-Formulierung eignet sich auch als Kopfzeile von User Stories.",
  "qu": [
   "Christensen, C. M., Hall, T., Dillon, K., Duncan, D. S.: Competing Against Luck (Harper Business, 2016)",
   "Christensen, C. M. et al.: Know Your Customers' «Jobs to Be Done» (Harvard Business Review, September 2016)",
   "Klement, A.: When Coffee and Kale Compete (2016)"
  ],
  "io": {
   "lf": [
    "Nutzerinnen und Nutzer",
    "Kundendienst und Vertrieb"
   ],
   "in": [
    {
     "t": "Persona",
     "to": "persona",
     "v": "ergänzt durch"
    },
    {
     "t": "Interviewleitfaden",
     "to": "interview",
     "v": "geliefert von"
    },
    {
     "t": "Beobachtungen aus dem Alltag",
     "to": "beobachtung",
     "v": "geliefert von"
    }
   ],
   "out": [
    {
     "t": "Liste der Jobs mit Situation und Hindernissen"
    },
    {
     "t": "Priorisierte Jobs",
     "to": "kano",
     "v": "genutzt in"
    },
    {
     "t": "Jobs als Ausgangspunkt",
     "to": "user-stories",
     "v": "ausformuliert in"
    }
   ],
   "ko": [
    "Product Owner",
    "Produktteam",
    "Design"
   ]
  },
  "li": [
   [
    "interview",
    "vorher",
    "Interviews zur letzten Entscheidung liefern die Jobs."
   ],
   [
    "persona",
    "vorher",
    "Die Persona hilft bei der Auswahl der Gesprächspartner."
   ],
   [
    "user-stories",
    "danach",
    "Jobs werden zu Stories mit Nutzen."
   ],
   [
    "five-whys",
    "alternative",
    "Fünf Whys fragen nach der Ursache, Jobs nach dem Ziel."
   ],
   [
    "kano",
    "ergaenzt",
    "Kano zeigt, wie wichtig ein Job den Nutzern ist."
   ],
   [
    "design-thinking",
    "alternative",
    "Design Thinking führt vom Bedürfnis bis zum getesteten Entwurf."
   ]
  ],
  "tools": [
   "Miro",
   "Excel"
  ],
  "s": "entwurf",
  "sb": [
   "Warum mieten Leute eigentlich Ski?",
   "f",
   [
    [
     "Wenn",
     "der Kurs um neun beginnt"
    ],
    [
     "will ich",
     "alles am Vorabend erledigt haben"
    ],
    [
     "damit",
     "ich am Morgen nur noch anziehen muss."
    ],
    [
     "Heute angestellt",
     "Schwester mit Kellerabteil voller alter Ski"
    ],
    [
     "Entlassen, weil",
     "die Schuhe drücken"
    ]
   ],
   "Der wahre Konkurrent ist das Kellerabteil der Schwester, nicht die Kette im Tal."
  ]
 },
 {
  "id": "brainstorming",
  "n": "Brainstorming",
  "c": "erm",
  "f": "meeting",
  "m": "beide",
  "ph": "ermitteln",
  "t": "Kreativtechnik",
  "kz": "Brainstorming",
  "k": "Gemeinsames Sammeln vieler Ideen in kurzer Zeit, erst ohne Bewertung, danach geordnet und ausgewählt.",
  "aufwand": "30 bis 60 Min.",
  "ab": [
   "Frage vorstellen und Regeln klären",
   "Alle schreiben still Ideen auf Notizen",
   "Ideen vorlesen und aufhängen",
   "Ideen ordnen und Doppelte zusammenfassen",
   "Die wichtigsten Ideen auswählen"
  ],
  "re": [
   "Menge vor Qualität in der Sammelphase",
   "Keine Kritik, keine Diskussion während des Sammelns",
   "Alle schreiben zuerst für sich, dann wird geteilt",
   "Das Ordnen und Bewerten ist ein eigener Schritt"
  ],
  "bsp": {
   "t": "Risiken der Einführung",
   "x": "Zehn Minuten stilles Schreiben ergeben 38 Notizen. Gruppiert ergeben sich vier Themen: Daten, Schulung, Technik, Akzeptanz. Mit Punkten wählt das Team die zwei wichtigsten Themen aus und nimmt sie in die Risikoliste auf."
  },
  "zw": "Beim Brainstorming sammelt eine Gruppe in kurzer Zeit möglichst viele Ideen zu einer Frage. Bewertet wird erst danach. Die Technik hilft, Anforderungen, Lösungen oder Risiken breit zu finden, bevor man sich festlegt. Wirksamer ist eine Variante, bei der alle zuerst allein schreiben.",
  "wa": [
   "Wenn viele Ideen zu einer offenen Frage gesucht werden",
   "Am Anfang, um Anforderungen oder Risiken breit zu sammeln",
   "Wenn das Team neue Lösungswege finden soll"
  ],
  "wn": [
   "Wenn die Ideen bereits vorliegen und priorisiert werden sollen: dann MoSCoW oder Dot Voting",
   "Wenn Hierarchie die Äusserung bremst und keine anonyme Variante möglich ist",
   "Bei Fragen, die Fachwissen und Analyse verlangen"
  ],
  "vb": [
   "Klare Frage formulieren",
   "Gruppe mit unterschiedlichen Sichten einladen",
   "Haftnotizen, Stifte oder digitales Board bereitlegen",
   "Zeitbox und Moderation festlegen",
   "Regeln sichtbar aufhängen"
  ],
  "nr": "E-08",
  "kt": "Viele Ideen in kurzer Zeit sammeln, erst ohne Bewertung, dann ordnen und auswählen.",
  "ks": [
   "Frage vorstellen, Regeln klären",
   "Still Ideen aufschreiben",
   "Ideen vorlesen und aufhängen",
   "Ordnen, Doppelte zusammenfassen",
   "Wichtigste Ideen auswählen"
  ],
  "gw": [
   "Viele Ideen zu einer offenen Frage",
   "Anforderungen oder Risiken breit sammeln",
   "Neue Lösungswege finden"
  ],
  "rg": [
   "Menge vor Qualität beim Sammeln",
   "Keine Kritik während des Sammelns",
   "Alle schreiben zuerst für sich"
  ],
  "vk": [
   "Konkrete Frage formulieren",
   "Notizen und Zeitbox bereit"
  ],
  "bn": "Ideen liegen vor: besser priorisieren",
  "pr": "Das stille Aufschreiben (Brainwriting) vor dem Teilen verhindert, dass laute Stimmen die Runde prägen, und liefert mehr Ideen als das reine Zurufen. Formulieren Sie die Frage konkret: «Was könnte eine Disponentin am Morgen stören?» statt «Probleme?». Planen Sie Zeit für das Ordnen ein, denn dort entsteht der Nutzen.",
  "em": "Vorher legt der Workshop die Frage fest. Danach ordnen Sie die Ideen und bewerten sie mit Dot Voting oder MoSCoW. Als Einstieg in einen Workshop ist es kaum zu schlagen.",
  "qu": [
   "Osborn, A. F.: Applied Imagination (Scribner, 1953)",
   "Diehl, M., Stroebe, W.: Productivity Loss in Brainstorming Groups (Journal of Personality and Social Psychology 53(3), 1987)",
   "IIBA: BABOK Guide, Version 3 (2015), Technik «Brainstorming»"
  ],
  "io": {
   "lf": [
    "Teilnehmende des Teams",
    "Fachbereich"
   ],
   "in": [
    {
     "t": "Frage oder Fokusthema",
     "to": "workshop",
     "v": "geliefert von"
    },
    {
     "t": "Hintergrundwissen aus der Analyse",
     "to": "stakeholder",
     "v": "ergänzt durch"
    },
    {
     "t": "Regeln des Brainstormings"
    }
   ],
   "out": [
    {
     "t": "Sammlung geordneter Ideen"
    },
    {
     "t": "Ausgewählte Ideen",
     "to": "dot-voting",
     "v": "bewertet mit"
    },
    {
     "t": "Ideen für Anforderungen",
     "to": "user-stories",
     "v": "ausformuliert in"
    }
   ],
   "ko": [
    "Projektteam",
    "Product Owner"
   ]
  },
  "li": [
   [
    "workshop",
    "vorher",
    "Brainstorming ist ein typischer Baustein im Workshop."
   ],
   [
    "dot-voting",
    "danach",
    "Dot Voting wählt die wichtigsten Ideen aus."
   ],
   [
    "moscow",
    "danach",
    "MoSCoW ordnet die Ideen nach Wichtigkeit."
   ],
   [
    "five-whys",
    "alternative",
    "Fünf Whys gehen einer Ursache nach, Brainstorming sammelt breit."
   ],
   [
    "swot",
    "ergaenzt",
    "SWOT strukturiert gesammelte Ideen."
   ],
   [
    "design-thinking",
    "ergaenzt",
    "«Design Thinking» ergänzt diese Methode."
   ]
  ],
  "tools": [
   "Miro",
   "Confluence"
  ],
  "s": "entwurf",
  "sb": [
   "Zehn Minuten, still, jede Idee auf einen Zettel.",
   "l",
   [
    "Grössen vom letzten Jahr anzeigen",
    "Schuhe im Hotel anprobieren",
    "Schalter nur für Reservierte",
    "!Schlange abschaffen: Ski stehen beschriftet im Regal",
    "Glühwein für Wartende"
   ],
   "Auch der Glühwein bleibt hängen. Aus ihm wurde der warme Warteplatz für Kinder."
  ]
 },
 {
  "id": "contextual-inquiry",
  "n": "Contextual Inquiry",
  "c": "erm",
  "f": "methode",
  "m": "beide",
  "ph": "ermitteln",
  "t": "Befragung vor Ort",
  "kz": "Contextual Inquiry",
  "k": "Beobachten und befragen am Arbeitsplatz: Die Nutzerin zeigt die Arbeit, der Analyst fragt nach.",
  "aufwand": "2 bis 3 Stunden je Besuch",
  "ab": [
   "Rolle erklären: Sie zeigen, ich lerne",
   "Echte Arbeit beobachten und Fragen stellen",
   "Beobachtung und Deutung trennen",
   "Deutungen mit der Person abgleichen",
   "Notizen auswerten und Muster suchen"
  ],
  "re": [
   "Beobachten vor Ort, nicht im Besprechungsraum",
   "Fragen während der Arbeit, nicht nur danach",
   "Deutungen prüft man mit der Person, nicht allein",
   "Wenige Besuche reichen, wenn man die Muster auswertet"
  ],
  "bsp": {
   "t": "Besuch in der Disposition",
   "x": "Zwei Besucher begleiten eine Disponentin am Vorabend. Beobachtung: Sie kopiert Daten zwischen zwei Tabellen und prüft jeden Fahrzeugeintrag von Hand. Deutung nach Rückfrage: Sie vertraut den Tabellen nicht. Anforderung: Konflikte automatisch anzeigen."
  },
  "zw": "Bei der Contextual Inquiry besucht man Nutzer an ihrem Arbeitsplatz, sieht ihnen bei der echten Arbeit zu und fragt dabei nach. Die Beziehung gleicht einem Meister und Lehrling: Die Nutzerin zeigt, der Analyst lernt. So entstehen Anforderungen aus dem tatsächlichen Alltag statt aus dem, was Menschen darüber berichten.",
  "wa": [
   "Wenn Abläufe komplex oder stark von Gewohnheiten geprägt sind",
   "Wenn Menschen Details der eigenen Arbeit nicht mehr benennen können",
   "Vor dem Entwurf von Werkzeugen für einen bestimmten Arbeitsplatz"
  ],
  "wn": [
   "Wenn der Arbeitsplatz nicht zugänglich ist: dann Interview mit Beispielen",
   "Wenn nur Meinungen vieler Menschen gefragt sind: dann Fragebogen",
   "Wenn wenig Zeit und kein Zugang zu mehreren Personen besteht"
  ],
  "vb": [
   "Ziel und Fokus des Besuchs festlegen",
   "Erlaubnis von Führung und Betroffenen einholen",
   "Zwei Personen für Beobachtung und Notizen einplanen",
   "Notizbogen oder Aufnahme klären",
   "Besuchsdauer von 2 bis 3 Stunden vereinbaren"
  ],
  "nr": "E-09",
  "kt": "Am Arbeitsplatz zusehen und nachfragen: Anforderungen aus dem echten Alltag, nicht aus Berichten.",
  "ks": [
   "Rolle erklären: Sie zeigen",
   "Arbeit beobachten, nachfragen",
   "Beobachtung und Deutung trennen",
   "Deutung mit der Person prüfen",
   "Muster auswerten"
  ],
  "gw": [
   "Komplexe, gewohnheitsgeprägte Abläufe",
   "Menschen können ihre Arbeit nicht benennen",
   "Vor dem Entwurf eines Werkzeugs"
  ],
  "rg": [
   "Vor Ort beobachten, nicht im Raum",
   "Fragen während der Arbeit",
   "Deutungen mit der Person prüfen"
  ],
  "vk": [
   "Erlaubnis der Betroffenen holen",
   "Zwei Personen einplanen"
  ],
  "bn": "Kein Zugang zum Arbeitsplatz",
  "pr": "Bleiben Sie in der Lernerrolle: Fragen Sie «Warum machen Sie das so?» statt Verbesserungen vorzuschlagen. Halten Sie Beobachtung und Deutung getrennt, etwa in zwei Spalten. Prüfen Sie Ihre Deutung gleich mit der Person: «Habe ich richtig verstanden, dass …?» Mit vier bis sechs Besuchen erkennen Sie meist die wichtigsten Muster.",
  "em": "Vorher legt die Stakeholder-Analyse fest, wen Sie besuchen. Danach fassen Persona und Empathy Map die Erkenntnisse zusammen. Beobachtung ist die einfachere Verwandte, wenn keine Zeit für Rückfragen bleibt.",
  "qu": [
   "Beyer, H., Holtzblatt, K.: Contextual Design: Defining Customer-Centered Systems (Morgan Kaufmann, 1998)",
   "Holtzblatt, K., Beyer, H.: Contextual Design: Design for Life (Morgan Kaufmann, 2. Auflage 2017)",
   "IIBA: BABOK Guide, Version 3 (2015), Technik «Observation»"
  ],
  "io": {
   "lf": [
    "Nutzerinnen und Nutzer am Arbeitsplatz",
    "Vorgesetzte, die den Zutritt erlauben"
   ],
   "in": [
    {
     "t": "Liste der Rollen",
     "to": "stakeholder",
     "v": "geliefert von"
    },
    {
     "t": "Vorabinformationen",
     "to": "dokumentenanalyse",
     "v": "geliefert von"
    },
    {
     "t": "Beobachtungsbogen"
    }
   ],
   "out": [
    {
     "t": "Protokolle mit Beobachtung und Deutung"
    },
    {
     "t": "Muster aus den Besuchen",
     "to": "persona",
     "v": "verdichtet in"
    },
    {
     "t": "Schmerzpunkte",
     "to": "customer-journey-map",
     "v": "genutzt in"
    }
   ],
   "ko": [
    "Produktteam",
    "Design und Entwicklung"
   ]
  },
  "li": [
   [
    "stakeholder",
    "vorher",
    "Die Analyse zeigt, wen man besucht."
   ],
   [
    "beobachtung",
    "alternative",
    "Beobachtung kommt ohne dauerndes Nachfragen aus."
   ],
   [
    "interview",
    "alternative",
    "Interviews fragen nach, ohne die Arbeit zu sehen."
   ],
   [
    "persona",
    "danach",
    "Aus den Besuchen entstehen Personas."
   ],
   [
    "empathy-map",
    "ergaenzt",
    "Die Empathy Map bündelt, was man gesehen und gehört hat."
   ]
  ],
  "tools": [
   "Excel",
   "Miro"
  ],
  "s": "entwurf",
  "sb": [
   "Du begleitest Nadja beim Rüsten und fragst dazwischen.",
   "q",
   [
    [
     "Du",
     "Warum legst du dieses Paar zur Seite?"
    ],
    [
     "Nadja",
     "Die Kante ist stumpf. Das sehe ich am Licht."
    ],
    [
     "Du",
     "Steht das irgendwo?"
    ],
    [
     "Nadja",
     "!Nein. Ich binde ein rotes Band darum."
    ]
   ],
   "Das rote Band ist ein Zustand, den das System kennen muss: «in Reparatur»."
  ]
 },
 {
  "id": "empathy-map",
  "n": "Empathy Map",
  "c": "erm",
  "f": "artefakt",
  "m": "agil",
  "ph": "verstehen",
  "t": "Artefakt",
  "kz": "Empathy Map",
  "k": "Vierfeld-Bild einer Person: was sie sieht, hört, sagt und tut, und was sie denkt und fühlt.",
  "aufwand": "30 bis 60 Min.",
  "ab": [
   "Person und Situation festlegen",
   "Sehen, Hören, Sagen und Tun sammeln",
   "Denken und Fühlen ableiten",
   "Schmerzpunkte und Gewinne ergänzen",
   "Erkenntnisse im Team besprechen"
  ],
  "re": [
   "Sie beschreibt eine Person in einer Situation, nicht ein Segment",
   "Aussagen stützen sich auf Daten, Vermutungen sind markiert",
   "Zitate stehen wörtlich",
   "Sie wird nach neuen Gesprächen aktualisiert"
  ],
  "bsp": {
   "t": "Disponentin Anna",
   "x": "Sieht: zwei Tabellen und das ERP. Hört: Anrufe von Fahrern am Morgen. Sagt: «Ich prüfe alles doppelt.» Tut: kopiert Daten zwischen Tabellen. Denkt und fühlt: Angst vor Fehlern, Zeitdruck. Schmerzpunkt: doppelte Belegung. Gewinn: ein ruhiger Morgen."
  },
  "zw": "Die Empathy Map fasst auf einer Seite zusammen, was eine Person in einer Situation sieht, hört, sagt und tut, und was sie dabei denkt und fühlt. Sie bringt Wissen aus Gesprächen und Beobachtungen zusammen und baut Verständnis für Nutzer auf, ohne gleich eine ausgearbeitete Persona zu verlangen.",
  "wa": [
   "Nach Interviews oder Beobachtungen, um Erkenntnisse zu bündeln",
   "Wenn das Team die Nutzer besser verstehen will",
   "Als schneller Einstieg in Design-Thinking-Workshops"
  ],
  "wn": [
   "Wenn keine echten Informationen über Nutzer vorliegen",
   "Wenn es nur um Fakten und Zahlen geht",
   "Wenn die Karte nur Vermutungen des Teams enthält"
  ],
  "vb": [
   "Person oder Rolle und Situation festlegen",
   "Material aus Interviews und Beobachtungen bereithalten",
   "Vorlage mit sechs Feldern vorbereiten",
   "Haftnotizen und Stifte bereitlegen",
   "Teilnehmende aus Fachbereich und Team einladen"
  ],
  "nr": "V-13",
  "kt": "Eine Person in einer Situation: sieht, hört, sagt, tut, denkt, fühlt. Auf einer Seite.",
  "ks": [
   "Person und Situation festlegen",
   "Sehen, hören, sagen, tun",
   "Denken und Fühlen ableiten",
   "Schmerzpunkte und Gewinne",
   "Erkenntnisse besprechen"
  ],
  "gw": [
   "Nach Interviews, um Erkenntnisse zu bündeln",
   "Das Team soll Nutzer besser verstehen",
   "Einstieg in einen Design-Workshop"
  ],
  "rg": [
   "Eine Person in einer Situation",
   "Aussagen stützen sich auf Daten",
   "Zitate stehen wörtlich"
  ],
  "vk": [
   "Person und Situation festlegen",
   "Material aus Gesprächen bereithalten"
  ],
  "bn": "Es gibt keine echten Informationen",
  "pr": "Die Felder «Sagen und Tun» sind beobachtbar, «Denken und Fühlen» wird abgeleitet. Prüfen Sie gerade dort Widersprüche: Wo sagt jemand etwas anderes, als er tut? Dort liegen oft die besten Anforderungen. Stellen Sie die Karte nicht für alle Nutzer, sondern für eine Person her, und hängen Sie sie sichtbar auf.",
  "em": "Vorher liefern Interviews und Beobachtung die Aussagen. Danach entsteht daraus eine Persona oder eine Journey Map. Für ein einzelnes Gespräch genügt die Karte, bei mehreren Gruppen die Persona.",
  "qu": [
   "Gray, D., Brown, S., Macanufo, J.: Gamestorming (O'Reilly, 2010)",
   "Gibbons, S.: Empathy Mapping: The First Step in Design Thinking (Nielsen Norman Group, 2018)",
   "XPLANE: The Empathy Map: A Human-Centered Tool for Understanding How Your Audience Thinks (xplane.com)"
  ],
  "io": {
   "lf": [
    "Nutzerinnen und Nutzer",
    "Teammitglieder mit Kundenkontakt"
   ],
   "in": [
    {
     "t": "Interviewnotizen",
     "to": "interview",
     "v": "geliefert von"
    },
    {
     "t": "Beobachtungsprotokoll",
     "to": "beobachtung",
     "v": "geliefert von"
    },
    {
     "t": "Situation und Rolle"
    }
   ],
   "out": [
    {
     "t": "Ausgefüllte Empathy Map"
    },
    {
     "t": "Zusammenfassung der Person",
     "to": "persona",
     "v": "verdichtet in"
    },
    {
     "t": "Schmerzpunkte",
     "to": "customer-journey-map",
     "v": "genutzt in"
    }
   ],
   "ko": [
    "Produktteam",
    "Design",
    "Fachbereich"
   ]
  },
  "li": [
   [
    "interview",
    "vorher",
    "Interviews liefern Zitate und Aussagen."
   ],
   [
    "beobachtung",
    "vorher",
    "Beobachtung zeigt, was Menschen wirklich tun."
   ],
   [
    "persona",
    "danach",
    "Aus mehreren Karten wird eine Persona."
   ],
   [
    "customer-journey-map",
    "danach",
    "Schmerzpunkte fliessen in die Journey Map ein."
   ],
   [
    "jobs-to-be-done",
    "alternative",
    "Jobs to be Done fragt nach dem Ziel statt nach dem Erleben."
   ],
   [
    "design-thinking",
    "ergaenzt",
    "«Design Thinking» ergänzt diese Methode."
   ]
  ],
  "tools": [
   "Miro",
   "Figma"
  ],
  "s": "entwurf",
  "sb": [
   "Sandra am Schalter, Samstag 08:50.",
   "m",
   [
    [
     "Sagt",
     [
      "«Wie lange noch?»"
     ]
    ],
    [
     "Denkt",
     [
      "«Hätte ich doch die alten Ski genommen.»"
     ]
    ],
    [
     "Tut",
     [
      "Schaut alle zwei Minuten auf die Uhr",
      "Zieht den Kindern die Jacken aus"
     ]
    ],
    [
     "Fühlt",
     [
      "Scham vor den anderen Eltern"
     ]
    ]
   ],
   "Sagen und Fühlen gehen auseinander. Sie ist nicht ungeduldig, sie schämt sich."
  ]
 },
 {
  "id": "spike",
  "n": "Spike",
  "c": "erm",
  "f": "methode",
  "m": "agil",
  "ph": "ermitteln",
  "t": "Erkundung",
  "kz": "Spike",
  "k": "Zeitlich begrenzte Erkundung, die offene fachliche oder technische Fragen beantwortet, bevor Stories geschätzt werden.",
  "aufwand": "0,5 bis 2 Tage",
  "ab": [
   "Frage und Zeitbox festlegen",
   "Variante recherchieren oder ausprobieren",
   "Ergebnisse und Annahmen festhalten",
   "Empfehlung formulieren",
   "Im Team vorstellen und Stories anpassen"
  ],
  "re": [
   "Ein Spike beantwortet eine Frage, er liefert keine Funktion",
   "Er hat eine feste Zeitbox",
   "Das Ergebnis wird dokumentiert und geteilt",
   "Er steht im Backlog und wird im Sprint eingeplant"
  ],
  "bsp": {
   "t": "Schnittstelle zum ERP",
   "x": "Frage: Liefert das ERP Fahrzeugdaten in Echtzeit? Zeitbox: ein Tag. Ergebnis: Die Schnittstelle liefert alle 15 Minuten Daten. Empfehlung: Warnung beim Speichern genügt. Die Story «Konfliktwarnung» wird mit 5 Punkten geschätzt."
  },
  "zw": "Ein Spike ist eine kurze, zeitlich begrenzte Erkundung, die eine konkrete Frage beantwortet: Geht das technisch? Wie verhält sich eine Schnittstelle? Welche Variante ist tragfähig? Das Ergebnis ist Wissen, keine fertige Funktion. So werden Stories schätzbar, und Risiken zeigen sich früh.",
  "wa": [
   "Wenn eine Story wegen Unsicherheit nicht geschätzt werden kann",
   "Bei neuen Technologien, Schnittstellen oder Regeln",
   "Wenn mehrere Lösungswege zur Wahl stehen"
  ],
  "wn": [
   "Wenn die Frage mit einem kurzen Gespräch zu klären ist",
   "Als Vorwand für Arbeit ohne Ziel und Ablaufdatum",
   "Wenn das Ergebnis eine fertige Funktion sein soll: dann Story"
  ],
  "vb": [
   "Konkrete Frage in einem Satz formulieren",
   "Zeitbox festlegen (halber bis zwei Tage)",
   "Ergebnisform vereinbaren: Notiz, Demo, Empfehlung",
   "Verantwortliche Person bestimmen",
   "Als Eintrag im Backlog führen"
  ],
  "nr": "E-10",
  "kt": "Kurze, begrenzte Erkundung, die eine offene Frage beantwortet. Ergebnis ist Wissen, keine Funktion.",
  "ks": [
   "Frage und Zeitbox festlegen",
   "Ausprobieren oder recherchieren",
   "Ergebnisse festhalten",
   "Empfehlung formulieren",
   "Im Team vorstellen"
  ],
  "gw": [
   "Story lässt sich nicht schätzen",
   "Neue Technik, Schnittstelle oder Regel",
   "Mehrere Lösungswege zur Wahl"
  ],
  "rg": [
   "Ein Spike liefert Wissen, keine Funktion",
   "Er hat eine feste Zeitbox",
   "Das Ergebnis wird dokumentiert"
  ],
  "vk": [
   "Frage in einem Satz formulieren",
   "Zeitbox festlegen"
  ],
  "bn": "Ein Gespräch genügt für die Antwort",
  "pr": "Formulieren Sie vorab, woran Sie erkennen, dass die Frage beantwortet ist. Halten Sie die Zeitbox strikt ein: Ist sie abgelaufen, wird entschieden, nicht verlängert. Das Ergebnis ist eine Empfehlung mit Begründung, kein Code für die Produktion. Zu viele Spikes sind ein Zeichen, dass Anforderungen zu spät geklärt werden.",
  "em": "Vorher zeigt das Refinement, welche Story nicht schätzbar ist. Danach schätzt das Team neu und plant im Sprint. Bei fachlichen Fragen ist oft ein Gespräch oder ein Prototyp schneller.",
  "qu": [
   "Beck, K., Andres, C.: Extreme Programming Explained (Addison-Wesley, 2. Auflage 2004)",
   "Jeffries, R., Anderson, A., Hendrickson, C.: Extreme Programming Installed (Addison-Wesley, 2000), Kapitel «Spike Solution»",
   "Scaled Agile Framework: Spikes (framework.scaledagile.com)"
  ],
  "io": {
   "lf": [
    "Entwicklungsteam",
    "Fachbereich mit offenen Fragen"
   ],
   "in": [
    {
     "t": "Unklare Story",
     "to": "refinement",
     "v": "geliefert von"
    },
    {
     "t": "Frage in einem Satz"
    },
    {
     "t": "Zeitbox"
    }
   ],
   "out": [
    {
     "t": "Dokumentiertes Ergebnis mit Empfehlung"
    },
    {
     "t": "Geklärte Story",
     "to": "story-points",
     "v": "geschätzt mit"
    },
    {
     "t": "Neue oder angepasste Stories",
     "to": "product-backlog",
     "v": "übernommen in"
    }
   ],
   "ko": [
    "Product Owner",
    "Entwicklungsteam"
   ]
  },
  "li": [
   [
    "refinement",
    "vorher",
    "Im Refinement fällt auf, was nicht schätzbar ist."
   ],
   [
    "story-points",
    "danach",
    "Nach dem Spike lässt sich die Story schätzen."
   ],
   [
    "product-backlog",
    "danach",
    "Das Ergebnis passt das Backlog an."
   ],
   [
    "prototyping",
    "alternative",
    "Ein Prototyp erkundet die Oberfläche statt der Technik."
   ],
   [
    "story-splitting",
    "ergaenzt",
    "Statt eines Spikes hilft manchmal ein Teilen der Story."
   ],
   [
    "mvp-poc",
    "ergaenzt",
    "«MVP und Proof of Concept» ergänzt diese Methode."
   ]
  ],
  "tools": [
   "Jira",
   "Confluence"
  ],
  "s": "entwurf",
  "sb": [
   "Können wir die Schuhgrösse aus einem Foto lesen? Ein Tag, eine Person.",
   "f",
   [
    [
     "Frage",
     "Reicht ein Foto auf einem A4-Blatt?"
    ],
    [
     "Frist",
     "Donnerstag, 17 Uhr"
    ],
    [
     "Versuch",
     "20 Füsse aus dem Team und der Skischule"
    ],
    [
     "Ergebnis",
     "Bei 13 von 20 stimmt die Grösse"
    ],
    [
     "Entscheid",
     "Nein. Messhilfe zum Ausdrucken."
    ]
   ],
   "Ein Nein nach einem Tag statt nach drei Monaten."
  ]
 },
 {
  "id": "gap-analyse",
  "n": "Gap-Analyse",
  "c": "erm",
  "f": "methode",
  "m": "beide",
  "ph": "verstehen",
  "t": "Vergleichsanalyse",
  "kz": "",
  "k": "Vergleicht Ist-Zustand und Soll-Zustand und macht die Lücken sichtbar, die ein Vorhaben schliessen muss.",
  "aufwand": "2 bis 4 Stunden",
  "ab": [
   "Dimensionen und Zielbild festlegen",
   "Ist-Zustand je Dimension beschreiben",
   "Soll-Zustand je Dimension beschreiben",
   "Lücke benennen und nach Grösse bewerten",
   "Massnahmen zuordnen und Reihenfolge klären"
  ],
  "re": [
   "Ist und Soll in gleicher Gliederung beschreiben",
   "Jede Lücke bekommt einen Besitzer",
   "Lücken nicht mit Lösungen vermischen",
   "Bewertung mit einer gemeinsamen Skala"
  ],
  "bsp": {
   "t": "Tourenplanung",
   "x": "Dimension Freigabe: Ist fünf Tage per E-Mail, Soll ein Tag im System, Lücke gross, Massnahme Workflow. Dimension Auslastung: Ist nur im Kopf der Disponenten, Soll Anzeige je Fahrzeug, Lücke mittel, Massnahme Übersicht im Tool."
  },
  "zw": "Die Gap-Analyse beschreibt, wo eine Organisation heute steht und wo sie hin will, und benennt die Abstände dazwischen. Jede Lücke wird beschrieben, bewertet und möglichen Massnahmen zugeordnet. So entsteht aus einem vagen «es muss besser werden» eine Liste konkreter Themen.",
  "wa": [
   "Wenn ein Zielbild vorliegt und der Weg dorthin geklärt werden soll",
   "Wenn Fähigkeiten, Prozesse oder Systeme mit einer Vorgabe verglichen werden",
   "Wenn der Umfang eines Vorhabens begründet werden muss"
  ],
  "wn": [
   "Wenn das Ziel noch gar nicht bekannt ist: zuerst Vision oder Zielmodell",
   "Wenn der Ist-Zustand nicht erhoben werden kann",
   "Bei sehr kleinen Änderungen, die ein Gespräch klärt"
  ],
  "vb": [
   "Bereiche oder Dimensionen festlegen (Prozess, Daten, Systeme, Organisation)",
   "Quellen für den Ist-Zustand klären",
   "Zielbild oder Soll-Vorgabe bereithalten",
   "Skala zur Bewertung der Lücke vereinbaren"
  ],
  "nr": "V-14",
  "kt": "Ist und Soll nebeneinander: Die Lücke dazwischen zeigt, was ein Vorhaben leisten muss.",
  "ks": [
   "Dimensionen festlegen",
   "Ist beschreiben",
   "Soll beschreiben",
   "Lücke bewerten",
   "Massnahmen zuordnen"
  ],
  "gw": [
   "Ein Zielbild liegt vor",
   "Der Umfang muss begründet werden",
   "Prozesse oder Systeme werden verglichen"
  ],
  "rg": [
   "Ist und Soll gleich gegliedert",
   "Jede Lücke hat einen Besitzer",
   "Lücke und Lösung getrennt halten"
  ],
  "vk": [
   "Zielbild klären",
   "Ist-Zustand erheben"
  ],
  "bn": "Das Ziel ist noch völlig offen",
  "pr": "Viele Gap-Analysen scheitern an einem zu weichen Ist-Bild. Belegen Sie den Ist-Zustand mit Zahlen, Dokumenten oder Beobachtungen, nicht nur mit Meinungen. Trennen Sie sauber zwischen der Lücke («Freigaben dauern fünf Tage, Soll ein Tag») und der Massnahme («Freigabe automatisieren»). So bleibt die Liste prüfbar und lässt sich gut priorisieren.",
  "em": "Vorher klären Vision oder Zielmodell das Soll, Prozessanalyse oder Interviews liefern den Ist-Zustand. Danach bewerten Sie die Lücken, etwa mit Kosten-Nutzen oder MoSCoW. Für die Suche nach Ursachen hilft die Root-Cause-Analyse.",
  "qu": [
   "IIBA: BABOK Guide, Version 3 (2015), Technik «Gap Analysis»",
   "Pohl, K., Rupp, C.: Basiswissen Requirements Engineering (dpunkt.verlag, 5. Auflage 2021)"
  ],
  "io": {
   "lf": [
    "Fachbereich mit Prozesswissen",
    "Management mit Zielbild"
   ],
   "in": [
    {
     "t": "Zielbild",
     "to": "produktvision",
     "v": "geliefert von"
    },
    {
     "t": "Beschreibung des heutigen Ablaufs",
     "to": "prozessanalyse",
     "v": "geliefert von"
    },
    {
     "t": "Befunde aus Gesprächen",
     "to": "interview",
     "v": "geliefert von"
    }
   ],
   "out": [
    {
     "t": "Liste der Lücken mit Bewertung"
    },
    {
     "t": "Priorisierte Themen",
     "to": "kosten-nutzen",
     "v": "genutzt in"
    },
    {
     "t": "Themen für das Backlog",
     "to": "product-backlog",
     "v": "übernommen in"
    }
   ],
   "ko": [
    "Auftraggeber",
    "Business Analysten",
    "Projektleitung"
   ]
  },
  "li": [
   [
    "produktvision",
    "vorher",
    "Die Vision beschreibt das Soll."
   ],
   [
    "prozessanalyse",
    "vorher",
    "Die Prozessanalyse beschreibt das Ist."
   ],
   [
    "kosten-nutzen",
    "danach",
    "Die Lücken werden nach Nutzen und Aufwand bewertet."
   ],
   [
    "product-backlog",
    "danach",
    "Massnahmen wandern in das Backlog."
   ],
   [
    "root-cause-analyse",
    "danach",
    "Sie sucht die Ursachen hinter den Lücken."
   ],
   [
    "swot",
    "alternative",
    "SWOT betrachtet Lage statt Abstand zum Ziel."
   ],
   [
    "capability-map",
    "vorher",
    "Schwache Fähigkeiten zeigen, wo Lücken liegen."
   ]
  ],
  "tools": [
   "Miro",
   "Excel"
  ],
  "s": "entwurf",
  "sb": [
   "Wo stehen wir, wo wollen wir am 12. Dezember stehen?",
   "t",
   [
    [
     "Thema",
     "Heute",
     "Soll",
     "Lücke"
    ],
    [
     "Wartezeit Samstag",
     "47 Minuten",
     "15 Minuten",
     "!32 Minuten"
    ],
    [
     "Grössen bekannt",
     "keine",
     "bei 60 % der Gäste",
     "Profil fehlt"
    ],
    [
     "Rüsten",
     "ab 08:00",
     "am Vorabend",
     "Rüstliste fehlt"
    ]
   ],
   "Alle drei Zeilen sind messbar. Nach dem Start weiss man, ob die Lücke zu ist."
  ]
 },
 {
  "id": "root-cause-analyse",
  "n": "Root-Cause-Analyse (Ishikawa)",
  "c": "erm",
  "f": "methode",
  "m": "beide",
  "ph": "verstehen",
  "t": "Ursachenanalyse",
  "kz": "Ishikawa",
  "k": "Sucht systematisch die Ursachen eines Problems und ordnet sie in Gruppen, im Ursache-Wirkungs-Diagramm nach Ishikawa.",
  "aufwand": "1 bis 2 Stunden",
  "ab": [
   "Problem als Wirkung an den Kopf schreiben",
   "Ursachengruppen als Hauptäste anlegen",
   "Mögliche Ursachen je Gruppe sammeln",
   "Mit «Warum?» in die Tiefe fragen",
   "Wahrscheinliche Ursachen markieren und prüfen"
  ],
  "re": [
   "Das Problem steht messbar am Kopf",
   "Zuerst sammeln, dann bewerten",
   "Ursachen sind Vermutungen, bis sie geprüft sind",
   "Keine Schuldzuweisung an Personen"
  ],
  "bsp": {
   "t": "Verspätete Touren",
   "x": "Problem: Touren starten im Schnitt 20 Minuten zu spät. Gruppe Mensch: Disponenten wechseln oft. Gruppe Methode: Freigabe erst am Morgen. Gruppe Technik: Karte lädt langsam. Gruppe Organisation: Fahrzeuge werden spät übergeben. Geprüft wird zuerst die späte Freigabe."
  },
  "zw": "Die Methode geht von einem klar benannten Problem aus und fragt nach möglichen Ursachen in festen Gruppen, etwa Mensch, Methode, Technik, Material, Umfeld und Organisation. Das Diagramm sieht aus wie eine Fischgräte, daher der Zweitname. Es verhindert, dass ein Team beim ersten Verdacht stehen bleibt.",
  "wa": [
   "Wenn ein Problem mehrere mögliche Ursachen haben kann",
   "Wenn ein Team verschiedene Sichten zusammentragen soll",
   "Wenn die eigentliche Ursache vor einer Lösung geklärt werden muss"
  ],
  "wn": [
   "Wenn die Ursache offensichtlich und belegt ist",
   "Wenn das Problem unscharf formuliert ist: zuerst das Problem klären",
   "Als Ersatz für Messung und Daten"
  ],
  "vb": [
   "Problem als konkrete Wirkung formulieren",
   "Gruppen für Ursachen wählen",
   "Teilnehmende aus verschiedenen Bereichen einladen",
   "Fläche mit Fischgräte vorbereiten"
  ],
  "nr": "V-15",
  "kt": "Problem an den Kopf der Fischgräte, Ursachen in Gruppen sammeln und die wahrscheinlichsten prüfen.",
  "ks": [
   "Problem an den Kopf",
   "Gruppen als Äste anlegen",
   "Ursachen sammeln",
   "Mit Warum vertiefen",
   "Wahrscheinliche prüfen"
  ],
  "gw": [
   "Mehrere Ursachen möglich",
   "Sichten sollen zusammenkommen",
   "Vor einer Lösung klären"
  ],
  "rg": [
   "Problem messbar am Kopf",
   "Erst sammeln, dann bewerten",
   "Ursachen sind Vermutungen bis zur Prüfung"
  ],
  "vk": [
   "Problem messbar formulieren",
   "Ursachengruppen wählen"
  ],
  "bn": "Die Ursache ist offensichtlich und belegt",
  "pr": "Das Diagramm liefert Hypothesen, keine Wahrheit. Wählen Sie die zwei bis drei plausibelsten Ursachen und prüfen Sie diese mit Daten oder Beobachtung, bevor Sie Massnahmen planen. Wenn eine Kette von Gründen sehr linear wirkt, ist die Fünf-Warum-Frage oft schneller.",
  "em": "Vorher klärt die Gap-Analyse oder eine Beobachtung, wo das Problem liegt. Danach prüfen Sie die Ursachen und leiten Anforderungen oder Massnahmen ab. Bei einfachen Ketten reicht Five Whys.",
  "qu": [
   "Ishikawa, K.: Guide to Quality Control (Asian Productivity Organization, 1976)",
   "IIBA: BABOK Guide, Version 3 (2015), Technik «Root Cause Analysis»"
  ],
  "io": {
   "lf": [
    "Betroffene Fachbereiche",
    "Team mit Prozesswissen"
   ],
   "in": [
    {
     "t": "Beschriebenes Problem",
     "to": "gap-analyse",
     "v": "geliefert von"
    },
    {
     "t": "Beobachtungen aus dem Alltag",
     "to": "beobachtung",
     "v": "geliefert von"
    }
   ],
   "out": [
    {
     "t": "Ursache-Wirkungs-Diagramm"
    },
    {
     "t": "Liste geprüfter Ursachen"
    },
    {
     "t": "Anforderungen und Massnahmen",
     "to": "user-stories",
     "v": "übernommen in"
    }
   ],
   "ko": [
    "Auftraggeber",
    "Team",
    "Prozessverantwortliche"
   ]
  },
  "li": [
   [
    "gap-analyse",
    "vorher",
    "Die Lücke zeigt das Problem."
   ],
   [
    "beobachtung",
    "vorher",
    "Beobachtung liefert Fakten zum Problem."
   ],
   [
    "user-stories",
    "danach",
    "Aus geprüften Ursachen entstehen Anforderungen."
   ],
   [
    "five-whys",
    "alternative",
    "Fünfmal Warum für einfache Ursachenketten."
   ],
   [
    "workshop",
    "ergaenzt",
    "Das Diagramm entsteht gut im Workshop."
   ]
  ],
  "tools": [
   "Miro",
   "Haftnotizen"
  ],
  "s": "entwurf",
  "sb": [
   "Warum passen jedes fünfte Mal die Schuhe nicht?",
   "b",
   [
    "Schuhe passen nicht",
    [
     [
      "Mensch",
      [
       "Gäste nennen die Strassenschuhgrösse"
      ]
     ],
     [
      "Material",
      [
       "Zwei Marken fallen verschieden aus"
      ]
     ],
     [
      "Ablauf",
      [
       "!Anprobe erst nach dem Bezahlen"
      ]
     ],
     [
      "Umfeld",
      [
       "Zu wenig Sitzbänke"
      ]
     ]
    ]
   ],
   "Geprüft statt geraten: Bei 14 von 20 Fällen war es die Reihenfolge der Anprobe."
  ]
 },
 {
  "id": "prozessanalyse",
  "n": "Prozessanalyse (Ist-Aufnahme)",
  "c": "erm",
  "f": "methode",
  "m": "klassisch",
  "ph": "verstehen",
  "t": "Analyse",
  "kz": "Prozessanalyse",
  "k": "Erhebt, wie ein Ablauf heute wirklich läuft, mit Schritten, Beteiligten, Zeiten und Schwachstellen.",
  "aufwand": "1 bis 3 Tage",
  "ab": [
   "Prozessgrenzen und Ziel der Analyse klären",
   "Schritte mit den Ausführenden erheben",
   "Als Ablaufmodell zeichnen und gegenprüfen",
   "Zeiten, Wartezeiten und Medienbrüche messen",
   "Schwachstellen markieren und bewerten"
  ],
  "re": [
   "Ist-Zustand abbilden, nicht den gewünschten",
   "Mit den Ausführenden sprechen, nicht nur mit Führung",
   "Ausnahmen und Umwege mit aufnehmen",
   "Das Modell vom Fachbereich bestätigen lassen"
  ],
  "bsp": {
   "t": "Tour freigeben",
   "x": "Schritte: Disponentin legt Tour an, schickt Mail an Leitung, Leitung prüft, antwortet am Folgetag, Disponentin trägt Freigabe ein. Durchlaufzeit zwei Tage, davon 90 Prozent Wartezeit. Schwachstelle: Freigabe per E-Mail ohne Erinnerung."
  },
  "zw": "Die Prozessanalyse beschreibt den Ist-Ablauf Schritt für Schritt: wer macht was, womit, wie lange und wo es hakt. Sie ist die Grundlage, um Verbesserungen und Anforderungen zu begründen. Typische Ergebnisse sind ein Ablaufmodell, eine Liste der Schwachstellen und Kennzahlen wie Durchlaufzeit.",
  "wa": [
   "Wenn ein bestehender Ablauf verbessert oder abgelöst wird",
   "Wenn niemand den ganzen Ablauf überblickt",
   "Wenn Zeiten, Medienbrüche oder Wartezeiten sichtbar werden sollen"
  ],
  "wn": [
   "Bei völlig neuen Abläufen ohne Vorbild",
   "Wenn der Aufwand der Aufnahme grösser ist als der Nutzen",
   "Wenn nur ein einzelner Schritt betroffen ist"
  ],
  "vb": [
   "Start und Ende des Prozesses festlegen",
   "Beteiligte und Rollen benennen",
   "Beobachtung und Gespräche einplanen",
   "Darstellung wählen (Swimlane, Flussdiagramm)"
  ],
  "nr": "V-16",
  "kt": "Den Ist-Ablauf mit den Ausführenden erheben, zeichnen, messen und Schwachstellen markieren.",
  "ks": [
   "Grenzen klären",
   "Schritte erheben",
   "Ablauf zeichnen",
   "Zeiten messen",
   "Schwachstellen markieren"
  ],
  "gw": [
   "Ein Ablauf wird verbessert",
   "Niemand überblickt alles",
   "Wartezeiten sollen sichtbar werden"
  ],
  "rg": [
   "Ist-Zustand, nicht Wunschbild",
   "Mit den Ausführenden sprechen",
   "Ausnahmen mit aufnehmen"
  ],
  "vk": [
   "Prozessgrenzen festlegen",
   "Beteiligte benennen"
  ],
  "bn": "Der Ablauf ist neu und hat kein Vorbild",
  "pr": "Zwischen dem dokumentierten und dem gelebten Prozess liegen oft Welten. Gehen Sie den Weg eines konkreten Vorgangs vom Anfang bis zum Ende nach und fragen Sie nach Umwegen. Zeichnen Sie grob und schnell, damit der Fachbereich korrigiert. Ein sauberes Modell folgt erst, wenn der Ablauf stimmt.",
  "em": "Vorher legen Kontextdiagramm oder Rich Picture die Grenzen fest. Danach modellieren Sie sauber, etwa mit BPMN, und vergleichen mit dem Soll in der Gap-Analyse. Für das Ausprobieren im Alltag hilft Beobachtung.",
  "qu": [
   "OMG: Business Process Model and Notation (BPMN), Version 2.0 (2011)",
   "IIBA: BABOK Guide, Version 3 (2015), Technik «Process Analysis»",
   "Dumas, M. u. a.: Fundamentals of Business Process Management (Springer, 2. Auflage 2018)"
  ],
  "io": {
   "lf": [
    "Prozessbeteiligte",
    "Fachbereichsleitung",
    "Vorhandene Prozessdokumente"
   ],
   "in": [
    {
     "t": "Systemgrenzen",
     "to": "kontextdiagramm",
     "v": "geliefert von"
    },
    {
     "t": "Beobachtungen",
     "to": "beobachtung",
     "v": "geliefert von"
    },
    {
     "t": "Interviews",
     "to": "interview",
     "v": "geliefert von"
    }
   ],
   "out": [
    {
     "t": "Ablaufmodell des Ist-Zustands",
     "to": "bpmn",
     "v": "weitergeführt in"
    },
    {
     "t": "Kennzahlen zu Zeiten und Wartezeiten"
    },
    {
     "t": "Liste der Schwachstellen",
     "to": "gap-analyse",
     "v": "genutzt in"
    }
   ],
   "ko": [
    "Business Analysten",
    "Prozessverantwortliche",
    "Auftraggeber"
   ]
  },
  "li": [
   [
    "kontextdiagramm",
    "vorher",
    "Der Rahmen des Prozesses ist abgesteckt."
   ],
   [
    "interview",
    "vorher",
    "Gespräche liefern die Schritte."
   ],
   [
    "beobachtung",
    "ergaenzt",
    "Beobachtung zeigt, wie es wirklich läuft."
   ],
   [
    "bpmn",
    "danach",
    "Das saubere Modell folgt in BPMN."
   ],
   [
    "gap-analyse",
    "danach",
    "Ist wird mit Soll verglichen."
   ],
   [
    "aktivitaetsdiagramm",
    "alternative",
    "Einfacher für kleine Abläufe."
   ]
  ],
  "tools": [
   "Miro",
   "draw.io"
  ],
  "s": "entwurf",
  "sb": [
   "Beni stoppt an einem Samstag die Zeit.",
   "t",
   [
    [
     "Schritt",
     "Dauer",
     "Warten davor"
    ],
    [
     "Personalien",
     "2 Min.",
     "!38 Min."
    ],
    [
     "Messen",
     "4 Min.",
     "0"
    ],
    [
     "Ski holen",
     "3 Min.",
     "5 Min."
    ],
    [
     "Bindung einstellen",
     "3 Min.",
     "4 Min."
    ],
    [
     "Bezahlen",
     "2 Min.",
     "0"
    ]
   ],
   "14 Minuten Arbeit, 47 Minuten Warten. Schneller arbeiten hilft fast nichts."
  ]
 },
 {
  "id": "design-thinking",
  "n": "Design Thinking",
  "c": "erm",
  "f": "methode",
  "m": "agil",
  "ph": "ermitteln",
  "t": "Vorgehen",
  "kz": "",
  "k": "Nutzerzentriertes Vorgehen in Schleifen: verstehen, Sichtweise bilden, Ideen finden, Prototyp bauen, testen.",
  "aufwand": "1 bis 5 Tage",
  "ab": [
   "Verstehen: Nutzer beobachten und befragen",
   "Sichtweise bilden: Erkenntnisse zu einer Problemfrage bündeln",
   "Ideen finden: viele Ansätze sammeln",
   "Prototyp bauen: günstige Version der besten Idee",
   "Testen: mit Nutzern prüfen und lernen"
  ],
  "re": [
   "Mit echten Nutzern, nicht nur über sie sprechen",
   "Viele Ideen, bevor eine gewählt wird",
   "Früh und günstig Prototypen bauen",
   "Aus Tests lernen, auch wenn die Idee fällt"
  ],
  "bsp": {
   "t": "Tourenübersicht",
   "x": "Beobachtung: Disponenten zeichnen Touren auf Papier. Problemfrage: Wie sehen sie Konflikte, ohne zu rechnen? Idee: Farbbalken je Fahrzeug. Prototyp: Papierskizze, Test mit zwei Disponentinnen, Ergebnis: Balken helfen, Zeitachse fehlt."
  },
  "zw": "Design Thinking hilft, Bedürfnisse von Menschen zu verstehen und darauf passende Lösungen zu entwickeln, bevor Anforderungen festgeschrieben werden. Es besteht aus kurzen Schleifen: Empathie, Problemdefinition, Ideenfindung, Prototyp und Test. Das Ergebnis sind überprüfte Ideen und ein klares Problembild.",
  "wa": [
   "Wenn das Problem oder die Zielgruppe noch unklar sind",
   "Wenn neue Produkte oder Services entstehen sollen",
   "Wenn schnelles Lernen wichtiger ist als vollständige Planung"
  ],
  "wn": [
   "Wenn Anforderungen bereits feststehen",
   "Wenn Nutzer nicht erreichbar sind",
   "Wenn Entscheidungen bereits gefallen sind und nur umgesetzt wird"
  ],
  "vb": [
   "Herausforderung als offene Frage formulieren",
   "Interdisziplinäres Team zusammenstellen",
   "Zugang zu echten Nutzern klären",
   "Material für Skizzen und Prototypen bereitstellen"
  ],
  "nr": "E-11",
  "kt": "In kurzen Schleifen Nutzer verstehen, Ideen finden, Prototyp bauen und mit Nutzern testen.",
  "ks": [
   "Nutzer verstehen",
   "Problemfrage bilden",
   "Ideen finden",
   "Prototyp bauen",
   "Mit Nutzern testen"
  ],
  "gw": [
   "Problem oder Zielgruppe unklar",
   "Neues Produkt oder neuer Service",
   "Lernen vor Planen geht"
  ],
  "rg": [
   "Mit echten Nutzern sprechen",
   "Viele Ideen vor der Wahl",
   "Früh und günstig Prototypen bauen"
  ],
  "vk": [
   "Offene Herausforderungsfrage",
   "Zugang zu Nutzern klären"
  ],
  "bn": "Die Lösung steht schon fest",
  "pr": "Der Wert liegt im Lernen, nicht in der Methode. Planen Sie die Schleifen kurz und wiederholen Sie sie, wenn der Test überrascht. Die Ergebnisse brauchen anschliessend den Weg in Anforderungen: Persona, Empathy Map und Story Map machen aus Erkenntnissen Backlog-Einträge.",
  "em": "Vorher klärt die Stakeholder-Analyse, wen Sie einbeziehen. Danach kommen Persona, Empathy Map und Prototyp. Für feste Anforderungen übernehmen Sie die Ergebnisse in User Stories und Story Map.",
  "qu": [
   "Plattner, H., Meinel, C., Leifer, L.: Design Thinking Research (Springer, 2012)",
   "IDEO.org: The Field Guide to Human-Centered Design (2015)",
   "IIBA: BABOK Guide, Version 3 (2015), Technik «Design Thinking»"
  ],
  "io": {
   "lf": [
    "Nutzerinnen und Nutzer",
    "Fachbereich",
    "Interdisziplinäres Team"
   ],
   "in": [
    {
     "t": "Beteiligte Gruppen",
     "to": "stakeholder",
     "v": "geliefert von"
    },
    {
     "t": "Beobachtungen",
     "to": "beobachtung",
     "v": "geliefert von"
    },
    {
     "t": "Ideen aus Sammlung",
     "to": "brainstorming",
     "v": "geliefert von"
    }
   ],
   "out": [
    {
     "t": "Problemfrage und Erkenntnisse",
     "to": "persona",
     "v": "weitergeführt in"
    },
    {
     "t": "Geprüfte Prototypen",
     "to": "prototyping",
     "v": "weitergeführt in"
    },
    {
     "t": "Anforderungen für das Backlog",
     "to": "story-mapping",
     "v": "übernommen in"
    }
   ],
   "ko": [
    "Produktteam",
    "Auftraggeber",
    "Entwicklungsteam"
   ]
  },
  "li": [
   [
    "stakeholder",
    "vorher",
    "Wer wird einbezogen?"
   ],
   [
    "empathy-map",
    "ergaenzt",
    "Hilft beim Verstehen der Nutzer."
   ],
   [
    "brainstorming",
    "ergaenzt",
    "Liefert Ideen in der Ideenphase."
   ],
   [
    "prototyping",
    "danach",
    "Der Prototyp prüft die Idee."
   ],
   [
    "story-mapping",
    "danach",
    "Erkenntnisse werden zur Story Map."
   ],
   [
    "jobs-to-be-done",
    "alternative",
    "Fokus auf Aufgabe statt auf Lösung."
   ]
  ],
  "tools": [
   "Miro",
   "Haftnotizen"
  ],
  "s": "entwurf",
  "sb": [
   "In drei Tagen von der Schlange zum getesteten Entwurf.",
   "w",
   [
    "Zuhören: acht Familien am Schalter",
    "Festlegen: «Der Vorabend entscheidet»",
    "Ideen: 30 Skizzen, zwei gewählt",
    "Bauen: Reservation aus Papier",
    "!Testen: Niemand findet die Schuhgrösse"
   ],
   "Der Test widerlegt den schönsten Entwurf, bevor er etwas kostet."
  ]
 },
 {
  "id": "user-stories",
  "n": "User Stories",
  "c": "dok",
  "f": "artefakt",
  "m": "agil",
  "ph": "spezifizieren",
  "t": "Anforderungsformat",
  "kz": "User Stories",
  "k": "Kurze Anforderung aus Sicht des Nutzers im Format «Als ... möchte ich ..., damit ...». Dient als Gesprächsanlass, nicht als vollständige Spezifikation.",
  "aufwand": "5 bis 15 Min. pro Story",
  "ab": [
   "Rolle und Ziel aus Personas oder Interviews ableiten",
   "Story im Format «Als / möchte ich / damit» formulieren",
   "Mit INVEST prüfen: unabhängig, verhandelbar, wertvoll, schätzbar, klein, testbar",
   "Akzeptanzkriterien ergänzen",
   "Im Product Backlog ablegen und im Refinement klären"
  ],
  "re": [
   "Eine Story liefert Nutzen für eine Rolle",
   "Sie passt in einen Sprint",
   "Details entstehen im Gespräch, nicht im Text",
   "Ohne Akzeptanzkriterien ist sie nicht fertig beschrieben"
  ],
  "bsp": {
   "t": "Story für Tourenplanung",
   "x": "Als Disponentin möchte ich bei einer doppelten Fahrzeugbelegung gewarnt werden, damit ich keine unmöglichen Touren verschicke.\nAkzeptanz: Warnung erscheint vor dem Speichern. Warnung nennt das betroffene Fahrzeug."
  },
  "zw": "Eine User Story beschreibt eine Anforderung aus Sicht der Nutzerin oder des Nutzers in einem Satz: Wer will was und wozu. Sie ist bewusst kurz und dient als Anlass für ein Gespräch, nicht als vollständige Spezifikation. Der Nutzen steht im Zentrum, die Lösung bleibt offen.",
  "wa": [
   "In agilen Vorhaben mit laufender Verfeinerung",
   "Wenn Fachbereich und Team eng zusammenarbeiten",
   "Wenn Anforderungen sich noch ändern"
  ],
  "wn": [
   "Wenn Verträge eine detaillierte Spezifikation verlangen: dann zusätzlich Use Cases oder Pflichtenheft",
   "Bei technischen Aufgaben ohne Nutzerbezug",
   "Wenn Fachleute für Rückfragen fehlen"
  ],
  "vb": [
   "Personas oder Rollen bereithalten",
   "Product Backlog und Vorlage («Als … möchte ich … damit …») bereitstellen",
   "Zeitfenster im Refinement reservieren",
   "Gemeinsames Verständnis der INVEST-Kriterien herstellen"
  ],
  "nr": "S-01",
  "kt": "Eine Anforderung aus Nutzersicht: Wer will was, wozu. Anlass für ein Gespräch.",
  "ks": [
   "Rolle, Wunsch, Nutzen nennen",
   "INVEST prüfen",
   "Akzeptanzkriterien ergänzen",
   "Im Team schätzen",
   "Zu grosse Stories teilen"
  ],
  "gw": [
   "Agil, mit laufender Verfeinerung",
   "Fachbereich und Team arbeiten eng zusammen",
   "Wenn sich Anforderungen noch ändern"
  ],
  "rg": [
   "Eine Story liefert Nutzen für eine Rolle",
   "Sie passt in einen Sprint",
   "Details entstehen im Gespräch, nicht im Text"
  ],
  "vk": [
   "Personas oder Rollen bereithalten",
   "Zeit im Refinement einplanen"
  ],
  "bn": "Vertrag verlangt Detail: zusätzlich Use Cases",
  "pr": "Gute Stories folgen INVEST: unabhängig, verhandelbar, wertvoll, schätzbar, klein, testbar. Die drei C nach Ron Jeffries gelten bis heute: Card (Karte), Conversation (Gespräch), Confirmation (Akzeptanzkriterien). Schreiben Sie zuerst den Nutzen, formulieren Sie Rolle und Wunsch danach. Sind Stories zu gross, teilen Sie sie vertikal, so dass jede Teilstory einen sichtbaren Nutzen liefert.",
  "em": "Vorher klären Personas, für wen geschrieben wird. Direkt danach ergänzen Sie Akzeptanzkriterien und schätzen im Team. Zu grosse Stories teilen Sie mit Story Splitting, bevor sie in den Sprint kommen.",
  "qu": [
   "Cohn, M.: User Stories Applied (Addison-Wesley, 2004)",
   "Wake, B.: INVEST in Good Stories, and SMART Tasks (2003), xp123.com",
   "Jeffries, R., Anderson, A., Hendrickson, C.: Extreme Programming Installed (Addison-Wesley, 2000)"
  ],
  "io": {
   "lf": [
    "Fachbereich und Nutzer",
    "Product Owner",
    "Requirements Engineer"
   ],
   "in": [
    {
     "t": "Rollen aus Nutzergruppen",
     "to": "persona",
     "v": "geliefert von"
    },
    {
     "t": "Rohe Anforderungen aus Gesprächen",
     "to": "interview",
     "v": "geliefert von"
    },
    {
     "t": "Wirkungsziele",
     "to": "impact-mapping",
     "v": "geliefert von"
    }
   ],
   "out": [
    {
     "t": "Story-Karten mit Rolle, Wunsch und Nutzen"
    },
    {
     "t": "Prüfbare Kriterien",
     "to": "akzeptanzkriterien",
     "v": "ergänzt durch"
    },
    {
     "t": "Schätzbare Einheiten",
     "to": "story-points",
     "v": "bewertet in"
    },
    {
     "t": "Einträge im Backlog",
     "to": "product-backlog",
     "v": "aufgenommen in"
    }
   ],
   "ko": [
    "Entwicklungsteam",
    "Test",
    "Product Owner"
   ]
  },
  "li": [
   [
    "persona",
    "vorher",
    "Personas liefern die Rollen für «Als ...»."
   ],
   [
    "akzeptanzkriterien",
    "danach",
    "Jede Story erhält Akzeptanzkriterien."
   ],
   [
    "story-points",
    "danach",
    "Stories werden in Story Points geschätzt."
   ],
   [
    "planning-poker",
    "danach",
    "Die Schätzung erfolgt im Planning Poker."
   ],
   [
    "product-backlog",
    "danach",
    "Stories wohnen im Product Backlog."
   ],
   [
    "use-cases",
    "alternative",
    "Für komplexe Abläufe mit Alternativen sind Use Cases ausführlicher."
   ],
   [
    "dor-dod",
    "ergaenzt",
    "Die Definition of Ready sagt, wann eine Story bereit ist."
   ]
  ],
  "tools": [
   "Jira",
   "Azure DevOps",
   "Trello",
   "Haftnotizen"
  ],
  "s": "entwurf",
  "vis": "story",
  "sb": [
   "Sandra reserviert am Vorabend.",
   "f",
   [
    [
     "Als",
     "Mutter von zwei Kindern"
    ],
    [
     "möchte ich",
     "am Vorabend Ski mit gespeicherten Grössen reservieren,"
    ],
    [
     "damit",
     "wir um neun beim Kurs sind."
    ],
    [
     "Noch offen",
     "Was gilt, wenn ein Kind gewachsen ist?"
    ]
   ],
   "Der Nutzen ist nachprüfbar, und die offene Frage steht gleich dabei."
  ]
 },
 {
  "id": "use-cases",
  "n": "Use Cases",
  "c": "dok",
  "f": "artefakt",
  "m": "klassisch",
  "ph": "spezifizieren",
  "t": "Anforderungsformat",
  "kz": "Use Cases",
  "k": "Beschreibt die Interaktion zwischen Akteur und System zu einem Ziel, mit Hauptablauf, Alternativen und Fehlerfällen.",
  "aufwand": "30 bis 90 Min. pro Use Case",
  "ab": [
   "Akteur und Ziel benennen",
   "Vorbedingungen und Nachbedingungen festlegen",
   "Hauptablauf in nummerierten Schritten beschreiben",
   "Alternativ- und Fehlabläufe ergänzen",
   "Mit Stakeholdern reviewen"
  ],
  "re": [
   "Ein Use Case beschreibt ein Ziel eines Akteurs",
   "Name im Format Verb + Objekt",
   "Schritte sind Akteur-System-Dialog, ohne UI-Details"
  ],
  "bsp": {
   "t": "UC-04 Tour freigeben",
   "x": "Akteur: Disponentin. Vorbedingung: Tour ist vollständig. Ablauf: 1. Disponentin wählt «Freigeben». 2. System prüft Fahrzeug und Fahrer. 3. System sperrt Tour für Änderungen. Alternative 2a: Konflikt, System zeigt Details."
  },
  "zw": "Ein Use Case beschreibt, wie ein Akteur mit dem System ein Ziel erreicht, in Schritten mit Hauptablauf und Alternativen. Er liefert eine vollständigere, nachvollziehbare Beschreibung als eine Story und eignet sich für fachlich oder rechtlich anspruchsvolle Abläufe.",
  "wa": [
   "Bei komplexen Abläufen mit vielen Ausnahmen",
   "In klassischen Vorhaben oder bei formalen Vorgaben",
   "Als Grundlage für Test und Abnahme"
  ],
  "wn": [
   "Wenn sich Anforderungen schnell ändern und Pflege teuer wird",
   "Bei einfachen, selbsterklärenden Funktionen",
   "Wenn nur Oberflächenabläufe gemeint sind und keine Fachlichkeit"
  ],
  "vb": [
   "Akteure und Ziele aus Kontext- oder Use-Case-Diagramm sammeln",
   "Vorlage wählen (Name, Akteur, Vorbedingung, Hauptablauf, Alternativen, Nachbedingung)",
   "Fachexperten für Rückfragen einplanen",
   "Detailtiefe vorab festlegen: Ziel- oder Funktionsebene"
  ],
  "nr": "S-02",
  "kt": "Ein Akteur erreicht ein Ziel in Schritten mit Haupt- und Alternativablauf.",
  "ks": [
   "Akteur und Ziel bestimmen",
   "Hauptablauf in Schritten",
   "Alternativen und Fehler",
   "Vor- und Nachbedingung",
   "Mit Fachleuten prüfen"
  ],
  "gw": [
   "Komplexe Abläufe mit vielen Ausnahmen",
   "Formale Vorgaben, Basis für Abnahme",
   "Wenn Details und Ausnahmen zählen"
  ],
  "rg": [
   "Ein Use Case beschreibt ein Ziel eines Akteurs",
   "Name im Format Verb + Objekt",
   "Schritte sind Akteur-System-Dialog, ohne UI-Details"
  ],
  "vk": [
   "Akteure und Ziele sammeln",
   "Vorlage wählen, Fachleute einplanen"
  ],
  "bn": "Anforderungen ändern sich schnell",
  "pr": "Ein Use Case hat ein Ziel eines Akteurs, nicht eine Funktion des Systems. Schreiben Sie in kurzen Sätzen der Form Akteur-Verb-Objekt. Der Hauptablauf läuft ohne Fehler durch, Alternativen und Fehlerfälle folgen separat. Typische Fehler sind zu feine Schritte («Knopf klicken») und die Vermischung mit Oberflächen- und Datenbankdetails.",
  "em": "Vorher klären das Use-Case-Diagramm und das Kontextdiagramm, welche Akteure und Ziele es gibt. Danach leiten Sie Akzeptanzkriterien und Testfälle ab und nehmen den Use Case ins Pflichtenheft auf.",
  "qu": [
   "Cockburn, A.: Writing Effective Use Cases (Addison-Wesley, 2001)",
   "Jacobson, I. u. a.: Object-Oriented Software Engineering (Addison-Wesley, 1992)",
   "IIBA: BABOK Guide, Version 3 (2015), Technik «Use Cases and Scenarios»"
  ],
  "io": {
   "lf": [
    "Fachbereich und Nutzer",
    "Business Analyst"
   ],
   "in": [
    {
     "t": "Akteure und Ziele",
     "to": "use-case-diagramm",
     "v": "geliefert von"
    },
    {
     "t": "Systemgrenze",
     "to": "kontextdiagramm",
     "v": "geliefert von"
    },
    {
     "t": "Ablaufskizzen",
     "to": "aktivitaetsdiagramm",
     "v": "ergänzt durch"
    }
   ],
   "out": [
    {
     "t": "Use-Case-Beschreibung mit Haupt- und Alternativabläufen"
    },
    {
     "t": "Testgrundlage",
     "to": "akzeptanzkriterien",
     "v": "abgeleitet in"
    },
    {
     "t": "Funktionale Anforderungen",
     "to": "pflichtenheft",
     "v": "übernommen in"
    }
   ],
   "ko": [
    "Entwicklung",
    "Test",
    "Auftraggeber"
   ]
  },
  "li": [
   [
    "use-case-diagramm",
    "vorher",
    "Das Diagramm gibt den Überblick, der Use Case die Details."
   ],
   [
    "aktivitaetsdiagramm",
    "ergaenzt",
    "Komplexe Abläufe als Aktivitätsdiagramm darstellen."
   ],
   [
    "user-stories",
    "alternative",
    "Für kleine, agile Einheiten sind User Stories leichter."
   ],
   [
    "akzeptanzkriterien",
    "danach",
    "Aus Abläufen entstehen Testfälle und Kriterien."
   ],
   [
    "pflichtenheft",
    "danach",
    "Use Cases sind Kern des Pflichtenhefts."
   ]
  ],
  "tools": [
   "Word-Vorlage",
   "Enterprise Architect",
   "Confluence"
  ],
  "s": "entwurf",
  "vis": "usecase-text",
  "sb": [
   "Das Abholen, mit allem, was schiefgehen kann.",
   "f",
   [
    [
     "Akteur",
     "Gast"
    ],
    [
     "Auslöser",
     "Gast kommt im Zeitfenster"
    ],
    [
     "1",
     "Beni ruft die Reservation auf."
    ],
    [
     "2",
     "Gast probiert die Schuhe."
    ],
    [
     "3",
     "Beni prüft die Bindung und übergibt."
    ],
    [
     "2a",
     "Schuh passt nicht: andere Grösse holen, Profil ändern."
    ],
    [
     "3a",
     "Bindung defekt: Ersatzpaar, Meldung an die Werkstatt."
    ]
   ],
   "Die Abweichungen sind länger als der gute Tag. So ist es am Samstag auch."
  ]
 },
 {
  "id": "akzeptanzkriterien",
  "n": "Akzeptanzkriterien (Gherkin)",
  "c": "dok",
  "f": "artefakt",
  "m": "agil",
  "ph": "spezifizieren",
  "t": "Testbare Bedingungen",
  "kz": "Akzeptanzkriterien",
  "k": "Überprüfbare Bedingungen, unter denen eine Anforderung als erfüllt gilt. Häufig im Format Gegeben / Wenn / Dann (Gherkin).",
  "aufwand": "10 bis 20 Min. pro Story",
  "ab": [
   "Story im Team besprechen",
   "Konkrete Beispiele für erwartetes Verhalten sammeln",
   "In Gegeben / Wenn / Dann formulieren",
   "Randfälle ergänzen",
   "Als Abnahmetest verwenden oder automatisieren"
  ],
  "re": [
   "Jedes Kriterium ist eindeutig mit Ja oder Nein beantwortbar",
   "Kein technisches Vorgehen, sondern beobachtbares Verhalten",
   "Drei Amigos: Fachseite, Entwicklung, Test sprechen gemeinsam"
  ],
  "bsp": {
   "t": "Warnung bei Doppelbelegung",
   "x": "Gegeben: Fahrzeug 12 ist am Montag für Tour A eingeplant.\nWenn: die Disponentin Fahrzeug 12 für Tour B am Montag wählt.\nDann: zeigt das System eine Warnung mit dem Namen von Tour A."
  },
  "zw": "Akzeptanzkriterien legen fest, wann eine Anforderung als erfüllt gilt. Im Format Gegeben-Wenn-Dann (Gherkin) beschreiben sie konkrete Beispiele und lassen sich zugleich als Test automatisieren. Sie verhindern Missverständnisse zwischen Fachbereich und Team.",
  "wa": [
   "Für jede Story, bevor sie in den Sprint kommt",
   "Wenn Fachlichkeit und Team unterschiedlich verstehen, was «fertig» heisst",
   "Wenn automatisierte Tests gewünscht sind"
  ],
  "wn": [
   "Bei rein technischen Aufgaben ohne Verhalten",
   "Wenn Kriterien zu Skripten für jeden Klick werden: Nutzen sinkt, Pflegeaufwand steigt"
  ],
  "vb": [
   "Story mit Nutzen und Rolle vorliegen haben",
   "Product Owner, Entwicklung und Test zu einem kurzen Gespräch zusammenbringen (Drei Amigos)",
   "Konkrete Beispiele aus dem Fachbereich sammeln",
   "Vorlage Gegeben-Wenn-Dann bereitstellen"
  ],
  "nr": "S-03",
  "kt": "Wann ist eine Anforderung erfüllt? Beispiele im Format Gegeben-Wenn-Dann.",
  "ks": [
   "Story und Beispiele sammeln",
   "Gegeben: Ausgangslage",
   "Wenn: Aktion",
   "Dann: erwartetes Ergebnis",
   "Grenz- und Fehlerfälle ergänzen"
  ],
  "gw": [
   "Für jede Story vor dem Sprint",
   "Alle verstehen «fertig» gleich",
   "Wenn automatisierte Tests gewünscht sind"
  ],
  "rg": [
   "Jedes Kriterium ist eindeutig mit Ja oder Nein beantwortbar",
   "Kein technisches Vorgehen, sondern beobachtbares Verhalten",
   "Drei Amigos: Fachseite, Entwicklung, Test sprechen gemeinsam"
  ],
  "vk": [
   "Story mit Rolle und Nutzen",
   "Product Owner, Entwicklung, Test im Gespräch"
  ],
  "bn": "Rein technische Aufgaben ohne Verhalten",
  "pr": "Arbeiten Sie mit Beispielen: Ein konkreter Fall verrät mehr als eine allgemeine Regel. Ein Szenario testet eine Sache. Verwenden Sie die Sprache des Fachbereichs, keine Technik. Besonders wertvoll sind Grenz- und Fehlerfälle: «Was passiert bei Betrag null?». Halten Sie Kriterien so kurz, dass sie lesbar bleiben, meist drei bis sieben je Story.",
  "em": "Vorher steht die Story oder der Use Case, aus dem sie abgeleitet werden. Danach prüft das Team die Kriterien im Review, ergänzt sie in der Definition of Ready und nutzt sie für den Abnahmetest.",
  "qu": [
   "North, D.: Introducing BDD (dannorth.net, 2006)",
   "Adzic, G.: Specification by Example (Manning, 2011)",
   "Wynne, M., Hellesøy, A.: The Cucumber Book (Pragmatic Bookshelf, 2012)"
  ],
  "io": {
   "lf": [
    "Product Owner",
    "Fachbereich",
    "Test"
   ],
   "in": [
    {
     "t": "Story",
     "to": "user-stories",
     "v": "geliefert von"
    },
    {
     "t": "Ablaufbeschreibung",
     "to": "use-cases",
     "v": "geliefert von"
    },
    {
     "t": "Geschäftsregeln",
     "to": "geschaeftsregeln",
     "v": "geliefert von"
    }
   ],
   "out": [
    {
     "t": "Szenarien in Gegeben-Wenn-Dann"
    },
    {
     "t": "Teststoff für die Abnahme",
     "to": "abnahmetest",
     "v": "genutzt in"
    },
    {
     "t": "Prüfgrundlage",
     "to": "review",
     "v": "genutzt in"
    },
    {
     "t": "Zustandsübergänge",
     "to": "zustandsdiagramm",
     "v": "verdeutlicht in"
    }
   ],
   "ko": [
    "Entwicklungsteam",
    "Test",
    "Product Owner"
   ]
  },
  "li": [
   [
    "user-stories",
    "vorher",
    "Kriterien gehören zu jeder Story."
   ],
   [
    "dor-dod",
    "ergaenzt",
    "Definition of Done verlangt, dass Kriterien erfüllt sind."
   ],
   [
    "review",
    "danach",
    "Kriterien in der Abnahme prüfen."
   ],
   [
    "use-cases",
    "vorher",
    "Kriterien lassen sich aus Use-Case-Abläufen ableiten."
   ],
   [
    "wireframes",
    "ergaenzt",
    "«Wireframes und Mockups» ergänzt diese Methode."
   ],
   [
    "gherkin-bdd",
    "ergaenzt",
    "«Gherkin und BDD» ergänzt diese Methode."
   ]
  ],
  "tools": [
   "Cucumber",
   "SpecFlow",
   "Behave",
   "Jira"
  ],
  "s": "entwurf",
  "vis": "gherkin",
  "sb": [
   "Wann ist die Reservation fertig?",
   "l",
   [
    "Reservieren ist bis 20 Uhr am Vorabend möglich.",
    "Für jede Person sind Grösse, Gewicht und Schuhgrösse Pflicht.",
    "!Fehlt eine Angabe, nennt die Meldung die Person beim Namen.",
    "Die Werkstatt sieht die Reservation spätestens nach einer Minute."
   ],
   "Jeder Satz lässt sich mit Ja oder Nein beantworten."
  ]
 },
 {
  "id": "dor-dod",
  "n": "Definition of Ready / Done",
  "c": "dok",
  "f": "artefakt",
  "m": "agil",
  "ph": "spezifizieren",
  "t": "Qualitätsvereinbarung",
  "kz": "DoR / DoD",
  "k": "Zwei Checklisten des Teams: Wann ist eine Story bereit für den Sprint (Ready) und wann gilt sie als fertig (Done).",
  "aufwand": "1 Stunde zur Einführung, danach laufend",
  "ab": [
   "Im Team die Kriterien sammeln",
   "Als kurze Checkliste formulieren",
   "Sichtbar aufhängen oder im Tool hinterlegen",
   "In Refinement und Review anwenden",
   "In der Retrospektive anpassen"
  ],
  "re": [
   "Vom ganzen Team gemeinsam beschlossen",
   "Kurz halten (5 bis 8 Punkte)",
   "Done gilt für jede Story, ohne Ausnahme"
  ],
  "bsp": {
   "t": "Beispiel DoR / DoD",
   "x": "Ready: Akzeptanzkriterien vorhanden, geschätzt, Abhängigkeiten geklärt, Mockup vorhanden.\nDone: Code reviewt, Tests grün, Doku aktualisiert, vom Product Owner abgenommen."
  },
  "zw": "Die Definition of Ready (DoR) legt fest, wann eine Story bereit für den Sprint ist. Die Definition of Done (DoD) legt fest, wann sie wirklich fertig ist. Beide sind gemeinsame Qualitätsvereinbarungen des Teams und verhindern endlose Diskussionen über «fast fertig».",
  "wa": [
   "Wenn Stories unfertig in den Sprint kommen oder halbfertig bleiben",
   "Beim Aufbau eines neuen Teams",
   "Wenn mehrere Teams auf ein Produkt hinarbeiten"
  ],
  "wn": [
   "Wenn die DoR zur starren Hürde wird, die Zusammenarbeit blockiert",
   "Wenn die Liste so lang ist, dass niemand sie liest"
  ],
  "vb": [
   "Aktuelle Probleme im Ablauf sammeln (Retrospektive)",
   "Das ganze Team einladen",
   "Beispiele aus anderen Teams oder dem Scrum Guide ansehen",
   "Sichtbaren Aushang oder Wikiseite vorsehen"
  ],
  "nr": "S-04",
  "kt": "Zwei Checklisten: wann ist eine Story bereit (DoR), wann ist sie fertig (DoD).",
  "ks": [
   "Probleme im Ablauf sammeln",
   "Kurze Liste gemeinsam festlegen",
   "Sichtbar aushängen",
   "Bei Fehlern erweitern",
   "Regelmässig überprüfen"
  ],
  "gw": [
   "Stories bleiben halbfertig liegen",
   "Neues Team oder mehrere Teams",
   "Wenn mehrere Teams ein Produkt bauen"
  ],
  "rg": [
   "Vom ganzen Team gemeinsam beschlossen",
   "Kurz halten (5 bis 8 Punkte)",
   "Done gilt für jede Story, ohne Ausnahme"
  ],
  "vk": [
   "Probleme im Ablauf sammeln",
   "Ganzes Team einladen"
  ],
  "bn": "Die DoR wird zur starren Hürde",
  "pr": "Starten Sie klein mit fünf bis acht Punkten und erweitern Sie nur, wenn Fehler auftreten. DoD-Beispiele: Code geprüft, Tests grün, Dokumentation aktualisiert, vom Product Owner angeschaut. DoR-Beispiele: Nutzen klar, Akzeptanzkriterien vorhanden, geschätzt, Abhängigkeiten bekannt. Behandeln Sie die DoD als verbindlich und die DoR als Leitplanke.",
  "em": "Vorher helfen Stories und Akzeptanzkriterien, damit die Kriterien konkret werden. Danach prüfen Sie im Refinement gegen die DoR und im Review gegen die DoD.",
  "qu": [
   "Schwaber, K., Sutherland, J.: The Scrum Guide (scrumguides.org, 2020)",
   "Rubin, K.: Essential Scrum (Addison-Wesley, 2012)",
   "Cohn, M.: Succeeding with Agile (Addison-Wesley, 2009)"
  ],
  "io": {
   "lf": [
    "Das Team",
    "Product Owner",
    "Qualitätssicherung"
   ],
   "in": [
    {
     "t": "Stories und Kriterien",
     "to": "user-stories",
     "v": "geliefert von"
    },
    {
     "t": "Erfahrungen aus der Retrospektive"
    },
    {
     "t": "Qualitätsanforderungen",
     "to": "nfr",
     "v": "geliefert von"
    }
   ],
   "out": [
    {
     "t": "Checkliste DoR"
    },
    {
     "t": "Checkliste DoD"
    },
    {
     "t": "Prüfmassstab für Reviews",
     "to": "review",
     "v": "genutzt in"
    },
    {
     "t": "Bereitschaftsprüfung",
     "to": "refinement",
     "v": "genutzt in"
    }
   ],
   "ko": [
    "Entwicklungsteam",
    "Product Owner",
    "Scrum Master"
   ]
  },
  "li": [
   [
    "user-stories",
    "ergaenzt",
    "Gilt für jede Story im Backlog."
   ],
   [
    "refinement",
    "ergaenzt",
    "Im Refinement wird Ready hergestellt."
   ],
   [
    "akzeptanzkriterien",
    "ergaenzt",
    "Erfüllte Kriterien sind Teil von Done."
   ],
   [
    "review",
    "danach",
    "Prüfung im Sprint Review."
   ]
  ],
  "tools": [
   "Teamboard",
   "Jira-Workflow",
   "Wiki"
  ],
  "s": "entwurf",
  "sb": [
   "Zwei Listen am Teamboard.",
   "t",
   [
    [
     "Bereit, wenn",
     "Fertig, wenn"
    ],
    [
     "Nutzen in einem Satz",
     "Kriterien geprüft"
    ],
    [
     "Beispiel vom Schalter liegt vor",
     "Beni hat es ausprobiert"
    ],
    [
     "Grösse höchstens 8",
     "Läuft auf Ritas altem Handy"
    ],
    [
     "Offene Fragen haben einen Namen",
     "Hilfetext geschrieben"
    ]
   ],
   "«Beni hat es ausprobiert» ist konkreter als jedes «getestet»."
  ]
 },
 {
  "id": "nfr",
  "n": "Qualitätsanforderungen (NFR)",
  "c": "dok",
  "f": "artefakt",
  "m": "beide",
  "ph": "spezifizieren",
  "t": "Anforderungsart",
  "kz": "Qualität (NFR)",
  "k": "Nichtfunktionale Anforderungen wie Performance, Sicherheit, Bedienbarkeit oder Verfügbarkeit, messbar formuliert.",
  "aufwand": "1 bis 3 Stunden je Themenfeld",
  "ab": [
   "Qualitätsmerkmale sammeln (z. B. ISO 25010)",
   "Relevante auswählen und priorisieren",
   "Mit konkreten Messwerten formulieren",
   "Mit Architektur und Test abstimmen",
   "Als Kriterien in Stories oder Spezifikation übernehmen"
  ],
  "re": [
   "Jede Anforderung ist messbar (Wert, Einheit, Bedingung)",
   "Keine Adjektive wie «schnell» oder «sicher» ohne Zahl",
   "Kritische NFR früh klären, da sie Architektur prägen"
  ],
  "bsp": {
   "t": "Performance und Verfügbarkeit",
   "x": "Die Tourenliste lädt bei 5000 Einträgen in unter 2 Sekunden (95. Perzentil). Verfügbarkeit werktags 06 bis 20 Uhr mindestens 99.5 %."
  },
  "zw": "Qualitätsanforderungen (nichtfunktionale Anforderungen) beschreiben, wie gut ein System etwas tun muss: schnell, sicher, bedienbar, zuverlässig, wartbar. Sie werden oft vergessen und sind später teuer. Messbar formuliert werden sie testbar und entscheidungsfähig.",
  "wa": [
   "Bei jedem Vorhaben, früh genug für die Architektur",
   "Wenn Lastspitzen, Sicherheit oder Regulierung eine Rolle spielen",
   "Wenn Anforderungen wie «schnell» im Raum stehen"
  ],
  "wn": [
   "Wenn Zahlen nur geraten sind: dann messen oder Ziele zunächst als Hypothese kennzeichnen",
   "Bei Wegwerf-Prototypen"
  ],
  "vb": [
   "Qualitätsmodell wie ISO 25010 als Checkliste bereitlegen",
   "Stakeholder mit Betriebs-, Sicherheits- und Nutzersicht einladen",
   "Vorhandene Messwerte des Altsystems sammeln",
   "Vorlage mit Messgrösse, Zielwert und Messmethode"
  ],
  "nr": "S-05",
  "kt": "Wie gut muss das System sein? Schnell, sicher, bedienbar: messbar formuliert.",
  "ks": [
   "Qualitätsmerkmale durchgehen",
   "Je Merkmal Zielwert festlegen",
   "Messmethode festhalten",
   "Konflikte gewichten",
   "Annahmen notieren"
  ],
  "gw": [
   "Früh, bevor die Architektur steht",
   "«Schnell» und «sicher» bleiben vage",
   "Bei Lastspitzen, Sicherheit oder Regulierung"
  ],
  "rg": [
   "Jede Anforderung ist messbar (Wert, Einheit, Bedingung)",
   "Keine Adjektive wie «schnell» oder «sicher» ohne Zahl",
   "Kritische NFR früh klären, da sie Architektur prägen"
  ],
  "vk": [
   "ISO 25010 als Checkliste",
   "Betrieb, Sicherheit, Nutzer einladen"
  ],
  "bn": "Zahlen sind nur geraten: erst messen",
  "pr": "Gehen Sie die Qualitätsmerkmale durch und fragen Sie je Merkmal: Wie viel genügt, woran messen wir es? «Antwortzeit unter zwei Sekunden bei 200 gleichzeitigen Nutzern» ist prüfbar, «schnell» nicht. Priorisieren Sie, denn Qualitäten stehen im Konflikt (Sicherheit gegen Bedienbarkeit). Halten Sie Annahmen fest.",
  "em": "Vorher sind die wichtigsten Stories und Nutzer bekannt. Danach nehmen Sie die Kriterien in die Definition of Done auf und ins Pflichtenheft. Kano hilft, Qualitätsmerkmale nach Wirkung auf die Zufriedenheit zu sortieren.",
  "qu": [
   "ISO/IEC 25010:2011, System and software quality models",
   "Gilb, T.: Competitive Engineering (Elsevier, 2005), Technik «Planguage»",
   "Chung, L. u.a.: Non-Functional Requirements in Software Engineering (Springer, 2000)"
  ],
  "io": {
   "lf": [
    "Betrieb und Sicherheit",
    "Fachbereich",
    "Architektur"
   ],
   "in": [
    {
     "t": "Nutzungskontext",
     "to": "user-stories",
     "v": "geliefert von"
    },
    {
     "t": "Betriebs- und Sicherheitsvorgaben"
    },
    {
     "t": "Wirkung auf Zufriedenheit",
     "to": "kano",
     "v": "ergänzt durch"
    }
   ],
   "out": [
    {
     "t": "Messbare Qualitätsanforderungen"
    },
    {
     "t": "Aufnahme in den Fertigstellungsmassstab",
     "to": "dor-dod",
     "v": "genutzt in"
    },
    {
     "t": "Anforderungskatalog",
     "to": "pflichtenheft",
     "v": "übernommen in"
    }
   ],
   "ko": [
    "Architektur",
    "Test",
    "Betrieb"
   ]
  },
  "li": [
   [
    "user-stories",
    "ergaenzt",
    "NFR als Akzeptanzkriterien oder Randbedingung an Stories."
   ],
   [
    "dor-dod",
    "ergaenzt",
    "Wichtige NFR in der Definition of Done verankern."
   ],
   [
    "pflichtenheft",
    "danach",
    "NFR haben ein eigenes Kapitel im Pflichtenheft."
   ],
   [
    "kano",
    "ergaenzt",
    "Basisfaktoren im Kano-Modell sind oft NFR."
   ],
   [
    "anforderungsschablonen",
    "ergaenzt",
    "«Anforderungsschablonen (EARS)» ergänzt diese Methode."
   ]
  ],
  "tools": [
   "ISO 25010",
   "Planguage",
   "Quality Attribute Workshop"
  ],
  "s": "entwurf",
  "sb": [
   "«Es muss halt schnell sein.» Daraus wird eine Zahl.",
   "t",
   [
    [
     "Merkmal",
     "Anforderung",
     "Messen"
    ],
    [
     "Leistung",
     "Reservation laden in 1 Sekunde, 95 % der Fälle",
     "Samstag 08:30"
    ],
    [
     "Verfügbarkeit",
     "!Rüstliste auch ohne Internet",
     "Stecker ziehen"
    ],
    [
     "Bedienung",
     "Reservieren mit Handschuhen möglich",
     "Test an der Talstation"
    ],
    [
     "Datenschutz",
     "Gewicht nach der Saison löschen",
     "Stichprobe im Mai"
    ]
   ],
   "Die Rüstliste ohne Internet rettet den Betrieb, nicht die Ladezeit."
  ]
 },
 {
  "id": "pflichtenheft",
  "n": "Lastenheft / Pflichtenheft",
  "c": "dok",
  "f": "artefakt",
  "m": "klassisch",
  "ph": "spezifizieren",
  "t": "Spezifikationsdokument",
  "kz": "Pflichtenheft",
  "k": "Klassische Dokumentation: Das Lastenheft beschreibt, was der Auftraggeber will, das Pflichtenheft, wie der Auftragnehmer es umsetzt.",
  "aufwand": "Tage bis Wochen",
  "ab": [
   "Lastenheft mit Zielen, Umfang und Anforderungen erstellen",
   "Anbieter prüft und erarbeitet das Pflichtenheft",
   "Lösungskonzept, Schnittstellen und NFR ergänzen",
   "Review mit Auftraggeber",
   "Freigabe als Vertragsgrundlage"
  ],
  "re": [
   "Jede Anforderung hat eine eindeutige ID",
   "Verbindliche Sprache (muss, soll, kann)",
   "Änderungen nur über Change Management"
  ],
  "bsp": {
   "t": "Gliederung (Auszug)",
   "x": "1 Ziele und Umfang · 2 Stakeholder · 3 Systemkontext · 4 Funktionale Anforderungen (Use Cases) · 5 Qualitätsanforderungen · 6 Randbedingungen · 7 Abnahme"
  },
  "zw": "Das Lastenheft beschreibt, was der Auftraggeber braucht, das Pflichtenheft, wie der Auftragnehmer es umsetzen wird. Zusammen sind sie die vertragliche Grundlage in klassischen Projekten und machen Umfang, Leistung und Abnahme nachvollziehbar.",
  "wa": [
   "Bei Festpreis- oder Ausschreibungsprojekten",
   "Bei hohen regulatorischen Anforderungen",
   "Wenn Auftraggeber und Auftragnehmer verschiedenen Organisationen angehören"
  ],
  "wn": [
   "Bei unklaren Zielen und schnellem Lernen: dann agil mit Backlog",
   "Wenn niemand das Dokument pflegt: es veraltet schnell"
  ],
  "vb": [
   "Struktur festlegen, etwa nach ISO 29148 oder Rupp",
   "Anforderungen aus Use Cases und Qualitätsvorgaben zusammenstellen",
   "Glossar und Kontextdiagramm bereitlegen",
   "Prüf- und Freigabeprozess mit den Beteiligten vereinbaren"
  ],
  "nr": "S-06",
  "kt": "Vertragliche Beschreibung, wie die Anforderungen umgesetzt werden. Klassisch.",
  "ks": [
   "Struktur festlegen",
   "Anforderungen nummerieren",
   "Muss und Kann trennen",
   "Im Review prüfen",
   "Änderungen geregelt führen"
  ],
  "gw": [
   "Festpreis oder Ausschreibung",
   "Hohe regulatorische Anforderungen",
   "Auftraggeber und Auftragnehmer sind getrennt"
  ],
  "rg": [
   "Jede Anforderung hat eine eindeutige ID",
   "Verbindliche Sprache (muss, soll, kann)",
   "Änderungen nur über Change Management"
  ],
  "vk": [
   "Struktur festlegen (ISO 29148)",
   "Glossar und Kontextdiagramm bereit"
  ],
  "bn": "Ziele unklar, schnelles Lernen: agil",
  "pr": "Jede Anforderung sollte eindeutig nummeriert, einzeln prüfbar und widerspruchsfrei sein. Trennen Sie Muss- und Kann-Anforderungen. Halten Sie den Umfang schlank: Was nicht gelesen wird, wird nicht geprüft. Pflegen Sie Änderungen über ein geregeltes Verfahren, sonst weichen Dokument und Realität auseinander.",
  "em": "Vorher müssen Use Cases, Qualitätsanforderungen und Kontext vorliegen. Danach prüfen Sie das Dokument im Review, halten Rückverfolgbarkeit zu Tests fest und steuern Änderungen im Änderungsmanagement.",
  "qu": [
   "ISO/IEC/IEEE 29148:2018, Requirements engineering",
   "Rupp, C.: Requirements-Engineering und -Management (Hanser, 6. Auflage 2014)",
   "DIN 69901-5:2009-01, Projektmanagement (Begriffe Lastenheft und Pflichtenheft)"
  ],
  "io": {
   "lf": [
    "Auftraggeber",
    "Fachbereiche",
    "Architektur"
   ],
   "in": [
    {
     "t": "Use Cases",
     "to": "use-cases",
     "v": "geliefert von"
    },
    {
     "t": "Qualitätsanforderungen",
     "to": "nfr",
     "v": "geliefert von"
    },
    {
     "t": "Systemgrenze",
     "to": "kontextdiagramm",
     "v": "geliefert von"
    }
   ],
   "out": [
    {
     "t": "Freigegebenes Dokument"
    },
    {
     "t": "Prüfgrundlage",
     "to": "review",
     "v": "geprüft in"
    },
    {
     "t": "Verfolgbare Anforderungen",
     "to": "traceability",
     "v": "verknüpft in"
    },
    {
     "t": "Änderungsbasis",
     "to": "change-management",
     "v": "gesteuert durch"
    }
   ],
   "ko": [
    "Entwicklung",
    "Test",
    "Auftraggeber und Einkauf"
   ]
  },
  "li": [
   [
    "use-cases",
    "vorher",
    "Funktionale Anforderungen als Use Cases."
   ],
   [
    "nfr",
    "vorher",
    "Qualitätsanforderungen als eigenes Kapitel."
   ],
   [
    "kontextdiagramm",
    "vorher",
    "Systemkontext als Diagramm einbinden."
   ],
   [
    "traceability",
    "ergaenzt",
    "Rückverfolgbarkeit der IDs sicherstellen."
   ],
   [
    "change-management",
    "danach",
    "Änderungen kontrolliert abwickeln."
   ],
   [
    "product-backlog",
    "alternative",
    "Agile Teams ersetzen das Dokument durch ein lebendes Backlog."
   ],
   [
    "anforderungsschablonen",
    "vorher",
    "Die Schablone macht jede Anforderung eindeutig."
   ]
  ],
  "tools": [
   "Word",
   "Confluence",
   "Doors",
   "Polarion"
  ],
  "s": "entwurf",
  "sb": [
   "Rita beauftragt eine Firma. Was liefert sie genau?",
   "t",
   [
    [
     "Lastenheft: was",
     "Pflichtenheft: wie"
    ],
    [
     "Gäste reservieren am Vorabend",
     "Webformular, Frist 20 Uhr, Bestätigung per Mail"
    ],
    [
     "Werkstatt weiss, was zu rüsten ist",
     "Liste nach Zeitfenster, druckbar um 17 Uhr"
    ],
    [
     "Skischule meldet Gruppen",
     "Import einer Tabelle, höchstens 40 Personen"
    ]
   ],
   "Links spricht Rita, rechts die Firma. Jede Zeile hat beide Seiten."
  ]
 },
 {
  "id": "produktvision",
  "n": "Produktvision",
  "c": "dok",
  "f": "artefakt",
  "m": "agil",
  "ph": "verstehen",
  "t": "Artefakt",
  "kz": "Vision",
  "k": "Kurze, überprüfbare Beschreibung, für wen das Produkt welchen Nutzen schafft und was es von Alternativen abhebt. Gibt dem Team Richtung.",
  "aufwand": "1 bis 2 Stunden",
  "ab": [
   "Zielgruppe und ihr Problem benennen",
   "Kernnutzen und Alleinstellung formulieren",
   "Erfolgsmasse festlegen",
   "Vision in ein bis zwei Sätzen aufschreiben (z. B. mit dem Product Vision Board)",
   "Im Team teilen und bei neuen Erkenntnissen schärfen"
  ],
  "re": [
   "Höchstens zwei Sätze",
   "Sie nennt eine Zielgruppe und einen Nutzen",
   "Sie ist so konkret, dass man Ideen dagegen prüfen kann"
  ],
  "bsp": {
   "t": "Vision Tourenplanung",
   "x": "Für Disponentinnen kleiner Transportfirmen, die täglich mehr als 20 Touren planen, ist die Tourenplanung ein Werkzeug, das Konflikte vor dem Versand findet. Anders als Excel prüft es Fahrzeuge und Fahrer automatisch."
  },
  "zw": "Die Produktvision beschreibt in wenigen Sätzen, für wen das Produkt welches Problem löst und warum es sich lohnt. Sie ist der gemeinsame Zielpunkt, an dem das Team Entscheidungen misst, und ein Filter für Anforderungen.",
  "wa": [
   "Zu Beginn eines Produkts oder grösseren Vorhabens",
   "Wenn das Team unterschiedliche Ziele verfolgt",
   "Als Leitplanke bei Streit über Prioritäten"
  ],
  "wn": [
   "Wenn die Vision nur ein Slogan ohne Zielgruppe und Nutzen ist",
   "Wenn Zielgruppe und Problem noch ganz unbekannt sind: zuerst Verstehen"
  ],
  "vb": [
   "Zielgruppe und Problem aus Analysen und Gesprächen bereitlegen",
   "Vorlage wählen, zum Beispiel die Vorlage von Geoffrey Moore oder das Produkt-Vision-Board",
   "Entscheidende Personen im Raum haben",
   "60 bis 120 Minuten einplanen"
  ],
  "nr": "V-05",
  "kt": "In wenigen Sätzen: für wen, welches Problem, welcher Nutzen. Zielpunkt des Teams.",
  "ks": [
   "Zielgruppe und Problem klären",
   "Vorlage ausfüllen",
   "Auf eine Karte kürzen",
   "Sichtbar aufhängen",
   "Grosse Wünsche daran messen"
  ],
  "gw": [
   "Zu Beginn eines Produkts",
   "Streit über Ziele oder Prioritäten",
   "Als Leitplanke im Priorisierungsstreit"
  ],
  "rg": [
   "Höchstens zwei Sätze",
   "Sie nennt eine Zielgruppe und einen Nutzen",
   "Sie ist so konkret, dass man Ideen dagegen prüfen kann"
  ],
  "vk": [
   "Zielgruppe und Problem klären",
   "Entscheider im Raum haben"
  ],
  "bn": "Nur ein Slogan ohne Zielgruppe",
  "pr": "Eine gute Vision passt auf eine Karteikarte und ist so konkret, dass sie auch Nein sagen lässt. Vorlage nach Moore: Für [Zielgruppe], die [Bedürfnis] hat, ist [Produkt] ein [Kategorie], das [Nutzen]. Anders als [Alternative] bietet es [Unterscheidung]. Hängen Sie die Vision sichtbar auf und prüfen Sie jede grosse Anforderung daran.",
  "em": "Vorher helfen SWOT oder Business Model Canvas für die Ausgangslage. Danach brechen Sie die Vision im Impact Mapping auf Ziele und Wirkungen herunter und planen Etappen in der Roadmap.",
  "qu": [
   "Moore, G.: Crossing the Chasm (HarperBusiness, 1991)",
   "Pichler, R.: Agile Product Management with Scrum (Addison-Wesley, 2010)",
   "Cagan, M.: Inspired (Wiley, 2. Auflage 2018)"
  ],
  "io": {
   "lf": [
    "Auftraggeber und Management",
    "Nutzer und Kunden",
    "Strategie"
   ],
   "in": [
    {
     "t": "Lagebild",
     "to": "swot",
     "v": "geliefert von"
    },
    {
     "t": "Geschäftsmodell",
     "to": "business-model-canvas",
     "v": "geliefert von"
    },
    {
     "t": "Stakeholdererwartungen",
     "to": "stakeholder",
     "v": "geliefert von"
    }
   ],
   "out": [
    {
     "t": "Visionssatz und Vision-Board"
    },
    {
     "t": "Wirkungsziele",
     "to": "impact-mapping",
     "v": "aufgeschlüsselt in"
    },
    {
     "t": "Zielbild für Etappen",
     "to": "roadmap",
     "v": "genutzt in"
    },
    {
     "t": "Wertmassstab für Einträge",
     "to": "product-backlog",
     "v": "genutzt in"
    }
   ],
   "ko": [
    "Das gesamte Team",
    "Management",
    "Product Owner"
   ]
  },
  "li": [
   [
    "swot",
    "vorher",
    "Die Lage liefert die Grundlage."
   ],
   [
    "business-model-canvas",
    "vorher",
    "Das Geschäftsmodell definiert Zielgruppe und Nutzen."
   ],
   [
    "impact-mapping",
    "danach",
    "Die Vision wird zu einem messbaren Ziel."
   ],
   [
    "roadmap",
    "danach",
    "Die Roadmap setzt die Vision in Etappen um."
   ],
   [
    "product-backlog",
    "danach",
    "Backlog-Einträge dienen der Vision."
   ],
   [
    "stakeholder",
    "ergaenzt",
    "Stakeholder prüfen die Vision."
   ],
   [
    "gap-analyse",
    "danach",
    "Die Vision beschreibt den Sollzustand."
   ]
  ],
  "tools": [
   "Miro",
   "Confluence"
  ],
  "s": "entwurf",
  "sb": [
   "Ein Satz, an dem das Team Ideen messen kann.",
   "f",
   [
    [
     "Für",
     "Familien mit Kursbeginn um neun"
    ],
    [
     "die",
     "samstags in der Schlange stehen"
    ],
    [
     "ist",
     "die Reservation Arvenboden"
    ],
    [
     "ein",
     "Abholen ohne Anprobe-Chaos"
    ],
    [
     "anders als",
     "ein Kontaktformular"
    ],
    [
     "weiss sie",
     "die Grössen vom letzten Jahr."
    ]
   ],
   "Eine Idee lässt sich damit ablehnen: Ein Wetterbericht verkürzt keine Schlange."
  ]
 },
 {
  "id": "glossar",
  "n": "Glossar",
  "c": "dok",
  "f": "artefakt",
  "m": "beide",
  "ph": "spezifizieren",
  "t": "Artefakt",
  "kz": "Glossar",
  "k": "Sammlung der Fachbegriffe des Vorhabens mit einheitlicher Definition. Verhindert Missverständnisse zwischen Fachbereich und Entwicklung.",
  "aufwand": "Laufend",
  "ab": [
   "Begriffe aus Interviews, Dokumenten und Workshops sammeln",
   "Je Begriff eine kurze Definition schreiben",
   "Synonyme und verbotene Wörter vermerken",
   "Mit dem Fachbereich abstimmen",
   "Laufend ergänzen und verlinken"
  ],
  "re": [
   "Ein Begriff hat genau eine Bedeutung",
   "Definitionen sind kurz und verständlich",
   "Das Glossar liegt dort, wo alle es sehen"
  ],
  "bsp": {
   "t": "Glossareintrag",
   "x": "Tour: Fahrt eines Fahrzeugs mit einem Fahrer an einem Tag, bestehend aus mehreren Stopps. Nicht: Auftrag."
  },
  "zw": "Das Glossar sammelt Fachbegriffe mit klaren, abgestimmten Definitionen. Es schafft eine gemeinsame Sprache zwischen Fachbereich, Analyse und Entwicklung und verhindert, dass dasselbe Wort Verschiedenes bedeutet.",
  "wa": [
   "Ab dem Projektstart, laufend",
   "Wenn Missverständnisse über Begriffe auftreten",
   "Wenn neue Teammitglieder schnell einsteigen sollen"
  ],
  "wn": [
   "Wenn Begriffe nur geschrieben und nie verwendet werden",
   "Wenn niemand für Pflege zuständig ist"
  ],
  "vb": [
   "Verantwortliche Person bestimmen",
   "Ablageort wählen, der für alle erreichbar ist",
   "Vorlage festlegen: Begriff, Definition, Synonyme, Abgrenzung, Quelle",
   "Erste Begriffe aus Dokumenten und Workshops übernehmen"
  ],
  "nr": "S-07",
  "kt": "Fachbegriffe mit abgestimmten Definitionen: eine gemeinsame Sprache.",
  "ks": [
   "Verantwortliche bestimmen",
   "Begriffe sammeln",
   "Definition, Synonym, Quelle",
   "Streit bis zur Einigung",
   "Aus Stories darauf verweisen"
  ],
  "gw": [
   "Ab Projektstart, laufend",
   "Begriffe führen zu Missverständnissen",
   "Neue Teammitglieder sollen schnell einsteigen"
  ],
  "rg": [
   "Ein Begriff hat genau eine Bedeutung",
   "Definitionen sind kurz und verständlich",
   "Das Glossar liegt dort, wo alle es sehen"
  ],
  "vk": [
   "Verantwortliche Person bestimmen",
   "Ablageort für alle wählen"
  ],
  "bn": "Begriffe werden nie benutzt",
  "pr": "Fachbegriffe in der Sprache des Fachbereichs definieren, nicht der IT. Ein Begriff, eine Bedeutung: Streiten Sie bei Mehrdeutigkeit, bis eine Definition gilt. Verlinken Sie das Glossar aus Stories und Spezifikationen. Ein kurzes Glossar, das gelesen wird, ist besser als ein vollständiges, das niemand kennt.",
  "em": "Vorher liefern Dokumentenanalyse und Event Storming die Begriffe. Danach hilft es dem Domänenmodell und den Geschäftsregeln, und es gehört ins Pflichtenheft.",
  "qu": [
   "IIBA: BABOK Guide, Version 3 (2015), Technik «Glossary»",
   "Evans, E.: Domain-Driven Design (Addison-Wesley, 2003), Kapitel «Ubiquitous Language»",
   "Pohl, K., Rupp, C.: Basiswissen Requirements Engineering (dpunkt.verlag, 5. Auflage 2021)"
  ],
  "io": {
   "lf": [
    "Fachbereich",
    "Recht und Compliance"
   ],
   "in": [
    {
     "t": "Begriffe aus Unterlagen",
     "to": "dokumentenanalyse",
     "v": "geliefert von"
    },
    {
     "t": "Begriffe aus Workshops",
     "to": "event-storming",
     "v": "geliefert von"
    },
    {
     "t": "Bestehende Definitionen"
    }
   ],
   "out": [
    {
     "t": "Abgestimmte Begriffsliste"
    },
    {
     "t": "Fachliche Begriffe",
     "to": "domaenenmodell",
     "v": "genutzt in"
    },
    {
     "t": "Einheitliche Sprache",
     "to": "user-stories",
     "v": "verwendet in"
    },
    {
     "t": "Anhang",
     "to": "pflichtenheft",
     "v": "übernommen in"
    }
   ],
   "ko": [
    "Das ganze Team",
    "Neue Mitarbeitende",
    "Test"
   ]
  },
  "li": [
   [
    "dokumentenanalyse",
    "vorher",
    "Begriffe stammen aus Dokumenten."
   ],
   [
    "event-storming",
    "vorher",
    "Begriffe entstehen im Workshop."
   ],
   [
    "domaenenmodell",
    "ergaenzt",
    "Modell und Glossar nutzen dieselben Begriffe."
   ],
   [
    "user-stories",
    "ergaenzt",
    "Stories verwenden die Begriffe."
   ],
   [
    "pflichtenheft",
    "danach",
    "Als Anhang im Pflichtenheft."
   ],
   [
    "geschaeftsregeln",
    "ergaenzt",
    "Regeln stützen sich auf Begriffe."
   ],
   [
    "klassendiagramm",
    "danach",
    "Geklärte Begriffe werden zu Klassen."
   ]
  ],
  "tools": [
   "Confluence",
   "Wiki"
  ],
  "s": "entwurf",
  "sb": [
   "Drei Leute, drei Bedeutungen.",
   "t",
   [
    [
     "Begriff",
     "Bedeutung hier",
     "Nicht gemeint"
    ],
    [
     "Reservation",
     "Material ist für ein Zeitfenster zugesagt",
     "Anfrage ohne Zusage"
    ],
    [
     "Satz",
     "Ski, Schuhe und Stöcke für eine Person",
     "ein Paar Ski"
    ],
    [
     "Grösse",
     "Schuhlänge in Zentimetern",
     "Strassenschuhgrösse"
    ],
    [
     "Rückgabe",
     "Material geprüft im Regal",
     "auf den Tresen gelegt"
    ]
   ],
   "Die dritte Spalte verhindert die Missverständnisse."
  ]
 },
 {
  "id": "geschaeftsregeln",
  "n": "Geschäftsregeln",
  "c": "dok",
  "f": "artefakt",
  "m": "klassisch",
  "ph": "spezifizieren",
  "t": "Artefakt",
  "kz": "Regeln",
  "k": "Verbindliche Regeln der Fachseite, etwa Berechnungen, Fristen und Bedingungen. Werden getrennt von Funktionen beschrieben und eindeutig nummeriert.",
  "aufwand": "Stunden bis Tage",
  "ab": [
   "Regeln aus Dokumenten, Gesprächen und Altsystemen sammeln",
   "Je Regel eine Zeile mit eindeutiger Nummer anlegen",
   "Als «Wenn ... dann ...» formulieren",
   "Mit dem Fachbereich bestätigen lassen",
   "Regeln mit Anforderungen und Tests verknüpfen"
  ],
  "re": [
   "Eine Regel pro Zeile",
   "Jede Regel hat eine verantwortliche Stelle",
   "Regeln sind prüfbar, mit konkreten Werten"
  ],
  "bsp": {
   "t": "Regel BR-07",
   "x": "Wenn eine Tour länger als 10 Stunden dauert, dann muss ein zweiter Fahrer eingeplant werden."
  },
  "zw": "Geschäftsregeln halten fest, was in der Organisation gilt: Vorgaben, Bedingungen und Berechnungen wie «Rabatt ab 10 Stück». Sie werden getrennt von Prozessen und Funktionen gepflegt, damit sie sich ändern lassen, ohne das System neu zu entwerfen.",
  "wa": [
   "Bei regelreichen Bereichen wie Versicherung, Bank oder Verwaltung",
   "Wenn dieselbe Regel an mehreren Stellen gilt",
   "Wenn Regeln sich häufig ändern"
  ],
  "wn": [
   "Bei wenigen, stabilen Regeln genügen Akzeptanzkriterien",
   "Wenn Regeln nur als Gewohnheit existieren und niemand sie begründen kann"
  ],
  "vb": [
   "Regelquellen identifizieren: Gesetz, Verträge, Fachbereich",
   "Verantwortliche je Regel klären",
   "Vorlage: Nummer, Regeltext, Quelle, Gültigkeit, Verantwortliche",
   "Glossar bereitlegen"
  ],
  "nr": "S-08",
  "kt": "Was in der Organisation gilt, getrennt von Prozess und Funktion gepflegt.",
  "ks": [
   "Regelquellen finden",
   "Regeln atomar formulieren",
   "Eigner und Quelle nennen",
   "Auf Widersprüche prüfen",
   "In Tests übernehmen"
  ],
  "gw": [
   "Regelreiche Bereiche wie Bank, Versicherung",
   "Eine Regel gilt an mehreren Stellen",
   "Regeln ändern sich häufig"
  ],
  "rg": [
   "Eine Regel pro Zeile",
   "Jede Regel hat eine verantwortliche Stelle",
   "Regeln sind prüfbar, mit konkreten Werten"
  ],
  "vk": [
   "Regelquellen und Verantwortliche klären",
   "Vorlage: Nummer, Text, Quelle, Gültigkeit"
  ],
  "bn": "Wenige stabile Regeln: Kriterien genügen",
  "pr": "Formulieren Sie Regeln atomar und im Aktiv («Eine Bestellung über 500 Franken braucht eine Freigabe»). Unterscheiden Sie Bedingungen, Berechnungen und Ableitungen. Nennen Sie je Regel die Quelle und den Eigner. Entscheidungstabellen helfen bei Kombinationen. Prüfen Sie Regeln auf Widersprüche.",
  "em": "Vorher liefern Dokumentenanalyse und Glossar die Grundlage. Danach werden Regeln in Akzeptanzkriterien umgesetzt und ins Pflichtenheft übernommen. Das Domänenmodell und BPMN zeigen, wo Regeln im Ablauf greifen.",
  "qu": [
   "Ross, R.: Business Rule Concepts (Business Rule Solutions, 4. Auflage 2013)",
   "Business Rules Group: The Business Rules Manifesto (2003)",
   "IIBA: BABOK Guide, Version 3 (2015), Technik «Business Rules Analysis»"
  ],
  "io": {
   "lf": [
    "Fachbereich und Regeleigner",
    "Recht und Compliance"
   ],
   "in": [
    {
     "t": "Gesetze und Vorgaben",
     "to": "dokumentenanalyse",
     "v": "geliefert von"
    },
    {
     "t": "Fachbegriffe",
     "to": "glossar",
     "v": "geliefert von"
    },
    {
     "t": "Begriffsmodell",
     "to": "domaenenmodell",
     "v": "ergänzt durch"
    }
   ],
   "out": [
    {
     "t": "Regelkatalog mit Quelle und Eigner"
    },
    {
     "t": "Testbare Beispiele",
     "to": "akzeptanzkriterien",
     "v": "abgeleitet in"
    },
    {
     "t": "Verbindliche Vorgaben",
     "to": "pflichtenheft",
     "v": "übernommen in"
    }
   ],
   "ko": [
    "Entwicklung",
    "Test",
    "Fachbereich"
   ]
  },
  "li": [
   [
    "dokumentenanalyse",
    "vorher",
    "Regeln stehen oft in Dokumenten."
   ],
   [
    "domaenenmodell",
    "ergaenzt",
    "Regeln verbinden die Begriffe des Modells."
   ],
   [
    "glossar",
    "ergaenzt",
    "Regeln stützen sich auf Begriffe."
   ],
   [
    "akzeptanzkriterien",
    "danach",
    "Regeln werden zu testbaren Kriterien."
   ],
   [
    "pflichtenheft",
    "danach",
    "Regeln stehen im Pflichtenheft."
   ],
   [
    "bpmn",
    "ergaenzt",
    "Gateways im Prozess folgen den Regeln."
   ],
   [
    "gherkin-bdd",
    "ergaenzt",
    "«Gherkin und BDD» ergänzt diese Methode."
   ]
  ],
  "tools": [
   "Confluence",
   "Excel"
  ],
  "s": "entwurf",
  "sb": [
   "Regeln, die gelten, auch wenn es kein System gäbe.",
   "l",
   [
    "R1 Kinder unter 12 erhalten einen Helm ohne Aufpreis.",
    "R2 Wer bis 18 Uhr am Vortag absagt, zahlt nichts.",
    "R3 Ohne geprüfte Bindung verlässt kein Ski das Haus.",
    "!R4 Stammgäste zahlen 10 % weniger. Stammgast ist, wer drei Saisons gemietet hat."
   ],
   "R4 stand nur auf Zettelrückseiten. Jetzt ist definiert, wer Stammgast ist."
  ]
 },
 {
  "id": "story-splitting",
  "n": "Story Splitting",
  "c": "dok",
  "f": "methode",
  "m": "agil",
  "ph": "spezifizieren",
  "t": "Technik",
  "kz": "Story Splitting",
  "k": "Teilt zu grosse User Stories in kleinere auf, die jeweils für sich Nutzen bringen und in einen Sprint passen.",
  "aufwand": "10 bis 20 Min. pro Story",
  "ab": [
   "Zu grosse Story erkennen (z. B. mehr als die Hälfte eines Sprints)",
   "Möglichen Schnitt wählen (Ablauf, Regel, Daten, Rolle)",
   "Jede Teilstory so formulieren, dass sie einzeln Nutzen bringt",
   "Teilstories prüfen (unabhängig, testbar, schätzbar)",
   "Neu schätzen und priorisieren"
  ],
  "re": [
   "Vertikal schneiden (durch alle Schichten), nicht nach Technik",
   "Jede Teilstory ist für sich nutzbar",
   "Den einfachsten durchgängigen Weg zuerst"
  ],
  "bsp": {
   "t": "Tour verwalten (21 Punkte)",
   "x": "Geteilt in: Tour anlegen, Tour ändern, Tour freigeben, Tour stornieren. Jede Teilstory ist einzeln ausführbar."
  },
  "zw": "Story Splitting teilt eine zu grosse Story in kleinere, die je für sich Nutzen liefern. Kleine Stories lassen sich besser schätzen, in einem Sprint abschliessen und früher testen. Entscheidend ist, vertikal zu schneiden, nicht nach technischen Schichten.",
  "wa": [
   "Wenn eine Story nicht in einen Sprint passt",
   "Wenn das Team sie nicht schätzen kann",
   "Wenn Schätzungen weit auseinanderliegen"
  ],
  "wn": [
   "Wenn die Story schon klein und klar ist",
   "Wenn die Teile ohne die anderen keinen Nutzen hätten (dann ist der Schnitt falsch)"
  ],
  "vb": [
   "Story und ihre Akzeptanzkriterien im Blick haben",
   "Muster zum Teilen bereithalten (Workflow-Schritte, Regeln, Daten, Varianten)",
   "Team mit Entwicklung und Test beteiligen",
   "Platz im Refinement einplanen"
  ],
  "nr": "S-09",
  "kt": "Eine grosse Story so teilen, dass jeder Teil Nutzen liefert. Senkrecht schneiden.",
  "ks": [
   "Kleinsten nützlichen Teil suchen",
   "Nach Ablauf, Regel, Daten teilen",
   "Nie nach Technikschichten",
   "Teile gegen INVEST prüfen",
   "Neu schätzen"
  ],
  "gw": [
   "Die Story passt nicht in einen Sprint",
   "Das Team kann sie nicht schätzen",
   "Schätzungen liegen weit auseinander"
  ],
  "rg": [
   "Vertikal schneiden (durch alle Schichten), nicht nach Technik",
   "Jede Teilstory ist für sich nutzbar",
   "Den einfachsten durchgängigen Weg zuerst"
  ],
  "vk": [
   "Story und Kriterien im Blick",
   "Teilungsmuster bereithalten"
  ],
  "bn": "Die Story ist schon klein und klar",
  "pr": "Fragen Sie: Welcher kleinste Teil bringt schon Nutzen? Bewährte Schnitte: nach Workflow-Schritten, nach Geschäftsregeln, nach Datenvarianten, nach einfachem und kompliziertem Fall, nach Nutzerrolle. Schneiden Sie nie nach Schichten («Datenbank», «Oberfläche»). Neue Teile prüfen Sie wieder gegen INVEST.",
  "em": "Vorher steht die grosse Story im Backlog. Danach schätzen Sie die Teile mit Planning Poker. Die Story Map zeigt die Reihenfolge der Teile, und die Definition of Ready prüft, ob sie bereit sind.",
  "qu": [
   "Lawrence, R., Green, P.: The Humanizing Work Guide to Splitting User Stories (humanizingwork.com)",
   "Cohn, M.: User Stories Applied (Addison-Wesley, 2004)",
   "Wake, B.: Twenty Ways to Split Stories (2005), xp123.com"
  ],
  "io": {
   "lf": [
    "Product Owner",
    "Entwicklungsteam"
   ],
   "in": [
    {
     "t": "Zu grosse Story",
     "to": "user-stories",
     "v": "geliefert von"
    },
    {
     "t": "Akzeptanzkriterien",
     "to": "akzeptanzkriterien",
     "v": "ergänzt durch"
    },
    {
     "t": "Rückfragen aus dem Refinement",
     "to": "refinement",
     "v": "angestossen in"
    }
   ],
   "out": [
    {
     "t": "Mehrere kleine Stories"
    },
    {
     "t": "Schätzbare Teile",
     "to": "planning-poker",
     "v": "bewertet in"
    },
    {
     "t": "Reihenfolge der Teile",
     "to": "story-mapping",
     "v": "angeordnet in"
    }
   ],
   "ko": [
    "Entwicklungsteam",
    "Product Owner"
   ]
  },
  "li": [
   [
    "user-stories",
    "vorher",
    "Zu grosse Stories werden geteilt."
   ],
   [
    "refinement",
    "ergaenzt",
    "Das Teilen geschieht im Refinement."
   ],
   [
    "story-mapping",
    "ergaenzt",
    "Schnitte entlang der Nutzerreise."
   ],
   [
    "dor-dod",
    "ergaenzt",
    "Ready verlangt kleine Stories."
   ],
   [
    "planning-poker",
    "danach",
    "Danach neu schätzen."
   ]
  ],
  "tools": [
   "Jira",
   "Miro"
  ],
  "s": "entwurf",
  "sb": [
   "«Online reservieren» ist zu gross für einen Sprint.",
   "b",
   [
    "Online reservieren",
    [
     [
      "Zuerst",
      [
       "Eine Person, ein Tag, ohne Zahlung"
      ]
     ],
     [
      "Dann",
      [
       "Mehrere Personen"
      ]
     ],
     [
      "Dann",
      [
       "Zeitfenster wählen"
      ]
     ],
     [
      "Später",
      [
       "Online bezahlen",
       "Gruppen der Skischule"
      ]
     ]
    ]
   ],
   "Schon das erste Stück hilft jemandem: Einzelgäste können reservieren."
  ]
 },
 {
  "id": "example-mapping",
  "n": "Example Mapping",
  "c": "dok",
  "f": "meeting",
  "m": "agil",
  "ph": "spezifizieren",
  "t": "Workshop-Technik",
  "kz": "Example Mapping",
  "k": "Kurzes Gespräch zu einer Story mit Karten für Story, Regeln, Beispiele und offene Fragen.",
  "aufwand": "25 bis 30 Min. je Story",
  "ab": [
   "Story auf eine gelbe Karte schreiben",
   "Regeln auf blaue Karten sammeln",
   "Je Regel Beispiele auf grüne Karten schreiben",
   "Offene Fragen auf rote Karten festhalten",
   "Entscheiden: bereit, mehr Klärung oder teilen"
  ],
  "re": [
   "Höchstens 25 Minuten je Story",
   "Beispiele sind konkret, mit Namen und Werten",
   "Viele rote Karten heissen: Story ist nicht bereit",
   "Zu viele Regeln heissen: Story teilen"
  ],
  "bsp": {
   "t": "Konfliktwarnung",
   "x": "Story: Warnung bei doppelter Belegung. Regel 1: gleiches Fahrzeug, überlappende Zeit. Beispiel: Fahrzeug A, Tour 1 8 bis 12 Uhr, Tour 2 11 bis 15 Uhr → Warnung. Gegenbeispiel: 8 bis 12 und 12 bis 15 Uhr → keine Warnung. Frage (rot): Gilt das auch für Anhänger?"
  },
  "zw": "Beim Example Mapping besprechen Product Owner, Entwicklung und Test eine Story in 25 Minuten anhand von vier Kartenfarben: Story, Regeln, Beispiele und Fragen. Konkrete Beispiele machen Regeln prüfbar und decken Lücken auf. Das Ergebnis sind klare Akzeptanzkriterien, oder die Erkenntnis, dass die Story noch nicht bereit ist.",
  "wa": [
   "Im Refinement, bevor eine Story in den Sprint kommt",
   "Wenn Regeln einer Story unklar oder widersprüchlich wirken",
   "Wenn Akzeptanzkriterien als Beispiele formuliert werden sollen"
  ],
  "wn": [
   "Bei rein technischen Aufgaben ohne fachliche Regeln",
   "Wenn die Fachperson für Rückfragen fehlt",
   "Wenn die Story zu gross ist: dann zuerst Story Splitting"
  ],
  "vb": [
   "Story mit Nutzen und Rolle bereithalten",
   "Product Owner, Entwicklung und Test einladen",
   "Karten in vier Farben bereitlegen: Story, Regeln, Beispiele, Fragen",
   "Zeitbox von 25 Minuten festlegen",
   "Moderation bestimmen"
  ],
  "nr": "S-15",
  "kt": "25 Minuten, vier Kartenfarben: Story, Regeln, Beispiele, Fragen. Zeigt, ob eine Story bereit ist.",
  "ks": [
   "Story auf Karte schreiben",
   "Regeln sammeln",
   "Beispiele je Regel notieren",
   "Offene Fragen festhalten",
   "Bereit, klären oder teilen"
  ],
  "gw": [
   "Im Refinement vor dem Sprint",
   "Regeln einer Story sind unklar",
   "Beispiele statt Prosa-Kriterien"
  ],
  "rg": [
   "Höchstens 25 Minuten je Story",
   "Beispiele sind konkret",
   "Viele Fragen: Story nicht bereit"
  ],
  "vk": [
   "Story mit Nutzen bereithalten",
   "Drei Rollen einladen"
  ],
  "bn": "Rein technische Aufgabe ohne Regeln",
  "pr": "Die Farben sind das Steuerungsinstrument: Viele rote Karten zeigen fehlendes Wissen, viele blaue eine zu grosse Story. Fordern Sie für jede Regel mindestens ein konkretes Beispiel und, wenn möglich, ein Gegenbeispiel. Halten Sie sich an die Zeitbox, sonst wird aus dem Mapping ein langes Meeting. Aus den Beispielen lassen sich Akzeptanzkriterien oder automatisierte Tests schreiben.",
  "em": "Vorher sammelt das Refinement die Stories. Danach schreiben Sie die Beispiele als Akzeptanzkriterien auf. Bei grossen Stories zuerst teilen.",
  "qu": [
   "Wynne, M.: Introducing Example Mapping (Cucumber Blog, 2015)",
   "Smart, J. F., Molak, J.: BDD in Action (Manning, 2. Auflage 2023)",
   "Adzic, G.: Specification by Example (Manning, 2011)"
  ],
  "io": {
   "lf": [
    "Product Owner",
    "Entwicklung und Test"
   ],
   "in": [
    {
     "t": "Story",
     "to": "user-stories",
     "v": "geliefert von"
    },
    {
     "t": "Backlog-Reihenfolge",
     "to": "refinement",
     "v": "geliefert von"
    },
    {
     "t": "Regeln aus dem Fachbereich",
     "to": "geschaeftsregeln",
     "v": "ergänzt durch"
    }
   ],
   "out": [
    {
     "t": "Regeln und konkrete Beispiele"
    },
    {
     "t": "Akzeptanzkriterien",
     "to": "akzeptanzkriterien",
     "v": "ausformuliert in"
    },
    {
     "t": "Offene Fragen und Entscheid zur Bereitschaft"
    }
   ],
   "ko": [
    "Entwicklungsteam",
    "Product Owner",
    "Test"
   ]
  },
  "li": [
   [
    "user-stories",
    "vorher",
    "Die Story ist der Ausgangspunkt."
   ],
   [
    "refinement",
    "vorher",
    "Im Refinement wird Example Mapping eingesetzt."
   ],
   [
    "akzeptanzkriterien",
    "danach",
    "Die Beispiele werden zu Akzeptanzkriterien."
   ],
   [
    "story-splitting",
    "alternative",
    "Zu grosse Stories werden zuerst geteilt."
   ],
   [
    "geschaeftsregeln",
    "ergaenzt",
    "Die Regeln lassen sich in einem Regelkatalog sammeln."
   ],
   [
    "gherkin-bdd",
    "danach",
    "Die Beispiele werden zu ausführbaren Szenarien."
   ]
  ],
  "tools": [
   "Miro",
   "Cucumber"
  ],
  "s": "entwurf",
  "sb": [
   "25 Minuten zur Absage-Regel.",
   "f",
   [
    [
     "Story",
     "Reservation absagen"
    ],
    [
     "Regel",
     "Bis 18 Uhr am Vortag kostenlos"
    ],
    [
     "Beispiel",
     "Absage Freitag 17:55: kostenlos"
    ],
    [
     "Beispiel",
     "Absage Freitag 18:05: halber Preis"
    ],
    [
     "!Frage",
     "Was gilt, wenn die Bahn wegen Sturm schliesst?"
    ]
   ],
   "Die Sturmfrage fällt vor dem Programmieren und nicht am ersten Sturmtag."
  ]
 },
 {
  "id": "gherkin-bdd",
  "n": "Gherkin und BDD",
  "c": "dok",
  "f": "artefakt",
  "m": "agil",
  "ph": "spezifizieren",
  "t": "Beispielspezifikation",
  "kz": "Gherkin / BDD",
  "k": "Anforderungen als ausführbare Beispiele in «Gegeben, Wenn, Dann», die Fachbereich, Test und Entwicklung gemeinsam lesen.",
  "aufwand": "15 bis 45 Min. pro Szenario",
  "ab": [
   "Beispiele und Regeln mit dem Fachbereich besprechen",
   "Feature mit Nutzen kurz beschreiben",
   "Szenarien in Gegeben, Wenn, Dann formulieren",
   "Szenarien mit Fachbereich und Test prüfen",
   "Szenarien ablegen und, wenn gewünscht, automatisieren"
  ],
  "re": [
   "Ein Szenario beschreibt genau ein Verhalten",
   "Fachsprache statt Bedienschritte",
   "Konkrete Werte statt allgemeine Aussagen",
   "Kurz: höchstens fünf bis acht Schritte"
  ],
  "bsp": {
   "t": "Konflikt erkennen",
   "x": "Feature: Doppelbelegung erkennen. Szenario: Gegeben Fahrzeug 12 hat am Montag von 8 bis 12 Uhr eine Tour. Wenn die Disponentin eine zweite Tour von 10 bis 14 Uhr anlegt, dann zeigt das System eine Warnung «Fahrzeug belegt»."
  },
  "zw": "Behavior-Driven Development (BDD) beschreibt Verhalten in konkreten Szenarien. Die Sprache Gherkin gibt ihnen eine feste Form: Feature, Szenario, Gegeben, Wenn, Dann. Die Szenarien dienen als gemeinsames Verständnis, als Akzeptanzkriterien und, mit Werkzeugen wie Cucumber, als automatisierter Test.",
  "wa": [
   "Wenn Fachbereich, Test und Entwicklung dasselbe Beispiel brauchen",
   "Wenn Regeln über konkrete Fälle geklärt werden sollen",
   "Wenn Akzeptanztests automatisiert werden sollen"
  ],
  "wn": [
   "Für reine Oberflächengestaltung oder Layout",
   "Wenn niemand Szenarien pflegt: sie veralten schnell",
   "Für ausschliesslich technische Anforderungen ohne Fachbezug"
  ],
  "vb": [
   "Story oder Anforderung mit klarem Ziel",
   "Beispiele aus dem Fachbereich sammeln (zum Beispiel im Example Mapping)",
   "Glossar der Fachbegriffe bereithalten",
   "Format und Werkzeug klären"
  ],
  "nr": "S-22",
  "kt": "Anforderungen als konkrete Beispiele in «Gegeben, Wenn, Dann»: gemeinsames Verständnis und Test in einem.",
  "ks": [
   "Beispiele besprechen",
   "Feature beschreiben",
   "Szenarien formulieren",
   "Mit Fachbereich prüfen",
   "Ablegen oder automatisieren"
  ],
  "gw": [
   "Fachbereich, Test und Entwicklung eng arbeiten",
   "Regeln über Beispiele klären",
   "Tests automatisiert laufen sollen"
  ],
  "rg": [
   "Ein Szenario, ein Verhalten",
   "Fachsprache statt Klickschritte",
   "Konkrete Werte nennen"
  ],
  "vk": [
   "Beispiele sammeln",
   "Ziel der Story klären"
  ],
  "bn": "Es geht um Layout oder reine Technik",
  "pr": "Die Kraft liegt im Gespräch, nicht im Werkzeug. Schreiben Sie Szenarien zusammen mit dem Fachbereich, nicht allein im Büro. Vermeiden Sie «Klicke auf den Knopf»: Beschreiben Sie, was fachlich passiert. Sonst brechen die Szenarien bei jeder Oberflächenänderung.",
  "em": "Vorher sammelt Example Mapping die Beispiele, die User Story liefert das Ziel. Danach laufen die Szenarien als Abnahmetest. Für kurze Kriterien reichen Akzeptanzkriterien in Listenform.",
  "qu": [
   "North, D.: Introducing BDD (dannorth.net, 2006)",
   "Wynne, M., Hellesøy, A., Tooke, S.: The Cucumber Book (Pragmatic Bookshelf, 2. Auflage 2017)",
   "Adzic, G.: Specification by Example (Manning, 2011)"
  ],
  "io": {
   "lf": [
    "Fachbereich",
    "Product Owner",
    "Testerinnen und Tester"
   ],
   "in": [
    {
     "t": "Beispiele und Regeln",
     "to": "example-mapping",
     "v": "geliefert von"
    },
    {
     "t": "Anforderung",
     "to": "user-stories",
     "v": "geliefert von"
    }
   ],
   "out": [
    {
     "t": "Feature-Dateien mit Szenarien"
    },
    {
     "t": "Abnahmekriterien",
     "to": "akzeptanzkriterien",
     "v": "ergänzt durch"
    },
    {
     "t": "Automatisierte Tests",
     "to": "abnahmetest",
     "v": "genutzt in"
    }
   ],
   "ko": [
    "Entwicklungsteam",
    "Test",
    "Product Owner"
   ]
  },
  "li": [
   [
    "example-mapping",
    "vorher",
    "Beispiele sind gesammelt."
   ],
   [
    "user-stories",
    "vorher",
    "Das Ziel ist beschrieben."
   ],
   [
    "abnahmetest",
    "danach",
    "Die Szenarien laufen als Test."
   ],
   [
    "akzeptanzkriterien",
    "ergaenzt",
    "Sie machen Kriterien ausführbar."
   ],
   [
    "geschaeftsregeln",
    "ergaenzt",
    "Regeln werden durch Beispiele geprüft."
   ]
  ],
  "tools": [
   "Cucumber",
   "Azure DevOps",
   "Jira"
  ],
  "s": "entwurf",
  "sb": [
   "Die Absage-Regel als ausführbares Beispiel.",
   "c",
   "Szenario: Absage kurz nach der Frist\n  Angenommen Sandra hat für Samstag reserviert\n  Und es ist Freitag, 18:05 Uhr\n  Wenn sie die Reservation absagt\n  Dann zahlt sie 50 % der Miete\n  Und die Ski sind wieder frei",
   "Rita versteht jede Zeile, und der Computer prüft sie jede Nacht."
  ]
 },
 {
  "id": "anforderungsschablonen",
  "n": "Anforderungsschablonen (EARS)",
  "c": "dok",
  "f": "artefakt",
  "m": "klassisch",
  "ph": "spezifizieren",
  "t": "Formulierungshilfe",
  "kz": "Schablonen",
  "k": "Feste Satzmuster, die Anforderungen eindeutig, prüfbar und vergleichbar formulieren.",
  "aufwand": "10 bis 20 Min. pro Anforderung",
  "ab": [
   "Anforderung in einem Satz beschreiben",
   "Bedingung, Subjekt, Verbindlichkeit und Wirkung zuordnen",
   "Passendes Satzmuster auswählen",
   "Mehrdeutige Wörter durch Zahlen und Begriffe ersetzen",
   "Satz mit Fachbereich und Test prüfen"
  ],
  "re": [
   "Ein Satz, eine Anforderung",
   "Aktiv und mit klarem Subjekt",
   "Verbindlichkeit nur mit muss, sollte, kann",
   "Messbare Werte statt Eigenschaftswörter"
  ],
  "bsp": {
   "t": "Konfliktwarnung",
   "x": "Ohne Schablone: «Das System soll Konflikte erkennen.» Mit Schablone: «Wenn eine Tour ein Fahrzeug im gleichen Zeitraum belegt, muss das System der Disponentin innerhalb von 2 Sekunden die Warnung «Fahrzeug belegt» anzeigen.»"
  },
  "zw": "Schablonen geben Anforderungssätzen eine Form, zum Beispiel «Wenn Bedingung, dann muss das System Wirkung». Bekannt sind die Satzschablone nach Rupp und EARS (Easy Approach to Requirements Syntax). Sie vermeiden typische Mängel wie unklare Subjekte, versteckte Bedingungen oder Wörter wie «schnell».",
  "wa": [
   "Wenn Anforderungen verbindlich und prüfbar sein müssen",
   "Wenn viele Autorinnen und Autoren einheitlich schreiben sollen",
   "Wenn Verträge oder Normen genaue Formulierungen verlangen"
  ],
  "wn": [
   "Wenn ein Team mit Stories und Gesprächen gut arbeitet",
   "Wenn die Schablone wichtiger wird als der Inhalt",
   "Für erste, grobe Ideen"
  ],
  "vb": [
   "Schablone wählen und im Team einführen",
   "Verbindlichkeit festlegen (muss, sollte, kann)",
   "Glossar für die Begriffe bereithalten",
   "Beispiele für gute und schlechte Sätze sammeln"
  ],
  "nr": "S-23",
  "kt": "Feste Satzmuster machen Anforderungen eindeutig und prüfbar, zum Beispiel «Wenn …, muss das System …».",
  "ks": [
   "Satz in einer Zeile",
   "Bausteine zuordnen",
   "Muster wählen",
   "Mehrdeutiges ersetzen",
   "Mit Test prüfen"
  ],
  "gw": [
   "Anforderungen verbindlich sein müssen",
   "Viele Autoren einheitlich schreiben",
   "Normen genaue Sätze verlangen"
  ],
  "rg": [
   "Ein Satz, eine Anforderung",
   "Muss, sollte, kann klar nutzen",
   "Zahlen statt Eigenschaftswörter"
  ],
  "vk": [
   "Schablone im Team einführen",
   "Glossar bereithalten"
  ],
  "bn": "Ein Team arbeitet gut mit Stories",
  "pr": "Das Muster hilft beim Denken: Wer den Satz nicht füllen kann, kennt die Anforderung noch nicht. Verwenden Sie die Schablone gezielt für kritische Anforderungen, nicht für jede Zeile. Prüfen Sie Sätze gemeinsam mit jemandem, der sie testen muss.",
  "em": "Vorher klären Glossar und Geschäftsregeln die Begriffe. Danach bilden die Sätze das Pflichtenheft oder die SRS. Für agile Teams sind User Stories und Gherkin meist die bessere Form.",
  "qu": [
   "Mavin, A. u. a.: Easy Approach to Requirements Syntax (EARS), RE'09 (IEEE, 2009)",
   "Rupp, C.: Requirements-Engineering und -Management (Hanser, 6. Auflage 2014)",
   "ISO/IEC/IEEE 29148:2018, Requirements engineering"
  ],
  "io": {
   "lf": [
    "Business Analysten",
    "Fachbereich",
    "Test"
   ],
   "in": [
    {
     "t": "Begriffe",
     "to": "glossar",
     "v": "geliefert von"
    },
    {
     "t": "Regeln",
     "to": "geschaeftsregeln",
     "v": "geliefert von"
    }
   ],
   "out": [
    {
     "t": "Anforderungssätze in einheitlicher Form",
     "to": "pflichtenheft",
     "v": "übernommen in"
    },
    {
     "t": "Prüfbare Aussagen",
     "to": "abnahmetest",
     "v": "genutzt in"
    }
   ],
   "ko": [
    "Autorinnen und Autoren",
    "Test",
    "Auftraggeber"
   ]
  },
  "li": [
   [
    "glossar",
    "vorher",
    "Begriffe sind geklärt."
   ],
   [
    "geschaeftsregeln",
    "vorher",
    "Regeln liegen vor."
   ],
   [
    "pflichtenheft",
    "danach",
    "Sätze bilden den Hauptteil."
   ],
   [
    "srs",
    "danach",
    "Sie füllen die Spezifikation."
   ],
   [
    "user-stories",
    "alternative",
    "Agile Form ohne feste Satzmuster."
   ],
   [
    "nfr",
    "ergaenzt",
    "Qualitätsanforderungen messbar formulieren."
   ]
  ],
  "tools": [
   "Word",
   "Excel"
  ],
  "s": "entwurf",
  "sb": [
   "Aus «Das System sollte Ski sperren» wird ein eindeutiger Satz.",
   "f",
   [
    [
     "Wann",
     "Sobald ein Ski als defekt gemeldet ist,"
    ],
    [
     "muss",
     "muss"
    ],
    [
     "wer",
     "das System"
    ],
    [
     "was",
     "den Ski für neue Reservationen sperren"
    ],
    [
     "Grenze",
     "innerhalb von 10 Sekunden."
    ]
   ],
   "Aus «sollte» wurde «muss», und die Bedingung steht am Anfang."
  ]
 },
 {
  "id": "srs",
  "n": "Anforderungsspezifikation (SRS)",
  "c": "dok",
  "f": "artefakt",
  "m": "klassisch",
  "ph": "spezifizieren",
  "t": "Dokumentstruktur",
  "kz": "SRS",
  "k": "Strukturiertes Dokument, das alle Anforderungen an ein System vollständig und prüfbar festhält, nach ISO 29148.",
  "aufwand": "1 bis 4 Wochen",
  "ab": [
   "Zweck, Umfang und Begriffe beschreiben",
   "Systemkontext und Schnittstellen darstellen",
   "Funktionale Anforderungen gruppiert beschreiben",
   "Nichtfunktionale Anforderungen und Randbedingungen ergänzen",
   "Prüfen, freigeben und Änderungen steuern"
  ],
  "re": [
   "Jede Anforderung hat eine eindeutige Nummer",
   "Jede Anforderung ist prüfbar",
   "Funktionales und Qualitäts-Anforderungen getrennt",
   "Änderungen nur über einen Änderungsprozess"
  ],
  "bsp": {
   "t": "Gliederung",
   "x": "1 Einleitung (Zweck, Umfang, Begriffe). 2 Gesamtbeschreibung (Kontext, Rollen). 3 Funktionale Anforderungen (3.1 Planen, 3.2 Freigeben). 4 Qualitätsanforderungen. 5 Schnittstellen. 6 Randbedingungen. Anhang: Modelle, Rückverfolgung."
  },
  "zw": "Die Software Requirements Specification (SRS) beschreibt, was ein System leisten muss: Zweck, Umfang, Rollen, funktionale und nichtfunktionale Anforderungen, Schnittstellen und Randbedingungen. Sie ist die verbindliche Grundlage für Entwicklung, Test und Abnahme, vor allem bei klassischen Vorhaben und Verträgen.",
  "wa": [
   "Wenn viele Parteien dasselbe verbindliche Dokument brauchen",
   "Bei Ausschreibungen, Verträgen oder regulierten Vorhaben",
   "Wenn Anforderungen langfristig nachvollziehbar sein müssen"
  ],
  "wn": [
   "Wenn ein Team mit Backlog und Gesprächen arbeitet",
   "Wenn sich die Anforderungen schnell ändern",
   "Wenn niemand das Dokument pflegt"
  ],
  "vb": [
   "Gliederung nach ISO 29148 oder Firmenvorlage wählen",
   "Anforderungen sammeln und ordnen",
   "Rollen für Autor, Prüfer und Freigabe benennen",
   "Versionierung und Änderungsablauf klären"
  ],
  "nr": "S-24",
  "kt": "Verbindliches Dokument aller Anforderungen: Zweck, Umfang, Funktionen, Qualität und Schnittstellen.",
  "ks": [
   "Zweck und Umfang",
   "Kontext und Schnittstellen",
   "Funktionen beschreiben",
   "Qualität und Grenzen",
   "Prüfen und freigeben"
  ],
  "gw": [
   "Viele Parteien ein Dokument brauchen",
   "Verträge oder Regulierung gelten",
   "Langfristig nachvollziehbar"
  ],
  "rg": [
   "Jede Anforderung nummeriert",
   "Jede Anforderung prüfbar",
   "Änderungen nur geregelt"
  ],
  "vk": [
   "Gliederung wählen",
   "Rollen für Prüfung klären"
  ],
  "bn": "Ein Team arbeitet mit Backlog und Gesprächen",
  "pr": "Die SRS lebt von Struktur und Pflege. Gliedern Sie nach Themen, halten Sie die Länge im Griff und verweisen Sie auf Modelle, statt alles zu wiederholen. Ein Änderungsverzeichnis und klare Versionen verhindern, dass verschiedene Parteien mit verschiedenen Ständen arbeiten.",
  "em": "Vorher liefern Schablonen, Use Cases und Modelle den Inhalt. Danach folgen Review und Abnahme. Für kleinere Vorhaben genügt ein Pflichtenheft, für agile Teams ein Backlog.",
  "qu": [
   "ISO/IEC/IEEE 29148:2018, Requirements engineering",
   "IEEE 830-1998, Recommended Practice for Software Requirements Specifications",
   "Pohl, K., Rupp, C.: Basiswissen Requirements Engineering (dpunkt.verlag, 5. Auflage 2021)"
  ],
  "io": {
   "lf": [
    "Business Analysten",
    "Fachbereich",
    "Architektur"
   ],
   "in": [
    {
     "t": "Anforderungssätze",
     "to": "anforderungsschablonen",
     "v": "geliefert von"
    },
    {
     "t": "Systemkontext",
     "to": "kontextdiagramm",
     "v": "geliefert von"
    },
    {
     "t": "Qualitätsanforderungen",
     "to": "nfr",
     "v": "geliefert von"
    }
   ],
   "out": [
    {
     "t": "Freigegebene Spezifikation"
    },
    {
     "t": "Prüfung durch Fachleute",
     "to": "anforderungsreview",
     "v": "geprüft in"
    },
    {
     "t": "Rückverfolgung",
     "to": "traceability",
     "v": "genutzt in"
    }
   ],
   "ko": [
    "Entwicklungsteam",
    "Test",
    "Auftraggeber",
    "Betrieb"
   ]
  },
  "li": [
   [
    "anforderungsschablonen",
    "vorher",
    "Sätze füllen das Dokument."
   ],
   [
    "kontextdiagramm",
    "vorher",
    "Die Systemgrenze steht fest."
   ],
   [
    "anforderungsreview",
    "danach",
    "Das Dokument wird geprüft."
   ],
   [
    "abnahmetest",
    "danach",
    "Abnahme gegen die Spezifikation."
   ],
   [
    "pflichtenheft",
    "alternative",
    "Schlanker, oft vertraglich."
   ],
   [
    "traceability",
    "ergaenzt",
    "Verweise auf Quellen und Tests."
   ]
  ],
  "tools": [
   "Word",
   "Confluence"
  ],
  "s": "entwurf",
  "sb": [
   "Das Dokument, auf das sich alle beziehen.",
   "l",
   [
    "1 Zweck: Wartezeit am Samstag unter 15 Minuten",
    "2 Umfang: Reservation und Rüstliste, ohne Kasse",
    "3 Begriffe: siehe Glossar",
    "4 Funktionen: F-01 bis F-23",
    "5 Qualität: Q-01 bis Q-08",
    "!6 Ausdrücklich nicht enthalten: Verkauf, Hotel-Lieferung"
   ],
   "Kapitel 6 erspart die Diskussion im November."
  ]
 },
 {
  "id": "aktivitaetsdiagramm",
  "n": "Aktivitätsdiagramm (UML)",
  "c": "mod",
  "f": "modell",
  "m": "beide",
  "ph": "spezifizieren",
  "t": "Modell",
  "kz": "Aktivitätsdiagramm",
  "k": "Zeigt einen Ablauf als Folge von Aktionen mit Entscheidungen, Verzweigungen und parallelen Strängen. Ideal für Prozesse und Use-Case-Abläufe.",
  "aufwand": "30 bis 60 Min.",
  "ab": [
   "Ablauf und Start/Ende festlegen",
   "Aktionen in Reihenfolge zeichnen",
   "Entscheidungen als Raute mit Bedingungen einfügen",
   "Parallele Abläufe mit Balken (Fork/Join) darstellen",
   "Optional: Swimlanes für Verantwortliche ergänzen"
  ],
  "re": [
   "Ein Startknoten, mindestens ein Endknoten",
   "Jede Raute hat Bedingungen an den ausgehenden Kanten",
   "Aktionen mit Verb benennen",
   "Pro Diagramm ein Ziel"
  ],
  "bsp": {
   "t": "Tour freigeben",
   "x": "Start → Tour prüfen → [Konflikt?] ja: Warnung anzeigen und zurück · nein: Tour sperren → Fahrer benachrichtigen → Ende."
  },
  "zw": "Das Aktivitätsdiagramm der UML zeigt einen Ablauf als Folge von Aktionen mit Verzweigungen, Parallelität und Zuständigkeiten. Es macht Prozesse und Logik sichtbar und deckt Lücken wie fehlende Alternativen und tote Enden auf.",
  "wa": [
   "Zum Verstehen und Klären eines Ablaufs",
   "Um Use Cases oder Stories mit Logik zu veranschaulichen",
   "Bei Entscheidungen und parallelen Schritten"
  ],
  "wn": [
   "Wenn der Prozess über Organisationen reicht und Zuständigkeiten im Vordergrund stehen: dann BPMN",
   "Wenn niemand das Diagramm lesen kann, hilft eine Liste besser"
  ],
  "vb": [
   "Ablauf und Ziel abgrenzen",
   "Beobachtungsnotizen oder Interviewergebnisse bereitlegen",
   "Notation klären, die alle verstehen",
   "Werkzeug wählen: Whiteboard, draw.io oder PlantUML"
  ],
  "nr": "S-10",
  "kt": "Ein Ablauf mit Aktionen, Verzweigungen und Zuständigkeiten (UML).",
  "ks": [
   "Start und Ende festlegen",
   "Aktionen mit Verb und Objekt",
   "Verzweigungen mit Bedingung",
   "Schwimmbahnen für Rollen",
   "Mit Beteiligten prüfen"
  ],
  "gw": [
   "Ablauf verstehen und klären",
   "Entscheidungen und parallele Schritte",
   "Um Use Cases mit Logik zu zeigen"
  ],
  "rg": [
   "Ein Startknoten, mindestens ein Endknoten",
   "Jede Raute hat Bedingungen an den ausgehenden Kanten",
   "Aktionen mit Verb benennen"
  ],
  "vk": [
   "Ablauf und Ziel abgrenzen",
   "Notation klären, die alle kennen"
  ],
  "bn": "Zuständigkeiten im Vordergrund: BPMN",
  "pr": "Ein Start, mindestens ein Ende. Jede Verzweigung hat Bedingungen an allen ausgehenden Pfeilen. Benennen Sie Aktionen mit Verb und Objekt («Antrag prüfen»). Halten Sie eine Seite lesbar, grössere Abläufe zerlegen Sie. Mit Schwimmbahnen zeigen Sie, wer was tut.",
  "em": "Vorher liefern Beobachtung oder Interviews den Ablauf. Danach beschreiben Use Cases Details, und das Zustandsdiagramm hilft, wenn Objekte ihren Zustand wechseln. Bei organisationsübergreifenden Prozessen wechseln Sie zu BPMN.",
  "qu": [
   "OMG: Unified Modeling Language (UML), Version 2.5.1 (2017)",
   "Fowler, M.: UML Distilled (Addison-Wesley, 3. Auflage 2003)",
   "Rupp, C.: Requirements-Engineering und -Management (Hanser, 6. Auflage 2014)"
  ],
  "io": {
   "lf": [
    "Fachanwender",
    "Business Analyst"
   ],
   "in": [
    {
     "t": "Ist-Ablauf",
     "to": "beobachtung",
     "v": "geliefert von"
    },
    {
     "t": "Ereignisse",
     "to": "event-storming",
     "v": "geliefert von"
    },
    {
     "t": "Szenarien",
     "to": "use-cases",
     "v": "ergänzt durch"
    }
   ],
   "out": [
    {
     "t": "Diagramm des Ablaufs"
    },
    {
     "t": "Details zum Szenario",
     "to": "use-cases",
     "v": "verfeinert in"
    },
    {
     "t": "Prozesssicht",
     "to": "bpmn",
     "v": "überführt in"
    }
   ],
   "ko": [
    "Entwicklung",
    "Test",
    "Fachbereich"
   ]
  },
  "li": [
   [
    "use-cases",
    "ergaenzt",
    "Visualisiert den Ablauf eines Use Cases."
   ],
   [
    "bpmn",
    "alternative",
    "BPMN eignet sich besser für Geschäftsprozesse mit mehreren Beteiligten."
   ],
   [
    "zustandsdiagramm",
    "ergaenzt",
    "Zustandsdiagramm zeigt den Lebenszyklus eines Objekts."
   ],
   [
    "beobachtung",
    "vorher",
    "Beobachtete Abläufe modellieren."
   ],
   [
    "prozessanalyse",
    "alternative",
    "Die Prozessanalyse misst zusätzlich Zeiten und Wartezeiten."
   ]
  ],
  "tools": [
   "draw.io",
   "PlantUML",
   "Enterprise Architect",
   "Miro"
  ],
  "s": "entwurf",
  "vis": "activity",
  "sb": [
   "Der Weg einer Reservation mit Verzweigung.",
   "w",
   [
    "Grössen eingeben",
    "Zeitfenster wählen",
    "?Genug Material frei?",
    "Ja: Reservation bestätigen",
    "!Nein: anderes Zeitfenster vorschlagen",
    "Werkstatt informieren"
   ],
   "Der Nein-Zweig endet mit einem Angebot und nicht in einer Sackgasse."
  ]
 },
 {
  "id": "use-case-diagramm",
  "n": "Use-Case-Diagramm",
  "c": "mod",
  "f": "modell",
  "m": "klassisch",
  "ph": "spezifizieren",
  "t": "Modell",
  "kz": "Use-Case-Diagr.",
  "k": "Übersicht über Akteure und die Funktionen (Use Cases), die das System für sie bereitstellt. Zeigt den Umfang auf einer Seite.",
  "aufwand": "30 Min.",
  "ab": [
   "Systemgrenze festlegen",
   "Akteure ausserhalb des Systems zeichnen",
   "Use Cases als Ovale innerhalb der Grenze",
   "Akteure mit ihren Use Cases verbinden",
   "Include/Extend nur bei Bedarf einsetzen"
  ],
  "re": [
   "Akteure stehen ausserhalb der Systemgrenze",
   "Use Cases benennen mit Verb + Objekt",
   "Auf einer Seite lesbar bleiben"
  ],
  "bsp": {
   "t": "Tourenplanung",
   "x": "Akteure: Disponentin, Fahrer. Use Cases: Tour planen, Tour freigeben (Disponentin), Tour einsehen (Fahrer)."
  },
  "zw": "Das Use-Case-Diagramm zeigt auf einer Seite, welche Akteure welche Funktionen eines Systems nutzen. Es gibt einen schnellen Überblick über den Funktionsumfang und dient als Inhaltsverzeichnis für die Use-Case-Beschreibungen.",
  "wa": [
   "Zur Klärung des Funktionsumfangs",
   "Als Einstieg in die Use-Case-Beschreibung",
   "In Gesprächen mit Fachleuten, die einen Überblick brauchen"
  ],
  "wn": [
   "Wenn Details gefragt sind: dort sind Beschreibungen besser",
   "Bei sehr grossen Systemen ohne Gruppierung wird es unlesbar"
  ],
  "vb": [
   "Akteure aus der Stakeholder-Analyse und dem Kontext sammeln",
   "Funktionen als Ziele der Akteure formulieren",
   "Systemgrenze festlegen",
   "Zeichenwerkzeug bereitstellen"
  ],
  "nr": "S-11",
  "kt": "Welche Akteure nutzen welche Funktionen? Überblick auf einer Seite.",
  "ks": [
   "Systemgrenze zeichnen",
   "Akteure ausserhalb ergänzen",
   "Use Cases als Ziele benennen",
   "Verbindungen ziehen",
   "Beschreibungen ankündigen"
  ],
  "gw": [
   "Funktionsumfang klären",
   "Überblick für Fachleute",
   "Als Einstieg in Use-Case-Beschreibungen"
  ],
  "rg": [
   "Akteure stehen ausserhalb der Systemgrenze",
   "Use Cases benennen mit Verb + Objekt",
   "Auf einer Seite lesbar bleiben"
  ],
  "vk": [
   "Akteure und Ziele sammeln",
   "Systemgrenze festlegen"
  ],
  "bn": "Details gefragt: besser Beschreibungen",
  "pr": "Benennen Sie Use Cases mit Verb und Objekt. Zeichnen Sie nur, was Gegenstand des Systems ist, nicht Abläufe. Zu viele «include» und «extend» verwirren, nutzen Sie sie sparsam. Das Diagramm ist ein Überblick, die Substanz liegt in den Beschreibungen.",
  "em": "Vorher helfen Stakeholder-Analyse und Kontextdiagramm. Danach beschreiben Sie jeden Use Case im Detail.",
  "qu": [
   "OMG: Unified Modeling Language (UML), Version 2.5.1 (2017)",
   "Cockburn, A.: Writing Effective Use Cases (Addison-Wesley, 2001)",
   "Fowler, M.: UML Distilled (Addison-Wesley, 3. Auflage 2003)"
  ],
  "io": {
   "lf": [
    "Fachbereich",
    "Business Analyst"
   ],
   "in": [
    {
     "t": "Akteure",
     "to": "stakeholder",
     "v": "geliefert von"
    },
    {
     "t": "Systemgrenze",
     "to": "kontextdiagramm",
     "v": "geliefert von"
    }
   ],
   "out": [
    {
     "t": "Diagramm mit Akteuren und Use Cases"
    },
    {
     "t": "Liste der zu beschreibenden Funktionen",
     "to": "use-cases",
     "v": "ausgearbeitet in"
    }
   ],
   "ko": [
    "Auftraggeber",
    "Entwicklung",
    "Test"
   ]
  },
  "li": [
   [
    "use-cases",
    "danach",
    "Jeder Use Case wird einzeln beschrieben."
   ],
   [
    "kontextdiagramm",
    "vorher",
    "Systemgrenze und Nachbarsysteme stehen fest."
   ],
   [
    "stakeholder",
    "vorher",
    "Akteure aus der Stakeholder-Analyse."
   ],
   [
    "story-mapping",
    "alternative",
    "Agile Teams nutzen oft die Story Map als Überblick."
   ]
  ],
  "tools": [
   "draw.io",
   "PlantUML",
   "Enterprise Architect"
  ],
  "s": "entwurf",
  "vis": "usecase",
  "sb": [
   "Wer macht was mit dem System?",
   "o",
   {
    "c": "Reservation Arvenboden",
    "r": [
     [
      "Gast",
      "Material reservieren"
     ],
     [
      "Gast",
      "Reservation absagen"
     ],
     [
      "Beni",
      "Material ausgeben"
     ],
     [
      "Beni",
      "Rückgabe prüfen"
     ],
     [
      "Nadja",
      "Rüstliste abrufen"
     ],
     [
      "Skischule",
      "Gruppe anmelden"
     ]
    ]
   },
   "Sechs Anwendungsfälle auf einen Blick. Details stehen in den Use Cases."
  ]
 },
 {
  "id": "bpmn",
  "n": "BPMN-Prozessmodell",
  "c": "mod",
  "f": "modell",
  "m": "klassisch",
  "ph": "spezifizieren",
  "t": "Modell",
  "kz": "BPMN",
  "k": "Standardnotation für Geschäftsprozesse mit Pools, Lanes, Ereignissen, Aufgaben und Gateways. Verständlich für Fachbereich und IT.",
  "aufwand": "1 bis 3 Stunden",
  "ab": [
   "Prozessziel und Auslöser bestimmen",
   "Beteiligte als Lanes anlegen",
   "Aufgaben, Gateways und Ereignisse modellieren",
   "Ausnahmen und Fehlerfälle ergänzen",
   "Mit Fachbereich durchsprechen"
  ],
  "re": [
   "Ein Prozess hat ein Start- und mindestens ein Endereignis",
   "Aufgaben mit Verb + Objekt benennen",
   "Gateways immer paarweise schliessen"
  ],
  "bsp": {
   "t": "Bestellung bearbeiten",
   "x": "Start: Bestellung eingegangen → Verfügbarkeit prüfen → [lieferbar?] → Rechnung erstellen → Versand → Ende."
  },
  "zw": "BPMN ist die Standardnotation für Geschäftsprozesse. Sie zeigt Abläufe mit Ereignissen, Aufgaben, Entscheidungen und den beteiligten Rollen oder Organisationen. Sie eignet sich zur Dokumentation und Diskussion, auch zwischen Fachbereich und IT.",
  "wa": [
   "Bei Prozessen über mehrere Rollen oder Bereiche",
   "Bei Prozessverbesserung und Automatisierung",
   "Wenn eine Prozessengine eingesetzt wird"
  ],
  "wn": [
   "Bei kleinen, einfachen Abläufen: eine Liste genügt",
   "Wenn die Beteiligten die Notation nicht kennen und keine Zeit für Einführung ist"
  ],
  "vb": [
   "Prozessgrenzen und Ziel festlegen",
   "Beteiligte Rollen kennen",
   "Notation auf den Kern beschränken",
   "Werkzeug wählen, zum Beispiel Camunda Modeler oder draw.io"
  ],
  "nr": "S-12",
  "kt": "Standardnotation für Geschäftsprozesse mit Ereignissen, Aufgaben und Rollen.",
  "ks": [
   "Prozessgrenzen festlegen",
   "Rollen als Bahnen",
   "Ereignisse und Aufgaben setzen",
   "Entscheidungen ergänzen",
   "Mit Beteiligten prüfen"
  ],
  "gw": [
   "Prozesse über mehrere Rollen",
   "Verbessern oder automatisieren",
   "Wenn eine Prozessengine im Einsatz ist"
  ],
  "rg": [
   "Ein Prozess hat ein Start- und mindestens ein Endereignis",
   "Aufgaben mit Verb + Objekt benennen",
   "Gateways immer paarweise schliessen"
  ],
  "vk": [
   "Prozessgrenzen und Ziel festlegen",
   "Notation auf den Kern beschränken"
  ],
  "bn": "Kleiner Ablauf: eine Liste genügt",
  "pr": "Starten Sie auf hoher Ebene und verfeinern Sie nur das Wichtige. Benennen Sie Aufgaben mit Verb und Objekt und Ereignisse im Partizip («Antrag eingegangen»). Nutzen Sie wenige Symbole, das macht das Modell verständlich. Prüfen Sie jedes Modell im Gespräch mit den Beteiligten, nicht nur am Schreibtisch.",
  "em": "Vorher klären Kontextdiagramm und Workshop den Umfang. Danach leiten Sie aus den Aufgaben User Stories ab und klären Regeln in den Geschäftsregeln. Bei einfacheren Abläufen reicht ein Aktivitätsdiagramm.",
  "qu": [
   "OMG: Business Process Model and Notation (BPMN), Version 2.0 (2011)",
   "Freund, J., Rücker, B.: Praxishandbuch BPMN (Hanser)",
   "Silver, B.: BPMN Method and Style (Cody-Cassidy Press, 2. Auflage 2011)"
  ],
  "io": {
   "lf": [
    "Prozessverantwortliche",
    "Fachbereich"
   ],
   "in": [
    {
     "t": "Systemgrenze",
     "to": "kontextdiagramm",
     "v": "geliefert von"
    },
    {
     "t": "Prozesswissen",
     "to": "workshop",
     "v": "erhoben in"
    },
    {
     "t": "Ablaufskizzen",
     "to": "aktivitaetsdiagramm",
     "v": "ergänzt durch"
    }
   ],
   "out": [
    {
     "t": "Prozessmodell"
    },
    {
     "t": "Aufgaben als Stories",
     "to": "user-stories",
     "v": "formuliert als"
    },
    {
     "t": "Entscheidungspunkte",
     "to": "geschaeftsregeln",
     "v": "geklärt in"
    }
   ],
   "ko": [
    "Prozessverantwortliche",
    "Entwicklung",
    "Fachbereich"
   ]
  },
  "li": [
   [
    "aktivitaetsdiagramm",
    "alternative",
    "UML-Aktivitätsdiagramm ist leichter, wenn nur ein System im Fokus ist."
   ],
   [
    "workshop",
    "vorher",
    "Prozess im Workshop erheben."
   ],
   [
    "kontextdiagramm",
    "vorher",
    "Systemgrenze zuerst klären."
   ],
   [
    "user-stories",
    "danach",
    "Aus Prozessschritten Stories ableiten."
   ],
   [
    "prozessanalyse",
    "vorher",
    "Der erhobene Ablauf wird als Modell gezeichnet."
   ]
  ],
  "tools": [
   "Camunda Modeler",
   "Signavio",
   "draw.io",
   "Bizagi"
  ],
  "s": "entwurf",
  "vis": "bpmn",
  "sb": [
   "Reservation über drei Bahnen.",
   "t",
   [
    [
     "Gast",
     "System",
     "Werkstatt"
    ],
    [
     "reserviert bis 20 Uhr",
     "prüft Bestand",
     ""
    ],
    [
     "",
     "bestätigt",
     ""
    ],
    [
     "",
     "druckt Rüstliste",
     "rüstet und beschriftet"
    ],
    [
     "holt ab",
     "",
     "!prüft die Bindung vor Ort"
    ],
    [
     "gibt zurück",
     "bucht aus",
     "kontrolliert Kanten"
    ]
   ],
   "Man sieht, wo Arbeit die Bahn wechselt. Dort entstehen Wartezeiten."
  ]
 },
 {
  "id": "impact-mapping",
  "n": "Impact Mapping",
  "c": "mod",
  "f": "modell",
  "m": "agil",
  "ph": "verstehen",
  "t": "Modell",
  "kz": "Impact Mapping",
  "k": "Verbindet ein Ziel über Akteure und deren gewünschtes Verhalten mit den Lieferobjekten, die dazu beitragen. Zeigt, warum etwas gebaut wird.",
  "aufwand": "2 bis 3 Stunden",
  "ab": [
   "Ziel messbar formulieren (Warum?)",
   "Akteure sammeln, die das Ziel beeinflussen (Wer?)",
   "Gewünschte Verhaltensänderung je Akteur beschreiben (Wie?)",
   "Mögliche Lieferobjekte sammeln (Was?)",
   "Lieferobjekte nach Wirkung wählen und als Hypothese testen"
  ],
  "re": [
   "Das Ziel steht in der Mitte und ist messbar",
   "Jedes Lieferobjekt führt über einen Akteur zum Ziel",
   "Lieferobjekte ohne Wirkungskette entfallen"
  ],
  "bsp": {
   "t": "Ziel: Leerfahrten halbieren",
   "x": "Akteur Disponentin, Verhalten: plant Touren mit Rückfracht. Lieferobjekt: Vorschlag für Rückfracht."
  },
  "zw": "Impact Mapping ist eine Mind-Map-Technik, die vier Fragen beantwortet: Warum (Ziel), Wer (Akteure), Wie (Wirkung auf das Verhalten) und Was (Lieferungen). Sie verbindet Ziele mit Lieferungen und verhindert, dass Funktionen ohne erkennbaren Nutzen gebaut werden.",
  "wa": [
   "Wenn eine Liste von Wünschen ohne Ziel vorliegt",
   "Zum Start einer agilen Produktentwicklung",
   "Wenn Stakeholder verschiedene Ziele verfolgen"
  ],
  "wn": [
   "Wenn das Ziel nicht messbar sein kann oder gar nicht diskutiert werden darf",
   "Bei kleinen, klar umrissenen Aufträgen"
  ],
  "vb": [
   "Messbares Ziel als Ausgangsfrage vorbereiten",
   "Grosse Wand oder digitales Whiteboard",
   "Haftnotizen in vier Farben: Ziel, Akteure, Wirkungen, Lieferungen",
   "Fachliche Entscheider und das Team einladen",
   "Zwei bis drei Stunden einplanen"
  ],
  "nr": "V-06",
  "kt": "Ziel, Akteure, Wirkungen, Lieferungen: Funktionen mit Nutzen verbinden.",
  "ks": [
   "Messbares Ziel in die Mitte",
   "Wer beeinflusst es?",
   "Wie ändert sich ihr Verhalten?",
   "Was liefern wir dafür?",
   "Wirksamste Pfade wählen"
  ],
  "gw": [
   "Wunschliste ohne erkennbares Ziel",
   "Start einer agilen Entwicklung",
   "Wenn Stakeholder verschiedene Ziele verfolgen"
  ],
  "rg": [
   "Das Ziel steht in der Mitte und ist messbar",
   "Jedes Lieferobjekt führt über einen Akteur zum Ziel",
   "Lieferobjekte ohne Wirkungskette entfallen"
  ],
  "vk": [
   "Messbares Ziel als Startfrage",
   "Wand und Zettel in vier Farben"
  ],
  "bn": "Das Ziel darf nicht diskutiert werden",
  "pr": "Gehen Sie von der Mitte nach aussen: Ziel, dann Akteure, dann Wirkungen auf deren Verhalten, zuletzt Lieferungen. Resultate sollten messbar sein («Anteil Neukunden steigt von 5 auf 8 Prozent»). Prüfen Sie jede Lieferung: Welche Wirkung erzeugt sie? Zweige ohne Antwort streichen Sie. Wählen Sie die erfolgversprechendsten Pfade als nächste Schritte.",
  "em": "Vorher sollten Vision oder Geschäftsmodell vorliegen. Danach entwickeln Sie aus den Lieferungen User Stories oder legen sie auf die Story Map.",
  "qu": [
   "Adzic, G.: Impact Mapping (Provoking Thoughts, 2012)",
   "impactmapping.org: Website zur Methode mit Vorlagen und Beispielen"
  ],
  "io": {
   "lf": [
    "Auftraggeber und Fachbereiche",
    "Product Owner"
   ],
   "in": [
    {
     "t": "Produktvision und Ziel",
     "to": "produktvision",
     "v": "geliefert von"
    },
    {
     "t": "Geschäftsziele",
     "to": "business-model-canvas",
     "v": "geliefert von"
    },
    {
     "t": "Workshop mit Beteiligten",
     "to": "workshop",
     "v": "durchgeführt in"
    }
   ],
   "out": [
    {
     "t": "Impact Map von Ziel bis Lieferung"
    },
    {
     "t": "Ausgewählte Lieferungen",
     "to": "user-stories",
     "v": "formuliert als"
    },
    {
     "t": "Messgrössen für den Erfolg"
    }
   ],
   "ko": [
    "Product Owner",
    "Entwicklungsteam",
    "Auftraggeber"
   ]
  },
  "li": [
   [
    "produktvision",
    "vorher",
    "Die Vision liefert das Ziel."
   ],
   [
    "workshop",
    "vorher",
    "Im Workshop entwickeln."
   ],
   [
    "stakeholder",
    "ergaenzt",
    "Akteure der Map sind Stakeholder."
   ],
   [
    "user-stories",
    "danach",
    "Lieferobjekte werden zu User Stories."
   ],
   [
    "story-mapping",
    "alternative",
    "Story Map ordnet Stories, Impact Map begründet sie."
   ],
   [
    "zielmodell",
    "vorher",
    "Das oberste Ziel steht am Anfang der Karte."
   ]
  ],
  "tools": [
   "Miro",
   "draw.io"
  ],
  "s": "entwurf",
  "vis": "impact",
  "sb": [
   "Vom Ziel rückwärts zu den Funktionen.",
   "b",
   [
    "Samstags höchstens 15 Minuten warten",
    [
     [
      "Gäste messen zu Hause",
      [
       "Grössen speichern",
       "Messhilfe mit Bild"
      ]
     ],
     [
      "Gäste kommen verteilt",
      [
       "Zeitfenster wählen"
      ]
     ],
     [
      "Werkstatt rüstet am Vorabend",
      [
       "Liste für 17 Uhr"
      ]
     ]
    ]
   ],
   "Jede Funktion hängt an einem Verhalten. Was nirgends hängt, wird nicht gebaut."
  ]
 },
 {
  "id": "kontextdiagramm",
  "n": "Kontextdiagramm",
  "c": "mod",
  "f": "modell",
  "m": "beide",
  "ph": "verstehen",
  "t": "Modell",
  "kz": "Kontextdiagramm",
  "k": "Zeigt das System als Black Box mit seinen Nachbarn (Nutzer, Fremdsysteme) und den Datenflüssen. Klärt den Umfang früh.",
  "aufwand": "30 bis 60 Min.",
  "ab": [
   "System als Kasten in die Mitte setzen",
   "Externe Akteure und Systeme ringsum anordnen",
   "Datenflüsse mit Pfeilen und Beschriftung ergänzen",
   "Mit Stakeholdern auf Vollständigkeit prüfen",
   "Unklare Schnittstellen als offene Punkte vermerken"
  ],
  "re": [
   "Keine inneren Details des Systems",
   "Jeder Pfeil hat Richtung und Inhalt",
   "Alle Schnittstellen sind sichtbar"
  ],
  "bsp": {
   "t": "Tourenplanung",
   "x": "Mitte: Tourenplanung. Aussen: Disponentin, Fahrer-App, ERP (Aufträge), Fahrzeugverwaltung."
  },
  "zw": "Das Kontextdiagramm zeigt das System als einen Kasten in der Mitte und alle Akteure, Fremdsysteme und Datenflüsse, die es umgeben. Es legt die Systemgrenze fest und beantwortet, was dazugehört und was nicht.",
  "wa": [
   "Zu Beginn, um Umfang und Schnittstellen zu klären",
   "Wenn der Projektumfang diskutiert wird",
   "Bei Vorhaben mit vielen Nachbarsystemen"
  ],
  "wn": [
   "Wenn Details des Systems gesucht werden: dort sind Prozess- und Datenmodelle besser",
   "Bei reinen Prozessänderungen ohne Systemgrenze"
  ],
  "vb": [
   "Grobe Beschreibung des Vorhabens bereitlegen",
   "Liste bekannter Akteure und Nachbarsysteme",
   "Whiteboard oder Zeichenwerkzeug",
   "Zwei bis vier Beteiligte aus Fachlichkeit und Technik",
   "45 bis 90 Minuten einplanen"
  ],
  "nr": "V-07",
  "kt": "Das System als ein Kasten, umgeben von Akteuren und Fremdsystemen.",
  "ks": [
   "System als einen Kasten zeichnen",
   "Akteure und Systeme ergänzen",
   "Datenflüsse benennen",
   "Grenze mit allen klären",
   "In die Spezifikation"
  ],
  "gw": [
   "Zu Beginn: Umfang und Schnittstellen",
   "Viele Nachbarsysteme",
   "Wenn der Umfang diskutiert wird"
  ],
  "rg": [
   "Keine inneren Details des Systems",
   "Jeder Pfeil hat Richtung und Inhalt",
   "Alle Schnittstellen sind sichtbar"
  ],
  "vk": [
   "Vorhaben grob beschreiben",
   "Akteure und Nachbarsysteme auflisten"
  ],
  "bn": "Für Details: Prozess- und Datenmodelle",
  "pr": "Das System ist genau ein Kasten, Details bleiben drinnen. Benennen Sie jeden Pfeil mit dem, was fliesst (Auftrag, Rechnung, Statusmeldung). Alles, was Sie nicht kontrollieren, liegt ausserhalb. Wenn die Grenze strittig ist, zeichnen Sie sie zweimal und diskutieren Sie die Differenz. Das ist oft der klärendste Teil.",
  "em": "Vorher sollten die Stakeholder bekannt sein. Danach folgt das Use-Case-Diagramm für die Funktionen aus Sicht der Akteure und eine BPMN-Sicht auf die Prozesse. Das Diagramm gehört später ins Pflichtenheft.",
  "qu": [
   "Pohl, K., Rupp, C.: Basiswissen Requirements Engineering (dpunkt.verlag, 5. Auflage 2021)",
   "IIBA: BABOK Guide, Version 3 (2015), Technik «Scope Modelling»",
   "DeMarco, T.: Structured Analysis and System Specification (Yourdon Press, 1978)"
  ],
  "io": {
   "lf": [
    "Fachbereich und Architektur",
    "Betrieb der Nachbarsysteme"
   ],
   "in": [
    {
     "t": "Beteiligte und Rollen",
     "to": "stakeholder",
     "v": "geliefert von"
    },
    {
     "t": "Systemlandschaft und Schnittstellenliste"
    },
    {
     "t": "Projektauftrag"
    }
   ],
   "out": [
    {
     "t": "Kontextdiagramm mit benannten Datenflüssen"
    },
    {
     "t": "Akteure für Funktionssicht",
     "to": "use-case-diagramm",
     "v": "verfeinert in"
    },
    {
     "t": "Systemgrenze für Prozesse",
     "to": "bpmn",
     "v": "genutzt in"
    },
    {
     "t": "Abschnitt zum Systemkontext",
     "to": "pflichtenheft",
     "v": "übernommen in"
    }
   ],
   "ko": [
    "Requirements Engineer",
    "Software-Architektur",
    "Auftraggeber"
   ]
  },
  "li": [
   [
    "stakeholder",
    "ergaenzt",
    "Akteure und Stakeholder abgleichen."
   ],
   [
    "use-case-diagramm",
    "danach",
    "Funktionen pro Akteur aufschlüsseln."
   ],
   [
    "bpmn",
    "danach",
    "Prozesse innerhalb der Grenze modellieren."
   ],
   [
    "pflichtenheft",
    "danach",
    "Als Kapitel Systemkontext."
   ],
   [
    "prozessanalyse",
    "danach",
    "Die Systemgrenze zeigt, welche Abläufe zählen."
   ],
   [
    "srs",
    "danach",
    "Der Kontext ist das erste Kapitel."
   ]
  ],
  "tools": [
   "draw.io",
   "Miro",
   "PlantUML"
  ],
  "s": "entwurf",
  "vis": "context",
  "sb": [
   "Was gehört zum neuen System und was nicht?",
   "o",
   {
    "c": "Reservation Arvenboden",
    "r": [
     [
      "Gast",
      "Grössen, Zeitfenster"
     ],
     [
      "Schalter",
      "Abholung, Rückgabe"
     ],
     [
      "Werkstatt",
      "Rüstliste"
     ],
     [
      "Skischule",
      "Kurslisten"
     ],
     [
      "Zahlungsanbieter",
      "Zahlung"
     ],
     [
      "Buchhaltung",
      "Tagesabschluss"
     ]
    ]
   },
   "Jeder Pfeil trägt, was fliesst. Die Kasse bleibt bewusst draussen."
  ]
 },
 {
  "id": "business-model-canvas",
  "n": "Business Model Canvas",
  "c": "mod",
  "f": "modell",
  "m": "beide",
  "ph": "verstehen",
  "t": "Modell",
  "kz": "Business Canvas",
  "k": "Beschreibt ein Geschäftsmodell auf einer Seite mit neun Bausteinen, von Kundensegmenten über Nutzenversprechen bis zu Kosten und Erlösen.",
  "aufwand": "2 bis 3 Stunden",
  "ab": [
   "Kundensegmente und Nutzenversprechen klären",
   "Kanäle und Kundenbeziehungen festhalten",
   "Schlüsselressourcen, -aktivitäten und -partner ergänzen",
   "Kostenstruktur und Einnahmequellen ergänzen",
   "Auf Widersprüche prüfen und Hypothesen markieren"
  ],
  "re": [
   "Bei Kundensegment und Nutzenversprechen beginnen",
   "Jeder Baustein ist kurz und konkret",
   "Unsichere Annahmen sichtbar machen und prüfen"
  ],
  "bsp": {
   "t": "Tourenplanung als Dienst",
   "x": "Kundensegment: Transportfirmen mit 20 bis 200 Fahrzeugen. Nutzen: weniger Leerfahrten. Erlös: monatliche Lizenz pro Fahrzeug."
  },
  "zw": "Das Business Model Canvas beschreibt auf einer Seite in neun Bausteinen, wie eine Organisation Wert schafft, liefert und einnimmt: Kundensegmente, Wertangebot, Kanäle, Kundenbeziehungen, Einnahmen, Ressourcen, Aktivitäten, Partner und Kosten. Es liefert Kontext, bevor Details diskutiert werden.",
  "wa": [
   "Wenn der geschäftliche Zusammenhang eines Vorhabens unklar ist",
   "Bei neuen Produkten oder Geschäftsfeldern",
   "Um ein gemeinsames Bild zwischen Fachbereichen und Technik zu schaffen"
  ],
  "wn": [
   "Bei rein internen Systemen ohne eigene Erlösmodelle",
   "Wenn Sie Details der Umsetzung suchen"
  ],
  "vb": [
   "Poster oder digitales Canvas bereitstellen",
   "Haftnotizen in mehreren Farben, je eine für Ist und Ziel",
   "Teilnehmende mit Geschäfts- und Fachsicht einladen",
   "90 Minuten bis 2 Stunden einplanen"
  ],
  "nr": "V-08",
  "kt": "Neun Bausteine: wie eine Organisation Wert schafft, liefert und einnimmt.",
  "ks": [
   "Kunden und Wertangebot zuerst",
   "Kanäle und Beziehungen",
   "Einnahmen und Kosten",
   "Ressourcen, Aktivitäten, Partner",
   "Ist und Ziel vergleichen"
  ],
  "gw": [
   "Geschäftlicher Zusammenhang ist unklar",
   "Neue Produkte oder Geschäftsfelder",
   "Gemeinsames Bild für Fachbereich und Technik"
  ],
  "rg": [
   "Bei Kundensegment und Nutzenversprechen beginnen",
   "Jeder Baustein ist kurz und konkret",
   "Unsichere Annahmen sichtbar machen und prüfen"
  ],
  "vk": [
   "Canvas und Zettel bereitstellen",
   "Geschäfts- und Fachsicht einladen"
  ],
  "bn": "Interne Systeme ohne Erlösmodell",
  "pr": "Starten Sie rechts mit den Kunden und dem Wertangebot, erst dann die linke Seite. Nutzen Sie je Baustein wenige knappe Stichworte. Vergleichen Sie Ist und Ziel mit zwei Farben. Mit der Frage «Was wäre, wenn sich dieser Baustein ändert?» entstehen die interessantesten Diskussionen.",
  "em": "Vorher klären Sie Beteiligte und, wenn nötig, die Lage mit einer SWOT-Analyse. Danach schärfen Sie die Produktvision und leiten im Impact Mapping Ziele ab.",
  "qu": [
   "Osterwalder, A., Pigneur, Y.: Business Model Generation (Wiley, 2010)",
   "IIBA: BABOK Guide, Version 3 (2015), Technik «Business Model Canvas»"
  ],
  "io": {
   "lf": [
    "Management und Geschäftsleitung",
    "Vertrieb und Marketing",
    "Controlling"
   ],
   "in": [
    {
     "t": "Beteiligte aus dem Geschäft",
     "to": "stakeholder",
     "v": "geliefert von"
    },
    {
     "t": "Lagebild",
     "to": "swot",
     "v": "ergänzt durch"
    },
    {
     "t": "Workshopformat",
     "to": "workshop",
     "v": "durchgeführt in"
    }
   ],
   "out": [
    {
     "t": "Ausgefülltes Canvas für Ist und Ziel"
    },
    {
     "t": "Wertangebot und Zielgruppen",
     "to": "produktvision",
     "v": "genutzt in"
    },
    {
     "t": "Geschäftsziele",
     "to": "impact-mapping",
     "v": "vertieft in"
    }
   ],
   "ko": [
    "Product Owner",
    "Management",
    "Requirements Engineer"
   ]
  },
  "li": [
   [
    "swot",
    "ergaenzt",
    "Zeigt Stärken und Risiken des Modells."
   ],
   [
    "stakeholder",
    "ergaenzt",
    "Kunden und Partner sind Stakeholder."
   ],
   [
    "workshop",
    "vorher",
    "Im Workshop gemeinsam füllen."
   ],
   [
    "produktvision",
    "danach",
    "Das Modell schärft die Vision."
   ],
   [
    "impact-mapping",
    "danach",
    "Ziele des Modells in eine Impact Map überführen."
   ],
   [
    "lean-canvas",
    "alternative",
    "Das Lean Canvas passt, wenn noch alles Annahme ist."
   ],
   [
    "capability-map",
    "alternative",
    "Die Capability Map zeigt, was man können muss, nicht womit man verdient."
   ]
  ],
  "tools": [
   "Miro",
   "Confluence"
  ],
  "s": "entwurf",
  "vis": "bmc",
  "sb": [
   "Wovon lebt der Verleih, wenn man online reserviert?",
   "f",
   [
    [
     "Kundinnen und Kunden",
     "Familien, Skischule"
    ],
    [
     "Nutzen",
     "Um neun auf der Piste"
    ],
    [
     "Kanäle",
     "Webseite, Hotels"
    ],
    [
     "Beziehung",
     "Grössen bleiben gespeichert"
    ],
    [
     "Einnahmen",
     "Miete, Versicherung"
    ],
    [
     "Schlüssel",
     "1200 Paar Ski, Werkstatt"
    ],
    [
     "Tätigkeiten",
     "Rüsten, Ausgeben"
    ],
    [
     "Partner",
     "Skischule, Hotels"
    ],
    [
     "Kosten",
     "Ersatz, Löhne, Unterhalt"
    ]
   ],
   "Der Engpass wird sichtbar: Nicht die Webseite, sondern das Rüsten am Vorabend."
  ]
 },
 {
  "id": "zustandsdiagramm",
  "n": "Zustandsdiagramm",
  "c": "mod",
  "f": "modell",
  "m": "klassisch",
  "ph": "spezifizieren",
  "t": "Modell",
  "kz": "Zustandsdiagramm",
  "k": "Zeigt Zustände eines Objekts und die Ereignisse, die zwischen ihnen wechseln. Gut für Lebenszyklen wie Bestellungen oder Tickets.",
  "aufwand": "30 Min.",
  "ab": [
   "Objekt und Lebenszyklus festlegen",
   "Zustände sammeln",
   "Übergänge mit Ereignis [Bedingung] / Aktion beschriften",
   "Start- und Endzustand ergänzen",
   "Mit Fachbereich prüfen"
  ],
  "re": [
   "Zustände sind Adjektive oder Partizipien (offen, geprüft)",
   "Jeder Übergang hat ein auslösendes Ereignis",
   "Keine toten Zustände"
  ],
  "bsp": {
   "t": "Tour",
   "x": "Entwurf → (freigeben) → Freigegeben → (starten) → Unterwegs → (abschliessen) → Abgeschlossen. Aus Entwurf und Freigegeben: stornieren → Storniert."
  },
  "zw": "Das Zustandsdiagramm zeigt, welche Zustände ein Objekt wie Bestellung oder Antrag annehmen kann und welche Ereignisse zwischen ihnen wechseln. Es macht zulässige und unzulässige Übergänge sichtbar und klärt den Lebenszyklus.",
  "wa": [
   "Bei Objekten mit einem Lebenszyklus (Antrag, Bestellung, Vertrag)",
   "Wenn unklar ist, was in welchem Zustand erlaubt ist",
   "Zur Vorbereitung von Tests der Übergänge"
  ],
  "wn": [
   "Bei Objekten ohne relevante Zustände",
   "Wenn es um Abläufe mit mehreren Akteuren geht: dann Aktivitätsdiagramm oder BPMN"
  ],
  "vb": [
   "Das Objekt und seine Lebensphasen benennen",
   "Ereignisse sammeln, die Zustände ändern",
   "Fachexperten, die den Lebenszyklus kennen",
   "Whiteboard oder Zeichenwerkzeug"
  ],
  "nr": "S-13",
  "kt": "Zustände eines Objekts und die Ereignisse, die sie wechseln.",
  "ks": [
   "Objekt und Lebensphasen nennen",
   "Zustände benennen",
   "Übergänge mit Ereignis",
   "Sackgassen prüfen",
   "Tests je Übergang ableiten"
  ],
  "gw": [
   "Objekt mit Lebenszyklus (Antrag, Vertrag)",
   "Unklar, was in welchem Zustand gilt",
   "Zur Vorbereitung von Übergangstests"
  ],
  "rg": [
   "Zustände sind Adjektive oder Partizipien (offen, geprüft)",
   "Jeder Übergang hat ein auslösendes Ereignis",
   "Keine toten Zustände"
  ],
  "vk": [
   "Objekt und Lebensphasen benennen",
   "Ereignisse der Übergänge sammeln"
  ],
  "bn": "Objekt hat keine relevanten Zustände",
  "pr": "Zustände sind Substantive oder Adjektive («offen», «geprüft»), Übergänge benennen Sie mit Ereignis und Bedingung. Prüfen Sie: Gibt es Zustände ohne Ausgang? Sind Endzustände erreichbar? Gibt es unzulässige Übergänge? Gerade diese Fragen decken Fachlücken auf.",
  "em": "Vorher helfen Aktivitätsdiagramm und Use Cases, um Ereignisse zu finden. Danach leiten Sie Akzeptanzkriterien für jeden Übergang ab.",
  "qu": [
   "Harel, D.: Statecharts: A Visual Formalism for Complex Systems (Science of Computer Programming 8(3), 1987)",
   "OMG: Unified Modeling Language (UML), Version 2.5.1 (2017)",
   "Fowler, M.: UML Distilled (Addison-Wesley, 3. Auflage 2003)"
  ],
  "io": {
   "lf": [
    "Fachbereich",
    "Business Analyst"
   ],
   "in": [
    {
     "t": "Abläufe",
     "to": "aktivitaetsdiagramm",
     "v": "geliefert von"
    },
    {
     "t": "Szenarien",
     "to": "use-cases",
     "v": "geliefert von"
    }
   ],
   "out": [
    {
     "t": "Zustandsdiagramm"
    },
    {
     "t": "Testbare Übergänge",
     "to": "akzeptanzkriterien",
     "v": "abgeleitet in"
    }
   ],
   "ko": [
    "Entwicklung",
    "Test",
    "Fachbereich"
   ]
  },
  "li": [
   [
    "aktivitaetsdiagramm",
    "ergaenzt",
    "Ablauf (Aktivität) und Zustand (Objekt) ergänzen sich."
   ],
   [
    "use-cases",
    "ergaenzt",
    "Vor-/Nachbedingungen entsprechen Zuständen."
   ],
   [
    "akzeptanzkriterien",
    "danach",
    "Zustandsübergänge als Testfälle."
   ]
  ],
  "tools": [
   "draw.io",
   "PlantUML",
   "Enterprise Architect"
  ],
  "s": "entwurf",
  "vis": "zustand",
  "sb": [
   "Was kann ein Paar Ski alles sein?",
   "z",
   [
    [
     "frei",
     "reserviert",
     "gerüstet"
    ],
    [
     "gerüstet",
     "abgeholt",
     "unterwegs"
    ],
    [
     "unterwegs",
     "zurückgegeben",
     "in Kontrolle"
    ],
    [
     "in Kontrolle",
     "in Ordnung",
     "frei"
    ],
    [
     "in Kontrolle",
     "!Kante stumpf",
     "in Reparatur"
    ],
    [
     "in Reparatur",
     "geschliffen",
     "frei"
    ]
   ],
   "Zwischen Rückgabe und frei liegt die Kontrolle. Ohne sie wird zu früh wieder vermietet."
  ]
 },
 {
  "id": "domaenenmodell",
  "n": "Domänenmodell",
  "c": "mod",
  "f": "modell",
  "m": "beide",
  "ph": "spezifizieren",
  "t": "Modell",
  "kz": "Domänenmodell",
  "k": "Zeigt die wichtigen Fachbegriffe eines Bereichs als Klassen mit ihren Beziehungen, ohne technische Details. Schafft ein gemeinsames Bild der Fachwelt.",
  "aufwand": "1 bis 3 Stunden",
  "ab": [
   "Zentrale Begriffe aus Glossar und Workshops sammeln",
   "Begriffe als Kästchen zeichnen",
   "Beziehungen mit Kardinalität verbinden (1, n)",
   "Wichtige Attribute ergänzen",
   "Mit dem Fachbereich auf Stimmigkeit prüfen"
  ],
  "re": [
   "Fachbegriffe verwenden, keine Tabellen- oder Klassennamen der Technik",
   "Nur das Wichtige zeigen",
   "Jede Beziehung hat einen Namen und eine Kardinalität"
  ],
  "bsp": {
   "t": "Tourenplanung",
   "x": "Tour (1) enthält Stopps (n). Eine Tour hat genau ein Fahrzeug und einen Fahrer. Ein Stopp gehört zu einem Auftrag."
  },
  "zw": "Das Domänenmodell stellt die zentralen Begriffe eines Fachgebiets und ihre Beziehungen dar, zum Beispiel Kunde, Auftrag und Rechnung. Es ist ein fachliches Modell, kein Datenbankentwurf, und dient als gemeinsames Verständnis.",
  "wa": [
   "Bei komplexer Fachlichkeit",
   "Wenn Technik und Fachbereich sich über Begriffe uneinig sind",
   "Vor dem Entwurf der Systemstruktur"
  ],
  "wn": [
   "Wenn die Domäne einfach ist",
   "Wenn es nur um Abläufe geht",
   "Wenn daraus vorschnell eine Datenbank gebaut wird"
  ],
  "vb": [
   "Glossar und Begriffssammlung bereitlegen",
   "Fachleute und Architektur einladen",
   "Notation einfach halten (Klassen mit Beziehungen)",
   "Whiteboard oder Zeichenwerkzeug"
  ],
  "nr": "S-14",
  "kt": "Fachliche Begriffe und ihre Beziehungen, kein Datenbankentwurf.",
  "ks": [
   "Begriffe aus dem Glossar",
   "Als Klassen zeichnen",
   "Beziehungen mit Verb benennen",
   "Kardinalitäten ergänzen",
   "Fachleute lesen laut vor"
  ],
  "gw": [
   "Komplexe Fachlichkeit",
   "Technik und Fachbereich uneins über Begriffe",
   "Vor dem Entwurf der Systemstruktur"
  ],
  "rg": [
   "Begriffe der Fachsprache verwenden",
   "Nur Fachliches, keine Technik",
   "Wenige Klassen, klare Beziehungen"
  ],
  "vk": [
   "Glossar bereitlegen",
   "Fachleute und Architektur einladen"
  ],
  "bn": "Die Domäne ist einfach",
  "pr": "Zeichnen Sie nur fachlich relevante Begriffe und benennen Sie Beziehungen mit Verben («Kunde erteilt Auftrag»), mit Kardinalitäten. Verzichten Sie auf technische Felder. Lassen Sie Fachleute das Modell laut vorlesen: Wenn der Satz falsch klingt, stimmt das Modell nicht.",
  "em": "Vorher liefern Glossar und Event Storming die Begriffe. Danach ergänzen Geschäftsregeln und Zustandsdiagramm das Modell. Es gehört ins Pflichtenheft.",
  "qu": [
   "Evans, E.: Domain-Driven Design (Addison-Wesley, 2003)",
   "Larman, C.: Applying UML and Patterns (Prentice Hall, 3. Auflage 2004)",
   "Fowler, M.: Analysis Patterns (Addison-Wesley, 1996)"
  ],
  "io": {
   "lf": [
    "Fachexperten",
    "Architektur"
   ],
   "in": [
    {
     "t": "Begriffe",
     "to": "glossar",
     "v": "geliefert von"
    },
    {
     "t": "Ereignisse und Aggregate",
     "to": "event-storming",
     "v": "geliefert von"
    },
    {
     "t": "Regeln",
     "to": "geschaeftsregeln",
     "v": "ergänzt durch"
    }
   ],
   "out": [
    {
     "t": "Klassendiagramm der Fachbegriffe"
    },
    {
     "t": "Lebenszyklen",
     "to": "zustandsdiagramm",
     "v": "verfeinert in"
    },
    {
     "t": "Beschreibung der Fachstruktur",
     "to": "pflichtenheft",
     "v": "übernommen in"
    }
   ],
   "ko": [
    "Architektur",
    "Entwicklung",
    "Fachbereich"
   ]
  },
  "li": [
   [
    "glossar",
    "ergaenzt",
    "Modell und Glossar nutzen dieselben Begriffe."
   ],
   [
    "event-storming",
    "vorher",
    "Ereignisse zeigen die Begriffe."
   ],
   [
    "geschaeftsregeln",
    "ergaenzt",
    "Regeln verbinden Begriffe."
   ],
   [
    "zustandsdiagramm",
    "ergaenzt",
    "Zustände der Objekte darstellen."
   ],
   [
    "pflichtenheft",
    "danach",
    "Als Kapitel Datenmodell einbinden."
   ],
   [
    "klassendiagramm",
    "danach",
    "Aus Fachbegriffen werden Klassen mit Verhalten."
   ]
  ],
  "tools": [
   "draw.io",
   "PlantUML",
   "Enterprise Architect"
  ],
  "s": "entwurf",
  "vis": "domaene",
  "sb": [
   "Die Begriffe des Verleihs und ihre Beziehungen.",
   "k",
   {
    "k": [
     [
      "Gast",
      [
       "Name"
      ]
     ],
     [
      "Person",
      [
       "Grösse",
       "Gewicht",
       "Schuhlänge"
      ]
     ],
     [
      "Reservation",
      [
       "Datum",
       "Zeitfenster"
      ]
     ],
     [
      "Satz",
      [
       "Ski",
       "Schuhe",
       "Stöcke"
      ]
     ]
    ],
    "r": [
     "Ein Gast reserviert für eine bis viele Personen.",
     "Eine Reservation enthält je Person einen Satz."
    ]
   },
   "Gast und Person sind getrennt: Sandra bezahlt, drei Leute fahren."
  ]
 },
 {
  "id": "customer-journey-map",
  "n": "Customer Journey Map",
  "c": "mod",
  "f": "modell",
  "m": "beide",
  "ph": "verstehen",
  "t": "Modell",
  "kz": "Journey Map",
  "k": "Visuelle Darstellung, welche Schritte, Gedanken und Gefühle eine Nutzerin auf dem Weg zu einem Ziel durchläuft.",
  "aufwand": "2 bis 4 Stunden",
  "ab": [
   "Persona und Ziel der Reise festlegen",
   "Phasen der Reise benennen",
   "Handlungen und Kontaktpunkte je Phase sammeln",
   "Gedanken und Gefühle aus Daten ergänzen",
   "Schmerzpunkte und Chancen markieren"
  ],
  "re": [
   "Eine Karte gehört zu einer Persona und einem Ziel",
   "Aussagen stützen sich auf echte Daten, nicht auf Vermutungen",
   "Aus jedem Schmerzpunkt folgt eine Frage oder Anforderung",
   "Sie wird laufend überarbeitet und nicht archiviert"
  ],
  "bsp": {
   "t": "Tour freigeben",
   "x": "Persona Disponentin Anna, Ziel: Tour für morgen freigeben. Phasen: Planen, Prüfen, Freigeben, Nachverfolgen. Schmerzpunkt in Phase Prüfen: doppelte Fahrzeugbelegung wird erst nach dem Speichern bemerkt (Frust). Chance: Warnung schon bei der Eingabe zeigen."
  },
  "zw": "Eine Customer Journey Map zeigt entlang einer Zeitachse, was eine Person tut, denkt und fühlt, wenn sie ein Ziel erreichen will: von der Phase vor dem ersten Kontakt bis nach der Nutzung. Sie macht Reibungspunkte und Chancen sichtbar, bevor Anforderungen formuliert werden, und schafft im Team ein gemeinsames Bild der Erfahrung.",
  "wa": [
   "Wenn das Team die Erfahrung der Nutzer nur aus eigener Sicht kennt",
   "Bei Prozessen, die mehrere Kanäle oder Abteilungen berühren",
   "Vor dem Entwurf einer neuen oder überarbeiteten Lösung"
  ],
  "wn": [
   "Wenn keine Daten oder Gespräche mit echten Nutzern vorliegen: dann zuerst Interviews",
   "Wenn nur ein einzelner, sehr kurzer Arbeitsschritt betrachtet wird",
   "Wenn niemand aus der Karte Konsequenzen ableitet"
  ],
  "vb": [
   "Persona oder Nutzergruppe und ihr Ziel festlegen",
   "Interviews, Beobachtungen oder Nutzungsdaten bereithalten",
   "Rahmen wählen: Phasen, Handlungen, Gedanken, Gefühle, Kontaktpunkte",
   "Grosse Fläche oder digitales Board vorbereiten",
   "Teilnehmende aus Fachbereich, Betrieb und Entwicklung einladen"
  ],
  "nr": "V-09",
  "kt": "Weg einer Nutzerin in Phasen: was sie tut, denkt, fühlt. Schmerzpunkte werden sichtbar.",
  "ks": [
   "Persona und Ziel festlegen",
   "Phasen der Reise benennen",
   "Handlungen und Kontaktpunkte sammeln",
   "Gedanken und Gefühle ergänzen",
   "Schmerzpunkte markieren"
  ],
  "gw": [
   "Das Team kennt nur die eigene Sicht",
   "Mehrere Kanäle oder Abteilungen beteiligt",
   "Vor dem Entwurf einer neuen Lösung"
  ],
  "rg": [
   "Eine Karte gehört zu einer Persona",
   "Aussagen stützen sich auf echte Daten",
   "Aus Schmerzpunkten folgen Anforderungen"
  ],
  "vk": [
   "Persona und Ziel festlegen",
   "Echte Daten und Zitate sammeln"
  ],
  "bn": "Keine Daten zu echten Nutzern: erst Interviews",
  "pr": "Beginnen Sie mit dem heutigen Weg, nicht mit der Wunschlösung. Tragen Sie Zitate aus Interviews direkt in die Karte ein, das überzeugt Skeptiker besser als Zusammenfassungen. Eine Gefühlskurve genügt oft als einfachste Darstellung der Stimmung. Halten Sie die Karte auf einer Seite, sonst liest sie niemand, und hängen Sie sie sichtbar im Teamraum auf.",
  "em": "Vorher liefern Persona und Interviews die Datenbasis. Danach leiten Sie aus den Schmerzpunkten User Stories ab oder legen sie in einer Story Map nach Phasen der Reise ab.",
  "qu": [
   "Kalbach, J.: Mapping Experiences (O'Reilly, 2. Auflage 2021)",
   "Gibbons, S.: Journey Mapping 101 (Nielsen Norman Group, 2018)",
   "Lemon, K. N., Verhoef, P. C.: Understanding Customer Experience Throughout the Customer Journey (Journal of Marketing 80(6), 2016)"
  ],
  "io": {
   "lf": [
    "Nutzerinnen und Nutzer",
    "Fachbereich, Kundendienst"
   ],
   "in": [
    {
     "t": "Persona",
     "to": "persona",
     "v": "geliefert von"
    },
    {
     "t": "Interview- und Beobachtungsergebnisse",
     "to": "interview",
     "v": "geliefert von"
    },
    {
     "t": "Ziel der Nutzerin"
    }
   ],
   "out": [
    {
     "t": "Journey Map mit Phasen, Gefühlskurve und Schmerzpunkten"
    },
    {
     "t": "Chancen und Fragen",
     "to": "user-stories",
     "v": "ausformuliert in"
    },
    {
     "t": "Phasen der Reise",
     "to": "story-mapping",
     "v": "genutzt in"
    }
   ],
   "ko": [
    "Produktteam",
    "Design und Entwicklung",
    "Management"
   ]
  },
  "li": [
   [
    "persona",
    "vorher",
    "Die Persona legt fest, wessen Reise gezeigt wird."
   ],
   [
    "interview",
    "vorher",
    "Interviews liefern Handlungen, Gedanken und Zitate."
   ],
   [
    "story-mapping",
    "danach",
    "Die Phasen der Reise bilden die Achse der Story Map."
   ],
   [
    "empathy-map",
    "vorher",
    "Die Empathy Map vertieft Denken und Fühlen einer Person."
   ],
   [
    "event-storming",
    "alternative",
    "Event Storming betrachtet den Ablauf aus Sicht der Fachlichkeit."
   ]
  ],
  "tools": [
   "Miro",
   "Figma"
  ],
  "s": "entwurf",
  "sb": [
   "Ein Samstag aus Sicht von Sandra Keller.",
   "t",
   [
    [
     "Zeit",
     "Was geschieht",
     "Gefühl"
    ],
    [
     "Fr 21:00",
     "sucht Schuhgrössen",
     "unsicher"
    ],
    [
     "Sa 08:15",
     "findet keinen Parkplatz",
     "gehetzt"
    ],
    [
     "Sa 08:30",
     "!steht 50 Minuten an",
     "!verzweifelt"
    ],
    [
     "Sa 09:20",
     "Kinder verpassen den Anfang",
     "wütend"
    ],
    [
     "Sa 16:00",
     "gibt in zwei Minuten zurück",
     "versöhnt"
    ]
   ],
   "Der tiefste Punkt hat eine Uhrzeit. Dort setzt die erste Version an."
  ]
 },
 {
  "id": "entscheidungstabelle",
  "n": "Entscheidungstabelle",
  "c": "mod",
  "f": "modell",
  "m": "beide",
  "ph": "spezifizieren",
  "t": "Tabellenmodell",
  "kz": "Entscheidungstabelle",
  "k": "Tabelle, die Bedingungen und Aktionen so gegenüberstellt, dass jede Regelkombination eindeutig abgedeckt ist.",
  "aufwand": "1 bis 2 Stunden",
  "ab": [
   "Entscheidung und Aktionen festlegen",
   "Bedingungen mit ihren Werten auflisten",
   "Regelspalten für alle Kombinationen anlegen",
   "Aktion je Regel eintragen",
   "Lücken, Widersprüche und Zusammenfassbares prüfen"
  ],
  "re": [
   "Jede Kombination ist genau einmal abgedeckt",
   "Bedingungen sind eindeutig mit Ja, Nein oder Wert prüfbar",
   "Gleiche Aktionen werden zusammengefasst",
   "Die Tabelle trägt Name und Verantwortliche"
  ],
  "bsp": {
   "t": "Fahrzeugfreigabe",
   "x": "Bedingungen: Fahrzeug frei? Fahrer verfügbar? Zeit passt? Aktionen: freigeben, warnen, ablehnen. Regel 1: alle Ja → freigeben. Regel 2: Fahrzeug nein → ablehnen. Regel 3: Fahrer nein, Fahrzeug ja → warnen. Beim Prüfen fällt eine fehlende Kombination auf und wird ergänzt."
  },
  "zw": "Eine Entscheidungstabelle listet Bedingungen und die daraus folgenden Aktionen in einer Tabelle auf. Jede Spalte ist eine Regel: Wenn diese Bedingungen zutreffen, dann diese Aktion. Sie eignet sich für Logik mit mehreren Bedingungen, bei der Prosa unübersichtlich wird, und macht Lücken und Widersprüche sichtbar.",
  "wa": [
   "Wenn eine Entscheidung von mehreren Bedingungen abhängt",
   "Wenn Prosaregeln lang und widersprüchlich werden",
   "Als Grundlage für Testfälle und Regelautomatisierung"
  ],
  "wn": [
   "Bei einfachen Wenn-dann-Regeln mit einer Bedingung",
   "Bei Abläufen mit Reihenfolge: dann Aktivitätsdiagramm",
   "Wenn die Bedingungen nicht eindeutig prüfbar sind"
  ],
  "vb": [
   "Entscheidung und Ergebnis benennen",
   "Bedingungen und Werte sammeln",
   "Aktionen und mögliche Ergebnisse auflisten",
   "Fachexperten für die Regeln einplanen",
   "Vorlage wählen: Tabelle oder DMN-Werkzeug"
  ],
  "nr": "S-16",
  "kt": "Bedingungen und Aktionen als Tabelle: jede Kombination genau einmal, Lücken sichtbar.",
  "ks": [
   "Entscheidung und Aktionen festlegen",
   "Bedingungen auflisten",
   "Regelspalten anlegen",
   "Aktion je Regel eintragen",
   "Lücken und Widersprüche prüfen"
  ],
  "gw": [
   "Entscheidung hängt von mehreren Bedingungen ab",
   "Prosaregeln sind lang und widersprüchlich",
   "Grundlage für Testfälle"
  ],
  "rg": [
   "Jede Kombination genau einmal",
   "Bedingungen eindeutig prüfbar",
   "Gleiche Aktionen zusammenfassen"
  ],
  "vk": [
   "Bedingungen und Werte sammeln",
   "Aktionen auflisten"
  ],
  "bn": "Einfache Regel mit einer Bedingung",
  "pr": "Zählen Sie die Kombinationen: Bei drei Ja-Nein-Bedingungen sind es acht Spalten. Fehlt eine, ist eine Lücke gefunden. Fassen Sie Spalten mit gleicher Aktion zusammen und kennzeichnen Sie die egal-Fälle. Aus jeder Spalte ergibt sich ein Testfall. Wird die Tabelle über 10 Bedingungen gross, zerlegen Sie die Entscheidung.",
  "em": "Vorher sammeln Geschäftsregeln oder Interviews die Bedingungen. Danach liefert jede Regelspalte einen Testfall für den Abnahmetest. Für komplexe Entscheidungen im Prozess hilft die Notation DMN.",
  "qu": [
   "OMG: Decision Model and Notation (DMN), Version 1.3 (2021)",
   "Pohl, K., Rupp, C.: Basiswissen Requirements Engineering (dpunkt.verlag, 5. Auflage 2021)",
   "IIBA: BABOK Guide, Version 3 (2015), Technik «Decision Modelling»"
  ],
  "io": {
   "lf": [
    "Fachbereich mit Entscheidungswissen",
    "Regelverantwortliche"
   ],
   "in": [
    {
     "t": "Regeltexte",
     "to": "geschaeftsregeln",
     "v": "geliefert von"
    },
    {
     "t": "Beispiele aus dem Alltag",
     "to": "interview",
     "v": "geliefert von"
    },
    {
     "t": "Bedingungen aus der Fachlichkeit"
    }
   ],
   "out": [
    {
     "t": "Vollständige Entscheidungstabelle"
    },
    {
     "t": "Testfälle",
     "to": "abnahmetest",
     "v": "genutzt in"
    },
    {
     "t": "Regeln",
     "to": "pflichtenheft",
     "v": "übernommen in"
    }
   ],
   "ko": [
    "Entwicklung und Test",
    "Fachbereich",
    "Auftraggeber"
   ]
  },
  "li": [
   [
    "geschaeftsregeln",
    "vorher",
    "Die Regeln liefern die Bedingungen."
   ],
   [
    "abnahmetest",
    "danach",
    "Jede Regelspalte wird zu einem Testfall."
   ],
   [
    "aktivitaetsdiagramm",
    "alternative",
    "Das Aktivitätsdiagramm zeigt Reihenfolgen, die Tabelle Kombinationen."
   ],
   [
    "akzeptanzkriterien",
    "ergaenzt",
    "Die Tabelle macht Kriterien vollständig."
   ],
   [
    "bpmn",
    "ergaenzt",
    "In BPMN-Prozessen entscheiden Tabellen über Verzweigungen."
   ]
  ],
  "tools": [
   "Excel",
   "Confluence"
  ],
  "s": "entwurf",
  "sb": [
   "Was zahlt, wer absagt?",
   "t",
   [
    [
     "",
     "1",
     "2",
     "3",
     "4"
    ],
    [
     "Bis 18 Uhr am Vortag",
     "ja",
     "nein",
     "nein",
     "–"
    ],
    [
     "Krank mit Zeugnis",
     "–",
     "ja",
     "nein",
     "–"
    ],
    [
     "Bergbahn geschlossen",
     "nein",
     "nein",
     "nein",
     "!ja"
    ],
    [
     "Zu zahlen",
     "0 %",
     "0 %",
     "50 %",
     "!0 %"
    ]
   ],
   "Alle Fälle sind abgedeckt, auch die geschlossene Bahn."
  ]
 },
 {
  "id": "datenmodell",
  "n": "Datenmodell (ER-Diagramm)",
  "c": "mod",
  "f": "modell",
  "m": "klassisch",
  "ph": "spezifizieren",
  "t": "Modell",
  "kz": "Datenmodell",
  "k": "Zeigt, welche Dinge mit welchen Merkmalen und Beziehungen gespeichert werden.",
  "aufwand": "2 bis 4 Stunden",
  "ab": [
   "Entitäten aus Begriffen und Beispielen sammeln",
   "Attribute und Schlüssel festlegen",
   "Beziehungen und Kardinalitäten zeichnen",
   "Mit Beispieldaten durchspielen",
   "Mit Fachleuten und Entwicklung prüfen"
  ],
  "re": [
   "Jede Entität hat einen eindeutigen Schlüssel",
   "Beziehungen tragen Kardinalitäten",
   "Namen stammen aus der Fachsprache",
   "Das Modell wird mit Beispieldaten geprüft"
  ],
  "bsp": {
   "t": "Tourenplanung",
   "x": "Entitäten: Tour, Fahrzeug, Fahrer, Auftrag. Beziehungen: Eine Tour hat ein Fahrzeug und einen Fahrer, ein Fahrzeug hat viele Touren, eine Tour enthält viele Aufträge. Beim Durchspielen fällt auf: Ein Auftrag kann auf zwei Touren aufgeteilt sein. Die Beziehung wird auf viele zu viele geändert."
  },
  "zw": "Ein Datenmodell zeigt Entitäten, ihre Attribute und die Beziehungen mit Kardinalitäten, etwa ein Kunde hat viele Aufträge. Das ER-Diagramm ist die gängigste Darstellung. Es schafft Klarheit, welche Informationen das System verwalten muss, und bildet die Grundlage für Datenbank, Schnittstellen und Berichte.",
  "wa": [
   "Wenn ein System Daten dauerhaft speichern und verknüpfen muss",
   "Vor dem Entwurf einer Datenbank oder Schnittstelle",
   "Wenn Fachbegriffe und ihre Beziehungen geklärt werden müssen"
  ],
  "wn": [
   "Wenn nur Fachbegriffe ohne Speicherung geklärt werden sollen: dann Domänenmodell",
   "Bei Abläufen und Reihenfolgen: dann Aktivitätsdiagramm",
   "Bei sehr kleinen Datenmengen ohne Beziehungen"
  ],
  "vb": [
   "Glossar und Begriffssammlung bereitlegen",
   "Beispiele für echte Datensätze sammeln",
   "Notation festlegen (zum Beispiel Krähenfuss)",
   "Fachexperten und Entwicklung einladen",
   "Werkzeug wählen"
  ],
  "nr": "S-17",
  "kt": "Entitäten, Attribute und Beziehungen mit Kardinalitäten: was das System speichern muss.",
  "ks": [
   "Entitäten sammeln",
   "Attribute und Schlüssel festlegen",
   "Beziehungen zeichnen",
   "Mit Beispieldaten durchspielen",
   "Mit Fachleuten prüfen"
  ],
  "gw": [
   "Das System speichert Daten dauerhaft",
   "Vor Entwurf von Datenbank oder Schnittstelle",
   "Beziehungen zwischen Begriffen klären"
  ],
  "rg": [
   "Jede Entität hat einen Schlüssel",
   "Beziehungen tragen Kardinalitäten",
   "Namen stammen aus der Fachsprache"
  ],
  "vk": [
   "Glossar und Beispiele bereitlegen",
   "Notation festlegen"
  ],
  "bn": "Nur Begriffe klären: besser Domänenmodell",
  "pr": "Gehen Sie von echten Beispielen aus: Zwei oder drei konkrete Datensätze zeigen schnell, ob eine Beziehung stimmt. Klären Sie Kardinalitäten im Gespräch («Kann ein Auftrag mehrere Fahrer haben?»), nicht durch Annahmen. Trennen Sie das fachliche vom technischen Modell: erst die Sicht des Fachbereichs, dann die Tabellen.",
  "em": "Vorher klärt das Glossar die Begriffe, das Domänenmodell die Fachlichkeit. Danach folgen Schnittstellen und Datenbank. Wer das System nur fachlich beschreibt, bleibt beim Domänenmodell.",
  "qu": [
   "Chen, P. P.: The Entity-Relationship Model: Toward a Unified View of Data (ACM Transactions on Database Systems 1(1), 1976)",
   "Elmasri, R., Navathe, S. B.: Fundamentals of Database Systems (Pearson, 7. Auflage 2015)",
   "Simsion, G. C., Witt, G. C.: Data Modeling Essentials (Morgan Kaufmann, 3. Auflage 2005)"
  ],
  "io": {
   "lf": [
    "Fachbereich mit Datenwissen",
    "Entwicklung und Datenbankteam"
   ],
   "in": [
    {
     "t": "Begriffe",
     "to": "glossar",
     "v": "geliefert von"
    },
    {
     "t": "Fachliches Modell",
     "to": "domaenenmodell",
     "v": "geliefert von"
    },
    {
     "t": "Beispiele für Datensätze"
    }
   ],
   "out": [
    {
     "t": "ER-Diagramm mit Attributen und Beziehungen"
    },
    {
     "t": "Datenanforderungen",
     "to": "pflichtenheft",
     "v": "übernommen in"
    },
    {
     "t": "Grundlage für Datenbank und Schnittstellen"
    }
   ],
   "ko": [
    "Entwicklung",
    "Datenbankteam",
    "Test"
   ]
  },
  "li": [
   [
    "glossar",
    "vorher",
    "Das Glossar liefert die Begriffe."
   ],
   [
    "domaenenmodell",
    "vorher",
    "Das Domänenmodell legt die Fachlichkeit fest."
   ],
   [
    "pflichtenheft",
    "danach",
    "Datenanforderungen kommen ins Pflichtenheft."
   ],
   [
    "zustandsdiagramm",
    "ergaenzt",
    "Das Zustandsdiagramm ergänzt Lebenszyklen der Entitäten."
   ],
   [
    "klassendiagramm",
    "vorher",
    "Klassen geben Tabellen und Beziehungen vor."
   ]
  ],
  "tools": [
   "draw.io",
   "Enterprise Architect",
   "PlantUML"
  ],
  "s": "entwurf",
  "sb": [
   "Was muss gespeichert werden?",
   "k",
   {
    "k": [
     [
      "gast",
      [
       "gast_id",
       "name",
       "mail"
      ]
     ],
     [
      "person",
      [
       "person_id",
       "gast_id",
       "groesse_cm",
       "gewicht_kg",
       "schuh_cm"
      ]
     ],
     [
      "reservation",
      [
       "res_id",
       "gast_id",
       "datum",
       "fenster"
      ]
     ],
     [
      "position",
      [
       "res_id",
       "person_id",
       "ski_nr"
      ]
     ]
    ],
    "r": [
     "gast 1 zu n person",
     "reservation 1 zu n position",
     "person 1 zu n position"
    ]
   },
   "Die Schuhlänge gehört zur Person, nicht zur Reservation. So ist sie nächstes Jahr noch da."
  ]
 },
 {
  "id": "value-proposition-canvas",
  "n": "Value Proposition Canvas",
  "c": "mod",
  "f": "modell",
  "m": "beide",
  "ph": "verstehen",
  "t": "Modell",
  "kz": "Value Proposition",
  "k": "Stellt Kundenprofil und Wertversprechen gegenüber, um zu prüfen, ob eine Lösung echte Probleme und Wünsche trifft.",
  "aufwand": "2 bis 3 Stunden",
  "ab": [
   "Kundensegment festlegen",
   "Aufgaben, Probleme und Gewinne sammeln",
   "Probleme und Gewinne nach Wichtigkeit ordnen",
   "Produkte, Problemlöser und Gewinnbringer zuordnen",
   "Passung prüfen und Annahmen markieren"
  ],
  "re": [
   "Zuerst das Kundenprofil, dann das Wertversprechen",
   "Pro Canvas ein Kundensegment",
   "Annahmen als Annahmen kennzeichnen und testen",
   "Problemlöser erfinden keine Probleme, sie antworten auf vorhandene"
  ],
  "bsp": {
   "t": "Tourenplanung",
   "x": "Kundenprofil Disponentin: Aufgabe: Touren für den nächsten Tag planen. Problem: doppelt belegte Fahrzeuge. Gewinn: ein ruhiger Morgen. Wertversprechen: Produkt Tourenplaner, Problemlöser Konfliktwarnung, Gewinnbringer Vorschlag für Ersatzfahrzeuge. Annahme: Disponenten planen am Vorabend."
  },
  "zw": "Das Value Proposition Canvas hat zwei Seiten: Das Kundenprofil beschreibt Aufgaben, Probleme und erhoffte Gewinne einer Zielgruppe. Das Wertversprechen zeigt, mit welchen Produkten, Problemlösern und Gewinnbringern die Lösung darauf antwortet. Es schafft Passung zwischen Bedarf und Angebot und ergänzt das Business Model Canvas.",
  "wa": [
   "Wenn unklar ist, ob eine Idee ein echtes Problem löst",
   "Bei neuen Produkten oder Zielgruppen",
   "Wenn Fachbereich und Team verschiedene Annahmen über den Nutzen haben"
  ],
  "wn": [
   "Bei internen Systemen ohne Wahlmöglichkeit der Nutzer",
   "Wenn Zielgruppe und Problem noch gar nicht bekannt sind: dann zuerst Interviews",
   "Wenn niemand Annahmen später überprüft"
  ],
  "vb": [
   "Zielgruppe oder Segment festlegen",
   "Poster oder digitales Canvas mit zwei Seiten bereitstellen",
   "Haftnotizen in mehreren Farben bereitlegen",
   "Daten aus Interviews und Beobachtungen mitbringen",
   "Teilnehmende aus Fachbereich und Entwicklung einladen"
  ],
  "nr": "V-11",
  "kt": "Kundenprofil und Wertversprechen gegenüberstellen: trifft die Lösung echte Probleme?",
  "ks": [
   "Segment festlegen",
   "Aufgaben, Probleme, Gewinne sammeln",
   "Nach Wichtigkeit ordnen",
   "Lösung gegenüberstellen",
   "Passung und Annahmen prüfen"
  ],
  "gw": [
   "Unklar, ob die Idee ein Problem löst",
   "Neue Produkte oder Zielgruppen",
   "Verschiedene Annahmen über den Nutzen"
  ],
  "rg": [
   "Zuerst das Kundenprofil, dann die Lösung",
   "Pro Canvas ein Kundensegment",
   "Annahmen als Annahmen kennzeichnen"
  ],
  "vk": [
   "Segment festlegen",
   "Daten aus Interviews mitbringen"
  ],
  "bn": "Interne Pflichtsysteme ohne Wahl der Nutzer",
  "pr": "Füllen Sie die rechte Seite zuerst aus und gehen Sie erst danach nach links. Sonst passt man Probleme an die vorhandene Lösung an. Ordnen Sie die Haftnotizen nach Wichtigkeit und stellen Sie die Frage: Welche Annahme müssten wir sofort überprüfen? Ein Canvas ohne Gespräche mit Nutzern bleibt Ideensammlung.",
  "em": "Vorher liefern Persona und Interviews das Kundenprofil. Danach übernimmt das Business Model Canvas das geprüfte Wertversprechen, und Jobs to be Done schärft die Aufgabenseite.",
  "qu": [
   "Osterwalder, A., Pigneur, Y., Bernarda, G., Smith, A.: Value Proposition Design (Wiley, 2014)",
   "Osterwalder, A., Pigneur, Y.: Business Model Generation (Wiley, 2010)",
   "Strategyzer: Value Proposition Canvas (strategyzer.com)"
  ],
  "io": {
   "lf": [
    "Nutzerinnen und Nutzer",
    "Fachbereich und Vertrieb"
   ],
   "in": [
    {
     "t": "Persona",
     "to": "persona",
     "v": "geliefert von"
    },
    {
     "t": "Jobs",
     "to": "jobs-to-be-done",
     "v": "geliefert von"
    },
    {
     "t": "Interviewergebnisse",
     "to": "interview",
     "v": "geliefert von"
    }
   ],
   "out": [
    {
     "t": "Kundenprofil und Wertversprechen mit Annahmen"
    },
    {
     "t": "Wertversprechen",
     "to": "business-model-canvas",
     "v": "genutzt in"
    },
    {
     "t": "Annahmen",
     "to": "prototyping",
     "v": "getestet mit"
    }
   ],
   "ko": [
    "Produktteam",
    "Management",
    "Vertrieb"
   ]
  },
  "li": [
   [
    "persona",
    "vorher",
    "Die Persona liefert Aufgaben, Probleme und Gewinne."
   ],
   [
    "jobs-to-be-done",
    "vorher",
    "Die Jobs füllen die Aufgabenseite des Kundenprofils."
   ],
   [
    "business-model-canvas",
    "danach",
    "Das Wertversprechen ist ein Baustein des Business Model Canvas."
   ],
   [
    "prototyping",
    "danach",
    "Annahmen werden mit einem Prototyp getestet."
   ],
   [
    "impact-mapping",
    "ergaenzt",
    "Impact Mapping verbindet Ziel und Wirkung."
   ],
   [
    "lean-canvas",
    "alternative",
    "Das Lean Canvas schaut auf das ganze Geschäft statt nur auf das Angebot."
   ]
  ],
  "tools": [
   "Miro",
   "Excel"
  ],
  "s": "entwurf",
  "sb": [
   "Passt das Angebot zu dem, was Familien plagt?",
   "t",
   [
    [
     "Das plagt",
     "Das hilft"
    ],
    [
     "Schuhgrössen vergessen",
     "gespeichertes Profil"
    ],
    [
     "50 Minuten anstehen",
     "Zeitfenster zum Abholen"
    ],
    [
     "Kinder frieren",
     "!noch nichts"
    ]
   ],
   "Die Lücke bleibt stehen, statt schöngeredet zu werden."
  ]
 },
 {
  "id": "rich-picture",
  "n": "Rich Picture",
  "c": "mod",
  "f": "modell",
  "m": "klassisch",
  "ph": "verstehen",
  "t": "Modell",
  "kz": "Rich Picture",
  "k": "Freie Zeichnung einer Problemsituation mit Beteiligten, Beziehungen, Interessen und Konflikten.",
  "aufwand": "1 bis 2 Stunden",
  "ab": [
   "Leitfrage und Situation abgrenzen",
   "Beteiligte und Organisationen zeichnen",
   "Abläufe und Beziehungen verbinden",
   "Konflikte und Sorgen markieren",
   "Bild gemeinsam lesen und Fragen sammeln"
  ],
  "re": [
   "Zeichnen statt schreiben: wenige Worte, einfache Symbole",
   "Jede Sicht darf ins Bild, auch widersprüchliche",
   "Konflikte werden sichtbar gemacht, nicht geglättet",
   "Das Bild bleibt unformal, es braucht keine Notation"
  ],
  "bsp": {
   "t": "Tourenplanung heute",
   "x": "Disponentin, Fahrer, Werkstatt und Kundendienst sind gezeichnet, dazu zwei Tabellen und das ERP. Pfeile zeigen, wer wem Informationen schickt. Blitz: Fahrzeug doppelt eingeplant, die Werkstatt erfährt es zu spät. Denkblase der Fahrer: «Ich erfahre die Touren erst am Morgen.»"
  },
  "zw": "Ein Rich Picture ist eine bewusst unformale Zeichnung, die eine komplexe Situation als Ganzes zeigt: Personen, Organisationen, Abläufe, Systeme, Interessen und Konflikte. Es entstand in der Soft Systems Methodology und hilft, Sichtweisen zu klären, bevor Ziele und Anforderungen festgelegt werden.",
  "wa": [
   "Am Anfang bei unklarer, vielschichtiger Ausgangslage",
   "Wenn Beteiligte die Situation verschieden sehen",
   "Wenn Konflikte und Zuständigkeiten Teil des Problems sind"
  ],
  "wn": [
   "Wenn der Ablauf bekannt ist und formal dokumentiert werden soll: dann BPMN",
   "Wenn die Gruppe nicht zeichnen will und kein Vertrauen besteht",
   "Als Ersatz für eine Spezifikation"
  ],
  "vb": [
   "Grosses Papier oder digitale Fläche bereitstellen",
   "Farbige Stifte oder Symbole bereitlegen",
   "Beteiligte mit unterschiedlichen Sichten einladen",
   "Leitfrage formulieren: Was ist die Situation?",
   "Zeitbox von 60 bis 90 Minuten festlegen"
  ],
  "nr": "V-12",
  "kt": "Freie Zeichnung der Situation: Beteiligte, Beziehungen, Konflikte. Gemeinsam sehen, was Sache ist.",
  "ks": [
   "Situation abgrenzen",
   "Beteiligte zeichnen",
   "Beziehungen und Abläufe verbinden",
   "Konflikte markieren",
   "Bild gemeinsam lesen"
  ],
  "gw": [
   "Unklare, vielschichtige Ausgangslage",
   "Beteiligte sehen die Lage verschieden",
   "Konflikte und Zuständigkeiten sind Teil"
  ],
  "rg": [
   "Zeichnen statt schreiben",
   "Jede Sicht darf ins Bild",
   "Konflikte sichtbar machen"
  ],
  "vk": [
   "Papier und Stifte bereitlegen",
   "Leitfrage formulieren"
  ],
  "bn": "Der Ablauf ist bekannt: formal mit BPMN",
  "pr": "Beginnen Sie mit den Menschen, nicht mit den Systemen. Wer im Raum etwas zeichnet, erklärt es gleich, und Unterschiede in den Sichten fallen früh auf. Nutzen Sie Denkblasen für Sorgen und Blitze für Konflikte. Lesen Sie am Ende das Bild laut vor und fragen Sie: Was fehlt? Was überrascht? Die Fragen sind das Ergebnis, nicht die Zeichnung.",
  "em": "Vorher hilft die Stakeholder-Analyse, die richtigen Leute einzuladen. Danach schärfen Kontextdiagramm und Prozessmodell das Bild. Es passt gut in einen Workshop zu Beginn.",
  "qu": [
   "Checkland, P.: Systems Thinking, Systems Practice (Wiley, 1981)",
   "Checkland, P., Poulter, J.: Learning for Action (Wiley, 2006)",
   "Monk, A., Howard, S.: The Rich Picture: A Tool for Reasoning About Work Context (Interactions 5(2), 1998)"
  ],
  "io": {
   "lf": [
    "Beteiligte der Situation",
    "Auftraggeber"
   ],
   "in": [
    {
     "t": "Liste der Beteiligten",
     "to": "stakeholder",
     "v": "geliefert von"
    },
    {
     "t": "Beobachtungen",
     "to": "beobachtung",
     "v": "geliefert von"
    },
    {
     "t": "Leitfrage des Workshops"
    }
   ],
   "out": [
    {
     "t": "Rich Picture mit Beteiligten, Beziehungen und Konflikten"
    },
    {
     "t": "Offene Fragen",
     "to": "workshop",
     "v": "bearbeitet in"
    },
    {
     "t": "Systemgrenze",
     "to": "kontextdiagramm",
     "v": "verfeinert in"
    }
   ],
   "ko": [
    "Projektteam",
    "Auftraggeber",
    "Fachbereiche"
   ]
  },
  "li": [
   [
    "stakeholder",
    "vorher",
    "Die Analyse zeigt, wer ins Bild gehört."
   ],
   [
    "kontextdiagramm",
    "danach",
    "Das Kontextdiagramm legt die Systemgrenze fest."
   ],
   [
    "bpmn",
    "danach",
    "Relevante Abläufe werden als Prozessmodell festgehalten."
   ],
   [
    "event-storming",
    "alternative",
    "Event Storming sammelt Ereignisse statt freier Zeichnung."
   ],
   [
    "swot",
    "ergaenzt",
    "SWOT bewertet die Ausgangslage."
   ]
  ],
  "tools": [
   "Miro",
   "draw.io"
  ],
  "s": "entwurf",
  "sb": [
   "Alles auf ein Blatt, auch Ärger und Gerüchte.",
   "o",
   {
    "c": "Schalter am Samstag",
    "r": [
     [
      "Familie Keller",
      "«Der Kurs beginnt!»"
     ],
     [
      "Beni",
      "sucht einen Mietzettel"
     ],
     [
      "Nadja",
      "Schleifmaschine läuft, hört nichts"
     ],
     [
      "Skischule",
      "20 Kinder auf einmal"
     ],
     [
      "Rita",
      "am Telefon mit dem Hotel"
     ],
     [
      "Kette im Tal",
      "wirbt mit «ohne Anstehen»"
     ]
    ]
   },
   "Der Lärm der Werkstatt steht in keinem Prozess, erklärt aber drei Missverständnisse."
  ]
 },
 {
  "id": "sequenzdiagramm",
  "n": "Sequenzdiagramm",
  "c": "mod",
  "f": "modell",
  "m": "beide",
  "ph": "spezifizieren",
  "t": "UML-Diagramm",
  "kz": "Sequenzdiagramm",
  "k": "Zeigt, in welcher Reihenfolge Beteiligte oder Systeme Nachrichten austauschen.",
  "aufwand": "1 bis 2 Stunden",
  "ab": [
   "Szenario und Beteiligte festlegen",
   "Lebenslinien nebeneinander zeichnen",
   "Nachrichten in zeitlicher Reihenfolge ergänzen",
   "Antworten, Alternativen und Schleifen markieren",
   "Mit den Beteiligten prüfen"
  ],
  "re": [
   "Ein Diagramm zeigt ein Szenario",
   "Nachrichten tragen Verben und Daten",
   "Lebenslinien entsprechen Rollen oder Systemen",
   "Wenige Alternativen, sonst teilen"
  ],
  "bsp": {
   "t": "Tour speichern",
   "x": "Beteiligte: Disponentin, Tourenplaner, ERP. Nachrichten: Tour speichern → Fahrzeug prüfen (an ERP) → Verfügbarkeit melden → Warnung anzeigen oder Tour bestätigen. Beim Zeichnen fällt auf: Das ERP antwortet bis zu zwei Sekunden verzögert. Anforderung: Anzeige darf nicht blockieren."
  },
  "zw": "Ein Sequenzdiagramm zeigt für ein Szenario, welche Beteiligten oder Systeme in welcher Reihenfolge Nachrichten austauschen. Die Zeit läuft von oben nach unten. Es eignet sich, Schnittstellen und Zusammenspiel zu klären, etwa zwischen Nutzer, Anwendung und Drittsystem.",
  "wa": [
   "Wenn das Zusammenspiel mehrerer Systeme geklärt werden muss",
   "Bei Schnittstellen und Integrationen",
   "Um einen Use Case als Ablauf zwischen Beteiligten zu zeigen"
  ],
  "wn": [
   "Bei Abläufen mit vielen Verzweigungen: dann Aktivitätsdiagramm oder BPMN",
   "Wenn die Beteiligten die Notation nicht kennen und keine Zeit für Einführung ist",
   "Bei einfachen Abläufen mit zwei Beteiligten"
  ],
  "vb": [
   "Szenario und Ziel abgrenzen",
   "Beteiligte und Systeme festlegen",
   "Use Case oder Story mit Hauptablauf bereitlegen",
   "Notation klären (UML 2)",
   "Werkzeug wählen"
  ],
  "nr": "S-18",
  "kt": "Nachrichten zwischen Beteiligten in zeitlicher Reihenfolge: Zusammenspiel und Schnittstellen klären.",
  "ks": [
   "Szenario festlegen",
   "Lebenslinien zeichnen",
   "Nachrichten in Reihenfolge ergänzen",
   "Alternativen markieren",
   "Mit Beteiligten prüfen"
  ],
  "gw": [
   "Zusammenspiel mehrerer Systeme klären",
   "Schnittstellen und Integrationen",
   "Use Case als Ablauf zeigen"
  ],
  "rg": [
   "Ein Diagramm zeigt ein Szenario",
   "Nachrichten tragen Verben und Daten",
   "Lebenslinien sind Rollen oder Systeme"
  ],
  "vk": [
   "Szenario und Beteiligte festlegen",
   "Hauptablauf bereitlegen"
  ],
  "bn": "Viele Verzweigungen: besser BPMN",
  "pr": "Bleiben Sie bei einem Szenario und dem Hauptablauf, Ausnahmen kommen auf eigene Diagramme. Benennen Sie Nachrichten mit Verb und Daten («Tour speichern»), nicht mit Technikbegriffen. Zeichnen Sie das Diagramm gemeinsam mit Entwicklung und Fachseite, denn dort fallen fehlende Antworten und Annahmen über Schnittstellen auf.",
  "em": "Vorher liefert der Use Case den Hauptablauf. Danach prüft das Team die Schnittstellen mit den Systemverantwortlichen. Für Prozesse mit mehreren Rollen eignet sich BPMN besser.",
  "qu": [
   "OMG: Unified Modeling Language (UML), Version 2.5.1 (2017)",
   "Fowler, M.: UML Distilled (Addison-Wesley, 3. Auflage 2003)",
   "Rupp, C., Queins, S.: UML 2 glasklar (Hanser, 4. Auflage 2012)"
  ],
  "io": {
   "lf": [
    "Entwicklung und Architektur",
    "Systemverantwortliche"
   ],
   "in": [
    {
     "t": "Hauptablauf",
     "to": "use-cases",
     "v": "geliefert von"
    },
    {
     "t": "Systemgrenzen",
     "to": "kontextdiagramm",
     "v": "geliefert von"
    },
    {
     "t": "Schnittstellenbeschreibungen"
    }
   ],
   "out": [
    {
     "t": "Sequenzdiagramm eines Szenarios"
    },
    {
     "t": "Schnittstellenanforderungen",
     "to": "pflichtenheft",
     "v": "übernommen in"
    },
    {
     "t": "Testszenarien",
     "to": "abnahmetest",
     "v": "genutzt in"
    }
   ],
   "ko": [
    "Entwicklung",
    "Test",
    "Systemverantwortliche"
   ]
  },
  "li": [
   [
    "use-cases",
    "vorher",
    "Der Use Case liefert den Hauptablauf."
   ],
   [
    "kontextdiagramm",
    "vorher",
    "Das Kontextdiagramm nennt die beteiligten Systeme."
   ],
   [
    "abnahmetest",
    "danach",
    "Szenarien werden zu Testfällen."
   ],
   [
    "aktivitaetsdiagramm",
    "alternative",
    "Das Aktivitätsdiagramm zeigt Entscheidungen, das Sequenzdiagramm Nachrichten."
   ],
   [
    "bpmn",
    "alternative",
    "BPMN zeigt Prozesse über mehrere Rollen."
   ],
   [
    "klassendiagramm",
    "ergaenzt",
    "«Klassendiagramm» ergänzt diese Methode."
   ]
  ],
  "tools": [
   "PlantUML",
   "draw.io",
   "Enterprise Architect"
  ],
  "s": "entwurf",
  "sb": [
   "Reservieren mit knappem Bestand.",
   "s",
   {
    "a": [
     "Gast",
     "Webseite",
     "Bestand",
     "Werkstatt"
    ],
    "m": [
     [
      0,
      1,
      "reservieren"
     ],
     [
      1,
      2,
      "frei am Samstag?"
     ],
     [
      2,
      1,
      "noch 1 Satz"
     ],
     [
      1,
      2,
      "!sperren, 10 Minuten"
     ],
     [
      1,
      0,
      "bestätigen"
     ],
     [
      1,
      3,
      "auf Rüstliste"
     ]
    ]
   },
   "Das kurze Sperren verhindert, dass zwei Gäste den letzten Satz erhalten."
  ]
 },
 {
  "id": "lean-canvas",
  "n": "Lean Canvas",
  "c": "mod",
  "f": "modell",
  "m": "agil",
  "ph": "verstehen",
  "t": "Canvas",
  "kz": "",
  "k": "Ein-Seiten-Plan für eine Produktidee: Problem, Lösung, Kennzahlen und Geschäftsmodell auf neun Feldern.",
  "aufwand": "1 bis 2 Stunden",
  "ab": [
   "Kundensegmente und Probleme beschreiben",
   "Alleinstellungsmerkmal und Lösung festhalten",
   "Kanäle und Einnahmequellen ergänzen",
   "Kostenstruktur und Kennzahlen eintragen",
   "Unfairen Vorteil benennen und Annahmen markieren"
  ],
  "re": [
   "Pro Feld wenige, klare Aussagen",
   "Annahmen als solche kennzeichnen",
   "Die Felder in der Reihenfolge der Risiken füllen",
   "Nach Tests mit Kunden aktualisieren"
  ],
  "bsp": {
   "t": "Tourenplaner",
   "x": "Problem: Konflikte bei der Fahrzeugbelegung. Kundensegment: kleine Speditionen. Lösung: Planungsansicht mit Warnung. Kanal: Empfehlung durch Verbände. Einnahmen: Abo je Fahrzeug. Offene Annahme: Speditionen zahlen für Warnungen."
  },
  "zw": "Das Lean Canvas ist eine Abwandlung des Business Model Canvas für junge Produkte und Startups. Es stellt Probleme und Kundensegmente in den Mittelpunkt und hält Annahmen fest, die erst getestet werden müssen. In einer Stunde entsteht ein gemeinsames Bild, wo das grösste Risiko liegt.",
  "wa": [
   "Wenn eine Produktidee schnell bewertet werden soll",
   "Wenn Annahmen sichtbar und überprüfbar werden sollen",
   "Wenn ein Team die Idee auf einer Seite erklären muss"
  ],
  "wn": [
   "Für etablierte Geschäftsmodelle mit vielen Partnern: dort das Business Model Canvas",
   "Wenn die Felder nur mit Wunschdenken gefüllt werden",
   "Als Ersatz für Gespräche mit Kunden"
  ],
  "vb": [
   "Produktidee in einem Satz formulieren",
   "Vorlage mit neun Feldern bereitstellen",
   "Zeitrahmen für die Sitzung festlegen",
   "Haftnotizen oder digitale Karten bereithalten"
  ],
  "nr": "V-17",
  "kt": "Neun Felder auf einer Seite: Problem, Lösung, Kennzahlen und Geschäftsmodell einer jungen Idee.",
  "ks": [
   "Kunden und Probleme",
   "Lösung und Merkmal",
   "Kanäle und Einnahmen",
   "Kosten und Kennzahlen",
   "Annahmen markieren"
  ],
  "gw": [
   "Eine Idee schnell bewertet wird",
   "Annahmen sichtbar werden",
   "Die Idee auf eine Seite muss"
  ],
  "rg": [
   "Wenige, klare Aussagen je Feld",
   "Annahmen kennzeichnen",
   "Nach Tests aktualisieren"
  ],
  "vk": [
   "Produktidee in einem Satz",
   "Zielgruppe klären"
  ],
  "bn": "Es geht um ein etabliertes Geschäftsmodell",
  "pr": "Beginnen Sie mit dem Problem, nicht mit der Lösung. Markieren Sie die Felder, die Sie nicht belegen können, und planen Sie dazu einen Test, etwa ein Interview oder einen Prototyp. Aktualisieren Sie das Canvas nach jedem Test, sonst bleibt es ein Wunschbild.",
  "em": "Vorher klärt die Persona, wer das Problem hat. Danach prüfen Sie die Annahmen mit Interview und Prototyp und leiten ein Minimalprodukt ab. Für ein bestehendes Geschäft ist das Business Model Canvas passender.",
  "qu": [
   "Maurya, A.: Running Lean (O'Reilly, 3. Auflage 2022)",
   "Osterwalder, A., Pigneur, Y.: Business Model Generation (Wiley, 2010)"
  ],
  "io": {
   "lf": [
    "Produktverantwortliche",
    "Gründungsteam",
    "Kunden aus Interviews"
   ],
   "in": [
    {
     "t": "Beschreibung der Zielgruppe",
     "to": "persona",
     "v": "geliefert von"
    },
    {
     "t": "Produktidee",
     "to": "produktvision",
     "v": "geliefert von"
    }
   ],
   "out": [
    {
     "t": "Ausgefülltes Canvas auf einer Seite"
    },
    {
     "t": "Liste der zu prüfenden Annahmen",
     "to": "interview",
     "v": "geprüft mit"
    },
    {
     "t": "Basis für das Minimalprodukt",
     "to": "mvp-poc",
     "v": "genutzt in"
    }
   ],
   "ko": [
    "Gründungsteam",
    "Investoren",
    "Produktteam"
   ]
  },
  "li": [
   [
    "persona",
    "vorher",
    "Sie beschreibt das Kundensegment."
   ],
   [
    "produktvision",
    "vorher",
    "Sie liefert die Zielrichtung."
   ],
   [
    "mvp-poc",
    "danach",
    "Aus den Annahmen entsteht das Minimalprodukt."
   ],
   [
    "interview",
    "danach",
    "Annahmen werden mit Kunden geprüft."
   ],
   [
    "business-model-canvas",
    "alternative",
    "Für etablierte Geschäfte mit Partnern."
   ],
   [
    "value-proposition-canvas",
    "alternative",
    "Fokus auf Passung von Nutzen und Bedarf."
   ]
  ],
  "tools": [
   "Miro",
   "Papier"
  ],
  "s": "entwurf",
  "sb": [
   "Ritas Neffe will daraus ein Produkt für alle Verleiher machen.",
   "f",
   [
    [
     "Problem",
     "Samstagsschlange"
    ],
    [
     "Heute",
     "Papier und Telefon"
    ],
    [
     "Kundschaft",
     "Verleihe mit weniger als 5 Leuten"
    ],
    [
     "Lösung",
     "Grössenprofil, Zeitfenster"
    ],
    [
     "Vorteil",
     "Echter Betrieb zum Testen"
    ],
    [
     "Kennzahl",
     "Minuten bis zur Piste"
    ],
    [
     "Einnahmen",
     "Abo pro Saison"
    ],
    [
     "Riskanteste Annahme",
     "Gäste messen zu Hause richtig"
    ]
   ],
   "Die riskanteste Annahme steht auf dem Blatt und wird zuerst geprüft."
  ]
 },
 {
  "id": "klassendiagramm",
  "n": "Klassendiagramm",
  "c": "mod",
  "f": "modell",
  "m": "klassisch",
  "ph": "spezifizieren",
  "t": "UML-Diagramm",
  "kz": "",
  "k": "Zeigt Klassen mit ihren Eigenschaften, Operationen und Beziehungen untereinander.",
  "aufwand": "2 bis 4 Stunden",
  "ab": [
   "Zentrale Klassen aus den Fachbegriffen ableiten",
   "Attribute und, falls nötig, Operationen ergänzen",
   "Beziehungen mit Kardinalität einzeichnen",
   "Vererbung und Sonderfälle prüfen",
   "Mit dem Fachbereich gegenlesen"
  ],
  "re": [
   "Klassennamen aus der Fachsprache",
   "Kardinalitäten an jede Beziehung schreiben",
   "Nur zeigen, was die Aufgabe braucht",
   "Ein Diagramm hat ein Thema"
  ],
  "bsp": {
   "t": "Touren",
   "x": "Klasse Tour mit Datum und Status, Klasse Fahrzeug mit Kennzeichen, Klasse Fahrer. Eine Tour hat genau ein Fahrzeug und einen Fahrer, ein Fahrzeug hat viele Touren. Ein Lieferwagen ist ein Fahrzeug (Vererbung)."
  },
  "zw": "Das Klassendiagramm der UML beschreibt die statische Struktur eines Systems: welche Klassen es gibt, welche Attribute und Operationen sie haben und wie sie zusammenhängen (Assoziation, Vererbung, Aggregation). In der Anforderungsphase nutzt man es fachlich, um Begriffe und Beziehungen präzise zu fassen.",
  "wa": [
   "Wenn fachliche Begriffe und ihre Beziehungen genau festgehalten werden sollen",
   "Wenn Entwickler und Fachbereich dasselbe Strukturbild brauchen",
   "Wenn Vererbung oder Kardinalitäten wichtig sind"
  ],
  "wn": [
   "Wenn nur ein grobes Begriffsbild nötig ist: dann Domänenmodell oder Glossar",
   "Für Abläufe oder Verhalten",
   "Wenn niemand die Notation liest"
  ],
  "vb": [
   "Fachbegriffe aus Glossar und Domänenmodell sammeln",
   "Detaillierungsgrad festlegen (fachlich oder technisch)",
   "Notation im Team klären",
   "Werkzeug auswählen"
  ],
  "nr": "S-19",
  "kt": "Klassen mit Eigenschaften und Beziehungen: das Strukturbild fachlicher Begriffe in UML.",
  "ks": [
   "Klassen ableiten",
   "Attribute ergänzen",
   "Beziehungen zeichnen",
   "Vererbung prüfen",
   "Mit Fachbereich lesen"
  ],
  "gw": [
   "Begriffe und Beziehungen genau sein müssen",
   "Kardinalitäten wichtig sind",
   "Fachbereich und Technik ein Bild brauchen"
  ],
  "rg": [
   "Klassennamen aus der Fachsprache",
   "Kardinalität an jeder Beziehung",
   "Ein Diagramm, ein Thema"
  ],
  "vk": [
   "Begriffe sammeln",
   "Detailgrad festlegen"
  ],
  "bn": "Ein grobes Begriffsbild genügt",
  "pr": "Zeichnen Sie das fachliche Klassendiagramm zuerst ohne technische Details. Wenn alle Fachbegriffe stimmen, kann die technische Sicht folgen. Ein Diagramm mit mehr als etwa zehn Klassen wird unlesbar: schneiden Sie nach Themen.",
  "em": "Vorher sammeln Glossar und Domänenmodell die Begriffe. Danach folgt das Datenmodell mit technischen Details. Für nur Ablauf oder Verhalten sind Sequenz- oder Aktivitätsdiagramm besser.",
  "qu": [
   "OMG: Unified Modeling Language (UML), Version 2.5.1 (2017)",
   "Rupp, C., Queins, S.: UML 2 glasklar (Hanser, 4. Auflage 2012)"
  ],
  "io": {
   "lf": [
    "Fachbereich mit Begriffswissen",
    "Architektinnen und Architekten"
   ],
   "in": [
    {
     "t": "Fachbegriffe",
     "to": "glossar",
     "v": "geliefert von"
    },
    {
     "t": "Fachliches Strukturbild",
     "to": "domaenenmodell",
     "v": "geliefert von"
    }
   ],
   "out": [
    {
     "t": "Klassendiagramm mit Kardinalitäten"
    },
    {
     "t": "Technisches Strukturmodell",
     "to": "datenmodell",
     "v": "weitergeführt in"
    }
   ],
   "ko": [
    "Entwicklungsteam",
    "Architektur",
    "Fachbereich"
   ]
  },
  "li": [
   [
    "glossar",
    "vorher",
    "Begriffe sind geklärt."
   ],
   [
    "domaenenmodell",
    "vorher",
    "Das fachliche Bild liegt vor."
   ],
   [
    "datenmodell",
    "danach",
    "Die Struktur wird technisch gefasst."
   ],
   [
    "sequenzdiagramm",
    "ergaenzt",
    "Das Verhalten ergänzt die Struktur."
   ]
  ],
  "tools": [
   "PlantUML",
   "Enterprise Architect"
  ],
  "s": "entwurf",
  "sb": [
   "Die Struktur für das Team, das programmiert.",
   "k",
   {
    "k": [
     [
      "Reservation",
      [
       "datum",
       "bestaetigen()",
       "absagen()"
      ]
     ],
     [
      "Position",
      [
       "person",
       "satz"
      ]
     ],
     [
      "Material",
      [
       "nummer",
       "zustand"
      ]
     ],
     [
      "Ski",
      [
       "laenge"
      ]
     ],
     [
      "Schuh",
      [
       "laengeCm"
      ]
     ]
    ],
    "r": [
     "Reservation besteht aus Positionen.",
     "Ski und Schuh sind Material."
    ]
   },
   "Der Zustand sitzt beim Material. Ski und Schuh erben ihn beide."
  ]
 },
 {
  "id": "zielmodell",
  "n": "Zielmodell",
  "c": "mod",
  "f": "modell",
  "m": "klassisch",
  "ph": "verstehen",
  "t": "Zielhierarchie",
  "kz": "",
  "k": "Ordnet Ziele in einer Hierarchie vom Oberziel zu Teilzielen und Anforderungen, mit Abhängigkeiten und Konflikten.",
  "aufwand": "2 bis 4 Stunden",
  "ab": [
   "Oberziel formulieren",
   "In Teilziele zerlegen («wie?»)",
   "Nach oben fragen («wozu?») und Lücken schliessen",
   "Konflikte und Abhängigkeiten markieren",
   "Blätter in Anforderungen überführen"
  ],
  "re": [
   "Ziele nutzen Verben und sind prüfbar",
   "Jede Ebene beantwortet «wie?» nach unten und «wozu?» nach oben",
   "Konflikte offen zeigen und entscheiden",
   "Jede Anforderung führt zu einem Ziel"
  ],
  "bsp": {
   "t": "Tourenplanung",
   "x": "Oberziel: Touren effizient planen. Teilziele: Konflikte früh erkennen, Auslastung sichtbar machen, Freigabe beschleunigen. Konflikt: Schnelle Freigabe gegen Vier-Augen-Prinzip. Anforderung unter Freigabe: Leitung bestätigt in der App."
  },
  "zw": "Ein Zielmodell macht sichtbar, was ein Vorhaben erreichen soll und wie Ziele zusammenhängen. Oberziele werden in Teilziele zerlegt, bis daraus prüfbare Anforderungen entstehen. Beziehungen zeigen, welche Ziele sich stützen und welche sich widersprechen.",
  "wa": [
   "Wenn Stakeholder unterschiedliche oder widersprüchliche Ziele haben",
   "Wenn Anforderungen auf Ziele zurückführbar sein sollen",
   "Wenn der Zweck eines Vorhabens begründet werden muss"
  ],
  "wn": [
   "Wenn die Ziele bereits in einer klaren Vision stehen und unstrittig sind",
   "Bei sehr kleinen Änderungen",
   "Wenn niemand bereit ist, Konflikte zu entscheiden"
  ],
  "vb": [
   "Stakeholder und ihre Interessen sammeln",
   "Oberziel formulieren",
   "Notation wählen (einfacher Baum oder KAOS, iStar)",
   "Zeit für Konfliktklärung einplanen"
  ],
  "nr": "V-18",
  "kt": "Ziele von oben nach unten zerlegen, Konflikte zeigen und Anforderungen auf Ziele zurückführen.",
  "ks": [
   "Oberziel formulieren",
   "In Teilziele zerlegen",
   "Nach oben prüfen",
   "Konflikte markieren",
   "Anforderungen ableiten"
  ],
  "gw": [
   "Ziele sind unklar oder widersprüchlich",
   "Anforderungen brauchen Begründung",
   "Der Zweck muss erklärt werden"
  ],
  "rg": [
   "Ziele sind prüfbar formuliert",
   "Wie nach unten, wozu nach oben",
   "Konflikte offen zeigen"
  ],
  "vk": [
   "Stakeholder und Interessen sammeln",
   "Oberziel formulieren"
  ],
  "bn": "Die Ziele stehen unstrittig in einer Vision",
  "pr": "Zielmodelle klären Diskussionen, weil sie Wunsch und Zweck trennen. Fragen Sie bei jeder Forderung «wozu?» und notieren Sie das Ziel dahinter. Zeigen Sie Konflikte, etwa Schnelligkeit gegen Sicherheit, im Modell, statt sie in einzelnen Anforderungen zu verstecken.",
  "em": "Vorher liefern Stakeholder-Analyse und Produktvision die Ziele. Danach folgen Impact Mapping oder Anforderungen. Für ein reines Zielbild genügt die Produktvision.",
  "qu": [
   "van Lamsweerde, A.: Requirements Engineering: From System Goals to UML Models to Software Specifications (Wiley, 2009)",
   "Pohl, K., Rupp, C.: Basiswissen Requirements Engineering (dpunkt.verlag, 5. Auflage 2021)"
  ],
  "io": {
   "lf": [
    "Auftraggeber",
    "Stakeholder",
    "Fachbereich"
   ],
   "in": [
    {
     "t": "Beteiligte und Interessen",
     "to": "stakeholder",
     "v": "geliefert von"
    },
    {
     "t": "Zielrichtung",
     "to": "produktvision",
     "v": "geliefert von"
    }
   ],
   "out": [
    {
     "t": "Zielhierarchie mit Konflikten"
    },
    {
     "t": "Begründung für Anforderungen",
     "to": "user-stories",
     "v": "genutzt in"
    },
    {
     "t": "Wirkungsziele",
     "to": "impact-mapping",
     "v": "weitergeführt in"
    }
   ],
   "ko": [
    "Auftraggeber",
    "Business Analysten",
    "Projektleitung"
   ]
  },
  "li": [
   [
    "stakeholder",
    "vorher",
    "Wer verfolgt welche Ziele?"
   ],
   [
    "produktvision",
    "vorher",
    "Die Vision gibt die Richtung."
   ],
   [
    "impact-mapping",
    "danach",
    "Wirkungen und Hebel werden konkret."
   ],
   [
    "user-stories",
    "danach",
    "Anforderungen führen auf Ziele zurück."
   ],
   [
    "traceability",
    "ergaenzt",
    "Rückverfolgung zu den Zielen."
   ],
   [
    "konfliktloesung",
    "vorher",
    "Geklärte Konflikte ändern Ziele."
   ]
  ],
  "tools": [
   "Miro",
   "draw.io"
  ],
  "s": "entwurf",
  "sb": [
   "Zwei Ziele beissen sich.",
   "b",
   [
    "Mehr Familien bedienen",
    [
     [
      "Kürzer warten",
      [
       "Vorab reservieren",
       "Grössen speichern"
      ]
     ],
     [
      "Sicher fahren",
      [
       "Bindung immer im Laden prüfen"
      ]
     ],
     [
      "!Konflikt",
      [
       "Prüfen kostet drei Minuten",
       "Lösung: eigener Prüfplatz"
      ]
     ]
    ]
   ],
   "Der Konflikt steht im Modell und verschwindet nicht in einer Sitzung."
  ]
 },
 {
  "id": "capability-map",
  "n": "Capability Map",
  "c": "mod",
  "f": "modell",
  "m": "klassisch",
  "ph": "verstehen",
  "t": "Fähigkeitenlandkarte",
  "kz": "",
  "k": "Zeigt auf einer Seite, was eine Organisation können muss, geordnet nach Fähigkeiten statt nach Abteilungen oder Systemen.",
  "aufwand": "1 bis 2 Tage",
  "ab": [
   "Strategische Bereiche festlegen",
   "Fähigkeiten je Bereich sammeln und benennen",
   "Doppelte und überlappende Fähigkeiten bereinigen",
   "Reifegrad und Wichtigkeit bewerten",
   "Lücken und Schwerpunkte für das Vorhaben markieren"
  ],
  "re": [
   "Fähigkeiten sind Substantiv plus Tätigkeit, nicht Abteilung",
   "Jede Fähigkeit steht genau einmal da",
   "Maximal zwei bis drei Ebenen",
   "Bewertung nach einer festen Skala"
  ],
  "bsp": {
   "t": "Spedition",
   "x": "Bereiche: Kunden, Planung, Durchführung, Abrechnung. Unter Planung: Touren planen, Fahrzeuge zuteilen, Konflikte erkennen. Touren planen ist wichtig und nur teilweise unterstützt, darum das Ziel des Projekts."
  },
  "zw": "Eine Capability Map gliedert die Fähigkeiten einer Organisation (zum Beispiel «Kundenanfragen bearbeiten», «Touren planen») in Bereiche und Ebenen. Sie ist stabiler als Organigramme oder Systemlandschaften und hilft, Investitionen, Lücken und Doppelungen zu erkennen. Oft werden Fähigkeiten nach Reifegrad oder Wichtigkeit eingefärbt.",
  "wa": [
   "Wenn Veränderungen über Abteilungen und Systeme hinweg geplant werden",
   "Wenn Lücken, Überschneidungen oder Investitionsschwerpunkte sichtbar werden sollen",
   "Wenn Fachbereich und IT eine gemeinsame Sprache brauchen"
  ],
  "wn": [
   "Für einzelne Abläufe: dann Prozessmodell",
   "Wenn niemand Fähigkeiten und Systeme zuordnen kann",
   "Für sehr kleine Teams"
  ],
  "vb": [
   "Unternehmensstrategie und Zielbild sammeln",
   "Ebenen festlegen (Bereiche, Fähigkeiten, Teilfähigkeiten)",
   "Wer bewertet, und nach welchen Kriterien?",
   "Darstellung auf einer Fläche vorbereiten"
  ],
  "nr": "V-19",
  "kt": "Was muss die Organisation können? Fähigkeiten nach Bereichen auf einer Seite, nach Reife eingefärbt.",
  "ks": [
   "Bereiche festlegen",
   "Fähigkeiten sammeln",
   "Doppelungen bereinigen",
   "Reife und Wichtigkeit",
   "Lücken markieren"
  ],
  "gw": [
   "Veränderung über Bereiche hinweg",
   "Lücken und Doppelungen sichtbar",
   "Fachbereich und IT sprechen gleich"
  ],
  "rg": [
   "Fähigkeit, nicht Abteilung",
   "Jede Fähigkeit nur einmal",
   "Höchstens drei Ebenen"
  ],
  "vk": [
   "Strategie und Zielbild",
   "Bereiche festlegen"
  ],
  "bn": "Es geht um einen einzelnen Ablauf",
  "pr": "Fähigkeiten beschreiben das Was, nicht das Wie oder Wer. Wenn eine Karte nach Organisation aussieht, trennen Sie nochmals sauber. Nutzen Sie die Farbgebung für die Diskussion: Wo ist die Wichtigkeit hoch und der Reifegrad niedrig, entsteht Handlungsbedarf.",
  "em": "Vorher liefern Strategie, Vision und Stakeholder-Analyse das Bild. Danach folgen Gap-Analyse und Roadmap. Für einzelne Abläufe nutzen Sie Prozessanalyse und BPMN.",
  "qu": [
   "IIBA: BABOK Guide, Version 3 (2015), Technik «Business Capability Analysis»",
   "Open Group: TOGAF Standard, Version 10 (2022), Business Capabilities"
  ],
  "io": {
   "lf": [
    "Geschäftsleitung",
    "Fachbereiche",
    "Architektur"
   ],
   "in": [
    {
     "t": "Zielrichtung",
     "to": "produktvision",
     "v": "geliefert von"
    },
    {
     "t": "Beteiligte",
     "to": "stakeholder",
     "v": "geliefert von"
    }
   ],
   "out": [
    {
     "t": "Fähigkeitenlandkarte mit Bewertung"
    },
    {
     "t": "Themen für Lücken",
     "to": "gap-analyse",
     "v": "genutzt in"
    },
    {
     "t": "Planung von Investitionen",
     "to": "roadmap",
     "v": "genutzt in"
    }
   ],
   "ko": [
    "Geschäftsleitung",
    "Architektur",
    "Portfolio- und Projektplanung"
   ]
  },
  "li": [
   [
    "produktvision",
    "vorher",
    "Die Strategie gibt die Richtung."
   ],
   [
    "stakeholder",
    "vorher",
    "Verantwortliche sind bekannt."
   ],
   [
    "gap-analyse",
    "danach",
    "Schwach unterstützte Fähigkeiten werden Lücken."
   ],
   [
    "roadmap",
    "danach",
    "Schwerpunkte prägen die Reihenfolge."
   ],
   [
    "business-model-canvas",
    "alternative",
    "Fokus auf Geschäftsmodell statt auf Fähigkeiten."
   ]
  ],
  "tools": [
   "Miro",
   "PowerPoint"
  ],
  "s": "entwurf",
  "sb": [
   "Was muss der Verleih können, egal mit welchem System?",
   "t",
   [
    [
     "Fähigkeit",
     "Reife",
     "Wichtig"
    ],
    [
     "Material beschaffen",
     "gut",
     "mittel"
    ],
    [
     "Material rüsten",
     "gut",
     "hoch"
    ],
    [
     "Nachfrage kennen",
     "!fehlt",
     "!hoch"
    ],
    [
     "Ausgeben",
     "mittel",
     "hoch"
    ],
    [
     "Abrechnen",
     "gut",
     "tief"
    ]
   ],
   "Schwach und wichtig trifft genau einmal zu. Dorthin geht das Geld."
  ]
 },
 {
  "id": "feature-tree",
  "n": "Feature Tree",
  "c": "mod",
  "f": "modell",
  "m": "klassisch",
  "ph": "spezifizieren",
  "t": "Funktionsbaum",
  "kz": "",
  "k": "Gliedert den Funktionsumfang eines Produkts als Baum aus Hauptfunktionen und Teilfunktionen.",
  "aufwand": "2 bis 4 Stunden",
  "ab": [
   "Produkt als Wurzel setzen",
   "Hauptbereiche als erste Ebene einzeichnen",
   "Funktionen darunter ordnen",
   "Pflicht, optional und Varianten kennzeichnen",
   "Mit Stakeholdern auf Vollständigkeit prüfen"
  ],
  "re": [
   "Funktionen als Verb plus Objekt benennen",
   "Gleiche Ebene, gleiche Grössenordnung",
   "Jede Funktion hängt an genau einem Bereich",
   "Höchstens drei Ebenen"
  ],
  "bsp": {
   "t": "Tourenplaner",
   "x": "Wurzel: Tourenplaner. Bereiche: Planen, Freigeben, Auswerten. Unter Planen: Tour anlegen, Fahrzeug zuteilen, Konflikt prüfen. Unter Auswerten: Auslastung anzeigen (optional)."
  },
  "zw": "Der Feature Tree zeigt auf einer Seite, welche Funktionen ein Produkt haben soll und wie sie zusammengehören. Er hilft, den Umfang abzugrenzen, Lücken zu erkennen und Pakete für Releases zu bilden. Bei Produktlinien kann er zeigen, welche Funktionen Pflicht oder optional sind.",
  "wa": [
   "Wenn der Umfang eines Produkts übersichtlich gezeigt werden soll",
   "Wenn Funktionen Releases oder Varianten zugeordnet werden",
   "Wenn Stakeholder den Überblick vor den Details wollen"
  ],
  "wn": [
   "Für Abläufe oder Zusammenspiel von Rollen",
   "Wenn die Funktionen noch gar nicht bekannt sind",
   "Als Ersatz für Anforderungen mit Details"
  ],
  "vb": [
   "Funktionen aus Interviews, Stories oder Dokumenten sammeln",
   "Ebenen festlegen (Produkt, Bereich, Funktion)",
   "Kennzeichnung für Pflicht und optional klären",
   "Fläche für den Baum vorbereiten"
  ],
  "nr": "S-20",
  "kt": "Der Funktionsumfang als Baum: Produkt, Bereiche, Funktionen, mit Pflicht und optional markiert.",
  "ks": [
   "Produkt als Wurzel",
   "Bereiche einzeichnen",
   "Funktionen zuordnen",
   "Pflicht, optional markieren",
   "Auf Vollständigkeit prüfen"
  ],
  "gw": [
   "Umfang auf einer Seite gezeigt wird",
   "Funktionen Releases zugeordnet werden",
   "Überblick vor Details"
  ],
  "rg": [
   "Verb und Objekt als Name",
   "Gleiche Ebene, gleiche Grösse",
   "Höchstens drei Ebenen"
  ],
  "vk": [
   "Funktionen sammeln",
   "Ebenen festlegen"
  ],
  "bn": "Es geht um Abläufe oder Rollen",
  "pr": "Ein Baum eignet sich als Landkarte für Gespräche. Er ersetzt keine Anforderungen: Hängen Sie an jede Funktion einen Verweis auf Stories oder Use Cases. Wenn eine Funktion in zwei Bereiche passt, ist ihr Zweck noch zu unscharf.",
  "em": "Vorher liefern Interviews oder Story Map die Funktionen. Danach bilden Sie Releases in der Release-Planung. Für den zeitlichen Ablauf nutzen Sie Story Map.",
  "qu": [
   "Kang, K. u. a.: Feature-Oriented Domain Analysis (FODA) Feasibility Study (SEI, 1990)",
   "Pohl, K., Rupp, C.: Basiswissen Requirements Engineering (dpunkt.verlag, 5. Auflage 2021)"
  ],
  "io": {
   "lf": [
    "Product Owner",
    "Fachbereich",
    "Entwicklungsteam"
   ],
   "in": [
    {
     "t": "Funktionswünsche",
     "to": "interview",
     "v": "geliefert von"
    },
    {
     "t": "Stories",
     "to": "user-stories",
     "v": "geliefert von"
    }
   ],
   "out": [
    {
     "t": "Funktionsbaum"
    },
    {
     "t": "Pakete für Releases",
     "to": "release-planning",
     "v": "genutzt in"
    }
   ],
   "ko": [
    "Product Owner",
    "Auftraggeber",
    "Entwicklungsteam"
   ]
  },
  "li": [
   [
    "interview",
    "vorher",
    "Gespräche liefern Funktionswünsche."
   ],
   [
    "user-stories",
    "vorher",
    "Stories ordnen sich in den Baum."
   ],
   [
    "release-planning",
    "danach",
    "Funktionen werden Releases zugeordnet."
   ],
   [
    "story-mapping",
    "alternative",
    "Zeigt zusätzlich den zeitlichen Ablauf."
   ],
   [
    "traceability",
    "ergaenzt",
    "Funktionen verweisen auf ihre Anforderungen."
   ]
  ],
  "tools": [
   "Miro",
   "draw.io"
  ],
  "s": "entwurf",
  "sb": [
   "Der ganze Umfang auf einem Blatt.",
   "b",
   [
    "Reservation",
    [
     [
      "Reservieren",
      [
       "Personen",
       "Zeitfenster",
       "Absagen"
      ]
     ],
     [
      "Profil",
      [
       "Grössen speichern",
       "Messhilfe"
      ]
     ],
     [
      "Werkstatt",
      [
       "Rüstliste",
       "Reparatur melden"
      ]
     ],
     [
      "Später",
      [
       "Zahlung",
       "Hotel-Lieferung"
      ]
     ]
    ]
   ],
   "Man sieht, was fehlt: Unter «Werkstatt» stand zuerst gar nichts."
  ]
 },
 {
  "id": "wireframes",
  "n": "Wireframes und Mockups",
  "c": "mod",
  "f": "modell",
  "m": "beide",
  "ph": "spezifizieren",
  "t": "Oberflächenskizze",
  "kz": "Wireframes",
  "k": "Skizzen einer Oberfläche, die Aufbau, Inhalte und Bedienung zeigen, bevor sie programmiert wird.",
  "aufwand": "2 bis 8 Stunden",
  "ab": [
   "Aufgabe und wichtigste Szenarien klären",
   "Aufbau pro Bildschirm skizzieren",
   "Bildschirme über Navigation verbinden",
   "Mit Nutzern durchspielen",
   "Rückmeldungen einarbeiten und Anforderungen ergänzen"
  ],
  "re": [
   "Erst Struktur, dann Gestaltung",
   "Echte Inhalte statt Platzhaltertext",
   "Wichtigstes zuerst und gross",
   "Skizze ist Diskussionsgrundlage, keine Spezifikation"
  ],
  "bsp": {
   "t": "Tourenübersicht",
   "x": "Bildschirm mit Wochenansicht: links Fahrzeuge, oben Tage, Touren als Balken. Konflikt wird rot markiert, ein Klick öffnet Details. Aus dem Test: Die Anzeige der Fahrerin fehlt, sie wird ergänzt."
  },
  "zw": "Wireframes zeigen die Struktur einer Seite oder eines Bildschirms ohne Gestaltung: wo steht welcher Inhalt, welche Bedienelemente gibt es, wie führt man durch eine Aufgabe. Mockups ergänzen Farbe und Gestaltung. Beide machen Anforderungen sichtbar und schnell diskutierbar.",
  "wa": [
   "Wenn Anforderungen an eine Oberfläche geklärt werden",
   "Wenn Fachbereich und Entwicklung dasselbe Bild brauchen",
   "Wenn Bedienung früh getestet werden soll"
  ],
  "wn": [
   "Bei Anforderungen ohne Oberfläche",
   "Wenn die Gestaltung schon feststeht",
   "Wenn Wireframes den Platz von Anforderungen einnehmen sollen"
  ],
  "vb": [
   "Aufgaben der Nutzer als Szenarien festhalten",
   "Werkzeug und Detailgrad wählen (Papier, Balsamiq, Figma)",
   "Bestehende Gestaltungsvorgaben klären",
   "Personen für Rückmeldung einladen"
  ],
  "nr": "S-21",
  "kt": "Aufbau und Bedienung eines Bildschirms skizzieren, bevor programmiert wird, und mit Nutzern prüfen.",
  "ks": [
   "Aufgaben klären",
   "Bildschirm skizzieren",
   "Navigation verbinden",
   "Mit Nutzern durchspielen",
   "Rückmeldung einarbeiten"
  ],
  "gw": [
   "Anforderungen an eine Oberfläche",
   "Alle brauchen dasselbe Bild",
   "Bedienung früh getestet wird"
  ],
  "rg": [
   "Erst Struktur, dann Gestaltung",
   "Echte Inhalte statt Platzhalter",
   "Skizze ist keine Spezifikation"
  ],
  "vk": [
   "Aufgaben der Nutzer klären",
   "Werkzeug und Detailgrad wählen"
  ],
  "bn": "Es gibt keine Oberfläche oder sie steht fest",
  "pr": "Beginnen Sie auf Papier oder in einem einfachen Werkzeug: grobe Skizzen laden zu Korrekturen ein, hübsche Mockups zu Zustimmung. Halten Sie Entscheidungen, die aus den Skizzen entstehen, als Anforderungen fest, zum Beispiel als Akzeptanzkriterien, damit sie nicht allein im Bild stecken.",
  "em": "Vorher liefern Persona, Szenarien und Customer Journey die Aufgaben. Danach prüfen Sie mit Usability-Test oder Prototyp. Für Klick-Abläufe nutzen Sie Prototyping.",
  "qu": [
   "Garrett, J. J.: The Elements of User Experience (New Riders, 2. Auflage 2010)",
   "Krug, S.: Don't Make Me Think (New Riders, 3. Auflage 2014)"
  ],
  "io": {
   "lf": [
    "Nutzerinnen und Nutzer",
    "UX-Design",
    "Fachbereich"
   ],
   "in": [
    {
     "t": "Nutzerprofil",
     "to": "persona",
     "v": "geliefert von"
    },
    {
     "t": "Anforderungen",
     "to": "user-stories",
     "v": "geliefert von"
    }
   ],
   "out": [
    {
     "t": "Wireframes pro Bildschirm"
    },
    {
     "t": "Klickbare Version",
     "to": "prototyping",
     "v": "weitergeführt in"
    },
    {
     "t": "Ergänzungen an Kriterien",
     "to": "akzeptanzkriterien",
     "v": "übernommen in"
    }
   ],
   "ko": [
    "Entwicklungsteam",
    "Auftraggeber",
    "Test"
   ]
  },
  "li": [
   [
    "persona",
    "vorher",
    "Für wen wird gestaltet?"
   ],
   [
    "user-stories",
    "vorher",
    "Welche Aufgaben sind zu lösen?"
   ],
   [
    "prototyping",
    "danach",
    "Skizzen werden klickbar."
   ],
   [
    "usability-test",
    "danach",
    "Die Bedienung wird geprüft."
   ],
   [
    "akzeptanzkriterien",
    "ergaenzt",
    "Entscheidungen werden als Kriterien festgehalten."
   ]
  ],
  "tools": [
   "Figma",
   "Balsamiq"
  ],
  "s": "entwurf",
  "sb": [
   "Reservieren am Handy, grau in grau.",
   "d",
   [
    "Samstag, 14. Dezember",
    "#Mia, 128 cm, Schuh 21",
    "#Leo, 141 cm, Schuh 23",
    "+ Person hinzufügen",
    "Abholen: 08:00  08:15  [08:30]",
    "[Reservieren]"
   ],
   "Ohne Farben und Bilder spricht man über Reihenfolge und Inhalt statt über Blautöne."
  ]
 },
 {
  "id": "moscow",
  "n": "MoSCoW-Priorisierung",
  "c": "prio",
  "f": "methode",
  "m": "beide",
  "ph": "bewerten",
  "t": "Priorisierung",
  "kz": "MoSCoW",
  "k": "Einteilung von Anforderungen in Must, Should, Could und Won't (diesmal nicht). Einfach und im Workshop schnell anwendbar.",
  "aufwand": "1 bis 2 Stunden",
  "ab": [
   "Zeitrahmen und Ziel klären",
   "Jede Anforderung einer Klasse zuordnen",
   "Must-Haves auf Notwendigkeit prüfen",
   "Won't bewusst festhalten",
   "Ergebnis mit Stakeholdern abstimmen"
  ],
  "re": [
   "Must heisst: ohne geht das Release nicht live",
   "Must-Anteil bei höchstens 60 % des Aufwands halten",
   "Won't gilt nur für diesen Zeitraum"
  ],
  "bsp": {
   "t": "Release 1",
   "x": "Must: Tour anlegen, Fahrzeugkonflikt prüfen. Should: Ersatzfahrer-Vorschlag. Could: Karte. Won't: Mobile Offline-Modus."
  },
  "zw": "MoSCoW teilt Anforderungen in vier Klassen: Must (muss), Should (soll), Could (kann), Won't (diesmal nicht). Die Technik schafft ohne Rechnen eine gemeinsame Sicht auf das Wichtige und macht sichtbar, was bewusst nicht Teil des Releases ist.",
  "wa": [
   "Bei fester Frist oder festem Budget und mehr Wünschen als Kapazität",
   "Im Workshop mit Beteiligten, die schnell entscheiden müssen",
   "Zur Umfangsabgrenzung eines Releases"
  ],
  "wn": [
   "Wenn fast alles als Must gilt: dann feiner mit WSJF",
   "Wenn Wert und Aufwand genau verglichen werden sollen",
   "Bei sehr vielen Einträgen ohne Vorsortierung"
  ],
  "vb": [
   "Anforderungsliste mit kurzer Beschreibung bereitlegen",
   "Zeitrahmen und Ziel des Releases klären",
   "Entscheider und Fachvertreter einladen",
   "Karten oder digitale Tafel mit vier Spalten",
   "1 bis 2 Stunden einplanen"
  ],
  "nr": "B-01",
  "kt": "Anforderungen in Must, Should, Could, Won't einteilen: Wichtiges zuerst.",
  "ks": [
   "Zeitrahmen und Ziel klären",
   "Jede Anforderung einordnen",
   "Must auf Notwendigkeit prüfen",
   "Won't bewusst festhalten",
   "Mit Stakeholdern abstimmen"
  ],
  "gw": [
   "Feste Frist, mehr Wünsche als Platz",
   "Schnelle Entscheide im Workshop",
   "Zur Umfangsabgrenzung eines Releases"
  ],
  "rg": [
   "Must heisst: ohne geht das Release nicht live",
   "Must-Anteil bei höchstens 60 % des Aufwands halten",
   "Won't gilt nur für diesen Zeitraum"
  ],
  "vk": [
   "Anforderungsliste bereitlegen",
   "Zeitrahmen und Ziel klären"
  ],
  "bn": "Fast alles ist Must: dann WSJF",
  "pr": "Streiten Sie zuerst über die Definition von Must: Ohne dieses Merkmal geht das Release nicht live, ist rechtswidrig oder unsicher. Als Faustregel höchstens 60 Prozent des Aufwands als Must, der Rest ist Puffer. Won't ist eine Entscheidung, keine Ablage: Halten Sie fest, dass es nur für diesen Zeitraum gilt. Ein Gespräch über Grenzfälle ist wertvoller als die Einteilung selbst.",
  "em": "Vorher sammelt ein Workshop die Anforderungen. Danach übernehmen Sie die Reihenfolge ins Backlog. Bei Zweifeln kann Kano oder WSJF eine zweite Meinung liefern.",
  "qu": [
   "Clegg, D., Barker, R.: Case Method Fast-Track: A RAD Approach (Addison-Wesley, 1994)",
   "DSDM Consortium: The DSDM Agile Project Framework (Agile Business Consortium)",
   "IIBA: BABOK Guide, Version 3 (2015), Technik «Prioritization»"
  ],
  "io": {
   "lf": [
    "Fachbereich und Stakeholder",
    "Product Owner"
   ],
   "in": [
    {
     "t": "Anforderungsliste",
     "to": "workshop",
     "v": "geliefert von"
    },
    {
     "t": "Ziel und Zeitrahmen des Releases"
    },
    {
     "t": "Aufwandsschätzung",
     "to": "story-points",
     "v": "ergänzt durch"
    }
   ],
   "out": [
    {
     "t": "Einteilung in Must, Should, Could, Won't"
    },
    {
     "t": "Reihenfolge",
     "to": "product-backlog",
     "v": "übernommen in"
    },
    {
     "t": "Umfang des Releases",
     "to": "roadmap",
     "v": "genutzt in"
    }
   ],
   "ko": [
    "Product Owner",
    "Entwicklungsteam",
    "Auftraggeber"
   ]
  },
  "li": [
   [
    "workshop",
    "vorher",
    "Im Workshop gemeinsam einordnen."
   ],
   [
    "kano",
    "alternative",
    "Kano fragt direkt nach Nutzerzufriedenheit."
   ],
   [
    "wsjf",
    "alternative",
    "WSJF rechnet Wert gegen Aufwand."
   ],
   [
    "product-backlog",
    "danach",
    "Reihenfolge im Backlog übernehmen."
   ],
   [
    "value-vs-effort",
    "alternative",
    "Die Matrix zeigt auch den Aufwand, MoSCoW nur die Notwendigkeit."
   ],
   [
    "konfliktloesung",
    "alternative",
    "Hilft, wenn zwei Seiten um dasselbe Must streiten."
   ]
  ],
  "tools": [
   "Miro",
   "Excel",
   "Jira-Label"
  ],
  "s": "entwurf",
  "vis": "moscow",
  "sb": [
   "Zwölf Wochen bis zum Saisonstart.",
   "f",
   [
    [
     "Must",
     "Reservieren, Grössen, Rüstliste"
    ],
    [
     "Should",
     "Zeitfenster wählen"
    ],
    [
     "Could",
     "Grössen vom letzten Jahr übernehmen"
    ],
    [
     "Won’t",
     "Online bezahlen, diese Saison"
    ]
   ],
   "Das Bezahlen liegt draussen, weil Gäste ohnehin zur Bindungsprüfung kommen müssen."
  ]
 },
 {
  "id": "kano",
  "n": "Kano-Modell",
  "c": "prio",
  "f": "methode",
  "m": "beide",
  "ph": "bewerten",
  "t": "Priorisierung",
  "kz": "Kano",
  "k": "Ordnet Merkmale nach Wirkung auf die Zufriedenheit ein: Basis-, Leistungs- und Begeisterungsfaktoren.",
  "aufwand": "2 bis 4 Stunden mit Umfrage",
  "ab": [
   "Merkmale auswählen",
   "Je Merkmal zwei Fragen stellen (funktional / dysfunktional)",
   "Antworten in Kano-Tabelle auswerten",
   "Merkmale den Kategorien zuordnen",
   "Entscheidung ableiten"
  ],
  "re": [
   "Basisfaktoren sind Pflicht, sorgen aber nicht für Begeisterung",
   "Begeisterungsfaktoren werden mit der Zeit zu Basisfaktoren",
   "Befragung mit echten Nutzern"
  ],
  "bsp": {
   "t": "Kundenportal",
   "x": "Basis: Login. Leistung: Suchgeschwindigkeit. Begeisterung: automatische Terminvorschläge."
  },
  "zw": "Das Kano-Modell ordnet Merkmale danach, wie sie die Zufriedenheit beeinflussen: Basismerkmale werden erwartet, Leistungsmerkmale steigern linear, Begeisterungsmerkmale überraschen. Es zeigt, wo Aufwand sich lohnt und was nur Pflicht ist.",
  "wa": [
   "Bei Produkten für viele Nutzer mit freier Wahl",
   "Wenn Features nach Wirkung auf Zufriedenheit sortiert werden sollen",
   "Wenn der Verdacht besteht, dass Teile zu viel Aufmerksamkeit bekommen"
  ],
  "wn": [
   "Bei internen Pflichtsystemen ohne Wahlmöglichkeit",
   "Wenn keine Befragung möglich ist",
   "Wenn Merkmale technisch gebunden sind"
  ],
  "vb": [
   "Liste der Merkmale zusammenstellen",
   "Fragenpaar je Merkmal formulieren: funktional (wenn vorhanden) und dysfunktional (wenn nicht vorhanden)",
   "Stichprobe der Zielgruppe befragen",
   "Auswertungstabelle vorbereiten"
  ],
  "nr": "B-02",
  "kt": "Merkmale nach Wirkung auf die Zufriedenheit ordnen: Basis, Leistung, Begeisterung.",
  "ks": [
   "Merkmale auflisten",
   "Pro Merkmal zwei Fragen stellen",
   "Zielgruppe befragen",
   "Antworten auswerten",
   "Einordnen, später wiederholen"
  ],
  "gw": [
   "Viele Nutzer mit freier Wahl",
   "Features nach Wirkung sortieren",
   "Wenn Teile zu viel Aufmerksamkeit bekommen"
  ],
  "rg": [
   "Basisfaktoren sind Pflicht, sorgen aber nicht für Begeisterung",
   "Begeisterungsfaktoren werden mit der Zeit zu Basisfaktoren",
   "Befragung mit echten Nutzern"
  ],
  "vk": [
   "Fragenpaare je Merkmal formulieren",
   "Stichprobe der Zielgruppe befragen"
  ],
  "bn": "Interne Pflichtsysteme ohne Wahl",
  "pr": "Je Merkmal stellen Sie zwei Fragen und lassen aus den Antworten ablesen, ob es erwartet, linear oder begeisternd ist. Begeisterungsmerkmale von heute sind morgen Basis. Wiederholen Sie die Erhebung deshalb von Zeit zu Zeit. Mit mindestens 15 bis 20 Befragten je Zielgruppe sind Muster erkennbar.",
  "em": "Vorher helfen Personas, die richtigen Befragten zu wählen. Danach ordnen Sie die Merkmale im Backlog ein. Basismerkmale sind Pflicht und gehören zu den Qualitätsanforderungen.",
  "qu": [
   "Kano, N. u. a.: Attractive Quality and Must-be Quality (Journal of the Japanese Society for Quality Control 14(2), 1984)",
   "Berger, C. u. a.: Kano's Methods for Understanding Customer-defined Quality (Center for Quality of Management Journal 2(4), 1993)",
   "Pichler, R.: Agile Product Management with Scrum (Addison-Wesley, 2010)"
  ],
  "io": {
   "lf": [
    "Zielgruppe der Befragung",
    "Product Owner"
   ],
   "in": [
    {
     "t": "Zielgruppenprofile",
     "to": "persona",
     "v": "geliefert von"
    },
    {
     "t": "Merkmalsliste"
    },
    {
     "t": "Befragungsdaten",
     "to": "fragebogen",
     "v": "geliefert von"
    }
   ],
   "out": [
    {
     "t": "Einteilung in Basis-, Leistungs- und Begeisterungsmerkmale"
    },
    {
     "t": "Qualitätsmerkmale",
     "to": "nfr",
     "v": "genutzt in"
    },
    {
     "t": "Reihenfolge der Merkmale",
     "to": "product-backlog",
     "v": "übernommen in"
    }
   ],
   "ko": [
    "Product Owner",
    "UX-Design",
    "Management"
   ]
  },
  "li": [
   [
    "moscow",
    "alternative",
    "MoSCoW ist schneller, aber ohne Nutzerdaten."
   ],
   [
    "persona",
    "vorher",
    "Personas als Befragungsgruppe."
   ],
   [
    "nfr",
    "ergaenzt",
    "Basisfaktoren sind oft Qualitätsanforderungen."
   ],
   [
    "product-backlog",
    "danach",
    "Ergebnis fliesst in die Reihenfolge."
   ]
  ],
  "tools": [
   "Umfrage-Tool",
   "Excel"
  ],
  "s": "entwurf",
  "vis": "kano",
  "sb": [
   "Was erwarten Familien, was begeistert sie?",
   "t",
   [
    [
     "Merkmal",
     "Art",
     "Folge"
    ],
    [
     "Ski sind bereit",
     "Basis",
     "fehlt es, kommen sie nie wieder"
    ],
    [
     "Kurze Wartezeit",
     "Leistung",
     "je kürzer, desto besser"
    ],
    [
     "Name steht auf dem Ski",
     "!Begeisterung",
     "erzählen sie weiter"
    ],
    [
     "Schneebericht",
     "egal",
     "weglassen"
    ]
   ],
   "Der Name auf dem Ski kostet fast nichts und begeistert Kinder."
  ]
 },
 {
  "id": "wsjf",
  "n": "WSJF (Weighted Shortest Job First)",
  "c": "prio",
  "f": "methode",
  "m": "agil",
  "ph": "bewerten",
  "t": "Priorisierung",
  "kz": "WSJF",
  "k": "Rechnet die Kosten der Verzögerung gegen die Dauer. Höchster Wert pro Aufwand kommt zuerst.",
  "aufwand": "1 Stunde",
  "ab": [
   "Kosten der Verzögerung bestimmen (Nutzerwert, Zeitkritikalität, Risikoreduktion)",
   "Aufwand schätzen",
   "WSJF = Kosten der Verzögerung / Aufwand",
   "Nach Ergebnis sortieren",
   "Regelmässig neu berechnen"
  ],
  "re": [
   "Alle Faktoren relativ bewerten (z. B. Fibonacci)",
   "Im Team bewerten, nicht allein",
   "Das Ergebnis ist Diskussionsgrundlage"
  ],
  "bsp": {
   "t": "Zwei Features",
   "x": "Feature A: Delay 13, Aufwand 5 → 2.6. Feature B: Delay 8, Aufwand 2 → 4.0. B kommt zuerst."
  },
  "zw": "WSJF (Weighted Shortest Job First) priorisiert nach dem Verhältnis von Verzögerungskosten zu Aufwand: Was pro Aufwand am meisten Wert bringt und am dringendsten ist, kommt zuerst. Die Zahl macht Entscheidungen vergleichbar und nachvollziehbar.",
  "wa": [
   "Wenn viele Anfragen um knappe Kapazität konkurrieren",
   "Wenn Dringlichkeit und Wert transparent begründet werden sollen",
   "In skalierten agilen Umgebungen"
  ],
  "wn": [
   "Wenn die Zahlen nur Scheingenauigkeit liefern: nehmen Sie relative Schätzungen ernst, aber nicht wörtlich",
   "Bei sehr wenigen Einträgen",
   "Wenn Schätzungen fehlen"
  ],
  "vb": [
   "Liste der Kandidaten mit Aufwandsschätzung",
   "Skala für relative Bewertung wählen (zum Beispiel Fibonacci)",
   "Beteiligte aus Fachbereich und Entwicklung",
   "Tabelle mit den Spalten Geschäftswert, Zeitkritikalität, Risikominderung, Aufwand"
  ],
  "nr": "B-03",
  "kt": "Priorisieren nach Verzögerungskosten geteilt durch Aufwand. Was zuerst?",
  "ks": [
   "Kandidaten und Aufwand sammeln",
   "Wert, Dringlichkeit, Risiko bewerten",
   "Summe durch Aufwand teilen",
   "Rangliste bilden",
   "Ausreisser besprechen"
  ],
  "gw": [
   "Viele Anfragen, knappe Kapazität",
   "Wert und Dringlichkeit begründen",
   "In skalierten agilen Umgebungen"
  ],
  "rg": [
   "Alle Faktoren relativ bewerten (z. B. Fibonacci)",
   "Im Team bewerten, nicht allein",
   "Das Ergebnis ist Diskussionsgrundlage"
  ],
  "vk": [
   "Kandidaten mit Aufwand schätzen",
   "Relative Skala wählen"
  ],
  "bn": "Die Zahlen liefern nur Scheingenauigkeit",
  "pr": "Verzögerungskosten setzen sich zusammen aus Geschäftswert, Zeitkritikalität und Risikominderung. Teilen Sie die Summe durch den Aufwand. Bewerten Sie relativ: Zuerst den kleinsten Eintrag je Spalte bestimmen und alle anderen dagegen. Diskutieren Sie Ausreisser, das Gespräch ist wichtiger als die Nachkommastelle.",
  "em": "Vorher brauchen Sie Aufwandsschätzungen aus Planning Poker oder Story Points. Danach fliesst die Reihenfolge ins Backlog und die Roadmap. Als Alternative zu MoSCoW, wenn feinere Unterscheidung nötig ist.",
  "qu": [
   "Reinertsen, D.: The Principles of Product Development Flow (Celeritas, 2009)",
   "Scaled Agile, Inc.: SAFe – WSJF (framework.scaledagile.com)",
   "Leffingwell, D.: Agile Software Requirements (Addison-Wesley, 2011)"
  ],
  "io": {
   "lf": [
    "Product Owner",
    "Fachbereich",
    "Entwicklungsteam"
   ],
   "in": [
    {
     "t": "Aufwandsschätzungen",
     "to": "story-points",
     "v": "geliefert von"
    },
    {
     "t": "Relative Schätzung",
     "to": "planning-poker",
     "v": "geliefert von"
    },
    {
     "t": "Risikoeinschätzung",
     "to": "risikoanalyse",
     "v": "ergänzt durch"
    }
   ],
   "out": [
    {
     "t": "Rangliste mit Kennzahl"
    },
    {
     "t": "Reihenfolge",
     "to": "product-backlog",
     "v": "übernommen in"
    },
    {
     "t": "Planungsgrundlage",
     "to": "roadmap",
     "v": "genutzt in"
    }
   ],
   "ko": [
    "Product Owner",
    "Management",
    "Entwicklungsteam"
   ]
  },
  "li": [
   [
    "story-points",
    "vorher",
    "Aufwand in Story Points einsetzen."
   ],
   [
    "planning-poker",
    "vorher",
    "Aufwand per Planning Poker schätzen."
   ],
   [
    "moscow",
    "alternative",
    "Einfacher, aber ohne Rechnung."
   ],
   [
    "product-backlog",
    "danach",
    "Reihenfolge ins Backlog."
   ],
   [
    "cost-of-delay",
    "alternative",
    "CD3 rechnet mit Franken statt mit relativen Punkten."
   ]
  ],
  "tools": [
   "Excel",
   "Jira (WSJF-Feld)"
  ],
  "s": "entwurf",
  "sb": [
   "Drei Vorhaben, ein Team.",
   "t",
   [
    [
     "Vorhaben",
     "Wert + Dringlichkeit + Risiko",
     "Grösse",
     "WSJF"
    ],
    [
     "Grössen vorab",
     "8 + 13 + 5 = 26",
     "5",
     "!5,2"
    ],
    [
     "Zeitfenster",
     "5 + 8 + 2 = 15",
     "3",
     "5,0"
    ],
    [
     "Online bezahlen",
     "5 + 3 + 8 = 16",
     "8",
     "2,0"
    ]
   ],
   "Das Bezahlen wirkt wichtig, ist aber gross und kann warten."
  ]
 },
 {
  "id": "planning-poker",
  "n": "Planning Poker",
  "c": "prio",
  "f": "methode",
  "m": "agil",
  "ph": "bewerten",
  "t": "Schätzung",
  "kz": "Planning Poker",
  "k": "Teambasierte Schätzmethode: Alle zeigen gleichzeitig eine Karte mit ihrer Schätzung. Abweichungen werden besprochen.",
  "aufwand": "2 bis 5 Min. pro Story",
  "ab": [
   "Product Owner stellt die Story vor",
   "Fragen klären",
   "Alle wählen verdeckt eine Karte",
   "Gleichzeitig aufdecken",
   "Höchste und niedrigste Schätzung begründen, neu schätzen bis Einigung"
  ],
  "re": [
   "Skala: 1, 2, 3, 5, 8, 13, 21 (Fibonacci)",
   "Niemand beeinflusst vor dem Aufdecken",
   "Schätzen tut das Team, das umsetzt",
   "Kein Durchschnitt, sondern Einigung"
  ],
  "bsp": {
   "t": "Story «Warnung bei Doppelbelegung»",
   "x": "Schätzungen: 3, 5, 5, 13. Entwickler mit 13 verweist auf fehlende Fahrzeug-Schnittstelle. Nach Klärung: alle 5."
  },
  "zw": "Beim Planning Poker schätzt das Team den Aufwand von Stories, indem alle gleichzeitig eine Karte mit einer Schätzung aufdecken. Abweichungen werden besprochen, bis ein gemeinsames Verständnis besteht. Das verhindert Ankereffekte und bindet das ganze Team ein.",
  "wa": [
   "Im Refinement, bevor Stories in den Sprint kommen",
   "Wenn das Team seine Kapazität einschätzen soll",
   "Wenn Meinungen über den Aufwand auseinandergehen"
  ],
  "wn": [
   "Wenn Stories noch unklar sind: zuerst klären",
   "Bei sehr vielen kleinen Einträgen: Gruppieren oder Kleidergrössen verwenden",
   "Wenn Schätzungen für Leistungsbeurteilung missbraucht werden"
  ],
  "vb": [
   "Stories mit Beschreibung und Kriterien vorbereiten",
   "Referenzstory festlegen, an der verglichen wird",
   "Karten (Fibonacci: 1, 2, 3, 5, 8, 13) oder App bereitstellen",
   "Team komplett versammeln, Moderation bestimmen"
  ],
  "nr": "B-04",
  "kt": "Das Team schätzt gleichzeitig mit Karten, Abweichungen werden besprochen.",
  "ks": [
   "Story kurz erklären",
   "Alle legen verdeckt eine Karte",
   "Gleichzeitig aufdecken",
   "Höchste und tiefste begründen",
   "Neu schätzen bis Einigung"
  ],
  "gw": [
   "Im Refinement, vor dem Sprint",
   "Meinungen zum Aufwand gehen auseinander",
   "Wenn das Team Kapazität einschätzen soll"
  ],
  "rg": [
   "Skala: 1, 2, 3, 5, 8, 13, 21 (Fibonacci)",
   "Niemand beeinflusst vor dem Aufdecken",
   "Schätzen tut das Team, das umsetzt"
  ],
  "vk": [
   "Stories mit Kriterien vorbereiten",
   "Referenzstory und Karten bereit"
  ],
  "bn": "Stories sind unklar: erst klären",
  "pr": "Die Story wird kurz erklärt, dann legen alle verdeckt eine Karte und decken gleichzeitig auf. Die höchste und die niedrigste Schätzung begründen ihre Sicht, danach wird neu geschätzt. Meist genügen zwei bis drei Runden. Geht es nicht, ist die Story nicht verstanden oder zu gross: Zurück ins Splitting.",
  "em": "Vorher müssen Stories verstanden und annähernd gleich gross sein, etwa nach Story Splitting. Danach sind die Schätzungen Story Points und fliessen ins Backlog. Sie sind Grundlage für WSJF und für die Sprintplanung.",
  "qu": [
   "Grenning, J.: Planning Poker or How to Avoid Analysis Paralysis while Release Planning (2002)",
   "Cohn, M.: Agile Estimating and Planning (Prentice Hall, 2005)",
   "Schwaber, K., Sutherland, J.: The Scrum Guide (scrumguides.org, 2020)"
  ],
  "io": {
   "lf": [
    "Entwicklungsteam",
    "Product Owner für Rückfragen"
   ],
   "in": [
    {
     "t": "Stories mit Kriterien",
     "to": "user-stories",
     "v": "geliefert von"
    },
    {
     "t": "Kleine Teile",
     "to": "story-splitting",
     "v": "geliefert von"
    },
    {
     "t": "Referenzstory"
    }
   ],
   "out": [
    {
     "t": "Schätzwerte je Story",
     "to": "story-points",
     "v": "festgehalten als"
    },
    {
     "t": "Gemeinsames Verständnis"
    },
    {
     "t": "Unklare Stories zur Klärung",
     "to": "refinement",
     "v": "zurückgegeben an"
    }
   ],
   "ko": [
    "Product Owner",
    "Scrum Master",
    "Entwicklungsteam"
   ]
  },
  "li": [
   [
    "user-stories",
    "vorher",
    "Geschätzt werden Stories."
   ],
   [
    "story-points",
    "danach",
    "Das Ergebnis sind Story Points."
   ],
   [
    "refinement",
    "ergaenzt",
    "Findet oft im Refinement statt."
   ],
   [
    "product-backlog",
    "danach",
    "Schätzung im Backlog festhalten."
   ]
  ],
  "tools": [
   "Karten",
   "Planning-Poker-App",
   "Jira-Plugin"
  ],
  "s": "entwurf",
  "vis": "poker",
  "sb": [
   "«Reservation absagen», erste Runde.",
   "r",
   [
    [
     "Aline",
     20,
     "3"
    ],
    [
     "Marco",
     20,
     "3"
    ],
    [
     "Deniz",
     85,
     "13"
    ],
    [
     "Zweite Runde, alle",
     50,
     "8"
    ]
   ],
   "Deniz dachte an die Rückzahlung. Darüber hatte niemand gesprochen."
  ]
 },
 {
  "id": "story-points",
  "n": "Story Points",
  "c": "prio",
  "f": "methode",
  "m": "agil",
  "ph": "bewerten",
  "t": "Schätzeinheit",
  "kz": "Story Points",
  "k": "Relative Einheit für Grösse und Komplexität einer Story, unabhängig von Stunden. Mit der Velocity wird planbar.",
  "aufwand": "Laufend",
  "ab": [
   "Referenzstory festlegen (z. B. 3 Punkte)",
   "Neue Stories relativ dazu schätzen",
   "Fertige Punkte pro Sprint zählen (Velocity)",
   "Velocity mitteln",
   "Release mit Velocity planen"
  ],
  "re": [
   "Punkte gelten nur innerhalb eines Teams",
   "Nicht in Stunden umrechnen",
   "Nur fertige Stories zählen",
   "Nicht als Leistungsmessung nutzen"
  ],
  "bsp": {
   "t": "Velocity",
   "x": "Letzte drei Sprints: 21, 24, 18 Punkte → Velocity 21. Backlog mit 84 Punkten braucht etwa 4 Sprints."
  },
  "zw": "Story Points messen den relativen Aufwand einer Story, einschliesslich Umfang, Komplexität und Unsicherheit, nicht Stunden. Mit der Zeit zeigt die Velocity, wie viele Punkte das Team pro Sprint schafft, und erlaubt Prognosen.",
  "wa": [
   "Wenn das Team in Sprints arbeitet und Prognosen braucht",
   "Wenn Stundenschätzungen trügerisch genau wirken",
   "Wenn die Planung auf Erfahrung des Teams beruhen soll"
  ],
  "wn": [
   "Wenn Kunden Festpreis nach Stunden verlangen",
   "Bei sehr wenigen Daten zu Beginn, die Prognose bleibt dann grob",
   "Wenn Punkte zwischen Teams verglichen werden: sie sind teamspezifisch"
  ],
  "vb": [
   "Referenzstories festlegen, zum Beispiel eine kleine mit 2 und eine mittlere mit 5 Punkten",
   "Skala vereinbaren (Fibonacci)",
   "Werkzeug für Velocity und Burndown wählen",
   "Team in die Bedeutung der Punkte einführen"
  ],
  "nr": "B-05",
  "kt": "Relativer Aufwand einer Story statt Stunden. Die Velocity zeigt die Teamleistung.",
  "ks": [
   "Referenzstories festlegen",
   "Skala vereinbaren",
   "Stories relativ vergleichen",
   "Velocity der letzten Sprints",
   "Nie in Stunden umrechnen"
  ],
  "gw": [
   "Sprints und Prognosen sind nötig",
   "Stundenschätzungen täuschen Genauigkeit vor",
   "Wenn Planung auf Teamerfahrung beruhen soll"
  ],
  "rg": [
   "Punkte gelten nur innerhalb eines Teams",
   "Nicht in Stunden umrechnen",
   "Nur fertige Stories zählen"
  ],
  "vk": [
   "Referenzstories festlegen",
   "Skala vereinbaren, Velocity führen"
  ],
  "bn": "Kunde verlangt Festpreis nach Stunden",
  "pr": "Punkte sind relativ: Eine 8 ist ungefähr viermal so viel wie eine 2. Sie gehören dem Team, andere nutzen sie nicht als Leistungsmass. Die Velocity ist der Durchschnitt der letzten drei bis fünf Sprints. Rechnen Sie nicht auf Stunden um, das zerstört den Nutzen.",
  "em": "Vorher schätzt das Team mit Planning Poker. Danach nutzen Sie die Punkte im Backlog und in der Sprintplanung und als Aufwand für WSJF.",
  "qu": [
   "Cohn, M.: Agile Estimating and Planning (Prentice Hall, 2005)",
   "Beck, K., Fowler, M.: Planning Extreme Programming (Addison-Wesley, 2001)",
   "Schwaber, K., Sutherland, J.: The Scrum Guide (scrumguides.org, 2020)"
  ],
  "io": {
   "lf": [
    "Entwicklungsteam",
    "Product Owner"
   ],
   "in": [
    {
     "t": "Schätzrunde",
     "to": "planning-poker",
     "v": "geliefert von"
    },
    {
     "t": "Stories",
     "to": "user-stories",
     "v": "geliefert von"
    },
    {
     "t": "Referenzstories"
    }
   ],
   "out": [
    {
     "t": "Punkte je Story"
    },
    {
     "t": "Velocity des Teams"
    },
    {
     "t": "Aufwand im Backlog",
     "to": "product-backlog",
     "v": "hinterlegt in"
    },
    {
     "t": "Aufwandsnenner",
     "to": "wsjf",
     "v": "genutzt in"
    }
   ],
   "ko": [
    "Product Owner",
    "Sprint Planning",
    "Management"
   ]
  },
  "li": [
   [
    "planning-poker",
    "vorher",
    "Punkte werden im Planning Poker bestimmt."
   ],
   [
    "user-stories",
    "vorher",
    "Punkte hängen an Stories."
   ],
   [
    "product-backlog",
    "danach",
    "Backlog mit Punkten bewerten."
   ],
   [
    "wsjf",
    "danach",
    "Aufwandsteil von WSJF."
   ],
   [
    "value-vs-effort",
    "danach",
    "Die Punkte liefern die Aufwandsachse."
   ],
   [
    "cost-of-delay",
    "danach",
    "Die Grösse ist der Teiler bei CD3."
   ]
  ],
  "tools": [
   "Jira",
   "Azure DevOps",
   "Burndown-Chart"
  ],
  "s": "entwurf",
  "sb": [
   "Alles im Vergleich zur Referenz.",
   "r",
   [
    [
     "Grösse ändern (Referenz)",
     15,
     "2"
    ],
    [
     "Rüstliste drucken",
     25,
     "3"
    ],
    [
     "Reservieren für eine Person",
     38,
     "5"
    ],
    [
     "Zeitfenster mit Bestand",
     62,
     "8"
    ]
   ],
   "Niemand sagt Stunden. Alle vergleichen mit derselben kleinen Story."
  ]
 },
 {
  "id": "risikoanalyse",
  "n": "Risikoanalyse",
  "c": "prio",
  "f": "methode",
  "m": "beide",
  "ph": "bewerten",
  "t": "Analyse",
  "kz": "Risiken",
  "k": "Erfasst mögliche Risiken, bewertet Eintrittswahrscheinlichkeit und Auswirkung und legt Gegenmassnahmen fest.",
  "aufwand": "1 bis 2 Stunden",
  "ab": [
   "Risiken sammeln (Workshop, Checkliste)",
   "Wahrscheinlichkeit und Auswirkung bewerten (z. B. 1 bis 3)",
   "In der Risikomatrix einordnen",
   "Gegenmassnahmen und Verantwortliche festlegen",
   "Regelmässig überprüfen"
  ],
  "re": [
   "Jedes Risiko hat eine verantwortliche Person",
   "Gegenmassnahme oder bewusste Akzeptanz festhalten",
   "Hohe Risiken früh angehen"
  ],
  "bsp": {
   "t": "Risiko Schnittstelle ERP",
   "x": "Wahrscheinlichkeit 3, Auswirkung 3 → hohes Risiko. Massnahme: früh einen Prototyp der Schnittstelle bauen."
  },
  "zw": "Die Risikoanalyse identifiziert mögliche Ereignisse, die dem Vorhaben schaden, und bewertet sie nach Eintrittswahrscheinlichkeit und Auswirkung. Sie legt fest, welche Risiken zuerst behandelt werden, und macht Annahmen sichtbar.",
  "wa": [
   "Zu Beginn und bei grossen Änderungen",
   "Wenn das Vorhaben von Technik, Terminen oder Dritten abhängt",
   "Bei regulierten Bereichen"
  ],
  "wn": [
   "Wenn die Liste nie angeschaut wird",
   "Wenn Zahlen nur geraten sind und keine Entscheidung folgt"
  ],
  "vb": [
   "Risikokategorien festlegen: Fachlich, technisch, organisatorisch, rechtlich",
   "Teilnehmende mit unterschiedlichen Sichten einladen",
   "Bewertungsskalen für Wahrscheinlichkeit und Auswirkung vereinbaren",
   "Vorlage mit Risiko, Ursache, Wirkung, Massnahme, Verantwortliche"
  ],
  "nr": "B-06",
  "kt": "Mögliche Schäden finden, nach Wahrscheinlichkeit und Wirkung bewerten.",
  "ks": [
   "Risiken sammeln",
   "Als Wenn-dann-Satz formulieren",
   "Wahrscheinlichkeit und Wirkung",
   "Massnahme und Eigner",
   "Regelmässig überprüfen"
  ],
  "gw": [
   "Zu Beginn und bei grossen Änderungen",
   "Abhängig von Technik, Terminen, Dritten",
   "In regulierten Bereichen"
  ],
  "rg": [
   "Jedes Risiko hat eine verantwortliche Person",
   "Gegenmassnahme oder bewusste Akzeptanz festhalten",
   "Hohe Risiken früh angehen"
  ],
  "vk": [
   "Kategorien und Skalen vereinbaren",
   "Verschiedene Sichten einladen"
  ],
  "bn": "Die Liste wird nie angeschaut",
  "pr": "Formulieren Sie Risiken als Ursache-Wirkung-Satz («Wenn der Partner spät liefert, verschiebt sich der Start»). Bewerten Sie in einer Matrix und konzentrieren Sie sich auf die obersten. Jede Massnahme hat eine verantwortliche Person und ein Datum. Prüfen Sie die Liste regelmässig, zum Beispiel in jedem Sprint.",
  "em": "Vorher liefern SWOT oder die 5-Whys-Analyse Kandidaten. Danach fliessen die Risiken in die Priorisierung (WSJF) und das Backlog, etwa als Spike-Stories.",
  "qu": [
   "ISO 31000:2018, Risk management guidelines",
   "PMI: A Guide to the Project Management Body of Knowledge (PMBOK Guide), Risikomanagement",
   "IIBA: BABOK Guide, Version 3 (2015), Technik «Risk Analysis and Management»"
  ],
  "io": {
   "lf": [
    "Projektleitung",
    "Fachbereich",
    "Technik"
   ],
   "in": [
    {
     "t": "Lagebild",
     "to": "swot",
     "v": "geliefert von"
    },
    {
     "t": "Ursachen",
     "to": "five-whys",
     "v": "geliefert von"
    },
    {
     "t": "Erfahrungen aus ähnlichen Vorhaben"
    }
   ],
   "out": [
    {
     "t": "Risikoliste mit Bewertung und Massnahmen"
    },
    {
     "t": "Risikominderung als Wert",
     "to": "wsjf",
     "v": "genutzt in"
    },
    {
     "t": "Massnahmen als Einträge",
     "to": "product-backlog",
     "v": "aufgenommen in"
    }
   ],
   "ko": [
    "Projektleitung",
    "Product Owner",
    "Management"
   ]
  },
  "li": [
   [
    "swot",
    "vorher",
    "Bedrohungen aus der SWOT-Analyse aufnehmen."
   ],
   [
    "five-whys",
    "vorher",
    "Ursachen als Risiken erfassen."
   ],
   [
    "wsjf",
    "ergaenzt",
    "Risikoreduktion ist Teil von WSJF."
   ],
   [
    "product-backlog",
    "danach",
    "Risikoreiche Einträge früh einplanen."
   ],
   [
    "nfr",
    "ergaenzt",
    "Viele Risiken betreffen Qualität."
   ],
   [
    "change-management",
    "ergaenzt",
    "Änderungen verändern Risiken."
   ]
  ],
  "tools": [
   "Excel",
   "Miro"
  ],
  "s": "entwurf",
  "vis": "risiko",
  "sb": [
   "Was könnte den 12. Dezember verderben?",
   "t",
   [
    [
     "Risiko",
     "Wahrsch.",
     "Schaden",
     "Massnahme"
    ],
    [
     "Gäste messen falsch",
     "hoch",
     "mittel",
     "Messhilfe, Reservepaare"
    ],
    [
     "Kein Internet am Schalter",
     "mittel",
     "hoch",
     "!Liste um 17 Uhr drucken"
    ],
    [
     "Beni fällt aus",
     "tief",
     "hoch",
     "zweite Person einarbeiten"
    ]
   ],
   "Zu jedem Risiko gibt es eine Massnahme, die vor dem Start erledigt sein kann."
  ]
 },
 {
  "id": "dot-voting",
  "n": "Dot Voting",
  "c": "prio",
  "f": "methode",
  "m": "agil",
  "ph": "bewerten",
  "t": "Abstimmung",
  "kz": "Dot Voting",
  "k": "Alle verteilen eine begrenzte Zahl Klebepunkte auf die Optionen, die ihnen am wichtigsten sind.",
  "aufwand": "15 bis 30 Min.",
  "ab": [
   "Optionen vorstellen und Kriterium nennen",
   "Punkte pro Person festlegen",
   "Alle verteilen gleichzeitig ihre Punkte",
   "Punkte zählen und Rangliste bilden",
   "Ergebnis besprechen und Entscheid festhalten"
  ],
  "re": [
   "Alle stimmen gleichzeitig ab, nicht nacheinander",
   "Punkte sind knapp, damit gewählt werden muss",
   "Das Kriterium wird vor der Abstimmung genannt",
   "Das Ergebnis ist ein Impuls, kein Beschluss"
  ],
  "bsp": {
   "t": "Ideen aus der Retrospektive",
   "x": "Zwölf Verbesserungsideen, jede Person hat vier Punkte. Ergebnis: Automatische Fahrzeugwarnung 9 Punkte, Schulung 5, Neues Layout 2. Das Team nimmt die ersten zwei in den nächsten Sprint und lässt die übrigen im Backlog stehen."
  },
  "zw": "Beim Dot Voting verteilt jede Person eine begrenzte Zahl von Punkten auf die Optionen, die ihr am wichtigsten sind. Die Verteilung zeigt in Minuten, wo die Gruppe Schwerpunkte sieht. Die Technik ist schnell und einfach, liefert aber ein Stimmungsbild, keine fachliche Begründung.",
  "wa": [
   "Wenn aus vielen Ideen wenige ausgewählt werden sollen",
   "Wenn die Gruppe schnell ein Stimmungsbild braucht",
   "Nach einem Brainstorming oder einer Retrospektive"
  ],
  "wn": [
   "Wenn Wert und Aufwand genau verglichen werden müssen: dann WSJF oder RICE",
   "Wenn Entscheidungen fachlich oder rechtlich begründet sein müssen",
   "Wenn Meinungsführer die Abstimmung beeinflussen würden"
  ],
  "vb": [
   "Optionen als einzelne Karten oder Einträge vorbereiten",
   "Punkte oder digitale Stimmen bereitlegen",
   "Zahl der Punkte festlegen (etwa ein Drittel der Optionen)",
   "Frage für die Abstimmung formulieren",
   "Zeitbox von 5 bis 10 Minuten setzen"
  ],
  "nr": "B-07",
  "kt": "Alle verteilen wenige Punkte auf ihre Favoriten: schnelles Stimmungsbild, Schwerpunkte sichtbar.",
  "ks": [
   "Optionen und Kriterium vorstellen",
   "Punkte pro Person festlegen",
   "Alle verteilen gleichzeitig",
   "Punkte zählen, Rangliste bilden",
   "Ergebnis besprechen"
  ],
  "gw": [
   "Aus vielen Ideen wenige wählen",
   "Schnelles Stimmungsbild der Gruppe",
   "Nach Brainstorming oder Retrospektive"
  ],
  "rg": [
   "Alle stimmen gleichzeitig ab",
   "Punkte sind knapp",
   "Das Kriterium wird vorher genannt"
  ],
  "vk": [
   "Optionen als Karten vorbereiten",
   "Punktezahl festlegen"
  ],
  "bn": "Wert und Aufwand müssen genau verglichen werden",
  "pr": "Stimmen Sie gleichzeitig ab, sonst folgen alle den ersten Punkten. Nennen Sie das Kriterium vorher: «Was bringt dem Nutzer am meisten?» statt «Was gefällt?». Knappe Punkte erzwingen Entscheidungen, rund ein Drittel der Optionen ist ein guter Wert. Besprechen Sie auffällige Ausreisser, bevor Sie entscheiden, und halten Sie fest, wer entscheidet.",
  "em": "Vorher sammelt Brainstorming oder Workshop die Optionen. Danach legen Sie das Ergebnis im Backlog ab. Bei teuren Entscheidungen bietet sich WSJF oder RICE an.",
  "qu": [
   "Gray, D., Brown, S., Macanufo, J.: Gamestorming (O'Reilly, 2010)",
   "Diceman, J.: The Dotmocracy Handbook (2010)"
  ],
  "io": {
   "lf": [
    "Teilnehmende der Gruppe",
    "Moderation"
   ],
   "in": [
    {
     "t": "Optionen",
     "to": "brainstorming",
     "v": "geliefert von"
    },
    {
     "t": "Kriterium der Abstimmung"
    },
    {
     "t": "Optionen aus dem Backlog",
     "to": "product-backlog",
     "v": "geliefert von"
    }
   ],
   "out": [
    {
     "t": "Rangliste mit Punkten"
    },
    {
     "t": "Priorisierte Einträge",
     "to": "product-backlog",
     "v": "übernommen in"
    },
    {
     "t": "Auswahl für den nächsten Schritt",
     "to": "sprint-planning",
     "v": "genutzt in"
    }
   ],
   "ko": [
    "Product Owner",
    "Team",
    "Auftraggeber"
   ]
  },
  "li": [
   [
    "brainstorming",
    "vorher",
    "Brainstorming liefert die Optionen."
   ],
   [
    "product-backlog",
    "danach",
    "Die Rangliste ordnet das Backlog."
   ],
   [
    "moscow",
    "alternative",
    "MoSCoW ordnet in vier Klassen statt nach Punkten."
   ],
   [
    "wsjf",
    "alternative",
    "WSJF rechnet Wert und Aufwand."
   ],
   [
    "retrospektive",
    "ergaenzt",
    "In der Retrospektive wählt das Team Massnahmen aus."
   ]
  ],
  "tools": [
   "Miro",
   "Confluence"
  ],
  "s": "entwurf",
  "sb": [
   "Sechs Leute, je drei Punkte.",
   "r",
   [
    [
     "Grössen speichern",
     88,
     "7 Punkte"
    ],
    [
     "Schalter für Reservierte",
     75,
     "6 Punkte"
    ],
    [
     "Ski ins Hotel",
     38,
     "3 Punkte"
    ],
    [
     "Glühwein",
     25,
     "2 Punkte"
    ]
   ],
   "18 Punkte in fünf Minuten. Rita klebte als Letzte, damit niemand ihr folgt."
  ]
 },
 {
  "id": "rice",
  "n": "RICE-Scoring",
  "c": "prio",
  "f": "methode",
  "m": "agil",
  "ph": "bewerten",
  "t": "Bewertungsformel",
  "kz": "RICE",
  "k": "Bewertet Ideen mit Reichweite, Wirkung, Zuversicht und Aufwand zu einer vergleichbaren Zahl.",
  "aufwand": "1 bis 3 Stunden",
  "ab": [
   "Kandidaten und Zeitraum festlegen",
   "Reichweite schätzen",
   "Wirkung und Zuversicht bewerten",
   "Aufwand schätzen",
   "Wert berechnen und Rangliste prüfen"
  ],
  "re": [
   "Gleiche Skalen für alle Kandidaten",
   "Reichweite stützt sich auf Zahlen, nicht auf Gefühl",
   "Geringe Zuversicht senkt den Wert sichtbar",
   "Das Ergebnis ist Diskussionsgrundlage, kein Befehl"
  ],
  "bsp": {
   "t": "Vier Ideen",
   "x": "Reichweite pro Quartal, Wirkung 0,25 bis 3, Zuversicht in Prozent. Konfliktwarnung: 200 · 2 · 80 % : 2 = 160. Export-Funktion: 50 · 1 · 100 % : 1 = 50. Neues Layout: 400 · 0,5 · 50 % : 4 = 25. Das Team startet mit der Konfliktwarnung."
  },
  "zw": "RICE steht für Reach (Reichweite), Impact (Wirkung), Confidence (Zuversicht) und Effort (Aufwand). Der Wert ergibt sich als Reichweite mal Wirkung mal Zuversicht, geteilt durch den Aufwand. So lassen sich unterschiedliche Ideen mit einer gemeinsamen Formel vergleichen. Die Zuversicht macht Unsicherheit der Schätzung sichtbar.",
  "wa": [
   "Wenn viele Ideen um knappe Kapazität konkurrieren",
   "Wenn Nutzerzahlen oder Daten zur Reichweite vorliegen",
   "Wenn die Priorisierung gegenüber Stakeholdern nachvollziehbar sein soll"
  ],
  "wn": [
   "Wenn Zahlen nur geraten sind und niemand sie prüft",
   "Bei Pflichtthemen mit Frist oder Gesetz: dann MoSCoW",
   "Bei sehr wenigen Optionen, die ein Gespräch klärt"
  ],
  "vb": [
   "Liste der Kandidaten mit kurzer Beschreibung",
   "Zeitraum und Einheit für die Reichweite festlegen",
   "Skala für Wirkung vereinbaren (zum Beispiel 0,25 bis 3)",
   "Skala für Zuversicht festlegen (50, 80, 100 Prozent)",
   "Aufwand in Personenmonaten oder Punkten schätzen"
  ],
  "nr": "B-08",
  "kt": "Reichweite mal Wirkung mal Zuversicht, geteilt durch Aufwand: vergleichbare Zahl für jede Idee.",
  "ks": [
   "Kandidaten festlegen",
   "Reichweite schätzen",
   "Wirkung und Zuversicht bewerten",
   "Aufwand schätzen",
   "Wert berechnen, Rangliste prüfen"
  ],
  "gw": [
   "Viele Ideen, knappe Kapazität",
   "Nutzerzahlen liegen vor",
   "Die Reihenfolge soll begründbar sein"
  ],
  "rg": [
   "Gleiche Skalen für alle Kandidaten",
   "Reichweite stützt sich auf Zahlen",
   "Geringe Zuversicht senkt den Wert"
  ],
  "vk": [
   "Kandidaten und Zeitraum festlegen",
   "Skalen vereinbaren"
  ],
  "bn": "Zahlen sind nur geraten",
  "pr": "Der Nutzen liegt im Gespräch über die Annahmen, nicht in der Zahl. Lassen Sie die Zuversicht unbequem ehrlich sein: Wer wenig weiss, setzt 50 Prozent. Vergleichen Sie auffällige Ergebnisse mit dem Bauchgefühl, und fragen Sie bei Abweichung nach den Annahmen. Pflegen Sie die Tabelle regelmässig, sonst veraltet sie.",
  "em": "Vorher sammeln Backlog und Daten die Kandidaten. Danach ordnen Sie das Backlog nach dem Wert. Für Pflichtthemen oder wenige Optionen ist MoSCoW oder Dot Voting einfacher.",
  "qu": [
   "McBride, S.: RICE: Simple prioritization for product managers (Intercom Blog, 2016)",
   "IIBA: BABOK Guide, Version 3 (2015), Technik «Prioritization»",
   "Cagan, M.: Inspired (Wiley, 2. Auflage 2018)"
  ],
  "io": {
   "lf": [
    "Produktmanagement",
    "Nutzungsdaten und Analyse"
   ],
   "in": [
    {
     "t": "Kandidatenliste",
     "to": "product-backlog",
     "v": "geliefert von"
    },
    {
     "t": "Schätzung des Aufwands",
     "to": "story-points",
     "v": "geliefert von"
    },
    {
     "t": "Nutzungsdaten"
    }
   ],
   "out": [
    {
     "t": "Tabelle mit Werten und Rangliste"
    },
    {
     "t": "Priorisierte Reihenfolge",
     "to": "product-backlog",
     "v": "übernommen in"
    },
    {
     "t": "Begründung für Stakeholder",
     "to": "roadmap",
     "v": "genutzt in"
    }
   ],
   "ko": [
    "Product Owner",
    "Management",
    "Entwicklungsteam"
   ]
  },
  "li": [
   [
    "product-backlog",
    "vorher",
    "Das Backlog liefert die Kandidaten."
   ],
   [
    "story-points",
    "vorher",
    "Story Points liefern den Aufwand."
   ],
   [
    "roadmap",
    "danach",
    "Die Rangliste prägt die Reihenfolge der Roadmap."
   ],
   [
    "wsjf",
    "alternative",
    "WSJF bewertet mit Kosten der Verzögerung."
   ],
   [
    "moscow",
    "alternative",
    "MoSCoW kommt ohne Rechnen aus."
   ],
   [
    "value-vs-effort",
    "alternative",
    "Die Matrix reicht, wenn Zahlen zu Reichweite und Wirkung fehlen."
   ],
   [
    "cost-of-delay",
    "alternative",
    "Cost of Delay passt besser, wenn die Zeit den Wert bestimmt."
   ]
  ],
  "tools": [
   "Excel",
   "Jira"
  ],
  "s": "entwurf",
  "sb": [
   "Reichweite, Wirkung, Sicherheit, Aufwand.",
   "t",
   [
    [
     "Idee",
     "R × I × C",
     "Aufwand",
     "RICE"
    ],
    [
     "Grössen vorab",
     "3000 × 2 × 80 %",
     "2",
     "!2400"
    ],
    [
     "Zeitfenster",
     "3000 × 1 × 50 %",
     "1",
     "1500"
    ],
    [
     "Import Skischule",
     "600 × 3 × 80 %",
     "1,5",
     "960"
    ]
   ],
   "Beim Zeitfenster ist die Sicherheit tief. Ein Test am Samstag würde sie erhöhen."
  ]
 },
 {
  "id": "kosten-nutzen",
  "n": "Kosten-Nutzen-Analyse",
  "c": "prio",
  "f": "methode",
  "m": "klassisch",
  "ph": "bewerten",
  "t": "Wirtschaftlichkeitsrechnung",
  "kz": "Kosten-Nutzen",
  "k": "Stellt erwartete Kosten und Nutzen einer Anforderung oder Lösung gegenüber, um deren Wirtschaftlichkeit zu beurteilen.",
  "aufwand": "0,5 bis 2 Tage",
  "ab": [
   "Varianten und Betrachtungszeitraum festlegen",
   "Einmalige und laufende Kosten sammeln",
   "Nutzen bewerten und in Geld ausdrücken",
   "Kosten und Nutzen gegenüberstellen",
   "Annahmen und Risiken prüfen, Empfehlung formulieren"
  ],
  "re": [
   "Annahmen werden offen genannt",
   "Einmalige und laufende Kosten getrennt zeigen",
   "Nutzen nur zählen, wenn jemand ihn beanspruchen kann",
   "Ein Szenario genügt nicht, mindestens eine Spanne zeigen"
  ],
  "bsp": {
   "t": "Automatische Konfliktwarnung",
   "x": "Kosten: einmalig 40 000, laufend 5 000 im Jahr. Nutzen: 120 Fehlerfälle weniger, pro Fall 300 Franken Ersparnis, also 36 000 im Jahr. Über drei Jahre ergeben sich 108 000 Nutzen gegen 55 000 Kosten. Empfehlung: umsetzen, wenn die Fehlerzahl für die Annahme belegt wird."
  },
  "zw": "Die Kosten-Nutzen-Analyse stellt für eine Anforderung, ein Vorhaben oder eine Lösungsvariante die erwarteten Kosten und den erwarteten Nutzen gegenüber. So lässt sich begründen, ob und in welcher Reihenfolge investiert wird. Sie eignet sich besonders, wenn Entscheider Zahlen verlangen.",
  "wa": [
   "Wenn Entscheider eine begründete Investition verlangen",
   "Beim Vergleich mehrerer Lösungsvarianten",
   "Wenn Kosten und Nutzen sich in Geld ausdrücken lassen"
  ],
  "wn": [
   "Wenn sich der Nutzen nicht sinnvoll beziffern lässt: dann Kano oder MoSCoW",
   "Wenn die Zahlen nur geraten sind und nie überprüft werden",
   "Bei gesetzlich vorgeschriebenen Massnahmen"
  ],
  "vb": [
   "Fragestellung und Varianten festlegen",
   "Zeitraum und Annahmen vereinbaren",
   "Kostenarten und Nutzenarten sammeln",
   "Fachbereich und Finanzen einbeziehen",
   "Vorlage in einer Tabelle anlegen"
  ],
  "nr": "B-09",
  "kt": "Kosten und Nutzen einer Lösung gegenüberstellen: Investitionen mit Zahlen begründen.",
  "ks": [
   "Varianten und Zeitraum festlegen",
   "Kosten sammeln",
   "Nutzen in Geld ausdrücken",
   "Gegenüberstellen",
   "Annahmen prüfen, empfehlen"
  ],
  "gw": [
   "Entscheider verlangen Zahlen",
   "Mehrere Lösungsvarianten vergleichen",
   "Kosten und Nutzen in Geld darstellbar"
  ],
  "rg": [
   "Annahmen offen nennen",
   "Einmalige und laufende Kosten trennen",
   "Nutzen braucht einen Verantwortlichen"
  ],
  "vk": [
   "Varianten und Zeitraum festlegen",
   "Annahmen vereinbaren"
  ],
  "bn": "Nutzen lässt sich nicht beziffern",
  "pr": "Der häufigste Fehler ist ein zu optimistischer Nutzen. Verlangen Sie für jeden Nutzenposten eine Person, die ihn verantwortet. Rechnen Sie mindestens mit einer vorsichtigen, einer erwarteten und einer optimistischen Variante. Zeigen Sie, welche Annahme das Ergebnis am stärksten bestimmt, und prüfen Sie sie als erstes.",
  "em": "Vorher liefern Schätzung und Stakeholder-Analyse die Zahlen. Danach fliesst das Ergebnis in Roadmap und Backlog. Für agile Teams genügt oft eine schlankere Methode wie RICE.",
  "qu": [
   "Boardman, A. E., Greenberg, D. H., Vining, A. R., Weimer, D. L.: Cost-Benefit Analysis (Cambridge University Press, 5. Auflage 2018)",
   "IIBA: BABOK Guide, Version 3 (2015), Technik «Financial Analysis»",
   "PMI: A Guide to the Project Management Body of Knowledge (PMBOK Guide), 7. Auflage (2021)"
  ],
  "io": {
   "lf": [
    "Fachbereich mit Zahlen",
    "Finanzen und Controlling"
   ],
   "in": [
    {
     "t": "Aufwandsschätzung",
     "to": "story-points",
     "v": "geliefert von"
    },
    {
     "t": "Risiken",
     "to": "risikoanalyse",
     "v": "geliefert von"
    },
    {
     "t": "Nutzenannahmen aus dem Fachbereich"
    }
   ],
   "out": [
    {
     "t": "Gegenüberstellung von Kosten und Nutzen"
    },
    {
     "t": "Entscheidungsgrundlage",
     "to": "roadmap",
     "v": "genutzt in"
    },
    {
     "t": "Priorisierung",
     "to": "product-backlog",
     "v": "übernommen in"
    }
   ],
   "ko": [
    "Auftraggeber",
    "Management",
    "Projektleitung"
   ]
  },
  "li": [
   [
    "risikoanalyse",
    "vorher",
    "Risiken fliessen in die Kosten ein."
   ],
   [
    "story-points",
    "vorher",
    "Die Schätzung liefert den Aufwand."
   ],
   [
    "roadmap",
    "danach",
    "Entscheid und Reihenfolge landen in der Roadmap."
   ],
   [
    "rice",
    "alternative",
    "RICE ist leichter und kommt ohne Geldbeträge aus."
   ],
   [
    "kano",
    "alternative",
    "Kano fragt nach Zufriedenheit statt nach Geld."
   ],
   [
    "gap-analyse",
    "vorher",
    "Die Lücke zeigt, wofür das Geld gebraucht wird."
   ]
  ],
  "tools": [
   "Excel"
  ],
  "s": "entwurf",
  "sb": [
   "Lohnt sich das für einen kleinen Betrieb?",
   "t",
   [
    [
     "Posten",
     "Franken"
    ],
    [
     "Einmalige Kosten",
     "90’000"
    ],
    [
     "Laufende Kosten pro Jahr",
     "10’000"
    ],
    [
     "Nutzen pro Jahr",
     "48’000"
    ],
    [
     "Netto pro Jahr",
     "38’000"
    ],
    [
     "Zurückbezahlt nach",
     "!2,4 Jahren"
    ]
   ],
   "Der Nutzen ist hergeleitet: 12 Familien mehr pro Samstag, 20 Samstage, 200 Franken."
  ]
 },
 {
  "id": "affinity-estimation",
  "n": "Affinity Estimation",
  "c": "prio",
  "f": "methode",
  "m": "agil",
  "ph": "bewerten",
  "t": "Schätzverfahren",
  "kz": "Affinity Estimation",
  "k": "Das Team sortiert viele Stories schweigend nach Grösse in eine Reihe und ordnet ihnen danach Punktewerte zu.",
  "aufwand": "30 bis 60 Min.",
  "ab": [
   "Stories gut sichtbar aufhängen",
   "Team ordnet still von klein nach gross",
   "Gruppen prüfen und Unstimmiges verschieben",
   "Gruppen mit Punktewerten versehen",
   "Ergebnis im Backlog erfassen"
  ],
  "re": [
   "Zuerst still sortieren, dann sprechen",
   "Alle dürfen jede Karte verschieben",
   "Relative Grösse zählt, nicht absolute Stunden",
   "Stories über 13 werden geteilt"
  ],
  "bsp": {
   "t": "Erstschätzung eines Backlogs",
   "x": "Das Team hat 32 Stories. In 20 Minuten sortiert es sie in eine Reihe, bildet vier Gruppen und vergibt 2, 3, 5 und 8 Punkte. Drei Stories wandern mehrmals und werden besprochen. Danach liegt eine Schätzung für das ganze Release vor."
  },
  "zw": "Bei der Affinity Estimation sortiert das Team viele Stories ohne Diskussion von klein nach gross auf eine Wand. Anschliessend werden Gruppen gebildet und mit Punktewerten versehen. So schätzt ein Team Dutzende Stories in einer Stunde relativ zueinander, statt jede einzeln zu besprechen.",
  "wa": [
   "Wenn ein ganzes Backlog erstmals geschätzt werden soll",
   "Wenn viele Stories in kurzer Zeit eine grobe Grösse brauchen",
   "Zu Beginn eines Vorhabens für die Planung"
  ],
  "wn": [
   "Wenn Stories noch unklar sind: zuerst klären",
   "Wenn einzelne Stories genau besprochen werden sollen: dann Planning Poker",
   "Wenn das Team die Stories nicht kennt"
  ],
  "vb": [
   "Stories auf Karten schreiben (20 bis 60 Stück)",
   "Wand oder Board mit Skala von klein bis gross vorbereiten",
   "Skala mit Punktewerten (1, 2, 3, 5, 8, 13) bereithalten",
   "Ganzes Team einladen",
   "Eine Referenzstory festlegen"
  ],
  "nr": "B-10",
  "kt": "Team sortiert viele Stories still nach Grösse und gibt den Gruppen Punkte. Schätzung in einer Stunde.",
  "ks": [
   "Stories aufhängen",
   "Still von klein nach gross sortieren",
   "Gruppen prüfen",
   "Punktewerte vergeben",
   "Im Backlog erfassen"
  ],
  "gw": [
   "Ein ganzes Backlog erstmals schätzen",
   "Viele Stories, wenig Zeit",
   "Grobe Grösse zu Projektbeginn"
  ],
  "rg": [
   "Zuerst still sortieren",
   "Alle dürfen jede Karte verschieben",
   "Relative Grösse zählt"
  ],
  "vk": [
   "Stories auf Karten schreiben",
   "Skala und Wand vorbereiten"
  ],
  "bn": "Stories sind noch unklar",
  "pr": "Das stille Sortieren hält Diskussionen klein und die Zeit kurz. Wer nicht einverstanden ist, verschiebt die Karte, statt zu argumentieren. Erst wenn eine Karte ständig hin und her wandert, wird gesprochen. Wählen Sie eine Referenzstory, die alle kennen. Für Stories mit hohem Risiko zeigt anschliessend Planning Poker genauer.",
  "em": "Vorher ist das Backlog verfeinert und die Stories sind verständlich. Danach prüfen Sie kritische Stories mit Planning Poker und planen das Release.",
  "qu": [
   "Cohn, M.: Agile Estimating and Planning (Prentice Hall, 2005)"
  ],
  "io": {
   "lf": [
    "Entwicklungsteam",
    "Product Owner"
   ],
   "in": [
    {
     "t": "Stories",
     "to": "product-backlog",
     "v": "geliefert von"
    },
    {
     "t": "Referenzstory",
     "to": "story-points",
     "v": "ergänzt durch"
    },
    {
     "t": "Verständnis der Stories",
     "to": "refinement",
     "v": "geliefert von"
    }
   ],
   "out": [
    {
     "t": "Geschätzte Stories mit Punktewerten"
    },
    {
     "t": "Schätzung",
     "to": "release-planning",
     "v": "genutzt in"
    },
    {
     "t": "Offene Fälle",
     "to": "planning-poker",
     "v": "genauer geschätzt mit"
    }
   ],
   "ko": [
    "Product Owner",
    "Team",
    "Projektleitung"
   ]
  },
  "li": [
   [
    "refinement",
    "vorher",
    "Verständliche Stories sind die Voraussetzung."
   ],
   [
    "product-backlog",
    "vorher",
    "Das Backlog liefert die Stories."
   ],
   [
    "release-planning",
    "danach",
    "Die Schätzung trägt die Release-Planung."
   ],
   [
    "planning-poker",
    "alternative",
    "Planning Poker schätzt einzelne Stories genauer."
   ],
   [
    "story-points",
    "ergaenzt",
    "Story Points sind die Einheit der Schätzung."
   ]
  ],
  "tools": [
   "Miro",
   "Jira"
  ],
  "s": "entwurf",
  "sb": [
   "40 Stories in 30 Minuten, schweigend sortiert.",
   "t",
   [
    [
     "Klein",
     "Mittel",
     "Gross",
     "Unklar"
    ],
    [
     "Grösse ändern",
     "Rüstliste",
     "Zeitfenster",
     "!Rückzahlung"
    ],
    [
     "Name anzeigen",
     "Absagen",
     "Import Skischule",
     "Hotel-Lieferung"
    ],
    [
     "Bestätigung",
     "Messhilfe",
     "Online bezahlen",
     ""
    ]
   ],
   "Die Spalte «Unklar» zeigt, worüber man als Nächstes reden muss."
  ]
 },
 {
  "id": "value-vs-effort",
  "n": "Wert-Aufwand-Matrix",
  "c": "prio",
  "f": "modell",
  "m": "agil",
  "ph": "bewerten",
  "t": "Matrix",
  "kz": "Wert vs. Aufwand",
  "k": "Ordnet Ideen in einer Matrix nach Wert und Aufwand und zeigt auf einen Blick, was sich zuerst lohnt.",
  "aufwand": "30 bis 90 Min.",
  "ab": [
   "Kandidaten auf Karten schreiben",
   "Wert und Aufwand grob schätzen",
   "Karten in die Matrix legen",
   "Felder besprechen und Ausreisser klären",
   "Reihenfolge festlegen und dokumentieren"
  ],
  "re": [
   "Wert und Aufwand relativ schätzen, nicht exakt",
   "Fachbereich schätzt den Wert, Team den Aufwand",
   "Alle Karten bekommen ein Feld",
   "Das Gespräch zählt mehr als die genaue Lage"
  ],
  "bsp": {
   "t": "Vier Ideen",
   "x": "Warnung bei Doppelbelegung: Wert hoch, Aufwand mittel, kommt zuerst. Export als PDF: Wert mittel, Aufwand gering, schneller Gewinn. Neues Layout: Wert gering, Aufwand hoch, wird gestrichen. Offline-Modus: Wert hoch, Aufwand hoch, braucht Aufteilung."
  },
  "zw": "Die Wert-Aufwand-Matrix (Value vs. Effort) legt jede Idee in ein Feld: hoher oder niedriger Wert, hoher oder niedriger Aufwand. Schnelle Gewinne (hoher Wert, geringer Aufwand) kommen zuerst, grosse Wetten werden geplant, Zeitfresser (geringer Wert, hoher Aufwand) fallen weg. Es ist die einfachste Priorisierung ohne Rechnung.",
  "wa": [
   "Wenn schnell eine erste Reihenfolge gebraucht wird",
   "Wenn eine Gruppe gemeinsam einschätzt",
   "Wenn die Daten für eine Formel fehlen"
  ],
  "wn": [
   "Wenn Zahlen belegt und genauer verglichen werden sollen: dann RICE oder WSJF",
   "Bei Pflichtthemen mit Frist",
   "Wenn niemand den Aufwand schätzen kann"
  ],
  "vb": [
   "Liste der Kandidaten",
   "Matrix auf Wand oder Board zeichnen",
   "Wert und Aufwand grob definieren",
   "Gruppe aus Fachbereich und Entwicklung zusammenstellen"
  ],
  "nr": "B-11",
  "kt": "Ideen nach Wert und Aufwand in vier Felder legen: schnelle Gewinne zuerst, Zeitfresser streichen.",
  "ks": [
   "Kandidaten notieren",
   "Wert und Aufwand schätzen",
   "In die Matrix legen",
   "Ausreisser besprechen",
   "Reihenfolge festlegen"
  ],
  "gw": [
   "Schnell eine Reihenfolge gebraucht wird",
   "Eine Gruppe gemeinsam einschätzt",
   "Daten für Formeln fehlen"
  ],
  "rg": [
   "Relativ schätzen",
   "Fachbereich: Wert, Team: Aufwand",
   "Alle Karten bekommen ein Feld"
  ],
  "vk": [
   "Kandidatenliste",
   "Matrix vorbereiten"
  ],
  "bn": "Genaue Zahlen sollen verglichen werden",
  "pr": "Fragen Sie bei Karten am Rand, welche Annahme sie dorthin bringt. Schnelle Gewinne zuerst erzeugen Vertrauen. Grosse Wetten brauchen oft eine Aufteilung. Prüfen Sie nach einigen Wochen, ob die Schätzung stimmte, und kalibrieren Sie die Matrix.",
  "em": "Vorher sammelt das Backlog die Kandidaten, Story Points liefern den Aufwand. Danach kommt die Reihenfolge in Roadmap oder Backlog. Für genauere Entscheidungen sind RICE und WSJF besser.",
  "qu": [
   "Gothelf, J., Seiden, J.: Lean UX (O'Reilly, 3. Auflage 2021)",
   "Atlassian: Prioritization frameworks (atlassian.com)"
  ],
  "io": {
   "lf": [
    "Product Owner",
    "Fachbereich",
    "Entwicklungsteam"
   ],
   "in": [
    {
     "t": "Kandidatenliste",
     "to": "product-backlog",
     "v": "geliefert von"
    },
    {
     "t": "Aufwandsschätzung",
     "to": "story-points",
     "v": "geliefert von"
    }
   ],
   "out": [
    {
     "t": "Matrix mit Feldern"
    },
    {
     "t": "Reihenfolge",
     "to": "product-backlog",
     "v": "übernommen in"
    },
    {
     "t": "Schwerpunkte",
     "to": "roadmap",
     "v": "genutzt in"
    }
   ],
   "ko": [
    "Product Owner",
    "Entwicklungsteam",
    "Management"
   ]
  },
  "li": [
   [
    "product-backlog",
    "vorher",
    "Das Backlog liefert die Kandidaten."
   ],
   [
    "story-points",
    "vorher",
    "Story Points zeigen den Aufwand."
   ],
   [
    "roadmap",
    "danach",
    "Schwerpunkte fliessen in die Roadmap."
   ],
   [
    "rice",
    "alternative",
    "Rechnet mit Zahlen."
   ],
   [
    "moscow",
    "alternative",
    "Keine Matrix, dafür Kategorien."
   ],
   [
    "mvp-poc",
    "danach",
    "Die lohnendste Idee wird erprobt."
   ]
  ],
  "tools": [
   "Miro",
   "Haftnotizen"
  ],
  "s": "entwurf",
  "sb": [
   "Zwölf Ideen, vier Felder.",
   "m",
   [
    [
     "Sofort machen",
     [
      "Grössen speichern",
      "Name auf dem Ski"
     ]
    ],
    [
     "Planen",
     [
      "Zeitfenster",
      "Import Skischule"
     ]
    ],
    [
     "Nebenbei",
     [
      "Bestätigung per SMS"
     ]
    ],
    [
     "Lassen",
     [
      "Foto-Vermessung",
      "Schneebericht"
     ]
    ]
   ],
   "Die Foto-Vermessung war die Lieblingsidee. Jetzt liegt sie sichtbar bei «Lassen»."
  ]
 },
 {
  "id": "cost-of-delay",
  "n": "Cost of Delay (CD3)",
  "c": "prio",
  "f": "methode",
  "m": "agil",
  "ph": "bewerten",
  "t": "Bewertungsformel",
  "kz": "Cost of Delay",
  "k": "Bewertet, was jede Woche Verzögerung kostet, und ordnet danach, was zuerst geliefert wird.",
  "aufwand": "1 bis 3 Stunden",
  "ab": [
   "Kandidaten und Zeiteinheit festlegen",
   "Kosten der Verzögerung pro Woche schätzen",
   "Dauer bis zur Lieferung schätzen",
   "CD3 als Kosten geteilt durch Dauer berechnen",
   "Reihenfolge nach höchstem Wert festlegen"
  ],
  "re": [
   "Gleiche Einheit für alle Kandidaten",
   "Kosten und Dauer von den jeweils Kundigen schätzen",
   "Annahmen offenlegen",
   "Ergebnis ist Diskussionsgrundlage"
  ],
  "bsp": {
   "t": "Drei Vorhaben",
   "x": "Warnung: 8 000 Franken pro Woche, Dauer 2 Wochen, CD3 = 4 000. Export: 1 000 Franken pro Woche, Dauer 1 Woche, CD3 = 1 000. Neues Layout: 500 Franken pro Woche, Dauer 6 Wochen, CD3 = 83. Reihenfolge: Warnung, Export, Layout."
  },
  "zw": "Cost of Delay (Kosten der Verzögerung) schätzt den Nutzen, der pro Zeiteinheit verloren geht, wenn etwas später kommt. CD3 teilt diese Kosten durch die Dauer (Cost of Delay Divided by Duration). Gewinnen soll, was am meisten pro Woche verliert und am schnellsten fertig ist. Das macht Zeitdruck sichtbar.",
  "wa": [
   "Wenn Zeit der entscheidende Faktor ist (Markt, Frist, Wettbewerb)",
   "Wenn mehrere Vorhaben um dieselbe Kapazität konkurrieren",
   "Wenn Kosten der Verzögerung gegenüber Stakeholdern begründet werden sollen"
  ],
  "wn": [
   "Wenn Nutzen kaum in Geld oder Wirkung ausdrückbar ist",
   "Wenn niemand die Zahlen verantwortet",
   "Bei sehr wenigen Optionen"
  ],
  "vb": [
   "Liste der Kandidaten",
   "Einheit für Nutzen festlegen (Franken pro Woche oder Punkte)",
   "Dauer bis zur Lieferung schätzen",
   "Profil der Dringlichkeit klären (fix, früh, später)"
  ],
  "nr": "B-12",
  "kt": "Was kostet jede Woche Verzögerung? Kosten geteilt durch Dauer: Dringendes und Schnelles zuerst.",
  "ks": [
   "Kandidaten festlegen",
   "Kosten pro Woche schätzen",
   "Dauer schätzen",
   "Kosten durch Dauer teilen",
   "Reihenfolge festlegen"
  ],
  "gw": [
   "Zeit ist entscheidend",
   "Vorhaben konkurrieren um Kapazität",
   "Verzögerung begründet werden soll"
  ],
  "rg": [
   "Gleiche Einheit für alle",
   "Annahmen offenlegen",
   "Ergebnis ist Diskussionsgrundlage"
  ],
  "vk": [
   "Kandidaten sammeln",
   "Einheit festlegen"
  ],
  "bn": "Nutzen lässt sich kaum beziffern",
  "pr": "Auch grobe Zahlen zeigen, welche Themen drängen. Fragen Sie: «Was kostet es uns, wenn das einen Monat später kommt?» Das trennt echte Dringlichkeit von lauter Forderung. Prüfen Sie Fristen und Auswirkungen auf Verträge separat, sie bekommen oft eigene Regeln.",
  "em": "Vorher liefern Backlog und Schätzung die Kandidaten, Stakeholder die Zahlen. Danach planen Sie Roadmap und Release. Für wiederkehrendes Priorisieren im Scrum ist WSJF ein bekannter Verwandter.",
  "qu": [
   "Reinertsen, D.: The Principles of Product Development Flow (Celeritas, 2009)",
   "Black Swan Farming: Cost of Delay (blackswanfarming.com)",
   "Leffingwell, D.: Agile Software Requirements (Addison-Wesley, 2011)"
  ],
  "io": {
   "lf": [
    "Product Owner",
    "Management",
    "Entwicklungsteam"
   ],
   "in": [
    {
     "t": "Kandidatenliste",
     "to": "product-backlog",
     "v": "geliefert von"
    },
    {
     "t": "Dauer",
     "to": "story-points",
     "v": "geliefert von"
    }
   ],
   "out": [
    {
     "t": "Tabelle mit CD3-Werten"
    },
    {
     "t": "Priorisierte Reihenfolge",
     "to": "roadmap",
     "v": "genutzt in"
    },
    {
     "t": "Begründung für Stakeholder"
    }
   ],
   "ko": [
    "Product Owner",
    "Management",
    "Projektleitung"
   ]
  },
  "li": [
   [
    "product-backlog",
    "vorher",
    "Liefert die Kandidaten."
   ],
   [
    "story-points",
    "vorher",
    "Liefern Dauer und Aufwand."
   ],
   [
    "roadmap",
    "danach",
    "Reihenfolge fliesst in die Roadmap."
   ],
   [
    "wsjf",
    "alternative",
    "Nutzt Kosten der Verzögerung in einer Formel mit weiteren Faktoren."
   ],
   [
    "rice",
    "alternative",
    "Fokus auf Reichweite statt auf Zeit."
   ]
  ],
  "tools": [
   "Excel",
   "Miro"
  ],
  "s": "entwurf",
  "sb": [
   "Was kostet eine Woche Warten?",
   "t",
   [
    [
     "Vorhaben",
     "Verlust pro Woche",
     "Dauer",
     "Pro Woche Arbeit"
    ],
    [
     "Grössen vorab",
     "9’000",
     "3 Wochen",
     "!3’000"
    ],
    [
     "Import Skischule",
     "12’000",
     "6 Wochen",
     "2’000"
    ],
    [
     "Online bezahlen",
     "5’000",
     "5 Wochen",
     "1’000"
    ]
   ],
   "Die Skischule bringt mehr, dauert aber doppelt so lang. Grössen kommen zuerst."
  ]
 },
 {
  "id": "product-backlog",
  "n": "Product Backlog",
  "c": "plan",
  "f": "artefakt",
  "m": "agil",
  "ph": "planen",
  "t": "Artefakt",
  "kz": "Backlog",
  "k": "Priorisierte, lebende Liste aller Anforderungen. Der Product Owner verantwortet sie, das Team schätzt.",
  "aufwand": "Laufend",
  "ab": [
   "Ideen und Anforderungen als Einträge sammeln",
   "Nach Wert und Dringlichkeit ordnen",
   "Obere Einträge verfeinern und schätzen",
   "Im Sprint Planning die obersten Einträge auswählen",
   "Neue Erkenntnisse jederzeit einordnen"
  ],
  "re": [
   "Ein Backlog pro Produkt",
   "Eine Person (Product Owner) bestimmt die Reihenfolge",
   "Oben fein, unten grob (DEEP)"
  ],
  "bsp": {
   "t": "Backlog-Auszug",
   "x": "1. Tour anlegen (5) · 2. Fahrzeugkonflikt warnen (5) · 3. Ersatzfahrer vorschlagen (8) · 4. Karte anzeigen (13)"
  },
  "zw": "Das Product Backlog ist die geordnete Liste von allem, was für das Produkt gebraucht wird: Stories, Fehler, technische Aufgaben. Es hat eine verantwortliche Person und zeigt die Reihenfolge der Arbeit. Es ist nie fertig, sondern wächst und ändert sich mit dem Lernen.",
  "wa": [
   "In jedem agilen Vorhaben",
   "Wenn Arbeit transparent und priorisiert sein soll",
   "Als einzige Quelle der Wahrheit für kommende Arbeit"
  ],
  "wn": [
   "Bei Vorhaben mit festem Vertrag und Pflichtenheft ist es nicht ausreichend, dort dient es als Ergänzung",
   "Wenn es zur Müllhalde mit hunderten Einträgen wird: regelmässig ausmisten"
  ],
  "vb": [
   "Verantwortliche Person (Product Owner) bestimmen",
   "Werkzeug wählen, zum Beispiel Jira oder ein Board",
   "Einheitliches Format der Einträge festlegen",
   "Regelmässigen Termin für Pflege einplanen"
  ],
  "nr": "P-01",
  "kt": "Die geordnete Liste von allem, was das Produkt braucht. Nie fertig.",
  "ks": [
   "Verantwortliche bestimmen",
   "Einträge einheitlich schreiben",
   "Nach Wert und Risiko ordnen",
   "Oben klein, unten grob",
   "Regelmässig ausmisten"
  ],
  "gw": [
   "In jedem agilen Vorhaben",
   "Arbeit soll transparent und geordnet sein",
   "Als einzige Quelle für kommende Arbeit"
  ],
  "rg": [
   "Ein Backlog pro Produkt",
   "Eine Person (Product Owner) bestimmt die Reihenfolge",
   "Oben fein, unten grob (DEEP)"
  ],
  "vk": [
   "Product Owner bestimmen",
   "Werkzeug und Eintragsformat wählen"
  ],
  "bn": "Fester Vertrag: nur als Ergänzung",
  "pr": "Oben stehen kleine, klare, bereite Einträge, unten grobe Ideen. Der Product Owner ordnet nach Wert, Risiko und Abhängigkeiten. Halten Sie die Liste schlank: Einträge, die Sie in einem halben Jahr nicht angehen, löschen Sie. Das Backlog ist ein Gesprächsmittel, kein Vertrag.",
  "em": "Vorher liefern Stories, Priorisierung und Story Map den Inhalt. Danach pflegen Sie es im Refinement und entnehmen die Sprint-Einträge in der Sprintplanung. Die Roadmap zeigt den grossen Bogen.",
  "qu": [
   "Schwaber, K., Sutherland, J.: The Scrum Guide (scrumguides.org, 2020)",
   "Pichler, R.: Agile Product Management with Scrum (Addison-Wesley, 2010)",
   "Cohn, M.: Succeeding with Agile (Addison-Wesley, 2009)"
  ],
  "io": {
   "lf": [
    "Product Owner",
    "Stakeholder",
    "Entwicklungsteam"
   ],
   "in": [
    {
     "t": "Stories",
     "to": "user-stories",
     "v": "geliefert von"
    },
    {
     "t": "Priorisierung",
     "to": "moscow",
     "v": "geliefert von"
    },
    {
     "t": "Story Map",
     "to": "story-mapping",
     "v": "geliefert von"
    }
   ],
   "out": [
    {
     "t": "Geordnete Arbeitsliste"
    },
    {
     "t": "Bereite Einträge für den Sprint",
     "to": "sprint-planning",
     "v": "genutzt in"
    },
    {
     "t": "Verfeinerungsbedarf",
     "to": "refinement",
     "v": "bearbeitet in"
    },
    {
     "t": "Grundlage für die Etappen",
     "to": "roadmap",
     "v": "genutzt in"
    }
   ],
   "ko": [
    "Entwicklungsteam",
    "Stakeholder",
    "Product Owner"
   ]
  },
  "li": [
   [
    "user-stories",
    "vorher",
    "Einträge sind meist User Stories."
   ],
   [
    "refinement",
    "ergaenzt",
    "Das Refinement pflegt das Backlog."
   ],
   [
    "moscow",
    "vorher",
    "Priorisierung bestimmt die Reihenfolge."
   ],
   [
    "story-mapping",
    "vorher",
    "Story Map gibt dem Backlog Struktur."
   ],
   [
    "pflichtenheft",
    "alternative",
    "Ersetzt das Pflichtenheft im agilen Vorgehen."
   ],
   [
    "gap-analyse",
    "vorher",
    "Jede Lücke wird zu einem Eintrag."
   ],
   [
    "value-vs-effort",
    "danach",
    "Die Matrix ordnet die Einträge."
   ]
  ],
  "tools": [
   "Jira",
   "Azure DevOps",
   "Trello"
  ],
  "s": "entwurf",
  "sb": [
   "Oben fein, unten grob.",
   "t",
   [
    [
     "Rang",
     "Eintrag",
     "Grösse"
    ],
    [
     "1",
     "Reservieren für eine Person",
     "5"
    ],
    [
     "2",
     "Rüstliste drucken",
     "3"
    ],
    [
     "3",
     "Mehrere Personen",
     "5"
    ],
    [
     "4",
     "Absagen mit Frist",
     "8"
    ],
    [
     "…",
     "Skischule",
     "!noch nicht geschätzt"
    ]
   ],
   "Nur was bald drankommt, ist ausgearbeitet."
  ]
 },
 {
  "id": "refinement",
  "n": "Backlog Refinement",
  "c": "plan",
  "f": "meeting",
  "m": "agil",
  "ph": "planen",
  "t": "Meeting",
  "kz": "Refinement",
  "k": "Regelmässige Sitzung, in der das Team Backlog-Einträge klärt, aufteilt, schätzt und bereit für den Sprint macht.",
  "aufwand": "1 bis 2 Stunden pro Woche",
  "ab": [
   "Obersten Einträge durchgehen",
   "Offene Fragen klären",
   "Zu grosse Stories aufteilen",
   "Schätzen (z. B. Planning Poker)",
   "Akzeptanzkriterien ergänzen und Ready prüfen"
  ],
  "re": [
   "Höchstens 10 % der Sprintzeit",
   "Product Owner ist anwesend",
   "Ergebnis: Stories sind Ready"
  ],
  "bsp": {
   "t": "Story aufteilen",
   "x": "«Tour verwalten» (21 Punkte) wird in Anlegen (5), Ändern (5), Freigeben (8) und Stornieren (3) geteilt."
  },
  "zw": "Beim Backlog Refinement bereitet das Team kommende Einträge für den Sprint vor: Es klärt Fragen, ergänzt Akzeptanzkriterien, teilt grosse Stories und schätzt. Ziel ist, dass die Sprintplanung nicht mit offenen Fragen belastet wird.",
  "wa": [
   "Laufend in jedem Sprint, zum Beispiel einmal pro Woche",
   "Wenn Stories unklar oder zu gross sind",
   "Vor der Sprintplanung"
  ],
  "wn": [
   "Wenn es zu einem langen Meeting ohne Ergebnis wird: kürzere Zeitbox",
   "Wenn der Product Owner nicht anwesend sein kann"
  ],
  "vb": [
   "Termin und Zeitbox festlegen, zum Beispiel 60 Minuten pro Woche",
   "Product Owner wählt obere Einträge vor",
   "Team komplett, plus gelegentlich Fachexperten",
   "Definition of Ready sichtbar bereithalten",
   "Karten oder Werkzeug für Schätzungen"
  ],
  "nr": "P-02",
  "kt": "Das Team bereitet kommende Einträge für den Sprint vor.",
  "ks": [
   "Obere Einträge vorwählen",
   "Nutzen verstehen",
   "Kriterien ergänzen, teilen",
   "Schätzen",
   "Gegen DoR prüfen"
  ],
  "gw": [
   "Laufend, einmal pro Sprint-Woche",
   "Stories sind unklar oder zu gross",
   "Vor der Sprintplanung"
  ],
  "rg": [
   "Höchstens 10 % der Sprintzeit",
   "Product Owner ist anwesend",
   "Ergebnis: Stories sind Ready"
  ],
  "vk": [
   "Zeitbox festlegen (z. B. 60 Min.)",
   "Obere Einträge vorsortieren"
  ],
  "bn": "Das Treffen wird endlos: Zeitbox kürzen",
  "pr": "Nehmen Sie sich so viele Einträge vor, wie in zwei Sprints gebraucht werden, nicht mehr. Je Eintrag: Nutzen verstehen, Kriterien ergänzen, grosse Teile teilen, schätzen. Was nicht klar wird, geht mit einer Frage an Fachleute zurück. Prüfen Sie am Ende gegen die Definition of Ready.",
  "em": "Vorher hat der Product Owner das Backlog vorsortiert. Danach ist das Team bereit für die Sprintplanung. Bei Bedarf hilft Story Splitting.",
  "qu": [
   "Schwaber, K., Sutherland, J.: The Scrum Guide (scrumguides.org, 2020)",
   "Rubin, K.: Essential Scrum (Addison-Wesley, 2012)",
   "Pichler, R.: Agile Product Management with Scrum (Addison-Wesley, 2010)"
  ],
  "io": {
   "lf": [
    "Product Owner",
    "Fachexperten",
    "Entwicklungsteam"
   ],
   "in": [
    {
     "t": "Vorsortiertes Backlog",
     "to": "product-backlog",
     "v": "geliefert von"
    },
    {
     "t": "Bereitschaftskriterien",
     "to": "dor-dod",
     "v": "geliefert von"
    },
    {
     "t": "Stories",
     "to": "user-stories",
     "v": "geliefert von"
    }
   ],
   "out": [
    {
     "t": "Bereite, geschätzte Stories"
    },
    {
     "t": "Neu geschnittene Einträge",
     "to": "story-splitting",
     "v": "erzeugt durch"
    },
    {
     "t": "Schätzungen",
     "to": "planning-poker",
     "v": "erzeugt in"
    },
    {
     "t": "Offene Fragen"
    }
   ],
   "ko": [
    "Sprint Planning",
    "Product Owner",
    "Entwicklungsteam"
   ]
  },
  "li": [
   [
    "product-backlog",
    "ergaenzt",
    "Pflegt das Backlog."
   ],
   [
    "planning-poker",
    "ergaenzt",
    "Schätzung im Refinement."
   ],
   [
    "dor-dod",
    "ergaenzt",
    "Ziel ist Definition of Ready."
   ],
   [
    "user-stories",
    "ergaenzt",
    "Stories werden verfeinert."
   ]
  ],
  "tools": [
   "Jira",
   "Miro",
   "Planning-Poker-App"
  ],
  "s": "entwurf",
  "sb": [
   "Eine Stunde am Mittwoch.",
   "t",
   [
    [
     "Vorher",
     "Nachher"
    ],
    [
     "«Absagen»",
     "«Bis 18 Uhr am Vortag kostenlos absagen»"
    ],
    [
     "Grösse unbekannt",
     "8, davon 5 für die Rückzahlung"
    ],
    [
     "Eine Story",
     "!Zwei: Absagen, Rückzahlen"
    ],
    [
     "Frage zum Sturm",
     "Rita klärt bis Freitag"
    ]
   ],
   "Die Story ist danach kleiner, und die offene Frage hat einen Namen."
  ]
 },
 {
  "id": "story-mapping",
  "n": "User Story Mapping",
  "c": "plan",
  "f": "modell",
  "m": "agil",
  "ph": "planen",
  "t": "Planungsmethode",
  "kz": "Story Mapping",
  "k": "Zeigt die Nutzerreise horizontal und Stories vertikal nach Priorität. Macht Umfang und Releases sichtbar.",
  "aufwand": "2 bis 4 Stunden",
  "ab": [
   "Nutzeraktivitäten als Rückgrat der Karte anordnen",
   "Schritte darunter ergänzen",
   "Stories pro Schritt sammeln",
   "Von oben nach unten priorisieren",
   "Releases als horizontale Schnitte ziehen"
  ],
  "re": [
   "Links nach rechts: zeitliche Abfolge",
   "Oben nach unten: Priorität",
   "Erstes Release ist ein durchgängiger, kleiner Weg (Walking Skeleton)"
  ],
  "bsp": {
   "t": "Tourenplanung",
   "x": "Aktivität «Planen»: Tour anlegen, Fahrzeug zuweisen. Aktivität «Freigeben»: prüfen, sperren. Release 1: die oberste Zeile durch alle Aktivitäten."
  },
  "zw": "Das Story Mapping ordnet Stories entlang der Nutzerreise: oben die Aktivitäten von links nach rechts, darunter die Stories nach Wichtigkeit. Es zeigt das Ganze statt einer flachen Liste und erlaubt, Releases als horizontale Schnitte zu planen.",
  "wa": [
   "Wenn das Backlog unübersichtlich und flach geworden ist",
   "Beim Planen eines ersten Releases mit minimalem Umfang",
   "Wenn das Team den Gesamtzusammenhang verlieren könnte"
  ],
  "wn": [
   "Bei kleinen Vorhaben mit wenigen Stories",
   "Wenn die Nutzerreise nicht bekannt ist: zuerst Personas und Interviews"
  ],
  "vb": [
   "Personas und Ziele bereitlegen",
   "Grosse Wand oder digitales Whiteboard",
   "Haftnotizen in zwei Farben für Aktivitäten und Stories",
   "Fachleute und Team einladen",
   "Halben Tag einplanen"
  ],
  "nr": "P-03",
  "kt": "Stories entlang der Nutzerreise ordnen: Überblick statt flacher Liste.",
  "ks": [
   "Persona und Ziel wählen",
   "Aktivitäten links nach rechts",
   "Stories darunter ordnen",
   "Release-Linie ziehen",
   "Ins Backlog übernehmen"
  ],
  "gw": [
   "Das Backlog ist flach und unübersichtlich",
   "Erstes Release mit minimalem Umfang",
   "Beim Planen eines ersten Releases"
  ],
  "rg": [
   "Von links nach rechts erzählen",
   "Wichtiges oben, Details unten",
   "Release-Linie quer ziehen"
  ],
  "vk": [
   "Personas und Ziele bereithalten",
   "Wand, zwei Zettelfarben"
  ],
  "bn": "Kleines Vorhaben mit wenigen Stories",
  "pr": "Erzählen Sie die Geschichte aus Sicht der Persona von links nach rechts. Die oberste Ebene bilden Aktivitäten, darunter Schritte, ganz unten Stories. Ziehen Sie eine Linie quer: alles darüber ist das erste Release («Walking Skeleton»). So entsteht eine Liefersequenz, die den Nutzen früh zeigt.",
  "em": "Vorher liefern Stories, Personas und Workshop die Zutaten. Danach übernehmen Sie die geschnittene Liste ins Backlog und planen Releases.",
  "qu": [
   "Patton, J.: User Story Mapping (O'Reilly, 2014)",
   "Patton, J.: The New User Story Backlog is a Map (jpattonassociates.com, 2008)",
   "Cohn, M.: User Stories Applied (Addison-Wesley, 2004)"
  ],
  "io": {
   "lf": [
    "Fachbereich und Nutzervertretung",
    "Product Owner"
   ],
   "in": [
    {
     "t": "Stories",
     "to": "user-stories",
     "v": "geliefert von"
    },
    {
     "t": "Nutzerprofile",
     "to": "persona",
     "v": "geliefert von"
    },
    {
     "t": "Workshop",
     "to": "workshop",
     "v": "durchgeführt in"
    }
   ],
   "out": [
    {
     "t": "Story Map mit Release-Schnitten"
    },
    {
     "t": "Geordneter Inhalt",
     "to": "product-backlog",
     "v": "übernommen in"
    },
    {
     "t": "Teilbare Stories",
     "to": "story-splitting",
     "v": "weiterverarbeitet in"
    }
   ],
   "ko": [
    "Das ganze Team",
    "Product Owner",
    "Management"
   ]
  },
  "li": [
   [
    "user-stories",
    "vorher",
    "Stories füllen die Karte."
   ],
   [
    "persona",
    "vorher",
    "Die Karte folgt der Nutzerreise der Persona."
   ],
   [
    "product-backlog",
    "danach",
    "Die Karte wird zum Backlog."
   ],
   [
    "workshop",
    "vorher",
    "Gemeinsam im Workshop erstellen."
   ],
   [
    "use-case-diagramm",
    "alternative",
    "Klassischer Überblick über Funktionen."
   ],
   [
    "design-thinking",
    "vorher",
    "Der getestete Entwurf gibt den Weg der Nutzer vor."
   ],
   [
    "feature-tree",
    "alternative",
    "Der Baum zeigt den Umfang, die Map den Weg durch das Produkt."
   ]
  ],
  "tools": [
   "Miro",
   "Mural",
   "StoriesOnBoard"
  ],
  "s": "entwurf",
  "vis": "storymap",
  "sb": [
   "Der Weg der Familie quer, die Versionen nach unten.",
   "t",
   [
    [
     "",
     "Reservieren",
     "Abholen",
     "Zurückgeben"
    ],
    [
     "Zum Start",
     "eine Person",
     "Liste abhaken",
     "Haken setzen"
    ],
    [
     "Im Januar",
     "Familie, Zeitfenster",
     "eigener Schalter",
     "Schaden melden"
    ],
    [
     "Nächste Saison",
     "Skischule",
     "Hotel-Lieferung",
     "Rückgabebox"
    ]
   ],
   "Jede Zeile ergibt für sich einen brauchbaren Samstag."
  ]
 },
 {
  "id": "roadmap",
  "n": "Produkt-Roadmap",
  "c": "plan",
  "f": "artefakt",
  "m": "agil",
  "ph": "planen",
  "t": "Artefakt",
  "kz": "Roadmap",
  "k": "Zeigt in groben Etappen, welche Ziele und Themen das Produkt in welcher Reihenfolge erreichen soll, ohne feste Termine für Details.",
  "aufwand": "2 bis 3 Stunden",
  "ab": [
   "Vision und Ziele zusammentragen",
   "Themen oder Ziele je Etappe festlegen (Jetzt, Als Nächstes, Später)",
   "Abhängigkeiten und Risiken prüfen",
   "Mit Stakeholdern abstimmen",
   "Regelmässig überarbeiten"
  ],
  "re": [
   "Ziele statt Funktionslisten",
   "Je weiter weg, desto grober",
   "Roadmap ist keine Terminzusage"
  ],
  "bsp": {
   "t": "Roadmap in drei Etappen",
   "x": "Jetzt: Touren anlegen und prüfen. Als Nächstes: Fahrer-App und Benachrichtigung. Später: Auswertungen und Rückfrachtvorschläge."
  },
  "zw": "Die Produkt-Roadmap zeigt in grossen Etappen, wohin sich das Produkt entwickelt, und welche Ziele wann angestrebt werden. Sie ist ein Kommunikationsmittel für Orientierung, keine feste Zusage von Funktionen und Terminen.",
  "wa": [
   "Wenn Management und Kunden Orientierung brauchen",
   "Wenn mehrere Teams abgestimmt werden müssen",
   "Wenn die Vision in Etappen übersetzt werden soll"
  ],
  "wn": [
   "Wenn sie als Terminversprechen missverstanden wird",
   "Wenn niemand sie nach drei Monaten noch anschaut"
  ],
  "vb": [
   "Produktvision und Ziele bereitlegen",
   "Grobes Backlog und Priorisierung kennen",
   "Zeithorizont und Granularität festlegen: Quartale statt Tage",
   "Zielgruppe der Roadmap klären"
  ],
  "nr": "P-04",
  "kt": "Grobe Etappen und Ziele über die Zeit: Orientierung, kein Terminversprechen.",
  "ks": [
   "Vision und Ziele klären",
   "Horizont wählen",
   "Nach Zielen gliedern",
   "Jetzt, Nächstes, Später",
   "Änderungen begründen"
  ],
  "gw": [
   "Management braucht Orientierung",
   "Mehrere Teams abstimmen",
   "Wenn die Vision in Etappen gehört"
  ],
  "rg": [
   "Ziele statt Funktionslisten",
   "Je weiter weg, desto grober",
   "Roadmap ist keine Terminzusage"
  ],
  "vk": [
   "Vision und Ziele bereitlegen",
   "Zeithorizont: Quartale statt Tage"
  ],
  "bn": "Sie wird als Terminversprechen gelesen",
  "pr": "Gliedern Sie nach Zielen und Zeiträumen (jetzt, als Nächstes, später) statt nach Funktionen und Daten. Für das nahe Quartal sind Details bekannt, für später nur Themen. Überprüfen Sie die Roadmap regelmässig und kommunizieren Sie Änderungen mit Begründung. So bleibt Vertrauen.",
  "em": "Vorher klären Vision und Priorisierung die Richtung. Danach plant das Team im Sprint die Umsetzung kleinster Teile. Risiken sollten Sie in der Roadmap sichtbar machen.",
  "qu": [
   "Lombardo, C. T., McCarthy, B., Ryan, E., Connors, M.: Product Roadmaps Relaunched (O'Reilly, 2017)",
   "Pichler, R.: Agile Product Management with Scrum (Addison-Wesley, 2010)",
   "Cagan, M.: Inspired (Wiley, 2. Auflage 2018)"
  ],
  "io": {
   "lf": [
    "Product Owner",
    "Management",
    "Stakeholder"
   ],
   "in": [
    {
     "t": "Vision",
     "to": "produktvision",
     "v": "geliefert von"
    },
    {
     "t": "Backlog",
     "to": "product-backlog",
     "v": "geliefert von"
    },
    {
     "t": "Priorisierung",
     "to": "wsjf",
     "v": "geliefert von"
    }
   ],
   "out": [
    {
     "t": "Roadmap nach Zielen und Zeiträumen"
    },
    {
     "t": "Orientierung für das Sprintziel",
     "to": "sprint-planning",
     "v": "genutzt in"
    },
    {
     "t": "Abstimmung mit Stakeholdern"
    }
   ],
   "ko": [
    "Management",
    "Stakeholder",
    "Entwicklungsteam"
   ]
  },
  "li": [
   [
    "produktvision",
    "vorher",
    "Die Vision liefert die Richtung."
   ],
   [
    "product-backlog",
    "vorher",
    "Das Backlog liefert die Inhalte."
   ],
   [
    "wsjf",
    "vorher",
    "Reihenfolge nach Wert pro Aufwand."
   ],
   [
    "story-mapping",
    "ergaenzt",
    "Releases der Story Map."
   ],
   [
    "sprint-planning",
    "danach",
    "Etappen werden in Sprints umgesetzt."
   ],
   [
    "risikoanalyse",
    "ergaenzt",
    "Risiken beeinflussen die Reihenfolge."
   ],
   [
    "capability-map",
    "vorher",
    "Schwache, wichtige Fähigkeiten setzen die Etappen."
   ]
  ],
  "tools": [
   "Jira",
   "Confluence"
  ],
  "s": "entwurf",
  "vis": "roadmap",
  "sb": [
   "Ziele statt Funktionen.",
   "t",
   [
    [
     "Bis",
     "Ziel",
     "Woran wir es merken"
    ],
    [
     "12. Dezember",
     "Einzelgäste stehen nicht mehr an",
     "100 Reservationen pro Woche"
    ],
    [
     "Ende Januar",
     "Familien sind um neun auf der Piste",
     "Wartezeit unter 15 Minuten"
    ],
    [
     "Nächster Winter",
     "Skischule reserviert selbst",
     "kein Fax mehr"
    ]
   ],
   "Wie das Ziel erreicht wird, bleibt offen. Der Termin für den Saisonstart nicht."
  ]
 },
 {
  "id": "sprint-planning",
  "n": "Sprint Planning",
  "c": "plan",
  "f": "meeting",
  "m": "agil",
  "ph": "planen",
  "t": "Meeting",
  "kz": "Sprint Planning",
  "k": "Meeting zu Beginn eines Sprints: Das Team wählt Einträge aus dem Backlog, legt das Sprintziel fest und plant, wie es sie umsetzt.",
  "aufwand": "1 bis 2 Stunden",
  "ab": [
   "Product Owner stellt das Sprintziel und die obersten Einträge vor",
   "Team schätzt Kapazität anhand der Velocity",
   "Team wählt Einträge, die es schaffen kann",
   "Aufgaben zu den Einträgen ableiten",
   "Sprintziel gemeinsam bestätigen"
  ],
  "re": [
   "Nur Einträge, die Ready sind",
   "Das Team entscheidet über den Umfang",
   "Es gibt ein Sprintziel in einem Satz"
  ],
  "bsp": {
   "t": "Sprintziel",
   "x": "Disponentinnen können Touren anlegen und Fahrzeugkonflikte sehen. Gewählt: 5 Stories mit 21 Punkten, Velocity 21."
  },
  "zw": "In der Sprint Planning legt das Team fest, was im kommenden Sprint erreicht werden soll: das Sprintziel, die ausgewählten Backlog-Einträge und den Plan für die Umsetzung. Sie schafft Verbindlichkeit für einen kurzen Zeitraum.",
  "wa": [
   "Zu Beginn jedes Sprints",
   "Wenn Backlog und Kapazität bekannt sind",
   "Als feste Zeremonie im Scrum-Rhythmus"
  ],
  "wn": [
   "Wenn das Backlog nicht vorbereitet ist: zuerst Refinement",
   "Wenn sie zur Pflichtübung ohne Ziel wird"
  ],
  "vb": [
   "Backlog vorsortiert und verfeinert",
   "Velocity der letzten Sprints und Verfügbarkeiten",
   "Product Owner mit Ziel für den Sprint",
   "Zeitbox: bis zu zwei Stunden je Sprintwoche",
   "Board oder Werkzeug öffnen"
  ],
  "nr": "P-05",
  "kt": "Das Team legt fest, was im Sprint erreicht wird: Ziel, Auswahl, Plan.",
  "ks": [
   "Sprintziel formulieren",
   "Einträge auswählen",
   "Kapazität prüfen",
   "Aufgaben herunterbrechen",
   "Sprint-Backlog festhalten"
  ],
  "gw": [
   "Zu Beginn jedes Sprints",
   "Backlog und Kapazität sind bekannt",
   "Als feste Zeremonie im Scrum-Rhythmus"
  ],
  "rg": [
   "Nur Einträge, die Ready sind",
   "Das Team entscheidet über den Umfang",
   "Es gibt ein Sprintziel in einem Satz"
  ],
  "vk": [
   "Backlog vorsortiert und verfeinert",
   "Velocity und Verfügbarkeit kennen"
  ],
  "bn": "Backlog nicht vorbereitet: erst Refinement",
  "pr": "Drei Fragen strukturieren das Treffen: Warum ist der Sprint wertvoll (Sprintziel)? Was kann fertig werden (Auswahl)? Wie wird die Arbeit erledigt (Plan)? Wählen Sie so viel aus, wie das Team nach eigener Einschätzung schafft, nicht mehr. Das Sprintziel gibt Orientierung, wenn sich Details ändern.",
  "em": "Vorher steht ein verfeinertes Backlog mit geschätzten Stories. Danach arbeitet das Team im Sprint, und das Review am Ende prüft das Ergebnis.",
  "qu": [
   "Schwaber, K., Sutherland, J.: The Scrum Guide (scrumguides.org, 2020)",
   "Rubin, K.: Essential Scrum (Addison-Wesley, 2012)",
   "Cohn, M.: Agile Estimating and Planning (Prentice Hall, 2005)"
  ],
  "io": {
   "lf": [
    "Product Owner",
    "Entwicklungsteam"
   ],
   "in": [
    {
     "t": "Geordnetes Backlog",
     "to": "product-backlog",
     "v": "geliefert von"
    },
    {
     "t": "Bereite Stories",
     "to": "refinement",
     "v": "geliefert von"
    },
    {
     "t": "Velocity",
     "to": "story-points",
     "v": "geliefert von"
    },
    {
     "t": "Orientierung",
     "to": "roadmap",
     "v": "geliefert von"
    }
   ],
   "out": [
    {
     "t": "Sprintziel"
    },
    {
     "t": "Sprint-Backlog"
    },
    {
     "t": "Plan für die ersten Aufgaben"
    }
   ],
   "ko": [
    "Entwicklungsteam",
    "Scrum Master",
    "Stakeholder"
   ]
  },
  "li": [
   [
    "product-backlog",
    "vorher",
    "Das Backlog liefert die Auswahl."
   ],
   [
    "refinement",
    "vorher",
    "Das Refinement macht die Einträge bereit."
   ],
   [
    "story-points",
    "vorher",
    "Die Velocity bestimmt den Umfang."
   ],
   [
    "roadmap",
    "vorher",
    "Die Etappe gibt das Ziel."
   ],
   [
    "dor-dod",
    "ergaenzt",
    "Ready und Done leiten die Auswahl."
   ]
  ],
  "tools": [
   "Jira"
  ],
  "s": "entwurf",
  "sb": [
   "Sprint 4, zwei Wochen.",
   "f",
   [
    [
     "Ziel",
     "Beni gibt am Samstag 20 reservierte Sätze ohne Papier aus."
    ],
    [
     "Dabei",
     "Rüstliste, Abholung, Grösse ändern"
    ],
    [
     "Platz für",
     "18 Punkte, geplant 16"
    ],
    [
     "Risiko",
     "Testgerät am Schalter fehlt noch"
    ],
    [
     "Nicht dabei",
     "Absagen"
    ]
   ],
   "Das Ziel lässt sich am Samstag am Schalter überprüfen."
  ]
 },
 {
  "id": "release-planning",
  "n": "Release-Planung",
  "c": "plan",
  "f": "methode",
  "m": "beide",
  "ph": "planen",
  "t": "Planung",
  "kz": "Release-Planung",
  "k": "Legt fest, welche Funktionen mit welcher Zuverlässigkeit in welchem Release erscheinen und wann.",
  "aufwand": "2 bis 4 Stunden",
  "ab": [
   "Release-Ziel und Zeitrahmen festlegen",
   "Kapazität des Teams bestimmen",
   "Stories in Sprints und Releases einordnen",
   "Abhängigkeiten und Risiken prüfen",
   "Plan mit Pufferbereich abstimmen"
  ],
  "re": [
   "Plan zeigt eine Spanne, nicht einen Tag",
   "Der Plan wird nach jedem Sprint aktualisiert",
   "Umfang oder Termin sind fest, nie beides",
   "Puffer ist ausgewiesen"
  ],
  "bsp": {
   "t": "Release 1 Tourenplanung",
   "x": "Velocity 20 Punkte je Sprint, Release-Ziel Ende Juni mit sechs Sprints. Kapazität 120 Punkte. Must-Stories 85 Punkte, Should 40. Plan: Alle Must und die Hälfte der Should bis Juni, der Rest im Juli. Das Management sieht eine Spanne mit zwei Szenarien."
  },
  "zw": "In der Release-Planung wird festgelegt, welche Funktionen in welchem Release erscheinen sollen und mit welchem Zeithorizont. Sie verbindet Priorität, Schätzung und Kapazität zu einem Plan, den Stakeholder verstehen. Er wird laufend angepasst, wenn sich Wissen und Prioritäten ändern.",
  "wa": [
   "Wenn Termine und Umfang für Kunden und Management gebraucht werden",
   "Wenn mehrere Teams oder Abhängigkeiten abgestimmt werden müssen",
   "Wenn ein Ziel (Termin oder Funktionen) feststeht und der Weg gesucht wird"
  ],
  "wn": [
   "Wenn nur der nächste Sprint zu planen ist: dann Sprint Planning",
   "Wenn das Backlog nicht geschätzt oder priorisiert ist",
   "Wenn der Plan als fixes Versprechen gelesen wird"
  ],
  "vb": [
   "Priorisiertes und geschätztes Backlog bereithalten",
   "Velocity oder Kapazität des Teams kennen",
   "Ziel des Releases klären: Termin oder Umfang",
   "Abhängigkeiten und Risiken sammeln",
   "Entscheider und Teamvertreter einladen"
  ],
  "nr": "P-06",
  "kt": "Welche Funktionen kommen in welches Release, mit Spanne statt Stichtag? Plan mit Puffer.",
  "ks": [
   "Ziel und Zeitrahmen festlegen",
   "Kapazität bestimmen",
   "Stories den Releases zuordnen",
   "Abhängigkeiten prüfen",
   "Plan mit Puffer abstimmen"
  ],
  "gw": [
   "Termine und Umfang für Management nötig",
   "Mehrere Teams oder Abhängigkeiten",
   "Ziel steht fest, der Weg wird gesucht"
  ],
  "rg": [
   "Plan zeigt eine Spanne",
   "Plan wird nach jedem Sprint angepasst",
   "Umfang oder Termin sind fest"
  ],
  "vk": [
   "Backlog priorisieren und schätzen",
   "Velocity kennen"
  ],
  "bn": "Nur der nächste Sprint ist zu planen",
  "pr": "Zeigen Sie Spannen statt einzelner Daten: «Release 1 zwischen Mai und Juni». Legen Sie fest, was fest ist, den Termin oder den Umfang. Beides gleichzeitig fest ist ein Risiko. Aktualisieren Sie den Plan nach jedem Sprint mit der tatsächlichen Velocity, und zeigen Sie Veränderungen offen. So bleibt der Plan eine gemeinsame Orientierung.",
  "em": "Vorher liefern Backlog, Schätzung und Roadmap die Eingaben. Danach plant jeder Sprint den nächsten Ausschnitt. Das Ergebnis gehört auf die Roadmap für Management und Kunden.",
  "qu": [
   "Cohn, M.: Agile Estimating and Planning (Prentice Hall, 2005)",
   "Pichler, R.: Agile Product Management with Scrum (Addison-Wesley, 2010)"
  ],
  "io": {
   "lf": [
    "Product Owner",
    "Entwicklungsteam"
   ],
   "in": [
    {
     "t": "Priorisiertes Backlog",
     "to": "product-backlog",
     "v": "geliefert von"
    },
    {
     "t": "Schätzung",
     "to": "affinity-estimation",
     "v": "geliefert von"
    },
    {
     "t": "Roadmap und Ziele",
     "to": "roadmap",
     "v": "geliefert von"
    }
   ],
   "out": [
    {
     "t": "Release-Plan mit Spannen und Szenarien"
    },
    {
     "t": "Sprint-Zuordnung",
     "to": "sprint-planning",
     "v": "genutzt in"
    },
    {
     "t": "Termine und Umfang",
     "to": "roadmap",
     "v": "genutzt in"
    }
   ],
   "ko": [
    "Management",
    "Kunden",
    "Entwicklungsteam"
   ]
  },
  "li": [
   [
    "product-backlog",
    "vorher",
    "Das Backlog liefert Stories und Reihenfolge."
   ],
   [
    "roadmap",
    "vorher",
    "Die Roadmap gibt Ziele und Zeithorizont."
   ],
   [
    "sprint-planning",
    "danach",
    "Jeder Sprint plant seinen Ausschnitt."
   ],
   [
    "story-mapping",
    "ergaenzt",
    "Die Release-Linie der Story Map zeigt den Umfang."
   ],
   [
    "moscow",
    "ergaenzt",
    "MoSCoW legt fest, was zum Release gehört."
   ],
   [
    "feature-tree",
    "vorher",
    "Der Baum zeigt, welche Äste ins Release gehören."
   ],
   [
    "mvp-poc",
    "vorher",
    "Das Ergebnis entscheidet, was als Nächstes gebaut wird."
   ]
  ],
  "tools": [
   "Jira",
   "Miro"
  ],
  "s": "entwurf",
  "sb": [
   "Was schaffen wir bis zum 12. Dezember?",
   "t",
   [
    [
     "Sprint",
     "Inhalt",
     "Punkte"
    ],
    [
     "1 bis 2",
     "Reservieren, eine Person",
     "30"
    ],
    [
     "3 bis 4",
     "Rüstliste, Abholung",
     "32"
    ],
    [
     "5",
     "Mehrere Personen",
     "15"
    ],
    [
     "6",
     "!Puffer und Probesamstag",
     "0"
    ]
   ],
   "Ein ganzer Sprint bleibt frei. Der Probesamstag findet vor dem ersten Schnee statt."
  ]
 },
 {
  "id": "mvp-poc",
  "n": "MVP und Proof of Concept",
  "c": "plan",
  "f": "methode",
  "m": "agil",
  "ph": "planen",
  "t": "Vorgehen",
  "kz": "MVP / PoC",
  "k": "Mit dem kleinsten brauchbaren Produkt (MVP) oder einem technischen Nachweis (PoC) früh lernen, bevor viel investiert wird.",
  "aufwand": "1 bis 12 Wochen",
  "ab": [
   "Wichtigste Annahme und Erfolgskriterium festlegen",
   "Kleinsten Umfang bestimmen, der die Annahme prüft",
   "MVP oder PoC bauen",
   "Mit echten Nutzern oder Fachleuten prüfen",
   "Lernen festhalten: weitermachen, ändern oder stoppen"
  ],
  "re": [
   "Eine Annahme pro Versuch",
   "Erfolgskriterium vor dem Bau festlegen",
   "Klein halten, nicht polieren",
   "Ergebnis ehrlich bewerten, auch Stopp ist ein Ergebnis"
  ],
  "bsp": {
   "t": "Konfliktwarnung",
   "x": "Annahme: Disponentinnen planen mit einer Warnung schneller. MVP: Warnung nur für ein Fahrzeug im Test, zwei Wochen, Erfolgskriterium: 20 Prozent weniger Korrekturen. Ergebnis: 30 Prozent weniger, der Ausbau wird freigegeben."
  },
  "zw": "Ein Minimum Viable Product (MVP) ist die kleinste Version eines Produkts, mit der echte Nutzer eine Annahme prüfen. Ein Proof of Concept (PoC) zeigt, dass etwas technisch oder fachlich machbar ist, ohne ein vollständiges Produkt zu sein. Beide dienen dem Lernen und senken das Risiko grosser Fehlinvestitionen.",
  "wa": [
   "Wenn Annahmen über Nutzen oder Machbarkeit unsicher sind",
   "Wenn früh Rückmeldung von echten Nutzern gebraucht wird",
   "Wenn Investitionen gestaffelt freigegeben werden sollen"
  ],
  "wn": [
   "Wenn Anforderungen fest und Risiken gering sind",
   "Wenn ein MVP als halbfertiges Endprodukt missverstanden wird",
   "Wenn Nutzer nicht erreichbar sind"
  ],
  "vb": [
   "Annahme formulieren, die geprüft werden soll",
   "Erfolgskriterium vorher festlegen",
   "Kleinsten Umfang bestimmen",
   "Zeitrahmen und Budget begrenzen"
  ],
  "nr": "P-07",
  "kt": "Mit dem kleinsten Produkt oder Nachweis eine Annahme prüfen, bevor viel Geld in den Ausbau fliesst.",
  "ks": [
   "Annahme festlegen",
   "Kleinsten Umfang wählen",
   "Bauen",
   "Mit Nutzern prüfen",
   "Weiter, ändern, stoppen"
  ],
  "gw": [
   "Annahmen unsicher sind",
   "Rückmeldung früh gebraucht wird",
   "Investitionen gestaffelt sind"
  ],
  "rg": [
   "Eine Annahme pro Versuch",
   "Kriterium vor dem Bau",
   "Klein halten, nicht polieren"
  ],
  "vk": [
   "Annahme formulieren",
   "Erfolgskriterium festlegen"
  ],
  "bn": "Anforderungen sind fest, Risiko gering",
  "pr": "Ein MVP ist ein Lernmittel, kein Rohbau. Fragen Sie: «Welche Annahme prüfen wir, und woran sehen wir, dass sie stimmt?» Es gibt viele Formen unter dem Begriff: Interview, Klickprototyp, Attrappe von Hand betrieben, Pilot bei einem Kunden. Wählen Sie die günstigste, die die Annahme wirklich prüft.",
  "em": "Vorher klären Lean Canvas und Hypothesen die Annahme. Danach planen Sie Release und Roadmap. Für einen reinen Test der Bedienung genügt ein Prototyp.",
  "qu": [
   "Ries, E.: The Lean Startup (Crown Business, 2011)",
   "Cagan, M.: Inspired (Wiley, 2. Auflage 2018)",
   "IIBA: BABOK Guide, Version 3 (2015), Technik «Prototyping»"
  ],
  "io": {
   "lf": [
    "Produktteam",
    "Nutzerinnen und Nutzer",
    "Entwicklungsteam"
   ],
   "in": [
    {
     "t": "Annahmen",
     "to": "lean-canvas",
     "v": "geliefert von"
    },
    {
     "t": "Priorisierte Idee",
     "to": "value-vs-effort",
     "v": "geliefert von"
    }
   ],
   "out": [
    {
     "t": "Lauffähiges MVP oder Nachweis"
    },
    {
     "t": "Erkenntnisse für Entscheid",
     "to": "roadmap",
     "v": "genutzt in"
    },
    {
     "t": "Neue Stories",
     "to": "product-backlog",
     "v": "übernommen in"
    }
   ],
   "ko": [
    "Product Owner",
    "Auftraggeber",
    "Investoren"
   ]
  },
  "li": [
   [
    "lean-canvas",
    "vorher",
    "Annahmen sind benannt."
   ],
   [
    "value-vs-effort",
    "vorher",
    "Die lohnendste Idee wird gewählt."
   ],
   [
    "release-planning",
    "danach",
    "Der Ausbau wird geplant."
   ],
   [
    "roadmap",
    "danach",
    "Erkenntnisse prägen die Roadmap."
   ],
   [
    "prototyping",
    "alternative",
    "Prüft nur Bedienung, kein Produkt."
   ],
   [
    "spike",
    "ergaenzt",
    "Klärt technische Fragen kurz."
   ]
  ],
  "tools": [
   "Jira",
   "Figma"
  ],
  "s": "entwurf",
  "sb": [
   "Die kleinste Version, die etwas beweist.",
   "f",
   [
    [
     "Annahme",
     "Familien messen zu Hause richtig."
    ],
    [
     "Kleinste Version",
     "Formular im Netz, Nadja überträgt von Hand"
    ],
    [
     "Dauer",
     "Zwei Samstage"
    ],
    [
     "Erfolg, wenn",
     "8 von 10 Paar Schuhen passen"
    ],
    [
     "Ergebnis",
     "!6 von 10. Messhilfe zuerst."
    ]
   ],
   "Kein Programmcode, trotzdem eine klare Antwort."
  ]
 },
 {
  "id": "review",
  "n": "Review / Inspektion",
  "c": "qs",
  "f": "meeting",
  "m": "beide",
  "ph": "absichern",
  "t": "Prüfung",
  "kz": "Review",
  "k": "Gemeinsame Prüfung von Anforderungen oder Ergebnissen auf Vollständigkeit, Verständlichkeit und Widerspruchsfreiheit.",
  "aufwand": "1 bis 2 Stunden",
  "ab": [
   "Prüfumfang und Rollen festlegen",
   "Dokument vorab lesen",
   "Befunde in der Sitzung sammeln",
   "Mängel einordnen und Verantwortliche bestimmen",
   "Nachprüfung der Korrekturen"
  ],
  "re": [
   "Prüfen, nicht Personen bewerten",
   "Checkliste für Qualitätskriterien",
   "Befunde schriftlich festhalten"
  ],
  "bsp": {
   "t": "Checkliste",
   "x": "Eindeutig? Testbar? Vollständig? Widerspruchsfrei? Machbar? Mit ID versehen?"
  },
  "zw": "Ein Review prüft Arbeitsergebnisse wie Anforderungen, Modelle oder Dokumente gemeinsam auf Fehler, Lücken und Widersprüche. Je früher Fehler gefunden werden, desto billiger sind sie zu beheben. Im agilen Kontext gibt es zudem das Sprint Review, in dem das Ergebnis den Stakeholdern gezeigt wird.",
  "wa": [
   "Bevor Anforderungen in die Umsetzung gehen",
   "Bei kritischen Dokumenten wie Pflichtenheft oder Spezifikation",
   "Am Ende eines Sprints mit den Stakeholdern"
  ],
  "wn": [
   "Wenn das Dokument noch in grossen Teilen fehlt",
   "Wenn niemand Zeit zur Vorbereitung hat: oberflächliche Reviews kosten Zeit und finden wenig"
  ],
  "vb": [
   "Prüfgegenstand und Ziel festlegen",
   "Prüfkriterien oder Checkliste vorbereiten (vollständig, eindeutig, prüfbar, widerspruchsfrei)",
   "Rollen verteilen: Autor, Moderation, Prüfende, Protokoll",
   "Unterlagen vorab verteilen und Zeit zum Lesen einplanen",
   "Treffen von 60 bis 90 Minuten"
  ],
  "nr": "A-01",
  "kt": "Arbeitsergebnisse gemeinsam auf Fehler, Lücken und Widersprüche prüfen.",
  "ks": [
   "Gegenstand und Kriterien klären",
   "Rollen verteilen",
   "Vorab lesen",
   "Befunde sammeln, bewerten",
   "Entscheiden, nachprüfen"
  ],
  "gw": [
   "Vor der Umsetzung",
   "Kritische Dokumente prüfen",
   "Am Sprintende mit den Stakeholdern"
  ],
  "rg": [
   "Prüfen, nicht Personen bewerten",
   "Checkliste für Qualitätskriterien",
   "Befunde schriftlich festhalten"
  ],
  "vk": [
   "Prüfgegenstand und Ziel festlegen",
   "Checkliste und Rollen verteilen"
  ],
  "bn": "Das Dokument fehlt noch grösstenteils",
  "pr": "Prüfende lesen vorab und notieren Befunde. Im Treffen werden Befunde gesammelt, nicht diskutiert, wie sie zu beheben sind. Bewerten Sie die Schwere und legen Sie Verantwortliche fest. Prüfen Sie Personen nicht, sondern das Dokument. Bei Mängeln folgt ein Nachreview.",
  "em": "Vorher müssen Akzeptanzkriterien oder ein Pflichtenheft vorliegen. Nachher fliessen Befunde in Änderungen, und die Definition of Done benennt, welche Reviews nötig sind. Prototypen sind eine Alternative, wenn Nutzer das Ergebnis erleben sollen.",
  "qu": [
   "Fagan, M.: Design and code inspections to reduce errors in program development (IBM Systems Journal 15(3), 1976)",
   "Gilb, T., Graham, D.: Software Inspection (Addison-Wesley, 1993)",
   "ISO/IEC 20246:2017 – Work product reviews"
  ],
  "io": {
   "lf": [
    "Autor des Prüfgegenstands",
    "Fachbereich",
    "Qualitätssicherung"
   ],
   "in": [
    {
     "t": "Kriterien",
     "to": "akzeptanzkriterien",
     "v": "geliefert von"
    },
    {
     "t": "Dokument",
     "to": "pflichtenheft",
     "v": "geliefert von"
    },
    {
     "t": "Prüfmassstab",
     "to": "dor-dod",
     "v": "geliefert von"
    }
   ],
   "out": [
    {
     "t": "Befundliste mit Schwere"
    },
    {
     "t": "Entscheidung: freigegeben, überarbeiten, abgelehnt"
    },
    {
     "t": "Verbesserte Dokumente"
    }
   ],
   "ko": [
    "Autor",
    "Projektleitung",
    "Entwicklungsteam"
   ]
  },
  "li": [
   [
    "akzeptanzkriterien",
    "vorher",
    "Kriterien prüfen."
   ],
   [
    "pflichtenheft",
    "vorher",
    "Dokumente reviewen."
   ],
   [
    "dor-dod",
    "vorher",
    "Done liefert den Prüfmassstab."
   ],
   [
    "prototyping",
    "alternative",
    "Prototypen erlauben praktische Prüfung."
   ],
   [
    "anforderungsreview",
    "alternative",
    "Das Anforderungsreview arbeitet mit einer Prüfliste nur für Anforderungen."
   ]
  ],
  "tools": [
   "Checkliste",
   "Confluence",
   "Jira"
  ],
  "s": "entwurf",
  "sb": [
   "Drei Leute lesen die Absage-Regel, 45 Minuten.",
   "t",
   [
    [
     "Fund",
     "Schwere",
     "Wer"
    ],
    [
     "«Rechtzeitig» ist nicht definiert",
     "hoch",
     "Rita"
    ],
    [
     "Frist fehlt für Gruppen",
     "mittel",
     "Skischule"
    ],
    [
     "Tippfehler «Bindug»",
     "tief",
     "Aline"
    ]
   ],
   "Der Schreiber erklärt nichts. Was unklar ist, ist ein Fund."
  ]
 },
 {
  "id": "prototyping",
  "n": "Prototyping",
  "c": "qs",
  "f": "methode",
  "m": "beide",
  "ph": "absichern",
  "t": "Validierung",
  "kz": "Prototyping",
  "k": "Früh sichtbare oder klickbare Entwürfe, mit denen Anforderungen mit Nutzern getestet werden.",
  "aufwand": "Stunden bis Tage",
  "ab": [
   "Fragestellung festlegen",
   "Papierskizze oder Wireframe erstellen",
   "Mit echten Nutzern ausprobieren",
   "Beobachten und Feedback aufnehmen",
   "Anforderungen anpassen"
  ],
  "re": [
   "So einfach wie möglich",
   "Prototypen werden weggeworfen",
   "Mit Aufgaben testen, nicht nur zeigen"
  ],
  "bsp": {
   "t": "Klickprototyp",
   "x": "3 Disponentinnen lösen die Aufgabe «Tour freigeben» im Prototyp. 2 von 3 finden den Knopf nicht."
  },
  "zw": "Prototyping macht Anforderungen früh erlebbar: Nutzer klicken sich durch eine einfache Version und sagen, was passt und was nicht. So werden Missverständnisse entdeckt, bevor teurer Code entsteht. Prototypen reichen von Papierskizzen bis zu klickbaren Entwürfen.",
  "wa": [
   "Wenn Oberfläche und Ablauf noch unklar sind",
   "Wenn Beschreibungen in Worten Missverständnisse erzeugen",
   "Wenn Nutzer Ideen leichter am Bild beurteilen"
  ],
  "wn": [
   "Bei reinen Hintergrundverarbeitungen ohne Oberfläche",
   "Wenn der Prototyp als fertiges Produkt missverstanden wird",
   "Wenn keine Zeit für Rückmeldungen besteht"
  ],
  "vb": [
   "Ziel des Tests und Hypothesen festlegen",
   "Wichtige Abläufe und Aufgaben auswählen",
   "Werkzeug bereitstellen, zum Beispiel Papier, Balsamiq oder Figma",
   "Testpersonen aus der Zielgruppe einladen",
   "Beobachtung und Protokoll organisieren"
  ],
  "nr": "A-02",
  "kt": "Anforderungen erlebbar machen: Nutzer testen eine einfache Version.",
  "ks": [
   "Ziel und Fragen festlegen",
   "Kleinsten Prototyp bauen",
   "Aufgaben testen lassen",
   "Still beobachten",
   "Erkenntnisse festhalten"
  ],
  "gw": [
   "Oberfläche und Ablauf sind unklar",
   "Worte erzeugen Missverständnisse",
   "Wenn Nutzer am Bild besser urteilen"
  ],
  "rg": [
   "So einfach wie möglich",
   "Prototypen werden weggeworfen",
   "Mit Aufgaben testen, nicht nur zeigen"
  ],
  "vk": [
   "Ziel und Hypothesen festlegen",
   "Wichtige Abläufe auswählen"
  ],
  "bn": "Nur Hintergrundverarbeitung ohne Oberfläche",
  "pr": "Bauen Sie so wenig wie nötig, um die Frage zu beantworten. Lassen Sie Testpersonen Aufgaben lösen und beobachten Sie still, anstatt zu erklären. Notieren Sie, wo sie stocken. Fünf Personen decken die meisten Probleme auf. Machen Sie deutlich, dass der Prototyp getestet wird, nicht die Person.",
  "em": "Vorher helfen Personas bei der Auswahl der Testpersonen. Danach schreiben Sie User Stories mit den gelernten Details, und Aktivitätsdiagramme klären Abläufe dahinter.",
  "qu": [
   "Rubin, J., Chisnell, D.: Handbook of Usability Testing (Wiley, 2. Auflage 2008)",
   "Nielsen, J.: Why You Only Need to Test with 5 Users (2000), nngroup.com",
   "IIBA: BABOK Guide, Version 3 (2015), Technik «Prototyping»"
  ],
  "io": {
   "lf": [
    "Testpersonen aus der Zielgruppe",
    "UX-Design"
   ],
   "in": [
    {
     "t": "Zielgruppenprofile",
     "to": "persona",
     "v": "geliefert von"
    },
    {
     "t": "Hypothesen und Aufgaben"
    },
    {
     "t": "Erste Abläufe",
     "to": "aktivitaetsdiagramm",
     "v": "ergänzt durch"
    }
   ],
   "out": [
    {
     "t": "Rückmeldungen und Beobachtungen"
    },
    {
     "t": "Konkretisierte Anforderungen",
     "to": "user-stories",
     "v": "formuliert als"
    },
    {
     "t": "Validierte Oberflächenentwürfe"
    }
   ],
   "ko": [
    "Entwicklung",
    "UX-Design",
    "Product Owner"
   ]
  },
  "li": [
   [
    "persona",
    "vorher",
    "Mit Personen aus Personas testen."
   ],
   [
    "review",
    "alternative",
    "Review für Dokumente, Prototyp für Bedienung."
   ],
   [
    "user-stories",
    "danach",
    "Erkenntnisse als neue Stories."
   ],
   [
    "aktivitaetsdiagramm",
    "ergaenzt",
    "Ablauf mit dem Prototyp abgleichen."
   ],
   [
    "design-thinking",
    "vorher",
    "Die gewählte Idee wird als Prototyp greifbar."
   ],
   [
    "wireframes",
    "vorher",
    "Aus dem grauen Entwurf wird etwas zum Ausprobieren."
   ],
   [
    "mvp-poc",
    "alternative",
    "Ein MVP misst echtes Verhalten, ein Prototyp nur die Reaktion."
   ]
  ],
  "tools": [
   "Figma",
   "Balsamiq",
   "Papier"
  ],
  "s": "entwurf",
  "sb": [
   "Reservation aus Papier, getestet am Skilift.",
   "f",
   [
    [
     "Gebaut in",
     "40 Minuten, mit Schere und Haftnotizen"
    ],
    [
     "Getestet mit",
     "5 Eltern im Sessellift"
    ],
    [
     "Klappt",
     "Zeitfenster wählen"
    ],
    [
     "Klappt nicht",
     "!«Schuh in cm»: Alle tippen 38"
    ],
    [
     "Geändert",
     "Bild eines Fusses auf einem Lineal"
    ]
   ],
   "Der Fehler kostete fünf Haftnotizen."
  ]
 },
 {
  "id": "traceability",
  "n": "Traceability-Matrix",
  "c": "qs",
  "f": "artefakt",
  "m": "klassisch",
  "ph": "absichern",
  "t": "Verwaltung",
  "kz": "Traceability",
  "k": "Verbindet Anforderungen mit Quellen, Design, Code und Tests. Zeigt Abdeckung und Auswirkungen von Änderungen.",
  "aufwand": "Laufend",
  "ab": [
   "Eindeutige IDs vergeben",
   "Beziehungen festlegen (Quelle, Anforderung, Test)",
   "Verknüpfungen pflegen",
   "Abdeckung auswerten",
   "Bei Änderungen Auswirkungen ableiten"
  ],
  "re": [
   "IDs bleiben stabil",
   "Nur sinnvolle Beziehungen verfolgen",
   "Tool-gestützt pflegen"
  ],
  "bsp": {
   "t": "Ausschnitt",
   "x": "REQ-12 → UC-04 → TC-31, TC-32 → Build 1.4"
  },
  "zw": "Die Traceability-Matrix verknüpft Anforderungen mit ihrer Herkunft und mit allem, was daraus folgt: Entwurf, Code, Tests. Damit lässt sich prüfen, ob alles umgesetzt und getestet ist, und welche Folgen eine Änderung hat.",
  "wa": [
   "In regulierten Bereichen mit Nachweispflicht",
   "Bei grossen Vorhaben mit vielen Anforderungen und Änderungen",
   "Wenn Auswirkungen von Änderungen abgeschätzt werden müssen"
  ],
  "wn": [
   "Bei kleinen Vorhaben, wo der Pflegeaufwand den Nutzen übersteigt",
   "Wenn Verknüpfungen von Hand gepflegt werden und veralten"
  ],
  "vb": [
   "Festlegen, was verknüpft wird: Quelle, Anforderung, Test",
   "Eindeutige IDs für alle Anforderungen",
   "Werkzeug wählen: Tabelle, Jira-Links oder Anforderungswerkzeug",
   "Verantwortliche für die Pflege bestimmen"
  ],
  "nr": "A-03",
  "kt": "Anforderungen mit Herkunft, Entwurf und Tests verknüpfen. Folgen sichtbar.",
  "ks": [
   "Verknüpfungsziele festlegen",
   "Eindeutige IDs vergeben",
   "Beim Entstehen verknüpfen",
   "Lücken berichten",
   "Bei Änderungen nutzen"
  ],
  "gw": [
   "Nachweispflicht, regulierte Bereiche",
   "Viele Anforderungen und Änderungen",
   "Wenn Auswirkungen von Änderungen zählen"
  ],
  "rg": [
   "IDs bleiben stabil",
   "Nur sinnvolle Beziehungen verfolgen",
   "Tool-gestützt pflegen"
  ],
  "vk": [
   "Festlegen, was verknüpft wird",
   "Eindeutige IDs vergeben"
  ],
  "bn": "Kleines Vorhaben: Pflege lohnt nicht",
  "pr": "Weniger ist mehr: Verknüpfen Sie nur, was Sie später brauchen. Pflegen Sie Verknüpfungen bei der Entstehung, nicht nachträglich. Mit Werkzeugunterstützung erzeugen Sie Berichte wie «Anforderungen ohne Test». Prüfen Sie diese Lücken regelmässig.",
  "em": "Vorher brauchen Sie ein Pflichtenheft oder Stories mit eindeutigen IDs. Danach bildet die Matrix die Grundlage für die Änderungsbewertung und den Abnahmetest.",
  "qu": [
   "Gotel, O., Finkelstein, A.: An Analysis of the Requirements Traceability Problem (1994), ICRE",
   "ISO/IEC/IEEE 29148:2018, Requirements engineering",
   "Pohl, K., Rupp, C.: Basiswissen Requirements Engineering (dpunkt.verlag, 5. Auflage 2021)"
  ],
  "io": {
   "lf": [
    "Requirements Engineer",
    "Test",
    "Entwicklung"
   ],
   "in": [
    {
     "t": "Anforderungen mit IDs",
     "to": "pflichtenheft",
     "v": "geliefert von"
    },
    {
     "t": "Testfälle",
     "to": "akzeptanzkriterien",
     "v": "geliefert von"
    },
    {
     "t": "Szenarien",
     "to": "use-cases",
     "v": "geliefert von"
    }
   ],
   "out": [
    {
     "t": "Matrix oder Verknüpfungen im Werkzeug"
    },
    {
     "t": "Auswirkungen von Änderungen",
     "to": "change-management",
     "v": "genutzt in"
    },
    {
     "t": "Nachweis der Abdeckung für die Abnahme",
     "to": "abnahmetest",
     "v": "genutzt in"
    }
   ],
   "ko": [
    "Qualitätssicherung",
    "Auditoren",
    "Projektleitung"
   ]
  },
  "li": [
   [
    "pflichtenheft",
    "ergaenzt",
    "Das Pflichtenheft liefert die IDs."
   ],
   [
    "change-management",
    "ergaenzt",
    "Auswirkungsanalyse bei Änderungen."
   ],
   [
    "akzeptanzkriterien",
    "ergaenzt",
    "Tests verlinken."
   ],
   [
    "use-cases",
    "ergaenzt",
    "Use Cases verlinken."
   ],
   [
    "zielmodell",
    "ergaenzt",
    "«Zielmodell» ergänzt diese Methode."
   ],
   [
    "feature-tree",
    "ergaenzt",
    "«Feature Tree» ergänzt diese Methode."
   ],
   [
    "srs",
    "ergaenzt",
    "«Anforderungsspezifikation (SRS)» ergänzt diese Methode."
   ]
  ],
  "tools": [
   "Doors",
   "Polarion",
   "Jira",
   "Excel"
  ],
  "s": "entwurf",
  "vis": "trace",
  "sb": [
   "Vom Ziel bis zum Test und zurück.",
   "t",
   [
    [
     "Ziel",
     "Anforderung",
     "Story",
     "Test"
    ],
    [
     "Kürzer warten",
     "F-01 Reservieren",
     "S-3",
     "T-7"
    ],
    [
     "Kürzer warten",
     "F-04 Zeitfenster",
     "S-9",
     "T-12"
    ],
    [
     "Sicher fahren",
     "F-11 Bindung prüfen",
     "S-14",
     "!fehlt"
    ]
   ],
   "Die leere Zelle springt ins Auge: ausgerechnet bei der Sicherheit."
  ]
 },
 {
  "id": "change-management",
  "n": "Änderungsmanagement",
  "c": "qs",
  "f": "methode",
  "m": "klassisch",
  "ph": "absichern",
  "t": "Prozess",
  "kz": "Änderungen",
  "k": "Geregelter Umgang mit Änderungswünschen: erfassen, bewerten, entscheiden, umsetzen.",
  "aufwand": "Je Antrag 30 Min. bis 2 Stunden",
  "ab": [
   "Änderungsantrag erfassen",
   "Auswirkungen auf Umfang, Kosten, Termin prüfen",
   "Entscheidung im Change Board",
   "Umsetzung planen",
   "Dokumente und Baseline aktualisieren"
  ],
  "re": [
   "Jede Änderung hat einen Antrag und eine Entscheidung",
   "Nachvollziehbare Historie",
   "Agile Teams: Änderung = neuer Backlog-Eintrag"
  ],
  "bsp": {
   "t": "Änderungsantrag CR-07",
   "x": "Wunsch: Export als Excel. Auswirkung: 5 Tage, kein Termineffekt. Entscheid: genehmigt für Release 2."
  },
  "zw": "Das Änderungsmanagement regelt, wie Änderungswünsche erfasst, bewertet, entschieden und umgesetzt werden. So entsteht keine Anforderungsflut ohne Kontrolle, und Auswirkungen auf Aufwand, Termin und Qualität werden vor der Entscheidung sichtbar.",
  "wa": [
   "Sobald Anforderungen freigegeben sind",
   "Bei Festpreisverträgen und formalen Abnahmen",
   "Wenn mehrere Parteien Änderungen verlangen"
  ],
  "wn": [
   "In rein agilen Teams mit offenem Backlog genügt dessen laufende Pflege",
   "Wenn der Prozess so schwer ist, dass er umgangen wird"
  ],
  "vb": [
   "Verfahren festlegen: Antrag, Bewertung, Entscheid, Umsetzung",
   "Gremium und Entscheidungsrechte klären (Change Control Board)",
   "Vorlage für Änderungsanträge",
   "Werkzeug zur Verfolgung, etwa Jira",
   "Schwellenwerte für die Entscheidungsebene"
  ],
  "nr": "A-04",
  "kt": "Änderungswünsche erfassen, bewerten, entscheiden und umsetzen.",
  "ks": [
   "Antrag mit Begründung erfassen",
   "Auswirkungen prüfen",
   "Gremium entscheidet",
   "Umsetzen und nachführen",
   "Alle informieren"
  ],
  "gw": [
   "Anforderungen sind freigegeben",
   "Festpreis und formale Abnahme",
   "Wenn mehrere Parteien Änderungen verlangen"
  ],
  "rg": [
   "Jede Änderung hat einen Antrag und eine Entscheidung",
   "Nachvollziehbare Historie",
   "Agile Teams: Änderung = neuer Backlog-Eintrag"
  ],
  "vk": [
   "Verfahren und Gremium klären",
   "Vorlage für Änderungsanträge"
  ],
  "bn": "Rein agil: das Backlog genügt",
  "pr": "Jeder Antrag enthält Begründung, Nutzen, betroffene Anforderungen und Aufwandsschätzung. Die Auswirkungsanalyse nutzt die Rückverfolgbarkeit. Entscheiden Sie zeitnah, lange Wartezeiten fördern Umgehung. Halten Sie Entscheidungen fest und informieren Sie alle Betroffenen.",
  "em": "Vorher braucht es ein freigegebenes Pflichtenheft und eine Traceability-Matrix. Im agilen Umfeld übernimmt die Pflege des Backlogs diese Aufgabe.",
  "qu": [
   "IIBA: BABOK Guide, Version 3 (2015), Wissensgebiet «Requirements Life Cycle Management»",
   "Wiegers, K., Beatty, J.: Software Requirements (Microsoft Press, 3. Auflage 2013), Kapitel «Change happens»",
   "ISO/IEC/IEEE 29148:2018, Requirements engineering"
  ],
  "io": {
   "lf": [
    "Antragsteller aus dem Fachbereich",
    "Projektleitung"
   ],
   "in": [
    {
     "t": "Auswirkungen",
     "to": "traceability",
     "v": "geliefert von"
    },
    {
     "t": "Freigegebene Anforderungen",
     "to": "pflichtenheft",
     "v": "geliefert von"
    },
    {
     "t": "Änderungsantrag"
    }
   ],
   "out": [
    {
     "t": "Entscheidung mit Begründung"
    },
    {
     "t": "Aktualisierte Anforderungsbasis",
     "to": "pflichtenheft",
     "v": "fortgeschrieben in"
    },
    {
     "t": "Änderungsprotokoll"
    }
   ],
   "ko": [
    "Projektleitung",
    "Entwicklung",
    "Auftraggeber"
   ]
  },
  "li": [
   [
    "traceability",
    "ergaenzt",
    "Auswirkungen zeigt die Matrix."
   ],
   [
    "pflichtenheft",
    "vorher",
    "Die freigegebene Fassung ist die Basis."
   ],
   [
    "product-backlog",
    "alternative",
    "Agil: Änderungen laufen über das Backlog."
   ],
   [
    "konfliktloesung",
    "vorher",
    "Der Entscheid löst oft einen Änderungsantrag aus."
   ]
  ],
  "tools": [
   "Jira",
   "ServiceNow",
   "Excel"
  ],
  "s": "entwurf",
  "sb": [
   "Im Oktober möchte Rita auch Schlitten vermieten.",
   "f",
   [
    [
     "Antrag",
     "Schlitten reservierbar machen"
    ],
    [
     "Grund",
     "Hotel fragt danach"
    ],
    [
     "Auswirkung",
     "Schlitten haben keine Grösse. Das Profil ist betroffen."
    ],
    [
     "Aufwand",
     "8 Punkte, verschiebt das Zeitfenster"
    ],
    [
     "Entscheid",
     "!Nächste Saison. Schlitten bis dahin per Telefon."
    ]
   ],
   "Rita entscheidet, nachdem sie den Preis kennt."
  ]
 },
 {
  "id": "abnahmetest",
  "n": "Abnahmetest (UAT)",
  "c": "qs",
  "f": "methode",
  "m": "beide",
  "ph": "absichern",
  "t": "Test",
  "kz": "Abnahmetest",
  "k": "Der Fachbereich prüft das fertige System anhand echter Abläufe und entscheidet, ob es die Anforderungen erfüllt und produktiv gehen darf.",
  "aufwand": "Stunden bis Tage",
  "ab": [
   "Testfälle aus Akzeptanzkriterien und Use Cases ableiten",
   "Testdaten und Umgebung vorbereiten",
   "Fachbereich führt die Testfälle aus",
   "Abweichungen erfassen und bewerten",
   "Abnahme entscheiden und festhalten"
  ],
  "re": [
   "Fachseite testet, nicht die Entwicklung",
   "Abnahmekriterien vorher vereinbart",
   "Jede Abweichung wird mit Entscheid dokumentiert"
  ],
  "bsp": {
   "t": "Testfall zur Tourenfreigabe",
   "x": "Disponentin gibt Tour mit Fahrzeugkonflikt frei. Erwartet: Warnung mit Name der Konflikttour. Ergebnis: bestanden."
  },
  "zw": "Der Abnahmetest (User Acceptance Test) prüft, ob das Ergebnis die Erwartungen der Anwender und des Auftraggebers erfüllt und für den Betrieb geeignet ist. Er ist der letzte Schritt vor der Freigabe und gibt dem Fachbereich das Wort.",
  "wa": [
   "Vor jeder Freigabe, auch bei agilen Releases",
   "Wenn der Fachbereich formal abnehmen muss",
   "Bei Verträgen mit Abnahmekriterien"
  ],
  "wn": [
   "Als Ersatz für frühere Tests: er findet Fehler spät und teuer",
   "Wenn Kriterien nicht vorab vereinbart wurden"
  ],
  "vb": [
   "Abnahmekriterien und Testfälle aus Akzeptanzkriterien und Use Cases ableiten",
   "Testumgebung mit realistischen Daten bereitstellen",
   "Testpersonen aus dem Fachbereich einplanen und schulen",
   "Ablauf, Zeitraum und Fehlerklassen festlegen",
   "Meldeweg für Fehler, zum Beispiel Jira"
  ],
  "nr": "A-05",
  "kt": "Anwender prüfen, ob das Ergebnis ihre Erwartungen erfüllt. Letzter Schritt vor Freigabe.",
  "ks": [
   "Kriterien und Testfälle ableiten",
   "Testumgebung bereitstellen",
   "Fachleute testen echte Aufgaben",
   "Fehler klassieren",
   "Entscheid dokumentieren"
  ],
  "gw": [
   "Vor jeder Freigabe",
   "Fachbereich nimmt formal ab",
   "Bei Verträgen mit Abnahmekriterien"
  ],
  "rg": [
   "Fachseite testet, nicht die Entwicklung",
   "Abnahmekriterien vorher vereinbart",
   "Jede Abweichung wird mit Entscheid dokumentiert"
  ],
  "vk": [
   "Testfälle aus Kriterien ableiten",
   "Realistische Daten und Testpersonen"
  ],
  "bn": "Als Ersatz früherer Tests: zu spät",
  "pr": "Fachleute testen echte Aufgaben, nicht Einzelfunktionen. Jeder Fehler wird mit Schritten, Erwartung und Ergebnis erfasst und klassifiziert (Showstopper, schwer, leicht). Legen Sie vorab fest, bei welchen Fehlern die Abnahme verweigert wird. Dokumentieren Sie das Ergebnis mit Unterschrift oder Freigabe im Werkzeug.",
  "em": "Vorher brauchen Sie klare Akzeptanzkriterien und eine Rückverfolgbarkeit von Anforderungen zu Tests. Nachher folgt Freigabe oder Nachbesserung.",
  "qu": [
   "ISTQB: Certified Tester Foundation Level Syllabus (istqb.org), Abnahmetest",
   "Crispin, L., Gregory, J.: Agile Testing (Addison-Wesley, 2009)",
   "IIBA: BABOK Guide, Version 3 (2015), Technik «Acceptance and Evaluation Criteria»"
  ],
  "io": {
   "lf": [
    "Fachbereich und Anwender",
    "Test",
    "Auftraggeber"
   ],
   "in": [
    {
     "t": "Kriterien",
     "to": "akzeptanzkriterien",
     "v": "geliefert von"
    },
    {
     "t": "Szenarien",
     "to": "use-cases",
     "v": "geliefert von"
    },
    {
     "t": "Abdeckung",
     "to": "traceability",
     "v": "geliefert von"
    }
   ],
   "out": [
    {
     "t": "Testprotokoll und Fehlerliste"
    },
    {
     "t": "Abnahmeentscheidung"
    },
    {
     "t": "Freigabe für den Betrieb"
    }
   ],
   "ko": [
    "Auftraggeber",
    "Betrieb",
    "Projektleitung"
   ]
  },
  "li": [
   [
    "akzeptanzkriterien",
    "vorher",
    "Kriterien liefern die Testfälle."
   ],
   [
    "use-cases",
    "vorher",
    "Abläufe liefern die Testfälle."
   ],
   [
    "review",
    "ergaenzt",
    "Review prüft Dokumente, UAT das System."
   ],
   [
    "dor-dod",
    "ergaenzt",
    "Die Abnahme ist Teil von Done."
   ],
   [
    "traceability",
    "ergaenzt",
    "Tests mit Anforderungen verknüpfen."
   ],
   [
    "gherkin-bdd",
    "vorher",
    "Die Szenarien sind fertige Testfälle."
   ],
   [
    "srs",
    "vorher",
    "Die Spezifikation sagt, wogegen geprüft wird."
   ]
  ],
  "tools": [
   "Jira",
   "Cucumber"
  ],
  "s": "entwurf",
  "sb": [
   "Beni spielt den letzten Samstag durch.",
   "t",
   [
    [
     "Fall",
     "Erwartet",
     "Ergebnis"
    ],
    [
     "Familie holt ab",
     "unter 5 Minuten",
     "4 Minuten"
    ],
    [
     "Schuh passt nicht",
     "Tausch, Profil geändert",
     "in Ordnung"
    ],
    [
     "Internet weg",
     "gedruckte Liste reicht",
     "!Liste zeigt keine Schuhgrösse"
    ]
   ],
   "Der Mangel tauchte auf, weil jemand den Stecker zog."
  ]
 },
 {
  "id": "usability-test",
  "n": "Usability-Test",
  "c": "qs",
  "f": "methode",
  "m": "beide",
  "ph": "absichern",
  "t": "Test",
  "kz": "Usability-Test",
  "k": "Echte Nutzerinnen lösen Aufgaben an einem Prototyp oder Produkt, während das Team beobachtet.",
  "aufwand": "0,5 bis 2 Tage",
  "ab": [
   "Ziel und Aufgaben festlegen",
   "Teilnehmende begrüssen und Rolle erklären",
   "Aufgaben bearbeiten lassen, laut denken",
   "Beobachten, nicht helfen, Auffälligkeiten notieren",
   "Probleme gewichten und Massnahmen ableiten"
  ],
  "re": [
   "Getestet wird das Produkt, nicht der Mensch",
   "Die Testleitung hilft nicht und führt nicht",
   "Teilnehmende denken laut",
   "Fünf Personen genügen für die gröbsten Probleme"
  ],
  "bsp": {
   "t": "Prototyp der Tourenplanung",
   "x": "Fünf Disponentinnen sollen eine Tour anlegen und freigeben. Vier übersehen die Warnung, weil sie grau dargestellt ist. Massnahme: Warnung farbig und mit Symbol. Der zweite Test mit anderen Teilnehmenden bestätigt die Verbesserung."
  },
  "zw": "Beim Usability-Test bearbeiten echte Nutzer typische Aufgaben an einem Prototyp oder einem fertigen Produkt, während das Team beobachtet und nicht eingreift. So zeigt sich, wo Menschen scheitern, zögern oder etwas anderes verstehen als gedacht. Schon fünf Teilnehmende decken die meisten grossen Probleme auf.",
  "wa": [
   "Wenn Oberfläche und Abläufe geprüft werden sollen",
   "Vor der Entwicklung mit einem Prototyp, um billig zu lernen",
   "Wenn Meinungen im Team auseinandergehen und Fakten fehlen"
  ],
  "wn": [
   "Bei reinen Hintergrundverarbeitungen ohne Oberfläche",
   "Wenn es nur um Meinungen vieler Menschen geht: dann Fragebogen",
   "Wenn keine Nutzer erreichbar sind"
  ],
  "vb": [
   "Ziel und Aufgaben für den Test festlegen",
   "Prototyp oder Produkt bereitstellen und selbst durchspielen",
   "Fünf Teilnehmende aus der Zielgruppe einladen",
   "Testleitung und Beobachtung trennen",
   "Einwilligung und Aufzeichnung klären"
  ],
  "nr": "A-06",
  "kt": "Echte Nutzer lösen Aufgaben, das Team schaut zu: Probleme zeigen sich früh und billig.",
  "ks": [
   "Ziel und Aufgaben festlegen",
   "Teilnehmende begrüssen",
   "Aufgaben bearbeiten lassen",
   "Beobachten, nicht helfen",
   "Probleme gewichten"
  ],
  "gw": [
   "Oberfläche und Abläufe prüfen",
   "Vor der Entwicklung mit einem Prototyp",
   "Meinungen gehen auseinander, Fakten fehlen"
  ],
  "rg": [
   "Getestet wird das Produkt, nicht der Mensch",
   "Die Testleitung hilft nicht",
   "Teilnehmende denken laut"
  ],
  "vk": [
   "Aufgaben festlegen, selbst durchspielen",
   "Fünf Teilnehmende einladen"
  ],
  "bn": "Nur Hintergrundverarbeitung ohne Oberfläche",
  "pr": "Üben Sie den Test einmal selbst, bevor Sie ihn mit Nutzern durchführen. Sagen Sie zu Beginn: «Wir testen das Produkt, nicht Sie.» Greifen Sie nicht ein, auch wenn es schwerfällt, und fragen Sie bei Stocken: «Was erwarten Sie jetzt?» Bewerten Sie die Probleme nach Häufigkeit und Schwere, und beheben Sie zuerst die, bei denen mehrere Personen scheitern.",
  "em": "Vorher liefert ein Prototyp die Basis, und die Persona die Auswahl der Teilnehmenden. Danach fliessen Erkenntnisse ins Backlog. Wenn Zahlen nötig sind, ergänzt ein Fragebogen.",
  "qu": [
   "Krug, S.: Rocket Surgery Made Easy (New Riders, 2010)",
   "Rubin, J., Chisnell, D.: Handbook of Usability Testing (Wiley, 2. Auflage 2008)",
   "Nielsen, J.: Usability Engineering (Academic Press, 1993)"
  ],
  "io": {
   "lf": [
    "Nutzerinnen und Nutzer",
    "Design und Entwicklung"
   ],
   "in": [
    {
     "t": "Prototyp",
     "to": "prototyping",
     "v": "geliefert von"
    },
    {
     "t": "Persona",
     "to": "persona",
     "v": "geliefert von"
    },
    {
     "t": "Testaufgaben aus Use Cases",
     "to": "use-cases",
     "v": "abgeleitet aus"
    }
   ],
   "out": [
    {
     "t": "Liste gewichteter Probleme"
    },
    {
     "t": "Verbesserungen",
     "to": "product-backlog",
     "v": "übernommen in"
    },
    {
     "t": "Erkenntnisse",
     "to": "prototyping",
     "v": "eingearbeitet in"
    }
   ],
   "ko": [
    "Design",
    "Product Owner",
    "Entwicklungsteam"
   ]
  },
  "li": [
   [
    "prototyping",
    "vorher",
    "Der Prototyp wird getestet."
   ],
   [
    "persona",
    "vorher",
    "Die Persona hilft bei der Auswahl der Teilnehmenden."
   ],
   [
    "product-backlog",
    "danach",
    "Erkenntnisse werden Backlog-Einträge."
   ],
   [
    "fragebogen",
    "alternative",
    "Ein Fragebogen misst Meinungen vieler Menschen."
   ],
   [
    "abnahmetest",
    "ergaenzt",
    "Der Abnahmetest prüft Kriterien, der Usability-Test das Erleben."
   ],
   [
    "wireframes",
    "vorher",
    "Schon graue Skizzen lassen sich testen."
   ]
  ],
  "tools": [
   "Figma",
   "Miro"
  ],
  "s": "entwurf",
  "sb": [
   "Fünf Personen, eine Aufgabe: Reserviere für zwei Kinder.",
   "r",
   [
    [
     "Datum wählen",
     100,
     "5 von 5"
    ],
    [
     "Zweites Kind hinzufügen",
     60,
     "3 von 5"
    ],
    [
     "Schuhlänge angeben",
     20,
     "1 von 5"
    ],
    [
     "Absenden",
     80,
     "4 von 5"
    ]
   ],
   "Bei der Schuhlänge scheitern vier von fünf. Mehr Testpersonen braucht es dafür nicht."
  ]
 },
 {
  "id": "retrospektive",
  "n": "Retrospektive",
  "c": "qs",
  "f": "meeting",
  "m": "agil",
  "ph": "absichern",
  "t": "Teammeeting",
  "kz": "Retrospektive",
  "k": "Das Team schaut auf den letzten Zeitraum zurück, lernt daraus und beschliesst konkrete Verbesserungen.",
  "aufwand": "45 bis 90 Min.",
  "ab": [
   "Rahmen setzen und Ziel nennen",
   "Daten und Eindrücke sammeln",
   "Muster erkennen und Ursachen besprechen",
   "Wenige Massnahmen auswählen",
   "Verantwortliche und Termine festhalten"
  ],
  "re": [
   "Geschützter Rahmen: was gesagt wird, bleibt im Team",
   "Höchstens zwei bis drei Massnahmen",
   "Jede Massnahme hat eine verantwortliche Person",
   "Zu Beginn wird der Stand früherer Massnahmen geprüft"
  ],
  "bsp": {
   "t": "Sprint 12",
   "x": "Gut: Rückfragen wurden schnell beantwortet. Weniger gut: Stories kamen unklar in den Sprint. Ursache: Refinement fiel aus. Massnahme: fester Termin am Mittwoch, Product Owner lädt ein. Zwei Massnahmen, beide mit Verantwortlichen."
  },
  "zw": "In der Retrospektive reflektiert das Team regelmässig, was gut lief, was nicht und was es ändern will. Am Ende stehen wenige konkrete Massnahmen. Sie sichert die Qualität der Zusammenarbeit und verbessert so auch das Erheben, Schreiben und Prüfen von Anforderungen.",
  "wa": [
   "Am Ende jedes Sprints oder Release",
   "Nach Störungen, Konflikten oder grossen Meilensteinen",
   "Wenn die Arbeit zäh läuft und die Ursache unklar ist"
  ],
  "wn": [
   "Wenn niemand Massnahmen umsetzt: zuerst Wirksamkeit klären",
   "Wenn Vertrauen im Team fehlt und niemand offen spricht",
   "Als Ersatz für das tägliche Gespräch"
  ],
  "vb": [
   "Ziel und Zeitfenster der Rückschau festlegen",
   "Moderation bestimmen, am besten nicht der Product Owner",
   "Geschützten Rahmen und Regeln klären",
   "Vorlage wählen (Start, Stop, Continue oder Sailboat)",
   "Frühere Massnahmen und ihren Stand bereithalten"
  ],
  "nr": "A-07",
  "kt": "Team blickt zurück, lernt und beschliesst wenige konkrete Verbesserungen mit Verantwortlichen.",
  "ks": [
   "Rahmen setzen",
   "Eindrücke sammeln",
   "Muster und Ursachen besprechen",
   "Wenige Massnahmen wählen",
   "Verantwortliche festhalten"
  ],
  "gw": [
   "Am Ende jedes Sprints oder Releases",
   "Nach Störungen oder Konflikten",
   "Die Arbeit läuft zäh, Ursache unklar"
  ],
  "rg": [
   "Geschützter Rahmen",
   "Höchstens zwei bis drei Massnahmen",
   "Jede Massnahme hat eine verantwortliche Person"
  ],
  "vk": [
   "Moderation und Rahmen klären",
   "Stand früherer Massnahmen bereit"
  ],
  "bn": "Niemand setzt Massnahmen um",
  "pr": "Wechseln Sie das Format, wenn die Runde müde wird. Beschränken Sie sich auf wenige Massnahmen und tragen Sie sie in das Backlog ein, damit sie nicht untergehen. Prüfen Sie zu Beginn, was aus den letzten Massnahmen wurde. Wenn nichts davon umgesetzt wird, lohnt eine Retrospektive nicht.",
  "em": "Vorher sammeln Punkte oder Notizen die Eindrücke. Danach wählt Dot Voting die Themen aus, und das Backlog nimmt die Massnahmen auf. Retrospektiven gehören zu jedem Sprint.",
  "qu": [
   "Derby, E., Larsen, D.: Agile Retrospectives (Pragmatic Bookshelf, 2006)",
   "Schwaber, K., Sutherland, J.: The Scrum Guide (scrumguides.org, 2020)",
   "Kerth, N. L.: Project Retrospectives (Dorset House, 2001)"
  ],
  "io": {
   "lf": [
    "Entwicklungsteam",
    "Product Owner und Scrum Master"
   ],
   "in": [
    {
     "t": "Eindrücke und Daten aus dem Sprint",
     "to": "review",
     "v": "geliefert von"
    },
    {
     "t": "Stand früherer Massnahmen"
    },
    {
     "t": "Ziel der Rückschau"
    }
   ],
   "out": [
    {
     "t": "Wenige konkrete Massnahmen mit Verantwortlichen"
    },
    {
     "t": "Massnahmen im Backlog",
     "to": "product-backlog",
     "v": "übernommen in"
    },
    {
     "t": "Auswahl der Themen",
     "to": "dot-voting",
     "v": "gewählt mit"
    }
   ],
   "ko": [
    "Team",
    "Product Owner",
    "Management"
   ]
  },
  "li": [
   [
    "review",
    "vorher",
    "Das Review liefert Eindrücke zum Ergebnis."
   ],
   [
    "product-backlog",
    "danach",
    "Massnahmen werden ins Backlog aufgenommen."
   ],
   [
    "sprint-planning",
    "danach",
    "Massnahmen fliessen in den nächsten Sprint."
   ],
   [
    "dot-voting",
    "ergaenzt",
    "Dot Voting wählt die wichtigsten Themen."
   ],
   [
    "five-whys",
    "ergaenzt",
    "Fünf Whys finden Ursachen von Problemen."
   ]
  ],
  "tools": [
   "Miro",
   "Confluence"
  ],
  "s": "entwurf",
  "sb": [
   "Nach dem ersten echten Samstag.",
   "t",
   [
    [
     "Behalten",
     "Ändern",
     "Ausprobieren"
    ],
    [
     "Beni in jeder Demo",
     "Liste erst um 17:40 fertig",
     "!Druck automatisch um 17 Uhr"
    ],
    [
     "Probesamstag",
     "Zu viele halbfertige Stories",
     "Höchstens drei gleichzeitig"
    ]
   ],
   "Zwei Versuche mit Namen und Datum, nicht zwölf gute Vorsätze."
  ]
 },
 {
  "id": "anforderungsreview",
  "n": "Anforderungsreview (Inspektion)",
  "c": "qs",
  "f": "meeting",
  "m": "klassisch",
  "ph": "absichern",
  "t": "Prüfverfahren",
  "kz": "Anforderungsreview",
  "k": "Prüft Anforderungen vor der Umsetzung mit Checkliste und Rollen auf Fehler, Lücken und Widersprüche.",
  "aufwand": "1 bis 3 Stunden",
  "ab": [
   "Gegenstand, Rollen und Kriterien klären",
   "Prüfende lesen einzeln und notieren Befunde",
   "Befunde in der Sitzung zusammentragen",
   "Befunde nach Schwere einstufen und Verantwortliche bestimmen",
   "Korrektur nachverfolgen und Ergebnis festhalten"
  ],
  "re": [
   "Prüfen die Anforderung, nicht die Person",
   "Befunde sammeln, nicht in der Sitzung lösen",
   "Kriterien aus einer Checkliste, nicht aus dem Bauch",
   "Jeder Befund hat einen Besitzer und einen Termin"
  ],
  "bsp": {
   "t": "Kapitel Freigabe",
   "x": "Fünf Prüfende lesen das Kapitel. Befunde: «schnell» ohne Zahl (unklar), zwei Regeln widersprechen sich (Fehler), Ausnahme bei Feiertagen fehlt (Lücke). Alle drei werden bis Freitag korrigiert, nach der Korrektur prüft die Moderation nach."
  },
  "zw": "Beim Anforderungsreview lesen mehrere Personen Anforderungen gezielt gegen Prüfkriterien. Formen sind der Walkthrough (Autor führt durch), die Stellungnahme (jede liest allein und schickt Befunde) und die formale Inspektion mit Rollen. Gefundene Fehler kosten jetzt wenig, später viel.",
  "wa": [
   "Bevor Anforderungen in Entwicklung oder Vertrag gehen",
   "Wenn Anforderungen verbindlich sind oder Sicherheit betreffen",
   "Wenn verschiedene Sichten (Fachbereich, Test, Technik) gebraucht werden"
  ],
  "wn": [
   "Bei sehr kleinen, schnell überholten Anforderungen",
   "Wenn niemand Zeit zum Lesen einplant",
   "Wenn Befunde nicht bearbeitet werden"
  ],
  "vb": [
   "Prüfgegenstand und Umfang festlegen (nicht zu gross)",
   "Checkliste mit Qualitätskriterien bereitstellen",
   "Rollen verteilen (Moderation, Autor, Protokoll, Prüfende)",
   "Prüfende lesen vorher einzeln"
  ],
  "nr": "A-08",
  "kt": "Anforderungen mit Checkliste und Rollen auf Fehler, Lücken und Widersprüche prüfen, vor der Umsetzung.",
  "ks": [
   "Rollen und Kriterien",
   "Einzeln lesen",
   "Befunde sammeln",
   "Nach Schwere einstufen",
   "Korrektur nachverfolgen"
  ],
  "gw": [
   "Anforderungen verbindlich werden",
   "Sicherheit betroffen ist",
   "Mehrere Sichten gebraucht werden"
  ],
  "rg": [
   "Anforderung prüfen, nicht Person",
   "Befunde sammeln, nicht lösen",
   "Jeder Befund hat Besitzer"
  ],
  "vk": [
   "Umfang festlegen",
   "Checkliste bereitstellen"
  ],
  "bn": "Niemand plant Lesezeit ein",
  "pr": "Die Vorbereitung entscheidet über die Wirkung. Geben Sie jeder Rolle eine Sicht: Test prüft Prüfbarkeit, Fachbereich Richtigkeit, Entwicklung Machbarkeit. Prüfen Sie kleine Abschnitte von etwa zehn Seiten. Ein Prüfprotokoll mit Zahl der Befunde zeigt, ob die Qualität steigt.",
  "em": "Vorher entsteht das Dokument, zum Beispiel SRS oder Pflichtenheft. Danach folgen Freigabe und Abnahme. Für agile Teams übernehmen Refinement und Review diese Rolle.",
  "qu": [
   "Fagan, M.: Design and code inspections to reduce errors in program development (IBM Systems Journal 15(3), 1976)",
   "ISO/IEC/IEEE 29148:2018, Requirements engineering",
   "Pohl, K., Rupp, C.: Basiswissen Requirements Engineering (dpunkt.verlag, 5. Auflage 2021)"
  ],
  "io": {
   "lf": [
    "Autorinnen und Autoren",
    "Fachbereich",
    "Test und Entwicklung"
   ],
   "in": [
    {
     "t": "Anforderungsdokument",
     "to": "srs",
     "v": "geliefert von"
    },
    {
     "t": "Anforderungen als Stories",
     "to": "user-stories",
     "v": "geliefert von"
    }
   ],
   "out": [
    {
     "t": "Befundliste mit Verantwortlichen"
    },
    {
     "t": "Freigegebene Version",
     "to": "abnahmetest",
     "v": "genutzt in"
    }
   ],
   "ko": [
    "Autorinnen und Autoren",
    "Projektleitung",
    "Auftraggeber"
   ]
  },
  "li": [
   [
    "srs",
    "vorher",
    "Das Dokument liegt vor."
   ],
   [
    "pflichtenheft",
    "vorher",
    "Auch das Pflichtenheft wird geprüft."
   ],
   [
    "abnahmetest",
    "danach",
    "Geprüfte Anforderungen sind testbar."
   ],
   [
    "review",
    "alternative",
    "Der Sprint Review prüft das Ergebnis, nicht die Anforderung."
   ],
   [
    "konfliktloesung",
    "danach",
    "Gefundene Widersprüche werden geklärt."
   ]
  ],
  "tools": [
   "Confluence",
   "Word"
  ],
  "s": "entwurf",
  "sb": [
   "Die Anforderungen gegen eine Prüfliste.",
   "t",
   [
    [
     "Anforderung",
     "Eindeutig",
     "Prüfbar",
     "Nötig"
    ],
    [
     "F-01 Reservieren bis 20 Uhr",
     "ja",
     "ja",
     "ja"
    ],
    [
     "F-08 Einfache Bedienung",
     "!nein",
     "!nein",
     "ja"
    ],
    [
     "F-15 Schneebericht",
     "ja",
     "ja",
     "!nein"
    ]
   ],
   "F-08 wird umgeschrieben, F-15 gestrichen. Beides vor der ersten Zeile Code."
  ]
 },
 {
  "id": "konfliktloesung",
  "n": "Konfliktlösung bei Anforderungen",
  "c": "qs",
  "f": "methode",
  "m": "beide",
  "ph": "absichern",
  "t": "Verhandlung",
  "kz": "Konfliktlösung",
  "k": "Löst widersprüchliche Anforderungen systematisch: Konflikt benennen, Interessen klären, Lösung wählen, Entscheid festhalten.",
  "aufwand": "1 bis 3 Stunden",
  "ab": [
   "Konflikt neutral beschreiben",
   "Art des Konflikts bestimmen",
   "Interessen hinter den Positionen klären",
   "Lösungsoptionen sammeln und nach Kriterien bewerten",
   "Entscheid treffen und mit Begründung dokumentieren"
  ],
  "re": [
   "Interessen klären, nicht Positionen verhandeln",
   "Entscheidungsberechtigte von Anfang an beteiligen",
   "Optionen vor der Bewertung sammeln",
   "Entscheid mit Begründung festhalten"
  ],
  "bsp": {
   "t": "Freigabe",
   "x": "Fachbereich will Freigabe sofort, Revision verlangt Vier-Augen-Prinzip. Interesse Fachbereich: keine Wartezeit. Interesse Revision: Nachvollziehbarkeit. Lösung: Freigabe sofort wirksam, Prüfung durch die Leitung innerhalb eines Tages, Protokoll der Freigabe."
  },
  "zw": "Anforderungen unterschiedlicher Stakeholder widersprechen sich oft: schnell gegen sicher, billig gegen komplett. Die Konfliktlösung geht in Schritten vor: Art des Konflikts erkennen (Sache, Daten, Interessen, Werte), Interessen hinter den Positionen klären und ein Verfahren wählen (Einigung, Kompromiss, Alternative, Entscheid durch Verantwortliche).",
  "wa": [
   "Wenn Review oder Gespräche Widersprüche zeigen",
   "Wenn Stakeholder auf ihren Positionen bestehen",
   "Wenn eine Entscheidung dokumentiert werden muss"
  ],
  "wn": [
   "Wenn es nur Unklarheit gibt, keinen echten Widerspruch",
   "Wenn niemand entscheiden darf",
   "Bei persönlichen Konflikten, die eine Vermittlung brauchen"
  ],
  "vb": [
   "Konflikt und Beteiligte benennen",
   "Positionen und vermutete Interessen sammeln",
   "Entscheidungsberechtigte klären",
   "Kriterien für eine gute Lösung vorab festlegen"
  ],
  "nr": "A-09",
  "kt": "Widersprüche benennen, Interessen hinter den Positionen klären, Option wählen und Entscheid begründen.",
  "ks": [
   "Konflikt beschreiben",
   "Art bestimmen",
   "Interessen klären",
   "Optionen bewerten",
   "Entscheid festhalten"
  ],
  "gw": [
   "Review zeigt Widersprüche",
   "Positionen sind verhärtet",
   "Ein Entscheid muss nachvollziehbar sein"
  ],
  "rg": [
   "Interessen statt Positionen",
   "Entscheider von Anfang an dabei",
   "Entscheid mit Begründung"
  ],
  "vk": [
   "Konflikt benennen",
   "Entscheidungsberechtigte klären"
  ],
  "bn": "Es herrscht nur Unklarheit",
  "pr": "Fragen Sie nach dem Warum hinter der Forderung: «Wozu brauchen Sie das?» Oft lässt sich ein Interesse mit einer dritten Lösung erfüllen. Wenn kein Konsens entsteht, entscheidet die dafür bestimmte Person, und die anderen tragen den Entscheid, weil er transparent begründet ist.",
  "em": "Vorher decken Review, Stakeholder-Analyse oder Zielmodell die Konflikte auf. Danach aktualisieren Sie Anforderungen und Zielmodell. Für Einigungen in der Gruppe eignet sich ein Workshop.",
  "qu": [
   "Fisher, R., Ury, W., Patton, B.: Das Harvard-Konzept (Campus, 2013)",
   "Glasl, F.: Konfliktmanagement (Haupt, 11. Auflage 2013)",
   "Pohl, K., Rupp, C.: Basiswissen Requirements Engineering (dpunkt.verlag, 5. Auflage 2021)"
  ],
  "io": {
   "lf": [
    "Stakeholder",
    "Entscheidungsberechtigte",
    "Business Analysten"
   ],
   "in": [
    {
     "t": "Gefundene Widersprüche",
     "to": "anforderungsreview",
     "v": "geliefert von"
    },
    {
     "t": "Beteiligte und Interessen",
     "to": "stakeholder",
     "v": "geliefert von"
    }
   ],
   "out": [
    {
     "t": "Dokumentierter Entscheid mit Begründung"
    },
    {
     "t": "Angepasste Ziele",
     "to": "zielmodell",
     "v": "übernommen in"
    },
    {
     "t": "Aktualisierte Anforderungen",
     "to": "user-stories",
     "v": "übernommen in"
    }
   ],
   "ko": [
    "Stakeholder",
    "Projektleitung",
    "Entwicklungsteam"
   ]
  },
  "li": [
   [
    "anforderungsreview",
    "vorher",
    "Befunde zeigen Widersprüche."
   ],
   [
    "stakeholder",
    "vorher",
    "Interessen sind bekannt."
   ],
   [
    "zielmodell",
    "danach",
    "Ziele werden angepasst."
   ],
   [
    "change-management",
    "danach",
    "Änderungen werden gesteuert."
   ],
   [
    "workshop",
    "ergaenzt",
    "Einigungen entstehen gut in Gruppen."
   ],
   [
    "moscow",
    "alternative",
    "Entscheidet Streit über Wichtigkeit."
   ]
  ],
  "tools": [
   "Miro",
   "Excel"
  ],
  "s": "entwurf",
  "sb": [
   "Beni will mehr Zeit pro Gast, Rita kürzere Schlangen.",
   "t",
   [
    [
     "",
     "Beni",
     "Rita"
    ],
    [
     "Fordert",
     "keine festen Zeitfenster",
     "15 Minuten pro Familie"
    ],
    [
     "Befürchtet",
     "falsch eingestellte Bindungen",
     "Familien gehen zur Kette"
    ],
    [
     "Gemeinsam",
     "!Niemand soll sich verletzen",
     "!Niemand soll warten"
    ],
    [
     "Lösung",
     "eigener Prüfplatz mit Nadja",
     "Zeitfenster gilt nur für die Ausgabe"
    ]
   ],
   "Die Lösung stand in keiner der beiden Forderungen."
  ]
 },
 {
  "id": "jira",
  "n": "Jira",
  "c": "tool",
  "f": "werkzeug",
  "m": "beide",
  "ph": "alle",
  "t": "Ticketsystem",
  "kz": "",
  "k": "Ticket- und Projektwerkzeug von Atlassian. Im agilen Umfeld verwaltet es Backlog, Sprints und Aufgaben.",
  "aufwand": "",
  "ab": [
   "Backlog und Stories erfassen und priorisieren",
   "Sprints planen und Boards führen",
   "Akzeptanzkriterien und Schätzungen an Tickets festhalten",
   "Berichte wie Burndown und Velocity auswerten"
  ],
  "re": [
   "Viele Einstellungen, braucht eine klare Konvention im Team",
   "Für Modelle und Zeichnungen nur Anhänge",
   "Lizenzkosten pro Nutzer"
  ],
  "bsp": null,
  "zw": "Jira ist ein Ticketsystem von Atlassian, das im agilen Umfeld Backlog, Sprints und Aufgaben verwaltet. Es ist der Ort, an dem Stories, Schätzungen und Status zusammenlaufen.",
  "wa": [
   "Wenn das Team in Sprints arbeitet und Backlog, Board und Berichte braucht",
   "Wenn Aufgaben nachvollziehbar mit Stories und Fehlern verknüpft werden sollen"
  ],
  "wn": [
   "Für Zeichnungen und Modelle, dort ist Miro oder draw.io besser",
   "Wenn niemand Konventionen pflegt: Jira wird sonst unübersichtlich"
  ],
  "vb": [],
  "nr": "W-01",
  "kt": "Ticketsystem für Backlog, Sprints und Aufgaben im agilen Team.",
  "ks": [
   "Backlog und Stories führen",
   "Sprints und Boards planen",
   "Kriterien an Tickets halten",
   "Burndown und Velocity auswerten"
  ],
  "gw": [
   "Sprints mit Backlog, Board, Berichten",
   "Tickets mit Stories und Fehlern verknüpfen",
   "Wenn Aufgaben nachvollziehbar sein müssen"
  ],
  "rg": [
   "Viele Einstellungen, braucht eine klare Konvention im Team",
   "Für Modelle und Zeichnungen nur Anhänge",
   "Lizenzkosten pro Nutzer"
  ],
  "vk": [],
  "bn": "Für Zeichnungen: besser Miro oder draw.io",
  "pr": "",
  "em": "",
  "qu": [
   "Atlassian: Jira Software Dokumentation (atlassian.com)",
   "Atlassian: Agile Coach (atlassian.com)"
  ],
  "io": null,
  "li": [],
  "tools": [],
  "s": "entwurf",
  "sp": [
   "abnahmetest",
   "change-management",
   "review",
   "traceability",
   "akzeptanzkriterien",
   "gherkin-bdd",
   "story-splitting",
   "user-stories",
   "spike",
   "mvp-poc",
   "product-backlog",
   "refinement",
   "release-planning",
   "roadmap",
   "sprint-planning",
   "affinity-estimation",
   "rice",
   "story-points"
  ]
 },
 {
  "id": "miro",
  "n": "Miro",
  "c": "tool",
  "f": "werkzeug",
  "m": "beide",
  "ph": "alle",
  "t": "Digitales Whiteboard",
  "kz": "",
  "k": "Unendliche Online-Fläche für Workshops mit Haftnotizen, Diagrammen und Vorlagen. Mehrere Personen arbeiten gleichzeitig.",
  "aufwand": "",
  "ab": [
   "Workshops mit Haftnotizen und Clustern durchführen",
   "Story Maps, Impact Maps und Canvas-Vorlagen füllen",
   "Abstimmungen und Zeitboxen im Workshop nutzen",
   "Ergebnisse als Bild oder Link teilen"
  ],
  "re": [
   "Ergebnisse sind schwer versionierbar",
   "Bei sehr grossen Boards wird es unübersichtlich",
   "Keine Verbindung zur Anforderungsverwaltung ohne Zusatz"
  ],
  "bsp": null,
  "zw": "Miro ist ein digitales Whiteboard mit unendlicher Fläche für Workshops. Haftnotizen, Diagramme und Vorlagen werden gleichzeitig von mehreren Personen bearbeitet, auch aus der Ferne.",
  "wa": [
   "Für Workshops mit verteilten Teams",
   "Für Event Storming, Story Mapping, Impact Maps und Canvas-Vorlagen"
  ],
  "wn": [
   "Wenn Ergebnisse versioniert und nachgewiesen werden müssen",
   "Bei sehr grossen Boards wird die Übersicht schwierig"
  ],
  "vb": [],
  "nr": "W-02",
  "kt": "Digitales Whiteboard für Workshops mit Haftnotizen, Diagrammen und Vorlagen.",
  "ks": [
   "Workshops mit Haftnotizen",
   "Story Maps, Impact Maps, Canvas",
   "Abstimmen und Zeitboxen",
   "Ergebnisse als Link teilen"
  ],
  "gw": [
   "Workshops mit verteilten Teams",
   "Event Storming, Story Maps, Canvas",
   "Für Vorlagen wie Canvas und Impact Map"
  ],
  "rg": [
   "Ergebnisse sind schwer versionierbar",
   "Bei sehr grossen Boards wird es unübersichtlich",
   "Keine Verbindung zur Anforderungsverwaltung ohne Zusatz"
  ],
  "vk": [],
  "bn": "Ergebnisse müssen versioniert sein",
  "pr": "",
  "em": "",
  "qu": [
   "Miro: Hilfe und Vorlagen (miro.com)",
   "Miro: Workshop-Vorlagen im Template-Katalog (miro.com)"
  ],
  "io": null,
  "li": [],
  "tools": [],
  "s": "entwurf",
  "sp": [
   "konfliktloesung",
   "retrospektive",
   "usability-test",
   "example-mapping",
   "produktvision",
   "story-splitting",
   "brainstorming",
   "contextual-inquiry",
   "design-thinking",
   "empathy-map",
   "event-storming",
   "five-whys",
   "fokusgruppe",
   "gap-analyse",
   "interview",
   "jobs-to-be-done",
   "persona",
   "prozessanalyse",
   "root-cause-analyse",
   "stakeholder",
   "swot",
   "workshop",
   "aktivitaetsdiagramm",
   "business-model-canvas",
   "capability-map",
   "customer-journey-map",
   "feature-tree",
   "impact-mapping",
   "kontextdiagramm",
   "lean-canvas",
   "rich-picture",
   "value-proposition-canvas",
   "zielmodell",
   "refinement",
   "release-planning",
   "story-mapping",
   "affinity-estimation",
   "cost-of-delay",
   "dot-voting",
   "moscow",
   "risikoanalyse",
   "value-vs-effort"
  ]
 },
 {
  "id": "drawio",
  "n": "draw.io",
  "c": "tool",
  "f": "werkzeug",
  "m": "beide",
  "ph": "alle",
  "t": "Diagrammwerkzeug",
  "kz": "",
  "k": "Kostenloses Zeichenwerkzeug für UML, BPMN und Flussdiagramme. Läuft im Browser oder lokal, Dateien lassen sich im Repo ablegen.",
  "aufwand": "",
  "ab": [
   "Aktivitäts-, Use-Case- und Zustandsdiagramme zeichnen",
   "BPMN-Prozesse mit Standardformen zeichnen",
   "Diagramme als Bild oder PDF exportieren",
   "Dateien im Repository versionieren"
  ],
  "re": [
   "Keine Modellprüfung, nur Zeichnen",
   "Kein gemeinsames Modell hinter den Diagrammen",
   "Layout muss von Hand gepflegt werden"
  ],
  "bsp": null,
  "zw": "draw.io (diagrams.net) ist ein kostenloses Zeichenwerkzeug für UML, BPMN und Flussdiagramme. Es läuft im Browser oder lokal, und die Dateien lassen sich im Repository ablegen.",
  "wa": [
   "Für Diagramme, die versioniert und geteilt werden sollen",
   "Wenn keine Lizenzkosten anfallen sollen"
  ],
  "wn": [
   "Wenn Modelle geprüft und verknüpft werden sollen: dafür ein Modellierungswerkzeug",
   "Bei Diagrammen, die vollautomatisch aus Text entstehen sollen: dann PlantUML"
  ],
  "vb": [],
  "nr": "W-03",
  "kt": "Kostenloses Zeichenwerkzeug für UML, BPMN und Flussdiagramme.",
  "ks": [
   "UML- und BPMN-Diagramme zeichnen",
   "Als Bild oder PDF exportieren",
   "Dateien im Repository ablegen",
   "Ohne Lizenzkosten nutzen"
  ],
  "gw": [
   "Diagramme teilen und versionieren",
   "Keine Lizenzkosten gewünscht",
   "Für einfache Diagramme ohne Lizenzkosten"
  ],
  "rg": [
   "Keine Modellprüfung, nur Zeichnen",
   "Kein gemeinsames Modell hinter den Diagrammen",
   "Layout muss von Hand gepflegt werden"
  ],
  "vk": [],
  "bn": "Modelle sollen geprüft und verknüpft werden",
  "pr": "",
  "em": "",
  "qu": [
   "draw.io Ltd: draw.io Dokumentation (drawio.com)",
   "draw.io Ltd: draw.io Handbuch (drawio.com)"
  ],
  "io": null,
  "li": [],
  "tools": [],
  "s": "entwurf",
  "sp": [
   "prozessanalyse",
   "aktivitaetsdiagramm",
   "bpmn",
   "datenmodell",
   "domaenenmodell",
   "feature-tree",
   "impact-mapping",
   "kontextdiagramm",
   "rich-picture",
   "sequenzdiagramm",
   "use-case-diagramm",
   "zielmodell",
   "zustandsdiagramm"
  ]
 },
 {
  "id": "plantuml",
  "n": "PlantUML",
  "c": "tool",
  "f": "werkzeug",
  "m": "beide",
  "ph": "alle",
  "t": "Diagramme aus Text",
  "kz": "",
  "k": "Erzeugt UML-Diagramme aus einer Textbeschreibung. Die Quelle ist versionierbar und lässt sich leicht anpassen.",
  "aufwand": "",
  "ab": [
   "Aktivitäts-, Sequenz- und Zustandsdiagramme als Text beschreiben",
   "Diagramme direkt in Dokumentation einbetten",
   "Änderungen im Repository nachvollziehen",
   "Domänenmodelle als Klassendiagramm darstellen"
  ],
  "re": [
   "Layout nur begrenzt steuerbar",
   "Einarbeitung in die Syntax nötig",
   "Für Fachbereich weniger zugänglich"
  ],
  "bsp": null,
  "zw": "PlantUML erzeugt UML-Diagramme aus einer Textbeschreibung. Die Quelle ist versionierbar, vergleichbar und leicht anzupassen.",
  "wa": [
   "Wenn Diagramme im Repository mit dem Code gepflegt werden sollen",
   "Wenn Änderungen nachvollzogen werden müssen"
  ],
  "wn": [
   "Wenn Fachleute ohne Technikhintergrund zeichnen sollen",
   "Wenn das Layout genau gesteuert werden muss"
  ],
  "vb": [],
  "nr": "W-04",
  "kt": "Diagramme aus Text: versionierbar und leicht anzupassen.",
  "ks": [
   "Diagramme als Text beschreiben",
   "In Dokumentation einbetten",
   "Änderungen nachvollziehen",
   "Klassen und Zustände darstellen"
  ],
  "gw": [
   "Diagramme liegen im Code-Repository",
   "Änderungen müssen nachvollziehbar sein",
   "Wenn Diagramme als Text gepflegt werden"
  ],
  "rg": [
   "Layout nur begrenzt steuerbar",
   "Einarbeitung in die Syntax nötig",
   "Für Fachbereich weniger zugänglich"
  ],
  "vk": [],
  "bn": "Fachleute ohne Technik sollen zeichnen",
  "pr": "",
  "em": "",
  "qu": [
   "PlantUML: PlantUML Language Reference Guide (plantuml.com)"
  ],
  "io": null,
  "li": [],
  "tools": [],
  "s": "entwurf",
  "sp": [
   "aktivitaetsdiagramm",
   "datenmodell",
   "domaenenmodell",
   "klassendiagramm",
   "kontextdiagramm",
   "sequenzdiagramm",
   "use-case-diagramm",
   "zustandsdiagramm"
  ]
 },
 {
  "id": "confluence",
  "n": "Confluence",
  "c": "tool",
  "f": "werkzeug",
  "m": "beide",
  "ph": "alle",
  "t": "Wiki",
  "kz": "",
  "k": "Wiki von Atlassian für Dokumentation, Protokolle und Spezifikationen. Eng mit Jira verbunden.",
  "aufwand": "",
  "ab": [
   "Spezifikationen, Glossar und Regeln pflegen",
   "Workshop-Ergebnisse und Protokolle ablegen",
   "Seiten kommentieren und gemeinsam bearbeiten",
   "Jira-Tickets in Seiten einbetten"
  ],
  "re": [
   "Struktur verwildert ohne Pflege",
   "Keine strenge Versionierung wie ein Repository",
   "Suche liefert bei grossen Beständen viel Rauschen"
  ],
  "bsp": null,
  "zw": "Confluence ist ein Wiki von Atlassian für Dokumentation, Protokolle und Spezifikationen, eng verbunden mit Jira.",
  "wa": [
   "Wenn Wissen gemeinsam gepflegt und gefunden werden soll",
   "Wenn Dokumentation mit Tickets verbunden sein soll"
  ],
  "wn": [
   "Wenn strenge Versionierung wie in einem Repository nötig ist",
   "Ohne Struktur und Pflege wird das Wiki unübersichtlich"
  ],
  "vb": [],
  "nr": "W-05",
  "kt": "Wiki für Dokumentation, Protokolle und Spezifikationen, eng mit Jira verbunden.",
  "ks": [
   "Spezifikationen und Glossar pflegen",
   "Protokolle ablegen",
   "Gemeinsam kommentieren",
   "Jira-Tickets einbetten"
  ],
  "gw": [
   "Wissen gemeinsam pflegen und finden",
   "Doku mit Tickets verbinden",
   "Wenn Doku und Tickets zusammengehören"
  ],
  "rg": [
   "Struktur verwildert ohne Pflege",
   "Keine strenge Versionierung wie ein Repository",
   "Suche liefert bei grossen Beständen viel Rauschen"
  ],
  "vk": [],
  "bn": "Strenge Versionierung wie im Repository",
  "pr": "",
  "em": "",
  "qu": [
   "Atlassian: Confluence Dokumentation (atlassian.com)",
   "Atlassian: Confluence Vorlagen (atlassian.com)"
  ],
  "io": null,
  "li": [],
  "tools": [],
  "s": "entwurf",
  "sp": [
   "anforderungsreview",
   "retrospektive",
   "review",
   "geschaeftsregeln",
   "glossar",
   "pflichtenheft",
   "produktvision",
   "srs",
   "use-cases",
   "brainstorming",
   "dokumentenanalyse",
   "spike",
   "business-model-canvas",
   "entscheidungstabelle",
   "roadmap",
   "dot-voting"
  ]
 },
 {
  "id": "figma",
  "n": "Figma",
  "c": "tool",
  "f": "werkzeug",
  "m": "beide",
  "ph": "alle",
  "t": "Designwerkzeug",
  "kz": "",
  "k": "Online-Werkzeug für Oberflächenentwürfe und klickbare Prototypen. Mehrere Personen arbeiten gleichzeitig.",
  "aufwand": "",
  "ab": [
   "Wireframes und klickbare Prototypen bauen",
   "Nutzertests mit dem Prototyp durchführen",
   "Personas und Journey Maps gestalten",
   "Entwürfe mit Kommentaren abstimmen"
  ],
  "re": [
   "Gestaltungsarbeit braucht Übung",
   "Nicht für Anforderungsverwaltung gedacht",
   "Lizenzkosten für Teams"
  ],
  "bsp": null,
  "zw": "Figma ist ein Online-Werkzeug für Oberflächenentwürfe und klickbare Prototypen. Mehrere Personen arbeiten gleichzeitig an einer Datei.",
  "wa": [
   "Wenn Entwürfe früh mit Nutzern getestet werden sollen",
   "Wenn Design und Anforderungen eng zusammenarbeiten"
  ],
  "wn": [
   "Als Ersatz für eine Anforderungsverwaltung",
   "Wenn nur einfache Skizzen nötig sind: Papier genügt"
  ],
  "vb": [],
  "nr": "W-06",
  "kt": "Online-Werkzeug für Oberflächenentwürfe und klickbare Prototypen.",
  "ks": [
   "Wireframes und Prototypen bauen",
   "Nutzertests durchführen",
   "Personas und Journeys gestalten",
   "Entwürfe kommentieren"
  ],
  "gw": [
   "Entwürfe früh mit Nutzern testen",
   "Design und Anforderungen arbeiten zusammen",
   "Wenn Design und Anforderungen zusammenwirken"
  ],
  "rg": [
   "Gestaltungsarbeit braucht Übung",
   "Nicht für Anforderungsverwaltung gedacht",
   "Lizenzkosten für Teams"
  ],
  "vk": [],
  "bn": "Als Ersatz für Anforderungsverwaltung",
  "pr": "",
  "em": "",
  "qu": [
   "Figma: Hilfe-Center (help.figma.com)",
   "Figma: Learn Design Prototyping (figma.com)"
  ],
  "io": null,
  "li": [],
  "tools": [],
  "s": "entwurf",
  "sp": [
   "prototyping",
   "usability-test",
   "empathy-map",
   "persona",
   "customer-journey-map",
   "wireframes",
   "mvp-poc"
  ]
 },
 {
  "id": "cucumber",
  "n": "Cucumber",
  "c": "tool",
  "f": "werkzeug",
  "m": "beide",
  "ph": "alle",
  "t": "Testautomatisierung",
  "kz": "",
  "k": "Führt Akzeptanzkriterien im Format Gegeben, Wenn, Dann (Gherkin) als automatische Tests aus. Verbindet Anforderung und Test.",
  "aufwand": "",
  "ab": [
   "Szenarien in Gherkin schreiben",
   "Schritte mit Testcode verbinden",
   "Szenarien bei jedem Build ausführen",
   "Ergebnisse als lebende Dokumentation nutzen"
  ],
  "re": [
   "Braucht Disziplin bei der Formulierung",
   "Entwicklungsaufwand für den Testcode",
   "Zu viele Szenarien verlangsamen den Build"
  ],
  "bsp": null,
  "zw": "Cucumber führt Akzeptanzkriterien im Format Gegeben-Wenn-Dann (Gherkin) als automatisierte Tests aus. So verbindet es Anforderung und Test in einer lesbaren Form.",
  "wa": [
   "Wenn Kriterien als lebende Dokumentation gelten sollen",
   "Wenn Fachbereich, Test und Entwicklung dieselben Szenarien nutzen"
  ],
  "wn": [
   "Wenn niemand die Szenarien pflegt: Pflegeaufwand wächst",
   "Bei sehr vielen Szenarien, die den Build verlangsamen"
  ],
  "vb": [],
  "nr": "W-07",
  "kt": "Führt Kriterien im Format Gegeben-Wenn-Dann als automatische Tests aus.",
  "ks": [
   "Szenarien in Gherkin schreiben",
   "Mit Testcode verbinden",
   "Bei jedem Build ausführen",
   "Als lebende Dokumentation nutzen"
  ],
  "gw": [
   "Kriterien als lebende Dokumentation",
   "Fachbereich, Test, Entwicklung teilen Szenarien",
   "Wenn Fachbereich und Test Szenarien teilen"
  ],
  "rg": [
   "Braucht Disziplin bei der Formulierung",
   "Entwicklungsaufwand für den Testcode",
   "Zu viele Szenarien verlangsamen den Build"
  ],
  "vk": [],
  "bn": "Niemand pflegt die Szenarien",
  "pr": "",
  "em": "",
  "qu": [
   "Cucumber: Dokumentation (cucumber.io)",
   "Wynne, M., Hellesøy, A.: The Cucumber Book (Pragmatic Bookshelf, 2012)"
  ],
  "io": null,
  "li": [],
  "tools": [],
  "s": "entwurf",
  "sp": [
   "abnahmetest",
   "akzeptanzkriterien",
   "example-mapping",
   "gherkin-bdd"
  ]
 },
 {
  "id": "enterprise-architect",
  "n": "Enterprise Architect",
  "c": "tool",
  "f": "werkzeug",
  "m": "beide",
  "ph": "alle",
  "t": "Modellierungswerkzeug",
  "kz": "",
  "k": "Umfassendes Modellierungswerkzeug für UML, BPMN und Anforderungen mit gemeinsamem Modell und Rückverfolgbarkeit.",
  "aufwand": "",
  "ab": [
   "Use Cases, Aktivitäts- und Zustandsdiagramme modellieren",
   "Anforderungen mit Modellelementen verknüpfen",
   "Berichte und Dokumente aus dem Modell erzeugen",
   "Modelle im Team gemeinsam pflegen"
  ],
  "re": [
   "Hoher Einarbeitungsaufwand",
   "Lizenzkosten",
   "Für kleine Vorhaben oft zu schwergewichtig"
  ],
  "bsp": null,
  "zw": "Enterprise Architect ist ein umfassendes Modellierungswerkzeug für UML, BPMN und Anforderungen mit einem gemeinsamen Modell und Rückverfolgbarkeit.",
  "wa": [
   "Bei grossen Vorhaben mit gemeinsamem Modell",
   "Wenn Berichte und Dokumente aus dem Modell erzeugt werden sollen"
  ],
  "wn": [
   "Bei kleinen Vorhaben: oft zu schwergewichtig",
   "Wenn der Einarbeitungsaufwand nicht gerechtfertigt ist"
  ],
  "vb": [],
  "nr": "W-08",
  "kt": "Modellierungswerkzeug für UML, BPMN und Anforderungen mit gemeinsamem Modell.",
  "ks": [
   "UML und BPMN modellieren",
   "Anforderungen verknüpfen",
   "Berichte aus dem Modell",
   "Im Team gemeinsam pflegen"
  ],
  "gw": [
   "Grosse Vorhaben mit gemeinsamem Modell",
   "Berichte aus dem Modell erzeugen",
   "Wenn Doku aus dem Modell entstehen soll"
  ],
  "rg": [
   "Hoher Einarbeitungsaufwand",
   "Lizenzkosten",
   "Für kleine Vorhaben oft zu schwergewichtig"
  ],
  "vk": [],
  "bn": "Kleine Vorhaben: oft zu schwergewichtig",
  "pr": "",
  "em": "",
  "qu": [
   "Sparx Systems: Enterprise Architect Benutzerhandbuch (sparxsystems.com)",
   "Sparx Systems: Enterprise Architect Dokumentation (sparxsystems.com)"
  ],
  "io": null,
  "li": [],
  "tools": [],
  "s": "entwurf",
  "sp": [
   "use-cases",
   "aktivitaetsdiagramm",
   "datenmodell",
   "domaenenmodell",
   "klassendiagramm",
   "sequenzdiagramm",
   "use-case-diagramm",
   "zustandsdiagramm"
  ]
 },
 {
  "id": "azure-devops",
  "n": "Azure DevOps",
  "c": "tool",
  "f": "werkzeug",
  "m": "beide",
  "ph": "alle",
  "t": "Ticket- und Entwicklungsplattform",
  "kz": "",
  "k": "Plattform von Microsoft für Backlog, Boards, Code, Builds und Tests an einem Ort.",
  "aufwand": "",
  "ab": [
   "Backlog mit Epics, Features und Stories führen",
   "Sprints und Boards planen",
   "Akzeptanzkriterien an Work Items festhalten",
   "Szenarien mit Testplänen und Pipelines verknüpfen"
  ],
  "re": [
   "Viele Einstellungen, Konvention im Team nötig",
   "Modelle und Zeichnungen nur als Anhang",
   "Lizenzkosten und Bindung an Microsoft-Welt"
  ],
  "bsp": null,
  "zw": "Azure DevOps verbindet Anforderungsverwaltung mit Entwicklung: Work Items (Epics, Features, Stories, Bugs), Boards, Sprints, Repositories, Pipelines und Testpläne. Anforderungen lassen sich mit Code, Builds und Tests verknüpfen und so von der Idee bis zum Release verfolgen.",
  "wa": [
   "Wenn Anforderungen und Entwicklung in einer Umgebung zusammenlaufen sollen",
   "Wenn die Organisation schon im Microsoft-Umfeld arbeitet",
   "Wenn Rückverfolgung von der Anforderung zum Test nötig ist"
  ],
  "wn": [
   "Für Zeichnungen und Modelle: dort Miro oder draw.io",
   "Für kleine Teams, die nur ein einfaches Board brauchen",
   "Wenn niemand Konventionen und Arbeitsabläufe pflegt"
  ],
  "vb": [],
  "nr": "W-09",
  "kt": "Backlog, Boards, Code und Tests in einer Plattform: Anforderungen bis zum Test verfolgbar.",
  "ks": [
   "Backlog und Stories führen",
   "Sprints und Boards planen",
   "Kriterien an Items halten",
   "Tests und Builds verknüpfen"
  ],
  "gw": [
   "Anforderung und Entwicklung zusammen",
   "Microsoft-Umfeld besteht",
   "Rückverfolgung bis zum Test"
  ],
  "rg": [
   "Viele Einstellungen, Konvention im Team nötig",
   "Modelle und Zeichnungen nur als Anhang",
   "Lizenzkosten und Bindung an Microsoft-Welt"
  ],
  "vk": [],
  "bn": "Für Zeichnungen: besser Miro oder draw.io",
  "pr": "",
  "em": "",
  "qu": [
   "Microsoft: Azure DevOps Dokumentation (learn.microsoft.com)",
   "Microsoft: Azure Boards, Work Items (learn.microsoft.com)"
  ],
  "io": null,
  "li": [],
  "tools": [],
  "s": "entwurf",
  "sp": [
   "gherkin-bdd",
   "user-stories",
   "product-backlog",
   "story-points"
  ]
 },
 {
  "id": "balsamiq",
  "n": "Balsamiq",
  "c": "tool",
  "f": "werkzeug",
  "m": "beide",
  "ph": "alle",
  "t": "Wireframe-Werkzeug",
  "kz": "",
  "k": "Werkzeug für schnelle, bewusst handgezeichnet wirkende Wireframes.",
  "aufwand": "",
  "ab": [
   "Bildschirme aus Bausteinen skizzieren",
   "Navigation zwischen Bildschirmen verlinken",
   "Skizzen mit Nutzern und Fachbereich durchsprechen",
   "Ergebnisse als Bild oder PDF in Anforderungen einbetten"
  ],
  "re": [
   "Bewusst grob: kein Ersatz für Gestaltungsentwurf",
   "Wenige Möglichkeiten für interaktive Prototypen",
   "Lizenz oder Abo nötig"
  ],
  "bsp": null,
  "zw": "Balsamiq erzeugt Wireframes im Skizzenstil. Die rohe Optik lenkt von Farben und Schriften ab und lädt zur Diskussion über Aufbau und Inhalt ein. Vorgefertigte Bausteine und einfache Verlinkung machen auch kleine Klickstrecken schnell möglich.",
  "wa": [
   "Wenn früh Struktur und Inhalt einer Oberfläche besprochen werden",
   "Wenn schnelle Skizzen wichtiger sind als Gestaltung",
   "Wenn Fachbereich und Entwicklung gemeinsam skizzieren"
  ],
  "wn": [
   "Für fertige Gestaltung und Designsysteme: dort Figma",
   "Für aufwendige, animierte Prototypen",
   "Wenn eine Gestaltungsvorgabe exakt eingehalten werden muss"
  ],
  "vb": [],
  "nr": "W-10",
  "kt": "Wireframes im Skizzenstil: schnell Aufbau und Inhalt einer Oberfläche besprechen.",
  "ks": [
   "Bildschirme skizzieren",
   "Navigation verlinken",
   "Mit Nutzern durchsprechen",
   "Als Bild einbetten"
  ],
  "gw": [
   "Struktur früh besprochen wird",
   "Skizze vor Gestaltung geht",
   "Fachbereich und Technik gemeinsam skizzieren"
  ],
  "rg": [
   "Bewusst grob: kein Ersatz für Gestaltungsentwurf",
   "Wenige Möglichkeiten für interaktive Prototypen",
   "Lizenz oder Abo nötig"
  ],
  "vk": [],
  "bn": "Für fertige Gestaltung: besser Figma",
  "pr": "",
  "em": "",
  "qu": [
   "Balsamiq: Dokumentation (balsamiq.com)",
   "Garrett, J. J.: The Elements of User Experience (New Riders, 2. Auflage 2010)"
  ],
  "io": null,
  "li": [],
  "tools": [],
  "s": "entwurf",
  "sp": [
   "prototyping",
   "wireframes"
  ]
 }
];
const SETS = [{"id":"workshop-koffer","n":"Workshop-Koffer","m":"W","s":["workshop","event-storming","story-mapping","impact-mapping","moscow","persona","miro","brainstorming","dot-voting","fokusgruppe","empathy-map","example-mapping","design-thinking","lean-canvas"]},{"id":"backlog-aufbauen","n":"Backlog aufbauen","m":"B","s":["persona","user-stories","akzeptanzkriterien","story-splitting","story-mapping","product-backlog","refinement","dor-dod","example-mapping","jobs-to-be-done","spike","gherkin-bdd","wireframes"]},{"id":"schaetzen-planen","n":"Schätzen und Planen","m":"S","s":["planning-poker","story-points","wsjf","roadmap","sprint-planning","risikoanalyse","rice","affinity-estimation","release-planning","kosten-nutzen","retrospektive","value-vs-effort","cost-of-delay","mvp-poc"]},{"id":"spezifikation-klassisch","n":"Spezifikation klassisch","m":"K","s":["kontextdiagramm","use-case-diagramm","use-cases","aktivitaetsdiagramm","nfr","pflichtenheft","review","traceability","entscheidungstabelle","datenmodell","sequenzdiagramm","anforderungsschablonen","srs","anforderungsreview","klassendiagramm"]},{"id":"prozesse-verstehen","n":"Prozesse verstehen","m":"P","s":["beobachtung","event-storming","aktivitaetsdiagramm","bpmn","geschaeftsregeln","glossar","rich-picture","customer-journey-map","contextual-inquiry","value-proposition-canvas","prozessanalyse","gap-analyse","root-cause-analyse","capability-map"]}];
const VERGLEICHE = [{"a":"user-stories","b":"use-cases","satz":"Kannst du nachfragen, reicht die Story. Muss das Papier allein sprechen, nimm den Use Case."},{"a":"moscow","b":"wsjf","satz":"MoSCoW sagt, was fehlen darf. WSJF sagt, was zuerst kommt."},{"a":"interview","b":"beobachtung","satz":"Im Interview hörst du, was jemand glaubt zu tun. Beim Beobachten siehst du es."},{"a":"interview","b":"fragebogen","satz":"Das Interview findet die Frage. Der Fragebogen zählt die Antworten."},{"a":"five-whys","b":"root-cause-analyse","satz":"Eine Kette von Gründen: 5 Whys. Mehrere mögliche Ursachen: Ishikawa."},{"a":"persona","b":"empathy-map","satz":"Die Persona sagt, für wen ihr baut. Die Empathy Map zeigt einen einzigen Moment."},{"a":"planning-poker","b":"affinity-estimation","satz":"Fünf Stories genau: Poker. Vierzig Stories grob: Affinity."},{"a":"aktivitaetsdiagramm","b":"bpmn","satz":"Bleibt der Ablauf im System, reicht das Aktivitätsdiagramm. Wechselt er die Abteilung, nimm BPMN."},{"a":"wireframes","b":"prototyping","satz":"Über ein Wireframe spricht man. Einen Prototyp probiert man aus."},{"a":"spike","b":"mvp-poc","satz":"Der Spike beantwortet eine Frage im Team. Das MVP stellt sie echten Gästen."},{"a":"review","b":"abnahmetest","satz":"Das Review prüft Papier, bevor es teuer wird. Der Abnahmetest prüft das Ergebnis."},{"a":"usability-test","b":"fokusgruppe","satz":"Willst du wissen, ob es geht, lass es tun. Willst du wissen, was sie denken, lass sie reden."},{"a":"business-model-canvas","b":"lean-canvas","satz":"Besteht das Geschäft schon, nimm das Business Model Canvas. Ist noch alles Annahme, das Lean Canvas."},{"a":"glossar","b":"domaenenmodell","satz":"Das Glossar erklärt die Wörter. Das Domänenmodell zeigt, wie sie zusammenhängen."},{"a":"domaenenmodell","b":"datenmodell","satz":"Das Domänenmodell versteht der Fachbereich. Das Datenmodell braucht die Datenbank."},{"a":"akzeptanzkriterien","b":"gherkin-bdd","satz":"Kriterien liest ein Mensch. Gherkin führt auch der Computer aus."},{"a":"roadmap","b":"release-planning","satz":"Die Roadmap nennt Ziele. Der Releaseplan rechnet, was hineinpasst."},{"a":"product-backlog","b":"story-mapping","satz":"Das Backlog zeigt die Reihenfolge. Die Story Map zeigt, ob ein ganzer Weg entsteht."},{"a":"pflichtenheft","b":"srs","satz":"Zwei Firmen, ein Vertrag: Lasten- und Pflichtenheft. Ein Team, eine Referenz: SRS."},{"a":"value-vs-effort","b":"rice","satz":"Zwölf Ideen an der Wand: Matrix. Streit über Zahlen: RICE."},{"a":"cost-of-delay","b":"kosten-nutzen","satz":"Cost of Delay fragt, was Warten kostet. Kosten-Nutzen fragt, ob es sich überhaupt lohnt."},{"a":"brainstorming","b":"workshop","satz":"Brainstorming liefert Ideen. Ein Workshop muss mit einem Entscheid enden."},{"a":"entscheidungstabelle","b":"geschaeftsregeln","satz":"Eine Regel, ein Satz. Kommen mehrere Bedingungen zusammen, wird es eine Tabelle."},{"a":"zustandsdiagramm","b":"aktivitaetsdiagramm","satz":"Folgst du einem Ding, zeichne Zustände. Folgst du der Arbeit, zeichne Aktivitäten."}];
