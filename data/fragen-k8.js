/* Fragen zu Kapitel 8, Spatial AI. Antworten sind HTML, Formeln in $…$ bzw. $$…$$. */
window.FRAGEN = window.FRAGEN || [];
window.FRAGEN.push(
  {
    id: "k8-01", k: 8, typ: "aufzaehlen", folie: "F4", stern: true,
    frage: "Welche Probleme des aufgabenspezifischen Deep Learning nennt F4, und wie lösen Foundation Models sie?",
    hinweis: "Drei Probleme und drei Punkte zur Lösung.",
    antwort: String.raw`<strong>Probleme</strong><ol><li>Training großer Modelle von Grund auf ist rechenintensiv, datenintensiv und langwierig.</li><li>Oft keine annotierten Daten in der Zieldomäne</li><li>Redundanz, alle Modelle agieren in der gleichen Welt mit konsistenten Regeln (Physik).</li></ol><strong>Lösung Foundation Models</strong><ol><li>Gleiche Semantik (Sprache, Bilder, Sensorik) für viele Aufgaben</li><li>Vortrainiert auf riesigen, vielfältigen Datensätzen</li><li>Ziel sind universelle Repräsentationen.</li></ol>`,
    bewertung: "Je Punkt ein Sechstel. »Redundanz« ohne Begründung (gleiche Welt, gleiche Physik) gibt nur halb."
  },
  {
    id: "k8-02", k: 8, typ: "definition", folie: "F5",
    frage: "Was ist der latente Raum eines Foundation Models?",
    antwort: String.raw`Die interne Repräsentation der Eingabedaten, kompakt, abstrakt und aufgabenagnostisch. Ähnliche Features bedeuten ähnliche Bedeutung bzw. Semantik.`,
    bewertung: "Interne Repräsentation plus mindestens zwei der drei Eigenschaften und der Zusammenhang Ähnlichkeit ↔ Semantik."
  },
  {
    id: "k8-03", k: 8, typ: "aufzaehlen", folie: "F5",
    frage: "Nenne die fünf Ziele guter Repräsentationen mit kurzer Erklärung.",
    hinweis: "Genau fünf.",
    antwort: String.raw`<ol><li>Lineare Separierbarkeit, lineare Projektion mittels MLP auf den Task</li><li>Invarianz, ändert sich nicht bei Transformationen</li><li>Äquivarianz, reagiert vorhersagbar auf Transformationen</li><li>Dekomposition/Entkoppelung, unabhängige Faktoren, redundanzarm, dekorreliert</li><li>Universalität/Transfer, domänenübergreifend nutzbar, auch ohne Fine-Tuning</li></ol>`,
    bewertung: "Je Ziel mit Erklärung ein Punkt. Invarianz und Äquivarianz vertauscht gibt für beide keinen Punkt."
  },
  {
    id: "k8-04", k: 8, typ: "vergleich", folie: "F5",
    frage: "Grenze Invarianz und Äquivarianz voneinander ab und nenne je ein Robotik-Beispiel.",
    antwort: String.raw`Eine invariante Repräsentation ändert sich bei einer Transformation des Eingangs nicht, $f(Tx) = f(x)$. Die Klasse »Tasse« bleibt zum Beispiel gleich, egal wie die Tasse gedreht ist. Eine äquivariante Repräsentation ändert sich vorhersagbar mit, $f(Tx) = T'f(x)$. Die geschätzte Greifpose dreht sich zum Beispiel mit der Tasse mit.`,
    bewertung: "Beide Definitionen richtig, Beispiele müssen zur jeweiligen Eigenschaft passen. Die Formeln sind eigene Ergänzung und nicht nötig."
  },
  {
    id: "k8-05", k: 8, typ: "erklaeren", folie: "F6",
    frage: "Wie wird DINOv2 trainiert? Beschreibe Daten, Ziele und die Rolle der beiden Modelle.",
    antwort: String.raw`Daten sind Millionen unbeschrifteter Bilder. Der Unterschied zwischen den Repräsentationen verschiedener Bildausschnitte wird minimiert (DINO Loss), gleichzeitig wird die Entropie der Repräsentationen maximiert (Koleo Loss auf den CLS Tokens). Zur Stabilisierung gibt es zwei Modelle. Das feine Modell (Student) wird optimiert, das grobe (Teacher) folgt seinen Gewichten langsam (Model Distillation). Ergebnis sind invariante, geometrisch strukturierte Repräsentationen, gut für geometrische Anwendungen in der Robotik.`,
    bewertung: "Unbeschriftete Daten, beide Optimierungsziele und Teacher folgt Student langsam. Die Folie nennt das JEPA, in der Literatur heißt es Self-Distillation, beides wird akzeptiert."
  },
  {
    id: "k8-06", k: 8, typ: "beschriften", folie: "F6",
    frage: "Skizziere das Trainingsschema von DINOv2 von F6 mit Eingangsbild, Crops, beiden Netzen, Heads und Losses.",
    antwort: String.raw`Eingangsbild → $m = 2$ Global Crops → Teacher ViT (grob) und $n = 2$ Local Crops → Student ViT (fein). Beide Netze mit Patch Head und CLS Head. DINO Loss zwischen Teacher- und Student-Ausgabe, er nähert die Features gleicher Bildausschnitte an. Koleo Loss am Student, er maximiert die Entropie zwischen den CLS Tokens. Pfeil »Anpassung Modellparameter«, der Loss optimiert den Student, der Teacher folgt langsam (Model Distillation).`,
    bewertung: "Alle Blöcke, beide Losses mit ihrer Wirkung und die Richtung Student → Teacher bei der Gewichtsanpassung."
  },
  {
    id: "k8-07", k: 8, typ: "definition", folie: "F7", stern: true,
    frage: "Was ist ein Vision Language Model? Erkläre am Beispiel CLIP, wie Text und Bild verglichen werden.",
    antwort: String.raw`Ein VLM bildet natürliche Sprache und Bilder in den gleichen Feature-Space ab. CLIP trainiert Text- und Bildencoder gemeinsam auf großen Datensätzen. Eine Textphrase ergibt über den Textencoder einen Feature-Vektor der Länge 512, ein Bild über den Bildencoder ebenfalls einen Vektor der Länge 512. Semantisch ähnliche Begriffe und Bilder haben eine hohe Kosinus-Ähnlichkeit.`,
    bewertung: "Gemeinsamer Feature-Space, zwei Encoder, je ein Vektor, Vergleich per Kosinus-Ähnlichkeit. COCO als Trainingsdatensatz ist Folienwortlaut, tatsächlich waren es rund 400 Mio. Web-Bild-Text-Paare."
  },
  {
    id: "k8-08", k: 8, typ: "erklaeren", folie: "F8",
    frage: "Beschreibe die drei Stufen aus der CLIP-Abbildung auf F8. Welche davon ist Training?",
    antwort: String.raw`<ol><li>Contrastive Pre-Training. $N$ Bild-Text-Paare, Matrix $I_i\cdot T_j$, Diagonale (passende Paare) groß, Rest klein.</li><li>Klassifikator aus Label-Text. Jede Klasse in »A photo of a {object}« einsetzen und mit dem Textencoder codieren.</li><li>Zero-Shot-Vorhersage. Bild codieren, Klasse mit größter Ähnlichkeit wählen.</li></ol>Nur Stufe 1 ist Training, Stufen 2 und 3 laufen ohne Gewichtsänderung.`,
    bewertung: "Drei Stufen in richtiger Reihenfolge und die Feststellung, dass nur Stufe 1 trainiert."
  },
  {
    id: "k8-09", k: 8, typ: "rechnen", folie: "F9", stern: true,
    frage: "Text-Feature $t = (4;\\ 3)$, Bild-Features $b_1 = (3;\\ 4)$ und $b_2 = (8;\\ 6)$. Berechne für beide Bilder Kosinus-Ähnlichkeit und euklidische Distanz. Welches Bild ist nach welchem Maß am ähnlichsten? Gegeben: $\\sqrt2 = 1{,}414$.",
    antwort: String.raw`$\lVert t\rVert = 5$, $\lVert b_1\rVert = 5$, $\lVert b_2\rVert = 10$. $$\text{sim}(t, b_1) = \frac{24}{25} = 0{,}96, \qquad \text{sim}(t, b_2) = \frac{50}{50} = 1$$ $$d(t, b_1) = \lVert(1;\ -1)\rVert = 1{,}414, \qquad d(t, b_2) = \lVert(-4;\ -3)\rVert = 5$$ Nach Kosinus ist $b_2$ am ähnlichsten (gleiche Richtung), nach euklidischer Distanz $b_1$.`,
    bewertung: "Vier Zahlenwerte und die zwei unterschiedlichen Sieger. Wer bei $b_2$ nicht durch 10 teilt, bekommt für den Kosinus nichts."
  },
  {
    id: "k8-10", k: 8, typ: "rechnen", folie: "F7–F9", stern: true,
    frage: "Zero-Shot mit CLIP. Bild-Feature $f_B = (1;\\ 1;\\ 1;\\ 1)$, Prompts »Hund« $t_1 = (1;\\ 2;\\ 2;\\ 4)$, »Katze« $t_2 = (2;\\ -1;\\ 4;\\ -2)$, »Auto« $t_3 = (4;\\ -2;\\ -2;\\ 1)$. Welche Klasse wird vorhergesagt?",
    antwort: String.raw`$\lVert f_B\rVert = 2$, alle $\lVert t_j\rVert = 5$. Skalarprodukte 9, 3 und 1. Kosinus $0{,}9$, $0{,}3$ und $0{,}1$. $\arg\max$ ist $t_1$, also »Hund«.`,
    bewertung: "Klasse »Hund« mit den drei Kosinuswerten."
  },
  {
    id: "k8-11", k: 8, typ: "mc", folie: "F9",
    frage: "Welche Aussagen zu Kosinus-Ähnlichkeit und euklidischer Distanz stimmen?",
    optionen: [
      "Die Kosinus-Ähnlichkeit von $f$ und $2f$ ist 1.",
      "Die euklidische Distanz von $f$ und $2f$ ist 0.",
      "Die Kosinus-Ähnlichkeit liegt immer zwischen −1 und 1.",
      "Eine große euklidische Distanz bedeutet hohe Ähnlichkeit.",
      "Bei normierten Vektoren ergeben beide Maße dieselbe Rangfolge."
    ],
    richtig: [0, 2, 4],
    antwort: String.raw`Richtig sind a, c und e. b ist falsch, die Distanz ist $\lVert f\rVert$. d ist falsch, kleine Distanz bedeutet ähnlich. Zu e gilt bei Länge 1 $d = \sqrt{2 - 2\,\text{sim}_{\cos}}$.`,
    bewertung: "Punkte nur bei genau a, c und e."
  },
  {
    id: "k8-12", k: 8, typ: "erklaeren", folie: "F10–F11",
    frage: "Warum braucht man für Karten VLM-Features pro Pixel, wie werden sie mit CLIP erzeugt, und welchen Nachteil hat das?",
    antwort: String.raw`CLIP liefert nur einen Feature-Vektor pro Bild, also nur die Ähnlichkeit zwischen ganzem Bild und Text. Man berechnet die Features deshalb über mehrere, verschieden große Bildausschnitte und interpoliert zwischen den Feature-Punkten. Die resultierende Heatmap ist unscharf (Multi-Scale CLIP → verschwommen).`,
    bewertung: "Problem, Lösung mit Ausschnitten und Interpolation, Nachteil unscharf."
  },
  {
    id: "k8-13", k: 8, typ: "aufzaehlen", folie: "F11",
    frage: "Wovon hängen die Probleme gängiger Foundation Models ab? Nenne außerdem drei Beispiele mit ihrem Nachteil.",
    hinweis: "Drei Abhängigkeiten und drei Beispiele.",
    antwort: String.raw`Abhängig von Modalität, Trainingsdaten und Architektur.<ol><li>Multi-Scale CLIP → verschwommen</li><li>MaskCLIP → blickwinkelabhängiges Rauschen</li><li>DINO (ViT-basierte Modelle) → nur ein Feature pro Patch, niedrige Auflösung</li></ol>`,
    bewertung: "Je Abhängigkeit und je Beispiel mit passendem Nachteil ein Sechstel."
  },
  {
    id: "k8-14", k: 8, typ: "erklaeren", folie: "F12", stern: true,
    frage: "Wie löst SLAM die Nachteile der Foundation Models? Nenne Vor- und Nachteil und den Inhalt eines Karteneintrags.",
    antwort: String.raw`Die Features werden kartiert und aus mehreren Blickwinkeln geometrisch in Übereinstimmung gebracht. Vorteil ist die geometrisch konsistente Einbettung von Semantik in Karten. Nachteil sind hohe Komplexität und Rechenleistung, weil sich jeder Karteneintrag auf $p_{occ}\in\mathbb R^1$, $p_{rgb}\in\mathbb R^3$ und $p_{feat}\in\mathbb R^{512}$ erweitert. Deshalb sind optimierte Kartendarstellungen nötig.`,
    bewertung: "Idee, Vor- und Nachteil und alle drei Dimensionen."
  },
  {
    id: "k8-15", k: 8, typ: "rechnen", folie: "F12", stern: true,
    frage: "Ein Raum von $10\\,\\text{m}\\times 10\\,\\text{m}\\times 2\\,\\text{m}$ wird mit 10 cm Zellen kartiert, Werte als float32 (4 Byte). Wie viel Speicher braucht eine Karte mit $p_{occ}$, $p_{rgb}$ und $p_{feat}\\in\\mathbb R^{512}$, und um welchen Faktor mehr als ein reines Occupancy Grid?",
    antwort: String.raw`Zellen $100\cdot100\cdot20 = 200\,000$. Je Eintrag $516\cdot 4 = 2064\,$Byte. Gesamt $412\,800\,000\,$Byte $= 412{,}8\,$MB. Occupancy $0{,}8\,$MB, Faktor $516$.`,
    bewertung: "Speicher 412,8 MB und Faktor 516. 512 statt 516 Werte ist ein typischer Fehler."
  },
  {
    id: "k8-16", k: 8, typ: "aufzaehlen", folie: "F16", stern: true,
    frage: "Welche zwei Formen von Reasoning kombiniert Semantic SLAM, und was ist das Ergebnis Spatial AI?",
    hinweis: "Zwei Formen und eine Definition.",
    antwort: String.raw`<ol><li>Pretraining auf historischen Daten (Foundation Models), globales Lernen von Weltwissen</li><li>Optimierung auf aktuellen Sensordaten pro Szene (Mapping/SLAM), lokales Lernen von Szenenwissen</li></ol>Beide müssen nicht strikt nacheinander erfolgen. State Estimation, Computer Vision, SLAM und Regelungstechnik verschmelzen. Spatial AI ist das gleichzeitige Verständnis von Geometrie und Semantik der Umgebung.`,
    bewertung: "Beide Formen mit Datenquelle und die Definition von Spatial AI."
  },
  {
    id: "k8-17", k: 8, typ: "erklaeren", folie: "F17",
    frage: "Was besagt die Bitter Lesson, und welche Frage stellt sie für Spatial AI?",
    antwort: String.raw`Suche und Lernen skalieren langfristig besser als handgemachte Heuristiken (Rich Sutton). Historisch wird immer mehr Pretraining in Mapping-Pipelines integriert, bis im Extremfall die ganze SLAM- bzw. Robotik-Aufgabe durch Pretraining gelöst ist und im Feld nur noch Inferenz läuft. Offen ist, ob das vollständig für die Robotik gilt. Spatial AI untersucht diesen Übergang.`,
    bewertung: "Kernaussage und offene Frage für die Robotik."
  },
  {
    id: "k8-18", k: 8, typ: "vergleich", folie: "F18–F19", stern: true,
    frage: "Nenne Vorteile und Nachteile von Ende-zu-Ende gelerntem SLAM wie VGGT.",
    hinweis: "Zwei Vorteile und drei Nachteile.",
    antwort: String.raw`<strong>Vorteile</strong> kamera-agnostisch und schnell (auf Nvidia GPU), keine Kalibrierung notwendig.<br><strong>Nachteile</strong> alle Messungen müssen gleichzeitig in den GPU-Speicher passen, keine Korrektur über verschiedene Modalitäten (Radar bei Nebel, Lidar für metrische Tiefe), nicht erklärbar, man hofft auf die Robustheit der semantischen Organisation im Modell.`,
    bewertung: "Die drei Nachteile von F19 sind Prüfungsstoff. Je Vor- oder Nachteil ein Fünftel."
  },
  {
    id: "k8-19", k: 8, typ: "aufzaehlen", folie: "F22",
    frage: "Beschreibe Ziel, Problem und Pipeline von SpatialLM.",
    hinweis: "Pipeline mit fünf Stationen.",
    antwort: String.raw`Ziel ist eine strukturierte 3D-Szenenbeschreibung (Layout, Wände, Türen, Fenster, Bounding Boxes) aus Punktwolken. Das Problem ist, dass LLMs keine räumlichen Zusammenhänge wahrnehmen können.<ol><li>Punktwolke (z. B. durch SLAM)</li><li>LLM-spezifischer Encoder</li><li>Tokenisierung</li><li>LLM generiert semantische 3D-Szenenrepräsentation</li><li>Textbasierte Abfragen über die gesamte Szene</li></ol>`,
    bewertung: "Ziel, Problem und die Pipeline in richtiger Reihenfolge."
  },
  {
    id: "k8-20", k: 8, typ: "mc", folie: "F24–F25", stern: true,
    frage: "Welche Aussagen zu Kartenrepräsentationen in Spatial AI stimmen?",
    optionen: [
      "Dichte, flache Repräsentationen lassen sich einfach direkt weiterverarbeiten, z. B. als Costmap.",
      "Dichte, flache Repräsentationen skalieren gut auf beliebig große Szenen.",
      "Ein Octree nutzt kleinere Voxel in Bereichen mit mehr Detail.",
      "Octrees enthalten von sich aus semantische Hierarchien wie Herd → Küche → Wohnung.",
      "Knowledge Graphen nutzen Ontologien als Basis für die Interaktion der Ebenen."
    ],
    richtig: [0, 2, 4],
    antwort: String.raw`Richtig sind a, c und e. b ist falsch, sie haben bestenfalls lineare Komplexität. d ist falsch, Octrees sind rein geometrisch, die semantische Hierarchie bringen erst Knowledge Graphen.`,
    bewertung: "Punkte nur bei genau a, c und e."
  },
  {
    id: "k8-21", k: 8, typ: "erklaeren", folie: "F27", stern: true,
    frage: "Was sind Vision-Language-Action Models, und warum braucht es laut F27 trotzdem noch SLAM?",
    antwort: String.raw`VLAs mappen Textinstruktionen auf Roboter-Stellgrößen und schließen implizit im latenten Raum über die Umgebung. SLAM, Planung und Regelung verschmelzen in gemeinsamen Kartenrepräsentationen. Trotzdem gibt es weiter Use Cases für explizite Karten (z. B. Search &amp; Rescue), und vollständig gelernte Systeme bieten keine Sicherheits- und Robustheitsgarantien.`,
    bewertung: "Definition VLA und beide Gründe für SLAM."
  },
  {
    id: "k8-22", k: 8, typ: "erklaeren", folie: "F27", stern: true,
    frage: "Was bedeutet der EU AI Act laut F27 für autonome Roboter in Produkten?",
    antwort: String.raw`Autonome Roboter gelten als Hochrisiko-AI. Daraus folgen Dokumentations-, Monitoring- und Safety-Pflichten. Nachvollziehbarkeit von Entscheidungen (Interpretierbarkeit), Robustheit und Fallback-Strategien sind in der Systemauslegung zu berücksichtigen.`,
    bewertung: "Hochrisiko, die drei Pflichten und die drei Auslegungskriterien. Genau genommen hängt die Hochrisiko-Einstufung vom Einsatz ab (Art. 6, z. B. als Sicherheitsbauteil einer Maschine)."
  }
);
