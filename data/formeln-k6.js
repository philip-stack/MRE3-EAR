/* Formelblatt Kapitel 6. tex ist Display-LaTeX ohne Begrenzer. */
window.FORMELN = window.FORMELN || [];
window.FORMELN.push({
  k: 6, titel: "Einführung Graph SLAM",
  items: [
    { name: "SLAM-Problem (Wiederholung)", folie: "F4", tex: String.raw`p(x_t, m \mid z_{1:t}, u_{1:t}) = p(x_1, \dots, x_t, m \mid u_1, \dots, u_t, z_1, \dots, z_t)`, sym: "x Pose, m Karte, z Messungen, u Controls", quirk: "Links Online-, rechts Full-SLAM-Posterior. Gleich sind sie erst nach Integration über x₁ … x_{t−1}." },
    { name: "MHT-Update je Hypothese", folie: "F6", tex: String.raw`K_{H_i} = \bar\Sigma_{H_i}H^T(H\bar\Sigma_{H_i}H^T + R)^{-1}, \quad x_{H_i} = \bar x_{H_i} + K_{H_i}(z_t - h(\bar x_{H_i})), \quad \Sigma_{H_i} = (I - K_{H_i}H)\bar\Sigma_{H_i}`, sym: "H = H(z_t) Jakobimatrix, Gewichtung nach p(z_t | x_t, m_t)", quirk: "R steht hier für das Messrauschen, in Kapitel 3 heißt es Q." },
    { name: "Online SLAM (EKF, Filtering)", folie: "F8 ★", tex: String.raw`p(x_t \mid z_{1:t}, u_{1:t}, x_0)`, sym: "Posterior über die aktuelle Pose", quirk: "Bei Thrun und Grisetti mit Karte: p(x_t, m | z_{1:t}, u_{1:t})." },
    { name: "Full SLAM (Graph, Smoothing)", folie: "F8 ★", tex: String.raw`p(x_{1:t} \mid z_{1:t}, u_{1:t}, x_0)`, sym: "Posterior über alle Posen", quirk: "In der Literatur p(x_{1:t}, m | z_{1:t}, u_{1:t})." },
    { name: "Kompositionsoperatoren", folie: "F14 ★", tex: String.raw`x_i \oplus z_i \to x_{i+1}, \qquad x_i \ominus x_j \to z_{ij}`, sym: "⊕ Komposition, ⊖ relative Transformation", quirk: "Literatur und Foliensatz 7: z_ij ≈ x_j ⊖ x_i = x_i⁻¹x_j." },
    { name: "Transformation in SE(n)", folie: "F15 ★", tex: String.raw`M = \begin{bmatrix} R & t \\ 0 & 1 \end{bmatrix}, \quad t \in \mathbb R^n,\ R \in SO(n), \quad \oplus: M_iM_j, \quad \ominus: M^{-1}`, quirk: "SE(n) ist die Spezielle Euklidische Gruppe, F14 und F15 sagen »Euklidische Gruppe«." },
    { name: "SE(2)-Matrix und Inverse (eigene Ergänzung)", tex: String.raw`M = \begin{bmatrix} \cos\theta & -\sin\theta & x \\ \sin\theta & \cos\theta & y \\ 0 & 0 & 1 \end{bmatrix}, \qquad M^{-1} = \begin{bmatrix} R^T & -R^Tt \\ 0 & 1 \end{bmatrix}`, sym: "M₁M₂: Rotation R₁R₂, Translation R₁t₂ + t₁" },
    { name: "Relative Pose (eigene Ergänzung)", tex: String.raw`z_{ij} = M_i^{-1}M_j`, sym: "x_j aus Sicht von x_i, Kontrolle x_i ⊕ z_ij = x_j" },
    { name: "Kanten im Graphen", folie: "F18 ★", tex: String.raw`\text{Odometrie } x_i \oplus u_i \to x_j, \qquad \text{virtuell } x_i \oplus z_{ij} \to x_j` },
    { name: "Kanonische Form", folie: "F21–F22 ★", tex: String.raw`\Omega = \Sigma^{-1}, \qquad \xi = \Sigma^{-1}\mu`, sym: "Ω Informationsmatrix, ξ Informationsvektor", quirk: "F21: Ω positiv semidefinit. Als Inverse einer Kovarianz positiv definit, im Graph ohne Anker nur semidefinit." },
    { name: "Mahalanobis-Distanz mit Ω", folie: "F21", tex: String.raw`d_M^2 = (x - \mu)^T\,\Omega\,(x - \mu)`, quirk: "F21 nennt es Mahalanobis-Distanz, die Form ist ihr Quadrat." },
    { name: "Schleifenschlusskante", folie: "F23 ★", tex: String.raw`x_\text{loop} \oplus z_\text{closure} \to x_\text{current}, \qquad e_\text{loop}(x_\text{loop}, x_\text{current})` },
    { name: "Beobachtungsfunktion", folie: "F28 ★", tex: String.raw`\hat z_{ij} = f_{ij}(x_i, x_j)`, sym: "Ziel: x, das die Messungen z_ij am besten erklärt" },
    { name: "Fehler einer Kante", folie: "F29 ★", tex: String.raw`e_{ij}(x_i, x_j) = z_{ij}^{-1} \ominus (x_i^{-1} \oplus x_j)`, sym: "Fehler zwischen den Posen zu den Zeitpunkten i und j", quirk: "Mischt ⊖ und Inverse. Grisetti: e_ij = t2v(Z_ij⁻¹ (X_i⁻¹ X_j))." },
    { name: "Fehler nach Grisetti (eigene Ergänzung)", tex: String.raw`e_{ij} = t2v\!\left(Z_{ij}^{-1}\,X_i^{-1}X_j\right)`, sym: "e_ij = 0, wenn Vorhersage und Messung übereinstimmen" },
    { name: "Zielfunktion Graphoptimierung", folie: "F30 ★", tex: String.raw`F(x) = \sum_{\langle i,j\rangle} e_{ij}^T\Omega_{ij}e_{ij}, \qquad x^* = \operatorname*{argmin}_x F(x)` },
    { name: "Kante im Pose Graph", folie: "F31 ★", tex: String.raw`\langle z_{ij}, \Omega_{ij}\rangle`, sym: "Messung und ihre Unsicherheit" },
    { name: "Lineares Modell", folie: "F33", tex: String.raw`y = k\cdot x + d`, sym: "k Steigung, d Achsenabschnitt" },
    { name: "MSE und Gradient (eigene Ergänzung)", tex: String.raw`L = \frac1N\sum (kx_i + d - y_i)^2, \quad \frac{\partial L}{\partial k} = \frac2N\sum r_ix_i, \quad \frac{\partial L}{\partial d} = \frac2N\sum r_i`, sym: "r_i = kx_i + d − y_i", quirk: "F34: »1 Parameter → Linie, 2 → Ebene« meint den Graphen der Fehlerfunktion (Kurve, Fläche)." },
    { name: "Gradient Descent Update", folie: "F36", tex: String.raw`\theta_{t+1} = \theta_t - \eta\,\nabla_\theta L(\theta_t)`, sym: "θ Parameter, η Lernrate, L Loss, t Schritt" }
  ]
});
