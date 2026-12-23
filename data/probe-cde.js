/* Probeklausur Gruppe C, D und E, Aufbau wie in probe-ab.js */
window.PROBE = window.PROBE || {};
window.PROBE.c = [
  { titel: "Online und Full SLAM", teile: [
    { p: 6, k: 1, f: "F27", bild: 27,
      frage: "Skizzieren Sie das graphische Modell für $t-1$, $t$ und $t+1$ mit $x$, $u$, $z$ und $m$. Markieren Sie, was Online SLAM und was Full SLAM schätzt.",
      loes: String.raw`<ul><li>Kette $x_{t-1} \to x_t \to x_{t+1}$</li><li>$u$ zeigt jeweils auf das $x$ desselben Zeitpunkts</li><li>$x$ und $m$ zeigen jeweils auf $z$</li><li>Online SLAM: nur $x_{t+1}$ und $m$ markiert</li><li>Full SLAM: alle $x$ und $m$ markiert</li></ul><p>Struktur 4, Markierungen 2 Punkte.</p>` },
    { p: 3, k: 1, f: "F26",
      frage: "Geben Sie die geschätzte Verteilung für beide an. Was passiert jeweils mit vergangenen Posen?",
      loes: String.raw`<p>Online SLAM schätzt $p(x_t, m \mid z_{1:t}, u_{1:t})$, vergangene Posen werden nicht korrigiert.</p><p>Full SLAM schätzt $p(x_{1:t}, m \mid z_{1:t}, u_{1:t})$, alle vergangenen Posen werden mitkorrigiert.</p>` },
    { p: 3, k: 1, f: "F27, F32",
      frage: "Ein Roboter hat 20 Posen $(x, y, \\theta)$ und 6 Landmarken $(x_n, y_n, s_n)$. Wie viele Werte schätzen Online SLAM und Full SLAM?",
      loes: String.raw`<p>Online $3 + 6\cdot 3 = \mathbf{21}$, Full $20 \cdot 3 + 6\cdot 3 = \mathbf{78}$</p>` }
  ] },
  { titel: "Distanzfelder und Bäume", teile: [
    { p: 4, k: 2, f: "F15",
      frage: "Was speichern ESDF und TSDF, und warum wird trunkiert?",
      loes: String.raw`<p>Die Euclidean Signed Distance Function speichert den Abstand von Pixel, Voxel oder Punkt zum nächsten Hindernis. Die Truncated Signed Distance Function ist eine trunkierte, nur in einem bestimmten Bereich festgelegte ESDF.</p><p>Hindernisse in zu hohem Abstand sind nicht relevant.</p>` },
    { p: 4, k: 2, f: "F15",
      frage: "Ein Sensor bei 0 m sieht eine Oberfläche bei 5 m. Die TSDF ist bei 1 m trunkiert und auf $[-1, 1]$ normiert. Welche Werte haben Punkte bei 3 m, 4,5 m, 5 m und 5,5 m?",
      loes: String.raw`<p>Abstand Oberfläche minus Punkt, begrenzt auf $\pm 1$.</p><p>$\mathbf{1}$, $\mathbf{0{,}5}$, $\mathbf{0}$ und $\mathbf{-0{,}5}$</p>` },
    { p: 4, k: 2, f: "F14",
      frage: "Erklären Sie Octree und KD-Tree und je einen Nutzen.",
      loes: String.raw`<p><strong>Octree:</strong> Voxel werden nach Bedarf in 8 Voxel unterteilt, kleinere Voxel entstehen in Bereichen mit mehr Detail. Das spart Speicher, und durch Weglassen von Ebenen ist die Qualität veränderbar.</p><p><strong>KD-Tree:</strong> Unterteilung anhand von $K$ Dimensionen. Er ist die Basis für die Suche in großen Pointclouds.</p>` }
  ] },
  { titel: "Extended Kalman Filter", teile: [
    { p: 4, k: 3, f: "F19",
      frage: "Wie verallgemeinert der EKF den Kalman Filter? Geben Sie beide Modellgleichungen an und erklären Sie die Symbole.",
      loes: String.raw`<p>Die Annahme linearer Funktionen fällt weg.</p>$$x_t = g(u_t, x_{t-1}) + \epsilon_t$$ $$z_t = h(x_t) + \delta_t$$<p>$g$ ist die Zustandsänderung, $h$ die Messungsänderung. $\epsilon_t$ und $\delta_t$ sind Gauß'sche Zufallsvektoren mit Mittelwert 0.</p>` },
    { p: 4, k: 3, f: "F20",
      frage: "Welche zwei Probleme entstehen dadurch, und wie werden sie gelöst?",
      loes: String.raw`<ol><li>Für nichtlineare $g$ und $h$ gibt es keine geschlossene Lösung.</li><li>$bel(x_t)$ ist keine Gauß'sche Verteilung mehr.</li></ol><p>Lösung ist die Linearisierung von $g$ und $h$ mit einer Taylor-Entwicklung ersten Grades. Dann ist $bel(x_t)$ wieder Gauß'sch.</p>` },
    { p: 6, k: 3, f: "F24–F25",
      frage: String.raw`Skalarer EKF mit $h(x) = x^2$, $\bar\mu_t = 2$, $\bar\Sigma_t = 1$, $Q = 4$ und $z_t = 5$. Berechnen Sie $H_t$, $K_t$, $\mu_t$ und $\Sigma_t$.`,
      loes: String.raw`<p>$H_t = 2\bar\mu_t = \mathbf{4}$</p><p>$K_t = \dfrac{1\cdot 4}{4\cdot 1\cdot 4 + 4} = \dfrac{4}{20} = \mathbf{0{,}2}$</p><p>$\mu_t = 2 + 0{,}2\,(5 - 4) = \mathbf{2{,}2}$</p><p>$\Sigma_t = (1 - 0{,}2\cdot 4)\cdot 1 = \mathbf{0{,}2}$</p>` }
  ] },
  { titel: "Messung im EKF-SLAM BK", teile: [
    { p: 3, k: 3, f: "F28",
      frage: "Woraus besteht eine Landmarkenmessung, und was ist das Ziel des Verfahrens?",
      loes: String.raw`<p>$z_t^i = (r_t^i, \Phi_t^i, s_t^i)$ mit range, bearing und signature.</p><p>Ziel ist die Schätzung von Roboterpose und Landmarkenpositionen, also eine Feature-basierte Karte.</p>` },
    { p: 7, k: 3, f: "F35",
      frage: String.raw`Die geschätzte Pose ist $(2;\ 1;\ 0^\circ)$, die Landmarke liegt bei $(5;\ 5)$. Berechnen Sie $\delta$, $q$ und die erwartete Messung $(\hat r, \hat\Phi)$. Gemessen wurde $(5{,}5;\ 50^\circ)$. Wie groß ist die Innovation? Gegeben ist $\arctan\frac43 = 53{,}13^\circ$.`,
      loes: String.raw`<p>$\delta = (3;\ 4)$ und $q = 9 + 16 = \mathbf{25}$</p><p>$\hat r = \sqrt{25} = \mathbf{5}$ und $\hat\Phi = 53{,}13^\circ - 0^\circ = \mathbf{53{,}13^\circ}$</p><p>Innovation $z - \hat z = \mathbf{(0{,}5;\ -3{,}13^\circ)}$</p>` }
  ] },
  { titel: "Batch-Datenzuordnung", teile: [
    { p: 3, k: 5, f: "F23–F24",
      frage: "Warum verwendet man Batch-Datenzuordnung, und was fügt SCNN zur NN-Idee hinzu?",
      loes: String.raw`<p>Mehrere Messungen werden gleichzeitig betrachtet, um eine optimale Zuordnung zu finden. Das wird für MHDA benötigt.</p><p>SCNN erweitert NN auf eine Sequenz von Beobachtungen und prüft die Konsistenz jeder Sequenz von Zuordnungen.</p>` },
    { p: 6, k: 5, f: "F24",
      frage: String.raw`Zwei Messungen, zwei Landmarken, jede Landmarke höchstens einmal. $d^2(z_1, m_j) = (1;\ 2)$ und $d^2(z_2, m_j) = (2;\ 6)$. Bestimmen Sie $J^*$. Was hätte NN für jede Messung einzeln gewählt?`,
      loes: String.raw`<p>$J = (1, 2)$ hat die Summe $1 + 6 = 7$, $J = (2, 1)$ hat $2 + 2 = 4$.</p><p>$J^* = \mathbf{(2, 1)}$, also $z_1 \to m_2$ und $z_2 \to m_1$.</p><p>NN hätte beide Messungen $m_1$ zugeordnet. Das ist widersprüchlich.</p>` },
    { p: 3, k: 5, f: "F25",
      frage: "Nennen Sie zwei Vorteile und einen Nachteil von SCNN.",
      loes: String.raw`<p><strong>Vorteile:</strong> verbesserte Zuordnungsgenauigkeit, Robustheit gegenüber temporären Fehlmessungen.</p><p><strong>Nachteil:</strong> erhöhte Rechenkomplexität $O(N^2)$ und dadurch ungeeignet für Echtzeit bzw. mögliche Verzögerung.</p>` }
  ] },
  { titel: "Transformationen in SE(n)", teile: [
    { p: 4, k: 6, f: "F14–F15",
      frage: "Wie sieht eine Transformation in SE(n) als Matrix aus? Wie werden $\\oplus$ und $\\ominus$ damit ausgeführt?",
      loes: String.raw`$$M = \begin{bmatrix} R & t\\ 0 & 1\end{bmatrix}, \quad R \in SO(n),\ t \in \mathbb R^n$$<p>$\oplus$ ist die Multiplikation der Transformationsmatrizen. $\ominus$ ist die Multiplikation mit der inversen Matrix $M^{-1}$.</p>` },
    { p: 6, k: 6, f: "F14–F15",
      frage: String.raw`Ein Roboter steht bei $x_i = (1;\ 2;\ 90^\circ)$ und bewegt sich um $u_i = (2;\ 1;\ -90^\circ)$ in seinem eigenen Koordinatensystem. Berechnen Sie $x_i \oplus u_i$.`,
      loes: String.raw`<p>Drehung um $90^\circ$ macht aus $(2;\ 1)$ den Vektor $(-1;\ 2)$.</p><p>Position $(1 - 1;\ 2 + 2) = (0;\ 4)$, Winkel $90^\circ - 90^\circ = 0^\circ$</p><p>$x_i \oplus u_i = \mathbf{(0;\ 4;\ 0^\circ)}$</p>` },
    { p: 4, k: 6, f: "F15–F16",
      frage: "Worin unterscheidet sich SE(n) von $T(n) \\times SO(n)$? Wie viele Freiheitsgrade haben SE(2) und SE(3)?",
      loes: String.raw`<p>In SE(n) passieren Rotation und Translation gleichzeitig. In $T(n) \times SO(n)$ werden sie separat behandelt.</p><p>SE(2) hat <strong>3</strong>, SE(3) hat <strong>6</strong> Freiheitsgrade.</p>` }
  ] },
  { titel: "Transformationsfehler und Tangentialraum", teile: [
    { p: 5, k: 7, f: "F17",
      frage: "Geben Sie den Transformationsfehler zwischen $x_i$, $x_j$ und $z_{ij}$ in SE(3) an. Erklären Sie beide Bestandteile. Was ergibt sich bei perfekter Übereinstimmung?",
      loes: String.raw`$$T_{err} = z_{ij}^{-1}\,(x_i^{-1} x_j)$$<ul><li>$x_i^{-1}x_j$ ist die relative Transformation aus der aktuellen Schätzung.</li><li>$z_{ij}^{-1}$ ist die Inverse der gemessenen relativen Transformation.</li></ul><p>Bei perfekter Übereinstimmung ergibt sich die Einheitsmatrix.</p>` },
    { p: 5, k: 7, f: "F18",
      frage: "Warum rechnet man den Fehler im Tangentialraum? Verwenden Sie die Begriffe Vektorraum und Mannigfaltigkeit und geben Sie $r_{ij}$ an.",
      loes: String.raw`<p>Optimierungsverfahren arbeiten in $\mathbb R^n$-Vektorräumen. Die Komposition in SE(3) ist nichtlinear, SE(3) ist kein Vektorraum. Es ist eine Mannigfaltigkeit, also ein global nichtlinearer Raum mit lokalen euklidischen Koordinaten.</p><p>Mit $\log(\cdot)$ projiziert man in den linearen Tangentialraum $\mathfrak{se}(3)$ und berechnet dort Fehler und Gradienten.</p>$$r_{ij} = \log\left(z_{ij}^{-1}(x_i^{-1}x_j)\right)$$` }
  ] },
  { titel: "Spatial AI", teile: [
    { p: 4, k: 8, f: "F16",
      frage: "Welche zwei Formen von Reasoning kombiniert Semantic SLAM? Was versteht man unter Spatial AI?",
      loes: String.raw`<ol><li>Pretraining auf historischen Daten (Foundation Models), globales Weltwissen</li><li>Optimierung auf aktuellen Sensordaten pro Szene (Mapping, SLAM), lokales Szenenwissen</li></ol><p>Spatial AI ist das gleichzeitige Verständnis von Geometrie und Semantik der Umgebung.</p>` },
    { p: 4, k: 8, f: "F19",
      frage: "Nennen Sie die drei Nachteile von Ende-zu-Ende gelerntem SLAM mit kurzer Erklärung.",
      loes: String.raw`<ol><li>Alle Messungen müssen gleichzeitig in den GPU-Speicher passen.</li><li>Keine Korrektur über verschiedene Modalitäten, z. B. Radar bei Nebel oder Lidar für metrische Tiefe.</li><li>Nicht erklärbar, man hofft auf die Robustheit der semantischen Organisation im Modell.</li></ol>` }
  ] },
  { titel: "Multiple Choice", mc: [
    { p: 2, k: 1, f: "F18–F19", titel: "Mobile Robotik", opts: [["Das Transition Model ist eine Fehlerquelle.", 1], ["Der Fehler mobiler Roboter integriert sich auf.", 1], ["Absolutencoder machen die Schätzung abhängig von früheren Zeitpunkten.", 0], ["Eine Messung dient der Korrektur der geschätzten Zustandsänderung.", 1]], erkl: "Mit Absolutencodern ist die Schätzung unabhängig von vorherigen Zeitpunkten." },
    { p: 2, k: 2, f: "F19–F24", titel: "Occupancy Grid Mapping", opts: [["OGM löst das SLAM-Problem ohne weitere Verfahren.", 0], ["Ungesehene Felder behalten $l_0$.", 1], ["Für belegte Felder gilt $l_{occ} > l_0$.", 1], ["Das Grid konvergiert nach wenigen Updates annähernd binär.", 1]], erkl: "OGM braucht bekannte Posen und ist daher noch kein SLAM." },
    { p: 2, k: 5, f: "F32–F34", titel: "Murty", opts: [["Murty liefert die $k$ besten Lösungen eines Zuordnungsproblems.", 1], ["Der ungarische Algorithmus liefert von sich aus die $k$ besten Lösungen.", 0], ["Die Kosten sind Mahalanobis-Distanzen.", 1], ["Am Ende werden nur die besten $K$ Hypothesen behalten.", 1]], erkl: "Der ungarische Algorithmus findet eine beste Zuordnung. Murty erweitert ihn." },
    { p: 2, k: 7, f: "F30–F32", titel: "Unsicherheit", opts: [["Dynamische Hindernisse wirken unter der Static World Assumption als Rauschen.", 1], ["Epistemische Unsicherheit kommt vom Prozessrauschen.", 0], ["Ein Bayesian Neural Network kann Unsicherheit mitschätzen.", 1], ["Das Ausblenden von Menschen reduziert Unsicherheit.", 1]], erkl: "Prozessrauschen ist aleatorisch. Epistemische Unsicherheit kommt von fehlenden Beobachtungen." }
  ] }
];

window.PROBE.d = [
  { titel: "Motion Models", teile: [
    { p: 3, k: 1, f: "F29",
      frage: String.raw`Ein Roboter steht bei $(2;\ 1;\ 0^\circ)$ und fährt mit $v = 2$ m/s und $\omega = \frac{\pi}{2}$ rad/s für $\Delta t = 1$ s. Berechnen Sie die neue Pose mit der linearisierten Kinematik.`,
      loes: String.raw`<p>$x = 2 + 2\cos 0^\circ = 4$, $y = 1 + 2\sin 0^\circ = 1$, $\theta = 0^\circ + 90^\circ$</p><p>Ergebnis $\mathbf{(4;\ 1;\ 90^\circ)}$</p>` },
    { p: 5, k: 1, f: "F30",
      frage: String.raw`Ein Roboter steht bei $(0;\ 0;\ 0^\circ)$ und fährt mit $v = \pi$ m/s und $\omega = \frac{\pi}{2}$ rad/s für $\Delta t = 1$ s. Berechnen Sie die neue Pose mit dem nicht linearisierten Modell.`,
      loes: String.raw`<p>$\frac{v}{\omega} = 2$, $\theta + \omega\Delta t = 90^\circ$</p><p>$x = 0 - 2\sin 0^\circ + 2\sin 90^\circ = 2$</p><p>$y = 0 + 2\cos 0^\circ - 2\cos 90^\circ = 2$</p><p>Ergebnis $\mathbf{(2;\ 2;\ 90^\circ)}$</p>` },
    { p: 4, k: 1, f: "F31", bild: 31,
      frage: "Skizzieren Sie die A-Posteriori-Verteilung der Position nach einer Fahrt. Warum hat sie diese Form, und was bedeutet das für den Kalman Filter?",
      loes: String.raw`<p>Die Verteilung ist gekrümmt wie eine Banane. Der Winkelfehler wirkt sich über die gefahrene Strecke auf die Position aus.</p><p>Sie ist damit nicht Gauß-förmig. Der lineare Kalman Filter passt nicht, man braucht den EKF.</p>` }
  ] },
  { titel: "Inverse Measurement Model", teile: [
    { p: 6, k: 2, f: "F24", svg: "sensormodell", bild: 24,
      frage: "Das Bild zeigt einen Laserstrahl auf einem Grid. Benennen Sie die drei nummerierten Feldarten und geben Sie den zugehörigen Wert im Vergleich zu $l_0$ an.",
      loes: String.raw`<ol><li>Befahrbares Feld, $l_{free} < l_0$</li><li>Hindernis, $l_{occ} > l_0$</li><li>Ungesehenes Feld, $l_0$</li></ol><p>Je Feldart 2 Punkte.</p>` },
    { p: 3, k: 2, f: "F23",
      frage: String.raw`Ein Strahl misst $z = 4{,}0$ m, die Hindernisdicke ist $\alpha = 0{,}4$ m. Drei Zellen im Strahl liegen bei 2,5 m, 4,1 m und 5,0 m. Was liefert das Modell jeweils?`,
      loes: String.raw`<p>2,5 m liegt vor dem Treffer, also $\mathbf{l_{free}}$.</p><p>4,1 m erfüllt $|r - z| < \frac{\alpha}{2} = 0{,}2$ m, also $\mathbf{l_{occ}}$.</p><p>5,0 m liegt hinter $z + \frac{\alpha}{2}$, also $\mathbf{l_0}$.</p>` },
    { p: 3, k: 2, f: "F24",
      frage: "Was machen moderne Implementierungen an den Rändern der Messung, und warum?",
      loes: String.raw`<p>Sie verwenden dort niedrigere Wahrscheinlichkeiten, weil die Unsicherheit an den Rändern höher ist.</p>` }
  ] },
  { titel: "Vom Kalman Filter zum EKF", teile: [
    { p: 6, k: 3, f: "F13–F26",
      frage: "Stellen Sie die Gleichungen von KF und EKF für Schätzung, Kalman-Gain und Update gegenüber.",
      loes: String.raw`<table><thead><tr><th>KF</th><th>EKF</th></tr></thead><tbody><tr><td>$\bar\mu_t = A_t\mu_{t-1} + B_tu_t$</td><td>$\bar\mu_t = g(u_t, \mu_{t-1})$</td></tr><tr><td>$\bar\Sigma_t = A_t\Sigma_{t-1}A_t^T + R_t$</td><td>$\bar\Sigma_t = G_t\Sigma_{t-1}G_t^T + R_t$</td></tr><tr><td>$K_t = \bar\Sigma_tC_t^T(C_t\bar\Sigma_tC_t^T + Q_t)^{-1}$</td><td>$K_t = \bar\Sigma_tH_t^T(H_t\bar\Sigma_tH_t^T + Q_t)^{-1}$</td></tr><tr><td>$\mu_t = \bar\mu_t + K_t(z_t - C_t\bar\mu_t)$</td><td>$\mu_t = \bar\mu_t + K_t(z_t - h(\bar\mu_t))$</td></tr><tr><td>$\Sigma_t = (I - K_tC_t)\bar\Sigma_t$</td><td>$\Sigma_t = (I - K_tH_t)\bar\Sigma_t$</td></tr></tbody></table>` },
    { p: 4, k: 3, f: "F23",
      frage: String.raw`Berechnen Sie $\bar\Sigma_t$ für $G_t = \begin{bmatrix} 1 & 2\\ 0 & 1\end{bmatrix}$, $\Sigma_{t-1} = I$ und $R_t = I$.`,
      loes: String.raw`$$G_tG_t^T = \begin{bmatrix} 1 & 2\\ 0 & 1\end{bmatrix}\begin{bmatrix} 1 & 0\\ 2 & 1\end{bmatrix} = \begin{bmatrix} 5 & 2\\ 2 & 1\end{bmatrix}$$ $$\bar\Sigma_t = \begin{bmatrix} \mathbf 6 & \mathbf 2\\ \mathbf 2 & \mathbf 2\end{bmatrix}$$` },
    { p: 4, k: 3, f: "F17",
      frage: "Warum ist der lineare Kalman Filter für mobile Roboter ungeeignet?",
      loes: String.raw`<p>Er nimmt Linearität und Gauß'schen Fehler an. Motion Models sind keine linearen Modelle, sie enthalten z. B. Sinus und Kosinus der Orientierung. Eine Linearisierung des Zustandsübergangs ist für mobile Robotik unrealistisch. Lösung ist der Extended Kalman Filter.</p>` }
  ] },
  { titel: "Eigenschaften von EKF-SLAM BK", teile: [
    { p: 4, k: 3, f: "F29",
      frage: "Nennen Sie je zwei Vor- und Nachteile von EKF-SLAM mit bekannten Korrespondenzen.",
      loes: String.raw`<p><strong>Vorteile:</strong> geringer Rechenaufwand, geringe Komplexität (bezogen auf die State Estimation).</p><p><strong>Nachteile:</strong> benötigt die Korrespondenz zwischen Messungen derselben Landmarke zu verschiedenen $t$, nicht robust gegenüber Fehlern bei der Datenzuordnung.</p>` },
    { p: 3, k: 3, f: "F35",
      frage: String.raw`Ein Roboter bei $(1;\ 2;\ 90^\circ)$ sieht eine neue Landmarke mit $r = 4$ und $\Phi = -90^\circ$. An welcher Position wird sie initialisiert?`,
      loes: String.raw`<p>Winkel $90^\circ - 90^\circ = 0^\circ$</p><p>$(1 + 4\cos 0^\circ;\ 2 + 4\sin 0^\circ) = \mathbf{(5;\ 2)}$</p>` },
    { p: 3, k: 3, f: "F36",
      frage: "Eine einzige Landmarke wird gemessen. Warum ändern sich trotzdem auch die Schätzungen anderer Landmarken?",
      loes: String.raw`<p>Pose und alle Landmarken stehen in einem kombinierten State. Über die Korrelationen in $\bar\Sigma_t$ hat der Kalman-Gain Einträge für den ganzen State. Eine bessere Pose verbessert daher auch die übrigen Landmarken.</p>` }
  ] },
  { titel: "Multiple Hypothesis Tracking", teile: [
    { p: 5, k: 5, f: "F31", bild: 31,
      frage: "Skizzieren Sie einen MHT-Baum von $T_0$ bis $T_3$ mit Mehrdeutigkeiten. Kennzeichnen Sie die wahrscheinlichste und verworfene Hypothesen.",
      loes: String.raw`<ul><li>Wurzel $S_0$ bei $T_0$, darunter eine Ebene je Zeitschritt</li><li>Verzweigung bei mehrdeutiger Zuordnung, Knoten $H_{t,i}$</li><li>wahrscheinlichster Pfad hervorgehoben (auf der Folie blau)</li><li>verworfene Äste gekennzeichnet (auf der Folie rot gestrichelt)</li></ul>` },
    { p: 4, k: 5, f: "F32–F33",
      frage: String.raw`Gegeben ist die Kostenmatrix $C = \begin{bmatrix} 3 & 1 & 5\\ 2 & 4 & 6\\ 7 & 3 & 2\end{bmatrix}$. Welche Kosten haben die beste und die zweitbeste Zuordnung (jede Zeile und Spalte einmal)?`,
      loes: String.raw`<p>Alle sechs Summen sind $9$, $12$, $5$, $14$, $10$ und $16$.</p><p>Beste Zuordnung $1 + 2 + 2 = \mathbf{5}$, zweitbeste $3 + 4 + 2 = \mathbf{9}$</p>` },
    { p: 3, k: 5, f: "F39",
      frage: "Nennen Sie zwei Vorteile und einen Nachteil von MHT.",
      loes: String.raw`<p><strong>Vorteile:</strong> höchste Genauigkeit in der Datenzuordnung, temporäre Fehlzuordnungen korrigierbar.</p><p><strong>Nachteil:</strong> extrem hohe Rechenkomplexität, daher ungeeignet für Echtzeit mit begrenzten Ressourcen.</p>` }
  ] },
  { titel: "Informationsmatrix und Schleifenschluss", teile: [
    { p: 4, k: 6, f: "F22",
      frage: "Was beschreibt die Informationsmatrix? Was bedeutet $\\Omega_{ij}$, und warum ist ihre Struktur ein Vorteil?",
      loes: String.raw`<p>$\Omega = \Sigma^{-1}$ ist ein Maß für die aus den Sensorbeobachtungen gewonnenen Informationen. $\Omega_{ij}$ gibt an, wie sicher wir über die Beziehung zwischen Variable $i$ und $j$ sind.</p><p>Sie ist sparse, weil nicht alle Variablen voneinander abhängen. Das ist recheneffizienter.</p>` },
    { p: 5, k: 6, f: "F21",
      frage: String.raw`Berechnen Sie $\Omega$ und $\xi$ für $\mu = (2;\ 3)$ und $\Sigma = \begin{bmatrix} 1 & 1\\ 1 & 2\end{bmatrix}$.`,
      loes: String.raw`<p>$\det\Sigma = 2 - 1 = 1$</p>$$\Omega = \Sigma^{-1} = \begin{bmatrix} \mathbf 2 & \mathbf{-1}\\ \mathbf{-1} & \mathbf 1\end{bmatrix}$$ $$\xi = \Omega\mu = \begin{bmatrix} 4 - 3\\ -2 + 3\end{bmatrix} = \begin{bmatrix} \mathbf 1\\ \mathbf 1\end{bmatrix}$$` },
    { p: 5, k: 6, f: "F23",
      frage: "Was leistet die Schleifenschlusserkennung für den Graphen? Geben Sie die Kante als Formel an und beschreiben Sie die Wirkung auf die Fehlerfunktion.",
      loes: String.raw`<p>Sie verbindet nicht aufeinanderfolgende Posen an wiedererkannten Orten durch starke Kanten, also zuverlässige Messungen.</p>$$x_{loop} \oplus z_{closure} \to x_{current}$$<p>Der Beitrag $e_{loop}(x_{loop}, x_{current})$ wird in die Minimierung einbezogen. Dadurch sinkt der kumulative Fehler.</p>` }
  ] },
  { titel: "Lernen im Semantic SLAM", teile: [
    { p: 5, k: 7, f: "F27, F29",
      frage: "Vergleichen Sie modulares und gekoppeltes Lernen und nennen Sie jeweils geschätzte Größen.",
      loes: String.raw`<p><strong>Modular:</strong> Einzelne Komponenten der SLAM-Pipeline werden durch separat trainierte ML-Modelle ersetzt, z. B. für Tiefe, optischen Fluss, visuelle Odometrie oder Loop Closure.</p><p><strong>Gekoppelt:</strong> Geometrisch voneinander abhängige Größen werden gemeinsam geschätzt, nämlich Tiefe, optischer Fluss und Ego-Motion. Aktuell geht das nur für direkt aufeinanderfolgende Bildpaare.</p>` },
    { p: 5, k: 7, f: "F30",
      frage: "Wie kann Semantic SLAM mit Unsicherheit umgehen? Erklären Sie beide Wege.",
      loes: String.raw`<p><strong>Reduktion:</strong> Unter der Static World Assumption sind dynamische Hindernisse Rauschen, und Rauschen führt zu Unsicherheit. Man blendet sie aus, z. B. Menschen.</p><p><strong>Schätzung:</strong> Die Unsicherheit einer Voraussage wird mitgeschätzt, z. B. bei der Tiefenschätzung. Basis ist ein Bayesian (Convolutional) Neural Network.</p>` }
  ] },
  { titel: "Autonome Systeme in der Praxis", teile: [
    { p: 4, k: 8, f: "F27",
      frage: "Was sind Vision-Language-Action Models? Nennen Sie zwei Gründe, warum es trotzdem noch SLAM braucht.",
      loes: String.raw`<p>Sie bilden Textinstruktionen auf Roboter-Stellgrößen ab.</p><ol><li>Es gibt weiterhin Anwendungen für explizite Karten, z. B. Search and Rescue.</li><li>Vollständig gelernte Systeme geben keine Sicherheits- und Robustheitsgarantien.</li></ol>` },
    { p: 4, k: 8, f: "F27",
      frage: "Welche Pflichten und Anforderungen nennt die Vorlesung zum EU AI Act für autonome Roboter?",
      loes: String.raw`<p>Autonome Roboter werden als Hochrisiko-AI eingeordnet. Daraus folgen Dokumentations-, Monitoring- und Safety-Pflichten.</p><p>In der Systemauslegung zu berücksichtigen sind Nachvollziehbarkeit von Entscheidungen (Interpretierbarkeit), Robustheit und Fallback-Strategien.</p>` }
  ] },
  { titel: "Multiple Choice", mc: [
    { p: 2, k: 2, f: "F7–F9", titel: "Karten", opts: [["Der Hypothesenraum beim SLAM ist kleiner als bei der Lokalisierung.", 0], ["Ein Mesh ist eine Point Cloud mit einer Liste an Verbindungen.", 1], ["Eine Point Cloud diskretisiert die Umwelt in Felder.", 0], ["Mapping schätzt eine A-Posteriori-Verteilung über die Karte.", 1]], erkl: "Beim SLAM kommt zur Pose die ganze Karte dazu. Felder gibt es beim Occupancy Grid." },
    { p: 2, k: 3, f: "F21–F22", titel: "Linearisierung", opts: [["$g$ wird bei $\\mu_{t-1}$ linearisiert.", 1], ["$h$ wird bei $\\bar\\mu_t$ linearisiert.", 1], ["$G_t$ ist eine Jakobimatrix.", 1], ["Der Arbeitspunkt ist frei wählbar und ohne Einfluss auf die Güte.", 0]], erkl: "Man wählt den wahrscheinlichsten Zustand, weil die Tangente nur in der Nähe gut passt." },
    { p: 2, k: 6, f: "F34–F38", titel: "Optimierung", opts: [["Der Loss bewertet, wie gut das Modell die Trainingsdaten beschreibt.", 1], ["Gradient Descent geht in Richtung des Gradienten.", 0], ["Bei SLAM kommt der Fehler aus redundanter Information.", 1], ["Ab drei Modellparametern ist die Fehlerfunktion nicht mehr geometrisch darstellbar.", 1]], erkl: "Gradient Descent geht gegen den Gradienten, also bergab." },
    { p: 2, k: 7, f: "F16", titel: "Moderne Bibliotheken", opts: [["Second Order Optimisation hilft bei numerischen Instabilitäten in 3D.", 1], ["Die Einträge einer Rotationsmatrix sind voneinander unabhängig.", 0], ["GTSAM und Ceres sind Frameworks für diese Aufgabe.", 1], ["Es werden sensorspezifische Motion Models benötigt.", 0]], erkl: "Rotationsmatrizen haben gekoppelte Parameter mit Orthogonalitäts- und Determinantenbedingung." }
  ] }
];

window.PROBE.e = [
  { titel: "Lösungsansätze für SLAM", teile: [
    { p: 4, k: 1, f: "F32",
      frage: "Beschreiben Sie Filter-based SLAM und das Format einer Landmarke. Was passiert, wenn eine alte Landmarke wieder gesehen wird?",
      loes: String.raw`<p>Es ist eine Erweiterung der (EK-)filterbasierten Lokalisierung. Die Positionen der Landmarken werden in den State aufgenommen.</p><p>$l_n = (x_n, y_n, s_n)$ mit Position und Signatur.</p><p>Beim Wiedersehen sinkt die Unsicherheit von Pose und allen Landmarken.</p>` },
    { p: 5, k: 1, f: "F33–F34",
      frage: "Was sind beim Graph-based SLAM Nodes und Edges? Erklären Sie Loop Closure und den Nachteil des Verfahrens.",
      loes: String.raw`<ul><li>Nodes sind Roboter- und Landmarkenposen.</li><li>Edges sind Odometrie oder Messungen zwischen ihnen.</li><li>Loop Closure ist das Wiedererkennen von bereits bekannten Posen. Schleifen im gefahrenen Pfad werden bei der Optimierung berücksichtigt.</li><li>Nachteil ist der hohe Rechenaufwand, denn es ist ein hochdimensionales Error-Minimierungsproblem.</li></ul>` },
    { p: 3, k: 1, f: "F28, F36",
      frage: "Eine Person geht durch das Sichtfeld des Roboters. Welche Annahme ist verletzt, und wie kann man damit umgehen?",
      loes: String.raw`<p>Verletzt ist die Static World Assumption. Mit Semantic SLAM wird die Person erkannt und segmentiert. Ihre Merkmale werden verworfen, bevor Pose und Karte geschätzt werden.</p>` }
  ] },
  { titel: "Mapping", teile: [
    { p: 4, k: 2, f: "F7",
      frage: "Definieren Sie Mapping und geben Sie die geschätzte Verteilung an.",
      loes: String.raw`<p>Mapping ist die Zusammenführung mehrerer Paare aus Messung und Pose zu einer Karte. Geschätzt wird die A-Posteriori-Verteilung über die Karte $$p(m \mid z_{1:t}, x_{1:t})$$</p>` },
    { p: 4, k: 2, f: "F7",
      frage: "Vergleichen Sie den Hypothesenraum bei Lokalisierung und SLAM. Nennen Sie zwei Dinge, die beim Mapping zu beachten sind.",
      loes: String.raw`<p>Bei der Lokalisierung ist er ein kontinuierlicher Vektor der Länge 3, nämlich $(x, y, \theta)$. Bei SLAM kommt die ganze Karte dazu. Er ist kontinuierlich und hochdimensional, also unendlich groß.</p><p>Zu beachten sind Kartengröße, Messrauschen, Mehrdeutigkeiten in der Umgebung und Schleifen (zwei genügen).</p>` },
    { p: 4, k: 2, f: "F11",
      frage: "Ein 3D-Laserscanner hat 32 Ebenen, 0,2° horizontale Auflösung und 10 Hz. Wie viele Punkte liefert er pro Sekunde und in 10 Sekunden?",
      loes: String.raw`<p>$\frac{360^\circ}{0{,}2^\circ} = 1800$ Punkte je Ebene und Umdrehung</p><p>$10 \cdot 32 \cdot 1800 = \mathbf{576.000}$ Punkte/s, in 10 s also $\mathbf{5{,}76}$ Millionen.</p>` }
  ] },
  { titel: "Linearisierung und Filterschritt", teile: [
    { p: 5, k: 3, f: "F21–F22",
      frage: "Geben Sie die Taylor-Näherung von $g$ an. Welcher Arbeitspunkt wird für $g$ und welcher für $h$ verwendet, und warum?",
      loes: String.raw`$$g(u_t, x_{t-1}) \approx g(u_t, \mu_{t-1}) + G_t\,(x_{t-1} - \mu_{t-1})$$<p>Für $g$ ist es $\mu_{t-1}$, der wahrscheinlichste letzte State. Für $h$ ist es $\bar\mu_t$, denn die Schätzung ist dann schon durchgeführt. Die Näherung passt in der Nähe des Arbeitspunkts am besten.</p>` },
    { p: 6, k: 3, f: "F14–F16",
      frage: String.raw`Ein 1D-Kalman-Filter hat $A = B = C = 1$, $\mu_{t-1} = 1$, $\Sigma_{t-1} = 3$, $u_t = 2$, $R = 3$, $Q = 2$ und $z_t = 7$. Berechnen Sie $K_t$, $\mu_t$ und $\Sigma_t$.`,
      loes: String.raw`<p>$\bar\mu_t = 3$ und $\bar\Sigma_t = 6$</p><p>$K_t = \frac{6}{6 + 2} = \mathbf{0{,}75}$</p><p>$\mu_t = 3 + 0{,}75\,(7 - 3) = \mathbf{6}$</p><p>$\Sigma_t = 0{,}25 \cdot 6 = \mathbf{1{,}5}$</p>` },
    { p: 3, k: 3, f: "F16",
      frage: "Was ist die Innovation, und wie ändert sich die Unsicherheit in Schätzung und Korrektur?",
      loes: String.raw`<p>Die Innovation ist die Differenz $z_t - C_t\bar\mu_t$ zwischen tatsächlicher und erwarteter Messung.</p><p>Bei der Schätzung kommt mit $R_t$ Unsicherheit dazu, bei der Korrektur sinkt sie.</p>` }
  ] },
  { titel: "Prediction und Update im EKF-SLAM BK", teile: [
    { p: 6, k: 3, f: "F36",
      frage: "Geben Sie die Gleichungen für Kalman-Gain, Mittelwert und Kovarianz im Update einer Landmarke $i$ an.",
      loes: String.raw`$$K_t^i = \bar\Sigma_tH_t^{iT}(H_t^i\bar\Sigma_tH_t^{iT} + Q_t)^{-1}$$ $$\bar\mu_t = \bar\mu_t + K_t^i(z_t^i - \hat z_t^i)$$ $$\bar\Sigma_t = (I - K_t^iH_t^i)\bar\Sigma_t$$<p>Je Gleichung 2 Punkte.</p>` },
    { p: 4, k: 3, f: "F34",
      frage: "Warum steht in der Prediction $F_x^TR_tF_x$ statt $R_t$? Was passiert in diesem Schritt mit den Landmarken?",
      loes: String.raw`<p>$R_t$ hat nur die Größe $3 \times 3$ der Pose, $\bar\Sigma_t$ aber die Größe des kombinierten States. $F_x^TR_tF_x$ setzt das Bewegungsrauschen an die Stelle der Pose.</p><p>Die Landmarken bewegen sich nicht. Ihre Mittelwerte bleiben in der Prediction unverändert.</p>` }
  ] },
  { titel: "Tracking und Hypothesenbewertung", teile: [
    { p: 4, k: 5, f: "F8",
      frage: "Was ist Tracking in der Computer Vision? Welche zwei Schwierigkeiten gibt es, und was entspricht den Objekten im SLAM?",
      loes: String.raw`<p>Tracking ist die Verfolgung von Objekten über mehrere Aufnahmen.</p><ul><li>Clutter, also verrauschte Beobachtungen</li><li>fehlende Beobachtungen, das Objekt ist nicht sichtbar</li></ul><p>Im SLAM sind die Objekte Landmarken. Sie müssen für die Datenzuordnung wiedererkannt werden.</p>` },
    { p: 5, k: 5, f: "F36",
      frage: String.raw`Unter $H_1$ haben drei Beobachtungen die Likelihoods $(0{,}5;\ 0{,}5;\ 0{,}5)$, unter $H_2$ $(0{,}25;\ 1;\ 0{,}25)$. Berechnen Sie beide Scores und bestimmen Sie $H^*$. Gegeben ist $\ln 2 \approx 0{,}69$.`,
      loes: String.raw`<p>$\text{Score}(H_1) = 3\ln 0{,}5 = -3 \cdot 0{,}69 = \mathbf{-2{,}07}$</p><p>$\text{Score}(H_2) = 2\ln 0{,}25 + \ln 1 = -4 \cdot 0{,}69 = \mathbf{-2{,}76}$</p><p>$H^* = \mathbf{H_1}$, denn der höhere Score gewinnt.</p>` },
    { p: 3, k: 5, f: "F37",
      frage: "Was passiert beim Prune and Merge, und warum ist es nötig?",
      loes: String.raw`<p>Beim Pruning werden unwahrscheinliche Äste des Hypothesenbaums entfernt, beim Merging ähnliche Hypothesen zusammengelegt. Ohne das würde die Zahl der Hypothesen mit jedem Zeitschritt exponentiell wachsen.</p>` }
  ] },
  { titel: "Fehlerfunktion und Gradient Descent", teile: [
    { p: 4, k: 6, f: "F34",
      frage: "Was ist eine Fehlerfunktion (Loss)? Wie lässt sie sich bei einem, zwei und drei Modellparametern darstellen?",
      loes: String.raw`<p>Sie bewertet, wie gut das Modell die Trainingsdaten beschreibt. Die Parameter werden angepasst, um den Fehler zu minimieren (globales Minimum).</p><p>Ein Parameter ergibt eine Linie, zwei eine Ebene. Ab drei ist sie nicht mehr geometrisch darstellbar.</p>` },
    { p: 5, k: 6, f: "F36",
      frage: String.raw`Gegeben ist $L(\theta) = (\theta - 3)^2$ mit Startwert $\theta_0 = 1$ und Lernrate $\eta = 0{,}25$. Geben Sie die Update-Regel an und berechnen Sie $\theta_1$ und $\theta_2$.`,
      loes: String.raw`$$\theta_{t+1} = \theta_t - \eta\,\nabla_\theta L(\theta_t), \quad \nabla L = 2(\theta - 3)$$<p>$\theta_1 = 1 - 0{,}25 \cdot (-4) = \mathbf{2}$</p><p>$\theta_2 = 2 - 0{,}25 \cdot (-2) = \mathbf{2{,}5}$</p>` },
    { p: 5, k: 6, f: "F38",
      frage: "Übertragen Sie Optimierung auf SLAM. Was sind die Parameter, woher kommt der Fehler, und werden alle Transformationen optimiert?",
      loes: String.raw`<p>Optimiert werden die Transformationen zwischen den Knoten am Graphen. Der Fehler ergibt sich aus redundanter Information im Graphen. Die Parameter werden schrittweise angepasst.</p><p>Nein, nicht alle. Gemessene Transformationen bleiben fest, und die erste Pose dient als Anker (eigene Antwort zur Diskussionsfrage).</p>` }
  ] },
  { titel: "Moderne PGO und Semantic SLAM", teile: [
    { p: 5, k: 7, f: "F16",
      frage: "Warum sind Rotationsmatrizen für einfache Optimierer wie Adam in 3D problematisch? Nennen Sie die Lösung und zwei Frameworks.",
      loes: String.raw`<p>Die Parameter einer Rotationsmatrix sind gekoppelt. Es gelten Orthogonalitäts- und Determinantenbedingung. Einfache Verfahren wie Adam oder SGD werden dadurch in 3D numerisch instabil.</p><p>Lösung ist Second Order Optimisation. Frameworks sind Theseus, Ceres, PyPose und GTSAM.</p>` },
    { p: 5, k: 7, f: "F24, F36",
      frage: "Nennen Sie die zwei Ziele von Semantic SLAM, seine zwei Limitierungen und wie Foundation Models dabei helfen.",
      loes: String.raw`<p><strong>Ziele:</strong> höhere Robustheit von SLAM-Pipelines, Mitkartographierung semantischer Informationen für Planung und Regelung.</p><p><strong>Limitierungen:</strong> Modelle sind datengetrieben und domänensensitiv, annotierte Trainingsdaten fehlen in robotischen Domänen.</p><p>Große, multimodale Vortrainingsdaten kompensieren den Domänenmangel und erlauben Zero- oder Few-Shot Semantik.</p>` }
  ] },
  { titel: "Karten für die Roboterregelung", teile: [
    { p: 4, k: 8, f: "F24",
      frage: "Was ist mit einer dichten, flachen Repräsentation gemeint? Nennen Sie einen Vorteil und einen Nachteil.",
      loes: String.raw`<p>Jeder Punkt der Karte speichert eigene Werte ohne Hierarchie, z. B. eine Punktwolke mit Ähnlichkeit zu einem Suchbegriff.</p><p><strong>Vorteil:</strong> einfache direkte Weiterverarbeitung, z. B. als Costmap.</p><p><strong>Nachteil:</strong> schlecht skalierbar auf beliebige Szenengrößen, bestenfalls lineare Komplexität.</p>` },
    { p: 4, k: 8, f: "F25",
      frage: "Vergleichen Sie Octree und Knowledge Graph als hierarchische Repräsentation. Geben Sie für den Knowledge Graph ein Beispiel.",
      loes: String.raw`<p>Der Octree bildet eine rein geometrische Hierarchie. Der Knowledge Graph bildet semantische Beziehungen ab, die eine Ontologie festlegt.</p><p>Beispiel: Der Herd ist Teil der Küche, die Küche ist Teil der Wohnung.</p>` }
  ] },
  { titel: "Multiple Choice", mc: [
    { p: 2, k: 1, f: "F31–F32", titel: "Bewegung und Filter", opts: [["Winkelfehler verformen die Verteilung der Position zu einem Bogen.", 1], ["Motion Models driften ohne Korrektur.", 1], ["Beim Filter-based SLAM stehen Landmarken nicht im State.", 0], ["Das Wiedersehen einer bekannten Landmarke erhöht die Unsicherheit.", 0]], erkl: "Landmarken stehen im State, und ein Wiedersehen senkt die Unsicherheit." },
    { p: 2, k: 3, f: "F30–F36", titel: "EKF-SLAM BK", opts: [["$F_{x,j}$ wählt Pose und Landmarke $j$ aus.", 1], ["In der Prediction ändern sich die Mittelwerte der Landmarken.", 0], ["Der State wächst mit jeder neuen Landmarke um 3 Einträge.", 1], ["Die Korrespondenz wird vom Algorithmus geschätzt.", 0]], erkl: "Bei BK ist die Korrespondenz gegeben. Landmarken gelten als ortsfest." },
    { p: 2, k: 5, f: "F14–F21", titel: "Zuordnung", opts: [["Die Mahalanobis-Distanz berücksichtigt Unsicherheiten.", 1], ["NN hat laut Folie die Komplexität $O(N)$.", 1], ["NN ist robust gegenüber Clutter.", 0], ["MLDA wählt die Landmarke mit der größten Likelihood.", 1]], erkl: "Clutter ist eine Schwäche von NN." },
    { p: 2, k: 8, f: "F5–F9", titel: "Repräsentationen", opts: [["Bei Invarianz bleibt die Repräsentation trotz Transformation gleich.", 1], ["Hohe Kosinus-Ähnlichkeit bedeutet hohe semantische Ähnlichkeit.", 1], ["CLIP liefert von sich aus einen Vektor pro Pixel.", 0], ["CLIP erlaubt Zero-Shot-Klassifikation über Textprompts.", 1]], erkl: "CLIP liefert einen Vektor für das ganze Bild." }
  ] }
];
