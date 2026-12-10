/* Rechentrainer Kapitel 7: GraphSLAM in 1D, Fehlerfunktion und SGD, SE(2)-Fehler, SO(2) */
(function (root) {
  "use strict";
  const { z, kl, ri, rc, mat, vec } = root.RH;
  const R = root.RECHNER;
  const DEG = Math.PI / 180;
  const wrapDeg = (a) => { let w = ((a + 180) % 360 + 360) % 360 - 180; if (w === -180) w = 180; return w; };

  function loese(A, b) {
    const n = A.length;
    const m = A.map((row, i) => row.concat([b[i]]));
    for (let c = 0; c < n; c++) {
      let p = c;
      for (let r = c + 1; r < n; r++) if (Math.abs(m[r][c]) > Math.abs(m[p][c])) p = r;
      [m[c], m[p]] = [m[p], m[c]];
      for (let r = 0; r < n; r++) {
        if (r === c) continue;
        const f = m[r][c] / m[c][c];
        for (let k = c; k <= n; k++) m[r][k] -= f * m[c][k];
      }
    }
    return m.map((row, i) => row[n] / row[i]);
  }

  /* ---------- Reine Rechenfunktionen ---------- */
  Object.assign(root.RECHNEN, {
    /** 1D-GraphSLAM: Constraints {anker: true, i, wert, w} oder {i, j, d, w} für x_j − x_i = d. */
    p7Omega(n, cons) {
      const O = Array.from({ length: n }, () => new Array(n).fill(0));
      const xi = new Array(n).fill(0);
      cons.forEach((c) => {
        const w = c.w === undefined ? 1 : c.w;
        if (c.anker) { O[c.i][c.i] += w; xi[c.i] += w * c.wert; return; }
        O[c.i][c.i] += w; O[c.j][c.j] += w; O[c.i][c.j] -= w; O[c.j][c.i] -= w;
        xi[c.i] -= w * c.d; xi[c.j] += w * c.d;
      });
      return { O, xi };
    },
    /** Reduktion auf die ersten nx Variablen (Posen) mit genau einer Landmarke am Ende. */
    p7Reduktion(O, xi, nx) {
      const m = nx, omm = O[m][m];
      const Ot = [], xt = [];
      for (let a = 0; a < nx; a++) {
        Ot.push([]);
        for (let b = 0; b < nx; b++) Ot[a].push(O[a][b] - O[a][m] * O[m][b] / omm);
        xt.push(xi[a] - O[a][m] * xi[m] / omm);
      }
      return { Ot, xt };
    },
    p7Loese: loese,
    /** Landmarke aus ihrer Zeile von Ω μ = ξ. */
    p7Landmarke(O, xi, mu, idx) {
      let s = xi[idx];
      mu.forEach((v, k) => { s -= O[idx][k] * v; });
      return s / O[idx][idx];
    },
    /** Fehler nach F12 mit MSE nach F13. o, zz, t: Listen von Vektoren (x, y, θ). */
    p7Fehler(o, zz, t) {
      const n = o.length;
      const e = [];
      for (let i = 0; i < n - 1; i++) e.push(o[i].map((_, k) => o[i][k] + zz[i][k] + t[i][k] - o[i + 1][k] - zz[i + 1][k]));
      const sq = e.reduce((s, v) => s + v.reduce((a, x) => a + x * x, 0), 0);
      const N = 3 * (n - 1);
      return { e, sq, N, mse: sq / N, mseCode: sq / (3 * n), grad: e.map((v) => v.map((x) => 2 * x / N)) };
    },
    /** Gradientenabstieg für L = e², e wächst 1:1 mit dem Parameter. */
    p7Sgd(e0, eta, schritte) {
      const es = [e0];
      for (let k = 0; k < schritte; k++) { const e = es[es.length - 1]; es.push(e - eta * 2 * e); }
      return { es, L: es.map((e) => e * e), faktor: 1 - 2 * eta };
    },
    /** SE(2): Pose [x, y, θ] mit θ in rad. */
    p7Mul(a, b) {
      const c = Math.cos(a[2]), s = Math.sin(a[2]);
      return [a[0] + c * b[0] - s * b[1], a[1] + s * b[0] + c * b[1], Math.atan2(Math.sin(a[2] + b[2]), Math.cos(a[2] + b[2]))];
    },
    p7Inv(a) {
      const c = Math.cos(a[2]), s = Math.sin(a[2]);
      return [-c * a[0] - s * a[1], s * a[0] - c * a[1], -a[2]];
    },
    p7Log(T) {
      const th = Math.atan2(Math.sin(T[2]), Math.cos(T[2]));
      if (Math.abs(th) < 1e-9) return [T[0], T[1], 0];
      const A = Math.sin(th) / th, B = (1 - Math.cos(th)) / th, D = A * A + B * B;
      return [(A * T[0] + B * T[1]) / D, (-B * T[0] + A * T[1]) / D, th];
    },
    /** Transformationsfehler T_err = z⁻¹(x_i⁻¹ x_j) und Residuum r = log(T_err). */
    p7Se2Fehler(xi, xj, zij) {
      const RN = root.RECHNEN;
      const rel = RN.p7Mul(RN.p7Inv(xi), xj);
      const err = RN.p7Mul(RN.p7Inv(zij), rel);
      return { rel, err, r: RN.p7Log(err) };
    },
    /** SO(2) in Grad: Manifold-Plus und Manifold-Minus. */
    p7So2(thI, thJ, phi) {
      return { plus: wrapDeg(thI + phi), minus: wrapDeg(thJ - thI), naiv: thJ - thI };
    }
  });
  const RN = root.RECHNEN;
  const gr = (d) => z(d, 2) + "^\\circ";

  /* ---------- Generatoren ---------- */
  R.push({
    id: "r7-graph1d", k: 7, folie: "F8–F9", stern: true, titel: "GraphSLAM nach Thrun in 1D, Ω und ξ aufbauen, reduzieren, lösen (eigene Vereinfachung)",
    gen() {
      const a = rc([0, 0, 1, 2]);
      let cons, n, txt, fehler;
      if (Math.random() < 0.5) {
        const u = ri(2, 6), z1 = ri(2, 5), d = rc([-3, -1.5, 1.5, 3]);
        const z0 = u + z1 + d;
        n = 3;
        cons = [{ anker: true, i: 0, wert: a }, { i: 0, j: 1, d: u }, { i: 0, j: 2, d: z0 }, { i: 1, j: 2, d: z1 }];
        txt = String.raw`Posen $x_0, x_1$ und eine Landmarke $m$ auf einer Linie, Reihenfolge $(x_0, x_1, m)$. Anker $x_0 = ${a}$, Odometrie $x_1 - x_0 = ${u}$, Messungen $m - x_0 = ${z(z0)}$ und $m - x_1 = ${z1}$.`;
        fehler = { d, k: 3 };
      } else {
        const u1 = ri(2, 6), u2 = ri(2, 5), z2 = ri(1, 4), d = rc([-2, -1, 1, 2]);
        const z0 = u1 + u2 + z2 + d;
        n = 4;
        cons = [{ anker: true, i: 0, wert: a }, { i: 0, j: 1, d: u1 }, { i: 1, j: 2, d: u2 }, { i: 0, j: 3, d: z0 }, { i: 2, j: 3, d: z2 }];
        txt = String.raw`Posen $x_0, x_1, x_2$ und eine Landmarke $m$ auf einer Linie, Reihenfolge $(x_0, x_1, x_2, m)$. Anker $x_0 = ${a}$, Odometrie $x_1 - x_0 = ${u1}$ und $x_2 - x_1 = ${u2}$, Messungen $m - x_0 = ${z0}$ und $m - x_2 = ${z2}$.`;
        fehler = { d, k: 4 };
      }
      const { O, xi } = RN.p7Omega(n, cons);
      const nx = n - 1;
      const red = RN.p7Reduktion(O, xi, nx);
      const mu = RN.p7Loese(red.Ot, red.xt);
      const m = RN.p7Landmarke(O, xi, mu, nx);
      const namen = n === 3 ? ["x_0", "x_1"] : ["x_0", "x_1", "x_2"];
      const ergebnis = [{ label: "ξ₀", wert: xi[0] }, { label: "ξₘ", wert: xi[nx] }];
      mu.slice(1).forEach((v, i) => ergebnis.push({ label: "x" + "₁₂"[i], wert: v }));
      ergebnis.push({ label: "m", wert: m });
      return {
        frage: txt + String.raw` Alle Gewichte sind 1. Stelle $\Omega$ und $\xi$ auf, reduziere auf die Posen ($\tilde\Omega$, $\tilde\xi$) und berechne die Posen und die Landmarke.`,
        loesung: String.raw`Jeder relative Constraint $x_b - x_a = d$ addiert 1 auf $\Omega_{aa}$ und $\Omega_{bb}$, zieht 1 von $\Omega_{ab}$ und $\Omega_{ba}$ ab, zieht $d$ von $\xi_a$ ab und addiert $d$ auf $\xi_b$. Der Anker addiert 1 auf $\Omega_{00}$ und $${a}$ auf $\xi_0$. $$\Omega = ${mat(O)}, \qquad \xi = ${vec(xi)}$$ Reduktion mit $\Omega_{m,m} = ${z(O[nx][nx])}$, also $\tilde\Omega = \Omega_{x,x} - \Omega_{x,m}\Omega_{m,m}^{-1}\Omega_{m,x}$ und $\tilde\xi = \xi_x - \Omega_{x,m}\Omega_{m,m}^{-1}\xi_m$. $$\tilde\Omega = ${mat(red.Ot)}, \qquad \tilde\xi = ${vec(red.xt)}$$ Der Anker ist die einzige absolute Einschränkung und wird exakt erfüllt, also $x_0 = ${a}$. Einsetzen und Lösen von $\tilde\Omega\mu = \tilde\xi$ gibt $$(${namen.join(", ")}) = (${mu.map((v) => z(v)).join(";\\ ")})$$ Landmarke aus ihrer Zeile $m = \frac{1}{${z(O[nx][nx])}}\big(\xi_m - \Omega_{m,x}\mu\big) = ${z(m)}$. Kontrolle: Der Widerspruch $${z(fehler.d)}$ im Kreis verteilt sich gleich auf die ${fehler.k} Constraints, je $${z(fehler.d / fehler.k)}$.`,
        ergebnis
      };
    }
  });

  R.push({
    id: "r7-mse", k: 7, folie: "F12–F14", stern: true, titel: "Vereinfachte Fehlerfunktion, MSE und ein SGD-Schritt",
    gen() {
      const o = [[0, 0, 0], rc([[2, 0, 0], [0, 2, 0]]), [2, 2, 0]];
      const zz = o.map(() => [rc([0, 0.5, 1, 1.5]), rc([0, 0.5, 1, 1.5]), rc([0, 0, 0.5, -0.5])]);
      const s = rc([1.5, 3]);
      let err;
      do { err = [0, 1].map(() => [0, 1, 2].map(() => rc([-s, 0, 0, s]))); } while (err[0].every((x) => x === 0));
      const t = [0, 1].map((i) => [0, 1, 2].map((k) => o[i + 1][k] + zz[i + 1][k] - o[i][k] - zz[i][k] + err[i][k]));
      const eta = rc([0.5, 0.7, 1, 1.5]);
      const r = RN.p7Fehler(o, zz, t);
      const t0neu = t[0].map((x, k) => x - eta * r.grad[0][k]);
      const v = (a) => "(" + a.map((x) => z(x)).join(";\\ ") + ")";
      return {
        frage: String.raw`Drei Knoten mit Komponenten $(x;\ y;\ \theta)$. Ursprünge $o_0 = ${v(o[0])}$, $o_1 = ${v(o[1])}$, $o_2 = ${v(o[2])}$. Virtuelle Messungen $z_0 = ${v(zz[0])}$, $z_1 = ${v(zz[1])}$, $z_2 = ${v(zz[2])}$. Transformationen $x_{0,1} = ${v(t[0])}$, $x_{1,2} = ${v(t[1])}$. Berechne die Fehler $e_0$, $e_1$ nach F12, den MSE $L$ wie im Code von F13 über $3(n-1)$ Einträge und $x_{0,1}$ nach einem Gradientenschritt mit $\eta = ${z(eta)}$.`,
        loesung: String.raw`$e_i = o_i + z_i + x_{i,(i+1)} - (o_{i+1} + z_{i+1})$ $$e_0 = ${v(r.e[0])}, \qquad e_1 = ${v(r.e[1])}$$ $$L = \frac{${z(r.sq)}}{6} = ${z(r.mse)}$$ Gradient $\frac{\partial L}{\partial x_{0,1}} = \frac{2}{6}e_0 = ${v(r.grad[0])}$. $$x_{0,1} \leftarrow ${v(t[0])} - ${z(eta)}\cdot ${v(r.grad[0])} = ${v(t0neu)}$$ Der Code von F13 mittelt wegen des Klammerfehlers über $3n = 9$ Einträge und liefert $${z(r.mseCode)}$.`,
        ergebnis: [{ label: "L", wert: r.mse }].concat(t0neu.map((x, k) => ({ label: "x₀,₁ " + ["x", "y", "θ"][k], wert: x })))
      };
    }
  });

  R.push({
    id: "r7-sgd", k: 7, folie: "F10, F14", stern: true, titel: "Gradientenabstieg mit Lernrate, Konvergenz oder Divergenz",
    gen() {
      const eta = rc([0.1, 0.25, 0.4, 0.7, 0.75, 1, 1.25]);
      const e0 = rc([-10, -5, -4, 4, 5, 10]);
      const t0 = ri(1, 6);
      const r = RN.p7Sgd(e0, eta, 2);
      const t1 = t0 - 2 * eta * e0, t2 = t1 - 2 * eta * r.es[1];
      const f = r.faktor;
      const urteil = Math.abs(f) < 1 ? (f < 0 ? "Der Faktor ist negativ. Der Fehler springt über null, konvergiert aber." : "Der Fehler schrumpft monoton, die Optimierung konvergiert.") : (Math.abs(f) === 1 ? "Der Fehler schwingt mit gleicher Größe hin und her, keine Konvergenz." : "Der Fehler wächst, die Optimierung divergiert.");
      return {
        frage: String.raw`Ein Übergang in 1D hat mit der Transformation $\theta_0 = ${t0}$ den Fehler $e_0 = ${e0}$. Der Loss ist $L = e^2$, und $e$ wächst um 1, wenn $\theta$ um 1 wächst. Führe zwei Schritte Gradientenabstieg mit $\eta = ${z(eta)}$ aus. Gib $\theta_1$, $\theta_2$ und den Fehler $e_2$ nach zwei Schritten an. Konvergiert das Verfahren?`,
        loesung: String.raw`$\nabla L = 2e$, also $\theta_{k+1} = \theta_k - ${z(eta)}\cdot 2e_k$ und $e_{k+1} = (1 - 2\eta)\,e_k = ${z(f)}\,e_k$. $$e_1 = ${z(r.es[1])}, \quad \theta_1 = ${t0} - ${z(2 * eta)}\cdot ${kl(e0)} = ${z(t1)}$$ $$e_2 = ${z(r.es[2])}, \quad \theta_2 = ${z(t1)} - ${z(2 * eta)}\cdot ${kl(r.es[1])} = ${z(t2)}, \quad L_2 = e_2^2 = ${z(r.L[2], 4)}$$ ${urteil} Konvergenz verlangt $|1 - 2\eta| < 1$, also $0 < \eta < 1$.`,
        ergebnis: [{ label: "θ₁", wert: t1 }, { label: "θ₂", wert: t2 }, { label: "e₂", wert: r.es[2] }]
      };
    }
  });

  R.push({
    id: "r7-se2", k: 7, folie: "F17–F20", stern: true, titel: "Transformationsfehler und Residuum in SE(2) (eigene Vereinfachung von SE(3))",
    gen() {
      const thi = rc([0, 90, 180, -90]), thz = rc([0, 90, -90, 0]);
      const xi = [ri(-2, 3), ri(-2, 3), thi * DEG];
      const zij = [rc([1, 2, 3]), rc([0, 0, 1, -1]), thz * DEG];
      const dth = Math.random() < 0.7 ? 0 : rc([90, -90]);
      let dd;
      do { dd = [rc([-1, 0, 1, 2]), rc([-1, 0, 1])]; } while (dd[0] === 0 && dd[1] === 0 && dth === 0);
      const xj = RN.p7Mul(RN.p7Mul(xi, zij), [dd[0], dd[1], dth * DEG]);
      const rnd = (a) => [Math.round(a[0] * 1e6) / 1e6 + 0, Math.round(a[1] * 1e6) / 1e6 + 0, wrapDeg(Math.round(a[2] / DEG))];
      const XJ = rnd(xj);
      const res = RN.p7Se2Fehler(xi, [XJ[0], XJ[1], XJ[2] * DEG], zij);
      const rel = rnd(res.rel), err = rnd(res.err);
      const p = (a) => "(" + z(a[0]) + ";\\ " + z(a[1]) + ";\\ " + a[2] + "^\\circ)";
      const relT = [XJ[0] - xi[0], XJ[1] - xi[1]];
      const tdiff = [rel[0] - zij[0], rel[1] - zij[1]];
      const rT = (deg) => { const c = Math.round(Math.cos(deg * DEG)), s = Math.round(Math.sin(deg * DEG)); return mat([[c, s], [-s, c]]); };
      const ergebnis = [{ label: "T_err x", wert: err[0] }, { label: "T_err y", wert: err[1] }, { label: "T_err θ in °", wert: err[2], tol: 0.5 }];
      let rText;
      if (err[2] === 0) {
        rText = String.raw`Der Winkelfehler ist null, also ist der Translationsteil exakt die Translation. $$r_{ij} = \log(T_{err}) = (${z(err[0])};\ ${z(err[1])};\ 0)$$`;
        ergebnis.push({ label: "r x", wert: res.r[0], tol: 0.01 }, { label: "r y", wert: res.r[1], tol: 0.01 });
      } else {
        const s = err[2] > 0 ? 1 : -1;
        rText = String.raw`Winkelteil $\varphi = ${s > 0 ? "" : "-"}\frac{\pi}{2} \approx ${z(s * Math.PI / 2, 3)}$. Translationsteil (eigene Ergänzung) mit $V^{-1} = \frac{\pi}{4}${s > 0 ? mat([[1, 1], [-1, 1]]) : mat([[1, -1], [1, 1]])}$ und $\frac{\pi}{4} \approx 0{,}785$, also $\rho \approx (${z(res.r[0], 3)};\ ${z(res.r[1], 3)})$.`;
        ergebnis.push({ label: "r θ in rad", wert: res.r[2], tol: 0.01 });
      }
      return {
        frage: String.raw`Posen $x_i = ${p([xi[0], xi[1], thi])}$ und $x_j = ${p(XJ)}$, Messung $z_{ij} = ${p([zij[0], zij[1], thz])}$ in SE(2). Berechne $x_i^{-1}x_j$, den Transformationsfehler $T_{err} = z_{ij}^{-1}(x_i^{-1}x_j)$ und das Residuum $r_{ij} = \log(T_{err})$.${err[2] === 0 ? "" : " Gegeben: $\\frac{\\pi}{4} \\approx 0{,}785$."}`,
        loesung: String.raw`$x_i^{-1}x_j = \big(R(\theta_i)^T(t_j - t_i),\ \theta_j - \theta_i\big)$ mit $t_j - t_i = (${z(relT[0])};\ ${z(relT[1])})$ und $R(${thi}^\circ)^T = ${rT(thi)}$. $$x_i^{-1}x_j = ${p(rel)}$$ $z^{-1}(\cdot) = \big(R(\theta_z)^T(t - t_z),\ \theta - \theta_z\big)$ mit $t - t_z = (${z(tdiff[0])};\ ${z(tdiff[1])})$ und $R(${thz}^\circ)^T = ${rT(thz)}$. $$T_{err} = ${p(err)}$$ ${rText}`,
        ergebnis
      };
    }
  });

  R.push({
    id: "r7-so2", k: 7, folie: "F18–F19", stern: true, titel: "Manifold-Plus und Manifold-Minus auf SO(2) (eigene Vereinfachung)",
    gen() {
      const W = [-150, -135, -120, -90, -60, -45, -30, 0, 30, 45, 60, 90, 120, 135, 150, 180];
      let thI, thJ;
      do { thI = rc(W); thJ = rc(W); } while (thI === thJ || (Math.abs(thJ - thI) <= 180 && Math.random() < 0.7));
      const phi = rc([30, 45, 60, 90, 120, -30, -60, -90]);
      const r = RN.p7So2(thI, thJ, phi);
      return {
        frage: String.raw`Zwei Orientierungen $\theta_i = ${thI}^\circ$ und $\theta_j = ${thJ}^\circ$ in SO(2). Berechne $x_j \ominus x_i = \log(x_i^{-1}x_j)$ in Grad und $x_i \oplus \varphi = x_i\cdot\exp(\varphi)$ für das Inkrement $\varphi = ${phi}^\circ$. Ergebnisse auf $(-180^\circ, 180^\circ]$.`,
        loesung: String.raw`In SO(2) ist $x_i^{-1}x_j = R(\theta_j - \theta_i)$, und $\log$ liefert den Winkel auf $(-180^\circ, 180^\circ]$. $$\theta_j - \theta_i = ${thJ - thI}^\circ \ \Rightarrow\ x_j \ominus x_i = ${gr(r.minus)}$$ $$x_i \oplus \varphi = ${thI}^\circ + ${kl(phi)}^\circ = ${thI + phi}^\circ \ \widehat=\ ${gr(r.plus)}$$ ${Math.abs(thJ - thI) > 180 ? "Die normale Differenz ist hier falsch, weil sie über ±180° springt." : "Hier stimmt die normale Differenz, weil sie schon im Bereich liegt."}`,
        ergebnis: [{ label: "xⱼ ⊖ xᵢ in °", wert: r.minus, tol: 0.5 }, { label: "xᵢ ⊕ φ in °", wert: r.plus, tol: 0.5 }]
      };
    }
  });

  if (typeof module !== "undefined") module.exports = RN;
})(typeof window !== "undefined" ? window : globalThis);
