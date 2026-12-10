/* Formelblatt Kapitel 1. tex ist Display-LaTeX ohne Begrenzer. */
window.FORMELN = window.FORMELN || [];
window.FORMELN.push({
  k: 1, titel: "SLAM Grundlagen",
  items: [
    { name: "Pose und Control", folie: "F17", tex: String.raw`x_t = [x,\ y,\ \theta], \qquad u_t = [v_t,\ \omega_t]`, sym: "x, y Position, θ Orientierung um z (Welt), v_t linear, ω_t angular" },
    { name: "Landmarkenmessung", folie: "F17", tex: String.raw`z_t = [l_x,\ l_y,\ l_s] \quad\text{bzw.}\quad z_t = [l_r,\ l_b,\ l_s]`, sym: "Welt- bzw. Polarkoordinaten (Range, Bearing), l_s Signatur", quirk: "F17 definiert z_t zweimal. Gemeint sind zwei Darstellungen derselben Messung, Sensoren liefern die Polarform." },
    { name: "Welt → Polar (eigene Ergänzung)", folie: "F17", tex: String.raw`l_r = \sqrt{(l_x - x)^2 + (l_y - y)^2}, \qquad l_b = \operatorname{atan2}(l_y - y,\ l_x - x) - \theta`, sym: "l_b auf (−180°, 180°] normieren" },
    { name: "Polar → Welt (eigene Ergänzung)", folie: "F17", tex: String.raw`l_x = x + l_r\cos(l_b + \theta), \qquad l_y = y + l_r\sin(l_b + \theta)` },
    { name: "State-Transition / Motion Model", folie: "F18 ★, F29", tex: String.raw`p(x_t \mid u_t,\ x_{t-1})`, sym: "Übergang von einem State-Control-Paar zum Folgezustand" },
    { name: "Online SLAM (eigene Ergänzung, Thrun)", folie: "F27 ★", tex: String.raw`p(x_t,\ m \mid z_{1:t},\ u_{1:t})`, sym: "nur aktuelle Pose und Karte" },
    { name: "Full SLAM (eigene Ergänzung, Thrun)", folie: "F27 ★", tex: String.raw`p(x_{1:t},\ m \mid z_{1:t},\ u_{1:t})`, sym: "alle Posen und Karte, Online SLAM durch Herausintegrieren von x_1 … x_{t−1}" },
    { name: "Anzahl geschätzter Werte (eigene Ergänzung)", folie: "F27 ★, F32 ★", tex: String.raw`n_\text{online} = 3 + 3N, \qquad n_\text{full} = 3T + 3N`, sym: "T Posen mit (x, y, θ), N Landmarken mit (x, y, s)" },
    { name: "Static World Assumption", folie: "F28 ★", tex: String.raw`p(z_t \mid z_1, \dots, z_{t-1}, m) = p(z_t \mid m)`, sym: "gilt in statischen Umgebungen, dynamische Szenen erst mit Semantic SLAM", quirk: "Folie: Messungen »voneinander unabhängig«. Gemeint ist bedingte Unabhängigkeit gegeben die Karte. Thrun: p(z_t | x_{0:t}, z_{1:t−1}, u_{1:t}, m) = p(z_t | x_t, m)." },
    { name: "Markov Assumption", folie: "F28 ★", tex: String.raw`P(x_t \mid x_{t-1}, x_{t-2}, \dots, x_1) = P(x_t \mid x_{t-1})`, sym: "zukünftige Zustände hängen nur vom aktuellen ab", quirk: "Ohne Control. Thrun: p(x_t | x_{0:t−1}, z_{1:t−1}, u_{1:t}) = p(x_t | x_{t−1}, u_t)." },
    { name: "Linearisierte Kinematik", folie: "F29", tex: String.raw`x_t = x_{t-1} + v\cos(\theta_{t-1})\Delta t, \quad y_t = y_{t-1} + v\sin(\theta_{t-1})\Delta t, \quad \theta_t = \theta_{t-1} + \omega\Delta t`, sym: "gerade Strecke vΔt in alter Blickrichtung" },
    { name: "Nicht-linearisiertes Motion Model", folie: "F30", tex: String.raw`\begin{aligned} x_t &= x_{t-1} - \tfrac{v}{\omega}\sin\theta + \tfrac{v}{\omega}\sin(\theta + \omega\Delta t) \\ y_t &= y_{t-1} + \tfrac{v}{\omega}\cos\theta - \tfrac{v}{\omega}\cos(\theta + \omega\Delta t) \\ \theta_t &= \theta_{t-1} + \omega\Delta t \end{aligned}`, sym: "θ = θ_{t−1}, Kreisbogen mit Radius v/ω, ω ≠ 0", quirk: "F30 schreibt »+ −« in der ersten Zeile und v/w statt v/ω in der zweiten." },
    { name: "Format einer Landmarke", folie: "F32 ★", tex: String.raw`l_n = (x_n,\ y_n,\ s_n)`, sym: "Position in x und y, Signatur s_n" },
    { name: "State Filter-based SLAM (eigene Ergänzung)", folie: "F32 ★", tex: String.raw`\dim y_t = 3 + 3N, \qquad \Sigma_t: (3 + 3N)\times(3 + 3N)`, sym: "Roboterpose plus N Landmarken" }
  ]
});
