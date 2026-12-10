/* Fragen zu Kapitel 6, Einführung Graph SLAM. Antworten sind HTML, Formeln in $…$ bzw. $$…$$. */
window.FRAGEN = window.FRAGEN || [];
window.FRAGEN.push(
  {
    id: "k6-01", k: 6, typ: "vergleich", folie: "F8", stern: true,
    frage: "Vergleiche EKF SLAM und Graph SLAM. Welches SLAM-Problem lösen sie jeweils, und worüber bestimmen sie den Posterior?",
    antwort: String.raw`<table><tr><th></th><th>EKF SLAM</th><th>Graph SLAM</th></tr><tr><td>Art</td><td>Filtering</td><td>Smoothing</td></tr><tr><td>Problem</td><td>Online SLAM $p(x_t\mid z_{1:t}, u_{1:t}, x_0)$</td><td>Full SLAM $p(x_{1:t}\mid z_{1:t}, u_{1:t}, x_0)$</td></tr><tr><td>Posterior über</td><td>aktuelle Pose $x_t$</td><td>alle Posen $x_{1:t}$</td></tr></table>Graph SLAM transformiert den Posterior in ein »Graphen-Netzwerk«, das die Log-Likelihood der Daten darstellt.`,
    bewertung: "Filtering/Smoothing, beide Formeln und »aktuelle Pose« gegen »alle Posen«. In der Literatur steht zusätzlich die Karte $m$ im Posterior, das ist kein Fehler."
  },
  {
    id: "k6-02", k: 6, typ: "definition", folie: "F11", stern: true,
    frage: "Definiere Graph SLAM. Was ist ein Knoten, was eine Kante, und was ermittelt das Verfahren?",
    antwort: String.raw`Das Problem wird als Graph dargestellt. Jeder <strong>Knoten</strong> entspricht einer Pose. Jede <strong>Kante</strong> zwischen zwei Knoten entspricht einer räumlichen Einschränkung (spatial constraint), unterschieden in Bewegungs- und Messeinschränkungen. Graph SLAM erstellt den Graphen und ermittelt die wahrscheinlichste Graph-Konfiguration, die den Fehler aller Constraints minimiert.`,
    bewertung: "Knoten, Kante und Ziel (wahrscheinlichste Konfiguration, Fehler minimieren). Nur »Graph aus Posen« reicht nicht."
  },
  {
    id: "k6-03", k: 6, typ: "beschriften", folie: "F13", stern: true,
    frage: "Skizziere die Graph-SLAM-Übersicht von F13 mit allen Blöcken und den Daten an den Pfeilen.",
    antwort: String.raw`Sensordaten → <strong>Graph Erstellung (Front-End)</strong> → <em>Graph (Knoten und Kanten)</em> → <strong>Graph Optimierung (Back-End)</strong> → <em>Positionen der Knoten</em> → zurück ins Front-End. Eine konsistente Karte hilft dem Front-End bei der Bestimmung neuer Beschränkungen, weil sie den Suchraum verkleinert.`,
    bewertung: "Zwei Blöcke mit Front-/Back-End-Zuordnung, Eingang Sensordaten, beide beschrifteten Pfeile. Der Rückpfeil wird oft vergessen."
  },
  {
    id: "k6-04", k: 6, typ: "aufzaehlen", folie: "F14", stern: true,
    frage: "Nenne die vier Symbole der Graph-SLAM-Notation von F14 mit Bedeutung und erkläre die Operatoren $\\oplus$ und $\\ominus$.",
    hinweis: "Vier Symbole und zwei Operatoren.",
    antwort: String.raw`<ol><li>$x_i$ Pose zum Zeitpunkt $t = i$, in 2D $x_i \in SE(2)$, in 3D $x_i \in SE(3)$</li><li>$z_{ij}$ Messung, die von $x_i$ und $x_j$ wahrgenommen wurde (Verbindung zwischen $x_i$ und $x_j$)</li><li>$u_i$ Odometrie zum Zeitpunkt $t = i$</li><li>$c_i$ Loop Closure zum Zeitpunkt $t = i$</li></ol>$\oplus$ komponiert Posen, kombiniert eine Pose mit einer Transformation: $x_i \oplus z_i \to x_{i+1}$. $\ominus$ ist der umgekehrte Kompositionsoperator und berechnet die relative Transformation zwischen zwei Posen: $x_i \ominus x_j \to z_{ij}$.`,
    bewertung: "Je Symbol und Operator ein Teilpunkt. Die Reihenfolge bei $\\ominus$ ist in der Literatur $x_j \\ominus x_i$, die Folienfassung wird akzeptiert."
  },
  {
    id: "k6-05", k: 6, typ: "erklaeren", folie: "F15", stern: true,
    frage: "Wie werden Transformationen in SE(n) dargestellt, und wie werden $\\oplus$ und $\\ominus$ damit implementiert? Was unterscheidet SE(n) von $T(n)\\times SO(n)$?",
    antwort: String.raw`$$M = \begin{bmatrix} R & t \\ 0 & 1 \end{bmatrix}, \quad t \in \mathbb R^n,\ R \in SO(n)$$ $\oplus$ ist die Multiplikation der Transformationsmatrizen, $\ominus$ die Multiplikation mit der inversen Transformationsmatrix $M^{-1}$. In SE(n) passieren Rotation und Translation gleichzeitig, in $T(n)\times SO(n)$ separat. Bei $M_1M_2$ wird die Translation $t_2$ mit $R_1$ gedreht: $R_1t_2 + t_1$.`,
    bewertung: "Matrix mit Dimensionen, beide Operatoren und der Unterschied »gleichzeitig«."
  },
  {
    id: "k6-06", k: 6, typ: "rechnen", folie: "F15", stern: true,
    frage: "Ein Roboter steht bei $x_i = (2;\\ 1;\\ 90^\\circ)$ und fährt laut Odometrie $u_i = (3;\\ 1;\\ 90^\\circ)$ in seinem eigenen Koordinatensystem. Berechne $x_{i+1} = x_i \\oplus u_i$ über die homogenen Matrizen.",
    antwort: String.raw`$$M_iM_u = \begin{bmatrix} 0 & -1 & 2 \\ 1 & 0 & 1 \\ 0 & 0 & 1 \end{bmatrix}\begin{bmatrix} 0 & -1 & 3 \\ 1 & 0 & 1 \\ 0 & 0 & 1 \end{bmatrix} = \begin{bmatrix} -1 & 0 & 1 \\ 0 & -1 & 4 \\ 0 & 0 & 1 \end{bmatrix}$$ Also $x_{i+1} = (1;\ 4;\ 180^\circ)$.`,
    bewertung: "Nur das Endergebnis $(1;\\ 4;\\ 180^\\circ)$ zählt. Typischer Fehler: Translationen einfach addieren, das gibt $(5;\\ 2)$."
  },
  {
    id: "k6-07", k: 6, typ: "mc", folie: "F14–F16",
    frage: "Welche Aussagen zu SE(n) und den Kompositionsoperatoren stimmen?",
    optionen: [
      "Eine SE(2)-Transformation wird als homogene $3\\times3$-Matrix dargestellt.",
      "SE(3) hat 6 Freiheitsgrade.",
      "Die Komposition $\\oplus$ ist die Addition der Posenvektoren $(x, y, \\theta)$.",
      "$\\ominus$ entspricht der Multiplikation mit der inversen Transformationsmatrix.",
      "In SE(n) werden Rotation und Translation getrennt voneinander angewendet wie in $T(n)\\times SO(n)$."
    ],
    richtig: [0, 1, 3],
    antwort: String.raw`Richtig sind a, b und d. c ist falsch, $\oplus$ ist die Matrixmultiplikation, bei der die Translation mitgedreht wird. e ist falsch, in SE(n) passieren Rotation und Translation gleichzeitig.`,
    bewertung: "Punkte nur, wenn genau a, b und d angekreuzt sind."
  },
  {
    id: "k6-08", k: 6, typ: "aufzaehlen", folie: "F18", stern: true,
    frage: "Wodurch kann laut F18 eine Kante zwischen zwei Knoten $x_i$ und $x_j$ entstehen? Gib jeweils die Formel an. Was speichert das Front-End?",
    hinweis: "Zwei Arten von Kanten.",
    antwort: String.raw`<ol><li>Odometrie: $x_i \oplus u_i \to x_j$</li><li>Virtuelle Beschränkung: $x_i \oplus z_{ij} \to x_j$</li></ol>Das Front-End speichert rohe Beobachtungsdaten und Constraints zwischen Posen und Landmarken (Sensormessungen und Bewegungsinformationen). Der Graph aus $n$ Knoten $x = x_{1:n}$ ist die Basis für die globale Optimierung.`,
    bewertung: "Beide Kantenarten mit Formel. $u_i$ für Odometrie und $z_{ij}$ für die virtuelle Beschränkung nicht vertauschen."
  },
  {
    id: "k6-09", k: 6, typ: "erklaeren", folie: "F19", stern: true,
    frage: "Wie wird im Front-End der Hypothesenraum eingeschränkt, und welches Problem entsteht durch die Datenassoziation?",
    antwort: String.raw`Einschränkungen sind Beziehungen zwischen Posen, hochdimensional und nichtlinear. Die Dimension wird durch Filterung vermindert, zum Beispiel durch Aussortieren von Ausreißern. Maximum-Likelihood-Datenassoziation nimmt die wahrscheinlichste Assoziation an.<br><strong>Problem:</strong> Die Datenassoziation verändert die Graph-Topologie. Deshalb werden alle Assoziationen nach der Graph-Optimierung neu evaluiert, eine Assoziation kann sich über die Zeit ändern. Das benötigt eine initiale Schätzung des Graphen.`,
    bewertung: "Filterung, ML-Assoziation, Topologie-Problem, Neuevaluierung und initiale Schätzung."
  },
  {
    id: "k6-10", k: 6, typ: "erklaeren", folie: "F20–F22",
    frage: "Beschreibe den Aufbau des Graphen in den Schritten (a), (b) und (c) von F20. Wie ändert sich dabei die Informationsmatrix?",
    antwort: String.raw`(a) Initialbeobachtung: $x_1$ und $m_1$ werden Knoten, eine Kante steht für die Beobachtung von $m_1$ aus $x_1$.<br>(b) Roboterbewegung: Der Roboter fährt von $x_1$ zu $x_2$, eine Kante verbindet $x_1$ und $x_2$.<br>(c) Mehrere Schritte später: Posen $x_3, x_4$ und Landmarken $m_2, m_3, m_4$ kommen dazu, neue Beobachtungen erzeugen weitere Kanten.<br>Jede Kante füllt in $\Omega$ nur die Diagonalfelder der beiden Knoten und die zwei Kreuzfelder. $\Omega$ wächst, bleibt aber dünn besetzt.`,
    bewertung: "Drei Schritte und die Aussage »dünn besetzt, nur Einträge zwischen verbundenen Knoten«."
  },
  {
    id: "k6-11", k: 6, typ: "definition", folie: "F21–F22", stern: true,
    frage: "Definiere Informationsmatrix und Informationsvektor. Was bedeutet ein Eintrag $\\Omega_{ij}$, und welche Eigenschaften hat $\\Omega$ im SLAM?",
    antwort: String.raw`$\Omega = \Sigma^{-1}$, $\xi = \Sigma^{-1}\mu$ (kanonische Form statt Momentenform $\mu, \Sigma$). $\Omega$ ist ein Maß für die aus den Sensorbeobachtungen gewonnenen Informationen. $\Omega_{ij}$ gibt an, wie sicher wir uns über die Beziehung zwischen der $i$-ten und der $j$-ten Variable sind. Eigenschaften: symmetrisch, positiv semidefinit, sparse (recheneffizient, weil nicht alle Variablen voneinander abhängen). $\Omega$ quantifiziert die Constraints zwischen Knoten und wird während der Optimierung adaptiert.`,
    bewertung: "Beide Formeln, Bedeutung von $\\Omega_{ij}$ und mindestens »sparse«."
  },
  {
    id: "k6-12", k: 6, typ: "rechnen", folie: "F21",
    frage: "Gegeben $\\mu = (3;\\ 1)$ und $\\Sigma = \\begin{bmatrix} 2 & 1 \\\\ 1 & 1 \\end{bmatrix}$. Berechne $\\Omega$ und $\\xi$.",
    antwort: String.raw`$\det\Sigma = 1$, $$\Omega = \begin{bmatrix} 1 & -1 \\ -1 & 2 \end{bmatrix}, \qquad \xi = \Omega\mu = \begin{bmatrix} 2 \\ -1 \end{bmatrix}$$`,
    bewertung: "Beide Ergebnisse. Häufiger Fehler: Vorzeichen der Nebendiagonale nicht umgedreht."
  },
  {
    id: "k6-13", k: 6, typ: "mc", folie: "F21–F23",
    frage: "Welche Aussagen zur Informationsmatrix und zu Schleifenschlüssen stimmen?",
    optionen: [
      "Eine Kante zwischen $x_i$ und $x_j$ erzeugt Einträge nur in den Zeilen und Spalten von $x_i$ und $x_j$.",
      "$\\Omega$ ist im Graph SLAM typischerweise voll besetzt.",
      "Schleifenschlüsse verbinden nicht aufeinanderfolgende Posen.",
      "Schleifenschlüsse fügen der Fehlerfunktion starke Kanten hinzu und reduzieren den kumulativen Fehler.",
      "$\\xi = \\Sigma\\mu$"
    ],
    richtig: [0, 2, 3],
    antwort: String.raw`Richtig sind a, c und d. b ist falsch, $\Omega$ ist sparse. e ist falsch, richtig ist $\xi = \Sigma^{-1}\mu$.`,
    bewertung: "Punkte nur bei genau a, c und d."
  },
  {
    id: "k6-14", k: 6, typ: "erklaeren", folie: "F23", stern: true,
    frage: "Welche Rolle spielt die Schleifenschlusserkennung im Graph SLAM? Gehe auf Optimierung, Back-End, Fehlerfunktion und die mathematische Darstellung ein.",
    antwort: String.raw`<strong>Optimierung:</strong> entscheidend für Korrektur und Verfeinerung des Graphen, fügt starke Kanten (zuverlässige Messungen) zur Fehlerfunktion hinzu.<br><strong>Back-End:</strong> liefert zusätzliche Messungen und reduziert den kumulativen Fehler.<br><strong>Fehlerfunktion:</strong> verbindet nicht aufeinanderfolgende Posen und hilft, den Gesamtfehler zu reduzieren.<br><strong>Mathematisch:</strong> Kante $x_\text{loop} \oplus z_\text{closure} \to x_\text{current}$, der Fehler $e_\text{loop}(x_\text{loop}, x_\text{current})$ geht in die Minimierung ein.<br><strong>Ziel:</strong> Verfeinerung des Graphen durch genauere Posenverknüpfungen an wiedererkannten Orten.`,
    bewertung: "Mindestens drei Aspekte und die Formel der Schleifenschlusskante."
  },
  {
    id: "k6-15", k: 6, typ: "vergleich", folie: "F24–F25",
    frage: "Vergleiche die beiden Verfahren zur Schleifenschlusserkennung von F24 und F25.",
    antwort: String.raw`<strong>Low Drift Assumption:</strong> Potentielle Loop Closures sind Posen mit niedriger euklidischer oder Mahalanobis-Distanz zur aktuellen Pose. Die Transformation kommt aus Deskriptoren und Feature Matching, z. B. FPFH und RANSAC. Bei zu hoher Distanz wird die Loop Closure ausgeschlossen.<br><strong>Visual Place Recognition:</strong> Teilgebiet von Deep Learning zur Wiedererkennung von Umgebungen, aktuell auf Basis von Vision Transformern, mit zweistufigem Matching global (ganzes Bild) und lokal (Bildausschnitt).<br>Unterschied: Die Low Drift Assumption braucht eine gute Posenschätzung, VPR erkennt Orte am Aussehen.`,
    bewertung: "Je Verfahren Idee und ein Detail (FPFH/RANSAC bzw. ViT, zweistufig)."
  },
  {
    id: "k6-16", k: 6, typ: "definition", folie: "F28", stern: true,
    frage: "Formuliere das Problem und das Ziel des Back-Ends.",
    antwort: String.raw`Gegeben ist ein System, beschrieben durch Beobachtungsfunktionen $\{f_{ij}(x_i, x_j)\}_{i,j=1:n}$. $x$ ist der Zustandsvektor mit allen Posen $x_i$, $z_{ij}$ eine Messung der Beziehung zwischen $x_i$ und $x_j$, $\hat z_{ij} = f_{ij}(x_i, x_j)$ die vorhergesagte Messung, bei $n$ rauschenden Messungen $z_{1:n}$.<br><strong>Ziel:</strong> Schätze den Zustand $x$, der die Messungen $z_{ij}$ am besten erklärt.`,
    bewertung: "Beobachtungsfunktion, vorhergesagte Messung und Ziel."
  },
  {
    id: "k6-17", k: 6, typ: "rechnen", folie: "F29", stern: true,
    frage: "Geschätzt sind $x_i = (2;\\ 1;\\ 90^\\circ)$ und $x_j = (1;\\ 4;\\ 180^\\circ)$. Die Kante misst $z_{ij} = (3;\\ 0;\\ 90^\\circ)$ mit $\\Omega = \\operatorname{diag}(4, 4, 16)$. Berechne $e_{ij}$ und $e_{ij}^T\\Omega e_{ij}$.",
    antwort: String.raw`Vorhersage $\hat z_{ij} = X_i^{-1}X_j = (3;\ 1;\ 90^\circ)$. $Z_{ij}^{-1} = (0;\ 3;\ -90^\circ)$. $$Z_{ij}^{-1}\hat Z_{ij} = \begin{bmatrix} 1 & 0 & 1 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix} \Rightarrow e_{ij} = (1;\ 0;\ 0^\circ), \qquad e^T\Omega e = 4$$`,
    bewertung: "Ergebnisse $e_{ij} = (1;\\ 0;\\ 0)$ und $4$. Wer nur Weltkoordinaten subtrahiert, bekommt einen falschen Vektor."
  },
  {
    id: "k6-18", k: 6, typ: "rechnen", folie: "F30", stern: true,
    frage: "Drei Posen mit Winkel 0: $x_1 = (0;\\ 0)$, $x_2 = (2;\\ 0)$, $x_3 = (5;\\ 1)$. Kanten $z_{12} = z_{23} = (2;\\ 0;\\ 0)$ mit $\\Omega = I$ und Loop Closure $z_{13} = (4;\\ 0;\\ 0)$ mit $\\Omega = 4I$. Berechne $F(x)$.",
    antwort: String.raw`Bei Winkel 0 gilt $e_{ij} = (x_j - x_i) - z_{ij}$. $e_{12} = (0;\ 0)$, $e_{23} = (1;\ 1)$, $e_{13} = (1;\ 1)$. $$F(x) = 0 + (1 + 1) + 4\,(1 + 1) = 10$$`,
    bewertung: "Nur das Endergebnis 10 zählt. Das Gewicht 4 der Loop Closure nicht vergessen."
  },
  {
    id: "k6-19", k: 6, typ: "beschriften", folie: "F31", stern: true,
    frage: "Skizziere den kompletten Pose Graph zweier Posen von F31 und beschrifte alle Elemente.",
    antwort: String.raw`Zwei Knoten $x_i$ und $x_j$ (Knoten in Graph), dazwischen die <em>virtuelle Messung</em>. Von $x_i$ ein Pfeil zur <em>Messung von $x_j$ aus $x_i$</em>, gezeichnet als Unsicherheitsellipse, beschriftet mit der <em>Kante</em> $\langle z_{ij}, \Omega_{ij}\rangle$. Von der Ellipse ein Pfeil zu $x_j$, beschriftet mit dem <em>Fehler</em> $e_{ij}(x_i, x_j)$. Ziel der Optimierung ist, diesen Fehler zu minimieren.`,
    bewertung: "Knoten, virtuelle Messung, Messung von $x_j$ aus $x_i$, Kante $\\langle z_{ij}, \\Omega_{ij}\\rangle$ und Fehler $e_{ij}$."
  },
  {
    id: "k6-20", k: 6, typ: "definition", folie: "F34", stern: true,
    frage: "Was ist eine Fehlerfunktion (Loss)? Wie lässt sie sich abhängig von der Zahl der Modellparameter darstellen?",
    antwort: String.raw`Die Fehlerfunktion bewertet, wie gut das Modell die Trainingsdaten beschreibt. Die Modellparameter werden zur Minimierung des Fehlers angepasst, gesucht ist das globale Minimum. In der Praxis hängt sie von Modellparametern und Trainingsdaten ab.<ul><li>1 Modellparameter: Linie (Kurve)</li><li>2 Modellparameter: Ebene (Fläche)</li><li>3 oder mehr: nicht mehr geometrisch darstellbar</li></ul>`,
    bewertung: "Definition und die drei Fälle. Gemeint ist der Graph der Fehlerfunktion, nicht das Modell."
  },
  {
    id: "k6-21", k: 6, typ: "rechnen", folie: "F36",
    frage: "Punkte $(-1;\\ -1)$, $(0;\\ 1)$, $(1;\\ 3)$, $(2;\\ 5)$, Modell $y = kx + d$, Loss MSE. Start $k = 0$, $d = 1$, $\\eta = 0{,}1$. Nenne die Update-Regel und berechne einen Gradient-Descent-Schritt für $k$ und $d$.",
    antwort: String.raw`$\theta_{t+1} = \theta_t - \eta\nabla_\theta L(\theta_t)$. Residuen $(2;\ 0;\ -2;\ -4)$, $L = 6$. $\partial L/\partial k = \frac24(-2 + 0 - 2 - 8) = -6$, $\partial L/\partial d = \frac24(2 + 0 - 2 - 4) = -2$. $$k = 0 + 0{,}6 = 0{,}6, \qquad d = 1 + 0{,}2 = 1{,}2$$ Der Loss sinkt auf $2{,}7$.`,
    bewertung: "Update-Regel mit Minus, beide neuen Werte. Ein Plus im Update führt bergauf."
  },
  {
    id: "k6-22", k: 6, typ: "erklaeren", folie: "F38", stern: true,
    frage: "Wie wird Optimierung auf SLAM angewendet? Werden alle Transformationen optimiert?",
    antwort: String.raw`Pose Graph Optimierung braucht die richtige Formulierung des Modells. Optimierte Parameter sind die Transformationen zwischen Knoten am Graphen. Der Fehler ergibt sich aus redundanter Information im Graphen. Die Parameter werden schrittweise angepasst, um den Fehler zu minimieren.<br>Nicht alle: Die Messungen $z_{ij}$ sind Daten und bleiben fest. Die erste Pose wird als Anker festgehalten, sonst ließe sich der ganze Graph ohne Änderung des Fehlers verschieben.`,
    bewertung: "Drei Punkte der Folie. Für die Diskussionsfrage zählt »erste Pose fix« oder »Messungen fix« mit Begründung."
  }
);
