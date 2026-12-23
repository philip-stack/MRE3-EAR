/* Probeklausur Gruppe A und B. p = Punkte, k/f = Kapitel und Folie, bild = Folie als Lösungsskizze, svg = Schaubild */
window.PROBE = window.PROBE || {};
window.PROBE.a = [
  { titel: "Roboter als Regelkreis", teile: [
    { p: 4, k: 1, f: "F7", svg: "regelkreis", bild: 7,
      frage: "Beschriften Sie die vier nummerierten Blöcke des Schaubilds.",
      loes: String.raw`<ol><li>Sensoren (Sensors)</li><li>Perception, Mapping, Planning</li><li>Aktoren (Actuators)</li><li>Umgebung des Roboters (Robot's Environment)</li></ol><p>Je Block 1 Punkt.</p>` },
    { p: 4, k: 1, f: "F7",
      frage: "Definieren Sie sensorbasierte Roboterregelung. Welche Rolle hat der Roboter im Regelkreis, und wie wird der Kreis geschlossen?",
      loes: String.raw`<ul><li>Die Stellgröße wird basierend auf Feedback bzw. der Regelabweichung generiert.</li><li>Der Roboter ist Regler <strong>und</strong> Teil der Strecke.</li><li>Die Umgebung ist Teil des Feedback-Loops. Aktoren interagieren mit ihr, Sensoren messen die Veränderung des Roboterzustands.</li></ul>` },
    { p: 4, k: 1, f: "F28",
      frage: "Nennen Sie die zwei Annahmen von SLAM jeweils mit Formel und einem erklärenden Satz.",
      loes: String.raw`<p><strong>Static World Assumption.</strong> Bei gegebener Karte sind vorhergehende Messungen voneinander unabhängig. $$p(z_t \mid z_1, \dots, z_{t-1}, m) = p(z_t \mid m)$$</p><p><strong>Markov Assumption.</strong> Zukünftige Zustände hängen nur vom aktuellen Zustand ab. $$P(x_t \mid x_{t-1}, \dots, x_1) = P(x_t \mid x_{t-1})$$</p>` }
  ] },
  { titel: "Kartenformate", teile: [
    { p: 8, k: 2, f: "F8–F9",
      frage: "Nennen Sie die vier grundlegenden Kartenformate mit je einem Vorteil und einem Nachteil.",
      loes: String.raw`<table><thead><tr><th>Format</th><th>Vorteil</th><th>Nachteil</th></tr></thead><tbody><tr><td>Liste an Landmarken</td><td>geringer Speicherbedarf</td><td>abhängig von der Landmarken-Detektion</td></tr><tr><td>Occupancy Grid</td><td>direkte Bildung aus dem Laserscan</td><td>freie Felder werden explizit gespeichert</td></tr><tr><td>Point Cloud</td><td>keine Diskretisierung, neue Messungen leicht integrierbar</td><td>Abstand zwischen Punkten, keine Oberfläche</td></tr><tr><td>Mesh</td><td>geschlossene Fläche, einfach in Point Cloud umwandelbar</td><td>nur indirekte Aufintegration</td></tr></tbody></table><p>Je Format 2 Punkte.</p>` },
    { p: 4, k: 2, f: "F14",
      frage: "Der Wurzelwürfel eines Octrees (Ebene 0) hat 8 m Kantenlänge. Wie groß ist ein Voxel auf Ebene 4, und wie viele Voxel hat diese Ebene bei voller Unterteilung?",
      loes: String.raw`<p>Je Ebene halbiert sich die Kante, und jeder Voxel wird in 8 geteilt.</p><p>$8 / 2^4 = \mathbf{0{,}5}$ m und $8^4 = \mathbf{4096}$ Voxel.</p>` }
  ] },
  { titel: "Kalman Filter", teile: [
    { p: 3, k: 3, f: "F12",
      frage: "Nennen Sie die drei Annahmen des Kalman Filters.",
      loes: String.raw`<ol><li>Zustandsänderung $p(x_t \mid u_t, x_{t-1})$ ist eine lineare Funktion plus Gauß'schem Fehler.</li><li>Messungswahrscheinlichkeit $p(z_t \mid x_t)$ ist eine lineare Funktion plus Gauß'schem Fehler.</li><li>Der Belief zum Startzeitpunkt $bel(x_0)$ ist normalverteilt.</li></ol>` },
    { p: 8, k: 3, f: "F14–F16",
      frage: String.raw`Ein 1D-Kalman-Filter hat $A = B = C = 1$, $\mu_{t-1} = 4$, $\Sigma_{t-1} = 2$, $u_t = 2$, $R = 2$, $Q = 4$ und $z_t = 8$. Berechnen Sie $\bar\mu_t$, $\bar\Sigma_t$, $K_t$, $\mu_t$ und $\Sigma_t$.`,
      loes: String.raw`<p>$\bar\mu_t = 4 + 2 = \mathbf{6}$ und $\bar\Sigma_t = 2 + 2 = \mathbf{4}$</p><p>$K_t = \dfrac{4}{4 + 4} = \mathbf{0{,}5}$</p><p>$\mu_t = 6 + 0{,}5\,(8 - 6) = \mathbf{7}$ und $\Sigma_t = (1 - 0{,}5)\cdot 4 = \mathbf{2}$</p><p>Schätzung 3, Gain 2 und Korrektur 3 Punkte.</p>` },
    { p: 3, k: 3, f: "F15",
      frage: "Was sagt der Kalman-Gain aus, und wie ändert er sich bei sehr kleinem und bei sehr großem $Q_t$?",
      loes: String.raw`<p>Er gewichtet, wie stark die Messung die Schätzung korrigiert. Bei sehr kleinem $Q_t$ wird der Messung vertraut, im 1D-Fall mit $C = 1$ geht $K \to 1$. Bei sehr großem $Q_t$ geht $K \to 0$, und die Schätzung bleibt fast unverändert.</p>` }
  ] },
  { titel: "SLAM-Pipeline mit EKF-SLAM BK", teile: [
    { p: 6, k: 3, f: "F40", bild: 40,
      frage: "Skizzieren Sie die SLAM-Pipeline mit den Eingängen Odometrie, SIFT Keypoints und 2D-Laserscan bis zum Occupancy Grid.",
      loes: String.raw`<ol><li>Odometrie → EKF-SLAM Prediction → geschätzte neue Pose</li><li>SIFT Keypoints mit Deskriptoren und bekannte Landmarken → OpenCV Brute-Force Matching → Landmarken mit Korrespondenz</li><li>Beides → EKF-SLAM BK Correction → korrigierte Roboterpose</li><li>Korrigierte Pose und 2D-Laserscan → Occupancy Grid Mapping → Occupancy Grid (2D)</li></ol>` },
    { p: 4, k: 3, f: "F37–F38",
      frage: "EKF-SLAM BK setzt korrekte Korrespondenzen voraus. Nennen Sie zwei Wege, sie herzustellen, und erklären Sie jeweils, woher die Zuordnung kommt.",
      loes: String.raw`<ul><li><strong>Künstliche Landmarken</strong>, z. B. ArUco Marker. Die Korrespondenz kommt aus der ID des Markers.</li><li><strong>Keypoints und Deskriptoren</strong>, z. B. SIFT, ORB oder Harris. Die Korrespondenz entsteht durch den Vergleich der Features, z. B. mit dem OpenCV Brute Force Matcher.</li></ul>` }
  ] },
  { titel: "Mahalanobis-Distanz und Nearest Neighbor", teile: [
    { p: 4, k: 5, f: "F14",
      frage: "Geben Sie die Mahalanobis-Distanz mit der Innovationskovarianz an und nennen Sie ihre drei Eigenschaften.",
      loes: String.raw`$$(z - h(x, m_j))^T S_j^{-1} (z - h(x, m_j))$$ $$S_j = H_j\Sigma H_j^T + Q$$<ul><li>berücksichtigt Unsicherheiten (Distanz in $\sigma$)</li><li>optimal bei Gauß'schen Unsicherheiten</li><li>Grundlage für die Datenzuordnung</li></ul>` },
    { p: 6, k: 5, f: "F17–F18",
      frage: String.raw`Gemessen wird $z = (4;\ 2)$. Bekannt sind $h_1 = (2;\ 2)$ mit $S_1 = \operatorname{diag}(4;\ 1)$, $h_2 = (4;\ 4)$ mit $S_2 = \operatorname{diag}(1;\ 1)$ und $h_3 = (5;\ 2)$ mit $S_3 = \operatorname{diag}(0{,}25;\ 1)$. Welche Landmarke wählt Nearest Neighbor?`,
      loes: String.raw`<p>$d_1^2 = \frac{2^2}{4} + 0 = 1$, $d_2^2 = 0 + \frac{(-2)^2}{1} = 4$, $d_3^2 = \frac{(-1)^2}{0{,}25} + 0 = 4$</p><p>Kleinster Wert ist $d_1^2$, also <strong>Landmarke 1</strong>.</p>` },
    { p: 2, k: 5, f: "F14–F15",
      frage: "Welche Landmarke wäre nach euklidischer Distanz am nächsten? Warum ist das Ergebnis anders?",
      loes: String.raw`<p>Landmarke 3 mit Abstand 1. Ihre Unsicherheit in x ist aber sehr klein ($\sigma = 0{,}5$). Eine Abweichung von 1 sind dort $2\sigma$. Bei Landmarke 1 sind 2 Einheiten nur $1\sigma$.</p>` }
  ] },
  { titel: "Pose Graph", teile: [
    { p: 5, k: 6, f: "F31", svg: "posegraph", bild: 31,
      frage: "Beschriften Sie die fünf nummerierten Elemente des Pose Graphs zweier Posen.",
      loes: String.raw`<ol><li>Knoten $x_i$ (Pose)</li><li>Knoten $x_j$ (Pose)</li><li>virtuelle Messung $z_{ij}$ von $x_j$ aus $x_i$</li><li>Unsicherheit der Messung, beschrieben durch $\Omega_{ij}$</li><li>Fehler $e_{ij}(x_i, x_j)$</li></ol>` },
    { p: 5, k: 6, f: "F30",
      frage: String.raw`Ein eindimensionaler Graph hat $x_1 = 0$, $x_2 = 2$, $x_3 = 5$. Die Kanten sind $z_{12} = 2$ mit $\Omega = 1$, $z_{23} = 2$ mit $\Omega = 2$ und $z_{13} = 4$ mit $\Omega = 3$. Berechnen Sie $F(x)$.`,
      loes: String.raw`<p>Fehler je Kante ist geschätzter minus gemessener Abstand.</p><p>$e_{12} = 2 - 2 = 0$, $e_{23} = 3 - 2 = 1$, $e_{13} = 5 - 4 = 1$</p><p>$F(x) = 1\cdot 0^2 + 2\cdot 1^2 + 3\cdot 1^2 = \mathbf{5}$</p>` },
    { p: 4, k: 6, f: "F28",
      frage: "Was ist das Ziel des Back-Ends? Was heißt dabei »am besten«?",
      loes: String.raw`<p>Geschätzt wird der Zustand $x$, der die Messungen $z_{ij}$ am besten erklärt. Dazu wird $z_{ij}$ mit der vorhergesagten Messung $\hat z_{ij} = f_{ij}(x_i, x_j)$ verglichen.</p><p>»Am besten« heißt, dass die mit $\Omega_{ij}$ gewichtete Summe der quadratischen Fehler minimal ist (eigene Antwort zur Diskussionsfrage).</p>` }
  ] },
  { titel: "Pose Graph Optimierung nach Thrun", teile: [
    { p: 6, k: 7, f: "F8",
      frage: "Nennen Sie die vier Schritte der Pose Graph Optimierung nach Thrun und beschreiben Sie jeden kurz.",
      loes: String.raw`<ol><li><strong>Initialisierung:</strong> initiale Posenschätzung aus Motion Model und $u_{0:t}$</li><li><strong>Linearisierung:</strong> Einschränkungen in $\Omega$ und $\xi$ eintragen, mit Jacobi-Matrizen der Motion und Measurement Models</li><li><strong>Reduktion:</strong> $\Omega$ und $\xi$ zu $\tilde\Omega$ und $\tilde\xi$ komprimieren, nur noch Roboterposen</li><li><strong>Lösung:</strong> $\Sigma_{0:t} = \tilde\Omega^{-1}$ und $\mu_{0:t} = \Sigma_{0:t}\,\tilde\xi$, danach Update der $\mu_j$</li></ol>` },
    { p: 4, k: 7, f: "F9",
      frage: "Warum werden die Schritte wiederholt, und welche Voraussetzung macht die Reduktion so einfach?",
      loes: String.raw`<p>Die Linearisierung gilt nur in der Nähe des Arbeitspunkts. Mit der verbesserten Schätzung wird neu linearisiert, deshalb werden die Schritte 2 bis 4 iteriert.</p><p>Zwischen den Landmarken gibt es keine direkten Beziehungen. Der Kartenblock $\Omega_{m,m}$ zerfällt daher in kleine Blöcke auf der Diagonale und ist leicht zu invertieren.</p>` }
  ] },
  { titel: "Foundation Models und semantische Karten", teile: [
    { p: 4, k: 8, f: "F4",
      frage: "Nennen Sie drei Probleme des aufgabenspezifischen Deep Learning und wie Foundation Models sie lösen.",
      loes: String.raw`<ol><li>Training großer Modelle von Grund auf ist rechenintensiv, datenintensiv und langwierig.</li><li>In der Zieldomäne gibt es oft keine annotierten Daten.</li><li>Redundanz, alle Modelle agieren in der gleichen Welt.</li></ol><p>Foundation Models werden auf riesigen, vielfältigen Datensätzen vortrainiert. Ihre universellen Repräsentationen sind auf viele Aufgaben anwendbar.</p>` },
    { p: 4, k: 8, f: "F12",
      frage: String.raw`Eine Karte hat 1 Million Einträge. Jeder speichert $p_{occ} \in \mathbb R^1$, $p_{rgb} \in \mathbb R^3$ und $p_{feat} \in \mathbb R^{512}$ mit 4 Byte je Wert. Wie groß ist die Karte, und wie groß wäre sie nur mit $p_{occ}$?`,
      loes: String.raw`<p>$1 + 3 + 512 = 516$ Werte je Eintrag</p><p>$10^6 \cdot 516 \cdot 4\,\text{Byte} = \mathbf{2064}$ MB, also rund 2,1 GB. Nur mit $p_{occ}$ sind es $\mathbf{4}$ MB.</p>` }
  ] },
  { titel: "Multiple Choice", mc: [
    { p: 2, k: 1, f: "F26–F27", titel: "Online und Full SLAM", opts: [["Online SLAM schätzt die aktuelle Pose und die Karte.", 1], ["Full SLAM schätzt alle Posen und die Karte.", 1], ["Beim Online SLAM werden vergangene Posen nachträglich korrigiert.", 0], ["Die Messungen $z$ sind in beiden Fällen gesuchte Größen.", 0]], erkl: "Messungen und Controls sind bekannt. Vergangene Posen korrigiert nur Full SLAM." },
    { p: 2, k: 5, f: "F27–F31", titel: "MHDA und MHT", opts: [["MHDA behält mehrere Zuordnungshypothesen bei.", 1], ["MHT verwaltet die Hypothesen in einer Baumstruktur.", 1], ["MHT ist das Verfahren mit dem geringsten Rechenaufwand.", 0], ["MHDA nimmt an, dass sich die richtige Hypothese in Zukunft zeigt.", 1]], erkl: "MHT hat extrem hohe Rechenkomplexität." },
    { p: 2, k: 6, f: "F21–F22", titel: "Informationsmatrix", opts: [["$\\Omega = \\Sigma^{-1}$", 1], ["Ein großer Eintrag bedeutet große Unsicherheit.", 0], ["Im SLAM ist $\\Omega$ dünn besetzt.", 1], ["$\\Omega$ gewichtet die Fehler in der Zielfunktion.", 1]], erkl: "Große Information bedeutet kleine Unsicherheit." },
    { p: 2, k: 7, f: "F18–F19", titel: "Tangentialraum", opts: [["SE(3) ist ein Vektorraum.", 0], ["Der Logarithmus führt in den Tangentialraum.", 1], ["Manifold-Plus verwendet die Exponentialabbildung.", 1], ["Der Transformationsfehler ist im perfekten Fall die Nullmatrix.", 0]], erkl: "Im perfekten Fall ist er die Einheitsmatrix. SE(3) ist eine Mannigfaltigkeit und kein Vektorraum." }
  ] }
];

window.PROBE.b = [
  { titel: "Schwierigkeiten mobiler Robotik", teile: [
    { p: 4, k: 1, f: "F18",
      frage: "Die Algorithmen arbeiten zeitdiskret. Nennen Sie die vier Größen, die es zu jedem Zeitpunkt $t$ gibt, mit Symbol und Bedeutung.",
      loes: String.raw`<ul><li>State $x_t$ beschreibt den Roboterzustand.</li><li>Measurement $z_t$ enthält die vom Roboter wahrgenommenen Größen.</li><li>Control $u_t$ ist die Stellgröße (Geschwindigkeitsvektor).</li><li>State-Transition $p(x_t \mid u_t, x_{t-1})$ ist der Übergang von einem State-Control-Paar zum Folgezustand.</li></ul>` },
    { p: 4, k: 1, f: "F19",
      frage: "Vergleichen Sie den Fehler der Zustandsschätzung in mobiler Robotik und Industrierobotik. Was folgt daraus für den Ground Truth?",
      loes: String.raw`<p>In der mobilen Robotik integriert sich der Fehler zeitdiskret auf, jede Pose baut auf der vorigen auf. In der Industrierobotik messen Absolutencoder den Zustand, die Schätzung ist unabhängig von vorherigen Zeitpunkten.</p><p>In der mobilen Robotik gibt es keinen Ground Truth mehr, sobald sich der Roboter einmal bewegt hat.</p>` },
    { p: 4, k: 1, f: "F21–F22",
      frage: "Warum ist SLAM ein Chicken-and-Egg-Problem, und wie lautet der Lösungsansatz?",
      loes: String.raw`<p>Lokalisierung schätzt die Pose in einer bekannten Karte und benötigt daher die Karte. Posenbasiertes Mapping fusioniert Messungen zu einer Karte und benötigt daher die Pose. Bei SLAM ist weder Karte noch Pose vorhanden.</p><p>Ansatz ist die gemeinsame Schätzung. Die Karte wird Teil des States.</p>` }
  ] },
  { titel: "Occupancy Grid Mapping", teile: [
    { p: 3, k: 2, f: "F19",
      frage: "Welche Voraussetzung hat Occupancy Grid Mapping, auf welchem Filter basiert es, und welche Verteilung schätzt es?",
      loes: String.raw`<p>Voraussetzung sind bekannte Posen. Es basiert auf dem binären Bayes Filter und schätzt $p(m \mid z_{1:t}, x_{1:t})$.</p>` },
    { p: 5, k: 2, f: "F21–F25",
      frage: String.raw`Eine Zelle startet mit $p_0 = 0{,}5$. Sie wird zweimal mit $p_{occ} = 0{,}8$ als belegt und einmal mit $p_{free} = \frac13$ als frei gemessen. Wie groß ist die Belegungswahrscheinlichkeit danach?`,
      loes: String.raw`<p>In Log-Odds wird addiert, die Odds werden also multipliziert.</p><p>Odds belegt $\frac{0{,}8}{0{,}2} = 4$, Odds frei $\frac{1/3}{2/3} = \frac12$</p><p>$4 \cdot 4 \cdot \frac12 = 8$, also $p = \frac{8}{1 + 8} = \mathbf{\frac89 \approx 0{,}89}$</p>` },
    { p: 4, k: 2, f: "F21–F22",
      frage: "Geben Sie die Definition der Log-Odds und die Update-Regel einer Zelle im Sichtfeld an. Warum rechnet man in Log-Odds?",
      loes: String.raw`$$l = \log\frac{p}{1 - p}$$ $$l_{t,i} = l_{t-1,i} + \text{inverse\_sensor\_model}(m_i, x_t, z_t) - l_0$$<p>So vermeidet man numerische Instabilitäten bei Wahrscheinlichkeiten nahe 0 und 1. Außerdem wird aus dem Produkt eine Summe.</p>` }
  ] },
  { titel: "Bayes Filter", teile: [
    { p: 5, k: 3, f: "F9–F11",
      frage: "Definieren Sie $bel(x_t)$ und geben Sie Schätz- und Korrekturschritt des Bayes Filters an.",
      loes: String.raw`$$bel(x_t) = p(x_t \mid z_{1:t}, u_{1:t})$$ $$\overline{bel}(x_t) = \int p(x_t \mid u_t, x_{t-1})\,bel(x_{t-1})\,dx_{t-1}$$ $$bel(x_t) = \eta\,p(z_t \mid x_t)\,\overline{bel}(x_t)$$` },
    { p: 6, k: 3, f: "F10",
      frage: String.raw`Ein Roboter kann an drei Orten stehen. Nach der Schätzung gilt $\overline{bel} = (0{,}5;\ 0{,}3;\ 0{,}2)$. Die Messung hat die Wahrscheinlichkeiten $p(z \mid x) = (0{,}2;\ 0{,}6;\ 0{,}1)$. Berechnen Sie $\eta$ und $bel$.`,
      loes: String.raw`<p>Produkte $0{,}10$, $0{,}18$ und $0{,}02$, Summe $0{,}30$</p><p>$\eta = \frac{1}{0{,}3} = \mathbf{\frac{10}{3}}$</p><p>$bel = \left(\frac13;\ \frac35;\ \frac1{15}\right) \approx \mathbf{(0{,}33;\ 0{,}60;\ 0{,}07)}$</p>` },
    { p: 3, k: 3, f: "F10–F12",
      frage: "Wozu dient $\\eta$? Warum verwendet man in der Praxis oft einen Kalman Filter statt des allgemeinen Bayes Filters?",
      loes: String.raw`<p>$\eta$ ist die Normalisierungskonstante, damit sich $bel(x_t)$ zu 1 summiert bzw. integriert.</p><p>Der allgemeine Bayes Filter hat keine geschlossene Lösung. Für lineare Gauß'sche Systeme genügen Mittelwert und Kovarianz, das nutzt der Kalman Filter.</p>` }
  ] },
  { titel: "Kombinierter State", teile: [
    { p: 4, k: 3, f: "F30",
      frage: "Geben Sie den kombinierten State $y_t$ an. Wie viele Einträge haben $y_t$ und die Kovarianzmatrix bei 10 Landmarken mit Signatur?",
      loes: String.raw`$$y_t = (x, y, \theta, m_{1,x}, m_{1,y}, s_1, \dots, m_{N,x}, m_{N,y}, s_N)^T$$<p>$3 + 3 \cdot 10 = \mathbf{33}$ Einträge, Kovarianz $33^2 = \mathbf{1089}$ Einträge.</p>` },
    { p: 6, k: 3, f: "F30–F32",
      frage: "Wozu dienen $F_x$ und $F_{x,j}$? Geben Sie beide Matrizen für $N = 2$ Landmarken und $j = 2$ an.",
      loes: String.raw`<p>$F_x$ bildet den kombinierten State auf das Motion Model ab (nur Pose), $F_{x,j}$ auf das Measurement Model (Pose und Landmarke $j$).</p>$$F_x = \begin{bmatrix} I_{3} & 0_{3\times 3} & 0_{3\times 3}\end{bmatrix} \in \mathbb R^{3\times 9}$$ $$F_{x,2} = \begin{bmatrix} I_3 & 0_{3\times 3} & 0_{3\times 3}\\ 0_{3\times 3} & 0_{3\times 3} & I_3 \end{bmatrix} \in \mathbb R^{6\times 9}$$` }
  ] },
  { titel: "Nearest Neighbor und Maximum Likelihood", teile: [
    { p: 4, k: 5, f: "F19",
      frage: "Nennen Sie je zwei Vor- und Nachteile von Nearest Neighbor.",
      loes: String.raw`<p><strong>Vorteile:</strong> $O(N)$ und damit echtzeitfähig, einfache Implementierung, gut für weniger dynamische Umgebungen.</p><p><strong>Nachteile:</strong> Fehlzuordnungen führen zu langfristigen Fehlern, nicht robust gegenüber Clutter und Fehlmessungen.</p><p>Es zählen je zwei.</p>` },
    { p: 5, k: 5, f: "F20",
      frage: String.raw`Zwei Landmarken haben $d_1^2 = 2$ mit $|S_1| = 9$ und $d_2^2 = 3$ mit $|S_2| = 1$. Welche wählt MLDA, welche NN? Gegeben ist $\ln 9 \approx 2{,}2$.`,
      loes: String.raw`<p>Die Likelihood ist am größten, wenn $\ln|S_j| + d_j^2$ am kleinsten ist.</p><p>Landmarke 1 hat $2{,}2 + 2 = 4{,}2$, Landmarke 2 hat $0 + 3 = 3$.</p><p>MLDA wählt <strong>Landmarke 2</strong>, NN wählt <strong>Landmarke 1</strong>.</p>` },
    { p: 3, k: 5, f: "F20",
      frage: "Geben Sie die Zuordnungsregel von MLDA an. Welche Annahme steckt in der Likelihood, und warum weicht MLDA hier von NN ab?",
      loes: String.raw`$$j^* = \arg\max_j\ p(z \mid x, m_j)$$<p>Angenommen wird Gauß'sches Rauschen. Der Vorfaktor $1/\sqrt{(2\pi)^k|S_j|}$ bestraft unsichere Landmarken mit großem $|S_j|$. NN vergleicht nur $d^2$.</p>` }
  ] },
  { titel: "Aufbau von Graph SLAM", teile: [
    { p: 5, k: 6, f: "F13", svg: "frontback", bild: 13,
      frage: "Beschriften Sie die fünf nummerierten Elemente der Graph-SLAM-Übersicht.",
      loes: String.raw`<ol><li>Sensordaten</li><li>Graph Erstellung (Front-End)</li><li>Graph (Knoten und Kanten)</li><li>Graph Optimierung (Back-End)</li><li>Positionen der Knoten</li></ol>` },
    { p: 5, k: 6, f: "F8",
      frage: "Vergleichen Sie EKF SLAM und Graph SLAM nach Verfahren, SLAM-Problem und geschätzter Verteilung.",
      loes: String.raw`<table><thead><tr><th></th><th>EKF SLAM</th><th>Graph SLAM</th></tr></thead><tbody><tr><td>Verfahren</td><td>Filtering</td><td>Smoothing</td></tr><tr><td>Problem</td><td>Online SLAM</td><td>Full SLAM</td></tr><tr><td>Posterior</td><td>$p(x_t \mid z_{1:t}, u_{1:t}, x_0)$</td><td>$p(x_{1:t} \mid z_{1:t}, u_{1:t}, x_0)$</td></tr></tbody></table>` },
    { p: 4, k: 6, f: "F18",
      frage: "Auf welche zwei Arten entsteht eine Kante zwischen $x_i$ und $x_j$? Geben Sie jeweils die Formel an.",
      loes: String.raw`<ul><li>Odometrie $x_i \oplus u_i \to x_j$</li><li>virtuelle Beschränkung $x_i \oplus z_{ij} \to x_j$, wenn beide Posen denselben Bereich beobachtet haben</li></ul>` }
  ] },
  { titel: "Pose Graph Optimierung mit PyTorch", teile: [
    { p: 4, k: 7, f: "F10",
      frage: "Nennen Sie die vier Schlüsselkonzepte von PyTorch mit je einer kurzen Erklärung.",
      loes: String.raw`<ol><li>Tensoren sind die zentrale Datenstruktur für Skalar, Vektor und Matrix.</li><li>Der Rechen-Graph zeichnet alle Operationen für die Ableitung auf.</li><li>Auto-Differenzierung berechnet die Ableitungen entlang des Rechen-Graphen.</li><li>GPU-Beschleunigung ist tief integriert.</li></ol>` },
    { p: 6, k: 7, f: "F12–F13",
      frage: String.raw`Drei Submaps in 1D haben $o = (0;\ 3;\ 5)$ und $z = (1;\ 1;\ 2)$. Die Übergänge sind $x_{1,2} = 2$ und $x_{2,3} = 5$. Berechnen Sie den Fehler je Übergang und den mittleren quadratischen Fehler (MSE).`,
      loes: String.raw`<p>$e = o_i + z_i + x_{i,(i+1)} - (o_{i+1} + z_{i+1})$</p><p>$e_1 = 0 + 1 + 2 - (3 + 1) = \mathbf{-1}$</p><p>$e_2 = 3 + 1 + 5 - (5 + 2) = \mathbf{2}$</p><p>$\text{MSE} = \frac{1 + 4}{2} = \mathbf{2{,}5}$</p>` }
  ] },
  { titel: "Vision Language Modelle", teile: [
    { p: 4, k: 8, f: "F7",
      frage: "Was ist ein Vision Language Model? Erklären Sie an CLIP, wie Text und Bild verglichen werden.",
      loes: String.raw`<p>Es bildet natürliche Sprache und Bilder in den gleichen Feature-Space ab.</p><p>Bei CLIP werden Text- und Bildencoder gemeinsam trainiert. Beide liefern <strong>einen</strong> Feature-Vektor der Länge 512. Semantisch ähnliche Texte und Bilder haben eine hohe Kosinus-Ähnlichkeit.</p>` },
    { p: 4, k: 8, f: "F9",
      frage: String.raw`Text-Feature $t = (3;\ 4)$, Bild-Features $b_1 = (4;\ 3)$ und $b_2 = (0;\ 5)$. Berechnen Sie beide Kosinus-Ähnlichkeiten. Welches Bild passt besser?`,
      loes: String.raw`<p>$\cos(t, b_1) = \frac{12 + 12}{5 \cdot 5} = \mathbf{0{,}96}$</p><p>$\cos(t, b_2) = \frac{0 + 20}{5 \cdot 5} = \mathbf{0{,}8}$</p><p><strong>Bild 1</strong> passt besser.</p>` }
  ] },
  { titel: "Multiple Choice", mc: [
    { p: 2, k: 2, f: "F14–F15", titel: "Speicheroptimierte Karten", opts: [["Ein Octree unterteilt Voxel bei Bedarf in 8 kleinere Voxel.", 1], ["Eine TSDF ist an der Oberfläche des Hindernisses maximal.", 0], ["Die ESDF speichert den Abstand zum nächsten Hindernis.", 1], ["Durch Weglassen von Octree-Ebenen lässt sich die Qualität der Karte ändern.", 1]], erkl: "Auf der Oberfläche ist die TSDF null." },
    { p: 2, k: 3, f: "F17–F20", titel: "KF und EKF", opts: [["Motion Models mobiler Roboter sind lineare Modelle.", 0], ["Der EKF linearisiert mit einer Taylor-Entwicklung ersten Grades.", 1], ["Der EKF liefert für jedes nichtlineare System die exakte Lösung.", 0], ["$\\epsilon_t$ und $\\delta_t$ haben den Mittelwert 0.", 1]], erkl: "Der EKF ist eine Näherung um den Arbeitspunkt." },
    { p: 2, k: 6, f: "F23", titel: "Schleifenschluss", opts: [["Er verbindet nicht aufeinanderfolgende Posen.", 1], ["Er reduziert den kumulativen Fehler.", 1], ["Er entfernt Kanten aus dem Graphen.", 0], ["Er liefert einen Beitrag zur Fehlerfunktion.", 1]], erkl: "Ein Schleifenschluss fügt eine starke Kante hinzu." },
    { p: 2, k: 8, f: "F16–F19", titel: "Spatial AI", opts: [["Pretraining liefert globales Weltwissen.", 1], ["Mapping und SLAM liefern lokales Szenenwissen.", 1], ["Ende-zu-Ende gelerntes SLAM ist vollständig erklärbar.", 0], ["Beim gelernten SLAM müssen alle Messungen gleichzeitig in den GPU-Speicher passen.", 1]], erkl: "Fehlende Erklärbarkeit ist einer der genannten Nachteile." }
  ] }
];
