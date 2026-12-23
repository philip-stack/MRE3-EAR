/* Folienerklärungen Kapitel 7 */
window.FOLIEN = window.FOLIEN || [];
window.FOLIEN.push(
  {
    k: 7, n: 4, titel: "Wiederholung Grundidee",
    kern: "Front-End baut den Graphen, Back-End minimiert den Fehler redundanter Constraints.",
    erkl: String.raw`<p>Das Blockdiagramm ist dasselbe wie K6 F13. Knoten sind Posen, Kanten räumliche Einschränkungen.</p>`,
    merk: ["Siehe Kapitel 6, F11 und F13"]
  },
  {
    k: 7, n: 5, titel: "Wiederholung Front-End",
    kern: "Dasselbe Bild wie K6 F26 mit IMU, Lidar, GPS und Loop Closure als Faktoren.",
    erkl: String.raw`<p>Jeder Sensor liefert eine eigene Kantenart. GPS hängt an einer einzelnen Pose, Loop Closures überspringen viele.</p>`,
    merk: ["Siehe Kapitel 6, F26"]
  },
  {
    k: 7, n: 6, titel: "Wiederholung Back-End",
    kern: "Dasselbe wie K6 F38, optimiert werden Transformationen, der Fehler kommt aus Redundanz.",
    erkl: String.raw`<p>Die Diskussionsfrage steht hier noch einmal, ein Hinweis, dass sie wichtig ist. Gemessene Transformationen bleiben fest, Posen werden angepasst, die erste Pose dient als Anker (eigene Antwort).</p>`,
    merk: ["Siehe Kapitel 6, F38"]
  },
  {
    k: 7, n: 8, stern: true, titel: "PGO nach Thrun 1: vier Schritte",
    kern: "Initialisieren, linearisieren, reduzieren, lösen.",
    erkl: String.raw`<ol><li><strong>Initialisierung.</strong> Aus Motion Model und $u_{0:t}$ eine erste Trajektorie rechnen. Sie ist driftbehaftet, aber ein brauchbarer Start.</li><li><strong>Linearisierung.</strong> Jede Messung und jede Bewegung als Einschränkung in $\Omega$ und $\xi$ eintragen. Dafür braucht man wieder Jakobimatrizen.</li><li><strong>Reduktion.</strong> Die Landmarken herausrechnen. Übrig bleiben $\tilde\Omega$ und $\tilde\xi$, die nur noch Posen enthalten. Das Problem wird viel kleiner.</li><li><strong>Lösung.</strong> $\Sigma_{0:t} = \tilde\Omega^{-1}$ und $\mu_{0:t} = \Sigma_{0:t}\,\tilde\xi$. Danach mit den fertigen Posen die Landmarken $\mu_j$ nachrechnen.</li></ol>`,
    merk: ["Vier Schritte mit Inhalt, in Reihenfolge", "Formeln der Lösung", "Nach der Reduktion keine Karte mehr in $\\tilde\\Omega$", "1D-Beispiel: $\\Omega$ und $\\xi$ aufstellen und lösen"]
  },
  {
    k: 7, n: 9, titel: "PGO nach Thrun 2: Iteration und Einschränkungen",
    kern: "Weil die Linearisierung nur in der Nähe stimmt, wiederholt man die Schritte 2 bis 4.",
    erkl: String.raw`<p>Nach jeder Lösung liegt man näher am Ziel. Dort legt man die Tangente neu an und rechnet noch einmal.</p><p>Die Reduktion funktioniert, weil Landmarken untereinander keine Kante haben. $\Omega_{m,m}$ besteht dann nur aus kleinen Blöcken entlang der Diagonale und lässt sich leicht invertieren. Der Preis ist, dass man keine Kovarianz über die Landmarken bekommt.</p><p>Die Matrix wird in vier Blöcke geteilt, Posen mal Posen, Posen mal Karte und so weiter.</p>`,
    merk: ["Iteration über Schritte 2 bis 4", "Einschränkungen: keine direkten Beziehungen zwischen Messungen (Landmarken), keine Kovarianz über Landmarkenposen", "Blockaufteilung von $\\Omega$ und $\\xi$"],
    achtung: "$\\mathcal N(\\xi, \\Omega)$ ist hier die kanonische Schreibweise, nicht Mittelwert und Kovarianz."
  },
  {
    k: 7, n: 10, stern: true, titel: "PGO mit PyTorch: Konzepte",
    kern: "PyTorch schreibt jede Rechnung mit und kann dadurch alle Ableitungen selbst berechnen.",
    erkl: String.raw`<p>Bisher musste man Jakobimatrizen von Hand herleiten. Hier entfällt das.</p><ul><li><strong>Tensoren</strong> sind die Datenstruktur für Skalar, Vektor und Matrix.</li><li><strong>Rechen-Graph</strong> ist die Aufzeichnung aller Operationen.</li><li><strong>Auto-Differenzierung</strong> geht diesen Graphen rückwärts durch und wendet die Kettenregel an.</li><li><strong>GPU</strong> beschleunigt alles.</li></ul>`,
    merk: ["Vier Schlüsselkonzepte", "Vorteile: keine manuelle Gradienten-Herleitung, eingebaute Optimierer (SGD, Adam), De-facto-Standard, Lie-Gruppen möglich", "Unterschied Rechen-Graph (Operationen) und Pose Graph (Posen)", "Auto-Differenzierung ist auch auf den EKF anwendbar, nötig für optimierungsbasierte Kinematik, Regelungstechnik und SLAM"],
    achtung: "Die Folie spricht von »Native Lineare Optimierung«. SGD und Adam sind Gradientenverfahren und nicht auf lineare Probleme beschränkt."
  },
  {
    k: 7, n: 11, titel: "Beispiel in PyTorch 1: Aufbau",
    kern: "Vier Submaps, vier Posen, und in jeder Submap eine Messung zur Pose.",
    erkl: String.raw`<p>Jedes Rechteck ist eine Submap mit eigenem Ursprung $o_i$. Der türkise Pfeil $z_i$ ist die Messung vom Ursprung zur Pose $x_i$. Die dunklen Pfeile sind die aufsummierte Bewegung aus der Odometrie.</p><p>Es gibt also zwei Informationen über dieselbe Lage, und damit entsteht ein Fehler, den man minimieren kann.</p>`,
    merk: ["Legende: Submap Origin, Node, Accumulated Motion, Measurement of virtual Landmark"]
  },
  {
    k: 7, n: 12, stern: true, titel: "Beispiel in PyTorch 2: Fehlerfunktion",
    kern: "Über die Bewegung und über die Messung muss man bei derselben Pose ankommen.",
    erkl: String.raw`<p>$$e = \sum_{n-1}\left(o_i + z_i + x_{i,(i+1)} - (o_{i+1} + z_{i+1})\right)$$</p><p>Teile die Formel in zwei Wege.</p><ul><li><strong>Weg 1</strong> $o_i + z_i + x_{i,(i+1)}$. Ursprung, Messung zur Pose $i$, dann die Bewegung zur nächsten Pose.</li><li><strong>Weg 2</strong> $o_{i+1} + z_{i+1}$. Direkt über die nächste Submap.</li></ul><p>Beide sollen am selben Punkt landen. Die Differenz ist der Fehler. Optimiert wird $x_{i,(i+1)}$.</p><p>1D-Beispiel (eigene Zahlen). $o_1 = 0$, $z_1 = 1$, $x = 2{,}5$, $o_2 = 3$, $z_2 = 1$. Fehler $0 + 1 + 2{,}5 - 4 = -0{,}5$.</p>`,
    merk: ["Formel und Bedeutung der zwei Wege", "Annahme: jeder Übergang hat eine Voraussage $u_i$ und eine virtuelle Messung $z_i$", "Fehler mit Zahlen berechnen"],
    achtung: "Autodiff ist keine numerische Ableitung, sondern exakt über die Kettenregel. Außerdem fehlt in der Formel das Quadrat, im Code auf F13 ist es da."
  },
  {
    k: 7, n: 13, titel: "Fehlerfunktion im Code",
    kern: "Die Formel von F12, quadriert und gemittelt.",
    erkl: String.raw`<p><code>ei</code> hat Platz für 3 Werte ($x$, $y$, $\theta$) pro Übergang. Die Schleife rechnet für jeden Übergang »Weg 1 minus Weg 2« und quadriert. <code>torch.mean</code> macht daraus eine einzige Zahl, den <strong>MSE</strong>.</p><p>Eine einzelne Zahl ist nötig, weil der Optimierer genau einen Wert minimieren kann.</p>`,
    merk: ["Codezeile der Formel zuordnen", "MSE von Hand berechnen"],
    achtung: "<code>len(transformations-1)</code> zieht 1 von den Werten ab, nicht von der Länge. Gemeint war <code>len(transformations)-1</code>. Das Minimum ändert sich dadurch nicht."
  },
  {
    k: 7, n: 14, titel: "Optimierung im Code",
    kern: "Vier Zeilen, die sich wiederholen: Loss rechnen, Gradienten löschen, ableiten, Schritt machen.",
    erkl: String.raw`<ol><li><strong>Forward pass</strong> berechnet den Loss.</li><li><code>zero_grad()</code> löscht alte Gradienten. PyTorch würde sie sonst aufaddieren.</li><li><code>backward()</code> berechnet die neuen Gradienten.</li><li><code>step()</code> verändert die Parameter nach $\theta - \eta\nabla L$.</li></ol><p>Dem Optimierer wird nur <code>transformTensor</code> übergeben. Messungen und Ursprünge bleiben also fest. Das ist die Antwort auf die Diskussionsfrage von F6 in Code.</p>`,
    merk: ["Reihenfolge und Zweck der vier Schritte", "Warum <code>zero_grad()</code> nötig ist", "Nur die Transformationen werden optimiert, Lernrate 0,7"]
  },
  {
    k: 7, n: 15, titel: "Resultate PyTorch",
    kern: "Der Fehler fällt schnell auf fast null, und die Trajektorie rückt an die wahre heran.",
    erkl: String.raw`<p>Links fällt der Loss steil und wird flach, das ist typisch für Gradient Descent. Rechts weicht die Prediction (verrauschte Odometrie) deutlich ab. Die gestrichelte optimierte Trajektorie liegt praktisch auf der wahren.</p>`,
    merk: ["Beide Diagramme beschreiben können"]
  },
  {
    k: 7, n: 16, stern: true, titel: "Moderne Bibliotheken",
    kern: "In 3D braucht man Verfahren, die mit Rotationsmatrizen richtig umgehen.",
    erkl: String.raw`<p>Moderne Bibliotheken brauchen kein sensorspezifisches Motion oder Measurement Model. Es reichen relative Transformationen zwischen Knoten.</p><p>Das Problem sind <strong>gekoppelte Parameter</strong>. Die 9 Zahlen einer Rotationsmatrix hängen zusammen ($R^TR = I$, $\det R = 1$). Verändert der Optimierer sie einzeln, ist es keine Drehung mehr. In 3D werden einfache Verfahren wie Adam oder SGD dadurch instabil.</p><p>Die Lösung ist <strong>Second Order Optimisation</strong>. Sie nutzt neben der Steigung auch die Krümmung. Im Bild sinkt der Fehler von 16727 auf 1,26.</p>`,
    merk: ["Vier Kernpunkte: ohne sensorspezifische Modelle, Auto-Differenzierung, gekoppelte Parameter, numerische Instabilitäten in 3D", "Orthogonalitäts- und Determinantenbedingung", "Lösung Second Order", "Frameworks: Theseus, Ceres, PyPose, GTSAM"]
  },
  {
    k: 7, n: 17, stern: true, titel: "PyPose 1: Transformationsfehler",
    kern: "Der Fehler ist die Transformation, die übrig bleibt, wenn man Schätzung und Messung vergleicht.",
    erkl: String.raw`<p>$$T_{err} = z_{ij}^{-1}\,(x_i^{-1}x_j)$$</p><ul><li>$x_i^{-1}x_j$ ist die relative Lage laut aktueller Schätzung.</li><li>$z_{ij}^{-1}$ macht die gemessene relative Lage rückgängig.</li></ul><p>Stimmt beides überein, bleibt nichts übrig, also die <strong>Einheitsmatrix</strong>. Wie hin- und wieder zurückgehen. Kommst du nicht am Start an, siehst du den Fehler.</p><p>Im Bild ist oben die Ausgangslage mit $x_i$, $x_j$ und $z_{ij}$, unten der Weg über den Ursprung.</p>`,
    merk: ["Formel mit Bedeutung beider Teile", "Alle Größen liegen in $SE(3)$", "Fehlerfrei bedeutet Einheitsmatrix", "Beispiel in $SE(2)$ mit 90°-Winkeln"],
    achtung: "Die Folie nennt $T_i^{-1}T_j$ »Komposition«. Es ist die relative Transformation von $i$ nach $j$."
  },
  {
    k: 7, n: 18, stern: true, titel: "Tangentialraum 1",
    kern: "Optimierer können nur in flachen Räumen rechnen, also rechnet man auf der Tangentialebene.",
    erkl: String.raw`<p>Die Erde ist rund, aber ein Stadtplan ist flach. In der Nähe stimmt der Plan gut genug. Genau das ist eine <strong>Mannigfaltigkeit</strong>, nämlich global gekrümmt und lokal wie ein normaler Raum.</p><p>$SE(3)$ ist so ein gekrümmter Raum. Addiert man zwei Rotationsmatrizen, kommt keine Rotationsmatrix heraus. Darum ist $SE(3)$ <strong>kein Vektorraum</strong>.</p><p>Die Lösung ist, den Fehler mit $\log(\cdot)$ auf die flache Tangentialebene $\mathfrak{se}(3)$ zu holen und dort zu rechnen. $$r_{ij} = \log\left(z_{ij}^{-1}(x_i^{-1}x_j)\right)$$</p>`,
    merk: ["Problem: Gruppenkomposition in $SE(3)$ nichtlinear, kein Vektorraum", "Definition Mannigfaltigkeit", "$\\log$ projiziert in $\\mathfrak{se}(3)$, dort Fehlerfunktion und Gradienten", "Formel $r_{ij}$"]
  },
  {
    k: 7, n: 19, titel: "Tangentialraum 2",
    kern: "log geht von der gekrümmten Fläche auf die Ebene, exp geht zurück.",
    erkl: String.raw`<p>Im Bild ist die blaue Fläche $\mathcal M$ der gekrümmte Raum, die rote Ebene die Tangentialebene im Punkt $\mathcal X$. Der Kreis auf der Ebene wird auf der Fläche verzerrt.</p><ul><li><strong>Manifold-Plus</strong> $x \oplus \xi := x \cdot \exp(\xi)$. Pose plus kleiner Schritt.</li><li><strong>Manifold-Minus</strong> $x_j \ominus x_i := \log(x_i^{-1}x_j)$. Differenz zweier Posen als Vektor.</li></ul><p>Bei Winkeln in 2D siehst du den Nutzen. 170° plus 20° ist −170°, nicht 190°.</p>`,
    merk: ["Plus mit $\\exp$, Minus mit $\\log$", "$\\xi \\in \\mathfrak{se}(3)$ ist ein Inkrement", "Bild beschriften"],
    achtung: "$\\xi$ ist hier ein Inkrement und hat nichts mit dem Informationsvektor $\\xi$ von F8 zu tun."
  },
  {
    k: 7, n: 20, titel: "PyPose 2: Code",
    kern: "Der Code ist die Formel, eine Zeile Fehler und eine Zeile Log.",
    erkl: String.raw`<p><code>edges</code> ist die Liste der Kanten. Mit ihr holt man für jede Kante die beiden Posen $x_i$ und $x_j$. Dann folgt $z^{-1}x_i^{-1}x_j$ mit <code>@</code> als Komposition. <code>Log()</code> liefert pro Kante einen Vektor mit 6 Zahlen, 3 für Translation und 3 für Rotation.</p><p>Minimiert wird $\min_{x_k}\sum\|r_{ij}\|^2$ mit Levenberg-Marquardt, einem Verfahren zweiter Ordnung.</p>`,
    merk: ["$r_{ij}$ hat 6 Komponenten", "Zielfunktion", "Levenberg-Marquardt als Least-Squares-Verfahren", "Shape (E, 6) erklären: E Kanten mal 6 Werte"]
  },
  {
    k: 7, n: 21, titel: "PyPose 3: Resultat",
    kern: "Eine einzige Loop Closure reicht, um die ganze Trajektorie zu verbessern.",
    erkl: String.raw`<p>Die blaue Prediction endet weit weg von der grauen wahren Position. Nach der Optimierung liegt die gestrichelte Linie näher daran, aber nicht genau darauf. Mit nur einer zusätzlichen Information kann man den Fehler verteilen, nicht vollständig beseitigen.</p><p>Gerechnet wird in 6 Freiheitsgraden, gezeichnet nur in $x$ und $y$.</p>`,
    merk: ["Ergebnis interpretieren können"]
  },
  {
    k: 7, n: 22, stern: true, titel: "PGO: So What?",
    kern: "Wer Transformationen optimieren kann, löst weit mehr als nur SLAM.",
    erkl: String.raw`<p>Räumliche Beziehungen, Bewegungsmodelle und Sensordaten lassen sich alle als $SE(3)$-Transformation darstellen. Dieselbe Technik löst Inverse Kinematik, Model-Predictive Control und IMU-Kalibrierung.</p><p>Der Ausblick lautet so. Bis jetzt optimieren wir über aktuelle Messdaten. Nimmt man <strong>historische</strong> Daten dazu, ist das Lernen, also <strong>datengetriebene Robotik</strong>.</p>`,
    merk: ["Transformationen als Fundament der Robotik", "Was wir können: Zustand schätzen, auch wenn nicht direkt messbar, und physikalische Gleichungssysteme durch Optimierung lösen", "Drei weitere Anwendungen", "Nächster Schritt: historische Daten, datengetriebene Robotik"]
  },
  {
    k: 7, n: 24, stern: true, titel: "Semantic SLAM",
    kern: "Die Karte soll nicht nur wissen, dass dort etwas ist, sondern auch was.",
    erkl: String.raw`<p>Semantik heißt Bedeutung. Geometrie sagt »hier ist ein Hindernis«, Semantik sagt »das ist ein Sessel, den man verschieben kann«.</p><p>Zwei Ziele gibt es. SLAM selbst wird <strong>robuster</strong>, und <strong>Planung und Regelung</strong> bekommen zusätzliche Information.</p>`,
    merk: ["Zwei Ziele", "Semantische Information = Szenenverständnis bzw. Kontext", "Semantic Analysis (Text) gegen Semantic Segmentation (Bild)", "Einsatz in Lidar- und Visual SLAM, motiviert durch ML"]
  },
  {
    k: 7, n: 25, titel: "Semantische Datenverarbeitung",
    kern: "Früher waren Erkennen, Segmentieren und Rekonstruieren getrennt, heute wachsen sie zusammen.",
    erkl: String.raw`<p>Im Bild reicht das Wort »grass«, und das Modell markiert die Wiese. Niemand hat es extra auf Wiesen trainiert.</p><p>Zwei Denkschulen stehen nebeneinander. <strong>Ende-zu-Ende</strong> lernt alles in einem Modell. <strong>Representation Learning</strong> lernt nur gute Merkmale und lässt Planung und Regelung klassisch.</p>`,
    merk: ["Drei historische Bereiche: Recognition, Segmentation, Reconstruction", "Zwei Philosophien"]
  },
  {
    k: 7, n: 26, titel: "Anwendungsgebiete",
    kern: "Semantik hilft entweder dem SLAM selbst oder dem, der die Karte benutzt.",
    erkl: String.raw`<p>Diese Folie gliedert den Rest des Kapitels. Für mehr Robustheit gibt es modulares Lernen, gekoppeltes Lernen und den Umgang mit Unsicherheit. Für die Nutzung bettet man Semantik in Karten ein. Dann kann man die Karte in normaler Sprache abfragen.</p>`,
    merk: ["Drei Wege zu mehr Robustheit: modular, gekoppelt, Generalisierung", "Nutzen semantischer Karten: räumliche Beziehungen, Sprachabfragen"]
  },
  {
    k: 7, n: 27, stern: true, titel: "Modulares Lernen",
    kern: "Man tauscht einzelne Bauteile der SLAM-Pipeline gegen gelernte Modelle aus.",
    erkl: String.raw`<p>Wie beim Auto nur den Motor zu tauschen. Der Rest der Pipeline bleibt klassisch. Jedes Modell wird <strong>separat</strong> trainiert.</p><p>Im Bild (D3VO) schätzt DepthNet die Tiefe und PoseNet die Bewegung. Front-End Tracking und nichtlineare Optimierung im Back-End bleiben klassisch.</p>`,
    merk: ["Definition mit »separat trainiert«", "Vier Einsatzgebiete: Tiefendaten, optischer Fluss, visuelle Odometrie, Loop Closure"]
  },
  {
    k: 7, n: 28, titel: "Optischer Fluss",
    kern: "Für jeden Pixel ein Pfeil, der zeigt, wohin er sich bewegt hat.",
    erkl: String.raw`<p>Verfolge den roten Pixel im Raster. Von Bild 1 zu 2 geht er nach unten, von 2 zu 3 schräg nach unten rechts. Der rote Pfeil in den unteren Rastern zeigt genau das. Alle Pfeile zusammen sind das Flussfeld.</p>`,
    merk: ["Definition: Feld an Vektoren, die die Bewegung bekannter Pixel beschreiben", "Flussvektor aus zwei Pixelpositionen ablesen"]
  },
  {
    k: 7, n: 29, stern: true, titel: "Gekoppeltes Lernen",
    kern: "Tiefe, Fluss und Eigenbewegung hängen geometrisch zusammen, also lernt man sie gemeinsam.",
    erkl: String.raw`<p>Schau beim Zugfahren aus dem Fenster. Nahe Bäume rasen vorbei, ferne Berge kaum. Kennst du deine Geschwindigkeit und den Fluss, dann kennst du die Tiefe. Die drei Größen sind also nicht unabhängig.</p><p>Das Netz im Bild sagt alle drei voraus und prüft sich selbst. Es rechnet aus Tiefe und Bewegung das nächste Bild nach und vergleicht es mit dem echten (Photometric error).</p><p>Bisher geht das nur für direkt aufeinanderfolgende Bildpaare. Die Forschung will über alle Bilder korrigieren, das entspricht dem Schritt von Online zu Full SLAM.</p>`,
    merk: ["Definition: gemeinsame Schätzung geometrisch abhängiger Größen", "Tiefe, optischer Fluss, Ego-Motion", "Einschränkung auf Bildpaare und aktuelle Forschung", "Unterschied modular gegen gekoppelt"]
  },
  {
    k: 7, n: 30, stern: true, titel: "Umgang mit Unsicherheit",
    kern: "Unsicherheit kann man verringern, indem man Störer ausblendet, oder ausweisen, indem man sie mitschätzt.",
    erkl: String.raw`<p><strong>Reduzieren.</strong> Die Static World Assumption verlangt eine stillstehende Welt. Menschen sind aus dieser Sicht Rauschen, und Rauschen führt zu Unsicherheit. Erkennt man sie semantisch, kann man sie ausblenden.</p><p><strong>Schätzen.</strong> Ein normales Netz sagt »2,3 m«, ohne zu sagen, wie sicher es ist. Ein Bayesian Neural Network liefert zusätzlich die Unsicherheit. Ein Filter kann damit die Messung richtig gewichten.</p>`,
    merk: ["Zwei Wege mit je einem Beispiel", "Kette: Static World → dynamische Hindernisse = Rauschen → Unsicherheit → ausblenden", "Basis der Schätzung: Bayesian (Convolutional) Neural Network"],
    achtung: "Der Titel sagt »Sicherheit«, gemeint ist Unsicherheit."
  },
  {
    k: 7, n: 31, titel: "Reduktion von Unsicherheit",
    kern: "Das Bild aus K1 F36 im Detail: Personen erkennen, ihre Merkmale verwerfen, dann SLAM rechnen.",
    erkl: String.raw`<p>Zwei Zweige laufen parallel. Oben segmentiert SegNet Personen. Unten werden ORB-Merkmale gesucht und auf Bewegung geprüft. Bei <em>Remove outliers</em> kommen beide zusammen. Nur statische Merkmale gehen in die Visual Odometry. Mit dem Tiefenbild entsteht daraus die semantische Octree-Karte.</p>`,
    merk: ["Ablauf in eigenen Worten beschreiben"]
  },
  {
    k: 7, n: 32, titel: "Schätzen von Unsicherheit",
    kern: "Aleatorisch ist Rauschen, das bleibt. Epistemisch ist Unwissen, das mit mehr Daten verschwindet.",
    erkl: String.raw`<p><strong>Aleatorisch.</strong> Prozessrauschen. Auch mit tausend Würfen weißt du den nächsten Würfelwurf nicht.</p><p><strong>Epistemisch.</strong> Mangel an Beobachtungen. Du kennst die Stadt nicht, weil du noch nie dort warst.</p><p>Ein normales Netz gibt nur einen Wert aus. Ein <strong>Bayesian Neural Network</strong> ist ein stochastisches Netz, trainiert durch Bayesian Inference. A-Priori-Wissen beeinflusst das A-Posteriori-Ergebnis.</p>`,
    merk: ["Beide Unsicherheiten mit Definition und Beispiel", "ANN gegen BNN: Punktwert gegen Verteilung"]
  },
  {
    k: 7, n: 33, titel: "Bayesian Neural Network",
    kern: "Statt fester Zahlen stehen im Netz kleine Glockenkurven.",
    erkl: String.raw`<p>Drei Netze im Vergleich. (a) ist das normale Netz mit festen Gewichten. In (b) sind die <strong>Gewichte</strong> Wahrscheinlichkeitsverteilungen. In (c) sind es die <strong>Aktivierungen</strong>.</p><p>Rechnet man dasselbe Bild mehrmals, kommen bei (b) und (c) leicht verschiedene Ergebnisse heraus. Die Streuung ist die geschätzte Unsicherheit (eigene Ergänzung).</p>`,
    merk: ["Zwei Varianten eines stochastischen Netzes: Gewichte oder Aktivierung", "Bild beschriften"]
  },
  {
    k: 7, n: 34, titel: "Semantik in Karten 1",
    kern: "Eine geometrische Karte verhindert Kollisionen, eine semantische versteht »fahr zum Fernseher«.",
    erkl: String.raw`<p>Geometrische Karten (Landmarken, Punktwolken, Meshes) reichen für Kollisionsvermeidung, Regelung und statische Manipulation. Für Planung auf höherer Ebene fehlt Information.</p><p>Semantische Karten ergänzen 3D-Segmentierungsmasken oder <strong>Objektinstanzen</strong>. Im Bild hat jedes Objekt eine beschriftete Box.</p>`,
    merk: ["Vor- und Nachteile geometrischer Karten", "Zwei Beispiele semantischer Erweiterung", "Nutzen: textbasierte Navigation und Manipulation"]
  },
  {
    k: 7, n: 35, titel: "Semantik in Karten 2",
    kern: "Vom Kamerabild zur großen beschrifteten Außenkarte in vier Schritten.",
    erkl: String.raw`<p>Von links nach rechts siehst du Kamerabild, geometrische Rekonstruktion, Semantik als Farbe und fertige Segmentierung. <strong>PCA</strong> presst dabei die vielen hundert Merkmalswerte auf drei Farben. Ähnliche Farbe heißt ähnliche Bedeutung, etwa Weg oder Wald.</p>`,
    merk: ["Vier Spalten benennen", "Zweck von PCA: hochdimensionale Features sichtbar machen"]
  },
  {
    k: 7, n: 36, stern: true, titel: "Semantic SLAM: So What?",
    kern: "Semantik macht Roboter flexibler, scheitert aber oft an fehlenden Trainingsdaten.",
    erkl: String.raw`<p>Semantik reduziert Mehrdeutigkeiten. Zwei gleich geformte Objekte lassen sich unterscheiden, wenn eines ein Baum und das andere ein Mast ist. Das hilft auch der Datenassoziation aus Kapitel 5.</p><p>Die Schwäche ist, dass die Modelle nur in der Welt gut sind, die sie kennen (<strong>domänensensitiv</strong>). Ein Netz aus Stadtbildern versagt im Wald, und beschriftete Walddaten gibt es kaum.</p><p>Das ist die Motivation für <strong>Foundation Models</strong>. Riesige, vielfältige Vortrainingsdaten gleichen den Mangel aus. Zero-Shot heißt, dass es ohne zusätzliche Beispiele funktioniert.</p>`,
    merk: ["Vorteile für Robustheit, Planung und Regelung", "Zwei Limitierungen: datengetrieben und domänensensitiv, fehlende annotierte Daten", "Motivation für Foundation Models, Begriffe Zero-Shot und Few-Shot", "Semantische Karten erlauben kontextbewusste Navigation und Interaktion, vorteilhaft in dynamischen, unstrukturierten Umgebungen"]
  }
);
