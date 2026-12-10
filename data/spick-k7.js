/* Spickzettel-Blöcke Kapitel 7. html ist knapp, Formeln in $…$. seite ist der Vorschlag im Baukasten. */
window.SPICK = window.SPICK || [];
window.SPICK.push(
  { id: "s7-thrun", k: 7, seite: 7, titel: "PGO nach Thrun", html: String.raw`
<p>★ (1) Initialisierung: Motion Model + $u_{0:t}$ (2) Linearisierung: Constraints in $\Omega,\xi$, Jacobi (3) Reduktion → $\tilde\Omega,\tilde\xi$ nur Posen (4) Lösung $\Sigma_{0:t}=\tilde\Omega^{-1}$, $\mu_{0:t}=\Sigma_{0:t}\tilde\xi$, dann $\mu_j$ · Iteration 2–4, Taylor in $\mu$</p>
<p>Einschr.: keine Beziehung zw. Landmarken in $\Omega$ · $p(x_{0:t}|\dots)$ separat · keine Kov. über Landmarken · Aufteilung $\Omega,\xi$ nötig</p>
<p>$\tilde\Omega=\Omega_{xx}-\Omega_{xm}\Omega_{mm}^{-1}\Omega_{mx}$, $\tilde\xi=\xi_x-\Omega_{xm}\Omega_{mm}^{-1}\xi_m$ · $\mu_j=\Omega_{jj}^{-1}(\xi_j-\Omega_{jx}\mu)$</p>
<p>1D $x_b-x_a=d$: $\Omega_{aa},\Omega_{bb}\mathrel{+}=w$, $\Omega_{ab},\Omega_{ba}\mathrel{-}=w$, $\xi_a\mathrel{-}=wd$, $\xi_b\mathrel{+}=wd$ · Anker $\Omega_{00}\mathrel{+}=w$, $\xi_0\mathrel{+}=wa$</p>` },
  { id: "s7-pytorch", k: 7, seite: 7, titel: "PGO in PyTorch", html: String.raw`
<p>★ Konzepte: Tensoren, Rechen-Graph, Auto-Diff, GPU · Vorteile: keine manuellen Gradienten (auch EKF), SGD/Adam nativ, De-facto-Standard, Lie-Gruppen möglich</p>
<p>★ $e=\sum_{n-1}(o_i+z_i+x_{i,(i+1)}-(o_{i+1}+z_{i+1}))$, Knoten bei $o_i+z_i$</p>
<p>MSE $L=\frac{1}{3(n-1)}\sum e_{i,k}^2$ (Code: $3n$) · $\partial L/\partial x_{i,k}=\frac{2e_{i,k}}{3(n-1)}$</p>
<p>Epoche: forward, zero_grad, backward, step · $\theta\leftarrow\theta-\eta\nabla L$, lr 0,7 · 1D $e\leftarrow(1-2\eta)e$</p>` },
  { id: "s7-se3", k: 7, seite: 7, titel: "Moderne Bibliotheken, SE(3), Tangentialraum", html: String.raw`
<p>★ ohne sensorspez. Modelle · Auto-Diff · gekoppelte Rotationsparameter ($R^TR=I$, $\det R=1$) · 3D instabil mit Adam/SGD → 2. Ordnung · Theseus, Ceres, PyPose, GTSAM</p>
<p>★ $T_{err}=z_{ij}^{-1}(x_i^{-1}x_j)$ · $r_{ij}=\log(T_{err})$ 6D · $\min\sum\lVert r_{ij}\rVert^2$ mit LM</p>
<p>★ Mannigfaltigkeit: global nichtlinear, lokal euklidisch · $x\oplus\xi=x\exp(\xi)$, $x_j\ominus x_i=\log(x_i^{-1}x_j)$</p>
<p>SE(2): $x_i^{-1}x_j=(R_i^T(t_j-t_i),\theta_j-\theta_i)$ · $R(90°)^T=\begin{bmatrix}0&1\\-1&0\end{bmatrix}$ · $\varphi=0$: $r=t$</p>
<p>★ So What: Zustandsschätzung auch unbeobachtbar, phys. Gleichungssysteme, IK/MPC/IMU-Kalibrierung → datengetrieben</p>` },
  { id: "s7-semantic", k: 7, seite: 7, titel: "Semantic SLAM", html: String.raw`
<p>★ Ziele: Robustheit, Semantik mitkartographieren · Semantic Analysis (Texte), Semantic Segmentation (Bilder) · CV: Recognition, Segmentation, Reconstruction · Ende-zu-Ende vs. Repr. Learning + klass. Planung</p>
<p>Robustheit: modular, gekoppelt, Generalisierung (Unsicherheit)</p>
<p>★ Modular: Tiefe, opt. Fluss, VO, Loop Closure · ★ Gekoppelt: Tiefe + Fluss + Ego-Motion, nur Bildpaare</p>
<p>★ Unsicherheit reduzieren: Static World → Dynamisches ausblenden · schätzen: Bayesian (C)NN · aleatorisch = Prozessrauschen, epistemisch = Mangel an Beobachtungen</p>
<p>★ So What: weniger Mehrdeutigkeit, kontextbewusste Navigation · Limit: datengetrieben, domänensensitiv, fehlende Labels → Foundation Models (multimodal, Zero-/Few-Shot)</p>` }
);
