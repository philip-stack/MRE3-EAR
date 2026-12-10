/* Fragen zu Kapitel 1, SLAM Grundlagen. Antworten sind HTML, Formeln in $…$ bzw. $$…$$. */
window.FRAGEN = window.FRAGEN || [];
window.FRAGEN.push(
  {
    id: "k1-01", k: 1, typ: "erklaeren", folie: "F7", stern: true,
    frage: "Erkläre die sensorbasierte Roboterregelung. Wie unterscheidet sie sich vom klassischen Regelkreis der Regelungstechnik?",
    antwort: String.raw`Aus der Regelungstechnik ist bekannt, dass die Stellgröße basierend auf dem Feedback bzw. der Regelabweichung erzeugt wird (a). Auf Roboterverhalten angewendet ist der Roboter <strong>Regler und Teil der Strecke</strong> zugleich (b). Die <strong>Roboterumgebung ist Teil des Feedback-Loops</strong>. Aktoren interagieren mit der Umgebung, Sensoren messen die Veränderung des Roboterzustands. Roboterkomponenten und Umfeld bilden einen eigenen geschlossenen Regelkreis.`,
    bewertung: "Drei Kernpunkte: Stellgröße aus Regelabweichung, Roboter = Regler und Teil der Strecke, Umgebung im Feedback-Loop. Nur »Roboter ist Regler« ist unvollständig."
  },
  {
    id: "k1-02", k: 1, typ: "beschriften", folie: "F7", stern: true,
    frage: "Skizziere den Regelkreis der sensorbasierten Roboterregelung (Bild b auf F7) mit allen Blöcken und Signalen.",
    antwort: String.raw`Blöcke: <strong>Sensors</strong>, <strong>Perception / Mapping / Planning</strong>, <strong>Actuators</strong> (zusammen umrandet als <em>Robot System</em>) und darunter <strong>Robot's Environment</strong>. Ein <strong>Task</strong> geht von oben in Perception/Mapping/Planning.<br>Pfeile: Sensors → <em>Sensed Values</em> → Perception/Mapping/Planning → <em>Actions</em> → Actuators → Robot's Environment → Sensors.`,
    bewertung: "Alle vier Blöcke, Task, die Beschriftungen Sensed Values und Actions sowie der geschlossene Kreis über die Umgebung. Fehlt die Umgebung im Kreis, fehlt die Kernaussage."
  },
  {
    id: "k1-03", k: 1, typ: "definition", folie: "F8, F21",
    frage: "Definiere Mapping, Lokalisierung und posenbasiertes Mapping.",
    antwort: String.raw`<strong>Mapping:</strong> Erstellen einer Karte, die die Roboterumgebung repräsentiert, auf Basis von Sensordaten (Laserscanner, Tiefen-, IR-, RGB-Kameras).<br><strong>Lokalisierung:</strong> Schätzung der aktuellen Roboterpose auf einer globalen bzw. bekannten Karte. Sie benötigt die Karte.<br><strong>Posenbasiertes Mapping:</strong> Fusionierung mehrerer (redundanter) Messungen zu einer Karte. Es benötigt die Roboterpose.`,
    bewertung: "Je Begriff ein Punkt. Bei Lokalisierung und posenbasiertem Mapping muss klar sein, was jeweils vorausgesetzt wird."
  },
  {
    id: "k1-04", k: 1, typ: "aufzaehlen", folie: "F12",
    frage: "Industrie 4.0 setzt auf virtuelle Inbetriebnahme mit einem digitalen Zwilling als vollständige Karte. Nenne die drei Probleme dieses Ansatzes.",
    hinweis: "Genau drei.",
    antwort: String.raw`<ol><li>Ist ein digitaler Zwilling überhaupt vorhanden?</li><li>Ist der digitale Zwilling akkurat? (Sim-to-Real-Gap)</li><li>Ist die Simulation aktuell? (Aktuell halten ist teuer.)</li></ol>`,
    bewertung: "Je Problem ein Punkt. »Sim-to-Real-Gap« zählt für Punkt 2."
  },
  {
    id: "k1-05", k: 1, typ: "vergleich", folie: "F12–F14",
    frage: "Nenne die drei Arten von Einsatzumgebungen aus dem Abschnitt SLAM Anwendungen mit je einem Beispiel. Worin unterscheiden sich sich ändernde und dynamische Umgebungen?",
    hinweis: "Drei Umgebungen mit Beispiel.",
    antwort: String.raw`<ol><li>Vorab bekannte Umgebungen, z. B. Industrie 4.0 mit digitalem Zwilling</li><li>Sich ändernde Umgebungen, z. B. Servicerobotik mit Coffee-Bot oder Staubsaugerroboter (verstellte Möbel)</li><li>Unkooperative bzw. unbekannte Umgebungen, z. B. Search and Rescue</li></ol>F13 betont, dass sich ändernde Umgebungen nicht dasselbe sind wie dynamische. Eine sich ändernde Umgebung ist zwischen Einsätzen anders, bleibt während der Messung aber still. Eine dynamische bewegt sich während der Messungen (eigene Erläuterung). Das ist für die Static World Assumption wichtig.`,
    bewertung: "Drei Umgebungen mit Beispiel und die Aussage »sich ändernd ≠ dynamisch«."
  },
  {
    id: "k1-06", k: 1, typ: "definition", folie: "F17",
    frage: "Gib die Notation von F17 für Pose, Control und Messung an und erkläre alle Komponenten.",
    antwort: String.raw`$x_t = [x, y, \theta]$ mit Roboterposition $x, y$ und Orientierung $\theta$ um $z$ in Weltkoordinaten.<br>$u_t = [v_t, \omega_t]$ mit linearer Geschwindigkeit $v_t$ und angularer Geschwindigkeit $\omega_t$.<br>$z_t = [l_x, l_y, l_s]$ mit Landmarkenposition $l_x, l_y$ in Weltkoordinaten und Signatur $l_s$, bzw. $z_t = [l_r, l_b, l_s]$ mit Range und Bearing relativ zum Roboter in Polarkoordinaten.`,
    bewertung: "Alle drei Vektoren mit Komponenten. Bei $z_t$ reicht eine der beiden Darstellungen, wenn klar ist, ob Welt- oder Polarkoordinaten gemeint sind."
  },
  {
    id: "k1-07", k: 1, typ: "rechnen", folie: "F17",
    frage: "Roboterpose $x_t = (2;\\ 1;\\ 90^\\circ)$, Landmarke in Weltkoordinaten $(-2;\\ 4)$. Berechne Range $l_r$ und Bearing $l_b$. Gegeben: $\\arctan(3/4) = 36{,}87^\\circ$.",
    antwort: String.raw`$\Delta = (-4;\ 3)$, $l_r = \sqrt{16 + 9} = 5\,$m. $\operatorname{atan2}(3, -4) = 180^\circ - 36{,}87^\circ = 143{,}13^\circ$ (zweiter Quadrant). $$l_b = 143{,}13^\circ - 90^\circ = 53{,}13^\circ$$`,
    bewertung: "Ergebnisse $l_r = 5\\,$m und $l_b = 53{,}13^\\circ$. Ohne Quadrantenkorrektur kommt $-126{,}87^\\circ$ heraus, das ist falsch."
  },
  {
    id: "k1-08", k: 1, typ: "aufzaehlen", folie: "F18", stern: true,
    frage: "Die vorgestellten Algorithmen arbeiten zeit-diskret. Nenne die vier Größen, die es zu jedem Zeitpunkt $t$ gibt, mit Symbol und Bedeutung.",
    hinweis: "Genau vier, jeweils Symbol und Bedeutung.",
    antwort: String.raw`<ol><li>State $x_t$ bzw. $\mu_x$, Beschreibung des Roboterzustands</li><li>Measurement (Observation) $z_t$, vom Roboter wahrgenommene Größen</li><li>Control $u_t$, Stellgröße des Roboters (Geschwindigkeitsvektor)</li><li>State-Transition $p(x_t \mid u_t, x_{t-1})$, Übergang von einem State-Control-Paar zum Folgezustand</li></ol>`,
    bewertung: "Je Größe ein Punkt, nur mit richtigem Symbol. Bei der State-Transition muss die Bedingung $u_t, x_{t-1}$ stimmen."
  },
  {
    id: "k1-09", k: 1, typ: "erklaeren", folie: "F18–F19", stern: true,
    frage: "Was verursacht in der mobilen Robotik Fehler in der Zustandsschätzung, und warum ist das in der Industrierobotik anders?",
    antwort: String.raw`Fehlerquelle ist das Transition Model, also die Schätzung der Zustandsänderung aus dem Control. In der mobilen Robotik besitzt der Roboterzustand einen Fehler, der sich zeitdiskret aufintegriert, weil jede Schätzung auf der vorherigen aufbaut. <strong>Sobald sich der Roboter einmal bewegt hat, gibt es keinen Ground Truth mehr.</strong> In der Industrierobotik erfolgt die Zustandsschätzung mittels Absolutencoder unabhängig von vorherigen Zeitpunkten. Der Fehler integriert sich nicht auf.`,
    bewertung: "Transition Model als Fehlerquelle, Aufintegration, kein Ground Truth nach der ersten Bewegung, Absolutencoder in der Industrierobotik."
  },
  {
    id: "k1-10", k: 1, typ: "aufzaehlen", folie: "F20",
    frage: "Motion Models driften. Welche drei Bausteine benötigt laut F20 eine Lösung dieser Problematik?",
    hinweis: "Genau drei.",
    antwort: String.raw`<ol><li>Motion-Model $p(x_t \mid u_t, x_{t-1})$</li><li>Sensor-Model</li><li>Filter mit Prediction ↔ Update</li></ol>Grundlage ist Probabilistic Robotics, also die Nutzung von Wahrscheinlichkeiten und Unsicherheiten wahrgenommener Größen.`,
    bewertung: "Je Baustein ein Punkt."
  },
  {
    id: "k1-11", k: 1, typ: "erklaeren", folie: "F21–F22", stern: true,
    frage: "Warum wird SLAM als Chicken-and-Egg-Problem bezeichnet, und welchen Lösungsansatz nennt F22?",
    antwort: String.raw`Lokalisierung schätzt die Roboterpose in einer bekannten Karte und benötigt daher eine Karte. Posenbasiertes Mapping fusioniert Messungen zu einer Karte und benötigt daher die Roboterpose. <strong>Bei SLAM sind weder Karte noch Pose vorhanden.</strong> Es ist unklar, womit man anfangen soll.<br>Lösungsansatz (direkt basierend auf PRO): die Karte mit in den State aufnehmen und die A-Posteriori-Verteilung über aktuelle Pose und Karte gemeinsam schätzen.`,
    bewertung: "Gegenseitige Abhängigkeit beider Teilprobleme und der Lösungsansatz »Karte in den State«."
  },
  {
    id: "k1-12", k: 1, typ: "aufzaehlen", folie: "F23",
    frage: "Nenne die vier wichtigen SLAM-Aspekte von F23.",
    hinweis: "Genau vier.",
    antwort: String.raw`<ol><li>Landmarkenerkennung (Feature Extraction)</li><li>Korrespondenz (Feature Matching)</li><li>Fusionierung redundanter Informationen (Occupancy Grid Mapping)</li><li>Verarbeitungsgeschwindigkeit</li></ol>`,
    bewertung: "Je Aspekt ein Punkt."
  },
  {
    id: "k1-13", k: 1, typ: "vergleich", folie: "F26–F27", stern: true,
    frage: "Vergleiche Online SLAM und Full SLAM. Was wird jeweils geschätzt, und wie geht man mit vergangenen Posen um?",
    antwort: String.raw`<table><tr><th></th><th>Online SLAM</th><th>Full SLAM</th></tr><tr><td>Karte</td><td>wird geschätzt</td><td>wird geschätzt</td></tr><tr><td>Posen</td><td>A-Posteriori-Verteilung nur über die aktuelle Pose</td><td>A-Posteriori-Verteilung über aktuelle und alle vergangenen Posen</td></tr><tr><td>Vergangene Posen</td><td>keine Korrektur</td><td>rekursive Korrektur</td></tr><tr><td>Formel (Thrun)</td><td>$p(x_t, m \mid z_{1:t}, u_{1:t})$</td><td>$p(x_{1:t}, m \mid z_{1:t}, u_{1:t})$</td></tr></table>Full SLAM ist erst durch aktuelle Verfahren der linearen Algebra berechenbar.`,
    bewertung: "Karte bei beiden, Posen und Korrektur richtig zugeordnet. Die Formeln sind ein Plus, stehen aber nicht auf der Folie."
  },
  {
    id: "k1-14", k: 1, typ: "beschriften", folie: "F27", stern: true,
    frage: "Zeichne das graphische Modell des Online SLAM für drei Zeitschritte $t-1, t, t+1$ und markiere die geschätzten Variablen. Was ändert sich beim Full SLAM?",
    antwort: String.raw`Knoten $x_{t-1}, x_t, x_{t+1}$ in einer Reihe mit Pfeilen $x_{t-1} \to x_t \to x_{t+1}$. Je ein Control $u_{t-1}, u_t, u_{t+1}$ mit Pfeil zur zugehörigen Pose. Je eine Messung $z_{t-1}, z_t, z_{t+1}$ mit Pfeil von der zugehörigen Pose. Eine Karte $m$ mit Pfeilen zu allen Messungen.<br>Online SLAM: hinterlegt sind nur $x_{t+1}$ und $m$. Full SLAM: hinterlegt sind alle Posen $x_{t-1}, x_t, x_{t+1}$ und $m$.`,
    bewertung: "Alle zehn Knoten, Pfeilrichtungen und die richtige Markierung. Pfeile von $z$ nach $m$ sind falsch herum."
  },
  {
    id: "k1-15", k: 1, typ: "rechnen", folie: "F27, F32", stern: true,
    frage: "Ein Roboter fährt $T = 50$ Zeitschritte (Posen $x_1, \\dots, x_{50}$ mit je $(x, y, \\theta)$) und sieht $N = 8$ Landmarken im Format $l_n = (x_n, y_n, s_n)$. Wie viele Werte schätzt Online SLAM, wie viele Full SLAM?",
    antwort: String.raw`Karte $3N = 24$ Werte. Online SLAM $3 + 24 = 27$. Full SLAM $3\cdot 50 + 24 = 174$.`,
    bewertung: "Beide Ergebnisse 27 und 174. Häufiger Fehler ist, die Signatur zu vergessen ($2N$)."
  },
  {
    id: "k1-16", k: 1, typ: "erklaeren", folie: "F28", stern: true,
    frage: "Nenne die beiden Annahmen von F28 mit Formel und Bedeutung.",
    hinweis: "Zwei Annahmen, jeweils Name, Aussage und Formel.",
    antwort: String.raw`<strong>Static World Assumption:</strong> Vorhergehende Messungen zu allen Zeitpunkten sind voneinander unabhängig, $p(z_t \mid z_1, \dots, z_{t-1}, m) = p(z_t \mid m)$. Sie gilt in statischen Umgebungen. Dynamische Szenen sind erst durch Semantic SLAM lösbar.<br><strong>Markov Assumption:</strong> Zukünftige Zustände sind lediglich vom aktuellen Zustand abhängig, $P(x_t \mid x_{t-1}, x_{t-2}, \dots, x_1) = P(x_t \mid x_{t-1})$.<br>Präzisierung: Die Unabhängigkeit gilt bedingt, gegeben die Karte (bei Thrun auch die Pose). Bei Thrun steht im Zustandsübergang zusätzlich $u_t$.`,
    bewertung: "Beide Namen, Aussagen und Formeln. Vertauschte Zuordnung gibt keine Punkte."
  },
  {
    id: "k1-17", k: 1, typ: "mc", folie: "F26–F28", stern: true,
    frage: "Welche Aussagen stimmen?",
    optionen: [
      "Online SLAM korrigiert vorhergehende Posen nicht.",
      "Full SLAM schätzt die A-Posteriori-Verteilung über die aktuelle und alle vergangenen Posen.",
      "Online SLAM schätzt keine Karte, nur die Pose.",
      "Die Markov Assumption besagt, dass zukünftige Zustände nur vom aktuellen Zustand abhängen.",
      "Die Static World Assumption gilt auch in Szenen mit gehenden Menschen."
    ],
    richtig: [0, 1, 3],
    antwort: String.raw`Richtig sind a, b und d. c ist falsch, beide Varianten schätzen die Karte. e ist falsch, die Static World Assumption gilt in statischen Umgebungen. Dynamische Szenen löst erst Semantic SLAM.`,
    bewertung: "Punkte nur, wenn genau a, b und d angekreuzt sind."
  },
  {
    id: "k1-18", k: 1, typ: "rechnen", folie: "F29",
    frage: "Linearisierte Kinematik: Roboter bei $x_{t-1} = (1;\\ 2;\\ 60^\\circ)$, $v = 2\\,$m/s, $\\omega = \\frac{\\pi}{6}\\,$rad/s, $\\Delta t = 1\\,$s. Berechne $x_t$, $y_t$, $\\theta_t$. Gegeben: $\\sqrt3 \\approx 1{,}732$.",
    antwort: String.raw`$$x_t = 1 + 2\cdot\cos 60^\circ\cdot 1 = 1 + 1 = 2$$ $$y_t = 2 + 2\cdot\sin 60^\circ\cdot 1 = 2 + \sqrt3 \approx 3{,}732$$ $$\theta_t = 60^\circ + 30^\circ = 90^\circ$$`,
    bewertung: "Alle drei Werte. Wer den neuen Winkel $90^\\circ$ für die Position verwendet, rechnet nicht mehr F29."
  },
  {
    id: "k1-19", k: 1, typ: "rechnen", folie: "F30",
    frage: "Nicht-linearisiertes Motion Model: $x_{t-1} = (2;\\ 1;\\ 90^\\circ)$, $v = \\frac{\\pi}{2}\\,$m/s, $\\omega = \\frac{\\pi}{2}\\,$rad/s, $\\Delta t = 1\\,$s. Berechne $x_t$, $y_t$, $\\theta_t$.",
    antwort: String.raw`$\frac{v}{\omega} = 1\,$m, $\theta + \omega\Delta t = 180^\circ$. $$x_t = 2 - \sin 90^\circ + \sin 180^\circ = 1, \qquad y_t = 1 + \cos 90^\circ - \cos 180^\circ = 2, \qquad \theta_t = 180^\circ$$ Der Roboter fährt einen Viertelkreis mit Radius 1 m.`,
    bewertung: "Ergebnis $(1;\\ 2;\\ 180^\\circ)$. Vorzeichenfehler bei $-\\cos 180^\\circ$ sind der häufigste Fehler."
  },
  {
    id: "k1-20", k: 1, typ: "erklaeren", folie: "F29–F31", stern: true,
    frage: "Was ist ein Motion Model, und was zeigt F31 über die A-Posteriori-Verteilung nach einer Trajektorie?",
    antwort: String.raw`Das Motion Model ist die Wahrscheinlichkeit des Zustandsübergangs $p(x_t \mid u_t, x_{t-1})$. Es basiert auf der Kinematik, vereinfacht durch Linearisierung des Übergangs (F29) oder als nicht-linearisiertes Velocity-Modell mit Kreisbogen (F30). F31 zeigt A-Posteriori-Verteilungen nach zwei verschiedenen Trajektorien (geradeaus und mit Kurven). Die Unsicherheit wächst mit der Fahrt, und die Verteilung ist <strong>bananenförmig gekrümmt</strong>, also nicht Gauß-förmig. Grund ist, dass Winkelfehler den restlichen Weg um den Startpunkt drehen.`,
    bewertung: "Definition $p(x_t \\mid u_t, x_{t-1})$, wachsende Unsicherheit und nicht-Gauß'sche, gekrümmte Form."
  },
  {
    id: "k1-21", k: 1, typ: "mc", folie: "F32–F35", stern: true,
    frage: "Welche Aussagen zu Filter-based und Graph-based SLAM stimmen?",
    optionen: [
      "Filter-based SLAM nimmt die Positionen der Landmarken mit in den State auf.",
      "Eine Landmarke hat laut F32 das Format $l_n = (x_n, y_n, s_n)$.",
      "Im Graph-based SLAM sind die Edges Roboter- und Landmarkenposen.",
      "Graph Optimisation ist ein hochdimensionales Error-Minimierungsproblem mit hohem Rechenaufwand.",
      "Loop Closure bedeutet, dass bereits bekannte Posen wiedererkannt werden."
    ],
    richtig: [0, 1, 3, 4],
    antwort: String.raw`Richtig sind a, b, d und e. c ist falsch, Posen sind die Nodes. Edges repräsentieren Odometrie oder Messungen.`,
    bewertung: "Punkte nur bei genau a, b, d und e."
  },
  {
    id: "k1-22", k: 1, typ: "erklaeren", folie: "F33–F35", stern: true,
    frage: "Beschreibe Graph-based SLAM mit seinen Bestandteilen und Eigenschaften. Ist Graph-Optimierung dasselbe wie Full SLAM?",
    antwort: String.raw`Das SLAM-Problem wird als Graph aus Nodes (Roboter- und Landmarkenposen) und Edges (Odometrie oder Messungen) repräsentiert. Die Graph Construction erstellt den Graphen aus Sensordaten, die Graph Optimisation findet die wahrscheinlichste Graph-Konfiguration. Die Optimierung hat hohen Rechenaufwand (hochdimensionale Error-Minimierung). Durch Loop Closure werden bekannte Posen wiedererkannt und Schleifen im Pfad gehen in die Optimierung ein. So wird aufgelaufener Fehler rückwirkend korrigiert.<br>Diskussion (eigene Antwort): Weitgehend ja, weil alle Posen und die Karte gemeinsam geschätzt und vergangene Posen korrigiert werden. Meist liefert die Optimierung aber nur die wahrscheinlichste Lösung und keine volle Verteilung.`,
    bewertung: "Nodes, Edges, Construction, Optimisation, Rechenaufwand und Loop Closure. Die Diskussion ist offen, eine begründete Antwort genügt."
  }
);
