/* Fragen zu Kapitel 3, EKF-SLAM mit bekannten Korrespondenzen. Antworten sind HTML, Formeln in $…$ bzw. $$…$$. */
window.FRAGEN = window.FRAGEN || [];
window.FRAGEN.push(
  {
    id: "k3-01", k: 3, typ: "aufzaehlen", folie: "F8",
    frage: "Nenne die drei Grundregeln der Wahrscheinlichkeitsrechnung von F8 jeweils mit Formel.",
    hinweis: "Genau drei, jeweils Name und Formel.",
    antwort: String.raw`<ol><li>Law of total Probability $P(A) = \sum_n P(A\cap B_n)$</li><li>Conditional Probability $P(A\mid B) = \frac{P(A\cap B)}{P(B)}$</li><li>Bayes' Theorem $P(A\mid B) = \frac{P(B\mid A)\,P(A)}{P(B)}$</li></ol>`,
    bewertung: "Je Regel ein Punkt, nur mit korrekter Formel. $\\cap$ ist der Schnitt."
  },
  {
    id: "k3-02", k: 3, typ: "definition", folie: "F11", stern: true,
    frage: "Was schätzt der Bayes Filter? Gib die Definition von $bel(x_t)$ an.",
    antwort: String.raw`$$bel(x_t) = p(x_t \mid z_{1:t}, u_{1:t})$$ Die A-Posteriori-Verteilung über den State $x_t$ zum Zeitpunkt $t$, abhängig von allen Measurements $z_{1:t}$ und allen Control-Signalen $u_{1:t}$. Es gibt keine geschlossene Lösung.`,
    bewertung: "Formel mit beiden Bedingungen $z_{1:t}$ und $u_{1:t}$ ist der Kern. Nur »Wahrscheinlichkeit des Zustands« reicht nicht."
  },
  {
    id: "k3-03", k: 3, typ: "erklaeren", folie: "F9–F10",
    frage: "Beschreibe die beiden Schritte des Bayes Filters mit Formel.",
    antwort: String.raw`<strong>Schätzung (Prediction):</strong> $\overline{bel}(x_t) = \int p(x_t\mid u_t, x_{t-1})\,bel(x_{t-1})\,dx_{t-1}$. Der neue Zustand wird aus Control und vorheriger Schätzung vorhergesagt.<br><strong>Korrektur:</strong> $bel(x_t) = \eta\,p(z_t\mid x_t)\,\overline{bel}(x_t)$. Die Messung gewichtet die Vorhersage, $\eta$ normiert auf Fläche 1.`,
    bewertung: "Beide Schritte mit Formel und Rolle von $\\eta$. Vertauschte Reihenfolge kostet."
  },
  {
    id: "k3-04", k: 3, typ: "aufzaehlen", folie: "F12", stern: true,
    frage: "Nenne die drei Annahmen des Kalman Filters.",
    hinweis: "Genau drei.",
    antwort: String.raw`<ol><li>Zustandsänderung $p(x_t\mid u_t, x_{t-1})$ ist linear plus Gauß'scher Fehler.</li><li>Messungswahrscheinlichkeit $p(z_t\mid x_t)$ ist linear plus Gauß'scher Fehler.</li><li>Start-Belief $bel(x_0)$ ist normalverteilt mit $\mu_0$ und $\Sigma_0$.</li></ol>Folge: $bel(x_t)$ ist für alle $t$ Gauß'sch.`,
    bewertung: "Je Annahme ein Punkt. »Linear« und »Gauß'sch« müssen beide genannt sein."
  },
  {
    id: "k3-05", k: 3, typ: "rechnen", folie: "F14–F16",
    frage: "1D-Kalman-Filter: $\\mu_{t-1} = 2$, $\\Sigma_{t-1} = 1$, $A = B = C = 1$, $u_t = 1$, $R = 2$, $Q = 1$, $z_t = 4$. Berechne $\\mu_t$ und $\\Sigma_t$.",
    antwort: String.raw`$\bar\mu = 3$, $\bar\Sigma = 1 + 2 = 3$, $K = \frac{3}{3+1} = 0{,}75$. $$\mu_t = 3 + 0{,}75\,(4 - 3) = 3{,}75, \qquad \Sigma_t = (1 - 0{,}75)\cdot 3 = 0{,}75$$`,
    bewertung: "Nur die Endergebnisse $\\mu_t = 3{,}75$ und $\\Sigma_t = 0{,}75$ zählen, wenn kein Rechenweg verlangt ist."
  },
  {
    id: "k3-06", k: 3, typ: "erklaeren", folie: "F15",
    frage: "Was beschreibt der Kalman-Gain, und wie verhält er sich bei sehr großem bzw. sehr kleinem $Q_t$?",
    antwort: String.raw`$K_t = \bar\Sigma_t C_t^T(C_t\bar\Sigma_t C_t^T + Q_t)^{-1}$ schätzt ein, wie sehr der Messung zum Zeitpunkt $t$ vertraut wird. Großes $Q_t$ (verrauschter Sensor) macht $K_t$ klein, die Schätzung bleibt bei der Prediction. Kleines $Q_t$ macht $K_t$ groß, die Schätzung folgt der Messung. Die Inversion kostet annähernd $O(k^{2.4})$.`,
    bewertung: "Definition plus beide Grenzfälle richtig."
  },
  {
    id: "k3-07", k: 3, typ: "aufzaehlen", folie: "F17", stern: true,
    frage: "Welche zwei Probleme des Kalman Filters nennt F17, und was ist die Lösung?",
    hinweis: "Zwei Probleme und eine Lösung.",
    antwort: String.raw`<ol><li>Die Linearisierung des Zustandsübergangs ist für mobile Robotik unrealistisch.</li><li>Motion Models sind keine linearen Modelle.</li></ol>Lösung: Extended Kalman Filter.`,
    bewertung: "Je Problem ein Punkt, die Lösung EKF ein Punkt."
  },
  {
    id: "k3-08", k: 3, typ: "erklaeren", folie: "F19–F20", stern: true,
    frage: "Wie verallgemeinert der EKF den Kalman Filter? Nenne die Probleme, die dadurch entstehen, und ihre Lösung.",
    antwort: String.raw`Der EKF lässt die Linearitätsannahme weg: $x_t = g(u_t, x_{t-1}) + \epsilon_t$, $z_t = h(x_t) + \delta_t$ mit Gauß'schen Zufallsvektoren mit Mittelwert 0.<br><strong>Probleme:</strong> keine geschlossene Lösung für nichtlineare $g$, $h$, und $bel(x_t)$ ist keine Gauß-Verteilung mehr.<br><strong>Lösung:</strong> Linearisierung von $g$ und $h$ mit Taylor-Entwicklung ersten Grades. Dann ist $\overline{bel}(x_t)$ wieder Gauß'sch, weil $bel(x_{t-1})$ linear projiziert wird.`,
    bewertung: "Nichtlineare $g$, $h$ mit Rauschtermen, zwei Probleme und die Taylor-Linearisierung."
  },
  {
    id: "k3-09", k: 3, typ: "erklaeren", folie: "F21–F22", stern: true,
    frage: "In welchen Arbeitspunkten werden $g$ und $h$ beim EKF linearisiert? Gib die Näherungen an.",
    antwort: String.raw`$g$ im wahrscheinlichsten letzten State $\mu_{t-1}$: $g(u_t, x_{t-1}) \approx g(u_t, \mu_{t-1}) + G_t(x_{t-1} - \mu_{t-1})$ mit $G_t = \partial g/\partial x_{t-1}$ in $\mu_{t-1}$.<br>$h$ in der unkorrigierten Schätzung $\bar\mu_t$: $h(x_t) \approx h(\bar\mu_t) + H_t(x_t - \bar\mu_t)$ mit $H_t = h'(\bar\mu_t)$.`,
    bewertung: "Beide Arbeitspunkte richtig zugeordnet. Vertauscht gibt keine Punkte."
  },
  {
    id: "k3-10", k: 3, typ: "vergleich", folie: "F14–F25",
    frage: "Vergleiche die Prediction- und Korrekturgleichungen von KF und EKF.",
    antwort: String.raw`<table><tr><th></th><th>KF</th><th>EKF</th></tr><tr><td>$\bar\mu_t$</td><td>$A_t\mu_{t-1} + B_t u_t$</td><td>$g(u_t, \mu_{t-1})$</td></tr><tr><td>$\bar\Sigma_t$</td><td>$A_t\Sigma_{t-1}A_t^T + R_t$</td><td>$G_t\Sigma_{t-1}G_t^T + R_t$</td></tr><tr><td>$K_t$</td><td>mit $C_t$</td><td>mit $H_t$</td></tr><tr><td>$\mu_t$</td><td>$\bar\mu_t + K_t(z_t - C_t\bar\mu_t)$</td><td>$\bar\mu_t + K_t(z_t - h(\bar\mu_t))$</td></tr><tr><td>$\Sigma_t$</td><td>$(I - K_tC_t)\bar\Sigma_t$</td><td>$(I - K_tH_t)\bar\Sigma_t$</td></tr></table>`,
    bewertung: "Wichtig sind $g$ statt $A\\mu + Bu$, $G_t$ statt $A_t$ und $h(\\bar\\mu_t)$ in der Innovation."
  },
  {
    id: "k3-11", k: 3, typ: "mc", folie: "F12–F25",
    frage: "Welche Aussagen zu KF und EKF stimmen?",
    optionen: [
      "Beim KF ist $bel(x_t)$ für alle $t$ eine Gauß-Verteilung.",
      "Der EKF linearisiert $h$ im Arbeitspunkt $\\mu_{t-1}$.",
      "$C_t$ beim KF entspricht $H_t$ beim EKF.",
      "Der EKF liefert für nichtlineare $g$ eine exakte geschlossene Lösung.",
      "$R_t$ ist die Prediction-Kovarianz, $Q_t$ die Measurement-Kovarianz."
    ],
    richtig: [0, 2, 4],
    antwort: String.raw`Richtig sind a, c und e. b ist falsch, $h$ wird in $\bar\mu_t$ linearisiert. d ist falsch, es gibt keine geschlossene Lösung, deshalb die Taylor-Näherung.`,
    bewertung: "Punkte nur, wenn genau a, c und e angekreuzt sind."
  },
  {
    id: "k3-12", k: 3, typ: "definition", folie: "F28", stern: true,
    frage: "Wie ist eine Landmarkenmessung im EKF-SLAM BK aufgebaut, und was ist das Ziel des Verfahrens?",
    antwort: String.raw`$z_t^i = (r_t^i, \phi_t^i, s_t^i)^T$ aus Range, Bearing und Signatur. Ziel ist SLAM mittels EKF, also die Schätzung von Roboterpose und Landmarkenpositionen (Feature-basierte Karte). Basis sind Odometrie und Landmarkensichtungen, also nur »positive« Informationen.`,
    bewertung: "Drei Komponenten der Messung und das Ziel."
  },
  {
    id: "k3-13", k: 3, typ: "vergleich", folie: "F29", stern: true,
    frage: "Nenne je zwei Vor- und Nachteile von EKF-SLAM mit bekannten Korrespondenzen.",
    hinweis: "Genau zwei Vorteile und zwei Nachteile.",
    antwort: String.raw`<strong>Vorteile:</strong> geringer Rechenaufwand, geringe Komplexität (bezogen auf die State Estimation).<br><strong>Nachteile:</strong> benötigt Korrespondenz zwischen Messungen derselben Landmarke zu verschiedenen $t$, nicht robust gegenüber Fehlern bei der Datenzuordnung (hohe Unsicherheit führt wegen Linearisierung zu Fehlern).`,
    bewertung: "Je Punkt ein Viertel der Punkte."
  },
  {
    id: "k3-14", k: 3, typ: "rechnen", folie: "F30", stern: true,
    frage: "Ein EKF-SLAM mit Signatur hat $N_t = 20$ Landmarken gesehen. Wie lang ist der State $y_t$, und wie viele Einträge hat $\\Sigma_t$?",
    antwort: String.raw`$\dim y_t = 3N_t + 3 = 63$. $\Sigma_t$ ist $63\times63$ mit $3969$ Einträgen.`,
    bewertung: "Je Ergebnis ein Punkt. $2N + 3$ ist falsch, weil die Folie die Signatur mitführt."
  },
  {
    id: "k3-15", k: 3, typ: "erklaeren", folie: "F30–F32", stern: true,
    frage: "Wozu dienen die Matrizen $F_x$ und $F_{x,j}$, und welche Größe haben sie?",
    antwort: String.raw`Sie bilden den kombinierten State $y_t$ auf das Motion Model ($F_x$) bzw. das Measurement Model ($F_{x,j}$) ab. $F_x$ ist $3\times(3N_t+3)$ und wählt die Roboterpose aus. $F_{x,j}$ ist $6\times(3N_t+3)$ und wählt Roboterpose und Landmarke $j$ aus, mit $3j-3$ Nullspalten vor und $3N_t - 3j$ nach dem Landmarkenblock.`,
    bewertung: "Zweck und beide Größen."
  },
  {
    id: "k3-16", k: 3, typ: "rechnen", folie: "F35",
    frage: "Roboter bei $\\bar\\mu_t = (1;\\ 2;\\ 90^\\circ)$, Landmarke bei $(4;\\ 6)$. Berechne $\\delta$, $q$ und die erwartete Messung $(\\hat r, \\hat\\phi)$. Gegeben: $\\operatorname{atan2}(4, 3) = 53{,}13^\\circ$.",
    antwort: String.raw`$\delta = (3;\ 4)$, $q = 25$, $\hat r = \sqrt{25} = 5\,$m, $\hat\phi = 53{,}13^\circ - 90^\circ = -36{,}87^\circ$.`,
    bewertung: "Ergebnisse $\\hat r = 5\\,$m und $\\hat\\phi = -36{,}87^\\circ$. Ein positives Bearing ist ein Vorzeichenfehler."
  },
  {
    id: "k3-17", k: 3, typ: "erklaeren", folie: "F34",
    frage: "Warum steht in der Kovarianz-Prediction des EKF-SLAM $F_x^T R_t F_x$ und nicht einfach $R_t$?",
    antwort: String.raw`$R_t$ ist das $3\times3$-Bewegungsrauschen der Roboterpose. Der State enthält aber auch alle Landmarken. $F_x^T R_t F_x$ bettet $R_t$ in die $(3N_t+3)$-große Kovarianz ein, sodass nur der Roboterblock wächst. Landmarken bewegen sich nicht und bekommen kein Bewegungsrauschen.`,
    bewertung: "Dimensionen und »Landmarken statisch« müssen vorkommen."
  },
  {
    id: "k3-18", k: 3, typ: "erklaeren", folie: "F35",
    frage: "Was passiert im Correction Step, wenn eine Landmarke zum ersten Mal gesehen wird?",
    antwort: String.raw`Sie wird aus der aktuellen Roboterschätzung und der Messung initialisiert: $$\bar\mu_{j,x} = \bar\mu_{t,x} + r\cos(\phi + \bar\mu_{t,\theta}), \quad \bar\mu_{j,y} = \bar\mu_{t,y} + r\sin(\phi + \bar\mu_{t,\theta}), \quad \bar\mu_{j,s} = s$$ Danach läuft die normale Korrektur mit $\delta$, $q$, $\hat z$, $H$ und $K$.`,
    bewertung: "Initialisierung mit Winkel $\\phi + \\theta$ ist der Kern."
  },
  {
    id: "k3-19", k: 3, typ: "aufzaehlen", folie: "F37–F38", stern: true,
    frage: "EKF-SLAM BK braucht Landmarken mit sicherer Korrespondenz. Nenne die zwei Lösungen der Folien und drei Keypoint-Verfahren.",
    hinweis: "Zwei Lösungen, drei Verfahren.",
    antwort: String.raw`<ol><li>Künstliche Landmarken wie ArUco Marker, Korrespondenz über die ID.</li><li>Keypoints und Deskriptoren berechnen, Korrespondenz mit einem Optimiser wie dem OpenCV Brute Force Matcher (MVSR).</li></ol>Verfahren: SIFT, ORB, Harris.`,
    bewertung: "Je Lösung ein Punkt, die Verfahren zusammen ein Punkt."
  },
  {
    id: "k3-20", k: 3, typ: "erklaeren", folie: "F39",
    frage: "Wie funktioniert Scan Matching als Alternative zur Landmarkenerkennung, und welche Ansätze gibt es?",
    antwort: String.raw`Der ganze Scan ist eine Landmarke für EKF-SLAM. Laserscans zu zwei Zeitpunkten werden überlagert. Die Transformation zwischen $\text{Scan}_\text{Erwartet}$ und $\text{Scan}_\text{Real}$ liefert die Landmarkenpose. Ansätze: Optimiser (z. B. Adam) oder Iterative Closest Point (ICP) Registration.`,
    bewertung: "Idee »ganzer Scan als Landmarke« plus beide Ansätze."
  },
  {
    id: "k3-21", k: 3, typ: "beschriften", folie: "F40", stern: true,
    frage: "Skizziere die beispielhafte SLAM-Pipeline von F40 mit allen Blöcken und den Daten an den Pfeilen.",
    antwort: String.raw`Blöcke: Odometrie, 2D Laserscan, SIFT Keypoints mit Deskriptoren, OpenCV Brute-Force Matching, EKF-SLAM Prediction, EKF-SLAM BK Correction, Occupancy Grid Mapping, Occupancy Grid (2D).<br>Pfeile: Odometrie → Prediction → <em>geschätzte neue Pose</em> → Correction. Laserscan → SIFT → <em>Landmarken</em> → Matching → <em>Landmarken mit Korrespondenz</em> → Correction → <em>korrigierte Roboterpose</em> → Occupancy Grid Mapping (zusätzlich mit Laserscan) → Occupancy Grid (2D).`,
    bewertung: "Alle acht Blöcke und die vier beschrifteten Pfeile. Der zweite Pfeil vom Laserscan ins Mapping wird oft vergessen."
  },
  {
    id: "k3-22", k: 3, typ: "mc", folie: "F30–F36",
    frage: "Welche Aussagen zum EKF-SLAM mit bekannten Korrespondenzen stimmen?",
    optionen: [
      "Der kombinierte State enthält Roboterpose und Landmarken.",
      "Im Prediction Step ändern sich die Mittelwerte der Landmarken.",
      "$H_t^i$ hat nur in den Spalten der Roboterpose und der Landmarke $j$ Einträge ungleich null.",
      "Die Korrektur mit einer Landmarke ändert über $K$ auch andere Landmarkenschätzungen.",
      "Die Korrespondenz $j = c_t^i$ wird im Algorithmus geschätzt."
    ],
    richtig: [0, 2, 3],
    antwort: String.raw`Richtig sind a, c und d. b ist falsch, $F_x$ wendet die Bewegung nur auf die Roboterpose an. e ist falsch, bei bekannten Korrespondenzen ist $c_t^i$ gegeben. Erst in Kapitel 5 wird sie geschätzt.`,
    bewertung: "Punkte nur bei genau a, c und d."
  },
  {
    id: "k3-23", k: 3, typ: "erklaeren", folie: "F23", stern: true,
    frage: "Schreibe die beiden Gleichungen der EKF-Schätzung (ohne Korrektur) an und erkläre $u_t$, $g$, $G_t$ und $R_t$.",
    antwort: String.raw`$$\bar\mu_t = g(u_t, \mu_{t-1})$$ $$\bar\Sigma_t = G_t\,\Sigma_{t-1}\,G_t^T + R_t$$<ul><li>$u_t$ ist der Control-Vektor.</li><li>$g$ ist das Motion Model.</li><li>$G_t$ ist die Jakobimatrix des Motion Models.</li><li>$R_t$ ist die Prediction-Kovarianz.</li></ul>`,
    bewertung: "Beide Gleichungen und alle vier Symbole."
  },
  {
    id: "k3-24", k: 3, typ: "erklaeren", folie: "F36", stern: true,
    frage: "Gib die drei Gleichungen für Kalman-Gain und Update im EKF-SLAM BK an. Was bedeutet $z_t^i - \\hat z_t^i$?",
    antwort: String.raw`$$K_t^i = \bar\Sigma_t H_t^{iT}\left(H_t^i\bar\Sigma_t H_t^{iT} + Q_t\right)^{-1}$$ $$\bar\mu_t = \bar\mu_t + K_t^i\,(z_t^i - \hat z_t^i)$$ $$\bar\Sigma_t = (I - K_t^i H_t^i)\,\bar\Sigma_t$$<p>$z_t^i - \hat z_t^i$ ist die Differenz zwischen gemessener und erwarteter Messung der Landmarke. Die Gleichungen werden für jede wahrgenommene Landmarke $i$ einmal ausgeführt.</p>`,
    bewertung: "Alle drei Gleichungen und die Bedeutung der Differenz."
  }
);
