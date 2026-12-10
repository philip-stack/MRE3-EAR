/* Spickzettel-Blöcke Kapitel 2. html ist knapp, Formeln in $…$. seite ist der Vorschlag im Baukasten. */
window.SPICK = window.SPICK || [];
window.SPICK.push(
  { id: "s2-formate", k: 2, seite: 2, titel: "Mapping und Kartenformate", html: String.raw`
<p>★ Mapping = Messung+Pose-Paare → Karte, $p(m|z_{1:t},x_{1:t})$ · Hypothesenraum kontinuierlich, hochdim. (Lok.: $(x,y,\theta)$, SLAM: + Karte) · beachten: Kartengröße, Messrauschen, Mehrdeutigkeiten, Schleifen</p>
<table><tr><th>Format</th><th>+</th><th>−</th></tr>
<tr><td>★ Landmarken 2D/3D</td><td>wenig Speicher, direkt aus Bild/Scan</td><td>abh. von Detektion</td></tr>
<tr><td>★ Occ. Grid 2D/3D (Pixel/Voxel)</td><td>direkt aus Laserscan</td><td>freie Zellen explizit gespeichert</td></tr>
<tr><td>★ Point Cloud 3D</td><td>keine Diskretisierung, leicht erweiterbar</td><td>keine Oberfläche</td></tr>
<tr><td>★ Mesh 3D (PC + Verbindungen)</td><td>geschlossene Fläche, → PC einfach</td><td>indirekte Aufintegration (TSDF)</td></tr></table>
<p>PC → Mesh: Ball Pivoting, Alpha Shaping (hohes/niedriges α)</p>` },
  { id: "s2-speicher", k: 2, seite: 2, titel: "Fusion und speicheroptimierte Karten", html: String.raw`
<p>Fusion: Einlesen → Transformation ins gemeinsame KS → Integration · VLP-16 $20\cdot16\cdot\frac{360}{0{,}4}=288\,000$ P/s · voxel_down_sample</p>
<p>★ Octree: Voxel nach Bedarf in 8 teilen, Kante $L/2^d$, $8^d$ Voxel · KD-Tree: Generalisierung, K Dimensionen, Suche in Pointclouds</p>
<p>★ ESDF: Abstand zum nächsten Hindernis · TSDF: trunkierte ESDF, ferne Hindernisse irrelevant, $\operatorname{clamp}(d/\tau,-1,1)$</p>
<p>Radiance Fields: Training = Mapping, Inferenz = Auslesen · NeRF (MLP, Ray-Tracing) · Gaussian Splatting (anisotrope 3D-Gauß, Rasterisierung)</p>` },
  { id: "s2-ogm", k: 2, seite: 2, titel: "Occupancy Grid Mapping", html: String.raw`
<p>★ bekannte Posen · binärer Bayes Filter · $p(m|z_{1:t},x_{1:t})$ · konvergiert zu fast binärem Grid</p>
<p>$l=\ln\frac{p}{1-p}$ · $p=1-\frac{1}{1+e^l}$ · $l_0=\ln\frac{p(m_i)}{1-p(m_i)}$ ($=0$ bei 0,5)</p>
<p>$l_{t,i}=l_{t-1,i}+\text{ism}(m_i,x_t,z_t)-l_0$ im Sichtbereich, sonst $l_{t-1,i}$</p>
<p>Odds multiplizieren: 2× $p_{occ}=0{,}75$ → Odds 9 → $p=0{,}9$ · $\ln2=0{,}693$, $\ln3=1{,}099$</p>
<p>F25: $p_{occ}=0{,}75$ ($l=1{,}1$), $p_{free}=0{,}45$ ($l=-0{,}2$)</p>` },
  { id: "s2-irsm", k: 2, seite: 2, titel: "Inverse Range Sensor Model", html: String.raw`
<p>$r=\sqrt{(x_i-x)^2+(y_i-y)^2}$, $\phi=\operatorname{atan2}(y_i-y,x_i-x)-\theta$, $k=\operatorname{argmin}|\phi-\theta_{j,sens}|$</p>
<p>1. $r>\min(z_{max},z^k+\frac\alpha2)$ oder $|\phi-\theta_k|>\frac\beta2$ → $l_0$ · 2. $z^k<z_{max}$ und $|r-z^k|<\frac\alpha2$ → $l_{occ}$ · 3. $r\le z^k$ → $l_{free}$</p>
<p>★ $l_{occ}>l_0>l_{free}$ (Folie: ≈1 / ≈0 sind p-Werte) · moderne Impl.: Ränder der Messung niedriger gewichtet</p>` }
);
