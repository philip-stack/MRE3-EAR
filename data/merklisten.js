/* Automatisch erzeugt aus skript/k*.html mit node tools/build-merklisten.js. Nicht von Hand bearbeiten. */
window.MERKLISTEN = [
 {
  "id": "m1-kernaussagen-zur-sensorbasierten-roboter",
  "k": 1,
  "titel": "Kernaussagen zur sensorbasierten Roboterregelung",
  "anzahl": 3,
  "folie": "F7",
  "stern": true,
  "datei": "k1-slam-grundlagen.html",
  "anker": "verhalten",
  "items": [
   "Bekannt aus der Regelungstechnik. Die Stellgröße wird basierend auf Feedback bzw. Regelabweichung generiert (a).",
   "Anwendung auf Roboterverhalten. Der Roboter ist Regler und Teil der Strecke (b).",
   "Die Roboterumgebung ist Teil des Feedback-Loops. Aktoren interagieren mit der Umgebung des Roboters, Sensoren messen die Veränderung des Roboterzustands."
  ]
 },
 {
  "id": "m1-einsatzumgebungen-fuer-slam",
  "k": 1,
  "titel": "Einsatzumgebungen für SLAM",
  "anzahl": 3,
  "folie": "F12–F14",
  "stern": false,
  "datei": "k1-slam-grundlagen.html",
  "anker": "anwendungen",
  "items": [
   "Vorab bekannte Umgebungen (Industrie 4.0, digitaler Zwilling)",
   "Sich ändernde Umgebungen (Servicerobotik)",
   "Unkooperative bzw. unbekannte Umgebungen (Search and Rescue)"
  ]
 },
 {
  "id": "m1-probleme-des-ansatzes-mit-digitalem-zwil",
  "k": 1,
  "titel": "Probleme des Ansatzes mit digitalem Zwilling",
  "anzahl": 3,
  "folie": "F12",
  "stern": false,
  "datei": "k1-slam-grundlagen.html",
  "anker": "bekannte-umgebung",
  "items": [
   "Ist ein digitaler Zwilling vorhanden?",
   "Ist der digitale Zwilling akkurat? (Sim-to-Real-Gap)",
   "Ist die Simulation aktuell? (Aktuell halten ist teuer.)"
  ]
 },
 {
  "id": "m1-wettbewerbe-zur-evaluierung-von-search-a",
  "k": 1,
  "titel": "Wettbewerbe zur Evaluierung von Search and Rescue",
  "anzahl": 3,
  "folie": "F14",
  "stern": false,
  "datei": "k1-slam-grundlagen.html",
  "anker": "unbekannte-umgebung",
  "items": [
   "DARPA Subterranean Challenge",
   "Austrian Alpine Robotic Trials",
   "ENRICH Robotics Hackathon"
  ]
 },
 {
  "id": "m1-zeit-diskrete-groessen",
  "k": 1,
  "titel": "Zeit-diskrete Größen",
  "anzahl": 4,
  "folie": "F18",
  "stern": true,
  "datei": "k1-slam-grundlagen.html",
  "anker": "schwierigkeiten1",
  "items": [
   "<strong>State</strong> $x_t$ bzw. $\\mu_x$ beschreibt den Roboterzustand.",
   "<strong>Measurement (Observation)</strong> $z_t$ sind die vom Roboter wahrgenommenen Größen.",
   "<strong>Control</strong> $u_t$ ist die Stellgröße des Roboters (Geschwindigkeitsvektor).",
   "<strong>State-Transition</strong> $p(x_t \\mid u_t, x_{t-1})$ ist der Übergang von einem State-Control-Paar zum Folgezustand."
  ]
 },
 {
  "id": "m1-bausteine-einer-loesung-dieser-problemat",
  "k": 1,
  "titel": "Bausteine einer Lösung dieser Problematik",
  "anzahl": 3,
  "folie": "F20",
  "stern": false,
  "datei": "k1-slam-grundlagen.html",
  "anker": "schwierigkeiten3",
  "items": [
   "Motion-Model $p(x_t \\mid u_t, x_{t-1})$ (BMR5)",
   "Sensor-Model (MRE2)",
   "Filter mit Prediction ↔ Update (MRE2 und MRE3)"
  ]
 },
 {
  "id": "m1-wichtige-slam-aspekte",
  "k": 1,
  "titel": "Wichtige SLAM-Aspekte",
  "anzahl": 4,
  "folie": "F23",
  "stern": false,
  "datei": "k1-slam-grundlagen.html",
  "anker": "sowhat",
  "items": [
   "Landmarkenerkennung (Feature Extraction)",
   "Korrespondenz (Feature Matching)",
   "Fusionierung redundanter Informationen (Occupancy Grid Mapping)",
   "Verarbeitungsgeschwindigkeit (!)"
  ]
 },
 {
  "id": "m1-online-slam",
  "k": 1,
  "titel": "Online SLAM",
  "anzahl": 3,
  "folie": "F26",
  "stern": false,
  "datei": "k1-slam-grundlagen.html",
  "anker": "definitionen",
  "items": [
   "Schätzung der Karte",
   "Schätzung der A-Posteriori-Verteilung über die aktuelle Pose",
   "Keine Korrektur vorhergehender Posen"
  ]
 },
 {
  "id": "m1-full-slam",
  "k": 1,
  "titel": "Full SLAM",
  "anzahl": 4,
  "folie": "F26",
  "stern": false,
  "datei": "k1-slam-grundlagen.html",
  "anker": "definitionen",
  "items": [
   "Schätzung der Karte",
   "Schätzung der A-Posteriori-Verteilung über die aktuelle und alle vergangenen Posen",
   "Rekursive Korrektur vorhergehender Posen",
   "Die Berechnung der A-Posteriori-Verteilung über alle vergangenen Posen ist erst durch aktuelle Verfahren der linearen Algebra möglich."
  ]
 },
 {
  "id": "m1-annahmen-der-slam-loesungsansaetze",
  "k": 1,
  "titel": "Annahmen der SLAM-Lösungsansätze",
  "anzahl": 2,
  "folie": "F28",
  "stern": true,
  "datei": "k1-slam-grundlagen.html",
  "anker": "annahmen",
  "items": [
   "Static World Assumption. Vorhergehende Messungen zu allen Zeitpunkten sind voneinander unabhängig, $p(z_t \\mid z_1, \\dots, z_{t-1}, m) = p(z_t \\mid m)$.",
   "Markov Assumption. Zukünftige Zustände sind lediglich vom aktuellen Zustand abhängig, $P(x_t \\mid x_{t-1}, x_{t-2}, \\dots, x_1) = P(x_t \\mid x_{t-1})$."
  ]
 },
 {
  "id": "m1-bestandteile-von-graph-based-slam",
  "k": 1,
  "titel": "Bestandteile von Graph-based SLAM",
  "anzahl": 4,
  "folie": "F33",
  "stern": false,
  "datei": "k1-slam-grundlagen.html",
  "anker": "graph-slam",
  "items": [
   "Nodes → Roboter- und Landmarkenposen",
   "Edges → Repräsentationen von Odometrie oder Messungen",
   "Graph Construction → Erstellung des Graphen basierend auf Sensordaten",
   "Graph Optimisation → Finden der wahrscheinlichsten Graph-Konfiguration"
  ]
 },
 {
  "id": "m1-eigenschaften-von-graph-based-slam",
  "k": 1,
  "titel": "Eigenschaften von Graph-based SLAM",
  "anzahl": 2,
  "folie": "F34",
  "stern": true,
  "datei": "k1-slam-grundlagen.html",
  "anker": "graph-eigenschaften",
  "items": [
   "Graph Optimisation hat einen hohen Rechenaufwand (hochdimensionales Error-Minimierungsproblem).",
   "Loop Closure. Bereits bekannte Posen werden »wiedererkannt«. Schleifen im gefahrenen Pfad werden bei der Optimierung mit in Betracht gezogen."
  ]
 },
 {
  "id": "m2-beispiele-fuer-slam-systeme-und-ihre-dat",
  "k": 2,
  "titel": "Beispiele für SLAM-Systeme und ihre Datenquellen",
  "anzahl": 4,
  "folie": "F6",
  "stern": false,
  "datei": "k2-mapping.html",
  "anker": "datenquellen",
  "items": [
   "SLAM Toolbox, 2D SLAM aus Odometrie und 2D-Laserscan",
   "LIO-SAM, 3D SLAM aus IMU und 3D-Laserscan",
   "NVBlox, 3D SLAM aus visueller Odometrie und Tiefenkamera",
   "LVI-SAM, 3D SLAM aus IMU, 3D-Laserscan und RGB-Kamera"
  ]
 },
 {
  "id": "m2-beim-mapping-zu-beachten",
  "k": 2,
  "titel": "Beim Mapping zu beachten",
  "anzahl": 4,
  "folie": "F7",
  "stern": true,
  "datei": "k2-mapping.html",
  "anker": "kartenmanipulation",
  "items": [
   "Kartengröße",
   "Messrauschen",
   "Mehrdeutigkeiten in der Umgebung",
   "Schleifen"
  ]
 },
 {
  "id": "m2-grundlegende-kartenformate",
  "k": 2,
  "titel": "Grundlegende Kartenformate",
  "anzahl": 4,
  "folie": "F8–F9",
  "stern": true,
  "datei": "k2-mapping.html",
  "anker": "formate-2",
  "items": [
   "Liste an Landmarken (2D/3D)",
   "Occupancy Grid (2D Pixel, 3D Voxel)",
   "Point Cloud (3D)",
   "Mesh (3D)"
  ]
 },
 {
  "id": "m2-schritte-der-posenbasierten-point-cloud-",
  "k": 2,
  "titel": "Schritte der posenbasierten Point Cloud Fusion",
  "anzahl": 3,
  "folie": "F11",
  "stern": false,
  "datei": "k2-mapping.html",
  "anker": "fusion",
  "items": [
   "Einlesen der Point Cloud",
   "Transformation in ein gemeinsames Koordinatensystem",
   "Integration in die Karte"
  ]
 },
 {
  "id": "m2-radiance-fields-als-mapping",
  "k": 2,
  "titel": "Radiance Fields als Mapping",
  "anzahl": 3,
  "folie": "F16",
  "stern": false,
  "datei": "k2-mapping.html",
  "anker": "radiance",
  "items": [
   "Trainingsdaten = Messungen + Posen",
   "Modelltraining = Mappingvorgang",
   "Inference = »Auslesen« der statischen Karte"
  ]
 },
 {
  "id": "m2-eigenschaften-von-occupancy-grid-mapping",
  "k": 2,
  "titel": "Eigenschaften von Occupancy Grid Mapping",
  "anzahl": 4,
  "folie": "F19",
  "stern": true,
  "datei": "k2-mapping.html",
  "anker": "ogm-idee",
  "items": [
   "Mapping mit bekannten Posen. Ziel ist die probabilistische Fusion (redundanter) Messungen zu einer Karte.",
   "Basiert auf dem binären Bayes Filter.",
   "Schätzt die A-Posteriori-Verteilung über die Karte $p(m \\mid z_{1:t}, x_{1:t})$.",
   "Konvergiert nach wenigen Updates zu einem annähernd binären Occupancy Grid."
  ]
 },
 {
  "id": "m2-rueckgabewerte-des-inverse-measurement-m",
  "k": 2,
  "titel": "Rückgabewerte des Inverse Measurement Models",
  "anzahl": 3,
  "folie": "F23–F24",
  "stern": true,
  "datei": "k2-mapping.html",
  "anker": "irsm-bild",
  "items": [
   "Belegtes Feld (Hindernis) $l_{occ} > l_0$",
   "Freies, befahrbares Feld $l_{free} < l_0$",
   "Ungesehenes Feld $l_0$"
  ]
 },
 {
  "id": "m3-drei-grundregeln-der-wahrscheinlichkeits",
  "k": 3,
  "titel": "Drei Grundregeln der Wahrscheinlichkeitsrechnung",
  "anzahl": 3,
  "folie": "F8",
  "stern": false,
  "datei": "k3-ekf-slam-bk.html",
  "anker": "wahrscheinlichkeit",
  "items": [
   "Law of total Probability $P(A) = \\sum_n P(A \\cap B_n)$",
   "Conditional Probability $P(A \\mid B) = \\dfrac{P(A \\cap B)}{P(B)}$",
   "Bayes' Theorem $P(A \\mid B) = \\dfrac{P(B \\mid A)\\,P(A)}{P(B)}$"
  ]
 },
 {
  "id": "m3-schritte-des-bayes-filters",
  "k": 3,
  "titel": "Schritte des Bayes Filters",
  "anzahl": 2,
  "folie": "F9–F10",
  "stern": false,
  "datei": "k3-ekf-slam-bk.html",
  "anker": "bayes",
  "items": [
   "Schätzung (Prediction) des neuen Zustands aus Control und vorheriger Schätzung",
   "Korrektur der Schätzung durch wahrgenommene Measurements"
  ]
 },
 {
  "id": "m3-annahmen-des-kalman-filters",
  "k": 3,
  "titel": "Annahmen des Kalman Filters",
  "anzahl": 3,
  "folie": "F12",
  "stern": true,
  "datei": "k3-ekf-slam-bk.html",
  "anker": "kf-annahmen",
  "items": [
   "Die Zustandsänderung $p(x_t \\mid u_t, x_{t-1})$ ist eine lineare Funktion plus Gauß'schem Fehler.",
   "Die Messungswahrscheinlichkeit $p(z_t \\mid x_t)$ ist eine lineare Funktion plus Gauß'schem Fehler.",
   "Der Belief zum Startzeitpunkt $bel(x_0)$ ist normalverteilt und durch Mittelwert $\\mu_0$ und Kovarianz $\\Sigma_0$ darstellbar."
  ]
 },
 {
  "id": "m3-probleme-des-kalman-filters",
  "k": 3,
  "titel": "Probleme des Kalman Filters",
  "anzahl": 2,
  "folie": "F17",
  "stern": true,
  "datei": "k3-ekf-slam-bk.html",
  "anker": "kf-probleme",
  "items": [
   "Die Linearisierung des Zustandsübergangs ist für mobile Robotik unrealistisch.",
   "Motion Models sind keine linearen Modelle."
  ]
 },
 {
  "id": "m3-probleme-des-ekf-ansatzes",
  "k": 3,
  "titel": "Probleme des EKF-Ansatzes",
  "anzahl": 2,
  "folie": "F20",
  "stern": true,
  "datei": "k3-ekf-slam-bk.html",
  "anker": "ekf-probleme",
  "items": [
   "Keine geschlossene Lösung für nichtlineare $g$ und $h$",
   "$bel(x_t)$ ist durch die Generalisierung keine Gauß'sche Verteilung"
  ]
 },
 {
  "id": "m3-loesung-im-ekf",
  "k": 3,
  "titel": "Lösung im EKF",
  "anzahl": 2,
  "folie": "F20",
  "stern": true,
  "datei": "k3-ekf-slam-bk.html",
  "anker": "ekf-probleme",
  "items": [
   "Linearisierung von $g$ und $h$ mittels Taylor-Entwicklung ersten Grades",
   "$\\overline{bel}(x_t)$ ist Gauß'sch, da $bel(x_{t-1})$ durch eine lineare Funktion projiziert wird"
  ]
 },
 {
  "id": "m3-vorteile-ekf-slam-bk",
  "k": 3,
  "titel": "Vorteile EKF-SLAM BK",
  "anzahl": 2,
  "folie": "F29",
  "stern": true,
  "datei": "k3-ekf-slam-bk.html",
  "anker": "ekfslam-vornach",
  "items": [
   "Geringer Rechenaufwand",
   "Geringe Komplexität (State Estimation)"
  ]
 },
 {
  "id": "m3-nachteile-ekf-slam-bk",
  "k": 3,
  "titel": "Nachteile EKF-SLAM BK",
  "anzahl": 2,
  "folie": "F29",
  "stern": true,
  "datei": "k3-ekf-slam-bk.html",
  "anker": "ekfslam-vornach",
  "items": [
   "Benötigt Korrespondenz zwischen Messungen der gleichen Landmarke zu verschiedenen Zeitpunkten",
   "Nicht robust gegenüber Fehlern bei der Datenzuordnung (hohe Unsicherheit führt wegen Linearisierung zu Fehlern)"
  ]
 },
 {
  "id": "m3-loesungen-zur-landmarkenerkennung",
  "k": 3,
  "titel": "Lösungen zur Landmarkenerkennung",
  "anzahl": 2,
  "folie": "F37–F38",
  "stern": true,
  "datei": "k3-ekf-slam-bk.html",
  "anker": "landmarken",
  "items": [
   "Künstliche Landmarken, z. B. ArUco Marker. Die Korrespondenz kommt über die ID.",
   "Keypoints detektieren und Deskriptoren (Features) berechnen, dann die Korrespondenz mit einem Optimiser herstellen, z. B. OpenCV Brute Force Matcher (MVSR)."
  ]
 },
 {
  "id": "m3-keypoint-und-feature-extraction-verfahre",
  "k": 3,
  "titel": "Keypoint- und Feature-Extraction-Verfahren",
  "anzahl": 3,
  "folie": "F38",
  "stern": true,
  "datei": "k3-ekf-slam-bk.html",
  "anker": "landmarken",
  "items": [
   "SIFT",
   "ORB",
   "Harris"
  ]
 },
 {
  "id": "m3-ansaetze-fuer-scan-matching",
  "k": 3,
  "titel": "Ansätze für Scan Matching",
  "anzahl": 2,
  "folie": "F39",
  "stern": false,
  "datei": "k3-ekf-slam-bk.html",
  "anker": "scanmatching",
  "items": [
   "Mittels Optimiser (z. B. Adam)",
   "Mittels Iterative Closest Point (ICP) Registration"
  ]
 },
 {
  "id": "m3-datenfluesse-der-pipeline-auf-f40",
  "k": 3,
  "titel": "Datenflüsse der Pipeline auf F40",
  "anzahl": 5,
  "folie": "F40",
  "stern": true,
  "datei": "k3-ekf-slam-bk.html",
  "anker": "sowhat",
  "items": [
   "Odometrie → EKF-SLAM Prediction → geschätzte neue Pose",
   "2D Laserscan → SIFT Keypoints mit Deskriptoren → Landmarken",
   "Landmarken → OpenCV Brute-Force Matching → Landmarken mit Korrespondenz",
   "Geschätzte Pose und Landmarken mit Korrespondenz → EKF-SLAM BK Correction → korrigierte Roboterpose",
   "Korrigierte Roboterpose und 2D Laserscan → Occupancy Grid Mapping → Occupancy Grid (2D)"
  ]
 },
 {
  "id": "m5-loesungsansaetze-bei-unbekannten-korresp",
  "k": 5,
  "titel": "Lösungsansätze bei unbekannten Korrespondenzen",
  "anzahl": 4,
  "folie": "F7",
  "stern": true,
  "datei": "k5-ekf-slam-uk.html",
  "anker": "uk-problem",
  "items": [
   "Schätzung der Datenzuordnung im SLAM selbst",
   "Zuordnung einzelner Messungen oder mehrerer Messungen gleichzeitig",
   "Mehrere Hypothesen, also für jede Beobachtung mehrere Zuordnungshypothesen beibehalten",
   "Gemeinsame Schätzung von Roboterposition und Merkmalen"
  ]
 },
 {
  "id": "m5-was-tracking-schwierig-macht",
  "k": 5,
  "titel": "Was Tracking schwierig macht",
  "anzahl": 2,
  "folie": "F8",
  "stern": true,
  "datei": "k5-ekf-slam-uk.html",
  "anker": "tracking",
  "items": [
   "Clutter, also verrauschte Beobachtungen",
   "Fehlende Beobachtungen, weil das Objekt nicht sichtbar ist"
  ]
 },
 {
  "id": "m5-tracking-in-slam",
  "k": 5,
  "titel": "Tracking in SLAM",
  "anzahl": 3,
  "folie": "F8",
  "stern": true,
  "datei": "k5-ekf-slam-uk.html",
  "anker": "tracking",
  "items": [
   "Objekte sind die Landmarken.",
   "Landmarken müssen für die Datenzuordnung wiedererkannt werden.",
   "Es gibt viele fehlende Beobachtungen."
  ]
 },
 {
  "id": "m5-bausteine-von-algorithmus-3",
  "k": 5,
  "titel": "Bausteine von Algorithmus 3",
  "anzahl": 4,
  "folie": "F11",
  "stern": true,
  "datei": "k5-ekf-slam-uk.html",
  "anker": "uk-hypothesen",
  "items": [
   "Set an Hypothesen $\\{H_1, \\dots, H_n\\}$ bilden",
   "Korrektur der Schätzung mit dem Kalman-Gain $K_t^*$ der gewählten Hypothese",
   "Bewertung der Hypothesen mit $\\text{Score}_i = P(z_t \\mid h(\\bar\\mu_t, m_i))$",
   "Datenassoziation $H^* = \\arg\\max_i \\text{Score}_i$"
  ]
 },
 {
  "id": "m5-methoden-der-datenzuordnung",
  "k": 5,
  "titel": "Methoden der Datenzuordnung",
  "anzahl": 5,
  "folie": "F13",
  "stern": false,
  "datei": "k5-ekf-slam-uk.html",
  "anker": "methoden",
  "items": [
   "Nearest Neighbor (NN), individuelle Messdatenzuordnung",
   "Maximum Likelihood Data Association (MLDA), individuelle Messdatenzuordnung",
   "Sequential Compatibility Nearest Neighbor (SCNN), Batch-Datenzuordnung",
   "Multiple Hypothesis Data Association (MHDA)",
   "Multiple Hypothesis Tracking (MHT)"
  ]
 },
 {
  "id": "m5-eigenschaften-der-mahalanobis-distanz",
  "k": 5,
  "titel": "Eigenschaften der Mahalanobis-Distanz",
  "anzahl": 3,
  "folie": "F14",
  "stern": true,
  "datei": "k5-ekf-slam-uk.html",
  "anker": "mahalanobis",
  "items": [
   "Berücksichtigt Unsicherheiten (Angabe der Distanz in $\\sigma$)",
   "Optimal bei Gauß'schen Unsicherheiten",
   "Grundlage für die Datenzuordnung"
  ]
 },
 {
  "id": "m5-vorteile-nn",
  "k": 5,
  "titel": "Vorteile NN",
  "anzahl": 3,
  "folie": "F19",
  "stern": true,
  "datei": "k5-ekf-slam-uk.html",
  "anker": "nn-vornach",
  "items": [
   "Recheneffizient $O(N)$, geeignet für Echtzeit",
   "Einfache Implementierung",
   "Gut für weniger dynamische Umgebungen"
  ]
 },
 {
  "id": "m5-nachteile-nn",
  "k": 5,
  "titel": "Nachteile NN",
  "anzahl": 2,
  "folie": "F19",
  "stern": true,
  "datei": "k5-ekf-slam-uk.html",
  "anker": "nn-vornach",
  "items": [
   "Fehlzuordnungen können zu langfristigen Fehlern führen",
   "Nicht robust gegenüber Clutter und Fehlmessungen, ungeeignet bei ähnlichen oder sich wiederholenden Landmarken"
  ]
 },
 {
  "id": "m5-vorteile-scnn",
  "k": 5,
  "titel": "Vorteile SCNN",
  "anzahl": 2,
  "folie": "F25",
  "stern": true,
  "datei": "k5-ekf-slam-uk.html",
  "anker": "scnn-vornach",
  "items": [
   "Verbesserte Zuordnungsgenauigkeit",
   "Robustheit gegenüber temporären Fehlmessungen"
  ]
 },
 {
  "id": "m5-nachteile-scnn",
  "k": 5,
  "titel": "Nachteile SCNN",
  "anzahl": 2,
  "folie": "F25",
  "stern": true,
  "datei": "k5-ekf-slam-uk.html",
  "anker": "scnn-vornach",
  "items": [
   "Erhöhte Rechenkomplexität $O(N^2)$, ungeeignet für Echtzeit",
   "Mögliche Verzögerung in Echtzeitanwendungen"
  ]
 },
 {
  "id": "m5-grundidee-mhda",
  "k": 5,
  "titel": "Grundidee MHDA",
  "anzahl": 4,
  "folie": "F27",
  "stern": true,
  "datei": "k5-ekf-slam-uk.html",
  "anker": "mhda-idee",
  "items": [
   "Bewältigung von Messrauschen und Clutter in der Datenzuordnung über die Zeit",
   "Beibehaltung mehrerer Zuordnungshypothesen $H$ bzw. Roboterposen",
   "Aktualisierung und Bewertung der Hypothesen im EKF-SLAM, mit der Annahme, dass sich die richtige Hypothese in Zukunft zeigt",
   "Besonders nützlich in komplexen oder dynamischen Umgebungen"
  ]
 },
 {
  "id": "m5-vor-und-nachteile-mhda",
  "k": 5,
  "titel": "Vor- und Nachteile MHDA",
  "anzahl": 4,
  "folie": "F29",
  "stern": true,
  "datei": "k5-ekf-slam-uk.html",
  "anker": "mhda-vornach",
  "items": [
   "Vorteil: hohe Robustheit gegenüber Unsicherheiten",
   "Vorteil: verbesserte Genauigkeit der Kartenbildung",
   "Nachteil: hohe Rechenkomplexität $O(m \\times n\\log n)$",
   "Nachteil: weniger geeignet für Echtzeitanwendungen"
  ]
 },
 {
  "id": "m5-merkmale-von-mht",
  "k": 5,
  "titel": "Merkmale von MHT",
  "anzahl": 4,
  "folie": "F31",
  "stern": true,
  "datei": "k5-ekf-slam-uk.html",
  "anker": "mht-idee",
  "items": [
   "MHDA bildet die Grundlage für MHT in EKF-SLAM.",
   "Meist mittels Murty's Algorithmus oder Derivaten des ungarischen Algorithmus",
   "Verwaltung einer Baumstruktur für Hypothesen",
   "Verbesserte Robustheit und Genauigkeit in hochdynamischen Umgebungen"
  ]
 },
 {
  "id": "m5-anwendung-von-murty-in-mhda-und-mht",
  "k": 5,
  "titel": "Anwendung von Murty in MHDA und MHT",
  "anzahl": 2,
  "folie": "F32",
  "stern": false,
  "datei": "k5-ekf-slam-uk.html",
  "anker": "murty",
  "items": [
   "Generierung eines initialen Hypothesensatzes",
   "Die Kostenmatrix wird aus der Likelihood der Messungen abgeleitet."
  ]
 },
 {
  "id": "m5-schritte-von-mht-in-ekf-slam-je-zeitschr",
  "k": 5,
  "titel": "Schritte von MHT in EKF-SLAM je Zeitschritt",
  "anzahl": 7,
  "folie": "F37",
  "stern": true,
  "datei": "k5-ekf-slam-uk.html",
  "anker": "mht-ekf",
  "items": [
   "EKF Prediction",
   "Beobachtungen $z_t$ aufnehmen",
   "Neue Zweige in den Hypothesenbäumen erzeugen",
   "Jede Hypothese $H_i$ mit $z_t$ aktualisieren und ihren Score berechnen",
   "Beste Hypothese $H^* = \\arg\\max \\text{Score}(H_i)$ wählen",
   "EKF Update auf Basis von $H^*$",
   "Hypothesenbäume beschneiden (Prune) und zusammenführen (Merge)"
  ]
 },
 {
  "id": "m5-vor-und-nachteile-mht",
  "k": 5,
  "titel": "Vor- und Nachteile MHT",
  "anzahl": 4,
  "folie": "F39",
  "stern": true,
  "datei": "k5-ekf-slam-uk.html",
  "anker": "mht-vornach",
  "items": [
   "Vorteil: höchste Genauigkeit in der Datenzuordnung",
   "Vorteil: kann temporäre Fehlzuordnungen korrigieren",
   "Nachteil: extrem hohe Rechenkomplexität",
   "Nachteil: komplett ungeeignet für Echtzeit mit begrenzten Rechenressourcen"
  ]
 },
 {
  "id": "m6-herausforderungen-ekf-slam-uk",
  "k": 6,
  "titel": "Herausforderungen EKF-SLAM UK",
  "anzahl": 2,
  "folie": "F4",
  "stern": false,
  "datei": "k6-graph-slam.html",
  "anker": "wiederholung",
  "items": [
   "Unbekannte Korrespondenzen zwischen Beobachtungen und Landmarken",
   "Leistungsanforderungen in Echtzeit"
  ]
 },
 {
  "id": "m6-loesungsansaetze-ekf-slam-uk",
  "k": 6,
  "titel": "Lösungsansätze EKF-SLAM UK",
  "anzahl": 2,
  "folie": "F4",
  "stern": false,
  "datei": "k6-graph-slam.html",
  "anker": "wiederholung",
  "items": [
   "Datenassoziationsverfahren",
   "Mehrfache Hypothesenverfolgung (MHT)"
  ]
 },
 {
  "id": "m6-methoden-der-datenzuordnung",
  "k": 6,
  "titel": "Methoden der Datenzuordnung",
  "anzahl": 3,
  "folie": "F5",
  "stern": false,
  "datei": "k6-graph-slam.html",
  "anker": "wiederholung",
  "items": [
   "Nearest Neighbor",
   "Maximum Likelihood",
   "Multiple Hypothesis Tracking"
  ]
 },
 {
  "id": "m6-bausteine-der-graph-slam-uebersicht",
  "k": 6,
  "titel": "Bausteine der Graph-SLAM-Übersicht",
  "anzahl": 5,
  "folie": "F13",
  "stern": true,
  "datei": "k6-graph-slam.html",
  "anker": "aufbau",
  "items": [
   "Sensordaten als Eingang",
   "Graph-Erstellung (Front-End)",
   "Graph (Knoten und Kanten) vom Front-End zum Back-End",
   "Graph-Optimierung (Back-End)",
   "Positionen der Knoten vom Back-End zurück zum Front-End"
  ]
 },
 {
  "id": "m6-notation-graph-slam",
  "k": 6,
  "titel": "Notation Graph SLAM",
  "anzahl": 4,
  "folie": "F14",
  "stern": true,
  "datei": "k6-graph-slam.html",
  "anker": "notation-symbole",
  "items": [
   "$x_i$ Pose zum Zeitpunkt $t = i$, in 2D $x_i \\in SE(2)$, in 3D $x_i \\in SE(3)$",
   "$z_{ij}$ Messung, die von den Posen $x_i$ und $x_j$ wahrgenommen wurde, also die Verbindung zwischen $x_i$ und $x_j$",
   "$u_i$ Odometrie zum Zeitpunkt $t = i$",
   "$c_i$ Loop Closure zum Zeitpunkt $t = i$"
  ]
 },
 {
  "id": "m6-arten-von-kanten-zwischen-und",
  "k": 6,
  "titel": "Arten von Kanten zwischen $x_i$ und $x_j$",
  "anzahl": 2,
  "folie": "F18",
  "stern": true,
  "datei": "k6-graph-slam.html",
  "anker": "graph",
  "items": [
   "Odometrie $x_i \\oplus u_i \\to x_j$",
   "Virtuelle Beschränkung $x_i \\oplus z_{ij} \\to x_j$, etwa aus einer Loop Closure"
  ]
 },
 {
  "id": "m6-einschraenkung-des-hypothesenraums",
  "k": 6,
  "titel": "Einschränkung des Hypothesenraums",
  "anzahl": 4,
  "folie": "F19",
  "stern": true,
  "datei": "k6-graph-slam.html",
  "anker": "hypothesenraum",
  "items": [
   "Constraints sind hochdimensional und nichtlinear, daher Dimension durch Filterung vermindern (Ausreißer aussortieren)",
   "Maximum-Likelihood-Datenassoziation, die wahrscheinlichste Assoziation annehmen",
   "Problem: Datenassoziation verändert die Graph-Topologie, deshalb alle Assoziationen nach der Optimierung neu evaluieren",
   "Benötigt eine initiale Schätzung des Graphen"
  ]
 },
 {
  "id": "m6-eigenschaften-der-informationsmatrix-im-",
  "k": 6,
  "titel": "Eigenschaften der Informationsmatrix im SLAM",
  "anzahl": 3,
  "folie": "F22",
  "stern": true,
  "datei": "k6-graph-slam.html",
  "anker": "informationsmatrix",
  "items": [
   "Sparse Struktur: Nicht alle Variablen hängen voneinander ab, das ist recheneffizienter.",
   "SLAM Constraints: $\\Omega$ quantifiziert die Constraints zwischen Knoten (Posen und Landmarken) auf Basis der Sensormessungen.",
   "Die Constraints werden während der Optimierung adaptiert."
  ]
 },
 {
  "id": "m6-wirkung-von-schleifenschluessen",
  "k": 6,
  "titel": "Wirkung von Schleifenschlüssen",
  "anzahl": 4,
  "folie": "F23",
  "stern": true,
  "datei": "k6-graph-slam.html",
  "anker": "loop-closure",
  "items": [
   "Starke Kanten (zuverlässige Messungen) in der Fehlerfunktion",
   "Zusätzliche Messungen für das Back-End",
   "Reduzierung des kumulativen Fehlers",
   "Verbinden nicht aufeinanderfolgende Posen"
  ]
 },
 {
  "id": "m6-ziel-der-fehlerfunktion",
  "k": 6,
  "titel": "Ziel der Fehlerfunktion",
  "anzahl": 3,
  "folie": "F29",
  "stern": true,
  "datei": "k6-graph-slam.html",
  "anker": "fehlerfunktion",
  "items": [
   "Minimierung der Summe der quadratischen Fehler",
   "Korrektur der Trajektorie und der Karte",
   "Globale Konsistenz durch lokale und Schleifen-Schließungsbedingungen"
  ]
 },
 {
  "id": "m6-bestandteile-des-pose-graphs",
  "k": 6,
  "titel": "Bestandteile des Pose Graphs",
  "anzahl": 4,
  "folie": "F31",
  "stern": true,
  "datei": "k6-graph-slam.html",
  "anker": "posegraph",
  "items": [
   "Knoten: $x_i$ repräsentiert eine Pose",
   "Kanten: räumliche Transformationen zwischen Posen, quantifiziert durch Sensormessungen $z_{ij}$ und deren Unsicherheiten $\\Omega_{ij}$, also $\\langle z_{ij}, \\Omega_{ij}\\rangle$",
   "Fehler: $e_{ij}(x_i, x_j)$ quantifiziert die Abweichung",
   "Optimierung: Fehler minimieren, um die Genauigkeit zu verbessern"
  ]
 },
 {
  "id": "m6-beschriftung-der-abbildung-auf-f31",
  "k": 6,
  "titel": "Beschriftung der Abbildung auf F31",
  "anzahl": 5,
  "folie": "F31",
  "stern": true,
  "datei": "k6-graph-slam.html",
  "anker": "posegraph",
  "items": [
   "Knoten in Graph ($x_i$ und $x_j$)",
   "Virtuelle Messung zwischen $x_i$ und $x_j$",
   "Messung von $x_j$ aus $x_i$",
   "Kante $\\langle z_{ij}, \\Omega_{ij}\\rangle$ als Unsicherheitsellipse",
   "Fehler $e_{ij}(x_i, x_j)$ von der Messung zum Knoten $x_j$"
  ]
 },
 {
  "id": "m6-darstellbarkeit-der-fehlerfunktion",
  "k": 6,
  "titel": "Darstellbarkeit der Fehlerfunktion",
  "anzahl": 3,
  "folie": "F34",
  "stern": true,
  "datei": "k6-graph-slam.html",
  "anker": "loss",
  "items": [
   "1 Modellparameter: Linie (Kurve über dem Parameter)",
   "2 Modellparameter: Ebene (Fläche über den zwei Parametern)",
   "3 oder mehr Modellparameter: nicht mehr geometrisch darstellbar"
  ]
 },
 {
  "id": "m6-vorgehen-beim-gradient-descent",
  "k": 6,
  "titel": "Vorgehen beim Gradient Descent",
  "anzahl": 3,
  "folie": "F36",
  "stern": false,
  "datei": "k6-graph-slam.html",
  "anker": "gd",
  "items": [
   "Partielle Ableitung der Fehlerfunktion nach jedem Modellparameter bilden (Gradient)",
   "Jeden Modellparameter in Richtung des geringsten Fehlers aktualisieren",
   "In sehr kleinen Schritten anpassen (Lernrate, Learning Rate $\\eta$)"
  ]
 },
 {
  "id": "m6-optimierung-in-slam",
  "k": 6,
  "titel": "Optimierung in SLAM",
  "anzahl": 3,
  "folie": "F38",
  "stern": true,
  "datei": "k6-graph-slam.html",
  "anker": "sowhat",
  "items": [
   "Optimierte Parameter sind die Transformationen zwischen den Knoten am Graphen.",
   "Der Fehler ergibt sich aus redundanter Information im Graphen.",
   "Die Parameter (Transformationen) werden schrittweise angepasst, um den Fehler zu minimieren."
  ]
 },
 {
  "id": "m7-schritte-der-pgo-nach-thrun",
  "k": 7,
  "titel": "Schritte der PGO nach Thrun",
  "anzahl": 4,
  "folie": "F8",
  "stern": true,
  "datei": "k7-pgo-semantic.html",
  "anker": "thrun-schritte",
  "items": [
   "<strong>Initialisierung</strong>. Initiale Posenschätzung mit dem Motion Model aus den Controls $u_{0:t}$.",
   "<strong>Linearisierung</strong>. Einschränkungen in $\\Omega$ und $\\xi$ eintragen. Linearisiert wird mit den Jacobi-Matrizen von Motion und Measurement Model.",
   "<strong>Reduktion</strong>. $\\Omega$ und $\\xi$ werden zu $\\tilde\\Omega$ und $\\tilde\\xi$ komprimiert. Diese setzen nur noch Roboterposen zueinander in Relation, ohne Karte.",
   "<strong>Lösung des Graphen</strong>. Die Informationsmatrix wird invertiert. Das liefert $\\mu$ und $\\Sigma$ über die Robotertrajektorie. Danach werden die Landmarken $\\mu_j$ anhand der wahrgenommenen Features in $\\Omega$ aktualisiert."
  ]
 },
 {
  "id": "m7-einschraenkungen-der-pgo-nach-thrun",
  "k": 7,
  "titel": "Einschränkungen der PGO nach Thrun",
  "anzahl": 4,
  "folie": "F9",
  "stern": false,
  "datei": "k7-pgo-semantic.html",
  "anker": "thrun-iteration",
  "items": [
   "Keine direkten Beziehungen zwischen Messungen in $\\Omega$",
   "Separate Berechnung von $p(x_{0:t} \\mid z_{1:t}, u_{1:t}, c_{1:t})$",
   "Keine Kovarianz über Landmarkenposen, dadurch weniger Parameter",
   "Aufteilung von Informationsmatrix und Informationsvektor notwendig"
  ]
 },
 {
  "id": "m7-schluesselkonzepte-von-pytorch",
  "k": 7,
  "titel": "Schlüsselkonzepte von PyTorch",
  "anzahl": 4,
  "folie": "F10",
  "stern": true,
  "datei": "k7-pgo-semantic.html",
  "anker": "pytorch-konzepte",
  "items": [
   "Tensoren als zentrale Datenstruktur. Ein Tensor stellt einen Skalar, Vektor oder eine Matrix dar.",
   "Rechen-Graph. Er zeichnet alle Operationen für die Ableitung auf.",
   "Auto-Differenzierung. Die Ableitungen werden automatisch entlang des Rechen-Graphen berechnet.",
   "Tiefe Integration von GPU-Beschleunigung"
  ]
 },
 {
  "id": "m7-vorteile-von-pytorch-fuer-pgo",
  "k": 7,
  "titel": "Vorteile von PyTorch für PGO",
  "anzahl": 4,
  "folie": "F10",
  "stern": true,
  "datei": "k7-pgo-semantic.html",
  "anker": "pytorch-konzepte",
  "items": [
   "Keine manuelle Gradienten-Herleitung (auch anwendbar auf den EKF)",
   "Native Optimierer wie Stochastic Gradient Descent (SGD) und Adam",
   "De-facto-Standard in Forschung und industrieller Anwendung",
   "Physikalische Optimierung und Lie-Gruppen sind auch möglich"
  ]
 },
 {
  "id": "m7-schritte-einer-epoche",
  "k": 7,
  "titel": "Schritte einer Epoche",
  "anzahl": 4,
  "folie": "F14",
  "stern": false,
  "datei": "k7-pgo-semantic.html",
  "anker": "pytorch-optimierung",
  "items": [
   "Forward Pass. Den Loss mit der Fehlerfunktion berechnen.",
   "<code>optimizer.zero_grad()</code> setzt die Gradienten auf null, damit sie sich nicht über Epochen aufsummieren.",
   "<code>loss.backward()</code> berechnet die Gradienten per Auto-Differenzierung entlang des Rechen-Graphen.",
   "<code>optimizer.step()</code> aktualisiert die Parameter."
  ]
 },
 {
  "id": "m7-merkmale-der-pgo-in-modernen-bibliotheke",
  "k": 7,
  "titel": "Merkmale der PGO in modernen Bibliotheken",
  "anzahl": 4,
  "folie": "F16",
  "stern": true,
  "datei": "k7-pgo-semantic.html",
  "anker": "moderne",
  "items": [
   "PGO ohne sensorspezifische Motion- und Measurement-Modelle",
   "Auto-Differenzierung für die Ableitung nach den Transformationen",
   "Gekoppelte Parameter in Rotationsmatrizen mit Orthogonalitäts- und Determinantenbedingung",
   "Numerische Instabilitäten in 3D (z. B. mit Adam, SGD), gelöst durch Second Order Optimisation"
  ]
 },
 {
  "id": "m7-frameworks-fuer-pgo",
  "k": 7,
  "titel": "Frameworks für PGO",
  "anzahl": 4,
  "folie": "F16",
  "stern": true,
  "datei": "k7-pgo-semantic.html",
  "anker": "moderne",
  "items": [
   "Theseus",
   "Ceres",
   "PyPose",
   "GTSAM"
  ]
 },
 {
  "id": "m7-was-wir-mit-pgo-jetzt-koennen",
  "k": 7,
  "titel": "Was wir mit PGO jetzt können",
  "anzahl": 3,
  "folie": "F22",
  "stern": true,
  "datei": "k7-pgo-semantic.html",
  "anker": "pgo-sowhat",
  "items": [
   "Zustandsschätzung von Robotern, auch wenn der Zustand nicht direkt messbar oder beobachtbar ist",
   "Lösung physikalischer Gleichungssysteme durch Optimierung",
   "Weitere Anwendungen neben SLAM"
  ]
 },
 {
  "id": "m7-weitere-anwendungen-der-optimierung",
  "k": 7,
  "titel": "Weitere Anwendungen der Optimierung",
  "anzahl": 3,
  "folie": "F22",
  "stern": true,
  "datei": "k7-pgo-semantic.html",
  "anker": "pgo-sowhat",
  "items": [
   "Inverse Kinematik",
   "Model-Predictive Control",
   "IMU-Integration und Kalibrierung"
  ]
 },
 {
  "id": "m7-ziele-von-semantic-slam",
  "k": 7,
  "titel": "Ziele von Semantic SLAM",
  "anzahl": 2,
  "folie": "F24",
  "stern": true,
  "datei": "k7-pgo-semantic.html",
  "anker": "semantic-ziele",
  "items": [
   "Erhöhung der Robustheit von SLAM-Pipelines",
   "Mitkartographierung semantischer Informationen für Planung und Regelung"
  ]
 },
 {
  "id": "m7-semantik-in-der-datenverarbeitung",
  "k": 7,
  "titel": "Semantik in der Datenverarbeitung",
  "anzahl": 2,
  "folie": "F24",
  "stern": true,
  "datei": "k7-pgo-semantic.html",
  "anker": "semantic-ziele",
  "items": [
   "Semantic Analysis erkennt thematische Zusammenhänge und Stimmung in Texten.",
   "Semantic Segmentation segmentiert Bilder anhand des Bildinhalts."
  ]
 },
 {
  "id": "m7-historische-bereiche-der-computer-vision",
  "k": 7,
  "titel": "Historische Bereiche der Computer Vision",
  "anzahl": 3,
  "folie": "F25",
  "stern": false,
  "datei": "k7-pgo-semantic.html",
  "anker": "semantic-daten",
  "items": [
   "Recognition",
   "Segmentation",
   "Reconstruction"
  ]
 },
 {
  "id": "m7-philosophien",
  "k": 7,
  "titel": "Philosophien",
  "anzahl": 2,
  "folie": "F25",
  "stern": false,
  "datei": "k7-pgo-semantic.html",
  "anker": "semantic-daten",
  "items": [
   "Ende-zu-Ende Lernen",
   "Representation Learning plus klassische Planung und Regelung"
  ]
 },
 {
  "id": "m7-erhoehung-der-robustheit-von-slam-durch-",
  "k": 7,
  "titel": "Erhöhung der Robustheit von SLAM durch Lernen",
  "anzahl": 3,
  "folie": "F26",
  "stern": false,
  "datei": "k7-pgo-semantic.html",
  "anker": "semantic-anwendung",
  "items": [
   "Modulares Lernen, also Lernen einzelner Pipeline-Komponenten",
   "Gekoppeltes Lernen, also gemeinsames Lernen voneinander abhängiger Größen",
   "Generalisierung durch Reduktion und Schätzung von Unsicherheit"
  ]
 },
 {
  "id": "m7-einsatzgebiete-modularen-lernens",
  "k": 7,
  "titel": "Einsatzgebiete modularen Lernens",
  "anzahl": 4,
  "folie": "F27",
  "stern": true,
  "datei": "k7-pgo-semantic.html",
  "anker": "modular",
  "items": [
   "Schätzung von Tiefendaten",
   "Schätzung des optischen Flusses",
   "Schätzung visueller Odometrie",
   "Erkennen von Loop Closure"
  ]
 },
 {
  "id": "m7-gemeinsam-geschaetzte-groessen",
  "k": 7,
  "titel": "Gemeinsam geschätzte Größen",
  "anzahl": 3,
  "folie": "F29",
  "stern": true,
  "datei": "k7-pgo-semantic.html",
  "anker": "gekoppelt",
  "items": [
   "Tiefe",
   "Optischer Fluss",
   "Ego-Motion"
  ]
 },
 {
  "id": "m7-umgang-mit-unsicherheit",
  "k": 7,
  "titel": "Umgang mit Unsicherheit",
  "anzahl": 2,
  "folie": "F30",
  "stern": true,
  "datei": "k7-pgo-semantic.html",
  "anker": "unsicherheit",
  "items": [
   "Reduktion von Unsicherheit durch Ausblenden dynamischer Hindernisse",
   "Schätzen von Unsicherheit einer Voraussage mit einem Bayesian Neural Network"
  ]
 },
 {
  "id": "m7-arten-von-unsicherheit",
  "k": 7,
  "titel": "Arten von Unsicherheit",
  "anzahl": 2,
  "folie": "F32",
  "stern": false,
  "datei": "k7-pgo-semantic.html",
  "anker": "schaetzen",
  "items": [
   "Aleatorische Unsicherheit, Unsicherheit durch Prozessrauschen",
   "Epistemische Unsicherheit, Unsicherheit durch Mangel an Beobachtungen"
  ]
 },
 {
  "id": "m7-vorteile-von-semantic-slam",
  "k": 7,
  "titel": "Vorteile von Semantic SLAM",
  "anzahl": 3,
  "folie": "F36",
  "stern": true,
  "datei": "k7-pgo-semantic.html",
  "anker": "semantic-sowhat",
  "items": [
   "Mehr Flexibilität und Robustheit, weil Semantik Mehrdeutigkeiten in Wahrnehmung und Datenassoziation reduziert",
   "Verbesserte Planung und Regelung, weil semantische Karten kontextbewusste Navigation und Interaktion erlauben",
   "Vorteilhaft für dynamische, unstrukturierte Umgebungen"
  ]
 },
 {
  "id": "m7-limitierungen-von-semantic-slam",
  "k": 7,
  "titel": "Limitierungen von Semantic SLAM",
  "anzahl": 2,
  "folie": "F36",
  "stern": true,
  "datei": "k7-pgo-semantic.html",
  "anker": "semantic-sowhat",
  "items": [
   "Modelle sind datengetrieben und domänensensitiv.",
   "Annotierte Trainingsdaten in robotischen Outdoor- und Indoor-Domänen fehlen."
  ]
 },
 {
  "id": "m7-motivation-fuer-foundation-models",
  "k": 7,
  "titel": "Motivation für Foundation Models",
  "anzahl": 2,
  "folie": "F36",
  "stern": true,
  "datei": "k7-pgo-semantic.html",
  "anker": "semantic-sowhat",
  "items": [
   "Große, multimodale Vortrainingsdaten kompensieren den Domänenmangel.",
   "Zero- und Few-Shot-Semantik ohne zusätzliche Labels"
  ]
 },
 {
  "id": "m8-probleme-des-aufgabenspezifischen-traini",
  "k": 8,
  "titel": "Probleme des aufgabenspezifischen Trainings",
  "anzahl": 3,
  "folie": "F4",
  "stern": true,
  "datei": "k8-spatial-ai.html",
  "anker": "fm-einfuehrung",
  "items": [
   "Training großer Modelle von Grund auf ist rechenintensiv, datenintensiv und langwierig.",
   "Oft gibt es keine annotierten Daten in der Zieldomäne.",
   "Redundanz. Alle Modelle agieren in der gleichen Welt mit konsistenten Regeln (Physik)."
  ]
 },
 {
  "id": "m8-loesung-foundation-models",
  "k": 8,
  "titel": "Lösung Foundation Models",
  "anzahl": 3,
  "folie": "F4",
  "stern": true,
  "datei": "k8-spatial-ai.html",
  "anker": "fm-einfuehrung",
  "items": [
   "Gleiche Semantik (Sprache, Bilder, Sensorik) ist auf viele Aufgaben anwendbar.",
   "Vortrainiert anhand riesiger und vielfältiger Datensätze",
   "Ziel ist das Erzeugen universeller Repräsentationen."
  ]
 },
 {
  "id": "m8-ziele-guter-repraesentationen",
  "k": 8,
  "titel": "Ziele guter Repräsentationen",
  "anzahl": 5,
  "folie": "F5",
  "stern": false,
  "datei": "k8-spatial-ai.html",
  "anker": "latent",
  "items": [
   "Lineare Separierbarkeit → lineare Projektion mittels MLP auf den Task",
   "Invarianz → Repräsentation ändert sich nicht bei Transformationen",
   "Äquivarianz → Repräsentation reagiert vorhersagbar auf Transformationen",
   "Dekomposition/Entkoppelung → unabhängige Faktoren, redundanzarm und dekorreliert",
   "Universalität/Transfer → domänenübergreifend nutzbar, auch ohne Fine-Tuning"
  ]
 },
 {
  "id": "m8-trainingsprinzip-von-dinov2",
  "k": 8,
  "titel": "Trainingsprinzip von DINOv2",
  "anzahl": 3,
  "folie": "F6",
  "stern": false,
  "datei": "k8-spatial-ai.html",
  "anker": "dino",
  "items": [
   "Minimierung des Unterschieds zwischen den Repräsentationen verschiedener Bildausschnitte",
   "Gleichzeitige Maximierung der Entropie der Repräsentationen",
   "Stabilisierung durch zwei Modelle (grob/fein). Optimiert wird das feine Modell, das grobe Modell folgt den Gewichten langsam (Model Distillation)."
  ]
 },
 {
  "id": "m8-clip-als-beispiel",
  "k": 8,
  "titel": "CLIP als Beispiel",
  "anzahl": 3,
  "folie": "F7",
  "stern": true,
  "datei": "k8-spatial-ai.html",
  "anker": "vlm1",
  "items": [
   "Gemeinsames Training von Text- und Bildencoder anhand großer Datensätze (laut Folie z. B. COCO)",
   "Textphrase → Textencoder → ein Feature-Vektor mit Länge 512",
   "Bild → Bildencoder → ein Feature-Vektor mit Länge 512"
  ]
 },
 {
  "id": "m8-drei-stufen-in-der-abbildung-zu-clip",
  "k": 8,
  "titel": "Drei Stufen in der Abbildung zu CLIP",
  "anzahl": 3,
  "folie": "F8",
  "stern": false,
  "datei": "k8-spatial-ai.html",
  "anker": "vlm2",
  "items": [
   "Contrastive Pre-Training. $N$ Bild-Text-Paare gehen durch Bild- und Textencoder. In der $N\\times N$-Matrix der Skalarprodukte $I_i\\cdot T_j$ werden die Einträge der Diagonale (zusammengehörige Paare) groß, alle anderen klein.",
   "Klassifikator aus Label-Text erzeugen. Jede Klasse wird in einen Satz wie »A photo of a {object}« eingesetzt und vom Textencoder zu $T_1, \\dots, T_N$ codiert.",
   "Zero-Shot-Vorhersage. Das Bild wird zu $I_1$ codiert. Die Klasse mit dem größten $I_1\\cdot T_j$ gewinnt, z. B. »A photo of a dog«."
  ]
 },
 {
  "id": "m8-loesung-fuer-vlm-features-pro-pixel",
  "k": 8,
  "titel": "Lösung für VLM-Features pro Pixel",
  "anzahl": 3,
  "folie": "F10",
  "stern": false,
  "datei": "k8-spatial-ai.html",
  "anker": "multiscale",
  "items": [
   "Berechnung der VLM-Features über mehrere, verschieden große Bildausschnitte",
   "Interpolation zwischen den Feature-Punkten",
   "Folge ist eine unscharfe Heatmap."
  ]
 },
 {
  "id": "m8-probleme-abhaengig-von",
  "k": 8,
  "titel": "Probleme abhängig von",
  "anzahl": 3,
  "folie": "F11",
  "stern": false,
  "datei": "k8-spatial-ai.html",
  "anker": "nachteile-fm",
  "items": [
   "Modalität",
   "Trainingsdaten",
   "Architektur"
  ]
 },
 {
  "id": "m8-beispiele-fuer-nachteile",
  "k": 8,
  "titel": "Beispiele für Nachteile",
  "anzahl": 3,
  "folie": "F11",
  "stern": false,
  "datei": "k8-spatial-ai.html",
  "anker": "nachteile-fm",
  "items": [
   "Multi-Scale CLIP → verschwommen",
   "MaskCLIP → blickwinkelabhängiges Rauschen",
   "DINO (ViT-basierte Modelle) → nur ein Feature pro Patch (niedrige Auflösung)"
  ]
 },
 {
  "id": "m8-zwei-formen-von-reasoning-im-semantic-sl",
  "k": 8,
  "titel": "Zwei Formen von Reasoning im Semantic SLAM",
  "anzahl": 2,
  "folie": "F16",
  "stern": true,
  "datei": "k8-spatial-ai.html",
  "anker": "sowhat-semantic",
  "items": [
   "Pretraining auf historischen Daten (Foundation Models)",
   "Optimierung auf aktuellen Sensordaten pro Szene (Mapping/SLAM)"
  ]
 },
 {
  "id": "m8-eigenschaften-von-vggt",
  "k": 8,
  "titel": "Eigenschaften von VGGT",
  "anzahl": 4,
  "folie": "F18",
  "stern": false,
  "datei": "k8-spatial-ai.html",
  "anker": "vggt",
  "items": [
   "Komplett gelernter Full SLAM",
   "Sequenzieller Input von RGB-Bildern",
   "Großer Transformer als Architektur",
   "Schätzung von Kamerapose, Kalibrierung und Tiefenbildern"
  ]
 },
 {
  "id": "m8-vorteile-von-vggt",
  "k": 8,
  "titel": "Vorteile von VGGT",
  "anzahl": 2,
  "folie": "F18",
  "stern": false,
  "datei": "k8-spatial-ai.html",
  "anker": "vggt",
  "items": [
   "Kamera-agnostisch und schnell (auf Nvidia GPU)",
   "Keine Kalibrierung notwendig"
  ]
 },
 {
  "id": "m8-nachteile-ende-zu-ende-gelerntes-slam",
  "k": 8,
  "titel": "Nachteile Ende-zu-Ende gelerntes SLAM",
  "anzahl": 3,
  "folie": "F19",
  "stern": true,
  "datei": "k8-spatial-ai.html",
  "anker": "nachteile-e2e",
  "items": [
   "Alle Messungen müssen gleichzeitig in den GPU-Speicher passen.",
   "Keine Korrektur über verschiedene Modalitäten (z. B. Radar bei Nebel, Lidar für metrische Tiefe)",
   "Nicht erklärbar → Hoffen auf die Robustheit der semantischen Organisation im Modell"
  ]
 },
 {
  "id": "m8-stufen-eines-gelernten-slam-modells",
  "k": 8,
  "titel": "Stufen eines gelernten SLAM-Modells",
  "anzahl": 3,
  "folie": "F20",
  "stern": false,
  "datei": "k8-spatial-ai.html",
  "anker": "interne-repr",
  "items": [
   "Vision Transformer (ViT) Backbone (DINOv2)",
   "Multi-View Attention",
   "Dense Prediction Transformer (DPT) Head"
  ]
 },
 {
  "id": "m8-pipeline-von-spatiallm",
  "k": 8,
  "titel": "Pipeline von SpatialLM",
  "anzahl": 5,
  "folie": "F22",
  "stern": false,
  "datei": "k8-spatial-ai.html",
  "anker": "spatiallm",
  "items": [
   "Punktwolke (z. B. durch SLAM)",
   "LLM-spezifischer Encoder",
   "Tokenisierung",
   "LLM generiert eine semantische 3D-Szenenrepräsentation.",
   "Textbasierte Abfragen über die gesamte Szene"
  ]
 },
 {
  "id": "m8-eigenschaften-von-octree-kd-tree",
  "k": 8,
  "titel": "Eigenschaften von Octree/KD-Tree",
  "anzahl": 3,
  "folie": "F25",
  "stern": false,
  "datei": "k8-spatial-ai.html",
  "anker": "hierarchie",
  "items": [
   "Adaptiver Detailgrad je nach Ebene in der Hierarchie → kleinere Voxel in Bereichen mit mehr Detail",
   "Rein geometrisch",
   "Gute Skalierbarkeit → schnelles Finden relevanter Kartenteile"
  ]
 },
 {
  "id": "m8-erweiterung-durch-knowledge-graphen",
  "k": 8,
  "titel": "Erweiterung durch Knowledge Graphen",
  "anzahl": 3,
  "folie": "F25",
  "stern": false,
  "datei": "k8-spatial-ai.html",
  "anker": "hierarchie",
  "items": [
   "Erweiterung auf semantische Hierarchien",
   "Ontologien als Basis für die Interaktion der Ebenen",
   "z. B. Herd ist Teil von Küche, Küche ist Teil von Wohnung."
  ]
 },
 {
  "id": "m8-entwicklungen-laut-f27",
  "k": 8,
  "titel": "Entwicklungen laut F27",
  "anzahl": 3,
  "folie": "F27",
  "stern": true,
  "datei": "k8-spatial-ai.html",
  "anker": "sowhat-ear",
  "items": [
   "Verschmelzung von SLAM, Planung und Regelung in gemeinsamen Kartenrepräsentationen",
   "Vision-Language-Action Models (VLA) mappen Textinstruktionen auf Roboter-Stellgrößen.",
   "Implizites Reasoning über die wahrgenommene Umgebung im latenten Raum"
  ]
 },
 {
  "id": "m8-gruende-fuer-explizite-karten-und-slam",
  "k": 8,
  "titel": "Gründe für explizite Karten und SLAM",
  "anzahl": 2,
  "folie": "F27",
  "stern": true,
  "datei": "k8-spatial-ai.html",
  "anker": "sowhat-ear",
  "items": [
   "Weiterhin Use Cases für explizite Karten (z. B. Search &amp; Rescue)",
   "Keine Sicherheits- und Robustheitsgarantien in vollständig gelernten Systemen"
  ]
 },
 {
  "id": "m8-eu-ai-act-fuer-autonome-roboter",
  "k": 8,
  "titel": "EU AI Act für autonome Roboter",
  "anzahl": 2,
  "folie": "F27",
  "stern": true,
  "datei": "k8-spatial-ai.html",
  "anker": "sowhat-ear",
  "items": [
   "Autonome Roboter = Hochrisiko-AI → Dokumentations-, Monitoring- und Safety-Pflichten",
   "Nachvollziehbarkeit von Entscheidungen (Interpretierbarkeit), Robustheit und Fallback-Strategien sind in der Systemauslegung zu berücksichtigen."
  ]
 }
];
