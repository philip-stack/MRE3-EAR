/* Automatisch erzeugt aus skript/k*.html mit node tools/build-merklisten.js. Nicht von Hand bearbeiten. */
window.MERKLISTEN = [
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
 }
];
