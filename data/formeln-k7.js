/* Formelblatt Kapitel 7. tex ist Display-LaTeX ohne Begrenzer. */
window.FORMELN = window.FORMELN || [];
window.FORMELN.push({
  k: 7, titel: "Pose Graph Optimierung und Semantic SLAM",
  items: [
    { name: "Lösung des reduzierten Graphen", folie: "F8 ★", tex: String.raw`\Sigma_{0:t} = \tilde\Omega^{-1}, \qquad \mu_{0:t} = \Sigma_{0:t}\,\tilde\xi`, sym: "Ω̃, ξ̃ reduzierte Informationsmatrix und -vektor, nur Posen" },
    { name: "Posterior der Trajektorie", folie: "F9", tex: String.raw`p(x_{0:t} \mid z_{1:t}, u_{1:t}, c_{1:t}) \sim \mathcal N(\xi, \Omega)`, sym: "kanonische Form, Ω = Σ⁻¹, ξ = Σ⁻¹μ", quirk: "Kanonische Form, nicht Mittelwert und Kovarianz. Thrun schreibt N⁻¹(ξ, Ω), für die Posen nach der Reduktion mit ξ̃ und Ω̃." },
    { name: "Aufteilung von Ω und ξ", folie: "F9", tex: String.raw`\Omega = \begin{pmatrix} \Omega_{x_{0:t},x_{0:t}} & \Omega_{x_{0:t},m} \\ \Omega_{m,x_{0:t}} & \Omega_{m,m} \end{pmatrix}, \qquad \xi = \begin{pmatrix} \xi_{x_{0:t}} \\ \xi_m \end{pmatrix}`, sym: "m Karte (Landmarken)" },
    { name: "Reduktion, Schur-Komplement (eigene Ergänzung)", tex: String.raw`\tilde\Omega = \Omega_{x,x} - \Omega_{x,m}\Omega_{m,m}^{-1}\Omega_{m,x}, \qquad \tilde\xi = \xi_x - \Omega_{x,m}\Omega_{m,m}^{-1}\xi_m`, sym: "nach Probabilistic Robotics Kap. 11" },
    { name: "Landmarke nach der Lösung (eigene Ergänzung)", tex: String.raw`\mu_j = \Omega_{j,j}^{-1}\left(\xi_j - \Omega_{j,x}\,\mu_{0:t}\right)`, sym: "Zeile j von Ω μ = ξ" },
    { name: "1D-Constraint eintragen (eigene Ergänzung)", tex: String.raw`x_b - x_a = d:\ \ \Omega_{aa}, \Omega_{bb} \mathrel{+}= w,\ \ \Omega_{ab}, \Omega_{ba} \mathrel{-}= w,\ \ \xi_a \mathrel{-}= wd,\ \ \xi_b \mathrel{+}= wd`, sym: "w Gewicht = 1/Varianz, Anker x₀ = a: Ω₀₀ += w, ξ₀ += w a" },
    { name: "Vereinfachte Fehlerfunktion", folie: "F12 ★", tex: String.raw`e = \sum_{n-1}\Big(o_i + z_i + x_{i,(i+1)} - \big(o_{i+1} + z_{i+1}\big)\Big)`, sym: "o_i Submap-Ursprung, z_i virtuelle Messung, x_{i,(i+1)} Transformation", quirk: "Die Summe ist nicht quadriert, der Code auf F13 quadriert und mittelt. Posen werden wie Vektoren addiert, die Rotation fehlt in der Komposition." },
    { name: "MSE wie im Code", folie: "F13", tex: String.raw`L = \frac{1}{3(n-1)}\sum_{i=0}^{n-2}\sum_{k\in\{x,y,\theta\}} e_{i,k}^2`, sym: "3(n−1) Einträge bei n Knoten", quirk: "Code schreibt 3*(len(transformations-1)), das ergibt 3n Einträge. Gemeint 3*(len(transformations)-1)." },
    { name: "Gradientenabstieg", folie: "F14, K6 F36", tex: String.raw`\theta_{t+1} = \theta_t - \eta\,\nabla_\theta L(\theta_t)`, sym: "η Lernrate, auf F14 lr = 0,7" },
    { name: "Gradient des MSE (eigene Ergänzung)", tex: String.raw`\frac{\partial L}{\partial x_{i,(i+1),k}} = \frac{2\,e_{i,k}}{3(n-1)}, \qquad e \leftarrow \Big(1 - \frac{2\eta}{3(n-1)}\Big)e`, sym: "|Faktor| < 1 konvergiert, negativ schwingt" },
    { name: "Relative Transformation und Fehler", folie: "F17 ★", tex: String.raw`T_{ij} = T_i^{-1}T_j, \qquad T_{err} = z_{ij}^{-1}\big(x_i^{-1}x_j\big)`, sym: "x_i, x_j, z_ij ∈ SE(3)", quirk: "F17 nennt T_i⁻¹T_j »Komposition«. Es ist die relative Transformation (inverse Komposition)." },
    { name: "Residuum im Tangentialraum", folie: "F18 ★", tex: String.raw`r_{ij} = \log\big(z_{ij}^{-1}(x_i^{-1}x_j)\big)`, sym: "6D-Vektor in se(3), Translation + Rotation" },
    { name: "Manifold-Plus und -Minus", folie: "F19", tex: String.raw`x \oplus \boldsymbol\xi := x\cdot\exp(\boldsymbol\xi), \qquad x_j \ominus x_i := \log\big(x_i^{-1}x_j\big)`, sym: "ξ Inkrement in se(3)", quirk: "K6 F14 schreibt x_i ⊖ x_j → z_ij, also mit vertauschter Reihenfolge." },
    { name: "Zielfunktion PGO", folie: "F20", tex: String.raw`\min_{x_k}\sum_{(i,j)\in\mathcal E}\lVert r_{ij}\rVert^2`, sym: "gelöst mit Levenberg-Marquardt" },
    { name: "SE(2) Komposition und Inverse (eigene Ergänzung)", tex: String.raw`x_ax_b = \big(t_a + R(\theta_a)t_b,\ \theta_a + \theta_b\big), \quad x^{-1} = \big(-R(\theta)^Tt,\ -\theta\big), \quad x_i^{-1}x_j = \big(R(\theta_i)^T(t_j - t_i),\ \theta_j - \theta_i\big)` },
    { name: "SE(2) log (eigene Ergänzung)", tex: String.raw`\log(t, \varphi) = \big(V(\varphi)^{-1}t,\ \varphi\big), \quad V(\varphi) = \frac{1}{\varphi}\begin{bmatrix}\sin\varphi & -(1-\cos\varphi)\\ 1-\cos\varphi & \sin\varphi\end{bmatrix}`, sym: "φ = 0: ρ = t, φ = 90°: V⁻¹ = π/4 [[1, 1], [−1, 1]]" }
  ]
});
