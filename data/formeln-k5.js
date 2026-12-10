/* Formelblatt Kapitel 5. tex ist Display-LaTeX ohne Begrenzer. */
window.FORMELN = window.FORMELN || [];
window.FORMELN.push({
  k: 5, titel: "EKF-SLAM mit unbekannten Korrespondenzen",
  items: [
    { name: "Prediction Step", folie: "F10", tex: String.raw`\bar\mu_t = g(\bar\mu_{t-1}, u_t), \qquad \Sigma_t = G_t\Sigma_{t-1}G_t^T + F_x^TR_tF_x`, sym: "R_t Prediction-Kovarianz, F_x wählt die Roboterpose", quirk: "Folie: Strich auf μ_{t−1} statt auf Σ_t. Gemeint ist μ̄_t = g(u_t, μ_{t−1}), Σ̄_t = G Σ Gᵀ + F_xᵀ R F_x." },
    { name: "Set an Hypothesen", folie: "F11 ★", tex: String.raw`\text{Hypothesen} = \{H_1, H_2, \dots, H_n\}` },
    { name: "Kalman-Gain der gewählten Hypothese", folie: "F11 ★", tex: String.raw`K_t^* = \Sigma_tH_{t,H^*}^T(H_{t,H^*}\Sigma_tH_{t,H^*}^T + Q_t)^{-1}`, sym: "H_{t,H*} Jakobimatrix für Hypothese H*, Q_t Messrauschen", quirk: "Σ_t steht für die vorhergesagte Kovarianz Σ̄_t." },
    { name: "Bewertung und Datenassoziation", folie: "F11 ★", tex: String.raw`\text{Score}_i = P(z_t \mid h(\bar\mu_t, m_i)), \qquad H^* = \arg\max_i \text{Score}_i` },
    { name: "State Update mit H*", folie: "F12", tex: String.raw`\mu_t = \bar\mu_t + K_t(z_t - h(\bar\mu_t, H^*)), \qquad \Sigma_t = (I - K_tH_t)\bar\Sigma_t`, sym: "Σ_t = [[Σ_xx, Σ_xm], [Σ_mx, Σ_mm]]", quirk: "Folie: μ̄ = (x, y, θ, m_{1,x}, …, m_{n,x}) ohne m_{j,y}, und »Σ_t Σ_t = …« doppelt." },
    { name: "Mahalanobis-Distanz", folie: "F14 ★", tex: String.raw`(z - h(x, m_j))^T S_j^{-1}(z - h(x, m_j))`, sym: "Innovation z − h, Ergebnis dimensionslos, in σ ist es die Wurzel", quirk: "F14 ohne Wurzel (quadrierte Distanz), F33 mit Wurzel. Für argmin egal." },
    { name: "Innovationskovarianz", folie: "F14 ★", tex: String.raw`S_j = H_j\bar\Sigma H_j^T + Q`, sym: "H_j Jakobimatrix für Landmarke j, Q Messrauschen" },
    { name: "Nearest Neighbor", folie: "F18", tex: String.raw`j^* = \arg\min_j (z - h(x, m_j))^T S_j^{-1}(z - h(x, m_j)), \qquad S_j = H_jPH_j^T + Q`, quirk: "P ist dieselbe State-Kovarianz wie Σ̄ auf F14." },
    { name: "MLDA", folie: "F20 ★", tex: String.raw`j^* = \arg\max_j p(z \mid x, m_j), \quad p(z \mid x, m_j) = \frac{1}{\sqrt{(2\pi)^k|S_j|}}\exp\!\left(-\tfrac12(z - h)^TS_j^{-1}(z - h)\right)`, sym: "k Dimension der Messung, h = h(x, m_j), Gauß'sches Rauschen angenommen" },
    { name: "Log-Likelihood (eigene Ergänzung)", tex: String.raw`\ln p = -\tfrac k2\ln(2\pi) - \tfrac12\ln|S_j| - \tfrac12 d_j^2`, sym: "d_j² Mahalanobis-Distanz nach F14, ln(2π) = 1,838" },
    { name: "SCNN", folie: "F24 ★", tex: String.raw`J^* = \arg\min_J\sum_{i=1}^n (z_i - h(x, m_{j_i}))^TS_{j_i}^{-1}(z_i - h(x, m_{j_i})), \qquad S_{j_i} = H_{j_i}PH_{j_i}^T + Q`, sym: "J Satz von Landmarken-Indizes", quirk: "Ohne Nebenbedingung zerfällt die Summe in einzelne NN-Probleme. Quelle [5] ist das JCBB-Paper." },
    { name: "Hypothesenerstellung", folie: "F28", tex: String.raw`H_t = \text{GenerateHypotheses}(z_t, H_{t-1})`, sym: "typischerweise mit Murty's Algorithmus" },
    { name: "Hypothesenbaum", folie: "F31 ★", tex: String.raw`\text{Hypothesenbaum} = \{H_1, \dots, H_n\}, \qquad \text{Bewertung}(H_i) = f(H_i)` },
    { name: "Murty", folie: "F32", tex: String.raw`H_t = \text{Murty}(C(H_{t-1}, z_t)), \qquad C_{ij} = \text{Kosten}(H_{t-1,i}, z_{t,j})`, sym: "k beste Lösungen des Zuordnungsproblems, Erweiterung des ungarischen Algorithmus" },
    { name: "Kostenmatrix", folie: "F33 ★", tex: String.raw`C_{ij} = \text{dist}(z_{t,j}, h(x^-_{t-1,i}, m_{t-1,i})), \qquad \text{dist}(z, h) = \sqrt{(z - h)^TS^{-1}(z - h)}`, sym: "x⁻ vorhergesagter Zustand vor der Korrektur", quirk: "Hier mit Wurzel, auf F14 ohne." },
    { name: "Score Hypothesenbaum", folie: "F35", tex: String.raw`\text{Score}(H_i) = \sum_{j=1}^N \log p(z_{1:H_j} \mid x_{1:H_j}, m_{t_{ij}})`, quirk: "Indizes uneinheitlich (H_j statt H_i, m_{t_ij} unerklärt). Gemeint: Summe der Log-Likelihoods unter Hypothese H_i." },
    { name: "Bewertungsfunktion", folie: "F36 ★", tex: String.raw`\text{Score}(H_i) = \sum_{j=1}^N \log p(z_{t,j} \mid x_t, m_{H_i})`, sym: "m_{H_i} Kartenstatus unter Hypothese H_i", quirk: "Folie schreibt »Hypothese T_i«, T_i stammt aus dem Flussdiagramm auf F37." },
    { name: "Beste Hypothese im MHT", folie: "F37 ★", tex: String.raw`H^* = \arg\max_{H_i}\text{Score}(H_i)` },
    { name: "EKF-Update je Hypothese", folie: "F38", tex: String.raw`K_{H_i} = \bar\Sigma_{H_i}H(z_t)^T(H(z_t)\bar\Sigma_{H_i}H(z_t)^T + R)^{-1}, \quad x_{H_i} = \bar x_{H_i} + K_{H_i}(z_t - h(\bar x_{H_i})), \quad \Sigma_{H_i} = (I - K_{H_i}H(z_t))\bar\Sigma_{H_i}`, quirk: "R ist hier das Messrauschen, vorher war R die Prediction-Kovarianz und Q das Messrauschen." },
    { name: "Wachstum des Baums (eigene Ergänzung)", tex: String.raw`\text{Blätter ohne Pruning} = b^T, \qquad \text{Kandidaten je Schritt mit Pruning} = K\cdot b`, sym: "b Zweige je Hypothese, T Zeitschritte, K behaltene Hypothesen" }
  ]
});
