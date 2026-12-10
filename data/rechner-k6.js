/* Rechentrainer Kapitel 6: SE(2), Kantenfehler, F(x), kanonische Form und Gradient Descent */
(function (root) {
  "use strict";
  const { z, kl, ri, rc, mat, vec } = root.RH;
  const R = root.RECHNER;
  const DEG = Math.PI / 180;
  const nice = (x, d) => Math.abs(x * 10 ** (d || 3) - Math.round(x * 10 ** (d || 3))) < 1e-9;
  const rund = (x) => (Math.abs(x - Math.round(x)) < 1e-9 ? Math.round(x) : Math.round(x * 1e9) / 1e9);
  /** Winkel in Grad auf (−180°, 180°]. */
  const wrapDeg = (a) => { let w = ((((a + 180) % 360) + 360) % 360) - 180; if (w === -180) w = 180; return rund(w); };

  /* ---------- Reine Rechenfunktionen, Posen als [x, y, θ in Grad] ---------- */
  Object.assign(root.RECHNEN, {
    /** Homogene 3×3-Matrix einer SE(2)-Pose. */
    g6Mat(p) {
      const c = rund(Math.cos(p[2] * DEG)), s = rund(Math.sin(p[2] * DEG));
      return [[c, -s, p[0]], [s, c, p[1]], [0, 0, 1]];
    },
    /** Komposition a ⊕ b als Matrixprodukt Mₐ·M_b. */
    g6Compose(a, b) {
      const c = Math.cos(a[2] * DEG), s = Math.sin(a[2] * DEG);
      return [rund(a[0] + c * b[0] - s * b[1]), rund(a[1] + s * b[0] + c * b[1]), wrapDeg(a[2] + b[2])];
    },
    /** Inverse Pose, M⁻¹ = [Rᵀ, −Rᵀt; 0, 1]. */
    g6Inverse(a) {
      const c = Math.cos(a[2] * DEG), s = Math.sin(a[2] * DEG);
      return [rund(-c * a[0] - s * a[1]), rund(s * a[0] - c * a[1]), wrapDeg(-a[2])];
    },
    /** Relative Pose Mᵢ⁻¹Mⱼ, also xⱼ aus Sicht von xᵢ. */
    g6Rel(xi, xj) { return root.RECHNEN.g6Compose(root.RECHNEN.g6Inverse(xi), xj); },
    /** Kantenfehler eᵢⱼ = t2v(Zᵢⱼ⁻¹ Mᵢ⁻¹ Mⱼ), Winkel in Grad. */
    g6Err(xi, xj, zij) {
      const RN = root.RECHNEN;
      return RN.g6Compose(RN.g6Inverse(zij), RN.g6Rel(xi, xj));
    },
    /** Quadratischer Fehler eᵀΩe mit diagonalem Ω, Winkelanteil in rad. */
    g6Chi2(e, w) { return w[0] * e[0] * e[0] + w[1] * e[1] * e[1] + w[2] * (e[2] * DEG) ** 2; },
    /** F(x) = Σ eᵀΩe über Kanten {xi, xj, z, w}. */
    g6F(kanten) {
      const RN = root.RECHNEN;
      const teile = kanten.map((k) => { const e = RN.g6Err(k.xi, k.xj, k.z); return { e, c: RN.g6Chi2(e, k.w) }; });
      return { teile, F: teile.reduce((a, t) => a + t.c, 0) };
    },
    /** Kanonische Form Ω = Σ⁻¹, ξ = Σ⁻¹μ für 2×2. */
    g6Canon(S, mu) {
      const D = S[0][0] * S[1][1] - S[0][1] * S[1][0];
      const O = [[S[1][1] / D, -S[0][1] / D], [-S[1][0] / D, S[0][0] / D]];
      return { det: D, O, xi: [O[0][0] * mu[0] + O[0][1] * mu[1], O[1][0] * mu[0] + O[1][1] * mu[1]] };
    },
    /** Quadrierte Mahalanobis-Distanz (x − μ)ᵀΩ(x − μ). */
    g6Maha2(O, mu, x) {
      const d = [x[0] - mu[0], x[1] - mu[1]];
      return d[0] * (O[0][0] * d[0] + O[0][1] * d[1]) + d[1] * (O[1][0] * d[0] + O[1][1] * d[1]);
    },
    /** Mittlerer quadratischer Fehler der Geraden y = kx + d. */
    g6Mse(P, k, d) {
      const r = P.map(([x, y]) => k * x + d - y);
      return { r, L: r.reduce((a, b) => a + b * b, 0) / P.length };
    },
    /** Ein Gradient-Descent-Schritt θ ← θ − η∇L, wahlweise nur k (d fest). */
    g6Gd(P, k, d, eta, beide) {
      const n = P.length, RN = root.RECHNEN;
      const { r, L } = RN.g6Mse(P, k, d);
      const gk = 2 / n * r.reduce((a, b, i) => a + b * P[i][0], 0);
      const gd = 2 / n * r.reduce((a, b) => a + b, 0);
      const k1 = k - eta * gk, d1 = beide ? d - eta * gd : d;
      return { r, L, gk, gd, k1, d1, L1: RN.g6Mse(P, k1, d1).L };
    }
  });
  const RN = root.RECHNEN;

  const gr = (d) => z(d) + "^\\circ";
  const pose = (p) => "(" + z(p[0]) + ";\\ " + z(p[1]) + ";\\ " + gr(p[2]) + ")";
  const WINKEL = [0, 90, 180, -90];
  const rp = () => [ri(-2, 4), ri(-2, 4), rc(WINKEL)];

  /* ---------- Generatoren ---------- */
  R.push({
    id: "r6-oplus", k: 6, folie: "F14–F15", stern: true, titel: "Komposition ⊕ zweier SE(2)-Posen als Matrixprodukt",
    gen() {
      const xi = rp(), u = [ri(1, 4), ri(-2, 2), rc(WINKEL)];
      const Mi = RN.g6Mat(xi), Mu = RN.g6Mat(u), P = [[0, 0, 0], [0, 0, 0], [0, 0, 1]];
      for (let a = 0; a < 2; a++) for (let b = 0; b < 3; b++) P[a][b] = rund(Mi[a][0] * Mu[0][b] + Mi[a][1] * Mu[1][b] + Mi[a][2] * Mu[2][b]);
      const r = RN.g6Compose(xi, u);
      return {
        frage: String.raw`Ein Roboter steht bei $x_i = ${pose(xi)}$. Die Odometrie meldet die Bewegung $u_i = ${pose(u)}$ im Roboterkoordinatensystem. Berechne $x_{i+1} = x_i \oplus u_i$ über die homogenen Transformationsmatrizen.`,
        loesung: String.raw`$$M_i = ${mat(Mi)}, \qquad M_u = ${mat(Mu)}$$ $$M_{i+1} = M_i\,M_u = ${mat(P)}$$ Translation aus der letzten Spalte, Winkel aus $\cos\theta = ${z(P[0][0])}$ und $\sin\theta = ${z(P[1][0])}$, also $\theta = ${gr(r[2])}$. $$x_{i+1} = ${pose(r)}$$ Kontrolle: Die Translation ist $R_i\,t_u + t_i = (${z(P[0][2] - xi[0])};\ ${z(P[1][2] - xi[1])}) + (${z(xi[0])};\ ${z(xi[1])})$. Der Winkel ist $${z(xi[2])}^\circ + ${kl(u[2])}^\circ$, normiert auf $(-180^\circ, 180^\circ]$.`,
        ergebnis: [{ label: "x", wert: r[0] }, { label: "y", wert: r[1] }, { label: "θ in °", wert: r[2], tol: 0.5 }]
      };
    }
  });

  R.push({
    id: "r6-ominus", k: 6, folie: "F14–F15", stern: true, titel: "Relative Pose zᵢⱼ = Mᵢ⁻¹Mⱼ zweier SE(2)-Posen",
    gen() {
      const xi = rp();
      let xj = rp();
      while (xj[0] === xi[0] && xj[1] === xi[1]) xj = rp();
      const Mi = RN.g6Mat(xi), Ii = RN.g6Mat(RN.g6Inverse(xi)), Mj = RN.g6Mat(xj);
      const r = RN.g6Rel(xi, xj);
      const Rt = [[Mi[0][0], Mi[1][0]], [Mi[0][1], Mi[1][1]]];
      const mRt = [rund(-(Rt[0][0] * xi[0] + Rt[0][1] * xi[1])), rund(-(Rt[1][0] * xi[0] + Rt[1][1] * xi[1]))];
      return {
        frage: String.raw`Gegeben sind die Posen $x_i = ${pose(xi)}$ und $x_j = ${pose(xj)}$. Berechne die relative Transformation $z_{ij}$, also $x_j$ aus Sicht von $x_i$, mit $M_i^{-1}M_j$.`,
        loesung: String.raw`Inverse mit $M^{-1} = \begin{bmatrix} R^T & -R^T t \\ 0 & 1 \end{bmatrix}$: $R_i^T = ${mat(Rt)}$, $-R_i^T t_i = (${z(mRt[0])};\ ${z(mRt[1])})$. $$M_i^{-1} = ${mat(Ii)}, \qquad M_j = ${mat(Mj)}$$ $$z_{ij} = M_i^{-1}M_j = ${mat(RN.g6Mat(r))} \;\Rightarrow\; z_{ij} = ${pose(r)}$$ Kontrolle: $x_i \oplus z_{ij}$ ergibt wieder $x_j$. Der Winkel ist $\theta_j - \theta_i = ${z(xj[2])}^\circ - ${kl(xi[2])}^\circ$, normiert $${gr(r[2])}$.`,
        ergebnis: [{ label: "zₓ", wert: r[0] }, { label: "z_y", wert: r[1] }, { label: "z_θ in °", wert: r[2], tol: 0.5 }]
      };
    }
  });

  R.push({
    id: "r6-fehler", k: 6, folie: "F29, F31", stern: true, titel: "Fehler eᵢⱼ einer Kante und eᵀΩe",
    gen() {
      const xi = rp(), rel = [ri(1, 4), ri(-2, 2), rc(WINKEL)];
      const xj = RN.g6Compose(xi, rel);
      const zz = [rel[0] + rc([-1, 0, 1]), rel[1] + rc([-1, 0, 1]), Math.random() < 0.7 ? rel[2] : wrapDeg(rel[2] + rc([90, -90]))];
      const w = [rc([1, 2, 4]), 0, rc([1, 4])];
      w[1] = w[0];
      const e = RN.g6Err(xi, xj, zz);
      const c2 = RN.g6Chi2(e, w);
      const zi = RN.g6Inverse(zz);
      const winkel = e[2] === 0 ? "" : String.raw` Dabei ist $e_\theta = ${gr(e[2])} = ${e[2] < 0 ? "-" : ""}\tfrac{\pi}{2}$ und $(\tfrac{\pi}{2})^2 \approx 2{,}467$.`;
      return {
        frage: String.raw`Geschätzte Posen $x_i = ${pose(xi)}$ und $x_j = ${pose(xj)}$. Die Kante misst $z_{ij} = ${pose(zz)}$ mit $\Omega_{ij} = \operatorname{diag}(${w[0]}, ${w[1]}, ${w[2]})$ (Winkel in rad). Berechne $e_{ij} = t2v(Z_{ij}^{-1}M_i^{-1}M_j)$ und $e_{ij}^T\Omega_{ij}e_{ij}$.${e[2] !== 0 ? " Gegeben: $(\\pi/2)^2 \\approx 2{,}467$." : ""}`,
        loesung: String.raw`Vorhersage aus den Posen $\hat z_{ij} = M_i^{-1}M_j = ${pose(rel)}$. Inverse Messung $Z_{ij}^{-1} = ${pose(zi)}$. $$Z_{ij}^{-1}\hat Z_{ij} = ${mat(RN.g6Mat(zi))}${mat(RN.g6Mat(rel))} = ${mat(RN.g6Mat(e))}$$ $$e_{ij} = (${z(e[0])};\ ${z(e[1])};\ ${gr(e[2])})$$ $$e^T\Omega e = ${w[0]}\cdot ${kl(e[0])}^2 + ${w[1]}\cdot ${kl(e[1])}^2 + ${w[2]}\cdot e_\theta^2 = ${z(c2, 3)}$$${winkel} Stimmen Messung und Vorhersage überein, ist $e_{ij} = 0$.`,
        ergebnis: [{ label: "eₓ", wert: e[0] }, { label: "e_y", wert: e[1] }, { label: "e_θ in °", wert: e[2], tol: 0.5 }, { label: "eᵀΩe", wert: c2, tol: 0.02 }]
      };
    }
  });

  R.push({
    id: "r6-graphF", k: 6, folie: "F30", stern: true, titel: "Gesamtfehler F(x) = Σ eᵀΩe eines kleinen Pose Graphs",
    gen() {
      const x1 = [0, 0, 0], x2 = [ri(2, 4), ri(-1, 1), 0], x3 = [x2[0] + ri(2, 4), x2[1] + ri(-1, 2), 0];
      const z12 = [x2[0] + rc([-1, 0, 0, 1]), x2[1] + rc([-1, 0, 0, 1]), 0];
      const z23 = [x3[0] - x2[0] + rc([-1, 0, 1]), x3[1] - x2[1] + rc([-1, 0, 1]), 0];
      const z13 = [z12[0] + z23[0] + rc([-1, 0, 1]), z12[1] + z23[1] + rc([-1, 0, 1]), 0];
      const wO = rc([1, 2]), wL = rc([4, 5, 10]);
      const K = [
        { n: "12", xi: x1, xj: x2, z: z12, w: [wO, wO, 1] },
        { n: "23", xi: x2, xj: x3, z: z23, w: [wO, wO, 1] },
        { n: "13", xi: x1, xj: x3, z: z13, w: [wL, wL, 1] }
      ];
      const g = RN.g6F(K);
      const zeile = (k, t) => String.raw`$$e_{${k.n}} = (x_${k.n[1]} - x_${k.n[0]}) - z_{${k.n}} = (${z(k.xj[0] - k.xi[0])} - ${kl(k.z[0])};\ ${z(k.xj[1] - k.xi[1])} - ${kl(k.z[1])}) = (${z(t.e[0])};\ ${z(t.e[1])}), \quad e^T\Omega e = ${k.w[0]}\,(${kl(t.e[0])}^2 + ${kl(t.e[1])}^2) = ${z(t.c)}$$`;
      return {
        frage: String.raw`Drei Posen mit Winkel $0^\circ$: $x_1 = (0;\ 0)$, $x_2 = (${x2[0]};\ ${x2[1]})$, $x_3 = (${x3[0]};\ ${x3[1]})$. Odometrie-Kanten $z_{12} = (${z12[0]};\ ${z12[1]};\ 0^\circ)$ und $z_{23} = (${z23[0]};\ ${z23[1]};\ 0^\circ)$ mit $\Omega = \operatorname{diag}(${wO}, ${wO}, 1)$, Loop-Closure-Kante $z_{13} = (${z13[0]};\ ${z13[1]};\ 0^\circ)$ mit $\Omega = \operatorname{diag}(${wL}, ${wL}, 1)$. Berechne alle Kantenfehler und $F(x)$.`,
        loesung: String.raw`Alle Winkel sind $0^\circ$, also $R = I$ und $e_{ij} = (x_j - x_i) - z_{ij}$ mit $e_\theta = 0$. ${K.map((k, i) => zeile(k, g.teile[i])).join(" ")} $$F(x) = ${g.teile.map((t) => z(t.c)).join(" + ")} = ${z(g.F)}$$ Die Loop Closure hat das größere Gewicht. Ihr Fehler zählt deshalb ${z(wL / wO)}-mal so stark wie der gleiche Fehler auf einer Odometrie-Kante.`,
        ergebnis: g.teile.map((t, i) => ({ label: "eᵀΩe Kante " + K[i].n, wert: t.c })).concat([{ label: "F(x)", wert: g.F }])
      };
    }
  });

  R.push({
    id: "r6-kanonisch", k: 6, folie: "F21–F22", stern: true, titel: "Kanonische Form Ω = Σ⁻¹ und ξ = Σ⁻¹μ",
    gen() {
      let S, mu, c, pt, m2;
      for (let i = 0; i < 2000; i++) {
        const a = rc([1, 2, 3, 4]), d = rc([1, 2, 3, 4]), b = rc([-2, -1, 0, 1, 2]);
        S = [[a, b], [b, d]];
        if (![1, 2, 4, 5, 8, 10].includes(a * d - b * b)) continue;
        mu = [ri(-3, 4), ri(-3, 4)];
        c = RN.g6Canon(S, mu);
        pt = [mu[0] + rc([-1, 0, 1, 2]), mu[1] + rc([-1, 0, 1])];
        m2 = RN.g6Maha2(c.O, mu, pt);
        if (c.O.flat().every((x) => nice(x, 3)) && c.xi.every((x) => nice(x, 3)) && nice(m2, 3)) break;
      }
      return {
        frage: String.raw`Ein Belief hat die Momentenform $\mu = (${mu[0]};\ ${mu[1]})$ und $\Sigma = ${mat(S)}$. Berechne die Informationsmatrix $\Omega$, den Informationsvektor $\xi$ und die quadrierte Mahalanobis-Distanz $(x - \mu)^T\Omega(x - \mu)$ des Punkts $x = (${pt[0]};\ ${pt[1]})$.`,
        loesung: String.raw`$\det\Sigma = ${S[0][0]}\cdot ${S[1][1]} - ${kl(S[0][1])}^2 = ${c.det}$. Für $2\times 2$ gilt $\Sigma^{-1} = \frac{1}{\det\Sigma}\begin{bmatrix} d & -b \\ -b & a \end{bmatrix}$. $$\Omega = \frac{1}{${c.det}}${mat([[S[1][1], -S[0][1]], [-S[0][1], S[0][0]]])} = ${mat(c.O)}$$ $$\xi = \Omega\mu = ${mat(c.O)}${vec(mu)} = ${vec(c.xi)}$$ Mit $\Delta = x - \mu = (${z(pt[0] - mu[0])};\ ${z(pt[1] - mu[1])})$ folgt $$\Delta^T\Omega\Delta = ${z(m2)}$$ Kontrolle: $\Omega$ ist symmetrisch, die Diagonale ist positiv und $\det\Omega = 1/${c.det}$.`,
        ergebnis: [{ label: "Ω₁₁", wert: c.O[0][0] }, { label: "Ω₁₂", wert: c.O[0][1] }, { label: "Ω₂₂", wert: c.O[1][1] }, { label: "ξ₁", wert: c.xi[0] }, { label: "ξ₂", wert: c.xi[1] }, { label: "ΔᵀΩΔ", wert: m2 }]
      };
    }
  });

  /** Kleine Punktewolke nahe einer Geraden mit ganzzahligen Werten. */
  function punkte(n) {
    const kw = rc([1, 2, 3, -1]), dw = ri(-1, 2);
    const xs = n === 4 ? rc([[-1, 0, 1, 2], [0, 1, 2, 3], [-2, -1, 1, 2]]) : rc([[0, 2], [-1, 1], [1, 2]]);
    const P = xs.map((x) => [x, kw * x + dw + rc([-1, 0, 0, 1])]);
    P.kw = kw; P.dw = dw;
    return P;
  }
  const ptxt = (P) => P.map(([x, y]) => "(" + x + ";\\ " + y + ")").join(",\\ ");

  R.push({
    id: "r6-mse", k: 6, folie: "F33–F35", stern: true, titel: "Fehlerfunktion einer Geraden (MSE als Loss, eigene Ergänzung)",
    gen() {
      const P = punkte(4), k = P.kw + rc([-1, 0, 1]), d = P.dw + rc([-1, 0, 1]);
      const m = RN.g6Mse(P, k, d);
      return {
        frage: String.raw`Trainingsdaten $${ptxt(P)}$, Modell $y = k\cdot x + d$ mit $k = ${k}$ und $d = ${d}$. Berechne die Residuen $r_i = k x_i + d - y_i$ und den mittleren quadratischen Fehler $L = \frac{1}{N}\sum r_i^2$.`,
        loesung: String.raw`$$r = (${m.r.map((x) => z(x)).join(";\\ ")}), \qquad \sum r_i^2 = ${m.r.map((x) => kl(x) + "^2").join(" + ")} = ${z(m.L * 4)}$$ $$L = \frac{${z(m.L * 4)}}{4} = ${z(m.L)}$$ Ein perfekter Fit hätte $L = 0$. Die Folien nennen nur »Fehlerfunktion«, der MSE ist die übliche Wahl für die Regression.`,
        ergebnis: [{ label: "L", wert: m.L }]
      };
    }
  });

  R.push({
    id: "r6-gd", k: 6, folie: "F36–F37", titel: "Ein Gradient-Descent-Schritt beim Geradenfit (MSE als Loss, eigene Ergänzung)",
    gen() {
      let P, k, d, eta, beide, g;
      for (let i = 0; i < 2000; i++) {
        beide = Math.random() < 0.6;
        P = punkte(rc([2, 4]));
        k = ri(0, 2); d = beide ? ri(-1, 1) : 1;
        eta = rc([0.1, 0.05, 0.25, 0.01]);
        g = RN.g6Gd(P, k, d, eta, beide);
        if (Math.abs(g.gk) > 0 && nice(g.k1, 3) && nice(g.d1, 3) && nice(g.L1, 3) && g.L1 < g.L) break;
      }
      const N = P.length;
      return {
        frage: String.raw`Trainingsdaten $${ptxt(P)}$, Modell $y = kx + d$, Loss $L = \frac{1}{N}\sum (kx_i + d - y_i)^2$. Startwerte $k = ${k}$, $d = ${d}$${beide ? "" : " (fest)"}, Lernrate $\eta = ${z(eta)}$. Führe einen Gradient-Descent-Schritt aus${beide ? " für $k$ und $d$" : " nur für $k$"} und berechne den Loss vorher und nachher.`,
        loesung: String.raw`Residuen $r = (${g.r.map((x) => z(x)).join(";\\ ")})$, $L = ${z(g.L)}$. $$\frac{\partial L}{\partial k} = \frac{2}{N}\sum r_i x_i = \frac{2}{${N}}\,(${g.r.map((x, i) => kl(x) + "\\cdot" + kl(P[i][0])).join(" + ")}) = ${z(g.gk)}$$ ${beide ? String.raw`$$\frac{\partial L}{\partial d} = \frac{2}{N}\sum r_i = ${z(g.gd)}$$ ` : ""}Update $\theta_{t+1} = \theta_t - \eta\,\nabla_\theta L$: $$k = ${k} - ${z(eta)}\cdot ${kl(g.gk)} = ${z(g.k1)}${beide ? String.raw`, \qquad d = ${d} - ${z(eta)}\cdot ${kl(g.gd)} = ${z(g.d1)}` : ""}$$ Neuer Loss $L = ${z(g.L1)}$. Der Schritt geht gegen den Gradienten, der Fehler sinkt.`,
        ergebnis: [{ label: "∂L/∂k", wert: g.gk }].concat(beide ? [{ label: "∂L/∂d", wert: g.gd }] : []).concat([{ label: "k neu", wert: g.k1, tol: 0.002 }]).concat(beide ? [{ label: "d neu", wert: g.d1, tol: 0.002 }] : []).concat([{ label: "L neu", wert: g.L1, tol: 0.005 }])
      };
    }
  });

  if (typeof module !== "undefined") module.exports = RN;
})(typeof window !== "undefined" ? window : globalThis);
