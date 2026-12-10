/* Rechentrainer Kapitel 1: Notation, Motion Models, Online vs. Full SLAM */
(function (root) {
  "use strict";
  const { z, kl, ri, rc } = root.RH;
  const R = root.RECHNER;
  const DEG = Math.PI / 180;
  const nice = (x, d) => Math.abs(x * 10 ** (d || 3) - Math.round(x * 10 ** (d || 3))) < 1e-9;
  const wrapDeg = (a) => { let w = ((((a + 180) % 360) + 360) % 360) - 180; if (w === -180) w = 180; return w; };
  const r3 = (x) => Math.round(x * 1000) / 1000;

  /* ---------- Reine Rechenfunktionen ---------- */
  Object.assign(root.RECHNEN, {
    /** Landmarke Welt → Polar relativ zum Roboter (F17), Bearing in rad auf (−π, π]. */
    k1Polar(x, y, th, lx, ly) {
      const dx = lx - x, dy = ly - y;
      const b = Math.atan2(Math.sin(Math.atan2(dy, dx) - th), Math.cos(Math.atan2(dy, dx) - th));
      return { dx, dy, r: Math.hypot(dx, dy), b };
    },
    /** Landmarke Polar → Welt (F17). */
    k1Welt(x, y, th, r, b) { return [x + r * Math.cos(b + th), y + r * Math.sin(b + th)]; },
    /** Linearisierte Kinematik (F29), Winkel in rad. */
    k1Linear(x, y, th, v, w, dt) { return [x + v * Math.cos(th) * dt, y + v * Math.sin(th) * dt, th + w * dt]; },
    /** Nicht-linearisiertes Motion Model (F30), Winkel in rad, ω ≠ 0. */
    k1Velocity(x, y, th, v, w, dt) {
      const r = v / w;
      return [x - r * Math.sin(th) + r * Math.sin(th + w * dt), y + r * Math.cos(th) - r * Math.cos(th + w * dt), th + w * dt];
    },
    /** Geschätzte Werte bei Online und Full SLAM, 3 je Pose und 3 je Landmarke. */
    k1Variablen(T, N) { return { karte: 3 * N, online: 3 + 3 * N, full: 3 * T + 3 * N }; },
    /** State-Dimension und Kovarianzgröße beim Filter-based SLAM. */
    k1State(N) { const n = 3 + 3 * N; return { n, sigma: n * n }; }
  });
  const RN = root.RECHNEN;

  const gr = (d) => z(d, 2) + "^\\circ";
  const pfrac = (num, den) => (den === 1 ? (num === 1 ? "\\pi" : num + "\\pi") : "\\tfrac{" + (num === 1 ? "" : num) + "\\pi}{" + den + "}");
  const HILFE = String.raw`$\sqrt2 \approx 1{,}414$, $\sqrt3 \approx 1{,}732$`;

  /* ---------- Generatoren ---------- */
  const TRIPEL = [[3, 4, 53.13], [4, 3, 36.87], [6, 8, 53.13], [8, 6, 36.87], [5, 12, 67.38], [12, 5, 22.62]];
  R.push({
    id: "r1-polar", k: 1, folie: "F17", titel: "Landmarke von Welt- in Polarkoordinaten (Range, Bearing)",
    gen() {
      let dx, dy, hinweis = "";
      if (Math.random() < 0.6) {
        const [a, b, ang] = rc(TRIPEL);
        dx = rc([1, -1]) * a; dy = rc([1, -1]) * b;
        hinweis = String.raw` Gegeben: $\arctan(${b}/${a}) = ${gr(ang)}$ und $\arctan(${a}/${b}) = ${gr(90 - ang)}$.`;
      } else {
        const d = ri(1, 5);
        [dx, dy] = rc([[d, 0], [0, d], [-d, 0], [0, -d], [d, d], [-d, d], [d, -d], [-d, -d]]);
        if (Math.abs(dx) === Math.abs(dy)) hinweis = " Gegeben: " + HILFE + ".";
      }
      const x = ri(-3, 4), y = ri(-3, 4), th = rc([0, 30, 45, 60, 90, 180, -90, -45, 135]);
      const r = RN.k1Polar(x, y, th * DEG, x + dx, y + dy);
      const at = r3(Math.atan2(dy, dx) / DEG), b = r3(wrapDeg(at - th));
      const wurzel = Number.isInteger(r.r) ? z(r.r) : String.raw`${Math.abs(dx)}\sqrt2 \approx ${z(r.r, 3)}`;
      return {
        frage: String.raw`Roboterpose $x_t = (${x};\ ${y};\ ${th}^\circ)$, Landmarke in Weltkoordinaten $(l_x, l_y) = (${x + dx};\ ${y + dy})$. Berechne Range $l_r$ und Bearing $l_b$ relativ zum Roboter in Grad, normiert auf $(-180^\circ, 180^\circ]$.${hinweis}`,
        loesung: String.raw`$$\Delta = (${x + dx} - ${kl(x)};\ ${y + dy} - ${kl(y)}) = (${dx};\ ${dy}), \qquad l_r = \sqrt{${kl(dx)}^2 + ${kl(dy)}^2} = ${wurzel}\,\text{m}$$ Winkel in Weltkoordinaten über die Vorzeichen von $\Delta x$ und $\Delta y$ (Quadrant): $\operatorname{atan2}(${dy}, ${dx}) = ${gr(at)}$. $$l_b = ${gr(at)} - ${kl(th)}^\circ = ${gr(b)}$$ Positives Bearing heißt links von der Blickrichtung.`,
        ergebnis: [{ label: "l_r in m", wert: r.r, tol: 0.01 }, { label: "l_b in °", wert: b, tol: 0.05 }]
      };
    }
  });

  R.push({
    id: "r1-welt", k: 1, folie: "F17", titel: "Landmarke von Polar- in Weltkoordinaten",
    gen() {
      const th = rc([0, 30, 60, 90, 180, -90, -30, 120]);
      const summe = rc([0, 30, 60, 90, 120, 150, 180, -90, -60, -30]);
      const b = wrapDeg(summe - th);
      const r = rc([2, 4, 6]), x = ri(-3, 3), y = ri(-3, 3), s = ri(1, 9);
      const L = RN.k1Welt(x, y, th * DEG, r, b * DEG);
      const wert = (v) => (nice(v, 6) ? z(v) : "\\approx " + z(v, 3));
      return {
        frage: String.raw`Roboterpose $x_t = (${x};\ ${y};\ ${th}^\circ)$. Gemessen wird eine Landmarke mit $z_t = [l_r, l_b, l_s] = [${r}\,\text{m};\ ${b}^\circ;\ ${s}]$. Wo liegt sie in Weltkoordinaten? Gegeben: ${HILFE}.`,
        loesung: String.raw`Winkel in Weltkoordinaten $l_b + \theta = ${b}^\circ + ${kl(th)}^\circ = ${summe}^\circ$. $$l_x = ${x} + ${r}\cos ${summe}^\circ = ${wert(L[0])}, \qquad l_y = ${y} + ${r}\sin ${summe}^\circ = ${wert(L[1])}, \qquad l_s = ${s}$$`,
        ergebnis: [{ label: "l_x", wert: L[0], tol: 0.01 }, { label: "l_y", wert: L[1], tol: 0.01 }]
      };
    }
  });

  R.push({
    id: "r1-linear", k: 1, folie: "F29", titel: "Ein Schritt mit der linearisierten Kinematik",
    gen() {
      const th = rc([0, 30, 45, 60, 90, 120, 135, 180, -90, -45]);
      const v = rc([1, 2, 4]), dt = rc([0.5, 1, 2]);
      const [num, den] = rc([[1, 2], [1, 4], [1, 6], [-1, 2], [-1, 6], [1, 3]]);
      const w = num * Math.PI / den, wdt = r3(num * 180 / den * dt);
      const x = ri(-2, 4), y = ri(-2, 4);
      const p = RN.k1Linear(x, y, th * DEG, v, w, dt);
      const thNeu = wrapDeg(th + wdt);
      const wert = (q) => (nice(q, 6) ? z(q) : "\\approx " + z(q, 3));
      return {
        frage: String.raw`Linearisierte Kinematik nach F29: $x_{t-1} = (${x};\ ${y};\ ${th}^\circ)$, $v = ${v}\,$m/s, $\omega = ${num < 0 ? "-" : ""}${pfrac(1, den)}\,$rad/s, $\Delta t = ${z(dt)}\,$s. Berechne $x_t$, $y_t$ und $\theta_t$ in Grad. Gegeben: ${HILFE}.`,
        loesung: String.raw`$v\Delta t = ${z(v * dt)}\,$m in der alten Blickrichtung $${th}^\circ$. $$x_t = ${x} + ${z(v * dt)}\cdot\cos ${th}^\circ = ${wert(p[0])}, \qquad y_t = ${y} + ${z(v * dt)}\cdot\sin ${th}^\circ = ${wert(p[1])}$$ $$\theta_t = ${th}^\circ + \omega\Delta t = ${th}^\circ + ${kl(wdt)}^\circ = ${thNeu}^\circ$$ Die Position nutzt $\theta_{t-1}$, nicht den neuen Winkel.`,
        ergebnis: [{ label: "x_t", wert: p[0], tol: 0.01 }, { label: "y_t", wert: p[1], tol: 0.01 }, { label: "θ_t in °", wert: thNeu, tol: 0.5 }]
      };
    }
  });

  R.push({
    id: "r1-velocity", k: 1, folie: "F30", titel: "Ein Schritt mit dem nicht-linearisierten Motion Model",
    gen() {
      const th = rc([0, 90, 180, -90, 30, 60]);
      const wdt = rc([90, -90, 180, 60, -60]);
      const dt = rc([1, 2]);
      const den = 180 / Math.abs(wdt) * dt;
      const sg = Math.sign(wdt);
      const rad = ri(1, 3);
      const w = sg * Math.PI / den, v = rad * Math.PI / den;
      const x = ri(-2, 3), y = ri(-2, 3);
      const p = RN.k1Velocity(x, y, th * DEG, v, w, dt);
      const lin = RN.k1Linear(x, y, th * DEG, v, w, dt);
      const q = rad * sg, t2 = th + wdt, thNeu = wrapDeg(t2);
      const wert = (u) => (nice(u, 6) ? z(u) : "\\approx " + z(u, 3));
      const denTxt = Number.isInteger(den) ? den : z(den);
      return {
        frage: String.raw`Nicht-linearisiertes Motion Model nach F30: $x_{t-1} = (${x};\ ${y};\ ${th}^\circ)$, $v = ${pfrac(rad, denTxt)}\,$m/s, $\omega = ${sg < 0 ? "-" : ""}${pfrac(1, denTxt)}\,$rad/s, $\Delta t = ${dt}\,$s. Berechne $x_t$, $y_t$ und $\theta_t$ in Grad. Gegeben: ${HILFE}, $\pi \approx 3{,}142$.`,
        loesung: String.raw`$\frac{v}{\omega} = ${z(q)}\,$m, $\omega\Delta t = ${wdt}^\circ$, also $\theta + \omega\Delta t = ${t2}^\circ$. $$x_t = ${x} - ${kl(q)}\sin ${th}^\circ + ${kl(q)}\sin ${t2}^\circ = ${wert(p[0])}$$ $$y_t = ${y} + ${kl(q)}\cos ${th}^\circ - ${kl(q)}\cos ${t2}^\circ = ${wert(p[1])}$$ $$\theta_t = ${th}^\circ + ${kl(wdt)}^\circ = ${thNeu}^\circ$$ Zum Vergleich liefert die linearisierte Kinematik (F29) $(${z(lin[0], 3)};\ ${z(lin[1], 3)})$, weil sie geradeaus statt im Kreisbogen fährt.`,
        ergebnis: [{ label: "x_t", wert: p[0], tol: 0.01 }, { label: "y_t", wert: p[1], tol: 0.01 }, { label: "θ_t in °", wert: thNeu, tol: 0.5 }]
      };
    }
  });

  R.push({
    id: "r1-online-full", k: 1, folie: "F27, F32", stern: true, titel: "Anzahl geschätzter Werte bei Online und Full SLAM",
    gen() {
      const T = rc([10, 20, 25, 50, 100, 200]), N = ri(2, 30);
      const r = RN.k1Variablen(T, N);
      return {
        frage: String.raw`Ein Roboter fährt $T = ${T}$ Zeitschritte mit Posen $x_1, \dots, x_{${T}}$ (je $x, y, \theta$) und kartiert $N = ${N}$ Landmarken im Format $l_n = (x_n, y_n, s_n)$. Wie viele Zahlenwerte schätzt Online SLAM, wie viele Full SLAM?`,
        loesung: String.raw`Karte $m$: $3N = 3\cdot ${N} = ${r.karte}$ Werte. $$\text{Online: } 3 + ${r.karte} = ${r.online}, \qquad \text{Full: } 3\cdot ${T} + ${r.karte} = ${3 * T} + ${r.karte} = ${r.full}$$ Online SLAM schätzt nur die aktuelle Pose, Full SLAM alle Posen.`,
        ergebnis: [{ label: "Online", wert: r.online }, { label: "Full", wert: r.full }]
      };
    }
  });

  R.push({
    id: "r1-state", k: 1, folie: "F32", stern: true, titel: "State-Dimension beim Filter-based SLAM",
    gen() {
      const N = ri(2, 15), k = ri(1, 5);
      const a = RN.k1State(N), b = RN.k1State(N + k);
      return {
        frage: String.raw`Filter-based SLAM mit Landmarken $l_n = (x_n, y_n, s_n)$ im State hat bisher $N = ${N}$ Landmarken. Wie lang ist der State, und wie viele Einträge hat die Kovarianz? Wie ändern sich beide Werte, wenn ${k} neue Landmarke${k > 1 ? "n" : ""} dazukomm${k > 1 ? "en" : "t"}?`,
        loesung: String.raw`$$\dim y_t = 3 + 3\cdot ${N} = ${a.n}, \qquad \Sigma_t: ${a.n}^2 = ${a.sigma}\ \text{Einträge}$$ $$\text{danach } 3 + 3\cdot ${N + k} = ${b.n}, \qquad ${b.n}^2 = ${b.sigma}\ \text{Einträge}$$ Der State wächst linear, die Kovarianz quadratisch.`,
        ergebnis: [{ label: "dim vorher", wert: a.n }, { label: "Σ vorher", wert: a.sigma }, { label: "dim nachher", wert: b.n }, { label: "Σ nachher", wert: b.sigma }]
      };
    }
  });

  if (typeof module !== "undefined") module.exports = RN;
})(typeof window !== "undefined" ? window : globalThis);
