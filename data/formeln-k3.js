/* Formelblatt Kapitel 3. tex ist Display-LaTeX ohne Begrenzer. */
window.FORMELN = window.FORMELN || [];
window.FORMELN.push({
  k: 3, titel: "EKF-SLAM mit bekannten Korrespondenzen",
  items: [
    { name: "Totale Wahrscheinlichkeit", folie: "F8", tex: String.raw`P(A) = \sum_n P(A \cap B_n)`, sym: "B_n bilden eine Zerlegung der Ergebnismenge" },
    { name: "Bedingte Wahrscheinlichkeit", folie: "F8", tex: String.raw`P(A \mid B) = \frac{P(A \cap B)}{P(B)}`, sym: "∩ Schnitt (A und B)", quirk: "F8 nennt P(A ∩ B) »A vereinigt mit B«. Gemeint ist der Schnitt." },
    { name: "Satz von Bayes", folie: "F8", tex: String.raw`P(A \mid B) = \frac{P(B \mid A)\,P(A)}{P(B)}`, sym: "Posterior = Likelihood · Prior / Evidenz" },
    { name: "Bayes Filter, Prediction", folie: "F9", tex: String.raw`\overline{bel}(x_t) = \int p(x_t \mid u_t, x_{t-1})\,bel(x_{t-1})\,dx_{t-1}`, sym: "bel̄ unkorrigierte Schätzung, p(x_t | u_t, x_{t−1}) Motion Model" },
    { name: "Bayes Filter, Korrektur", folie: "F10", tex: String.raw`bel(x_t) = \eta\,p(z_t \mid x_t)\,\overline{bel}(x_t)`, sym: "η Normalisierung, damit ∫ bel = 1" },
    { name: "Belief", folie: "F11 ★", tex: String.raw`bel(x_t) = p(x_t \mid z_{1:t}, u_{1:t})`, sym: "A-Posteriori-Verteilung über den State, keine geschlossene Lösung" },
    { name: "KF Prediction", folie: "F14", tex: String.raw`\bar\mu_t = A_t\mu_{t-1} + B_t u_t, \qquad \bar\Sigma_t = A_t\Sigma_{t-1}A_t^T + R_t`, sym: "A_t (n×n), B_t (n×m), R_t (n×n) Prediction-Kovarianz" },
    { name: "Kalman-Gain", folie: "F15", tex: String.raw`K_t = \bar\Sigma_t C_t^T (C_t\bar\Sigma_t C_t^T + Q_t)^{-1}`, sym: "C_t (k×n), Q_t (k×k) Measurement-Kovarianz, Inversion ≈ O(k^2.4)" },
    { name: "KF Korrektur", folie: "F16", tex: String.raw`\mu_t = \bar\mu_t + K_t(z_t - C_t\bar\mu_t), \qquad \Sigma_t = (I - K_tC_t)\bar\Sigma_t`, sym: "C_t μ̄_t erwartete Messung" },
    { name: "1D-Sonderfall (eigene Ergänzung)", tex: String.raw`K = \frac{\bar\Sigma}{\bar\Sigma + Q}, \qquad \Sigma = (1 - K)\bar\Sigma = \frac{\bar\Sigma Q}{\bar\Sigma + Q}`, sym: "für A = B = C = 1" },
    { name: "EKF Systemmodell", folie: "F19 ★", tex: String.raw`x_t = g(u_t, x_{t-1}) + \epsilon_t, \qquad z_t = h(x_t) + \delta_t`, sym: "ε, δ Gauß'sche Zufallsvektoren mit Mittelwert 0" },
    { name: "Linearisierung von g", folie: "F21 ★", tex: String.raw`g(u_t, x_{t-1}) \approx g(u_t, \mu_{t-1}) + G_t(x_{t-1} - \mu_{t-1}), \quad G_t = \frac{\partial g(u_t, \mu_{t-1})}{\partial x_{t-1}}`, sym: "Arbeitspunkt μ_{t−1}, G_t (n×n)" },
    { name: "Linearisierung von h", folie: "F22", tex: String.raw`h(x_t) \approx h(\bar\mu_t) + H_t(x_t - \bar\mu_t), \quad H_t = h'(\bar\mu_t)`, sym: "Arbeitspunkt μ̄_t" },
    { name: "EKF Prediction", folie: "F23 ★", tex: String.raw`\bar\mu_t = g(u_t, \mu_{t-1}), \qquad \bar\Sigma_t = G_t\Sigma_{t-1}G_t^T + R_t` },
    { name: "EKF Korrektur", folie: "F24–F25", tex: String.raw`K_t = \bar\Sigma_tH_t^T(H_t\bar\Sigma_tH_t^T + Q_t)^{-1}, \quad \mu_t = \bar\mu_t + K_t(z_t - h(\bar\mu_t)), \quad \Sigma_t = (I - K_tH_t)\bar\Sigma_t` },
    { name: "Landmarkenmessung", folie: "F28 ★", tex: String.raw`z_t^i = (r_t^i,\ \phi_t^i,\ s_t^i)^T`, sym: "Range, Bearing, Signatur" },
    { name: "Kombinierter State", folie: "F30 ★", tex: String.raw`y_t = (x, y, \theta, m_{1,x}, m_{1,y}, s_1, \dots, m_{N_t,x}, m_{N_t,y}, s_{N_t})^T, \quad \dim y_t = 3N_t + 3`, sym: "N_t gesehene Landmarken", quirk: "F30 erklärt m als »Messung«. Gemeint ist die Karte." },
    { name: "Auswahlmatrizen", folie: "F31–F32", tex: String.raw`F_x \in \mathbb R^{3\times(3N_t+3)}, \qquad F_{x,j} \in \mathbb R^{6\times(3N_t+3)}`, sym: "F_x,j: 3j−3 Nullspalten vor und 3N_t−3j nach dem Landmarkenblock" },
    { name: "Velocity Motion Model", folie: "F34", tex: String.raw`\bar\mu_t = \mu_{t-1} + F_x^T\begin{pmatrix} -\frac{v}{\omega}\sin\theta + \frac{v}{\omega}\sin(\theta + \omega\Delta t) \\ \frac{v}{\omega}\cos\theta - \frac{v}{\omega}\cos(\theta + \omega\Delta t) \\ \omega\Delta t \end{pmatrix}`, sym: "θ = μ_{t−1,θ}" },
    { name: "Jakobimatrix Motion Model", folie: "F31", tex: String.raw`G_t = I + F_x^T\begin{pmatrix} 0 & 0 & -\frac{v}{\omega}\cos\theta + \frac{v}{\omega}\cos(\theta + \omega\Delta t) \\ 0 & 0 & -\frac{v}{\omega}\sin\theta + \frac{v}{\omega}\sin(\theta + \omega\Delta t) \\ 0 & 0 & 0 \end{pmatrix}F_x` },
    { name: "EKF-SLAM Kovarianz-Prediction", folie: "F34", tex: String.raw`\bar\Sigma_t = G_t\Sigma_{t-1}G_t^T + F_x^T R_t F_x`, sym: "Rauschen nur im Roboterblock" },
    { name: "Landmarke initialisieren", folie: "F35", tex: String.raw`\bar\mu_{j} = \begin{pmatrix} \bar\mu_{t,x} + r\cos(\phi + \bar\mu_{t,\theta}) \\ \bar\mu_{t,y} + r\sin(\phi + \bar\mu_{t,\theta}) \\ s \end{pmatrix}` },
    { name: "Erwartete Messung", folie: "F35", tex: String.raw`\delta = \begin{pmatrix} \bar\mu_{j,x} - \bar\mu_{t,x} \\ \bar\mu_{j,y} - \bar\mu_{t,y} \end{pmatrix}, \quad q = \delta^T\delta, \quad \hat z = \begin{pmatrix} \sqrt q \\ \operatorname{atan2}(\delta_y, \delta_x) - \bar\mu_{t,\theta} \\ \bar\mu_{j,s} \end{pmatrix}` },
    { name: "Jakobimatrix Measurement Model", folie: "F33", tex: String.raw`H_t^i = \frac{1}{q}\begin{bmatrix} -\sqrt q\delta_x & -\sqrt q\delta_y & 0 & \sqrt q\delta_x & \sqrt q\delta_y & 0 \\ \delta_y & -\delta_x & -q & -\delta_y & \delta_x & 0 \\ 0&0&0&0&0&q \end{bmatrix}F_{x,j}`, quirk: "F33 nennt δ »Differenz gemessene minus erwartete Landmarke«. Im Algorithmus ist δ = Landmarke minus Roboterposition." },
    { name: "EKF-SLAM Update", folie: "F36 ★", tex: String.raw`K_t^i = \bar\Sigma_tH_t^{iT}(H_t^i\bar\Sigma_tH_t^{iT} + Q_t)^{-1}, \quad \bar\mu_t \mathrel{+}= K_t^i(z_t^i - \hat z_t^i), \quad \bar\Sigma_t = (I - K_t^iH_t^i)\bar\Sigma_t`, sym: "Q_t = diag(σ_r², σ_φ², σ_s²)" }
  ]
});
