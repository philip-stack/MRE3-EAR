/* Spickzettel-Blöcke Kapitel 6. html ist knapp, Formeln in $…$. seite ist der Vorschlag im Baukasten. */
window.SPICK = window.SPICK || [];
window.SPICK.push(
  { id: "s6-grund", k: 6, seite: 6, titel: "Graph SLAM Grundlagen", html: String.raw`
<p>★ EKF: Filtering, Online $p(x_t|z_{1:t},u_{1:t},x_0)$, akt. Pose · Graph: Smoothing, Full $p(x_{1:t}|z_{1:t},u_{1:t},x_0)$, alle Posen, Graph = Log-Likelihood</p>
<p>★ Knoten = Pose · Kante = räuml. Constraint (Bewegung/Messung) · wahrscheinlichste Konfiguration, min. Fehler</p>
<p>★ Sensordaten → Front-End (Graph-Erstellung) → Graph (Knoten, Kanten) → Back-End (Optimierung) → Positionen der Knoten → Front-End · konsistente Karte verkleinert Suchraum</p>
<p>★ F19: Constraints hochdim./nichtlinear → Filtern (Ausreißer) · ML-Assoziation · Assoziation ändert Topologie → nach Opt. neu evaluieren · braucht initiale Schätzung</p>` },
  { id: "s6-se2", k: 6, seite: 6, titel: "Notation und SE(2)", html: String.raw`
<p>★ $x_i$ Pose (SE(2)/SE(3)) · $z_{ij}$ Messung zw. $x_i,x_j$ · $u_i$ Odometrie · $c_i$ Loop Closure</p>
<p>★ $x_i\oplus z_i\to x_{i+1}$ · $x_i\ominus x_j\to z_{ij}$ (Lit.: $z_{ij}=x_i^{-1}x_j$)</p>
<p>★ $M=\begin{bmatrix}R&t\\0&1\end{bmatrix}$, $\oplus$: $M_iM_j$, $\ominus$: $M^{-1}$ · Rot.+Transl. gleichzeitig (nicht $T(n)\times SO(n)$)</p>
<p>$M=\begin{bmatrix}c&-s&x\\s&c&y\\0&0&1\end{bmatrix}$, $M^{-1}=\begin{bmatrix}R^T&-R^Tt\\0&1\end{bmatrix}$ · $M_1M_2$: $R_1t_2+t_1$</p>
<p>SE(2): 9 Einträge, 3 DoF · SE(3): 16, 6 DoF · SO(3): 9, 3</p>` },
  { id: "s6-frontend", k: 6, seite: 6, titel: "Front-End, Ω, Loop Closure", html: String.raw`
<p>★ Kanten: Odometrie $x_i\oplus u_i\to x_j$ · virtuell $x_i\oplus z_{ij}\to x_j$</p>
<p>F20: (a) $x_1,m_1$ + Beobachtung · (b) $x_1\to x_2$ · (c) $x_3,x_4,m_2..m_4$</p>
<p>★ $\Omega=\Sigma^{-1}$, $\xi=\Sigma^{-1}\mu$ · $\Omega_{ij}$: Sicherheit Beziehung $i,j$ · symm., pos. semidef., sparse · $d_M^2=(x-\mu)^T\Omega(x-\mu)$</p>
<p>2×2: $\Sigma^{-1}=\frac1{ad-b^2}\begin{bmatrix}d&-b\\-b&a\end{bmatrix}$</p>
<p>★ Loop Closure: starke Kanten, zusätzl. Messungen, kumulativer Fehler ↓, verbindet nicht aufeinanderfolgende Posen · $x_\text{loop}\oplus z_\text{closure}\to x_\text{current}$</p>
<p>Low Drift: kleine eukl./Mahalanobis-Dist., FPFH+RANSAC, zu weit → ausschließen · VPR: ViT, global+lokal</p>` },
  { id: "s6-backend", k: 6, seite: 6, titel: "Back-End und Pose Graph", html: String.raw`
<p>★ $\hat z_{ij}=f_{ij}(x_i,x_j)$, Ziel: $x$, das $z_{ij}$ am besten erklärt</p>
<p>★ $e_{ij}=z_{ij}^{-1}\ominus(x_i^{-1}\oplus x_j)$ = $t2v(Z_{ij}^{-1}X_i^{-1}X_j)$</p>
<p>★ $F(x)=\sum e_{ij}^T\Omega_{ij}e_{ij}$, $x^*=\arg\min F$ · Winkel 0: $e=(x_j-x_i)-z$</p>
<p>★ F31: Knoten $x_i,x_j$ · virtuelle Messung · Messung von $x_j$ aus $x_i$ · Kante $\langle z_{ij},\Omega_{ij}\rangle$ (Ellipse) · Fehler $e_{ij}$</p>
<p>★ So What: Parameter = Transformationen am Graphen · Fehler aus Redundanz · schrittweise anpassen · $x_1$ und $z_{ij}$ fest</p>` },
  { id: "s6-gd", k: 6, seite: 6, titel: "Loss und Gradient Descent", html: String.raw`
<p>Fitting: Parameter so setzen, dass Modell Daten bestmöglich widerspiegelt · $y=kx+d$</p>
<p>★ Loss: bewertet Fit, Ziel globales Minimum · 1 Param. Linie, 2 Ebene, ≥3 nicht darstellbar</p>
<p>GD: (1) Gradient (2) Richtung geringster Fehler (3) kleine Schritte $\eta$ · $\theta_{t+1}=\theta_t-\eta\nabla_\theta L(\theta_t)$</p>
<p>MSE $L=\frac1N\sum r_i^2$, $r_i=kx_i+d-y_i$ · $\partial_k L=\frac2N\sum r_ix_i$ · $\partial_d L=\frac2N\sum r_i$</p>` }
);
