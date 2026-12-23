# EAR Prüfungsvorbereitung

Lern-Website für die schriftliche Prüfung in Einsatz Autonomer Robotersysteme (MRE3, FH Technikum Wien), Schwerpunkt SLAM.
Folienerklärungen, Skript mit interaktiven Visualisierungen, Fragenkatalog, Merklisten-Trainer, Rechentrainer, Formelblatt und Spickzettel-Baukasten zu allen sieben Foliensätzen.

**Online:** https://philip-stack.github.io/MRE3-EAR/

## Inhalt

| Teil | Umfang |
|---|---|
| Folien erklärt | 200 Folien in einfachen Worten, mit Prüfungswissen, passenden Fragen, Selbsttest und Lernstand |
| Skript | 7 Kapitel (Foliensätze 1, 2, 3, 5, 6, 7, 8), 44 interaktive Visualisierungen |
| Fragenkatalog | 157 Fragen mit Musterantworten, Folienangabe und Bewertungshinweis, 101 davon zu Prüfungsfolien ★ |
| Merklisten-Trainer | 103 Aufzählungen mit genauer Anzahl, eigene Antwort neben der Folienfassung |
| Rechentrainer | 50 Aufgabentypen mit Zufallszahlen, von Hand rechenbar, mit Ergebnisprüfung und Rechenweg |
| Probeklausur | 5 selbst erstellte Klausuren zu je 100 Punkten, Zufallsmischung, 50-Minuten-Countdown, Notenberechnung, druckbar |
| Formelblatt | 122 Formeln, druckbar, mit Abfragemodus |
| Spickzettel-Baukasten | 29 Blöcke, frei auf 8 A4-Seiten verteilbar, als Vorlage zum Abschreiben |

Die Texte sind eigene Zusammenfassungen der Vorlesung. Die Folienbilder unter `folien/` stammen aus der Lehrveranstaltung (Schwaiger und Novotny, FH Technikum Wien), die Rechte liegen bei den Vortragenden. Alle interaktiven Grafiken sind selbst gezeichnet.
Folienangaben wie „F12“ verweisen auf die Foliennummer in der Fußzeile. Folien mit ★ kommen laut Vortragenden immer zur Prüfung.
Eigene Ergänzungen sind als solche markiert. Weicht eine Folie von der Literatur ab, zeigt das Skript die Folienfassung und einen Hinweis. Bei Unklarheiten gelten die Originalfolien.

Der Spickzettel ist nur eine Vorlage. In der Prüfung sind nur handschriftliche Blätter erlaubt, und die Zettel verschiedener Studierender dürfen nicht übereinstimmen.

## Lokal nutzen

`index.html` im Browser öffnen, per Doppelklick. Es braucht keinen Server und keine Internetverbindung.
KaTeX für die Formeln liegt in `vendor/katex/`.

Der Lernfortschritt und die Spickzettel-Auswahl werden im localStorage des Browsers gespeichert. Sie gelten je Browser und Gerät.

## Aufbau

| Pfad | Inhalt |
|---|---|
| `index.html` | Startseite mit Prüfungsinfos, Kapitelübersicht, Fortschritt und Lerntipps |
| `skript/k1-…html` bis `k8-…html` | ein Kapitel je Foliensatz |
| `folien.html`, `assets/folien.js` | Folien erklärt, eine Folie pro Ansicht |
| `fragen.html` | Fragenkatalog, Merklisten-Trainer und Rechentrainer |
| `probeklausur.html`, `assets/probe.js`, `data/probe-*.js` | Probeklausur, keine Altprüfung |
| `formelblatt.html` | alle Formeln, druckbar, mit Abfragemodus |
| `spickzettel.html` | Baukasten für die erlaubten Hilfszettel |
| `assets/core.js`, `assets/style.css` | gemeinsame Funktionen und Layout |
| `assets/viz/kN.js` | Visualisierungen je Kapitel |
| `data/fragen-kN.js`, `data/formeln-kN.js`, `data/spick-kN.js` | Fragen, Formeln und Spickzettel-Blöcke je Kapitel |
| `data/folien-kN.js` | Erklärungen je Folie |
| `folien/kN/Fn.jpg` | Folienbilder je Foliensatz, Dateiname = Foliennummer |
| `data/rechner-basis.js`, `data/rechner-kN.js` | Rechenlogik und Generatoren des Rechentrainers |
| `data/merklisten.js` | Merklisten aus dem Skript, erzeugt mit `node tools/build-merklisten.js` |
| `tools/test-probe.js` | prüft Punktesummen und Rechenergebnisse der Probeklausur |
| `tools/test-rechner.js` | prüft die Rechenlogik mit Node gegen bekannte Werte aus `tools/tests/` |

Alle Skripte sind klassische `<script>`-Dateien ohne Module und ohne `fetch`. Deshalb läuft die Seite auch unter `file://`.
Es gibt keinen Build-Schritt, GitHub Pages liefert den Ordner direkt aus.
