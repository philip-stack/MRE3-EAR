/* Folienerklärungen Kapitel 8 */
window.FOLIEN = window.FOLIEN || [];
window.FOLIEN.push(
  {
    k: 8, n: 4, stern: true, titel: "Foundation Models: Einführung",
    kern: "Einmal riesig vortrainieren, dann für viele Aufgaben verwenden.",
    erkl: String.raw`<p>Klassisch baut man für jede Aufgabe ein eigenes Netz. Das hat drei Probleme. Training von null ist teuer, für die Zieldomäne fehlen oft annotierte Daten, und alle Modelle lernen dieselbe Welt immer wieder neu.</p><p>Ein Foundation Model ist wie eine gute Allgemeinbildung. Wer sie hat, lernt einen neuen Beruf schneller. Das Ziel sind <strong>universelle Repräsentationen</strong>.</p>`,
    merk: ["Drei Probleme: Aufwand, fehlende annotierte Daten, Redundanz", "Lösung: gleiche Semantik für viele Aufgaben, Vortraining auf riesigen und vielfältigen Datensätzen", "Ziel: universelle Repräsentationen", "Training von Grund auf ist rechenintensiv, datenintensiv und langwierig"]
  },
  {
    k: 8, n: 5, titel: "Latenter Raum",
    kern: "Das Modell legt alles auf eine innere Landkarte, auf der Ähnliches nahe beisammen liegt.",
    erkl: String.raw`<p>Der latente Raum ist die interne Darstellung der Eingabe. Ein Hundefoto liegt neben anderen Hundefotos, weit weg von Autos.</p><ul><li><strong>Lineare Separierbarkeit</strong>: Klassen lassen sich mit einer einfachen Grenze trennen.</li><li><strong>Invarianz</strong>: Dreht man das Bild, bleibt die Repräsentation gleich.</li><li><strong>Äquivarianz</strong>: Dreht man das Bild, ändert sie sich vorhersagbar mit.</li><li><strong>Dekomposition</strong>: Jeder Faktor (Farbe, Form) steht für sich.</li><li><strong>Universalität</strong>: Klappt auch in neuen Domänen ohne Fine-Tuning.</li></ul>`,
    merk: ["Definition latenter Raum", "Fünf Ziele guter Repräsentationen", "Invarianz und Äquivarianz unterscheiden"]
  },
  {
    k: 8, n: 6, titel: "DINOv2",
    kern: "Ein Schüler lernt von einem Lehrer, dass verschiedene Ausschnitte dasselbe Bild zeigen.",
    erkl: String.raw`<p>Es gibt keine Beschriftungen. Aus einem Bild schneidet man große (global) und kleine (local) Ausschnitte. Beide Modelle sollen dafür ähnliche Features liefern. Das ist der <strong>DINO Loss</strong>.</p><p>Eine faule Lösung wäre, für alles dasselbe auszugeben. Dagegen hilft der <strong>Koleo Loss</strong>, er maximiert die Entropie und verteilt die Features im Raum.</p><p>Optimiert wird nur der Student. Der Teacher folgt seinen Gewichten langsam nach. Das stabilisiert das Training.</p>`,
    merk: ["Training mit Millionen unbeschrifteter Bilder", "Zwei Ziele: Unterschied zwischen Ausschnitten minimieren, Entropie maximieren", "Rollen von Teacher und Student", "Ergebnis: invariante, geometrisch strukturierte Repräsentationen"],
    achtung: "Die Folie nennt das Verfahren Joint Embedding Predictive Architecture. In der Literatur gilt DINOv2 als Self-Distillation."
  },
  {
    k: 8, n: 7, stern: true, titel: "Vision Language Modelle 1",
    kern: "Text und Bild landen im selben Raum, dadurch kann man sie direkt vergleichen.",
    erkl: String.raw`<p>CLIP hat zwei Encoder. Einer liest Text, der andere Bilder. Beide geben einen Vektor mit 512 Zahlen aus. Das Foto eines Hundes und der Satz »ein Hund« ergeben fast dieselbe Richtung.</p><p>Man vergleicht mit der <strong>Kosinus-Ähnlichkeit</strong>. Hoher Wert heißt gleiche Bedeutung.</p><p>Das fett gedruckte »ein« auf der Folie ist wichtig. Das <em>ganze</em> Bild wird zu einem einzigen Vektor. Wo der Hund ist, weiß man nicht.</p>`,
    merk: ["Definition VLM: Mapping von Sprache und Bild in den gleichen Feature-Space", "CLIP: gemeinsames Training, je ein Vektor der Länge 512", "Semantische Ähnlichkeit = hohe Kosinus-Ähnlichkeit"],
    achtung: "Als Datensatz nennt die Folie COCO als Beispiel. CLIP selbst wurde mit rund 400 Millionen Bild-Text-Paaren aus dem Web trainiert."
  },
  {
    k: 8, n: 8, titel: "Vision Language Modelle 2: CLIP",
    kern: "Trainieren mit richtigen Paaren, dann Klassen als Text formulieren und vergleichen.",
    erkl: String.raw`<ol><li><strong>Contrastive pre-training.</strong> $N$ Bilder und $N$ Texte ergeben eine Tabelle. Auf der Diagonale (blau) stehen die richtigen Paare, sie sollen ähnlich werden. Alle anderen sollen unähnlich werden.</li><li><strong>Klassifikator aus Text.</strong> Aus jedem Klassennamen wird ein Satz, zum Beispiel »A photo of a dog«.</li><li><strong>Zero-shot prediction.</strong> Neues Bild encodieren und mit allen Sätzen vergleichen. Der ähnlichste gewinnt.</li></ol><p>Neue Klassen kosten nur einen neuen Satz, kein neues Training.</p>`,
    merk: ["Drei Stufen erklären", "Bedeutung der Diagonale", "Zero-Shot erklären"],
    achtung: "Die Folie spricht von dreistufigem Training. Trainiert wird nur in Stufe 1."
  },
  {
    k: 8, n: 9, titel: "Ähnlichkeitsmaße",
    kern: "Euklidisch misst den Abstand, Kosinus den Winkel zwischen zwei Vektoren.",
    erkl: String.raw`<p>$$d(f_i, f_j) = \|f_i - f_j\|_2$$ $$\text{sim}_{\cos}(f_i, f_j) = \frac{f_i \cdot f_j}{\|f_i\|\,\|f_j\|}$$</p><p>Achtung bei der Richtung. Bei der Distanz ist <strong>klein</strong> gut, beim Kosinus ist <strong>groß</strong> gut. Im Beispiel »Skiing in the mountains« hat das Skibild die kleinste Distanz (1,211) und den größten Kosinus (0,267).</p><p>Rechenbeispiel. $f_1 = (3, 4)$ und $f_2 = (4, 3)$ ergeben $\frac{12 + 12}{5 \cdot 5} = 0{,}96$.</p>`,
    merk: ["Beide Formeln", "Klein ist gut gegen groß ist gut", "Beide Maße für 2D-Vektoren berechnen und Klasse bestimmen"]
  },
  {
    k: 8, n: 10, titel: "Features pro Pixel",
    kern: "Um zu wissen, wo etwas ist, wendet man CLIP auf viele Bildausschnitte an.",
    erkl: String.raw`<p>CLIP liefert nur einen Vektor pro Bild. Also schneidet man das Bild in Stücke verschiedener Größe, berechnet für jedes einen Vektor und <strong>interpoliert</strong> dazwischen. So bekommt jeder Pixel ein Feature.</p><p>Weil die Ausschnitte groß sind und interpoliert wird, ist die Heatmap <strong>unscharf</strong>.</p>`,
    merk: ["Problem, Lösung und Nachteil je in einem Satz"]
  },
  {
    k: 8, n: 11, titel: "Nachteile gängiger Foundation Models",
    kern: "Jedes Modell hat seine eigene Schwäche: verschwommen, verrauscht oder grob.",
    erkl: String.raw`<p>Oben im Bild sucht CLIP »Lilie« und »Vase«. Die Heatmap trifft ungefähr, ist aber verschwommen. Unten rauscht MaskCLIP von Feld zu Feld. DINO hat nur ein Feature pro Patch, also eine niedrige Auflösung.</p>`,
    merk: ["Probleme abhängig von Modalität, Trainingsdaten und Architektur", "Je Modell die Schwäche: Multi-Scale CLIP verschwommen, MaskCLIP blickwinkelabhängiges Rauschen, DINO nur ein Feature pro Patch"]
  },
  {
    k: 8, n: 12, stern: true, titel: "SLAM als Lösung",
    kern: "Aus vielen Blickwinkeln gemittelt, werden unscharfe Features scharf.",
    erkl: String.raw`<p>Ein einzelnes Bild ist verrauscht. SLAM kennt die Pose jedes Bildes und weiß dadurch, welche Pixel denselben Punkt der Welt zeigen. Bringt man ihre Features zusammen, mittelt sich das Rauschen weg.</p><p>Der Nachteil ist der Speicher. Ein Karteneintrag hatte bisher 1 Wert für die Belegung und 3 für die Farbe. Jetzt kommen 512 dazu, zusammen <strong>516 Werte</strong>. Darum braucht man optimierte Kartendarstellungen.</p>`,
    merk: ["Idee: geometrische Übereinstimmung aus mehreren Blickwinkeln", "Vorteil: geometrisch konsistente Einbettung von Semantik", "$p_{occ} \\in \\mathbb R^1$, $p_{rgb} \\in \\mathbb R^3$, $p_{feat} \\in \\mathbb R^{512}$", "Speicherbedarf einer Karte ausrechnen", "Nachteil: hohe Komplexität und benötigte Rechenleistung"]
  },
  {
    k: 8, n: 13, titel: "VLM-Karten in NeRF (LERF)",
    kern: "Dieselbe Suche, links nur im Bild und rechts in der 3D-Karte.",
    erkl: String.raw`<p>Vergleiche die Spalten »2D CLIP« und »LERF«. Bei »lily« leuchtet links ein Fleck, rechts genau die Blüten. Das ist der Beweis für die Idee von F12. Die Relevanz ist jeweils die Kosinus-Ähnlichkeit zwischen Prompt und Feature.</p>`,
    merk: ["Warum LERF schärfer ist als 2D CLIP"]
  },
  {
    k: 8, n: 14, titel: "VLM-Karten im Occupancy Grid (RayFronts)",
    kern: "Auch große Außenkarten lassen sich mit einem Suchwort durchsuchen.",
    erkl: String.raw`<p>Links die semantische Karte, in der Mitte die Ähnlichkeit zur Suche »Picnic Table«, rechts das Zielbild. Der helle Fleck ist der Treffer. Gesucht werden kann mit Text oder mit einem Bild, weil beide im selben Raum liegen.</p>`,
    merk: ["Suche per Text-Prompt oder Zielbild"]
  },
  {
    k: 8, n: 16, stern: true, titel: "Semantic SLAM: So What",
    kern: "Weltwissen aus dem Vortraining trifft auf Szenenwissen aus dem SLAM.",
    erkl: String.raw`<table><thead><tr><th></th><th>Pretraining</th><th>Optimierung</th></tr></thead><tbody><tr><td>Daten</td><td>historisch</td><td>aktuelle Sensordaten</td></tr><tr><td>Wissen</td><td>global, Weltwissen</td><td>lokal, Szenenwissen</td></tr><tr><td>Beispiel</td><td>Foundation Model</td><td>Mapping, SLAM</td></tr></tbody></table><p>Das Vortraining weiß, wie ein Sessel aussieht. SLAM weiß, wo <em>dieser</em> Sessel steht. Beides ist Lernen. Zusammen ergibt das <strong>Spatial AI</strong>, also gleichzeitiges Verständnis von Geometrie und Semantik.</p>`,
    merk: ["Zwei Formen von Reasoning mit Gegenüberstellung", "Beide Schritte sind Lernen und müssen nicht strikt getrennt sein", "Definition Spatial AI", "Verschmelzung von State Estimation, Computer Vision, SLAM und Regelungstechnik"]
  },
  {
    k: 8, n: 17, titel: "Spatial AI und Bitter Lesson",
    kern: "Langfristig gewinnt Lernen mit viel Rechenleistung gegen handgemachte Regeln.",
    erkl: String.raw`<p>Die Idee ist, immer mehr ins Vortraining zu verlagern, bis im Feld nur noch Inferenz nötig ist.</p><p>Die <strong>Bitter Lesson</strong> von Rich Sutton sagt, dass Suche und Lernen langfristig besser skalieren als handgemachte Heuristiken. »Bitter« ist das, weil mühsam eingebautes Expertenwissen am Ende verliert. Ob das vollständig für Robotik gilt, ist offen.</p>`,
    merk: ["Aussage der Bitter Lesson", "Offene Frage zur Robotik"]
  },
  {
    k: 8, n: 18, titel: "Ende-zu-Ende gelerntes SLAM: VGGT",
    kern: "Bilder hinein, 3D-Szene heraus, ohne klassischen SLAM-Algorithmus dazwischen.",
    erkl: String.raw`<p>Ein großer Transformer schätzt Kamerapose, Kalibrierung und Tiefenbilder direkt aus RGB-Bildern. Man braucht keine Kalibrierung und es geht auf der GPU schnell.</p><p>Diskussion »Warum überhaupt noch SLAM?« Die Antwort steht auf F19 und F27.</p>`,
    merk: ["Eingabe, Ausgabe, Architektur", "Vorteile: kamera-agnostisch, schnell, keine Kalibrierung"]
  },
  {
    k: 8, n: 19, stern: true, titel: "Nachteile von gelerntem SLAM",
    kern: "Speicher, fehlende Sensorvielfalt und fehlende Erklärbarkeit.",
    erkl: String.raw`<ul><li><strong>Speicher.</strong> Alle Bilder müssen gleichzeitig in die GPU. Eine Stunde Fahrt passt nicht hinein. Klassisches SLAM kann dagegen laufend weiterarbeiten.</li><li><strong>Modalitäten.</strong> Bei Nebel würde Radar helfen, für echte Meter Lidar. Das Modell kennt nur Bilder.</li><li><strong>Erklärbarkeit.</strong> Geht etwas schief, weiß niemand warum. Man hofft auf die Robustheit der semantischen Organisation im Modell.</li></ul>`,
    merk: ["Drei Nachteile mit je einem Beispiel"]
  },
  {
    k: 8, n: 20, titel: "Interne Repräsentation 1",
    kern: "Man schaut dem Modell beim Denken zu und fragt sich, was in der Mitte passiert.",
    erkl: String.raw`<p>Die Pipeline hat drei Teile. Der <strong>ViT-Backbone</strong> (DINOv2) erkennt Inhalte, <strong>Multi-View Attention</strong> verbindet die Bilder, der <strong>DPT Head</strong> erzeugt die Tiefe. Die bunten Bilder sind PCA-Ansichten der Features. Links sieht man noch das Motiv, rechts schon Geometrie. Die Mitte ist als Frage offen.</p>`,
    merk: ["Drei Teile und ihre Aufgabe", "Ausgaben: Tiefe, Kameraposen, Kalibrierung"]
  },
  {
    k: 8, n: 21, titel: "Interne Repräsentation 2",
    kern: "In der Mitte entsteht ein glatter Farbverlauf, der wie eine Position im Bild aussieht.",
    erkl: String.raw`<p>Die Auflösung der Fragezeichen. Statt des Motivs sieht man weiche Verläufe. Das lässt sich so deuten, dass das Modell dort räumliche Beziehungen statt Bildinhalt darstellt (eigene Deutung). Niemand hat ihm das vorgegeben. Das passt zum Punkt »nicht erklärbar« von F19.</p>`,
    merk: ["Unterschied zwischen Anfang (Inhalt), Mitte (räumlich) und Ende (dichte Vorhersage)"]
  },
  {
    k: 8, n: 22, titel: "SpatialLM 1",
    kern: "Ein Sprachmodell liest eine Punktwolke und schreibt auf, welche Objekte wo stehen.",
    erkl: String.raw`<p>Sprachmodelle können mit Punktwolken nichts anfangen. Darum übersetzt ein spezieller Encoder die Punktwolke in Tokens, das sind Wortbausteine. Dann beschreibt das LLM die Szene.</p><p>Pipeline zum Merken: Punktwolke (z. B. aus SLAM) → Encoder → Tokenisierung → LLM → strukturierte Szene → Textabfragen.</p>`,
    merk: ["Pipeline in Reihenfolge", "Problem: LLMs nehmen keine räumlichen Zusammenhänge wahr", "Ausgabe: Raum-Layout, Wände, Türen, Fenster, 3D-Bounding-Boxes"]
  },
  {
    k: 8, n: 23, titel: "SpatialLM 2: Ergebnis",
    kern: "Aus Millionen Punkten wird eine kurze Liste beschrifteter Boxen.",
    erkl: String.raw`<p>TV, Sofa, Vorhang und Tür haben je eine Box. Das ist viel weniger Speicher als ein Feature pro Punkt, und jedes Objekt ist eine eigene Instanz.</p>`,
    merk: ["Begriff objektinstanz-basierte Karte"]
  },
  {
    k: 8, n: 24, stern: true, titel: "Nutzung in der Roboterregelung",
    kern: "Aus der Ähnlichkeit wird eine Costmap, aber große Szenen werden zu langsam.",
    erkl: String.raw`<p>Das Ergebnis der letzten Verfahren ist eine <strong>dichte, flache</strong> Repräsentation. Jeder Punkt hat eine Ähnlichkeit zum Suchwort. »Flach« heißt ohne Ordnung, eine einzige lange Liste.</p><p>Der Vorteil ist die einfache Verwendung. Ähnlichkeit zu »Rasen« wird zu hohen Kosten, und der Roboter fährt außen herum.</p><p>Der Nachteil ist, dass man für jede Suche alle Einträge ansehen muss. Doppelt so große Karte, doppelt so lange Suche. Das ist die lineare Komplexität.</p>`,
    merk: ["Dichte, flache Repräsentation erklären", "Vorteil: direkt weiterverwendbar, z. B. als Costmap", "Nachteil: skaliert schlecht, bestenfalls lineare Komplexität"]
  },
  {
    k: 8, n: 25, titel: "Hierarchische Repräsentationen",
    kern: "Statt alles zu durchsuchen, geht man vom Groben ins Feine.",
    erkl: String.raw`<p>Den Octree kennst du aus Kapitel 2. Er ist eine <em>geometrische</em> Hierarchie. Große Würfel ohne Treffer schließt man sofort aus.</p><p>Ein <strong>Knowledge Graph</strong> macht dasselbe mit Bedeutung. Der Herd ist Teil der Küche, die Küche Teil der Wohnung. Suchst du den Herd, musst du nicht im Schlafzimmer schauen. Welche Beziehungen es gibt, legt die <strong>Ontologie</strong> fest.</p>`,
    merk: ["Octree rein geometrisch gegen Knowledge Graph semantisch", "Begriff Ontologie", "Beispiel Herd, Küche, Wohnung"]
  },
  {
    k: 8, n: 26, titel: "ConceptGraphs",
    kern: "Objekte werden Knoten, ihre Beziehungen Kanten, und ein LLM beantwortet Fragen dazu.",
    erkl: String.raw`<p>Von links nach rechts. Aus RGB-D-Bildern werden Objekte erkannt und über mehrere Bilder zu einer 3D-Karte verbunden. Jedes Objekt wird ein Knoten. Ein LLM fügt Beziehungen hinzu, etwa »liegt auf«. Der fertige Szenengraph dient für Navigation und Manipulation.</p><p>Die Zuordnung zwischen Beobachtung und Objekt ist wieder das Datenassoziationsproblem aus Kapitel 5.</p>`,
    merk: ["Ablauf grob beschreiben", "Knoten = Objekte, Kanten = Beziehungen"]
  },
  {
    k: 8, n: 27, stern: true, titel: "EAR: So What?",
    kern: "Gelernte Modelle übernehmen vieles, aber für Sicherheit und Nachvollziehbarkeit braucht es weiterhin SLAM.",
    erkl: String.raw`<p><strong>VLA-Modelle</strong> gehen direkt vom Satz zur Bewegung. »Räum den Tisch ab« wird zu Stellgrößen, ohne ausdrückliche Karte dazwischen.</p><p>»Wozu dann noch SLAM?« hat zwei Antworten. Manchmal <em>ist</em> die Karte das Ziel, etwa bei Search and Rescue. Und vollständig gelernte Systeme geben keine Sicherheits- und Robustheitsgarantien.</p><p>Dazu kommt das Recht. Der <strong>EU AI Act</strong> verlangt bei Hochrisiko-AI Dokumentation, Monitoring und Safety. Entscheidungen müssen nachvollziehbar sein, und es braucht Fallback-Strategien.</p>`,
    merk: ["Definition VLA: Textinstruktion auf Roboter-Stellgrößen", "Zwei Gründe für SLAM", "EU AI Act: Pflichten (Dokumentation, Monitoring, Safety) sowie Interpretierbarkeit, Robustheit, Fallback", "Verschmelzung von SLAM, Planung und Regelung in gemeinsamen Kartenrepräsentationen", "Implizites Reasoning über die Umgebung im latenten Raum"],
    achtung: "Die Folie setzt autonome Roboter mit Hochrisiko-AI gleich. Rechtlich hängt die Einstufung vom konkreten Einsatz ab."
  }
);
