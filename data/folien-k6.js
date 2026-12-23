/* Folienerklärungen Kapitel 6 */
window.FOLIEN = window.FOLIEN || [];
window.FOLIEN.push(
  {
    k: 6, n: 4, titel: "Wiederholung EKF-SLAM UK 1",
    kern: "Gesucht sind Pose und Karte, erschwert durch unbekannte Zuordnung und Echtzeit.",
    erkl: String.raw`<p>Zwei Herausforderungen und zwei Antworten aus Kapitel 5. Datenassoziationsverfahren lösen die Zuordnung, MHT hält mehrere Möglichkeiten offen.</p>`,
    merk: ["Zwei Herausforderungen: unbekannte Korrespondenzen, Echtzeit"],
    achtung: "Die Folie setzt $p(x_t, m \\mid \\dots)$ und $p(x_1, \\dots, x_t, m \\mid \\dots)$ gleich. Links steht Online SLAM, rechts Full SLAM. Das sind zwei verschiedene Verteilungen."
  },
  {
    k: 6, n: 5, titel: "Wiederholung EKF-SLAM UK 2",
    kern: "Das Kernproblem ist, Messungen den richtigen Kartenmerkmalen zuzuordnen.",
    erkl: String.raw`<p>Drei Methoden sind genannt, nämlich Nearest Neighbor, Maximum Likelihood und Multiple Hypothesis Tracking. Alle sollen Fehlzuordnungen vermeiden.</p>`,
    merk: ["Drei Methoden nennen und kurz abgrenzen"]
  },
  {
    k: 6, n: 6, titel: "Wiederholung MHT im EKF",
    kern: "Für jede Hypothese läuft ein eigenes EKF-Update.",
    erkl: String.raw`<p>Die drei Formeln sind dieselben wie auf K5 F38. Gewichtet werden die Hypothesen danach, wie wahrscheinlich die Messung unter ihnen ist.</p>`,
    merk: ["Siehe Kapitel 5, F38"]
  },
  {
    k: 6, n: 8, stern: true, titel: "Graph SLAM gegen EKF-SLAM",
    kern: "EKF filtert und kennt nur das Jetzt, Graph SLAM glättet den ganzen Weg.",
    erkl: String.raw`<table><thead><tr><th></th><th>EKF-SLAM</th><th>Graph SLAM</th></tr></thead><tbody><tr><td>Art</td><td>Filtering</td><td>Smoothing</td></tr><tr><td>Problem</td><td>Online SLAM</td><td>Full SLAM</td></tr><tr><td>schätzt</td><td>$p(x_t \mid z_{1:t}, u_{1:t}, x_0)$</td><td>$p(x_{1:t} \mid z_{1:t}, u_{1:t}, x_0)$</td></tr></tbody></table><p>Filtern ist wie Tagebuch schreiben ohne Zurückblättern. Smoothing ist, wenn du nach jeder neuen Erkenntnis auch alte Einträge korrigierst.</p><p>Graph SLAM macht aus dem Posterior ein Netzwerk, das die <strong>Log-Likelihood</strong> der Daten darstellt. Jede Kante trägt einen Summanden bei.</p>`,
    merk: ["Tabelle vollständig", "Posterior = A-Posteriori-Wahrscheinlichkeit, Log-Likelihood = logarithmische Plausibilität", "Nur der Index unterscheidet die Formeln: $x_t$ gegen $x_{1:t}$"],
    achtung: "Die Folie lässt die Karte $m$ in den Formeln weg. In Kapitel 1 und bei Thrun steht sie dabei."
  },
  {
    k: 6, n: 9, titel: "Grundidee 1: Odometrie",
    kern: "In unbekanntem Gebiet hängt jede Pose nur an ihrer Vorgängerin.",
    erkl: String.raw`<p>Die blauen Dreiecke sind Posen, die orangen Striche Beschränkungen aus der Odometrie. Es entsteht eine Kette. Jedes Glied ist ein wenig ungenau, deshalb wird das Ende der Kette immer unsicherer.</p>`,
    merk: ["Constraints entstehen durch Odometrie und sind von Natur aus ungenau"]
  },
  {
    k: 6, n: 10, titel: "Grundidee 2: Loop Closure",
    kern: "Kommt der Roboter an einen bekannten Ort zurück, wird aus der Kette ein Ring.",
    erkl: String.raw`<p>Die dunklen Pfeile verbinden die neue Pose direkt mit alten Posen. Jetzt gibt es zwei Wege zur gleichen Stelle, einmal außen herum über die Odometrie und einmal direkt. Stimmen beide nicht überein, weiß man, wie groß der Fehler ist, und kann ihn verteilen.</p><p>Bei Landmarken geht es genauso. Sehen mehrere Posen dieselbe Landmarke, hängen sie über sie zusammen.</p>`,
    merk: ["Loop Closure ermöglicht direkte Constraints zu Posen aus der Vergangenheit", "Bild mit Posen, Beschränkungen und Schleifenerkennung beschriften"]
  },
  {
    k: 6, n: 11, stern: true, titel: "Grundidee 3: Knoten und Kanten",
    kern: "Knoten sind Posen, Kanten sind räumliche Einschränkungen, gesucht ist die Lage mit dem kleinsten Fehler.",
    erkl: String.raw`<p>Ein <strong>Node</strong> ist eine Pose. Eine <strong>Edge</strong> ist ein Spatial Constraint, also die Aussage »Pose B liegt 1 m vor Pose A«. Man unterscheidet Bewegungs- und Messeinschränkungen.</p><p>Graph SLAM baut den Graphen und findet die wahrscheinlichste Konfiguration. Das ist die, bei der der Fehler <em>aller</em> Constraints zusammen minimal ist.</p>`,
    merk: ["Node, Edge und Spatial Constraint definieren", "Zwei Arten: Bewegungs- und Messeinschränkungen", "Definition Graph SLAM in einem Satz"]
  },
  {
    k: 6, n: 12, titel: "Beispiel vor und nach der Optimierung",
    kern: "Dieselben Messungen, nur die Posen wurden verschoben.",
    erkl: String.raw`<p>Links ist die Karte verdreht, die schwarzen Bündel sind Constraints, die stark ziehen. Rechts sind alle Constraints möglichst gut erfüllt und die Gänge stehen im rechten Winkel. Es kamen keine neuen Sensordaten dazu.</p>`,
    merk: ["Bild erklären: Posen = Knoten, Abhängigkeiten = Kanten"]
  },
  {
    k: 6, n: 13, stern: true, titel: "Aufbau: Front-End und Back-End",
    kern: "Das Front-End baut den Graphen, das Back-End löst ihn, und beide helfen einander.",
    erkl: String.raw`<p>Verfolge die Pfeile. Sensordaten gehen ins <strong>Front-End</strong> (Graph Erstellung). Dieses gibt Knoten und Kanten an das <strong>Back-End</strong> (Graph Optimierung). Das Back-End liefert verbesserte Knotenpositionen zurück.</p><p>Der Rückweg ist wichtig. Mit einer konsistenten Karte weiß das Front-End besser, wo es nach Wiedererkennungen suchen muss. Der <strong>Suchraum wird kleiner</strong>.</p>`,
    merk: ["Blockdiagramm mit allen drei Pfeilbeschriftungen zeichnen", "Aufgabe beider Teile", "Nutzen der Rückführung: verkleinert den Suchraum"]
  },
  {
    k: 6, n: 14, stern: true, titel: "Notation",
    kern: "⊕ hängt eine Bewegung an eine Pose an, ⊖ berechnet die Bewegung zwischen zwei Posen.",
    erkl: String.raw`<p>$x_i$ ist die Pose zur Zeit $i$, $z_{ij}$ die Messung zwischen zwei Posen, $u_i$ die Odometrie und $c_i$ ein Loop Closure.</p><p>$\oplus$ ist »von hier aus so weit gehen«. $x_i \oplus z_i \to x_{i+1}$.<br>$\ominus$ ist »wie komme ich von dort nach da?«. $x_i \ominus x_j \to z_{ij}$.</p><p>Wie Addition und Subtraktion, aber mit Drehung. Wer nach links schaut und einen Meter vorwärts geht, landet woanders als jemand, der geradeaus schaut. Darum reicht normales Plus nicht.</p>`,
    merk: ["Alle Symbole", "$\\oplus$ = Komposition, $\\ominus$ = umgekehrte Komposition, mit je einer Formel", "In 2D $SE(2)$, in 3D $SE(3)$"],
    achtung: "K7 F19 schreibt $x_j \\ominus x_i := \\log(x_i^{-1}x_j)$, also mit anderer Reihenfolge. $z_{ij}$ ist üblicherweise $x_i^{-1}x_j$. $SE(n)$ heißt vollständig Spezielle Euklidische Gruppe."
  },
  {
    k: 6, n: 15, stern: true, titel: "Euklidische Gruppe SE(n)",
    kern: "Eine Pose ist eine Matrix, und Aneinanderhängen heißt Matrizen multiplizieren.",
    erkl: String.raw`<p>$$M = \begin{bmatrix} R & t \\ 0 & 1 \end{bmatrix}$$ $R$ ist die Drehung, $t$ die Verschiebung. In 2D ist das eine 3×3-Matrix, in 3D 4×4.</p><p>$\oplus$ ist $M_1 M_2$. $\ominus$ ist Multiplikation mit $M^{-1}$. Die Inverse lautet $M^{-1} = \begin{bmatrix} R^T & -R^Tt \\ 0 & 1\end{bmatrix}$ (eigene Ergänzung).</p><p>In $SE(n)$ passieren Drehung und Verschiebung <strong>gleichzeitig</strong>. In $T(n) \times SO(n)$ behandelt man sie getrennt.</p>`,
    merk: ["Matrix $M$ mit $R \\in SO(n)$ und $t \\in \\mathbb{R}^n$", "$\\oplus$ und $\\ominus$ als Matrixoperation", "Unterschied zu $T(n) \\times SO(n)$", "Zwei Posen in $SE(2)$ mit 90°-Winkeln verknüpfen"]
  },
  {
    k: 6, n: 16, titel: "Lie-Gruppen",
    kern: "Die Tabelle vergleicht, wie viele Zahlen man speichert und wie viele Freiheitsgrade wirklich dahinterstecken.",
    erkl: String.raw`<p>Wichtig sind die Spalten <em>size</em> (gespeicherte Zahlen) und <em>dim</em> (echte Freiheitsgrade).</p><table><thead><tr><th>Gruppe</th><th>Zahlen</th><th>Freiheitsgrade</th></tr></thead><tbody><tr><td>$SO(2)$</td><td>4</td><td>1</td></tr><tr><td>$SE(2)$</td><td>9</td><td>3</td></tr><tr><td>$SO(3)$</td><td>9</td><td>3</td></tr><tr><td>$SE(3)$</td><td>16</td><td>6</td></tr></tbody></table><p>Es gibt mehr Zahlen als Freiheitsgrade, weil Bedingungen wie $R^TR = I$ gelten. Man darf die Einträge also nicht beliebig verändern. Das wird in Kapitel 7 zum Problem für den Optimierer.</p>`,
    merk: ["Freiheitsgrade von $SE(2)$ (3) und $SE(3)$ (6)", "Bedingung $R^TR = I$"]
  },
  {
    k: 6, n: 18, stern: true, titel: "Front-End: der Graph",
    kern: "Kanten kommen aus der Odometrie oder aus einer virtuellen Messung zwischen zwei Posen.",
    erkl: String.raw`<p>Zwei Kantenarten gibt es.</p><ul><li><strong>Odometrie</strong> $x_i \oplus u_i \to x_j$. Verbindet aufeinanderfolgende Posen.</li><li><strong>Virtuelle Beschränkung</strong> $x_i \oplus z_{ij} \to x_j$. Entsteht, wenn zwei Posen dasselbe gesehen haben.</li></ul><p>»Virtuell« heißt sie, weil kein Sensor direkt von Pose zu Pose misst. Man berechnet sie aus dem Vergleich zweier Scans.</p><p>Das Front-End speichert die rohen Beobachtungen und alle Constraints. So kann man später neu bewerten.</p>`,
    merk: ["Graph mit $n$ Knoten $x_{1:n}$ als Basis der globalen Optimierung", "Zwei Kantenarten mit Formeln", "Begriff virtuelle Messung erklären", "Speicherung roher Daten", "Gespeichert werden auch Constraints zwischen Posen und Landmarken (Sensormessungen und Bewegungsinformationen)"]
  },
  {
    k: 6, n: 19, stern: true, titel: "Einschränkung des Hypothesenraums",
    kern: "Man kann nicht alles prüfen, also filtert man Ausreißer und nimmt die wahrscheinlichste Zuordnung.",
    erkl: String.raw`<p>Die Einschränkungen zwischen Posen sind hochdimensional und nichtlinear. Zwei Mittel machen das Problem kleiner. Ausreißer aussortieren und per Maximum Likelihood nur die wahrscheinlichste Assoziation annehmen.</p><p>Dabei gibt es ein Problem. Die Zuordnung bestimmt, welche Kanten existieren, also die <strong>Topologie</strong> des Graphen. Nach der Optimierung liegen die Posen anders, und eine andere Zuordnung kann besser passen. Darum prüft man danach alle Assoziationen neu. Das ist der Vorteil gegenüber dem EKF.</p><p>Damit das starten kann, braucht man eine <strong>initiale Schätzung</strong>, meist aus der Odometrie.</p>`,
    merk: ["Dimension senken: Ausreißer filtern, Maximum-Likelihood-Assoziation", "Problem: Datenassoziation verändert die Graph-Topologie", "Neuevaluierung nach der Optimierung, initiale Schätzung nötig"]
  },
  {
    k: 6, n: 20, titel: "Beispiel: Aufbau des Graphen",
    kern: "Jede neue Kante füllt in der Matrix genau die Felder der beteiligten Variablen.",
    erkl: String.raw`<p>Links wächst der Graph, rechts die Informationsmatrix. Dunkel heißt »hier gibt es eine Beziehung«.</p><ol><li>(a) $x_1$ sieht $m_1$. Dunkel sind die Diagonalfelder von $x_1$ und $m_1$ und die beiden Felder, wo sie sich kreuzen.</li><li>(b) Bewegung von $x_1$ nach $x_2$. Jetzt wird das Feld zwischen $x_1$ und $x_2$ dunkel.</li><li>(c) Nach vier Posen gibt es ein Band entlang der Diagonale (Odometrie) und einzelne Blöcke für gesehene Landmarken.</li></ol><p>Zwischen zwei Landmarken bleibt es weiß. Landmarken messen einander nicht.</p>`,
    merk: ["Zu einem gegebenen Graphen die Matrix schraffieren und umgekehrt", "Zwischen Landmarken nie eine direkte Kante"]
  },
  {
    k: 6, n: 21, titel: "Kanonische Form",
    kern: "Statt Unsicherheit speichert man Information, also das Inverse.",
    erkl: String.raw`<p>Dieselbe Gauß-Verteilung, zwei Schreibweisen.</p><table><thead><tr><th>Momentenform</th><th>Kanonische Form</th></tr></thead><tbody><tr><td>$\mu$ (Mittelwert)</td><td>$\xi = \Sigma^{-1}\mu$</td></tr><tr><td>$\Sigma$ (Kovarianz)</td><td>$\Omega = \Sigma^{-1}$</td></tr></tbody></table><p>Zurück geht es mit $\Sigma = \Omega^{-1}$ und $\mu = \Omega^{-1}\xi$. In 1D mit $\mu = 3$ und $\Sigma = 0{,}5$ ist $\Omega = 2$ und $\xi = 6$.</p><p>Der Vorteil ist, dass neue Information einfach <strong>addiert</strong> wird (eigene Ergänzung).</p>`,
    merk: ["Beide Umrechnungen", "$\\Omega$ symmetrisch, positiv semidefinit (alle Eigenwerte ≥ 0)", "Mahalanobis = quadratische Distanz, gewichtet mit $\\Omega$"]
  },
  {
    k: 6, n: 22, stern: true, titel: "Informationsmatrix Ω",
    kern: "Große Zahl in Ω heißt, wir sind uns über diese Beziehung sehr sicher.",
    erkl: String.raw`<p>$\Omega = \Sigma^{-1}$. Kleine Unsicherheit ergibt große Information. Der Eintrag $\Omega_{ij}$ sagt, wie sicher die Beziehung zwischen Variable $i$ und $j$ ist.</p><p><strong>Sparse</strong> heißt dünn besetzt. Die meisten Posen haben nichts direkt miteinander zu tun, dort steht 0. Mit Nullen muss man nicht rechnen, das macht Graph SLAM effizient. Die Kovarianzmatrix im EKF ist dagegen voll besetzt.</p><p>Im Federbild ist $\Omega$ die Federstärke.</p>`,
    merk: ["Definition und Bedeutung von $\\Omega_{ij}$", "Sparse Struktur: nicht alle Variablen hängen voneinander ab, daher recheneffizient", "$\\Omega$ quantifiziert Constraints und wird während der Optimierung adaptiert"]
  },
  {
    k: 6, n: 23, stern: true, titel: "Schleifenschlusserkennung",
    kern: "Ein Schleifenschluss ist eine starke zusätzliche Kante zwischen weit entfernten Zeitpunkten.",
    erkl: String.raw`<p>$$x_{\text{loop}} \oplus z_{\text{closure}} \to x_{\text{current}}$$</p><p>Er verbindet Posen, die zeitlich weit auseinander, aber räumlich beisammen liegen. Der Fehler $e_{\text{loop}}(x_{\text{loop}}, x_{\text{current}})$ kommt als Summand in die Fehlerfunktion. Weil die Kante zuverlässig ist, zieht sie den ganzen Ring gerade und der angesammelte Fehler sinkt.</p><p>Die Kehrseite (eigene Ergänzung): Ein falscher Schleifenschluss verzieht genauso stark die ganze Karte.</p>`,
    merk: ["Formel der Schleifenschlusskante", "Beitrag $e_{loop}$ zur Fehlerfunktion", "Wirkung: verbindet nicht aufeinanderfolgende Posen, reduziert den kumulativen Fehler", "Ziel: Verfeinerung des Graphen an wiedererkannten Orten"]
  },
  {
    k: 6, n: 24, titel: "Verfahren 1: Low Drift Assumption",
    kern: "Wenn die Drift klein ist, muss man nur in der Nähe nach Wiedererkennungen suchen.",
    erkl: String.raw`<p>Um die aktuelle Pose $n$ zieht man einen Kreis. Nur alte Posen in diesem Kreis sind Kandidaten. Für sie berechnet man die Transformation mit Deskriptoren, zum Beispiel FPFH und RANSAC. Alles außerhalb wird ausgeschlossen.</p><p>Das spart viel Arbeit. Ist die Drift aber größer als der Kreis, findet man den echten Schleifenschluss nicht (eigene Ergänzung).</p>`,
    merk: ["Annahme, Kriterium (euklidische oder Mahalanobis-Distanz) und Ablauf", "Beispiel FPFH und RANSAC"]
  },
  {
    k: 6, n: 25, titel: "Verfahren 2: Visual Place Recognition",
    kern: "Ein neuronales Netz erkennt den Ort am Aussehen, unabhängig von der geschätzten Position.",
    erkl: String.raw`<p>Das Bild zeigt zwei Stufen. <strong>Global</strong> sucht mit einem Merkmal für das ganze Bild schnell die besten Kandidaten. <strong>Lokal</strong> vergleicht dann Bildausschnitte und sortiert die Kandidaten neu (Re-ranking).</p><p>Wie bei der Suche nach einem Foto. Erst grob »Straße mit Bäumen«, dann genau »dieselbe Hausfassade«.</p>`,
    merk: ["Teilgebiet von Deep Learning zur Wiedererkennung von Umgebungen", "Basis Vision Transformer", "Zweistufig: global und lokal"]
  },
  {
    k: 6, n: 26, titel: "Front-End in der Praxis",
    kern: "Echte Systeme hängen viele verschiedene Sensoren als eigene Kanten in denselben Graphen.",
    erkl: String.raw`<p>Die blauen Kreise $x_0, x_1, \dots$ sind Roboterposen. Dazwischen liegen verschiedene Kantentypen (Faktoren).</p><ul><li>orange für IMU</li><li>grün für Lidar-Odometrie</li><li>gelb für GPS, hängt an einer einzelnen Pose</li><li>schwarz für Loop Closure, überspringt viele Posen</li></ul><p>Das ist die Stärke von Graph SLAM. Ein neuer Sensor ist nur eine neue Kantenart.</p>`,
    merk: ["Vier Faktortypen und welche Knoten sie verbinden"]
  },
  {
    k: 6, n: 28, stern: true, titel: "Back-End: das Problem",
    kern: "Finde die Posen, die alle Messungen am besten erklären.",
    erkl: String.raw`<p>$f_{ij}(x_i, x_j)$ beantwortet »welche Messung würde ich erwarten, wenn die Posen so lägen?«. Das Ergebnis ist $\hat z_{ij}$. Die echte Messung ist $z_{ij}$. Man verschiebt die Posen, bis Erwartung und Messung möglichst zusammenpassen.</p><p>Diskussion »Was heißt am besten?« (eigene Antwort): Die Summe der quadrierten, mit $\Omega$ gewichteten Abweichungen ist minimal. Das entspricht der maximalen Likelihood bei Gauß'schem Rauschen.</p>`,
    merk: ["$x$, $z_{ij}$, $\\hat z_{ij} = f_{ij}(x_i, x_j)$ unterscheiden", "Ziel im Wortlaut", "»Am besten« begründen"]
  },
  {
    k: 6, n: 29, stern: true, titel: "Back-End: Fehlerfunktion",
    kern: "Der Fehler ist der Unterschied zwischen gemessener und aktuell geschätzter Transformation.",
    erkl: String.raw`<p>$$e_{ij}(x_i, x_j) = z_{ij}^{-1} \ominus (x_i^{-1} \oplus x_j)$$</p><p>Lies von innen nach außen. $x_i^{-1} \oplus x_j$ ist die relative Lage von $j$ aus Sicht von $i$, laut aktueller Schätzung. $z_{ij}$ ist die gemessene relative Lage. Passen beide perfekt, ist der Fehler 0.</p><p>1D-Beispiel (eigene Ergänzung). $x_i = 2$, $x_j = 5$, gemessen $z_{ij} = 2{,}5$. Geschätzter Abstand 3, Fehler $3 - 2{,}5 = 0{,}5$.</p>`,
    merk: ["Formel und Bedeutung der Klammer", "Ziele: Summe der quadratischen Fehler minimieren, Trajektorie und Karte korrigieren, globale Konsistenz"],
    achtung: "Die Folie mischt $\\ominus$ mit bereits invertierten Größen. Üblich ist $Z_{ij}^{-1}(X_i^{-1}X_j)$, so steht es auch auf K7 F17."
  },
  {
    k: 6, n: 30, stern: true, titel: "Back-End: Optimierung",
    kern: "Gesucht ist x*, das die gewichtete Fehlersumme F(x) minimiert.",
    erkl: String.raw`<p>$$F(x) = \sum e_{ij}^T\,\Omega_{ij}\,e_{ij}$$ $$x^* = \arg\min_x F(x)$$</p><p>Jeder Fehler wird quadriert und mit $\Omega$ gewichtet. Eine sichere Kante mit großem $\Omega$ zählt viel, eine unsichere wenig.</p><p>1D-Beispiel. Fehler $0{,}5$ und $-1$ mit $\Omega = 4$ und $\Omega = 1$ ergeben $F = 4 \cdot 0{,}25 + 1 \cdot 1 = 2$.</p>`,
    merk: ["$F(x)$ und $x^*$ mit allen Symbolen", "Rolle von $\\Omega_{ij}$ als Gewicht", "$F(x)$ für kleine Graphen berechnen", "Knotenpositionen werden unter Berücksichtigung aller Beschränkungen angepasst, das verbessert Kartengenauigkeit und Positionsbestimmung"]
  },
  {
    k: 6, n: 31, stern: true, titel: "Kompletter Pose Graph",
    kern: "Dieses Bild vereint alles: Knoten, Kante, Messung, Unsicherheit und Fehler.",
    erkl: String.raw`<p>So liest du die Skizze.</p><ul><li>Weiße Kreise $x_i$ und $x_j$ sind die <strong>Knoten</strong>.</li><li>Der Punkt in der blauen Ellipse ist die Stelle, wo $x_j$ laut <strong>Messung</strong> $z_{ij}$ sein müsste.</li><li>Die <strong>Ellipse</strong> ist die Unsicherheit, beschrieben durch $\Omega_{ij}$.</li><li>Der Pfeil vom Messpunkt zu $x_j$ ist der <strong>Fehler</strong> $e_{ij}$.</li></ul><p>Die Optimierung verschiebt die Knoten, damit der Fehlerpfeil möglichst kurz wird.</p>`,
    merk: ["Skizze zeichnen und vollständig beschriften (sehr typische Schaubild-Aufgabe)", "Kante = $\\langle z_{ij}, \\Omega_{ij} \\rangle$"]
  },
  {
    k: 6, n: 33, titel: "Model Fitting",
    kern: "Eine Gerade durch Punkte legen ist dasselbe Prinzip wie Posen an Messungen anpassen.",
    erkl: String.raw`<p>Man wählt ein Modell $y = k \cdot x + d$ und dreht an $k$ und $d$, bis die Gerade gut liegt. Bei SLAM sind die Posen die Parameter und die Messungen die Trainingsdaten.</p><p>»So gut wie möglich« (eigene Antwort) heißt, dass eine Fehlerfunktion minimal ist, zum Beispiel der mittlere quadratische Abstand der Punkte zur Geraden.</p>`,
    merk: ["Definition Fitting", "Nötig: Trainingsdaten und ausgewähltes Modell"]
  },
  {
    k: 6, n: 34, stern: true, titel: "Fehlerfunktion (Loss) 1",
    kern: "Der Loss ist eine Zahl dafür, wie schlecht das Modell gerade passt.",
    erkl: String.raw`<p>Je kleiner der Loss, desto besser. Gesucht ist das <strong>globale Minimum</strong>.</p><p>Man kann sich den Loss als Landschaft vorstellen. Bei einem Parameter ist es eine Kurve, bei zwei eine Fläche mit Bergen und Tälern. Ab drei kann man es nicht mehr zeichnen, das Prinzip bleibt aber gleich.</p>`,
    merk: ["Definition Loss", "1 Parameter → Linie, 2 → Ebene, ab 3 nicht mehr geometrisch darstellbar", "Einstellen der Parameter: mit Gradient Descent"],
    achtung: "Mit »Linie« und »Ebene« ist eine Kurve bzw. eine gekrümmte Fläche gemeint."
  },
  {
    k: 6, n: 35, titel: "Fehlerfunktion 2: Beispiel",
    kern: "Jeder Punkt der rechten Kurve ist eine ganze Gerade im linken Bild.",
    erkl: String.raw`<p>Links liegt die Gerade mit $k = 2{,}5$ und $d = 1$ gut in den Daten. Rechts ist für jedes mögliche $k$ der Fehler aufgetragen. Das Tal liegt bei $k = 2{,}5$. Bei $k = 0$ wäre die Gerade waagrecht und der Loss über 8.</p>`,
    merk: ["Zusammenhang der beiden Bilder erklären"]
  },
  {
    k: 6, n: 36, titel: "Gradient Descent",
    kern: "Immer ein kleines Stück bergab gehen, bis es nicht mehr tiefer geht.",
    erkl: String.raw`<p>Du stehst im Nebel auf einem Berg und willst ins Tal. Du spürst nur die Steigung unter den Füßen und gehst gegen sie. $$\theta_{t+1} = \theta_t - \eta\,\nabla_\theta L(\theta_t)$$</p><p>Das Minus ist entscheidend, denn der Gradient zeigt bergauf. $\eta$ ist die Schrittweite. Zu klein dauert ewig, zu groß springt über das Tal.</p><p>Beispiel mit $L = \theta^2$, $\theta_0 = 4$ und $\eta = 0{,}25$. Gradient $2 \cdot 4 = 8$, neuer Wert $4 - 0{,}25 \cdot 8 = 2$.</p>`,
    merk: ["Drei Schritte und Update-Regel mit allen Symbolen", "Einen oder zwei Schritte rechnen", "Wirkung der Lernrate"]
  },
  {
    k: 6, n: 37, titel: "Gradient Descent 2: Beispiel",
    kern: "Rechts sieht man den Weg des Optimierers ins Tal.",
    erkl: String.raw`<p>Die Farbe zeigt den Loss für jede Kombination aus $k$ und $d$. Der schwarze Pfad startet links unten und läuft zum Minimum bei $k = 2{,}5$, $d = 1$. Die Schritte werden kürzer, weil die Fläche zum Tal hin flacher wird und damit der Gradient kleiner.</p>`,
    merk: ["Warum die Schritte immer kleiner werden"]
  },
  {
    k: 6, n: 38, stern: true, titel: "So What in SLAM?",
    kern: "Pose Graph Optimierung ist Gradient Descent, bei dem die Parameter Posen sind.",
    erkl: String.raw`<p>Die Übersetzung vom Geraden-Beispiel lautet so.</p><table><thead><tr><th>Geradenfit</th><th>SLAM</th></tr></thead><tbody><tr><td>Parameter $k, d$</td><td>Transformationen zwischen Knoten</td></tr><tr><td>Datenpunkte</td><td>Messungen</td></tr><tr><td>Abstand zur Geraden</td><td>Widerspruch durch redundante Information</td></tr></tbody></table><p>Ohne <strong>Redundanz</strong> gäbe es keinen Fehler. Eine reine Odometriekette widerspricht sich nie.</p><p>Diskussion »Werden alle Transformationen optimiert?« (eigene Antwort): Nein. Die Posen und damit die Transformationen zwischen ihnen werden angepasst. Die <em>gemessenen</em> Transformationen bleiben fest, und die erste Pose hält man als Anker fest.</p>`,
    merk: ["Optimierte Parameter = Transformationen zwischen Knoten", "Fehler kommt aus redundanter Information", "Schrittweise Anpassung zur Minimierung", "Diskussionsfrage mit Begründung"]
  }
);
