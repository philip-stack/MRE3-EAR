/* Fragen zu Kapitel 7, Pose Graph Optimierung und Semantic SLAM. Antworten sind HTML, Formeln in $…$ bzw. $$…$$. */
window.FRAGEN = window.FRAGEN || [];
window.FRAGEN.push(
  {
    id: "k7-01", k: 7, typ: "beschriften", folie: "F4",
    frage: "Skizziere die Graph-SLAM-Übersicht von F4 mit allen Blöcken und den Daten an den Pfeilen.",
    antwort: String.raw`Sensordaten → <strong>Graph-Erstellung (Front-End)</strong> → <em>Graph (Knoten und Kanten)</em> → <strong>Graph-Optimierung (Back-End)</strong> → <em>Positionen der Knoten</em> zurück an das Front-End. Knoten sind Posen, Kanten räumliche Einschränkungen.`,
    bewertung: "Beide Blöcke mit Front-End/Back-End, Pfeil »Graph« und Rückpfeil »Positionen der Knoten«. Der Rückpfeil wird oft vergessen."
  },
  {
    id: "k7-02", k: 7, typ: "erklaeren", folie: "F6",
    frage: "Was wird bei der Pose Graph Optimierung optimiert, woher kommt der Fehler, und werden alle Transformationen optimiert?",
    antwort: String.raw`Optimiert werden die Transformationen zwischen den Knoten. Der Fehler entsteht aus redundanter Information im Graphen. Die Parameter werden schrittweise angepasst, bis der Fehler minimal ist. Nicht alles wird optimiert. Alle Constraints sind relativ, eine Pose (meist $x_0$) muss als Anker fest bleiben, sonst ist die Lösung nicht eindeutig. Messungen bleiben ebenfalls fest.`,
    bewertung: "Parameter, Fehlerquelle und Anker. Die Ankeridee ist eine eigene Ergänzung zur Diskussionsfrage."
  },
  {
    id: "k7-03", k: 7, typ: "aufzaehlen", folie: "F8", stern: true,
    frage: "Nenne die vier Schritte der Pose Graph Optimierung nach Thrun und beschreibe sie kurz.",
    hinweis: "Genau vier Schritte.",
    antwort: String.raw`<ol><li>Initialisierung: initiale Posenschätzung mit Motion Model und $u_{0:t}$</li><li>Linearisierung: Einschränkungen in $\Omega$ und $\xi$ eintragen, Jacobi-Matrizen von Motion und Measurement Model</li><li>Reduktion: $\Omega, \xi$ zu $\tilde\Omega, \tilde\xi$ komprimieren, nur Posen ohne Karte</li><li>Lösung: $\Sigma_{0:t} = \tilde\Omega^{-1}$, $\mu_{0:t} = \Sigma_{0:t}\tilde\xi$, danach Landmarken $\mu_j$ aus $\Omega$</li></ol>Schritte 2 bis 4 werden iteriert.`,
    bewertung: "Je Schritt ein Punkt. Reihenfolge Linearisierung vor Reduktion beachten."
  },
  {
    id: "k7-04", k: 7, typ: "erklaeren", folie: "F8–F9", stern: true,
    frage: "Warum kann die Informationsmatrix nach Thrun auf die Posen reduziert werden, und was bedeuten $\\tilde\\Omega$ und $\\tilde\\xi$?",
    antwort: String.raw`Es gibt keine direkten Beziehungen zwischen den Landmarken in $\Omega$, jede ist nur mit Posen verbunden. Deshalb wird $p(x_{0:t}\mid z_{1:t}, u_{1:t}, c_{1:t})$ separat berechnet, ohne Kovarianz über die Landmarken. Dazu werden $\Omega$ und $\xi$ in Posen- und Kartenblöcke aufgeteilt. $\tilde\Omega$ und $\tilde\xi$ setzen nur noch Roboterposen zueinander in Relation. Mit Schur-Komplement $\tilde\Omega = \Omega_{xx} - \Omega_{xm}\Omega_{mm}^{-1}\Omega_{mx}$.`,
    bewertung: "Struktur (keine Landmarken-Landmarken-Einträge), Aufteilung und Bedeutung von $\\tilde\\Omega$. Die Formel ist ein Zusatz."
  },
  {
    id: "k7-05", k: 7, typ: "rechnen", folie: "F8", stern: true,
    frage: "1D-GraphSLAM: Anker $x_0 = 0$, Odometrie $u_1 = 5$, $u_2 = 3$, Messungen $m - x_0 = 9$ und $m - x_2 = 2$, alle Gewichte 1. Stelle $\\Omega$ und $\\xi$ für $(x_0, x_1, x_2, m)$ auf und berechne Posen und Landmarke.",
    antwort: String.raw`$$\Omega = \begin{bmatrix} 3&-1&0&-1\\-1&2&-1&0\\0&-1&2&-1\\-1&0&-1&2\end{bmatrix}, \quad \xi = (-14;\ 2;\ 1;\ 11)$$ $\tilde\Omega = \begin{bmatrix}2{,}5&-1&-0{,}5\\-1&2&-1\\-0{,}5&-1&1{,}5\end{bmatrix}$, $\tilde\xi = (-8{,}5;\ 2;\ 6{,}5)$. Lösung $x = (0;\ 4{,}75;\ 7{,}5)$, $m = 9{,}25$.`,
    bewertung: "Endergebnisse $x_1 = 4{,}75$, $x_2 = 7{,}5$, $m = 9{,}25$. Typischer Fehler sind falsche Vorzeichen in $\\xi$."
  },
  {
    id: "k7-06", k: 7, typ: "aufzaehlen", folie: "F10", stern: true,
    frage: "Nenne die vier Schlüsselkonzepte von PyTorch.",
    hinweis: "Genau vier.",
    antwort: String.raw`<ol><li>Tensoren als zentrale Datenstruktur (Skalar, Vektor, Matrix)</li><li>Rechen-Graph, zeichnet alle Operationen für die Ableitung auf</li><li>Auto-Differenzierung entlang des Rechen-Graphen</li><li>Tiefe Integration von GPU-Beschleunigung</li></ol>`,
    bewertung: "Je Konzept ein Punkt."
  },
  {
    id: "k7-07", k: 7, typ: "aufzaehlen", folie: "F10", stern: true,
    frage: "Nenne die vier Vorteile von PyTorch für Pose Graph Optimierung laut F10.",
    hinweis: "Genau vier.",
    antwort: String.raw`<ol><li>Keine manuelle Gradienten-Herleitung, auch für den EKF anwendbar</li><li>Native Optimierer wie SGD und Adam</li><li>De-facto-Standard in Forschung und Industrie</li><li>Physikalische Optimierung und Lie-Gruppen möglich</li></ol>`,
    bewertung: "Je Vorteil ein Punkt. F10 schreibt »Native Lineare Optimierung«, SGD und Adam sind aber nicht auf lineare Probleme beschränkt."
  },
  {
    id: "k7-08", k: 7, typ: "erklaeren", folie: "F11–F12", stern: true,
    frage: "Erkläre das PyTorch-Beispiel mit virtuellen Landmarken: Annahme, Fehlerfunktion und Bedeutung der Symbole.",
    antwort: String.raw`Annahme: jeder Übergang wird auf eine Voraussage $u_i$ und eine virtuelle Messung $z_i$ reduziert. Die Ebene ist in Submaps mit Ursprung $o_i$ geteilt, $z_i$ zeigt vom Ursprung auf den Knoten. $$e = \sum_{n-1}\big(o_i + z_i + x_{i,(i+1)} - (o_{i+1} + z_{i+1})\big)$$ $x_{i,(i+1)}$ ist die optimierte Transformation zwischen zwei Knoten. Der Term vergleicht den Weg über Knoten $i$ plus Transformation mit der direkten Messung des Knotens $i+1$. Gelöst wird mit automatischer Differenzierung und SGD.`,
    bewertung: "Formel und Bedeutung von $o_i$, $z_i$, $x_{i,(i+1)}$. Quadrieren wie im Code wird positiv gewertet."
  },
  {
    id: "k7-09", k: 7, typ: "rechnen", folie: "F12–F14", stern: true,
    frage: "Drei Knoten, $o_0 = (0;0;0)$, $o_1 = (2;0;0)$, $o_2 = (2;2;0)$, $z_0 = (0{,}5;0{,}5;0)$, $z_1 = (0{,}5;1;0)$, $z_2 = (1;0{,}5;0)$, $x_{0,1} = (2;2;0)$, $x_{1,2} = (-1;1{,}5;0)$. Berechne den MSE über $3(n-1)$ Einträge und $x_{0,1}$ nach einem SGD-Schritt mit $\\eta = 0{,}7$.",
    antwort: String.raw`$e_0 = (0;\ 1{,}5;\ 0)$, $e_1 = (-1{,}5;\ 0;\ 0)$. $L = \frac{4{,}5}{6} = 0{,}75$. Gradient $\frac{2}{6}e_0 = (0;\ 0{,}5;\ 0)$, also $x_{0,1} = (2;\ 1{,}65;\ 0)$.`,
    bewertung: "Ergebnisse $L = 0{,}75$ und $x_{0,1} = (2;\\ 1{,}65;\\ 0)$. Wer wie der Code durch 9 teilt, erhält 0,5."
  },
  {
    id: "k7-10", k: 7, typ: "erklaeren", folie: "F14",
    frage: "Beschreibe die Optimierungsschleife von F14. Welche Rolle haben <code>zero_grad()</code>, <code>backward()</code> und <code>step()</code>?",
    antwort: String.raw`Der Optimierer ist SGD mit Lernrate 0,7 über den Transformationstensor, der als einziger einen Gradienten hat. Pro Epoche (100 Stück): Forward Pass berechnet den Loss. <code>zero_grad()</code> setzt die Gradienten auf null, damit sie sich nicht aufsummieren. <code>backward()</code> berechnet die Gradienten per Auto-Differenzierung. <code>step()</code> aktualisiert $\theta \leftarrow \theta - \eta\nabla L$.`,
    bewertung: "Alle drei Aufrufe mit Zweck und die Update-Regel."
  },
  {
    id: "k7-11", k: 7, typ: "mc", folie: "F10–F20",
    frage: "Welche Aussagen zur Optimierung in PyTorch und PyPose stimmen?",
    optionen: [
      "Auto-Differenzierung berechnet Ableitungen mit Differenzenquotienten.",
      "Im Beispiel von F14 haben nur die Transformationen einen Gradienten.",
      "Zu große Lernraten können zum Divergieren führen.",
      "PyPose minimiert die Summe der quadrierten Residuen mit Levenberg-Marquardt.",
      "SGD und Adam sind nur für lineare Probleme geeignet."
    ],
    richtig: [1, 2, 3],
    antwort: String.raw`Richtig sind b, c und d. a ist falsch, Auto-Diff wendet die Kettenregel exakt entlang des Rechen-Graphen an. e ist falsch, beide Optimierer arbeiten auch für nichtlineare Probleme, sind aber erster Ordnung.`,
    bewertung: "Punkte nur bei genau b, c und d."
  },
  {
    id: "k7-12", k: 7, typ: "aufzaehlen", folie: "F16", stern: true,
    frage: "Nenne vier Merkmale der PGO in modernen Bibliotheken und vier Frameworks.",
    hinweis: "Vier Merkmale, vier Frameworks.",
    antwort: String.raw`<ol><li>PGO ohne sensorspezifische Motion- und Measurement-Modelle</li><li>Auto-Differenzierung für die Ableitung nach Transformationen</li><li>Gekoppelte Parameter in Rotationsmatrizen mit Orthogonalitäts- und Determinantenbedingung</li><li>Numerische Instabilitäten in 3D mit Adam oder SGD, gelöst durch Second Order Optimisation</li></ol>Frameworks: Theseus, Ceres, PyPose, GTSAM.`,
    bewertung: "Je Merkmal und je Framework ein halber Punkt."
  },
  {
    id: "k7-13", k: 7, typ: "erklaeren", folie: "F17", stern: true,
    frage: "Wie lautet der Transformationsfehler in SE(3) nach F17? Erkläre die Bestandteile.",
    antwort: String.raw`$$T_{err} = z_{ij}^{-1}(x_i^{-1}x_j)$$ $x_i^{-1}x_j$ ist die relative Transformation, die aus der aktuellen Schätzung folgt. $z_{ij}^{-1}$ ist die Inverse der gemessenen relativen Transformation. Stimmen Schätzung und Messung überein, ist $T_{err}$ die Einheit. Komponiert wird per Matrixmultiplikation, invertiert mit $T^{-1}$.`,
    bewertung: "Formel in richtiger Reihenfolge und Bedeutung beider Teile."
  },
  {
    id: "k7-14", k: 7, typ: "rechnen", folie: "F17–F20", stern: true,
    frage: "SE(2): $x_i = (1;\\ 2;\\ 90^\\circ)$, $x_j = (0;\\ 5;\\ 180^\\circ)$, $z_{ij} = (2;\\ 0;\\ 90^\\circ)$. Berechne $x_i^{-1}x_j$, $T_{err}$ und $r_{ij}$.",
    antwort: String.raw`$x_i^{-1}x_j = (R(90^\circ)^T(-1;\ 3);\ 90^\circ) = (3;\ 1;\ 90^\circ)$. $T_{err} = (R(90^\circ)^T(1;\ 1);\ 0^\circ) = (1;\ -1;\ 0^\circ)$. Weil der Winkel null ist, gilt $r_{ij} = (1;\ -1;\ 0)$.`,
    bewertung: "Ergebnis $T_{err} = (1;\\ -1;\\ 0^\\circ)$. Typischer Fehler ist $R$ statt $R^T$."
  },
  {
    id: "k7-15", k: 7, typ: "definition", folie: "F18–F19", stern: true,
    frage: "Was ist eine Mannigfaltigkeit, und warum rechnet man Fehler und Gradienten im Tangentialraum? Gib Manifold-Plus und Manifold-Minus an.",
    antwort: String.raw`Eine Mannigfaltigkeit ist ein global nichtlinearer Raum, in dem lokal euklidische Koordinaten existieren. Optimierer arbeiten in linearen Vektorräumen $\mathbb R^n$, SE(3) ist aber kein Vektorraum. Mit $\log$ wird in den linearen Tangentialraum $\mathfrak{se}(3)$ projiziert, $r_{ij} = \log(z_{ij}^{-1}(x_i^{-1}x_j))$. $$x \oplus \boldsymbol\xi := x\cdot\exp(\boldsymbol\xi), \qquad x_j \ominus x_i := \log(x_i^{-1}x_j)$$`,
    bewertung: "Definition, Begründung und beide Operatoren."
  },
  {
    id: "k7-16", k: 7, typ: "aufzaehlen", folie: "F22", stern: true,
    frage: "Was können wir laut »PGO So What« jetzt, und welche weiteren Anwendungen neben SLAM werden genannt?",
    hinweis: "Drei Fähigkeiten, drei Anwendungen.",
    antwort: String.raw`<ol><li>Zustandsschätzung von Robotern, auch wenn nicht direkt messbar oder beobachtbar</li><li>Lösung physikalischer Gleichungssysteme durch Optimierung</li><li>Weitere Anwendungen neben SLAM: Inverse Kinematik, Model-Predictive Control, IMU-Integration und Kalibrierung</li></ol>Nächster Schritt ist die Optimierung über historische Daten, also datengetriebene Robotik.`,
    bewertung: "Je Fähigkeit und je Anwendung ein halber Punkt."
  },
  {
    id: "k7-17", k: 7, typ: "aufzaehlen", folie: "F24", stern: true,
    frage: "Nenne die zwei Ziele von Semantic SLAM und die zwei Anwendungen semantischer Datenverarbeitung von F24.",
    hinweis: "Zwei Ziele, zwei Anwendungen.",
    antwort: String.raw`Ziele: <ol><li>Erhöhung der Robustheit von SLAM-Pipelines</li><li>Mitkartographierung semantischer Informationen für Planung und Regelung</li></ol>Anwendungen: Semantic Analysis (thematische Zusammenhänge und Stimmung in Texten) und Semantic Segmentation (Bildsegmentierung nach Bildinhalt).`,
    bewertung: "Je Punkt ein Viertel."
  },
  {
    id: "k7-18", k: 7, typ: "vergleich", folie: "F27, F29", stern: true,
    frage: "Vergleiche modulares und gekoppeltes Lernen im Semantic SLAM mit Beispielen.",
    antwort: String.raw`<table><tr><th></th><th>Modular</th><th>Gekoppelt</th></tr><tr><td>Idee</td><td>einzelne Komponenten durch separat trainierte ML-Modelle ersetzen</td><td>geometrisch abhängige Größen gemeinsam schätzen</td></tr><tr><td>Beispiele</td><td>Tiefe, optischer Fluss, visuelle Odometrie, Loop Closure</td><td>Tiefe, optischer Fluss und Ego-Motion zusammen</td></tr><tr><td>Grenze</td><td></td><td>aktuell nur direkt aufeinanderfolgende Bildpaare, Forschung zu rekursiver Korrektur (vgl. Online vs. Full SLAM)</td></tr></table>`,
    bewertung: "Beide Definitionen und je mindestens zwei Beispiele."
  },
  {
    id: "k7-19", k: 7, typ: "erklaeren", folie: "F30–F31", stern: true,
    frage: "Wie geht Semantic SLAM mit Unsicherheit um? Erkläre Reduktion und Schätzung.",
    antwort: String.raw`<strong>Reduktion:</strong> Die Static World Assumption behandelt dynamische Hindernisse als Rauschen oder Fehler, Rauschen führt zu Unsicherheit. Lösung ist das Ausblenden dynamischer Hindernisse wie Menschen, z. B. per semantischer Segmentierung und Entfernen der Features auf bewegten Personen vor der visuellen Odometrie (F31).<br><strong>Schätzung:</strong> Die Unsicherheit einer Voraussage, z. B. einer Tiefenschätzung, wird mit einem Bayesian (Convolutional) Neural Network geschätzt.`,
    bewertung: "Beide Wege mit Static World Assumption und BNN."
  },
  {
    id: "k7-20", k: 7, typ: "vergleich", folie: "F32–F33",
    frage: "Vergleiche ein künstliches neuronales Netz mit einem Bayesian Neural Network und unterscheide aleatorische und epistemische Unsicherheit.",
    antwort: String.raw`NN: direkte Voraussage, keine Abschätzung der Unsicherheit, voll vernetzte Schichten mit nichtlinearer Aktivierung, trainiert mit Optimiser. BNN: modelliert Bayes' Annahme (Prior wirkt auf Posterior), stochastisches Netz, trainiert durch Bayesian Inference. Gewichte oder Aktivierungen sind Wahrscheinlichkeitsverteilungen (F33 b, c).<br>Aleatorisch: Unsicherheit durch Prozessrauschen. Epistemisch: Unsicherheit durch Mangel an Beobachtungen.`,
    bewertung: "NN gegen BNN und beide Unsicherheitsarten mit Ursache."
  },
  {
    id: "k7-21", k: 7, typ: "mc", folie: "F24–F36",
    frage: "Welche Aussagen zu Semantic SLAM stimmen?",
    optionen: [
      "Optischer Fluss ist ein Feld von Vektoren, die die Bewegung bekannter Pixel beschreiben.",
      "Epistemische Unsicherheit sinkt mit mehr Beobachtungen.",
      "Semantische Karten ersetzen geometrische Karten für die Kollisionsvermeidung vollständig.",
      "Unter der Static World Assumption sind dynamische Hindernisse Rauschen.",
      "Fehlende annotierte Trainingsdaten sind eine Limitierung von Semantic SLAM."
    ],
    richtig: [0, 1, 3, 4],
    antwort: String.raw`Richtig sind a, b, d und e. c ist falsch, semantische Karten erweitern geometrische Karten um Kontext für Planung und Regelung.`,
    bewertung: "Punkte nur bei genau a, b, d und e."
  },
  {
    id: "k7-22", k: 7, typ: "aufzaehlen", folie: "F36", stern: true,
    frage: "Nenne die Limitierungen von Semantic SLAM und die Motivation für Foundation Models laut F36.",
    hinweis: "Zwei Limitierungen, zwei Motivationen.",
    antwort: String.raw`Limitierungen: <ol><li>Modelle sind datengetrieben und domänensensitiv.</li><li>Annotierte Trainingsdaten in robotischen Outdoor- und Indoor-Domänen fehlen.</li></ol>Motivation: große multimodale Vortrainingsdaten kompensieren den Domänenmangel, Zero- und Few-Shot-Semantik ohne zusätzliche Labels.`,
    bewertung: "Je Punkt ein Viertel."
  }
);
