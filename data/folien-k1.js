/* Folienerklärungen Kapitel 1. kern = ein Satz, erkl = HTML, merk = Prüfungswissen, achtung = Folie und Literatur. */
window.FOLIEN = window.FOLIEN || [];
window.FOLIEN.push(
  {
    k: 1, n: 5, titel: "Hintergrund",
    kern: "SLAM heißt, dass der Roboter gleichzeitig seine Position bestimmt und eine Karte baut.",
    erkl: String.raw`<p>SLAM steht für <strong>Simultaneous Localisation and Mapping</strong>. Das Fach führt Probabilistic Robotics weiter und verbindet es mit MVSR (Sensordaten verstehen) und der Robotik-LV ROBL.</p><p>Der Kurs gibt einen Überblick. Später kommt ein Ausblick dazu, wie man den Roboter auf Basis der fertigen Karte regelt.</p>`,
    merk: ["Abkürzung SLAM ausschreiben können"]
  },
  {
    k: 1, n: 6, titel: "Autonomes Robotersystem",
    kern: "Ein autonomer Roboter arbeitet im Kreis aus Wahrnehmen, Karte und Position, Planen und Handeln.",
    erkl: String.raw`<p>Lies das Bild als Kreis und beginne unten links bei der realen Umgebung.</p><ol><li><strong>Sensing</strong> liefert Rohdaten.</li><li><strong>Information Extraction</strong> macht daraus ein Umgebungsmodell, also eine lokale Karte.</li><li><strong>Localization und Map Building</strong> liefert Position und globale Karte. Genau hier sitzt SLAM.</li><li><strong>Cognition und Path Planning</strong> plant mit dem Auftrag (Mission Commands) einen Pfad.</li><li><strong>Path Execution</strong> erzeugt Stellbefehle, <strong>Acting</strong> führt sie aus und verändert die Umgebung.</li></ol><p>Die linke Seite heißt Perception, die rechte Motion Control.</p>`,
    merk: ["Blöcke in der richtigen Reihenfolge beschriften können", "Position von SLAM im Kreislauf zeigen können"]
  },
  {
    k: 1, n: 7, stern: true, titel: "Roboterverhalten als Regelkreis",
    kern: "Der Roboter ist Regler und Teil der Strecke, und seine Umgebung schließt den Regelkreis.",
    erkl: String.raw`<p>Oben (a) siehst du den bekannten Regelkreis. Der Controller berechnet aus Sollwert und Rückführung die Stellgröße, der Prozess reagiert darauf, der Ausgang geht zurück an den Vergleich.</p><p>Unten (b) ist dasselbe Prinzip auf den Roboter übertragen. Sensoren liefern Werte, Perception, Mapping und Planning entscheidet, Aktoren handeln. Die Rückführung ist hier keine Leitung, sondern die <strong>Umgebung</strong>. Der Roboter verändert sie oder seine Lage darin, und die Sensoren messen genau diese Veränderung.</p>`,
    merk: ["Definition sensorbasierte Roboterregelung: Stellgröße wird aus Feedback bzw. Regelabweichung erzeugt", "Roboter = Regler <strong>und</strong> Teil der Strecke", "Umgebung ist Teil des Feedback-Loops: Aktoren wirken auf sie, Sensoren messen die Veränderung", "Beide Regelkreise skizzieren können"]
  },
  {
    k: 1, n: 8, titel: "Mapping und Lokalisierung",
    kern: "Mapping baut die Karte, Lokalisierung findet die eigene Pose auf der Karte.",
    erkl: String.raw`<p>Mapping erstellt aus Sensordaten eine Karte, die die Umgebung repräsentiert. Als Sensoren kommen 2D- und 3D-Laserscanner sowie Tiefen-, IR- und RGB-Kameras in Frage.</p><p>Lokalisierung schätzt die aktuelle Roboterpose auf einer globalen Karte. Beide hängen eng zusammen, weil jede Messung nur mit einer Pose an die richtige Stelle der Karte kommt.</p>`,
    merk: ["Beide Definitionen in je einem Satz", "Pose = Position und Orientierung"]
  },
  {
    k: 1, n: 9, titel: "Bekannte ROS Tools",
    kern: "ROS Navigation bringt Mapping, Lokalisierung und Trajektorienplanung schon mit.",
    erkl: String.raw`<p>Man muss nicht alles selbst schreiben. ROS Navigation ist allgemein gehalten und wird über Parameter wie Footprint und Kinematik an den Roboter angepasst.</p><p>Daneben gibt es Pakete, die schon auf einen bestimmten Roboter abgestimmt sind, zum Beispiel <code>turtlebot3_slam</code>. Die vier Bilder zeigen, wie die Karte beim Fahren wächst.</p>`,
    merk: ["Unterschied zwischen allgemeinem Paket mit Parametern und roboterspezifischem Paket"]
  },
  {
    k: 1, n: 10, titel: "Bekannte Inhalte",
    kern: "Fast alle Blöcke des autonomen Systems kennst du schon, EAR schließt die Lücke bei der Karte.",
    erkl: String.raw`<p>Das ist wieder das Bild von F6. Die blauen Flächen zeigen, welche Lehrveranstaltung welchen Block behandelt hat. MVSR deckt Sensing und Merkmale ab, PROB die Lokalisierung, MSROB aus dem Bachelor die Bewegungsseite.</p>`,
    merk: ["Nur zur Einordnung, wenig Prüfungsstoff"]
  },
  {
    k: 1, n: 12, titel: "Vorab bekannte Umgebungen",
    kern: "In der Fabrik könnte ein digitaler Zwilling die Karte ersetzen, in der Praxis scheitert das oft.",
    erkl: String.raw`<p>Die Idee von Industrie 4.0 ist die virtuelle Inbetriebnahme. Wenn es ein exaktes digitales Modell gibt, dann ist die Karte schon fertig und man bräuchte kein Mapping.</p><p>Dagegen sprechen drei Fragen. Gibt es den Zwilling überhaupt? Stimmt er mit der Realität überein? Bleibt er aktuell? Den Unterschied zwischen Simulation und Realität nennt man <strong>Sim-to-Real-Gap</strong>. Aktuell halten ist teuer.</p>`,
    merk: ["Drei Probleme: vorhanden, akkurat, aktuell", "Begriff Sim-to-Real-Gap"]
  },
  {
    k: 1, n: 13, titel: "Sich ändernde Umgebungen",
    kern: "Serviceroboter müssen damit rechnen, dass sich die Karte zwischen zwei Fahrten ändert.",
    erkl: String.raw`<p>Ein Staubsaugerroboter trifft auf verstellte Möbel. Er darf also weniger über sein Einsatzgebiet annehmen als ein Industrieroboter.</p><p>Wichtig ist der Unterschied zwischen zwei Begriffen. <strong>Sich ändernd</strong> heißt, dass der Sessel morgen woanders steht. <strong>Dynamisch</strong> heißt, dass sich etwas bewegt, während der Roboter misst, zum Beispiel ein Mensch. Diese Unterscheidung brauchst du für die Annahmen auf F28.</p>`,
    merk: ["Sich ändernde ≠ dynamische Umgebung, mit je einem Beispiel"]
  },
  {
    k: 1, n: 14, titel: "Unbekannte Umgebungen",
    kern: "Bei Search and Rescue gibt es vorab keine brauchbare Karte, der Roboter muss sie selbst bauen.",
    erkl: String.raw`<p>Nach einem Unglück sind Gebäude teilweise zerstört, alte Pläne stimmen nicht mehr. Das Ziel ist hier die Karte selbst. Rettungskräfte sollen wissen, was sie erwartet.</p><p>Getestet wird das bei Wettbewerben unter »realitätsnahen« Bedingungen.</p>`,
    merk: ["Ziel: Karte für Rettungskräfte", "Wettbewerbe: DARPA Subterranean Challenge, Austrian Alpine Robotic Trials, ENRICH Robotics Hackathon"]
  },
  {
    k: 1, n: 15, titel: "Anwendungen an der FHTW",
    kern: "Drei FH-Roboter zeigen drei Kartenarten für drei Aufgaben.",
    erkl: String.raw`<p>Links die 2D-Karte des MiR100 in der Digital Factory. In der Mitte die 3D-Karte des Rettungsroboters Sieglinde im AKW Zwentendorf, die Farbe codiert die Höhe. Rechts die große Außenkarte des Logistikroboters ODIN am Campus.</p>`,
    merk: ["Beispiel je Anwendungsgebiet nennen können"]
  },
  {
    k: 1, n: 17, titel: "Notation",
    kern: "Drei Buchstaben ziehen sich durch das ganze Fach: x ist der Zustand, u der Befehl, z die Messung.",
    erkl: String.raw`<p>$x_t = [x, y, \theta]$ sagt, <em>wo</em> der Roboter ist und wohin er schaut.</p><p>$u_t = [v_t, \omega_t]$ sagt, <em>was</em> er tun soll, also wie schnell er fährt und dreht.</p><p>$z_t$ sagt, was er <em>sieht</em>. Eine Landmarke kann man auf zwei Arten angeben. In Weltkoordinaten als $[l_x, l_y, l_s]$ oder relativ zum Roboter als $[l_r, l_b, l_s]$. Range $l_r$ ist der Abstand, Bearing $l_b$ der Winkel. Die Signatur $l_s$ sagt, welche Landmarke es ist.</p><p>Umrechnen von relativ zu Welt geht mit $l_x = x + l_r\cos(\theta + l_b)$ und $l_y = y + l_r\sin(\theta + l_b)$ (eigene Ergänzung, kommt in Kapitel 3 im Algorithmus vor).</p>`,
    merk: ["Alle Symbole mit Bedeutung und Komponenten", "Range = Abstand, Bearing = Winkel relativ zur Blickrichtung", "Landmarke zwischen Welt und Polar umrechnen"],
    achtung: "Die Folie verwendet $z_t$ für beide Darstellungen. Achte darauf, welche gemeint ist. Ein Sensor misst range und bearing."
  },
  {
    k: 1, n: 18, stern: true, titel: "Schwierigkeiten 1: Größen und Fehlerquelle",
    kern: "Der Roboter wechselt ständig zwischen Schätzen der Bewegung und Korrigieren durch Messung.",
    erkl: String.raw`<p>Alles passiert in Zeitschritten $t$. Verfolge das Bild im Kreis.</p><ol><li>Aus dem State $x_t$ und dem Control $u_t$ wird die Zustandsänderung <strong>geschätzt</strong>.</li><li>Dabei entsteht der Fehler. Das Transition Model beschreibt die echte Bewegung nur ungefähr, zum Beispiel wegen Schlupf.</li><li>Ein Measurement $z_t$ <strong>korrigiert</strong> die Schätzung.</li></ol><p>Die Frage »Was verursacht Fehler?« beantwortet die rote Box im Bild, nämlich das Transition Model.</p>`,
    merk: ["State, Measurement, Control, State-Transition $p(x_t \\mid u_t, x_{t-1})$ definieren", "Fehlerquelle = Transition Model", "Schaubild mit Schätzung und Korrektur beschriften können"]
  },
  {
    k: 1, n: 19, stern: true, titel: "Schwierigkeiten 2: aufintegrierender Fehler",
    kern: "Bei mobilen Robotern summiert sich der Fehler, beim Industriearm nicht.",
    erkl: String.raw`<p>Stell dir vor, du gehst mit geschlossenen Augen und zählst Schritte. Jeder kleine Irrtum bleibt erhalten und der nächste kommt dazu. Genau das passiert bei Odometrie. Die neue Pose baut auf der alten auf.</p><p>Ein Industrieroboter hat Absolutencoder. Er liest jeden Gelenkwinkel direkt ab, egal was vorher war. Sein Fehler wächst nicht mit der Zeit.</p><p>Deshalb gilt der Merksatz: Sobald sich der mobile Roboter einmal bewegt hat, gibt es <strong>keinen Ground Truth</strong> mehr.</p>`,
    merk: ["Mobile Robotik: zeitdiskret aufintegrierender Fehler", "Industrierobotik: Absolutencoder, Schätzung unabhängig von früheren Zeitpunkten", "Kein Ground Truth nach der ersten Bewegung"]
  },
  {
    k: 1, n: 20, titel: "Schwierigkeiten 3: Lösung mit Wahrscheinlichkeiten",
    kern: "Weil Motion Models driften, rechnet man mit Unsicherheiten und korrigiert laufend.",
    erkl: String.raw`<p>Statt »ich bin genau hier« sagt der Roboter »ich bin wahrscheinlich hier, plus minus so viel«. Das ist die Idee von Probabilistic Robotics.</p><p>Dafür braucht er drei Bausteine. Das <strong>Motion-Model</strong> sagt die Bewegung voraus. Das <strong>Sensor-Model</strong> sagt, wie glaubwürdig eine Messung ist. Der <strong>Filter</strong> verbindet beide im Wechsel von Prediction und Update.</p>`,
    merk: ["Drei Bausteine: Motion-Model, Sensor-Model, Filter", "Drift = Aufintegration des Fehlers über die Zeit"]
  },
  {
    k: 1, n: 21, stern: true, titel: "Chicken and Egg",
    kern: "Für die Karte braucht man die Pose, für die Pose braucht man die Karte, und am Anfang fehlt beides.",
    erkl: String.raw`<p><strong>Lokalisierung</strong> sucht die Pose in einer bekannten Karte. Sie braucht also die Karte.</p><p><strong>Posenbasiertes Mapping</strong> fügt mehrere Messungen zusammen. Es braucht also die Pose jeder Messung.</p><p>Das Bild zeigt, warum das wichtig ist. Oben sind Scans mit falschen Posen übereinander gelegt, das Ergebnis ist Chaos. Unten stimmen die Posen und es entsteht ein klarer Grundriss.</p><p>Bei SLAM fehlt beides. Das ist das Henne-Ei-Problem.</p>`,
    merk: ["Beide Definitionen mit dem Zusatz, was jeweils benötigt wird", "Warum SLAM ein Chicken-and-Egg-Problem ist"]
  },
  {
    k: 1, n: 22, titel: "Lösung?",
    kern: "Man schätzt Pose und Karte gemeinsam, indem die Karte Teil des States wird.",
    erkl: String.raw`<p>Wenn beides voneinander abhängt, dann schätzt man es zusammen. Der State enthält dann nicht nur $(x, y, \theta)$, sondern auch die Landmarken. Gesucht ist die A-Posteriori-Verteilung über aktuelle Pose <strong>und</strong> Karte.</p><p>»Funktioniert das so einfach?« ist die Überleitung. Im Prinzip ja, das ist EKF-SLAM in Kapitel 3. Schwierig wird es bei großen Karten, nichtlinearen Modellen und unbekannter Zuordnung (eigene Ergänzung).</p>`,
    merk: ["Grundidee in einem Satz: Karte mit in den State aufnehmen"]
  },
  {
    k: 1, n: 23, titel: "So What: wichtige Aspekte",
    kern: "SLAM ist nicht nur ein Algorithmus, sondern eine ganze Kette der Datenverarbeitung.",
    erkl: String.raw`<p>Vier Dinge entscheiden, ob SLAM in der Praxis läuft. Man muss Landmarken finden, sie wiedererkennen, mehrfach Gesehenes zusammenführen und dabei schnell genug sein. Das Rufzeichen bei der Geschwindigkeit steht dort, weil der Roboter weiterfährt, während gerechnet wird.</p>`,
    merk: ["Vier Aspekte: Landmarkenerkennung (Feature Extraction), Korrespondenz (Feature Matching), Fusionierung redundanter Informationen (Occupancy Grid Mapping), Verarbeitungsgeschwindigkeit"]
  },
  {
    k: 1, n: 24, titel: "Vorgehen in der LV",
    kern: "Das ist der rote Faden durch alle Kapitel.",
    erkl: String.raw`<p>Zuerst Karten (Kapitel 2), dann filterbasiertes SLAM mit bekannter Zuordnung (EKF BK, Kapitel 3), dann mit unbekannter Zuordnung (EKF UK und MHT, Kapitel 5) und schließlich GraphSLAM und aktuelle Verfahren (Kapitel 6 bis 8).</p>`,
    merk: ["BK = bekannte Korrespondenzen, UK = unbekannte Korrespondenzen"]
  },
  {
    k: 1, n: 26, titel: "Online SLAM und Full SLAM",
    kern: "Online SLAM schätzt nur die aktuelle Pose, Full SLAM den ganzen gefahrenen Weg.",
    erkl: String.raw`<p>Beide schätzen die Karte. Der Unterschied liegt bei den Posen.</p><p><strong>Online</strong> fragt nur »wo bin ich jetzt?«. Alte Posen sind abgehakt und werden nicht mehr verbessert.</p><p><strong>Full</strong> fragt »wo war ich die ganze Zeit?«. Lernt der Roboter später etwas Neues, dann kann er auch frühere Posen korrigieren. Das kostet mehr Rechenleistung und ist erst durch aktuelle Verfahren der linearen Algebra möglich.</p>`,
    merk: ["Tabelle Online gegen Full: Karte, Posen, Korrektur", "Formeln: $p(x_t, m \\mid z_{1:t}, u_{1:t})$ gegen $p(x_{1:t}, m \\mid z_{1:t}, u_{1:t})$ (nach Thrun)"]
  },
  {
    k: 1, n: 27, stern: true, titel: "Online vs. Full SLAM als Graph",
    kern: "Im Bild ist nur der graue Bereich anders, denn grau umrandet ist, was geschätzt wird.",
    erkl: String.raw`<p>Die Kreise sind Größen. Weiße Kreise ($x$ und $m$) sind unbekannt, graue Kreise ($u$ und $z$) sind bekannt. Ein Pfeil heißt »beeinflusst«.</p><p>Die Pfeile sind in beiden Bildern gleich. $x_{t-1}$ und $u_t$ bestimmen $x_t$, die Pose und die Karte bestimmen die Messung $z_t$.</p><p>Links ist nur $x_{t+1}$ und $m$ hinterlegt, das ist <strong>Online</strong>. Rechts sind alle $x$ und $m$ hinterlegt, das ist <strong>Full</strong>.</p>`,
    merk: ["Graph aus dem Kopf zeichnen: $x$-Kette, $u$ zeigt auf $x$, $x$ und $m$ zeigen auf $z$", "Den hinterlegten Bereich für Online und Full richtig markieren", "Bekannte und gesuchte Größen unterscheiden"]
  },
  {
    k: 1, n: 28, stern: true, titel: "Annahmen",
    kern: "SLAM braucht zwei Vereinfachungen: Die Welt steht still, und die Zukunft hängt nur vom Jetzt ab.",
    erkl: String.raw`<p><strong>Static World Assumption.</strong> Kennst du die Karte, dann verraten dir frühere Messungen nichts Zusätzliches über die aktuelle. $$p(z_t \mid z_1, \dots, z_{t-1}, m) = p(z_t \mid m)$$ Das stimmt nur, wenn sich nichts bewegt. Läuft ein Mensch durchs Bild, hängen aufeinanderfolgende Messungen zusammen. Dafür braucht es Semantic SLAM.</p><p><strong>Markov Assumption.</strong> Für den nächsten Zustand zählt nur der aktuelle, nicht der Weg dorthin. $$P(x_t \mid x_{t-1}, x_{t-2}, \dots, x_1) = P(x_t \mid x_{t-1})$$ Wie beim Schach. Für den nächsten Zug reicht die aktuelle Stellung (eigenes Beispiel).</p>`,
    merk: ["Beide Namen, beide Formeln, je ein erklärender Satz", "Static World gilt in statischen Umgebungen, dynamische Szenen erst mit Semantic SLAM lösbar"]
  },
  {
    k: 1, n: 29, titel: "Motion Models 1: linearisiert",
    kern: "Das einfache Modell tut so, als würde der Roboter erst gerade fahren und dann drehen.",
    erkl: String.raw`<p>Das Motion Model $p(x_t \mid u_t, x_{t-1})$ sagt, wie wahrscheinlich ein neuer Zustand ist. Die Basis ist die Kinematik.</p><p>Vereinfacht rechnet man mit der alten Blickrichtung. $$x_t = x_{t-1} + v\cos(\theta_{t-1})\Delta t$$ $$y_t = y_{t-1} + v\sin(\theta_{t-1})\Delta t$$ $$\theta_t = \theta_{t-1} + \omega\,\Delta t$$ Bei kleinen Zeitschritten ist der Fehler gering. Bei großen Schritten und starker Drehung wird er deutlich.</p>`,
    merk: ["Drei Gleichungen auswendig oder am Zettel", "Einen Schritt mit einfachen Winkeln rechnen können"]
  },
  {
    k: 1, n: 30, titel: "Motion Models 2: nicht linearisiert",
    kern: "Das genaue Modell rechnet mit dem Kreisbogen, den der Roboter wirklich fährt.",
    erkl: String.raw`<p>Fährt und dreht der Roboter gleichzeitig, dann fährt er einen Kreisbogen mit Radius $r = v/\omega$. $$x_t = x_{t-1} - \tfrac{v}{\omega}\sin\theta + \tfrac{v}{\omega}\sin(\theta + \omega\Delta t)$$ $$y_t = y_{t-1} + \tfrac{v}{\omega}\cos\theta - \tfrac{v}{\omega}\cos(\theta + \omega\Delta t)$$ $$\theta_t = \theta_{t-1} + \omega\,\Delta t$$ Merkhilfe: Bei $x$ steht Sinus mit Minus zuerst, bei $y$ Kosinus mit Plus zuerst (eigene Ergänzung). Für $\omega = 0$ geht die Formel nicht, dann gilt das gerade Modell.</p>`,
    merk: ["Formeln erkennen und einsetzen", "Unterschied zu F29: Bogen statt Gerade"],
    achtung: "In der ersten Zeile steht auf der Folie »+ −«, das ist ein Minus. In der zweiten steht einmal $w$ statt $\\omega$."
  },
  {
    k: 1, n: 31, stern: true, titel: "Motion Models 3: Verteilung nach der Fahrt",
    kern: "Nach einer Fahrt ist die mögliche Position keine Ellipse, sondern gekrümmt wie eine Banane.",
    erkl: String.raw`<p>Die graue Linie ist der befohlene Weg. Die dunkle Wolke zeigt, wo der Roboter danach wahrscheinlich ist.</p><p>Warum gekrümmt? Der <strong>Winkelfehler</strong> am Anfang wirkt sich über die ganze Strecke aus. Schaut der Roboter ein wenig zu weit links, landet er am Ende weit links, aber im gleichen Abstand vom Start. So entsteht ein Bogen.</p><p>In (b) fährt er mit mehreren Kurven. Die Wolke wird breiter und verschwommener, weil sich mehr Fehler ansammeln.</p><p>Das ist wichtig für Kapitel 3. Eine Banane ist keine Gauß-Verteilung, deshalb passt der einfache Kalman Filter nicht.</p>`,
    merk: ["Verteilung skizzieren und erklären", "Grund: Winkelfehler, Nichtlinearität", "Folgerung: A-Posteriori ist nicht Gauß-förmig"]
  },
  {
    k: 1, n: 32, stern: true, titel: "Filter-based SLAM",
    kern: "EKF-Lokalisierung wird zu SLAM, wenn die Landmarkenpositionen mit im State stehen.",
    erkl: String.raw`<p>Eine Landmarke ist $l_n = (x_n, y_n, s_n)$, also Position und Signatur.</p><p>Die vier Bilder erzählen eine Geschichte. In (a) bis (c) fährt der Roboter nach rechts und wieder zurück. Seine Unsicherheit wächst, und die Ellipsen der neuen Landmarken werden größer. In (d) sieht er eine <strong>alte, gut bekannte Landmarke</strong> wieder. Schlagartig schrumpfen alle Ellipsen, auch die der anderen Landmarken.</p><p>Das klappt, weil alle Größen im State miteinander korreliert sind.</p>`,
    merk: ["Zwei Kernpunkte: Erweiterung der EKF-Lokalisierung, Landmarken im State", "Format der Landmarke", "Bild erklären: Wiedersehen senkt alle Unsicherheiten"]
  },
  {
    k: 1, n: 33, titel: "Graph-based SLAM",
    kern: "SLAM als Netz aus Knoten und Federn, gesucht ist die entspannteste Lage.",
    erkl: String.raw`<p><strong>Nodes</strong> sind Roboter- und Landmarkenposen. <strong>Edges</strong> sind Odometrie oder Messungen.</p><p>Stell dir jede Kante als Feder vor. Sie will die beiden Knoten im gemessenen Abstand halten. Widersprechen sich Messungen, sind Federn gespannt. Die Optimierung verschiebt die Knoten, bis die Gesamtspannung am kleinsten ist.</p><p><strong>Graph Construction</strong> baut das Netz aus Sensordaten, <strong>Graph Optimisation</strong> findet die wahrscheinlichste Lage.</p>`,
    merk: ["Bedeutung von Nodes und Edges", "Zwei Schritte: Construction und Optimisation", "Federmodell als Erklärung"]
  },
  {
    k: 1, n: 34, stern: true, titel: "Eigenschaften von Graph-based SLAM",
    kern: "Erkennt der Roboter einen Ort wieder, kann er die ganze Schleife rückwirkend geradeziehen.",
    erkl: String.raw`<p><strong>Loop Closure</strong> ist das Wiedererkennen von bereits bekannten Posen. Der Graph bekommt dann eine Kante, die Anfang und Ende der Schleife verbindet. Der angesammelte Fehler verteilt sich auf alle Posen dazwischen. Im Bild sieht man links die verdrehte Karte und rechts dieselbe Karte nach der Optimierung.</p><p>Der Preis ist hoher Rechenaufwand, weil sehr viele Posen gleichzeitig verschoben werden.</p><p>Diskussion »Graph Optimierung == Full SLAM?« (eigene Antwort): Im Wesentlichen ja. Es werden alle vergangenen Posen korrigiert, also das Full-SLAM-Problem gelöst.</p>`,
    merk: ["Hoher Rechenaufwand, hochdimensionales Error-Minimierungsproblem", "Definition Loop Closure und Wirkung", "Bezug zu Full SLAM begründen"]
  },
  {
    k: 1, n: 35, titel: "Loop Closure im Vergleich",
    kern: "Ohne Loop Closure bleibt der Fehler aus dem langen Gang für immer in der Karte.",
    erkl: String.raw`<p>Hier liegen zwei Karten übereinander. Der bunte 3D-SLAM hat Loop Closure, sein Rundgang schließt sich. Der graue 2D-SLAM hat keine, seine Gänge passen nicht zusammen.</p><p>Lange gerade Gänge sind besonders schwierig. Alle Wände sehen gleich aus, und der Roboter merkt kaum, wie weit er gefahren ist.</p>`,
    merk: ["Erklären, warum gerade Gänge Drift begünstigen"]
  },
  {
    k: 1, n: 36, titel: "Semantic SLAM",
    kern: "Ein neuronales Netz erkennt Menschen und wirft ihre Bildpunkte weg, bevor SLAM rechnet.",
    erkl: String.raw`<p>Folge den Pfeilen. Aus dem RGB-Bild segmentiert SegNet die Personen. Parallel werden ORB-Merkmale gesucht und auf Bewegung geprüft (Moving consistency check). Merkmale auf bewegten Objekten fallen als Ausreißer weg. Mit dem Rest laufen Visual Odometry und die semantische Octree-Karte.</p><p>So wird die Static World Assumption gerettet, obwohl sich Menschen bewegen.</p>`,
    merk: ["Idee in zwei Sätzen, Details folgen in Kapitel 7"]
  }
);
