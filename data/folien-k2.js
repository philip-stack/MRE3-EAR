/* Folienerklärungen Kapitel 2 */
window.FOLIEN = window.FOLIEN || [];
window.FOLIEN.push(
  {
    k: 2, n: 4, titel: "Zusammenfassung erste Einheit",
    kern: "Der Fehler wächst mit der Strecke, deshalb wechseln sich Schätzung und Korrektur ab.",
    erkl: String.raw`<p>Zwei Fehlerquellen sind genannt. Das Motion Model stimmt wegen <strong>Schlupf</strong> nicht genau, und auch <strong>Messungen</strong> sind fehlerhaft.</p><p>Online SLAM korrigiert nur die aktuelle Pose, Full SLAM alle vergangenen. Das Bild ist die linearisierte Kinematik aus Kapitel 1.</p>`,
    merk: ["Zwei Fehlerquellen: Schlupf und Messfehler", "Lösung: Schätzung ↔ Korrektur"]
  },
  {
    k: 2, n: 6, titel: "Datenquellen",
    kern: "Vier fertige SLAM-Systeme unterscheiden sich vor allem darin, welche Sensoren sie nutzen.",
    erkl: String.raw`<p>Beachte das Muster. Jedes System kombiniert eine Quelle für die <em>Bewegung</em> mit einem Sensor für die <em>Umgebung</em>.</p><table><thead><tr><th>System</th><th>Bewegung</th><th>Umgebung</th></tr></thead><tbody><tr><td>SLAM Toolbox (2D)</td><td>Odometrie</td><td>2D-Laserscan</td></tr><tr><td>LIO-SAM (3D)</td><td>IMU</td><td>3D-Laserscan</td></tr><tr><td>NVBlox (3D)</td><td>visuelle Odometrie</td><td>Tiefenkamera</td></tr><tr><td>LVI-SAM (3D)</td><td>IMU</td><td>3D-Laserscan und RGB-Kamera</td></tr></tbody></table><p>Merkhilfe für die Namen: L wie LiDAR, V wie Visual, I wie Inertial.</p>`,
    merk: ["System und Sensoren zuordnen können"]
  },
  {
    k: 2, n: 7, stern: true, titel: "Kartenmanipulation",
    kern: "Mapping schätzt die wahrscheinlichste Karte aus Messungen und Posen, und der Suchraum ist riesig.",
    erkl: String.raw`<p>Mapping führt Paare aus Messung und Pose zu einer Karte zusammen. Gesucht ist $p(m \mid z_{1:t}, x_{1:t})$. Lies das als »wie wahrscheinlich ist diese Karte, wenn ich all das gesehen habe und dort war«.</p><p>Der <strong>Hypothesenraum</strong> ist die Menge aller denkbaren Lösungen. Bei der Lokalisierung sind das nur drei Zahlen $(x, y, \theta)$. Bei SLAM kommt die ganze Karte dazu. Der Raum ist kontinuierlich und hochdimensional, also unendlich groß. Man muss ihn eingrenzen, zum Beispiel durch ein Raster mit endlicher Auflösung (eigene Ergänzung).</p>`,
    merk: ["Definition Mapping mit Formel", "Hypothesenraum Lokalisierung gegen SLAM", "Vier Dinge beachten: Kartengröße, Messrauschen, Mehrdeutigkeiten, Schleifen"]
  },
  {
    k: 2, n: 8, stern: true, titel: "Kartenformate 1: Landmarken und Occupancy Grid",
    kern: "Eine Landmarkenliste ist klein, ein Occupancy Grid sagt dir, wo du fahren kannst.",
    erkl: String.raw`<p><strong>Landmarkenliste.</strong> Wie eine Liste markanter Punkte in der Stadt. Sie braucht kaum Speicher und kommt direkt aus Bildern oder Scans. Ohne gute Landmarken-Erkennung funktioniert sie nicht. Ob der Weg dazwischen frei ist, steht nicht drin.</p><p><strong>Occupancy Grid.</strong> Wie kariertes Papier. Jedes Kästchen speichert, ob es befahrbar ist. In 2D heißen die Kästchen Pixel, in 3D Voxel. Es entsteht direkt aus dem Laserscan. Der Nachteil ist, dass auch die leeren Felder Speicher kosten.</p>`,
    merk: ["Je Format eine Definition, Vor- und Nachteile", "Pixel in 2D, Voxel in 3D", "Nachteil Grid: freie Felder werden explizit gespeichert"]
  },
  {
    k: 2, n: 9, stern: true, titel: "Kartenformate 2: Point Cloud und Mesh",
    kern: "Eine Point Cloud ist eine lose Punktliste, ein Mesh verbindet die Punkte zu Flächen.",
    erkl: String.raw`<p><strong>Point Cloud.</strong> Eine unstrukturierte Liste von 3D-Punkten. Nichts wird gerundet, neue Messungen hängt man einfach an. Zwischen den Punkten ist aber nichts, es gibt keine Oberfläche.</p><p><strong>Mesh.</strong> Eine Liste von Polygonen, also Punkte plus Verbindungen. Es bildet geschlossene Flächen. Vom Mesh zur Point Cloud ist es leicht, man lässt die Verbindungen weg. Neue Messungen einzubauen geht nur <em>indirekt</em>, etwa über eine TSDF.</p>`,
    merk: ["Je Format eine Definition, Vor- und Nachteile", "Mesh = Point Cloud + Verbindungen", "Vergleichstabelle aller vier Formate können"]
  },
  {
    k: 2, n: 10, titel: "Von der Point Cloud zum Mesh",
    kern: "Verbindungen, die einmal weg sind, muss man mühsam rekonstruieren.",
    erkl: String.raw`<p>Alle vier Hasen stammen aus derselben Punktwolke. Ganz links die Punkte. Beim <strong>Ball Pivoting</strong> rollt eine gedachte Kugel über die Punkte und verbindet, was sie berührt. Beim <strong>Alpha Shaping</strong> entscheidet der Parameter Alpha über den Detailgrad. Hohes Alpha gibt eine grobe Hülle, niedriges Alpha lässt Löcher.</p>`,
    merk: ["Warum die Richtung Point Cloud → Mesh schwierig ist", "Zwei Verfahren: Ball Pivoting, Alpha Shaping", "Wirkung von Alpha"]
  },
  {
    k: 2, n: 11, titel: "Point Cloud Fusion 1",
    kern: "Drei Schritte machen aus Einzelscans eine Karte, aber die Datenmenge wird schnell zu groß.",
    erkl: String.raw`<p>Weil die Pose von außen bekannt ist, bleibt nur einlesen, in ein gemeinsames Koordinatensystem transformieren und anhängen.</p><p>Die Rechnung zur Datenmenge lautet $$20\ \text{Hz} \cdot 16\ \text{Ebenen} \cdot \frac{360^\circ}{0{,}4^\circ} = 20 \cdot 16 \cdot 900 = 288.000\ \text{Punkte/s}$$ Nach 20 Sekunden sind das fast 6 Millionen Punkte. Selbst ein starker Rechner schafft das nicht mehr in Echtzeit.</p>`,
    merk: ["Drei Schritte in Reihenfolge", "Punktrate selbst berechnen können (Rate · Ebenen · 360/Auflösung)"]
  },
  {
    k: 2, n: 12, titel: "Point Cloud Fusion 2: Code",
    kern: "Der Code macht genau die drei Schritte und dünnt danach die Punkte aus.",
    erkl: String.raw`<ol><li><code>lookup_transform</code> holt die Pose des Sensors zum Zeitpunkt des Scans.</li><li><code>rostf2mat</code> macht daraus eine 4×4-Transformationsmatrix.</li><li><code>transform(T_mat)</code> dreht und verschiebt den Scan, <code>+</code> hängt ihn an die Karte.</li><li><code>voxel_down_sample</code> behält pro Würfel nur einen Punkt.</li><li><code>publish</code> schickt die Karte zur Anzeige.</li></ol><p>Der Zeitstempel in der ersten Zeile ist wichtig. Man braucht die Pose von damals, nicht die von jetzt.</p>`,
    merk: ["Jede Codezeile einem Schritt von F11 zuordnen können"]
  },
  {
    k: 2, n: 13, titel: "Point Cloud Fusion 3: Ergebnis",
    kern: "Mit Voxel Downsampling läuft das Mapping auch nach einer Minute noch.",
    erkl: String.raw`<p>Auf F11 war nach 20 Sekunden Schluss. Hier sind es schon rund 60 Sekunden, weil die Punktzahl durch das Ausdünnen begrenzt bleibt. Der Preis ist weniger Detail.</p>`,
    merk: ["Zweck von Voxel Downsampling: Datenmenge begrenzen"]
  },
  {
    k: 2, n: 14, stern: true, titel: "Speicheroptimierung 1: Octree und KD-Tree",
    kern: "Ein Octree teilt den Raum nur dort fein auf, wo es Details gibt.",
    erkl: String.raw`<p><strong>Octree.</strong> Man beginnt mit einem großen Würfel. Ist er teilweise belegt, teilt man ihn in 8 kleinere. Leere Würfel bleiben groß. So spart man genau den Speicher, den das normale Grid für leere Felder verschwendet.</p><p>Warum 8? Jede der drei Achsen wird halbiert, $2^3 = 8$.</p><p>Das Baumbild zeigt den Nutzen. Lässt man die unteren Ebenen weg, wird die Karte gröber, ohne dass man sie neu bauen muss.</p><p><strong>KD-Tree.</strong> Teilt anhand von K Dimensionen und ist die Basis für schnelle Suche in großen Punktwolken, zum Beispiel nach dem nächsten Nachbarn.</p>`,
    merk: ["Octree: bei Bedarf in 8 Voxel teilen, kleinere Voxel bei mehr Detail", "Ebenen weglassen ändert die Qualität dynamisch", "KD-Tree: Unterteilung nach K Dimensionen, Basis für Suche"],
    achtung: "Die Folie nennt den KD-Tree eine Generalisierung des Octrees. In der Literatur teilt ein KD-Tree pro Ebene nur entlang einer Achse in zwei Teile."
  },
  {
    k: 2, n: 15, stern: true, titel: "Speicheroptimierung 2: ESDF und TSDF",
    kern: "Statt »belegt oder frei« speichert jede Zelle den Abstand zum nächsten Hindernis.",
    erkl: String.raw`<p><strong>ESDF.</strong> Jeder Punkt kennt seine Entfernung zum nächsten Hindernis. Das ist praktisch für die Planung, weil man sofort weiß, wie viel Platz noch ist.</p><p><strong>TSDF.</strong> Dasselbe, aber abgeschnitten (truncated). Weit weg vom Hindernis interessiert der genaue Wert nicht.</p><p>Lies die Farbskala im Bild. Rot vor der Wand ist positiv bis $1$, die Oberfläche selbst ist $0$, blau hinter der Wand ist negativ bis $-1$. Die Oberfläche liegt also genau beim <strong>Nulldurchgang</strong>. Schraffiert ist alles, was außerhalb des Sichtfelds liegt.</p>`,
    merk: ["Beide Abkürzungen ausschreiben", "TSDF = trunkierte, in bestimmtem Bereich festgelegte ESDF", "Grund: Hindernisse in zu hohem Abstand nicht relevant", "Vorzeichen: vor der Oberfläche positiv, auf ihr 0, dahinter negativ"]
  },
  {
    k: 2, n: 16, titel: "Radiance Fields",
    kern: "Ein Radiance Field lernt die Szene so, dass man sie aus jedem Blickwinkel neu rendern kann.",
    erkl: String.raw`<p>Hier ist die Karte ein trainiertes Modell. Die drei Gleichsetzungen sind der Kern.</p><ul><li>Trainingsdaten = Messungen + Posen</li><li>Training = Mappingvorgang</li><li>Inference = Auslesen der statischen Karte</li></ul><p><strong>NeRF</strong> steckt die Szene in ein neuronales Netz und verfolgt Strahlen (Ray-Tracing). <strong>Gaussian Splatting</strong> speichert eine Liste von länglichen 3D-Gauß-Wolken und zeichnet sie per Rasterisierung. Anisotrop heißt, dass die Wolken in verschiedene Richtungen verschieden breit sind.</p>`,
    merk: ["Drei Gleichsetzungen", "NeRF: Netz + Ray-Tracing, Gaussian Splatting: Gauß-Liste + Rasterisierung"]
  },
  {
    k: 2, n: 17, titel: "Beispiel NeRF",
    kern: "Das Bild ist kein Foto, sondern aus dem gelernten Modell gerendert.",
    erkl: String.raw`<p>Man sieht feine Pflanzenblätter und Spiegelungen. So etwas schaffen Point Cloud oder Grid nicht. An den Rändern erkennt man Unschärfen, dort gab es wenige Trainingsbilder.</p>`,
    merk: ["Nur Anschauung"]
  },
  {
    k: 2, n: 19, stern: true, titel: "Occupancy Grid Mapping 1",
    kern: "Mehrere unsichere Scans mit bekannten Posen ergeben zusammen eine klare Karte.",
    erkl: String.raw`<p>Die wichtigste Voraussetzung steht ganz oben, nämlich <strong>bekannte Posen</strong>. OGM ist also noch kein SLAM.</p><p>Jede Zelle wird für sich geschätzt. Sie ist belegt oder frei, deshalb reicht ein <em>binärer</em> Bayes Filter. Jede neue Messung schiebt den Wert ein Stück in eine Richtung. Nach wenigen Updates sind die Zellen fast sicher belegt oder fast sicher frei.</p>`,
    merk: ["Mapping mit bekannten Posen", "Ziel: probabilistische Fusionierung redundanter Messungen", "Binärer Bayes Filter, schätzt $p(m \\mid z_{1:t}, x_{1:t})$", "Konvergiert nach wenigen Updates zu annähernd binärem Grid"]
  },
  {
    k: 2, n: 20, titel: "Occupancy Grid Mapping 2: Beispiel",
    kern: "Viele schwache Ultraschallmessungen addieren sich zu einer brauchbaren Karte.",
    erkl: String.raw`<p>Links oben ist die Startkarte. Jedes kleine Bild ist der Beitrag eines Sweeps, ein ungenauer Kegel. Das Plus ist wörtlich gemeint, denn in Log-Odds wird addiert. Rechts unten steht das Ergebnis.</p>`,
    merk: ["Prinzip: Einzelbeiträge werden aufaddiert"]
  },
  {
    k: 2, n: 21, titel: "Occupancy Grid Mapping 3: Algorithmus",
    kern: "Für jede Zelle im Sichtfeld wird ein Wert addiert, alle anderen bleiben gleich.",
    erkl: String.raw`<p>In Worten: Gehe alle Zellen durch. Liegt die Zelle im Wahrnehmungsbereich der Messung, dann $$l_{t,i} = l_{t-1,i} + \text{inverse\_sensor\_model}(m_i, x_t, z_t) - l_0$$ Sonst bleibt $l_{t,i} = l_{t-1,i}$.</p><p>Der Abzug von $l_0$ verhindert, dass das Vorwissen in jedem Schritt neu mitgezählt wird. Bei $p_0 = 0{,}5$ ist $l_0 = 0$ und fällt weg.</p>`,
    merk: ["Update-Gleichung am Zettel", "Bedeutung von $l_0$"]
  },
  {
    k: 2, n: 22, titel: "Log-Odds",
    kern: "Mit Log-Odds wird aus Multiplizieren Addieren, und Werte nahe 0 und 1 machen keine Probleme.",
    erkl: String.raw`<p>Odds kennst du vom Wetten, »drei zu eins«. Der Logarithmus davon ist $$l = \log\frac{p}{1-p}$$</p><table><thead><tr><th>$p$</th><th>Odds</th><th>$l$</th></tr></thead><tbody><tr><td>0,5</td><td>1</td><td>0 (weiß nichts)</td></tr><tr><td>0,75</td><td>3</td><td>1,099 (eher belegt)</td></tr><tr><td>0,25</td><td>1/3</td><td>−1,099 (eher frei)</td></tr></tbody></table><p>Positiv heißt eher belegt, negativ eher frei. Zurück geht es mit $p = 1 - \frac{1}{1 + e^l}$.</p>`,
    merk: ["Formel und Umkehrung", "Grund: keine numerischen Instabilitäten bei $p \\approx 0$ und $p \\approx 1$", "Ohne Taschenrechner über Odds rechnen: Odds multiplizieren statt $l$ addieren"]
  },
  {
    k: 2, n: 23, titel: "Inverse Measurement Model: Algorithmus",
    kern: "Der Algorithmus entscheidet für jede Zelle, ob sie vor, auf oder hinter dem Treffer liegt.",
    erkl: String.raw`<p>Zeile für Zeile in Worten.</p><ol><li>Zeile 3 und 4: Abstand $r$ und Winkel $\phi$ der Zelle relativ zum Roboter.</li><li>Zeile 5: Welcher Laserstrahl $k$ passt am besten zum Winkel?</li><li>Zeile 6: Liegt die Zelle hinter dem Treffer oder außerhalb des Strahls, dann weiß man nichts. Rückgabe $l_0$.</li><li>Zeile 8: Liegt sie genau beim gemessenen Abstand, dann ist dort ein Hindernis. Rückgabe $l_{occ}$.</li><li>Zeile 10: Liegt sie davor, ist der Strahl hindurchgeflogen. Rückgabe $l_{free}$.</li></ol><p>$\alpha$ ist die Dicke des Hindernisses, $\beta$ die Breite des Strahls.</p>`,
    merk: ["Für gegebene Zahlen entscheiden: $l_0$, $l_{occ}$ oder $l_{free}$", "Bedeutung von $\\alpha$, $\\beta$, $z_{max}$"]
  },
  {
    k: 2, n: 24, stern: true, titel: "Inverse Measurement Model: Bild",
    kern: "Der Strahl macht alle Felder davor frei, das Feld am Treffer belegt und lässt den Rest unbekannt.",
    erkl: String.raw`<p>Im Bild steht der Roboter unten und schießt einen Strahl nach oben. Grau sind die durchflogenen Felder, dunkelblau ist der Treffer, weiß sind die Felder ohne Information.</p><p>Moderne Implementierungen machen keinen harten Übergang. An den <strong>Rändern</strong> der Messung nehmen sie niedrigere Wahrscheinlichkeiten, weil dort die Unsicherheit höher ist.</p>`,
    merk: ["Drei Feldarten mit $l_{free}$, $l_{occ}$, $l_0$ im Bild beschriften", "$l_{occ} > l_0$ und $l_{free} < l_0$", "Moderne Erweiterung an den Rändern samt Begründung"],
    achtung: "Die Beispielwerte ≈1 und ≈0 auf der Folie sind Wahrscheinlichkeiten, keine Log-Odds. In Log-Odds ist $l_{occ}$ positiv und $l_{free}$ negativ, wenn $l_0 = 0$."
  },
  {
    k: 2, n: 25, titel: "Occupancy Grid Mapping in Code",
    kern: "Zwei kurze Umrechnungsfunktionen und eine Addition, mehr ist es nicht.",
    erkl: String.raw`<p><code>prob2log</code> und <code>log2prob</code> sind genau die Formeln von F22. Das Update für eine belegte Zelle addiert $$\log\tfrac{0{,}75}{0{,}25} - \log\tfrac{0{,}5}{0{,}5} = \log 3 - 0 \approx 1{,}099$$ Nach zwei Treffern sind die Odds $3 \cdot 3 = 9$, also $p = 9/10 = 0{,}9$. Für freie Zellen nimmt man $p_{free} = 0{,}45$. Das ist nur schwache Evidenz, deshalb braucht es viele Durchgänge, bis eine Zelle sicher frei ist.</p>`,
    merk: ["Mehrere Updates per Hand rechnen, am schnellsten über Odds"]
  },
  {
    k: 2, n: 26, titel: "Mapping: So What?",
    kern: "Bisher war die Pose gegeben, der nächste Schritt optimiert Pose und Karte gemeinsam.",
    erkl: String.raw`<p>Die folgenden Algorithmen arbeiten mit Landmarken. Das ergibt eine <strong>spärliche</strong> Karte, die zum Lokalisieren reicht. Zum Fahren baut man zusätzlich eine <strong>dichte</strong> Karte wie das Occupancy Grid. Moderne Systeme lokalisieren direkt in dichten Karten.</p>`,
    merk: ["Spärliche gegen dichte Karte", "Warum das noch kein SLAM ist"]
  }
);
