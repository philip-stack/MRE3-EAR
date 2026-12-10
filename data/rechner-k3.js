/* Rechentrainer Kapitel 3: Bayes, Kalman Filter, EKF und EKF-SLAM BK */
(function (root) {
  "use strict";
  const { z, kl, ri, rc, mat, vec, shuffle } = root.RH;
  const R = root.RECHNER;
  const DEG = Math.PI / 180;
  const nice = (x, d) => Math.abs(x * 10 ** (d || 3) - Math.round(x * 10 ** (d || 3))) < 1e-9;

  /* ---------- Reine Rechenfunktionen ---------- */
  Object.assign(root.RECHNEN, {
    bayes(pzA, pA, pzNA) {
      const pz = pzA * pA + pzNA * (1 - pA);
      return { pz, post: pzA * pA / pz };
    },
    bayesDiskret(prior, lik) {
      const un = prior.map((p, i) => p * lik[i]);
      const s = un.reduce((a, b) => a + b, 0);
      return { un, summe: s, eta: 1 / s, post: un.map((x) => x / s) };
    },
    kf1d(mu, S, A, B, u, R, C, Q, zz) {
      const mb = A * mu + B * u, Sb = A * S * A + R;
      const K = Sb * C / (C * Sb * C + Q);
      return { mb, Sb, K, m: mb + K * (zz - C * mb), Sg: (1 - K * C) * Sb };
    },
    /** Velocity Motion Model und Jakobi-Einträge wie auf F31 und F34, Winkel in rad. */
    velocity(x, y, th, v, w, dt) {
      const r = v / w;
      const dx = -r * Math.sin(th) + r * Math.sin(th + w * dt);
      const dy = r * Math.cos(th) - r * Math.cos(th + w * dt);
      const g13 = -r * Math.cos(th) + r * Math.cos(th + w * dt);
      const g23 = -r * Math.sin(th) + r * Math.sin(th + w * dt);
      return { dx, dy, dth: w * dt, x: x + dx, y: y + dy, th: th + w * dt, g13, g23 };
    },
    /** Erwartete Messung nach F35, Bearing auf (−π, π]. */
    zhat(rx, ry, rth, lx, ly) {
      const dx = lx - rx, dy = ly - ry, q = dx * dx + dy * dy;
      let phi = Math.atan2(dy, dx) - rth;
      phi = Math.atan2(Math.sin(phi), Math.cos(phi));
      return { dx, dy, q, r: Math.sqrt(q), phi };
    },
    /** Niedrigdimensionaler Teil von H_t^i (3 × 6) nach F33. */
    hLow(dx, dy) {
      const q = dx * dx + dy * dy, s = Math.sqrt(q);
      return [
        [-s * dx / q, -s * dy / q, 0, s * dx / q, s * dy / q, 0],
        [dy / q, -dx / q, -1, -dy / q, dx / q, 0],
        [0, 0, 0, 0, 0, 1]
      ];
    },
    lmInit(rx, ry, rth, r, phi) { return [rx + r * Math.cos(phi + rth), ry + r * Math.sin(phi + rth)]; },
    dims(N, j) {
      const n = 3 * N + 3;
      return { n, sigma: n * n, fx: [3, n], fxj: [6, n], vor: 3 * j - 3, nach: 3 * N - 3 * j };
    },
    covPred2(G, S, Rm) {
      const GS = [[G[0][0] * S[0][0] + G[0][1] * S[1][0], G[0][0] * S[0][1] + G[0][1] * S[1][1]], [G[1][0] * S[0][0] + G[1][1] * S[1][0], G[1][0] * S[0][1] + G[1][1] * S[1][1]]];
      const P = [[0, 0], [0, 0]];
      for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) P[i][j] = GS[i][0] * G[j][0] + GS[i][1] * G[j][1] + Rm[i][j];
      return { GS, P };
    },
    /** Skalare EKF-Korrektur mit h(x) = c·x². */
    ekfSkalar(mb, Sb, c, Q, zz) {
      const h = c * mb * mb, H = 2 * c * mb;
      const K = Sb * H / (H * Sb * H + Q);
      return { h, H, K, m: mb + K * (zz - h), Sg: (1 - K * H) * Sb };
    }
  });
  const RN = root.RECHNEN;

  /* Winkel in Grad für LaTeX */
  const gr = (d) => z(d, 2) + "^\\circ";
  const pfrac = (num, den) => (den === 1 ? (num === 1 ? "\\pi" : num + "\\pi") : "\\tfrac{" + (num === 1 ? "" : num) + "\\pi}{" + den + "}");

  /* ---------- Generatoren ---------- */
  R.push({
    id: "r3-bayes", k: 3, folie: "F8", titel: "Satz von Bayes mit totaler Wahrscheinlichkeit",
    gen() {
      let a, p, b, r;
      for (let i = 0; i < 400; i++) {
        a = rc([0.6, 0.7, 0.75, 0.8, 0.9]); p = rc([0.1, 0.2, 0.25, 0.4, 0.5]); b = rc([0.1, 0.2, 0.25, 0.3, 0.4]);
        r = RN.bayes(a, p, b);
        if (nice(r.post, 3) && b < a) break;
      }
      return {
        frage: String.raw`Ein Sensor meldet eine Tür mit $P(z \mid \text{Tür}) = ${z(a)}$ und meldet fälschlich eine Tür vor einer Wand mit $P(z \mid \text{Wand}) = ${z(b)}$. Vorab gilt $P(\text{Tür}) = ${z(p)}$. Berechne $P(z)$ und $P(\text{Tür} \mid z)$.`,
        loesung: String.raw`Totale Wahrscheinlichkeit $$P(z) = ${z(a)}\cdot ${z(p)} + ${z(b)}\cdot ${z(1 - p)} = ${z(a * p)} + ${z(b * (1 - p))} = ${z(r.pz, 4)}$$ Bayes $$P(\text{Tür}\mid z) = \frac{P(z\mid\text{Tür})\,P(\text{Tür})}{P(z)} = \frac{${z(a * p)}}{${z(r.pz, 4)}} = ${z(r.post, 3)}$$ Der Nenner ist die Normalisierung, im Bayes Filter $\eta^{-1}$.`,
        ergebnis: [{ label: "P(z)", wert: r.pz, tol: 0.001 }, { label: "P(Tür | z)", wert: r.post, tol: 0.002 }]
      };
    }
  });

  R.push({
    id: "r3-bayes-diskret", k: 3, folie: "F9–F11", stern: true, titel: "Korrekturschritt eines diskreten Bayes Filters (eigene Ergänzung)",
    gen() {
      let prior, lik, r;
      for (let i = 0; i < 800; i++) {
        prior = shuffle([0.1, 0.2, 0.3, 0.4]);
        lik = [0, 1, 2, 3].map(() => rc([0.2, 0.5, 0.8]));
        r = RN.bayesDiskret(prior, lik);
        if ([0.2, 0.25, 0.4, 0.5, 0.8].some((s) => Math.abs(r.summe - s) < 1e-9) && r.post.every((x) => nice(x, 3))) break;
      }
      return {
        frage: String.raw`Ein Roboter steht in einer von vier Zellen. Die Prediction liefert $\overline{bel} = (${prior.map((x) => z(x)).join(";\ ")})$. Die Messung hat in den Zellen die Likelihood $p(z\mid x) = (${lik.map((x) => z(x)).join(";\ ")})$. Berechne $\eta$ und den korrigierten Belief.`,
        loesung: String.raw`Unnormiert $p(z\mid x)\,\overline{bel}(x) = (${r.un.map((x) => z(x, 3)).join(";\ ")})$, Summe $${z(r.summe, 3)}$. $$\eta = \frac{1}{${z(r.summe, 3)}} = ${z(r.eta, 3)}, \qquad bel = \eta\cdot(\dots) = (${r.post.map((x) => z(x, 3)).join(";\ ")})$$ Kontrolle: Die Summe ist 1.`,
        ergebnis: [{ label: "η", wert: r.eta, tol: 0.01 }].concat(r.post.map((x, i) => ({ label: "bel(" + (i + 1) + ")", wert: x, tol: 0.002 })))
      };
    }
  });

  R.push({
    id: "r3-kf1d", k: 3, folie: "F14–F16", stern: true, titel: "Ein Zyklus des 1D-Kalman-Filters",
    gen() {
      let mu, S, A, u, Rr, Q, zz, r;
      for (let i = 0; i < 800; i++) {
        mu = ri(0, 5); S = rc([0.5, 1, 2, 3]); A = rc([1, 1, 1, 2]); u = ri(1, 3); Rr = rc([0.5, 1, 2, 3]);
        Q = rc([0.5, 1, 2, 3, 4, 6]); zz = mu * A + u + ri(-2, 3);
        r = RN.kf1d(mu, S, A, 1, u, Rr, 1, Q, zz);
        if ([0.25, 0.5, 0.75, 0.2, 0.4, 0.6, 0.8].some((k) => Math.abs(r.K - k) < 1e-9) && nice(r.m, 3) && nice(r.Sg, 3)) break;
      }
      return {
        frage: String.raw`Gegeben: $\mu_{t-1} = ${mu}\,$m, $\Sigma_{t-1} = ${z(S)}\,$m², $A = ${A}$, $B = 1$, $u_t = ${u}\,$m, $R = ${z(Rr)}\,$m², $C = 1$, $Q = ${z(Q)}\,$m², Messung $z_t = ${zz}\,$m. Berechne $\bar\mu_t$, $\bar\Sigma_t$, $K_t$, $\mu_t$ und $\Sigma_t$.`,
        loesung: String.raw`$$\bar\mu = ${A}\cdot ${mu} + ${u} = ${z(r.mb)}, \qquad \bar\Sigma = ${A}\cdot ${z(S)}\cdot ${A} + ${z(Rr)} = ${z(r.Sb)}$$ $$K = \frac{\bar\Sigma}{\bar\Sigma + Q} = \frac{${z(r.Sb)}}{${z(r.Sb + Q)}} = ${z(r.K)}$$ $$\mu = ${z(r.mb)} + ${z(r.K)}\cdot(${zz} - ${z(r.mb)}) = ${z(r.m)}\,\text{m}, \qquad \Sigma = (1 - ${z(r.K)})\cdot ${z(r.Sb)} = ${z(r.Sg)}\,\text{m}^2$$`,
        ergebnis: [{ label: "μ̄", wert: r.mb }, { label: "Σ̄", wert: r.Sb }, { label: "K", wert: r.K }, { label: "μ", wert: r.m }, { label: "Σ", wert: r.Sg }]
      };
    }
  });

  R.push({
    id: "r3-motion", k: 3, folie: "F31, F34", stern: true, titel: "Prediction mit dem Velocity Motion Model und Einträge von G_t",
    gen() {
      const th = rc([0, 90, 180, -90]);
      const fall = rc([[1, 2, 1, 90], [1, 4, 2, 90], [-1, 2, 1, -90], [1, 1, 1, 180]]);
      const [sg, den, dt, wdt] = fall;
      const r = ri(1, 4);
      const x0 = ri(-2, 3), y0 = ri(-2, 3);
      const w = sg * Math.PI / den, v = r * Math.PI / den;
      const res = RN.velocity(x0, y0, th * DEG, v, w, dt);
      let thNeu = ((((th + wdt + 180) % 360) + 360) % 360) - 180;
      if (thNeu === -180) thNeu = 180;
      return {
        frage: String.raw`Roboterpose $\mu_{t-1} = (${x0};\ ${y0};\ ${th}^\circ)$, Control $v_t = ${pfrac(r, den)}\,$m/s, $\omega_t = ${sg < 0 ? "-" : ""}${pfrac(1, den)}\,$rad/s, $\Delta t = ${dt}\,$s. Berechne die vorhergesagte Pose $\bar\mu_t$ nach F34 und die Einträge $G_{13}$ und $G_{23}$ der Jakobimatrix.`,
        loesung: String.raw`$\frac{v}{\omega} = ${z(r * sg)}\,$m und $\omega\Delta t = ${wdt}^\circ$, also $\theta + \omega\Delta t = ${th + wdt}^\circ$. $$\Delta x = -${kl(r * sg)}\sin ${th}^\circ + ${kl(r * sg)}\sin ${th + wdt}^\circ = ${z(res.dx)}$$ $$\Delta y = ${kl(r * sg)}\cos ${th}^\circ - ${kl(r * sg)}\cos ${th + wdt}^\circ = ${z(res.dy)}$$ $$\bar\mu_t = (${x0} + ${kl(res.dx)};\ ${y0} + ${kl(res.dy)};\ ${thNeu}^\circ) = (${z(res.x)};\ ${z(res.y)};\ ${thNeu}^\circ)$$ $$G_{13} = -${kl(r * sg)}\cos ${th}^\circ + ${kl(r * sg)}\cos ${th + wdt}^\circ = ${z(res.g13)}, \qquad G_{23} = -${kl(r * sg)}\sin ${th}^\circ + ${kl(r * sg)}\sin ${th + wdt}^\circ = ${z(res.g23)}$$`,
        ergebnis: [{ label: "x̄", wert: res.x }, { label: "ȳ", wert: res.y }, { label: "θ̄ in °", wert: thNeu, tol: 0.5 }, { label: "G₁₃", wert: res.g13 }, { label: "G₂₃", wert: res.g23 }]
      };
    }
  });

  R.push({
    id: "r3-cov", k: 3, folie: "F23", stern: true, titel: "Kovarianz-Prediction Σ̄ = G Σ Gᵀ + R",
    gen() {
      const a = rc([-2, -1, 1, 2]);
      const S = [[rc([1, 2, 4]), 0], [0, rc([1, 2])]];
      if (Math.random() < 0.4) { const o = rc([-1, 1]); S[0][1] = o; S[1][0] = o; }
      const Rm = [[rc([0, 1, 2]), 0], [0, rc([0, 1])]];
      const G = [[1, a], [0, 1]];
      const r = RN.covPred2(G, S, Rm);
      return {
        frage: String.raw`Für einen Zustand $(x, \theta)$ gilt $G_t = ${mat(G)}$, $\Sigma_{t-1} = ${mat(S)}$ und $R_t = ${mat(Rm)}$. Berechne $\bar\Sigma_t = G_t\,\Sigma_{t-1}\,G_t^T + R_t$.`,
        loesung: String.raw`$$G_t\Sigma_{t-1} = ${mat(r.GS)}, \qquad G_t\Sigma_{t-1}G_t^T = ${mat(M2(r.GS, G))}$$ $$\bar\Sigma_t = ${mat(M2(r.GS, G))} + ${mat(Rm)} = ${mat(r.P)}$$ Die Unsicherheit im Winkel überträgt sich über $G_{12} = ${a}$ in die Position. Deshalb wächst $\bar\Sigma_{11}$ und es entsteht eine Korrelation.`,
        ergebnis: [{ label: "Σ̄₁₁", wert: r.P[0][0] }, { label: "Σ̄₁₂", wert: r.P[0][1] }, { label: "Σ̄₂₂", wert: r.P[1][1] }]
      };
    }
  });
  function M2(A, G) { return [[A[0][0] * G[0][0] + A[0][1] * G[0][1], A[0][0] * G[1][0] + A[0][1] * G[1][1]], [A[1][0] * G[0][0] + A[1][1] * G[0][1], A[1][0] * G[1][0] + A[1][1] * G[1][1]]]; }

  R.push({
    id: "r3-ekf-skalar", k: 3, folie: "F24–F25, F36", stern: true, titel: "EKF-Korrektur mit nichtlinearem Messmodell",
    gen() {
      let c, mb, Sb, Q, zz, r;
      for (let i = 0; i < 800; i++) {
        c = rc([0.5, 1]); mb = ri(1, 3); Sb = rc([0.5, 1, 2]); Q = rc([1, 2, 4, 8, 16]);
        zz = c * mb * mb + ri(-3, 3);
        r = RN.ekfSkalar(mb, Sb, c, Q, zz);
        if (nice(r.K, 3) && nice(r.m, 3) && nice(r.Sg, 3)) break;
      }
      return {
        frage: String.raw`Messmodell $h(x) = ${c === 1 ? "" : z(c) + "\\,"}x^2$, Messrauschen $Q = ${z(Q)}$. Nach der Prediction gilt $\bar\mu = ${mb}$ und $\bar\Sigma = ${z(Sb)}$. Gemessen wird $z = ${z(zz)}$. Berechne $H$, $K$, $\mu$ und $\Sigma$.`,
        loesung: String.raw`Erwartete Messung $h(\bar\mu) = ${z(r.h)}$. Jakobi im Arbeitspunkt $\bar\mu$: $$H = h'(\bar\mu) = ${z(2 * c)}\cdot ${mb} = ${z(r.H)}$$ $$K = \frac{\bar\Sigma H}{H\bar\Sigma H + Q} = \frac{${z(Sb)}\cdot ${z(r.H)}}{${z(r.H * r.H * Sb)} + ${z(Q)}} = ${z(r.K)}$$ $$\mu = ${mb} + ${z(r.K)}\cdot(${z(zz)} - ${z(r.h)}) = ${z(r.m)}, \qquad \Sigma = (1 - ${z(r.K)}\cdot ${z(r.H)})\cdot ${z(Sb)} = ${z(r.Sg)}$$`,
        ergebnis: [{ label: "H", wert: r.H }, { label: "K", wert: r.K }, { label: "μ", wert: r.m }, { label: "Σ", wert: r.Sg }]
      };
    }
  });

  const TRIPEL = [[3, 4, 53.13], [4, 3, 36.87], [6, 8, 53.13], [8, 6, 36.87], [5, 12, 67.38], [12, 5, 22.62]];
  function delta() {
    if (Math.random() < 0.5) {
      const [a, b, ang] = rc(TRIPEL);
      const sx = rc([1, -1]), sy = rc([1, -1]);
      return { dx: sx * a, dy: sy * b, hinweis: String.raw`$\arctan(${Math.max(a, b)}/${Math.min(a, b)}) = ${gr(Math.max(ang, 90 - ang))}$ und $\arctan(${Math.min(a, b)}/${Math.max(a, b)}) = ${gr(Math.min(ang, 90 - ang))}$` };
    }
    const d = ri(1, 4);
    return rc([{ dx: d, dy: 0 }, { dx: 0, dy: d }, { dx: -d, dy: 0 }, { dx: 0, dy: -d }, { dx: d, dy: d }, { dx: -d, dy: d }, { dx: d, dy: -d }]);
  }

  R.push({
    id: "r3-zhat", k: 3, folie: "F35", titel: "Erwartete Messung ẑ aus Roboterpose und Landmarke",
    gen() {
      const d = delta();
      const rx = ri(-2, 4), ry = ri(-2, 4), th = rc([0, 30, 45, 90, 180, -90, -45]);
      const r = RN.zhat(rx, ry, th * DEG, rx + d.dx, ry + d.dy);
      const phiDeg = r.phi / DEG, atDeg = Math.atan2(d.dy, d.dx) / DEG;
      const wurzel = Number.isInteger(r.r) ? z(r.r) : String.raw`\sqrt{${r.q}} \approx ${z(r.r, 3)}`;
      return {
        frage: String.raw`Geschätzte Roboterpose $\bar\mu_t = (${rx};\ ${ry};\ ${th}^\circ)$, geschätzte Landmarke $\bar\mu_j = (${rx + d.dx};\ ${ry + d.dy})$. Berechne $\delta$, $q$, die erwartete Range $\hat r$ und das erwartete Bearing $\hat\phi$ in Grad.${d.hinweis ? " Gegeben: " + d.hinweis + "." : ""}`,
        loesung: String.raw`$$\delta = (${rx + d.dx} - ${kl(rx)};\ ${ry + d.dy} - ${kl(ry)}) = (${d.dx};\ ${d.dy}), \qquad q = ${kl(d.dx)}^2 + ${kl(d.dy)}^2 = ${r.q}$$ $$\hat r = \sqrt q = ${wurzel}\,\text{m}$$ $$\operatorname{atan2}(${d.dy}, ${d.dx}) = ${gr(atDeg)}, \qquad \hat\phi = ${gr(atDeg)} - ${kl(th)}^\circ = ${gr(phiDeg)}$$ Das Bearing wird auf $(-180^\circ, 180^\circ]$ normiert. Bei atan2 entscheidet das Vorzeichen von $\delta_x$ und $\delta_y$ über den Quadranten.`,
        ergebnis: [{ label: "q", wert: r.q }, { label: "r̂", wert: r.r, tol: 0.01 }, { label: "φ̂ in °", wert: phiDeg, tol: 0.05 }]
      };
    }
  });

  R.push({
    id: "r3-h", k: 3, folie: "F33", titel: "Niedrigdimensionaler Teil der Jakobimatrix H_t^i",
    gen() {
      const [a, b] = rc(TRIPEL);
      const dx = rc([1, -1]) * a, dy = rc([1, -1]) * b;
      const H = RN.hLow(dx, dy), q = dx * dx + dy * dy, s = Math.sqrt(q);
      const roh = [[-s * dx, -s * dy, 0, s * dx, s * dy, 0], [dy, -dx, -q, -dy, dx, 0], [0, 0, 0, 0, 0, q]];
      return {
        frage: String.raw`Für eine Landmarke gilt $\delta = (${dx};\ ${dy})$. Berechne $q$ und den Teil $\frac{1}{q}(\dots)$ von $H_t^i$ vor der Multiplikation mit $F_{x,j}$.`,
        loesung: String.raw`$q = ${kl(dx)}^2 + ${kl(dy)}^2 = ${q}$, $\sqrt q = ${s}$. $$\frac{1}{q}(\dots) = \frac{1}{${q}}${mat(roh)} = ${mat(H, 3)}$$ Die erste Zeile ist $\partial\hat r$, die zweite $\partial\hat\phi$, die dritte $\partial\hat s$. Spalten 1 bis 3 gehören zur Roboterpose, 4 bis 6 zur Landmarke.`,
        ergebnis: [{ label: "q", wert: q }, { label: "H₁₁", wert: H[0][0], tol: 0.005 }, { label: "H₂₁", wert: H[1][0], tol: 0.005 }, { label: "H₂₃", wert: -1 }]
      };
    }
  });

  R.push({
    id: "r3-lminit", k: 3, folie: "F35", titel: "Neue Landmarke aus Range und Bearing initialisieren",
    gen() {
      const th = rc([0, 90, 180, -90, 30, 60]);
      const sum = rc([0, 90, 180, -90, 30, 60, 120, 150]);
      const phi = sum - th;
      const r = rc([2, 4, 6]), rx = ri(-2, 3), ry = ri(-2, 3), s = ri(1, 9);
      const L = RN.lmInit(rx, ry, th * DEG, r, phi * DEG);
      const wert = (x) => (nice(x, 6) ? z(x) : "\\approx " + z(x, 3));
      return {
        frage: String.raw`Roboterpose $\bar\mu_t = (${rx};\ ${ry};\ ${th}^\circ)$. Eine noch nie gesehene Landmarke wird mit $z = (r, \phi, s) = (${r}\,\text{m};\ ${phi}^\circ;\ ${s})$ gemessen. Wo wird sie initialisiert? (Gegeben: $\sqrt3 \approx 1{,}732$.)`,
        loesung: String.raw`Winkel in Weltkoordinaten $\phi + \bar\mu_{t,\theta} = ${phi}^\circ + ${kl(th)}^\circ = ${sum}^\circ$. $$\bar\mu_{j,x} = ${rx} + ${r}\cos ${sum}^\circ = ${wert(L[0])}, \qquad \bar\mu_{j,y} = ${ry} + ${r}\sin ${sum}^\circ = ${wert(L[1])}, \qquad \bar\mu_{j,s} = ${s}$$`,
        ergebnis: [{ label: "μⱼ,x", wert: L[0], tol: 0.01 }, { label: "μⱼ,y", wert: L[1], tol: 0.01 }]
      };
    }
  });

  R.push({
    id: "r3-dims", k: 3, folie: "F30–F32", stern: true, titel: "Dimensionen von State, Σ, F_x und F_x,j",
    gen() {
      const N = ri(2, 30), j = ri(1, N);
      const d = RN.dims(N, j);
      return {
        frage: String.raw`Ein EKF-SLAM mit Signatur hat bisher $N_t = ${N}$ Landmarken gesehen. Aktuell wird Landmarke $j = ${j}$ beobachtet. Wie lang ist der State $y_t$, wie viele Einträge hat $\Sigma_t$, welche Größe haben $F_x$ und $F_{x,j}$, und wie viele Nullspalten stehen in $F_{x,j}$ vor und nach dem Landmarkenblock?`,
        loesung: String.raw`$$\dim y_t = 3N_t + 3 = 3\cdot ${N} + 3 = ${d.n}, \qquad \Sigma_t: ${d.n}\times ${d.n} = ${d.sigma}\ \text{Einträge}$$ $F_x$ ist $3\times ${d.n}$, $F_{x,j}$ ist $6\times ${d.n}$. Vor dem Block $3j - 3 = ${d.vor}$ Nullspalten, danach $3N_t - 3j = ${d.nach}$. Kontrolle: $3 + ${d.vor} + 3 + ${d.nach} = ${d.n}$.`,
        ergebnis: [{ label: "dim yₜ", wert: d.n }, { label: "Einträge Σ", wert: d.sigma }, { label: "Nullen davor", wert: d.vor }, { label: "Nullen danach", wert: d.nach }]
      };
    }
  });

  if (typeof module !== "undefined") module.exports = RN;
})(typeof window !== "undefined" ? window : globalThis);
