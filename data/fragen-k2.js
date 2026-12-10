/* Fragen zu Kapitel 2, Grundlagen Mapping. Antworten sind HTML, Formeln in $…$ bzw. $$…$$. */
window.FRAGEN = window.FRAGEN || [];
window.FRAGEN.push(
  {
    id: "k2-01", k: 2, typ: "definition", folie: "F7", stern: true,
    frage: "Was versteht man unter Mapping, und welche Verteilung wird dabei geschätzt?",
    antwort: String.raw`Mapping ist die Zusammenführung mehrerer Paare aus Messung und Pose zu einer Karte. Geschätzt wird die A-Posteriori-Verteilung über die Karte $$p(m \mid z_{1:t}, x_{1:t})$$ Wie sie aussieht, hängt von der mathematischen Repräsentation der Karte ab.`,
    bewertung: "Formel mit $z_{1:t}$ und $x_{1:t}$ als Bedingung. Wer $u_{1:t}$ statt $x_{1:t}$ schreibt, beschreibt SLAM oder Lokalisierung, nicht Mapping mit bekannten Posen."
  },
  {
    id: "k2-02", k: 2, typ: "erklaeren", folie: "F7", stern: true,
    frage: "Erkläre das Problem des Hypothesenraums beim Mapping und beim SLAM.",
    antwort: String.raw`Der Hypothesenraum ist kontinuierlich und hochdimensional und damit unendlich groß. In der Lokalisierung ist er ein kontinuierlicher Vektor der Länge 3, also $(x, y, \theta)$. Beim SLAM kommt zur Lokalisierung die ganze Karte dazu. Die Frage ist daher, wie man den Hypothesenraum eingrenzt, etwa durch die Wahl der Kartenrepräsentation.`,
    bewertung: "Kontinuierlich und hochdimensional, Vergleich Lokalisierung (Länge 3) und SLAM (plus Karte)."
  },
  {
    id: "k2-03", k: 2, typ: "aufzaehlen", folie: "F7", stern: true,
    frage: "Was ist beim Mapping laut F7 zu beachten?",
    hinweis: "Genau vier Punkte.",
    antwort: String.raw`<ol><li>Kartengröße</li><li>Messrauschen</li><li>Mehrdeutigkeiten in der Umgebung</li><li>Schleifen</li></ol>`,
    bewertung: "Je Punkt ein Viertel der Punkte."
  },
  {
    id: "k2-04", k: 2, typ: "vergleich", folie: "F8–F9", stern: true,
    frage: "Nenne die vier grundlegenden Kartenformate mit je einem Vor- und einem Nachteil.",
    hinweis: "Vier Formate, je ein Plus und ein Minus.",
    antwort: String.raw`<table><tr><th>Format</th><th>Vorteil</th><th>Nachteil</th></tr><tr><td>Liste an Landmarken (2D/3D)</td><td>geringer Speicherbedarf, direkt aus Bildern und Laserscans</td><td>abhängig von der Landmarken-Detektion</td></tr><tr><td>Occupancy Grid (2D Pixel, 3D Voxel)</td><td>direkte Bildung aus Laserscan</td><td>freie Pixel/Voxel werden explizit gespeichert</td></tr><tr><td>Point Cloud (3D)</td><td>keine Diskretisierung, leichte Integration neuer Messungen</td><td>Abstand zwischen Punkten, keine Oberfläche</td></tr><tr><td>Mesh (3D)</td><td>bildet geschlossene Fläche ab, einfache Konvertierung zu Point Cloud</td><td>indirekte Aufintegration (siehe TSDF)</td></tr></table>`,
    bewertung: "Je Format mit passendem Plus und Minus ein Viertel. Vertauschte Vor- und Nachteile zählen nicht."
  },
  {
    id: "k2-05", k: 2, typ: "mc", folie: "F8–F10", stern: true,
    frage: "Welche Aussagen zu den Kartenformaten stimmen?",
    optionen: [
      "Ein Occupancy Grid speichert auch freie Zellen explizit.",
      "Eine Point Cloud beschreibt die Oberfläche zwischen den Punkten.",
      "Ein Mesh ist eine Point Cloud plus eine Liste an Verbindungen zwischen Punkten.",
      "Die Konvertierung Point Cloud → Mesh ist verlustfrei und eindeutig.",
      "Eine Landmarkenliste hat einen geringen Speicherbedarf, hängt aber von der Landmarken-Detektion ab."
    ],
    richtig: [0, 2, 4],
    antwort: String.raw`Richtig sind a, c und e. b ist falsch, zwischen den Punkten ist keine Oberfläche. d ist falsch, die Verbindungen gehen bei Mesh → Point Cloud verloren. In die Gegenrichtung muss die Oberfläche rekonstruiert werden, etwa mit Ball Pivoting oder Alpha Shaping, und das Ergebnis hängt vom Verfahren ab.`,
    bewertung: "Punkte nur bei genau a, c und e."
  },
  {
    id: "k2-06", k: 2, typ: "erklaeren", folie: "F10",
    frage: "Warum muss bei der Umwandlung einer Point Cloud in ein Mesh die Oberfläche rekonstruiert werden? Nenne zwei Verfahren.",
    antwort: String.raw`Bei der Konvertierung Mesh → Point Cloud gehen die Verbindungen zwischen den Punkten verloren. Eine Point Cloud enthält also keine Oberflächeninformation. Für ein Mesh muss sie rekonstruiert werden. Verfahren sind Ball Pivoting und Alpha Shaping. Beim Alpha Shaping ändert der Parameter $\alpha$ das Ergebnis deutlich (hohes gegen niedriges Alpha).`,
    bewertung: "Informationsverlust der Verbindungen plus zwei Verfahren."
  },
  {
    id: "k2-07", k: 2, typ: "rechnen", folie: "F11",
    frage: "Ein VLP-16 läuft mit 20 Hz, 16 Ebenen und 0,4° horizontaler Auflösung. Wie viele Punkte liefert er pro Sekunde, und wie viele nach 20 s?",
    antwort: String.raw`$$20\,\text{Hz}\cdot 16\cdot\frac{360^\circ}{0{,}4^\circ} = 20\cdot16\cdot900 = 288\,000\ \text{Punkte/s}$$ Nach 20 s sind es $5{,}76$ Mio. Punkte. Laut F11 ist die einfache Fusion ab etwa 20 s nicht mehr echtzeitfähig.`,
    bewertung: "Endergebnis 288.000 Punkte/s. Häufiger Fehler ist $360\cdot0{,}4$ statt $360/0{,}4$."
  },
  {
    id: "k2-08", k: 2, typ: "aufzaehlen", folie: "F11–F12",
    frage: "Nenne die drei Schritte der posenbasierten Point Cloud Fusion und woher die Pose kommt.",
    hinweis: "Drei Schritte und die Posenquelle.",
    antwort: String.raw`<ol><li>Einlesen der Point Cloud</li><li>Transformation in ein gemeinsames Koordinatensystem</li><li>Integration in die Karte</li></ol>Die Pose kommt im Beispiel von einem externen Tracking. Im Code von F12 wird die Transformation per tf-Lookup zur 4×4-Matrix, die Cloud transformiert, zur Karte addiert und optional mit voxel_down_sample verkleinert.`,
    bewertung: "Reihenfolge der drei Schritte. Ohne Transformation ins gemeinsame System entsteht keine Karte."
  },
  {
    id: "k2-09", k: 2, typ: "erklaeren", folie: "F11–F13",
    frage: "Warum braucht posenbasierte Point Cloud Fusion ein Downsampling, und wie funktioniert Voxel Downsampling?",
    antwort: String.raw`Jede Messung fügt alle Punkte hinzu. Beim VLP-16 sind das 288.000 Punkte pro Sekunde. Die Karte wächst linear und ist nach etwa 20 s nicht mehr in Echtzeit zu verarbeiten. Voxel Downsampling teilt den Raum in Voxel einer festen Größe und ersetzt alle Punkte in einem Voxel durch einen einzigen. Damit begrenzt die Voxelgröße die Punktdichte, und F13 zeigt nach etwa einer Minute noch eine Karte.`,
    bewertung: "Linear wachsende Punktzahl als Grund, Voxelraster mit einem Punkt je Voxel als Prinzip."
  },
  {
    id: "k2-10", k: 2, typ: "erklaeren", folie: "F14", stern: true,
    frage: "Wie funktioniert ein Octree, und was unterscheidet einen KD-Tree davon laut Folie?",
    antwort: String.raw`Ein Octree unterteilt jedes Voxel nach Bedarf in 8 Voxel. In Bereichen mit mehr Detail entstehen so kleinere Voxel. Lässt man Ebenen weg, verändert man die Qualität der gespeicherten Karte dynamisch. Der KD-Tree ist laut F14 eine Generalisierung des Octrees. Er unterteilt die Voxel anhand von K Dimensionen und ist Basis für die Suche in großen Pointclouds.`,
    bewertung: "8 Kinder nach Bedarf, Detail adaptiv. KD-Tree mit K Dimensionen und Suche."
  },
  {
    id: "k2-11", k: 2, typ: "rechnen", folie: "F14", stern: true,
    frage: "Ein Octree hat einen Wurzelwürfel mit 16 m Kantenlänge. Wie groß ist ein Voxel auf Ebene 6, und wie viele Voxel hat diese Ebene bei voller Unterteilung?",
    antwort: String.raw`$$a_6 = \frac{16\,\text{m}}{2^6} = 0{,}25\,\text{m}, \qquad N_6 = 8^6 = 262\,144$$`,
    bewertung: "Beide Endergebnisse. $4^6$ wäre der Quadtree in 2D."
  },
  {
    id: "k2-12", k: 2, typ: "definition", folie: "F15", stern: true,
    frage: "Definiere ESDF und TSDF, und erkläre den Unterschied.",
    antwort: String.raw`<strong>ESDF</strong> (Euclidean Signed Distance Function) ist der Abstand eines Pixels, Voxels oder Punkts zum nächsten Hindernis. <strong>TSDF</strong> (Truncated Signed Distance Function) ist eine trunkierte, in einem bestimmten Bereich festgelegte ESDF. Hindernisse in zu hohem Abstand sind nicht relevant. Auf F15 liegen die TSDF-Werte zwischen $-1$ und $1$, mit $0$ auf der Oberfläche.`,
    bewertung: "Beide Definitionen und die Trunkierung als Unterschied."
  },
  {
    id: "k2-13", k: 2, typ: "beschriften", folie: "F15", stern: true,
    frage: "Skizziere die 2D TSDF eines wahrgenommenen Hindernisses wie auf F15 mit Roboter, Field of View und den Werten der Farbskala.",
    antwort: String.raw`Roboter unten, sein Field of View als gestrichelter Trichter nach oben. Oben eine Wand als schraffiertes, wahrgenommenes Hindernis. Im Sichtfeld vor der Wand ein Band mit positiven Werten, das zur Wand hin auf $\text{tsdf} = 0$ fällt. Auf der Oberfläche gilt $0$. Hinter der Oberfläche, in der Wand, ein Band mit negativen Werten bis $-1$. Weit vor der Wand ist der Wert auf $+1$ trunkiert. Außerhalb des Sichtfelds gibt es keine Werte. Beschriftung der Skala $\text{tsdf}(x, y) = -1,\ 0,\ 1$ und der Achsen $x$, $y$.`,
    bewertung: "Field of View, Hindernis, Nulldurchgang an der Oberfläche und Vorzeichen auf beiden Seiten. Werte außerhalb des Sichtfelds sind ein Fehler."
  },
  {
    id: "k2-14", k: 2, typ: "aufzaehlen", folie: "F16–F17",
    frage: "Wie entsprechen sich bei Radiance Fields Trainingsdaten, Training und Inferenz den Begriffen des Mappings? Nenne zwei Varianten mit Rendering-Verfahren.",
    hinweis: "Drei Entsprechungen und zwei Varianten.",
    antwort: String.raw`<ol><li>Trainingsdaten = Messungen + Posen</li><li>Modelltraining = Mappingvorgang</li><li>Inference = »Auslesen« der statischen Karte</li></ol>Neural Radiance Fields rendern durch voll vernetzte neuronale Netze mittels Ray-Tracing, trainiert meist in PyTorch. Gaussian Splatting speichert die Karte als Liste anisotroper 3D-Gauß-Verteilungen und rendert durch Rasterisierung.`,
    bewertung: "Je Entsprechung ein Punkt, Varianten mit Rendering-Verfahren zusammen ein Punkt."
  },
  {
    id: "k2-15", k: 2, typ: "aufzaehlen", folie: "F19", stern: true,
    frage: "Nenne die Eigenschaften von Occupancy Grid Mapping laut F19.",
    hinweis: "Genau vier Eigenschaften.",
    antwort: String.raw`<ol><li>Mapping mit bekannten Posen, Ziel ist die probabilistische Fusion (redundanter) Messungen zu einer Karte.</li><li>Basiert auf dem binären Bayes Filter.</li><li>Schätzt die A-Posteriori-Verteilung über die Karte $p(m \mid z_{1:t}, x_{1:t})$.</li><li>Konvergiert nach wenigen Updates zu einem annähernd binären Occupancy Grid.</li></ol>`,
    bewertung: "»Bekannte Posen« fehlt am häufigsten. Ohne sie ist die Antwort fachlich falsch, weil es dann SLAM wäre."
  },
  {
    id: "k2-16", k: 2, typ: "erklaeren", folie: "F21–F22",
    frage: "Warum rechnet Occupancy Grid Mapping in Log-Odds? Gib die Update-Regel an.",
    antwort: String.raw`Log-Odds vermeiden numerische Instabilitäten bei $p \approx 1$ und $p \approx 0$. Außerdem wird aus dem Produkt des Bayes-Updates eine Summe. $$l_{t,i} = \log\frac{p(m_i\mid z_{1:t}, x_{1:t})}{1 - p(m_i\mid z_{1:t}, x_{1:t})}$$ $$l_{t,i} = l_{t-1,i} + \text{inverse\_sensor\_model}(m_i, x_t, z_t) - l_0$$ für Zellen im Wahrnehmungsbereich von $z_t$, sonst bleibt $l_{t,i} = l_{t-1,i}$. Dabei ist $l_0 = \log\frac{p(m_i)}{1 - p(m_i)}$ der Prior.`,
    bewertung: "Grund (numerische Stabilität) und Update mit $-l_0$. Das Weglassen von $-l_0$ ist nur bei $p_0 = 0{,}5$ folgenlos."
  },
  {
    id: "k2-17", k: 2, typ: "rechnen", folie: "F22, F25",
    frage: "Rechne $p = 0{,}75$ und $p = 0{,}45$ in Log-Odds um. Welche Wahrscheinlichkeit gehört zu $l = 2{,}197$? Gegeben: $\\ln 3 \\approx 1{,}099$, $\\ln(9/11) \\approx -0{,}201$, $e^{2{,}197} \\approx 9$.",
    antwort: String.raw`$l(0{,}75) = \ln\frac{0{,}75}{0{,}25} = \ln 3 \approx 1{,}099$. $l(0{,}45) = \ln\frac{0{,}45}{0{,}55} = \ln\frac{9}{11} \approx -0{,}201$. $$p = 1 - \frac{1}{1 + e^{2{,}197}} = 1 - \frac{1}{10} = 0{,}9$$`,
    bewertung: "Drei Endergebnisse $1{,}099$, $-0{,}201$ und $0{,}9$."
  },
  {
    id: "k2-18", k: 2, typ: "rechnen", folie: "F21, F25", stern: true,
    frage: "Eine Zelle startet mit $p_0 = 0{,}5$. Sie wird zweimal mit $p_{occ} = 0{,}75$ als belegt und einmal mit $p_{free} = 0{,}25$ als frei gemessen. Wie groß ist $p$ danach?",
    antwort: String.raw`$l_0 = 0$. In Odds: jeder Treffer multipliziert mit $3$, die Freimessung mit $\tfrac13$. $$\text{Odds} = 3\cdot3\cdot\tfrac13 = 3, \qquad p = \frac{3}{1 + 3} = 0{,}75$$ In Log-Odds: $l = 2\cdot1{,}099 - 1{,}099 = 1{,}099$.`,
    bewertung: "Endergebnis $p = 0{,}75$. Wer Wahrscheinlichkeiten direkt addiert oder mittelt, bekommt keine Punkte."
  },
  {
    id: "k2-19", k: 2, typ: "erklaeren", folie: "F23",
    frage: "Beschreibe den Ablauf von inverse_range_sensor_model für eine Zelle $m_i$.",
    antwort: String.raw`Schwerpunkt $(x_i, y_i)$ der Zelle bestimmen. Abstand $r = \sqrt{(x_i - x)^2 + (y_i - y)^2}$ und Winkel $\phi = \operatorname{atan2}(y_i - y, x_i - x) - \theta$ zum Roboter berechnen. Den Strahl $k = \operatorname{argmin}_j|\phi - \theta_{j,sens}|$ mit dem ähnlichsten Winkel wählen. Dann prüfen:<br>1. Ist $r > \min(z_{max}, z_t^k + \alpha/2)$ oder $|\phi - \theta_{k,sens}| > \beta/2$, dann $l_0$ (nicht gesehen).<br>2. Ist $z_t^k < z_{max}$ und $|r - z_t^k| < \alpha/2$, dann $l_{occ}$.<br>3. Ist $r \le z_t^k$, dann $l_{free}$.`,
    bewertung: "Alle drei Fälle in richtiger Reihenfolge mit Bedingungen. $\\alpha$ ist die Hindernisdicke, $\\beta$ die Strahlbreite."
  },
  {
    id: "k2-20", k: 2, typ: "beschriften", folie: "F24", stern: true,
    frage: "Skizziere das Inverse Measurement Model eines 1D-Laserscanners auf einem Grid und beschrifte die drei Zellarten.",
    antwort: String.raw`Roboter unter einem Raster, ein Strahl geht senkrecht nach oben bis zum Messpunkt. Alle Zellen entlang des Strahls vor dem Messpunkt sind befahrbar und bekommen $l_{free}$ (grau). Die Zelle mit dem Messpunkt ist das Hindernis und bekommt $l_{occ}$ (dunkel). Alle übrigen Zellen sind ungesehen und bekommen $l_0$ (weiß). Es gilt $l_{occ} > l_0 > l_{free}$. Moderne Implementierungen geben an den Rändern der Messung niedrigere Wahrscheinlichkeiten wegen höherer Unsicherheit.`,
    bewertung: "Drei Zellarten mit richtiger Zuordnung. Zellen hinter dem Hindernis als frei zu markieren ist der typische Fehler."
  },
  {
    id: "k2-21", k: 2, typ: "mc", folie: "F19–F25",
    frage: "Welche Aussagen zu Occupancy Grid Mapping und Log-Odds stimmen?",
    optionen: [
      "Bei $p_0 = 0{,}5$ ist $l_0 = 0$.",
      "Occupancy Grid Mapping schätzt Posen und Karte gemeinsam.",
      "Bei $p_0 = 0{,}5$ gilt in Log-Odds $l_{occ} > 0$ und $l_{free} < 0$.",
      "Zellen außerhalb des Wahrnehmungsbereichs bleiben beim Update unverändert.",
      "Mit $p_{free} = 0{,}45$ wird eine freie Zelle schon nach einem Update fast sicher als frei erkannt."
    ],
    richtig: [0, 2, 3],
    antwort: String.raw`Richtig sind a, c und d. b ist falsch, Occupancy Grid Mapping ist Mapping mit bekannten Posen, kein SLAM. e ist falsch, $\ln(0{,}45/0{,}55) \approx -0{,}2$ ist nur schwache Evidenz. Nach einem Update ist $p = 0{,}45$.`,
    bewertung: "Punkte nur bei genau a, c und d."
  },
  {
    id: "k2-22", k: 2, typ: "aufzaehlen", folie: "F6",
    frage: "Nenne die vier SLAM-Beispiele von F6 mit ihren Datenquellen.",
    hinweis: "Vier Systeme mit Sensoren.",
    antwort: String.raw`<ol><li>SLAM Toolbox, 2D SLAM aus Odometrie und 2D-Laserscan</li><li>LIO-SAM, 3D SLAM aus IMU und 3D-Laserscan</li><li>NVBlox, 3D SLAM aus visueller Odometrie und Tiefenkamera</li><li>LVI-SAM, 3D SLAM aus IMU, 3D-Laserscan und RGB-Kamera</li></ol>`,
    bewertung: "Je System mit richtigen Sensoren ein Viertel."
  }
);
