/* Visualisierungen Kapitel 3, Bayes Filter, KF, EKF und EKF-SLAM BK */
(function () {
  "use strict";
  const { M, fmt, el } = MV;
  const deg = (r) => fmt(r * 180 / Math.PI, 1) + "°";

  /* ---------- Diskreter Bayes Filter ---------- */
  MV.viz("k3-bayes-diskret", function (v) {
    const N = 12;
    const TUER = [0, 3, 7];
    const istTuer = (i) => TUER.includes(i);
    let bel = new Array(N).fill(1 / N);
    let wahr = 5;
    let pHit = 0.8, pMove = 0.8;
    let letzte = "Start, gleichverteilter Belief";
    let eta = null;
    const cv = MV.canvas(v.stage, { width: 640, height: 300, label: "Belief über 12 Zellen" });

    function predict() {
      const pStay = (1 - pMove) / 2, pTwo = (1 - pMove) / 2;
      const neu = new Array(N).fill(0);
      for (let i = 0; i < N; i++) {
        neu[i] += bel[(i + N) % N] * pStay;
        neu[(i + 1) % N] += bel[i] * pMove;
        neu[(i + 2) % N] += bel[i] * pTwo;
      }
      bel = neu;
      const r = Math.random();
      wahr = (wahr + (r < pStay ? 0 : r < pStay + pMove ? 1 : 2)) % N;
      letzte = "Prediction: Belief um eine Zelle verschoben und verschmiert";
      eta = null;
    }
    function correct() {
      const sieht = Math.random() < pHit ? istTuer(wahr) : !istTuer(wahr);
      const un = bel.map((b, i) => b * (istTuer(i) === sieht ? pHit : 1 - pHit));
      const s = un.reduce((a, b) => a + b, 0);
      eta = 1 / s;
      bel = un.map((x) => x * eta);
      letzte = "Korrektur mit Messung »" + (sieht ? "Tür" : "Wand") + "«";
    }
    cv.drawFn = (ctx, w, h, c) => {
      const x0 = 30, cw = (w - 60) / N;
      // Flur mit Türen
      for (let i = 0; i < N; i++) {
        ctx.fillStyle = istTuer(i) ? c.s4 : c.surface2;
        ctx.fillRect(x0 + i * cw + 2, 30, cw - 4, 34);
        MV.text(ctx, istTuer(i) ? "Tür" : "Wand", x0 + (i + 0.5) * cw, 52, { size: 11, align: "center", color: istTuer(i) ? c.bg : c.muted });
        MV.text(ctx, String(i), x0 + (i + 0.5) * cw, h - 8, { size: 11, align: "center", color: c.muted });
      }
      MV.circle(ctx, x0 + (wahr + 0.5) * cw, 18, 8, c.s2);
      MV.text(ctx, "Roboter (wahr)", x0 + (wahr + 0.5) * cw + 12, 22, { size: 11, color: c.s2 });
      // Belief
      const yb = h - 26, hmax = 170;
      const mx = Math.max(...bel, 0.25);
      bel.forEach((b, i) => {
        const hh = b / mx * hmax;
        ctx.fillStyle = c.s1;
        ctx.fillRect(x0 + i * cw + 6, yb - hh, cw - 12, hh);
        MV.text(ctx, fmt(b, 2), x0 + (i + 0.5) * cw, yb - hh - 4, { size: 10, align: "center", color: c.muted });
      });
      ctx.strokeStyle = c.muted;
      ctx.beginPath(); ctx.moveTo(x0, yb); ctx.lineTo(w - 30, yb); ctx.stroke();
    };
    function show() {
      const best = bel.indexOf(Math.max(...bel));
      v.readout.textContent = letzte + (eta ? "  ·  η = " + fmt(eta, 2) : "") + "\nwahrscheinlichste Zelle " + best + " mit bel = " + fmt(bel[best], 2) + "  ·  wahre Zelle " + wahr;
      cv.draw();
    }
    MV.button(v.controls, "Fahren (Prediction)", () => { predict(); show(); }, "primary");
    MV.button(v.controls, "Messen (Korrektur)", () => { correct(); show(); }, "primary");
    MV.button(v.controls, "Zurücksetzen", () => { bel = new Array(N).fill(1 / N); wahr = Math.floor(Math.random() * N); letzte = "Start, gleichverteilter Belief"; eta = null; show(); });
    MV.slider(v.controls, { label: "P(Sensor richtig)", min: 0.55, max: 0.95, step: 0.05, value: pHit, oninput: (x) => { pHit = x; } });
    MV.slider(v.controls, { label: "P(genau 1 Zelle)", min: 0.4, max: 1, step: 0.05, value: pMove, oninput: (x) => { pMove = x; } });
    show();
  });

  /* ---------- 1D-Kalman-Filter ---------- */
  MV.viz("k3-kalman-1d", function (v) {
    const s = { mu: 2, S: 1, u: 1, R: 2, z: 4, Q: 1 };
    const cv = MV.canvas(v.stage, { width: 640, height: 280, label: "Gauß-Kurven des Kalman-Filters" });
    const pdf = (x, m, vr) => Math.exp(-0.5 * (x - m) * (x - m) / vr) / Math.sqrt(2 * Math.PI * vr);
    function calc() {
      const mb = s.mu + s.u, Sb = s.S + s.R, K = Sb / (Sb + s.Q);
      return { mb, Sb, K, m: mb + K * (s.z - mb), Sg: (1 - K) * Sb };
    }
    cv.drawFn = (ctx, w, h, c) => {
      const r = calc();
      const P = MV.plot(ctx, { x: 40, y: 14, w: w - 60, h: h - 52, xmin: -1, xmax: 10, ymin: 0, ymax: 0.9, xticks: [0, 2, 4, 6, 8, 10], yticks: [0, 0.3, 0.6, 0.9], ydigits: 1, xlabel: "x in m" }, c);
      const curve = (m, vr, col, wd, dash) => {
        const pts = [];
        for (let x = -1; x <= 10; x += 0.03) pts.push([P.X(x), P.Y(Math.min(pdf(x, m, vr), 0.9))]);
        MV.line(ctx, pts, col, wd, dash);
      };
      curve(s.mu, s.S, c.muted, 1.5, [4, 4]);
      curve(r.mb, r.Sb, c.s1, 2);
      curve(s.z, s.Q, c.s3, 2);
      curve(r.m, r.Sg, c.s2, 2.5);
      [["bel(xₜ₋₁)", c.muted], ["Prediction", c.s1], ["Messung z", c.s3], ["Korrektur bel(xₜ)", c.s2]].forEach(([t, col], i) => {
        ctx.fillStyle = col; ctx.fillRect(w - 170, 22 + i * 17, 12, 4);
        MV.text(ctx, t, w - 152, 27 + i * 17, { size: 11, color: c.text });
      });
    };
    function show() {
      const r = calc();
      v.readout.textContent = `μ̄ = ${fmt(s.mu, 1)} + ${fmt(s.u, 1)} = ${fmt(r.mb, 2)}   Σ̄ = ${fmt(s.S, 1)} + ${fmt(s.R, 1)} = ${fmt(r.Sb, 2)}\nK = Σ̄/(Σ̄+Q) = ${fmt(r.K, 3)}   μ = ${fmt(r.mb, 2)} + K·(${fmt(s.z, 1)} − ${fmt(r.mb, 2)}) = ${fmt(r.m, 2)}   Σ = (1−K)Σ̄ = ${fmt(r.Sg, 3)}`;
      cv.draw();
    }
    MV.slider(v.controls, { label: "Σ<sub>t−1</sub>", min: 0.2, max: 3, step: 0.1, value: s.S, digits: 1, oninput: (x) => { s.S = x; show(); } });
    MV.slider(v.controls, { label: "u<sub>t</sub> in m", min: 0, max: 4, step: 0.5, value: s.u, digits: 1, oninput: (x) => { s.u = x; show(); } });
    MV.slider(v.controls, { label: "R (Prediction)", min: 0.1, max: 4, step: 0.1, value: s.R, digits: 1, oninput: (x) => { s.R = x; show(); } });
    MV.slider(v.controls, { label: "z<sub>t</sub> in m", min: 0, max: 9, step: 0.5, value: s.z, digits: 1, oninput: (x) => { s.z = x; show(); } });
    MV.slider(v.controls, { label: "Q (Messung)", min: 0.1, max: 4, step: 0.1, value: s.Q, digits: 1, oninput: (x) => { s.Q = x; show(); } });
    show();
  });

  /* ---------- EKF-Linearisierung ---------- */
  MV.viz("k3-ekf-linear", function (v) {
    const s = { mu: 0.6, sig: 0.3 };
    const g = (x) => 1.6 * Math.sin(x) + 0.25 * x;
    const dg = (x) => 1.6 * Math.cos(x) + 0.25;
    let samples = [];
    function sample() {
      const rnd = M.rng(7);
      samples = [];
      for (let i = 0; i < 4000; i++) samples.push(g(s.mu + s.sig * M.gauss(rnd)));
    }
    const cv = MV.canvas(v.stage, { width: 640, height: 430, label: "Nichtlineare Transformation einer Gauß-Verteilung" });
    cv.drawFn = (ctx, w, h, c) => {
      const X0 = 220, X1 = w - 14, Y0 = 14, Y1 = 270;
      const xmin = -3, xmax = 3, ymin = -2.4, ymax = 2.4;
      const X = (x) => X0 + (x - xmin) / (xmax - xmin) * (X1 - X0);
      const Y = (y) => Y1 - (y - ymin) / (ymax - ymin) * (Y1 - Y0);
      ctx.strokeStyle = c.grid; ctx.strokeRect(X0, Y0, X1 - X0, Y1 - Y0);
      // Funktion und Tangente
      const pts = [];
      for (let x = xmin; x <= xmax; x += 0.02) pts.push([X(x), Y(g(x))]);
      MV.line(ctx, pts, c.text, 2);
      const a = dg(s.mu), b = g(s.mu);
      MV.line(ctx, [[X(xmin), Y(b + a * (xmin - s.mu))], [X(xmax), Y(b + a * (xmax - s.mu))]].map(([x, y]) => [x, Math.max(Y0, Math.min(Y1, y))]), c.s2, 1.5, [6, 4]);
      MV.circle(ctx, X(s.mu), Y(b), 5, c.s2);
      MV.text(ctx, "g(x)", X(2.3), Y(g(2.3)) - 8, { size: 12, color: c.text });
      MV.text(ctx, "Tangente in μ", X(xmin) + 6, Y0 + 14, { size: 11, color: c.s2 });
      // Eingangsverteilung unten
      const B0 = Y1 + 20, B1 = h - 14;
      const pdf = (x, m, sg) => Math.exp(-0.5 * ((x - m) / sg) ** 2) / (sg * Math.sqrt(2 * Math.PI));
      const pin = [];
      const pmax = pdf(s.mu, s.mu, s.sig);
      for (let x = xmin; x <= xmax; x += 0.01) pin.push([X(x), B1 - pdf(x, s.mu, s.sig) / pmax * (B1 - B0)]);
      MV.line(ctx, pin, c.s1, 2);
      MV.text(ctx, "Eingang p(x)", X0 + 4, B0 + 2, { size: 11, color: c.s1, base: "top" });
      // Ausgang links: Histogramm und EKF-Gauß
      const bins = 60, hist = new Array(bins).fill(0);
      samples.forEach((y) => { const k = Math.floor((y - ymin) / (ymax - ymin) * bins); if (k >= 0 && k < bins) hist[k]++; });
      const bw = (ymax - ymin) / bins;
      const dens = hist.map((n) => n / samples.length / bw);
      const sgOut = Math.abs(a) * s.sig;
      const ekfMax = 1 / (sgOut * Math.sqrt(2 * Math.PI));
      const dmax = Math.max(...dens, ekfMax);
      const L0 = 14, L1 = X0 - 16;
      dens.forEach((d, k) => {
        const len = d / dmax * (L1 - L0);
        ctx.fillStyle = c.grid;
        ctx.fillRect(L1 - len, Y(ymin + (k + 1) * bw), len, Y(ymin + k * bw) - Y(ymin + (k + 1) * bw));
      });
      const pe = [];
      for (let y = ymin; y <= ymax; y += 0.01) pe.push([L1 - pdf(y, b, sgOut) / dmax * (L1 - L0), Y(y)]);
      MV.line(ctx, pe, c.s2, 2);
      const mTrue = samples.reduce((p, q) => p + q, 0) / samples.length;
      MV.line(ctx, [[L0, Y(mTrue)], [L1, Y(mTrue)]], c.muted, 1, [3, 3]);
      MV.text(ctx, "Ausgang", L0, Y0 + 12, { size: 11, color: c.muted });
      MV.text(ctx, "grau wahr, rot EKF", L0, Y0 + 27, { size: 11, color: c.muted });
    };
    function show() {
      sample();
      const mTrue = samples.reduce((p, q) => p + q, 0) / samples.length;
      const sTrue = Math.sqrt(samples.reduce((p, q) => p + (q - mTrue) ** 2, 0) / samples.length);
      v.readout.textContent = `EKF: Mittelwert g(μ) = ${fmt(g(s.mu), 3)}, σ = |g'(μ)|·σ_x = ${fmt(Math.abs(dg(s.mu)) * s.sig, 3)}\nwahr (Stichprobe): Mittelwert ${fmt(mTrue, 3)}, σ = ${fmt(sTrue, 3)}`;
      cv.draw();
    }
    MV.slider(v.controls, { label: "Arbeitspunkt μ", min: -2, max: 2, step: 0.05, value: s.mu, oninput: (x) => { s.mu = x; show(); } });
    MV.slider(v.controls, { label: "Unsicherheit σ<sub>x</sub>", min: 0.05, max: 1.2, step: 0.05, value: s.sig, oninput: (x) => { s.sig = x; show(); } });
    show();
  });

  /* ---------- F_x und F_x,j ---------- */
  MV.viz("k3-fx", function (v) {
    const s = { N: 3, j: 2 };
    const cv = MV.canvas(v.stage, { width: 640, height: 520, label: "Auswahlmatrizen F_x und F_x,j" });
    cv.drawFn = (ctx, w, h, c) => {
      const n = 3 * s.N + 3;
      const cs = Math.min(24, 390 / n);
      const x0 = 70;
      const lab = ["x", "y", "θ"];
      for (let k = 1; k <= s.N; k++) lab.push("m" + k + "x", "m" + k + "y", "s" + k);
      const farbe = (col) => (col < 3 ? c.s1 : col >= 3 * s.j && col < 3 * s.j + 3 ? c.s4 : null);
      // Zustandsvektor
      MV.text(ctx, "yₜ", 10, 30, { size: 13, bold: true });
      lab.forEach((t, col) => {
        ctx.fillStyle = farbe(col) || c.surface2;
        ctx.globalAlpha = farbe(col) ? 0.25 : 1;
        ctx.fillRect(x0 + col * cs, 16, cs - 1, 22);
        ctx.globalAlpha = 1;
        MV.text(ctx, t, x0 + (col + 0.5) * cs, 31, { size: cs < 18 ? 7 : 9, align: "center", color: c.text });
      });
      function matrix(y, rows, ones, name) {
        MV.text(ctx, name, 10, y + rows * cs / 2 + 4, { size: 13, bold: true });
        for (let r = 0; r < rows; r++) for (let col = 0; col < n; col++) {
          const one = ones(r) === col;
          ctx.fillStyle = one ? (farbe(col) || c.accent) : c.surface;
          ctx.fillRect(x0 + col * cs, y + r * cs, cs - 1, cs - 1);
          ctx.strokeStyle = c.grid; ctx.strokeRect(x0 + col * cs + 0.5, y + r * cs + 0.5, cs - 2, cs - 2);
          MV.text(ctx, one ? "1" : "0", x0 + (col + 0.5) * cs, y + (r + 0.5) * cs + 4, { size: cs < 18 ? 8 : 11, align: "center", color: one ? c.bg : c.muted });
        }
        MV.text(ctx, rows + " × " + n, x0 + n * cs + 8, y + rows * cs / 2 + 4, { size: 11, color: c.muted });
      }
      matrix(56, 3, (r) => r, "Fₓ");
      matrix(56 + 3 * cs + 24, 6, (r) => (r < 3 ? r : 3 * s.j + (r - 3)), "Fₓ,ⱼ");
      // Kovarianz rechts unten
      const yS = 56 + 9 * cs + 50, sz = Math.min(h - yS - 10, 160), q = sz / n;
      const xS = x0;
      MV.text(ctx, "Σₜ", 10, yS + sz / 2, { size: 13, bold: true });
      for (let r = 0; r < n; r++) for (let col = 0; col < n; col++) {
        const inR = (k) => k < 3 || (k >= 3 * s.j && k < 3 * s.j + 3);
        ctx.fillStyle = inR(r) && inR(col) ? c.s2 : c.surface2;
        ctx.fillRect(xS + col * q, yS + r * q, q - 0.5, q - 0.5);
      }
      MV.text(ctx, "rot: 6×6-Teil für H Σ̄ Hᵀ", xS + sz + 12, yS + 14, { size: 11, color: c.s2 });
      MV.text(ctx, "Über K ändert das Update trotzdem alle Einträge.", xS + sz + 12, yS + 32, { size: 11, color: c.muted });
    };
    function show() {
      const n = 3 * s.N + 3;
      v.readout.textContent = `State-Länge 3·${s.N} + 3 = ${n}   ·   vor dem Landmarkenblock 3j − 3 = ${3 * s.j - 3} Nullen, danach 3Nₜ − 3j = ${3 * s.N - 3 * s.j} Nullen`;
      cv.draw();
    }
    const jS = MV.slider(v.controls, { label: "Landmarke j", min: 1, max: 3, step: 1, value: s.j, digits: 0, oninput: (x) => { s.j = x; show(); } });
    MV.slider(v.controls, { label: "Anzahl Nₜ", min: 1, max: 6, step: 1, value: s.N, digits: 0, oninput: (x) => {
      s.N = x;
      const inp = jS.el.querySelector("input");
      inp.max = String(x);
      if (s.j > x) { s.j = x; jS.set(x); }
      show();
    } });
    show();
  });

  /* ---------- EKF-SLAM-Simulation ---------- */
  MV.viz("k3-ekf-slam", function (v) {
    const LM = [[3.5, 0.5], [2.2, 3.4], [-1, 4.2], [-3.9, 2], [-3.6, -1.8], [-0.6, -4], [2.6, -3.2], [0.2, 0.3]];
    const NL = LM.length, n = 3 + 2 * NL;
    const RANGE = 3.2, DT = 0.25, V = 0.9, W = 0.27;
    const s = { alpha: 0.06, mess: true, sr: 0.08, sp: 0.04 };
    let mu, Sig, wahr, gesehen, t, rnd, spur, spurEst;

    function reset() {
      rnd = M.rng(Math.floor(Math.random() * 1e6) + 1);
      wahr = [0, -3.3, 0];
      mu = new Array(n).fill(0); mu[0] = wahr[0]; mu[1] = wahr[1]; mu[2] = wahr[2];
      Sig = M.eye(n).map((r, i) => r.map((x) => (i < 3 ? 0 : x * 1e4)));
      gesehen = new Array(NL).fill(false);
      t = 0; spur = [wahr.slice()]; spurEst = [mu.slice(0, 3)];
    }
    // Velocity Motion Model wie auf F34
    function motion(p, vv, ww) {
      const r = vv / ww, th = p[2];
      return [p[0] - r * Math.sin(th) + r * Math.sin(th + ww * DT), p[1] + r * Math.cos(th) - r * Math.cos(th + ww * DT), M.wrap(th + ww * DT)];
    }
    function step() {
      // Wahre Bewegung mit Rauschen
      const vn = V + s.alpha * 4 * M.gauss(rnd), wn = W + s.alpha * 2 * M.gauss(rnd);
      wahr = motion(wahr, vn, wn);
      // Prediction
      const th = mu[2], r = V / W;
      const p = motion(mu, V, W);
      mu[0] = p[0]; mu[1] = p[1]; mu[2] = p[2];
      const g13 = -r * Math.cos(th) + r * Math.cos(th + W * DT), g23 = -r * Math.sin(th) + r * Math.sin(th + W * DT);
      // G Σ Gᵀ nur über die ersten drei Zeilen und Spalten
      const G = [[1, 0, g13], [0, 1, g23], [0, 0, 1]];
      const S2 = Sig.map((row) => row.slice());
      for (let i = 0; i < 3; i++) for (let j = 0; j < n; j++) S2[i][j] = G[i][0] * Sig[0][j] + G[i][1] * Sig[1][j] + G[i][2] * Sig[2][j];
      for (let i = 0; i < n; i++) {
        const a = S2[i][0], b = S2[i][1], cc = S2[i][2];
        for (let j = 0; j < 3; j++) S2[i][j] = a * G[j][0] + b * G[j][1] + cc * G[j][2];
      }
      const qv = (s.alpha * 4 * DT) ** 2 + 1e-5, qw = (s.alpha * 2 * DT) ** 2 + 1e-5;
      S2[0][0] += qv; S2[1][1] += qv; S2[2][2] += qw;
      Sig = S2;
      // Korrektur
      if (s.mess) {
        LM.forEach((L, j) => {
          const dx = L[0] - wahr[0], dy = L[1] - wahr[1];
          const rr = Math.hypot(dx, dy);
          if (rr > RANGE) return;
          const z = [rr + s.sr * M.gauss(rnd), M.wrap(Math.atan2(dy, dx) - wahr[2] + s.sp * M.gauss(rnd))];
          const k = 3 + 2 * j;
          if (!gesehen[j]) {
            mu[k] = mu[0] + z[0] * Math.cos(z[1] + mu[2]);
            mu[k + 1] = mu[1] + z[0] * Math.sin(z[1] + mu[2]);
            gesehen[j] = true;
          }
          const d = [mu[k] - mu[0], mu[k + 1] - mu[1]], q = d[0] * d[0] + d[1] * d[1], sq = Math.sqrt(q);
          const zh = [sq, M.wrap(Math.atan2(d[1], d[0]) - mu[2])];
          // H ist 2 × n mit Einträgen nur bei Roboter und Landmarke j
          const H = [new Array(n).fill(0), new Array(n).fill(0)];
          H[0][0] = -d[0] / sq; H[0][1] = -d[1] / sq; H[0][k] = d[0] / sq; H[0][k + 1] = d[1] / sq;
          H[1][0] = d[1] / q; H[1][1] = -d[0] / q; H[1][2] = -1; H[1][k] = -d[1] / q; H[1][k + 1] = d[0] / q;
          const PHt = Sig.map((row) => [0, 1].map((a) => row.reduce((acc, x, c2) => acc + x * H[a][c2], 0)));
          const Smat = [0, 1].map((a) => [0, 1].map((b) => H[a].reduce((acc, x, c2) => acc + x * PHt[c2][b], 0)));
          Smat[0][0] += s.sr * s.sr; Smat[1][1] += s.sp * s.sp;
          const Si = M.inv2(Smat);
          const K = PHt.map((row) => [row[0] * Si[0][0] + row[1] * Si[1][0], row[0] * Si[0][1] + row[1] * Si[1][1]]);
          const inn = [z[0] - zh[0], M.wrap(z[1] - zh[1])];
          for (let i = 0; i < n; i++) mu[i] += K[i][0] * inn[0] + K[i][1] * inn[1];
          mu[2] = M.wrap(mu[2]);
          // Σ = (I − K H) Σ = Σ − K (H Σ)
          const HS = [0, 1].map((a) => PHt.map((row) => row[a]));
          for (let i = 0; i < n; i++) for (let jj = 0; jj < n; jj++) Sig[i][jj] -= K[i][0] * HS[0][jj] + K[i][1] * HS[1][jj];
          for (let i = 0; i < n; i++) for (let jj = i + 1; jj < n; jj++) { const m = (Sig[i][jj] + Sig[jj][i]) / 2; Sig[i][jj] = m; Sig[jj][i] = m; }
        });
      }
      t++;
      spur.push(wahr.slice()); spurEst.push(mu.slice(0, 3));
      if (spur.length > 400) { spur.shift(); spurEst.shift(); }
    }

    const cv = MV.canvas(v.stage, { width: 640, height: 380, label: "EKF-SLAM Karte und Korrelationsmatrix" });
    cv.drawFn = (ctx, w, h, c) => {
      const S = 360, sc = S / 11.5, ox = 10 + S / 2, oy = 10 + S / 2;
      const X = (x) => ox + x * sc, Y = (y) => oy - y * sc;
      ctx.strokeStyle = c.grid; ctx.strokeRect(10, 10, S, S);
      // Sensorradius
      ctx.save(); ctx.setLineDash([3, 4]); MV.circle(ctx, X(wahr[0]), Y(wahr[1]), RANGE * sc, null, c.grid, 1); ctx.restore();
      MV.line(ctx, spur.map((p) => [X(p[0]), Y(p[1])]), c.muted, 1.2);
      MV.line(ctx, spurEst.map((p) => [X(p[0]), Y(p[1])]), c.s1, 1.2, [4, 3]);
      LM.forEach((L, j) => {
        ctx.fillStyle = c.muted; ctx.fillRect(X(L[0]) - 3, Y(L[1]) - 3, 6, 6);
        if (!gesehen[j]) return;
        const k = 3 + 2 * j;
        const P = [[Sig[k][k], -Sig[k][k + 1]], [-Sig[k + 1][k], Sig[k + 1][k + 1]]].map((r) => r.map((x) => x * sc * sc));
        MV.ellipse(ctx, X(mu[k]), Y(mu[k + 1]), P, 2, c.s4, null, 1.5);
        MV.circle(ctx, X(mu[k]), Y(mu[k + 1]), 3, c.s4);
        MV.text(ctx, String(j + 1), X(mu[k]) + 6, Y(mu[k + 1]) - 6, { size: 10, color: c.s4 });
        const dx = L[0] - wahr[0], dy = L[1] - wahr[1];
        if (s.mess && Math.hypot(dx, dy) <= RANGE) MV.line(ctx, [[X(wahr[0]), Y(wahr[1])], [X(L[0]), Y(L[1])]], c.s3, 1);
      });
      const P = [[Sig[0][0], -Sig[0][1]], [-Sig[1][0], Sig[1][1]]].map((r) => r.map((x) => x * sc * sc));
      MV.ellipse(ctx, X(mu[0]), Y(mu[1]), P, 2, c.s1, null, 2);
      MV.arrow(ctx, X(wahr[0]), Y(wahr[1]), X(wahr[0] + 0.6 * Math.cos(wahr[2])), Y(wahr[1] + 0.6 * Math.sin(wahr[2])), c.muted, 2, 7);
      MV.arrow(ctx, X(mu[0]), Y(mu[1]), X(mu[0] + 0.6 * Math.cos(mu[2])), Y(mu[1] + 0.6 * Math.sin(mu[2])), c.s1, 2, 7);
      // Korrelationsmatrix
      const x0 = S + 40, size = Math.min(w - x0 - 10, 250), q = size / n;
      MV.text(ctx, "Korrelation aus Σₜ", x0, 24, { size: 12, bold: true });
      for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
        const d = Math.sqrt(Math.abs(Sig[i][i] * Sig[j][j])) || 1;
        const rho = Math.max(-1, Math.min(1, Sig[i][j] / d));
        const known = (k) => k < 3 || gesehen[Math.floor((k - 3) / 2)];
        ctx.fillStyle = !known(i) || !known(j) ? c.surface2 : rho >= 0 ? c.s1 : c.s2;
        ctx.globalAlpha = !known(i) || !known(j) ? 1 : 0.1 + 0.9 * Math.abs(rho);
        ctx.fillRect(x0 + j * q, 34 + i * q, q - 0.6, q - 0.6);
        ctx.globalAlpha = 1;
      }
      MV.text(ctx, "Zeilen/Spalten: x, y, θ, dann je Landmarke x, y", x0, 34 + size + 16, { size: 10, color: c.muted });
      MV.text(ctx, "blau positiv, rot negativ, grau noch nicht gesehen", x0, 34 + size + 30, { size: 10, color: c.muted });
    };
    function show() {
      const fehler = Math.hypot(mu[0] - wahr[0], mu[1] - wahr[1]);
      v.readout.textContent = `t = ${t}   gesehene Landmarken ${gesehen.filter(Boolean).length}/${NL}   Positionsfehler ${fmt(fehler, 2)} m   σx = ${fmt(Math.sqrt(Sig[0][0]), 3)} m   State-Länge ${n}`;
      cv.draw();
    }
    const lp = MV.loop((dt) => { acc += dt; if (acc > 0.08) { acc = 0; step(); show(); } });
    let acc = 0;
    const play = MV.button(v.controls, "▶ Start", () => { if (lp.running) { lp.stop(); play.textContent = "▶ Start"; } else { lp.start(); play.textContent = "⏸ Pause"; } }, "primary");
    MV.button(v.controls, "Ein Schritt", () => { step(); show(); });
    MV.button(v.controls, "Neu", () => { reset(); show(); });
    MV.checkbox(v.controls, { label: "Messungen verwenden", value: true, onchange: (x) => { s.mess = x; } });
    MV.slider(v.controls, { label: "Bewegungsrauschen", min: 0, max: 0.15, step: 0.01, value: s.alpha, oninput: (x) => { s.alpha = x; } });
    reset();
    show();
  });

  /* ---------- Erwartete Messung ẑ ---------- */
  MV.viz("k3-zhat", function (v) {
    const s = { r: [1, 2], th: Math.PI / 2, l: [4, 6] };
    const cv = MV.canvas(v.stage, { width: 640, height: 340, label: "Roboter und Landmarke in der Ebene" });
    const sc = 30, ox = 40, oy = 310;
    const X = (x) => ox + x * sc, Y = (y) => oy - y * sc;
    const inv = (p) => [(p.x - ox) / sc, (oy - p.y) / sc];
    cv.drawFn = (ctx, w, h, c) => {
      ctx.strokeStyle = c.grid; ctx.lineWidth = 1;
      for (let i = 0; i <= 19; i++) { ctx.beginPath(); ctx.moveTo(X(i), Y(0)); ctx.lineTo(X(i), Y(10)); ctx.stroke(); }
      for (let i = 0; i <= 10; i++) { ctx.beginPath(); ctx.moveTo(X(0), Y(i)); ctx.lineTo(X(19), Y(i)); ctx.stroke(); }
      for (let i = 0; i <= 19; i += 2) MV.text(ctx, String(i), X(i), Y(0) + 14, { size: 10, align: "center", color: c.muted });
      for (let i = 0; i <= 10; i += 2) MV.text(ctx, String(i), X(0) - 6, Y(i) + 4, { size: 10, align: "right", color: c.muted });
      const [rx, ry] = s.r, [lx, ly] = s.l;
      MV.line(ctx, [[X(rx), Y(ry)], [X(lx), Y(ry)]], c.s5, 1.5, [4, 3]);
      MV.line(ctx, [[X(lx), Y(ry)], [X(lx), Y(ly)]], c.s5, 1.5, [4, 3]);
      MV.text(ctx, "δx", (X(rx) + X(lx)) / 2, Y(ry) + 14, { size: 11, color: c.s5, align: "center" });
      MV.text(ctx, "δy", X(lx) + 6, (Y(ry) + Y(ly)) / 2, { size: 11, color: c.s5 });
      MV.line(ctx, [[X(rx), Y(ry)], [X(lx), Y(ly)]], c.s3, 2);
      MV.circle(ctx, X(rx), Y(ry), 9, c.s1);
      MV.arrow(ctx, X(rx), Y(ry), X(rx + 1.6 * Math.cos(s.th)), Y(ry + 1.6 * Math.sin(s.th)), c.s1, 2.5, 9);
      // Bearing-Bogen
      const a0 = -s.th, a1 = -Math.atan2(ly - ry, lx - rx);
      ctx.save(); ctx.strokeStyle = c.s2; ctx.lineWidth = 2; ctx.beginPath();
      const ph = M.wrap(Math.atan2(ly - ry, lx - rx) - s.th);
      ctx.arc(X(rx), Y(ry), 28, a0, a1, ph > 0); ctx.stroke(); ctx.restore();
      ctx.save(); ctx.translate(X(lx), Y(ly)); ctx.fillStyle = c.s4; ctx.beginPath();
      ctx.moveTo(0, -10); ctx.lineTo(9, 7); ctx.lineTo(-9, 7); ctx.closePath(); ctx.fill(); ctx.restore();
    };
    function show() {
      const dx = s.l[0] - s.r[0], dy = s.l[1] - s.r[1], q = dx * dx + dy * dy;
      const b = M.wrap(Math.atan2(dy, dx) - s.th);
      v.readout.textContent = `δ = (${fmt(dx, 1)}; ${fmt(dy, 1)})   q = δᵀδ = ${fmt(q, 2)}   r̂ = √q = ${fmt(Math.sqrt(q), 3)} m\natan2(δy, δx) = ${deg(Math.atan2(dy, dx))}   φ̂ = atan2 − θ = ${deg(b)}`;
      cv.draw();
    }
    let ziel = null;
    const snap = (x) => Math.round(x * 2) / 2;
    MV.drag(cv, {
      down(p) {
        const [x, y] = inv(p);
        if (Math.hypot(x - s.r[0], y - s.r[1]) < 0.7) ziel = "r";
        else if (Math.hypot(x - s.l[0], y - s.l[1]) < 0.7) ziel = "l";
        else return false;
        return true;
      },
      move(p) {
        const [x, y] = inv(p);
        s[ziel] = [M.clamp(snap(x), 0, 19), M.clamp(snap(y), 0, 10)];
        show();
      }
    });
    MV.slider(v.controls, { label: "Orientierung θ", min: -180, max: 180, step: 15, value: 90, fmt: (x) => x + "°", oninput: (x) => { s.th = x * Math.PI / 180; show(); } });
    show();
  });

  /* ---------- Pipeline F40 als SVG ---------- */
  MV.viz("k3-pipeline", function (v) {
    const NS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(NS, "svg");
    svg.setAttribute("viewBox", "0 0 640 400");
    svg.setAttribute("role", "img");
    svg.setAttribute("aria-label", "Ablaufdiagramm der SLAM-Pipeline");
    v.stage.appendChild(svg);
    const mk = (tag, attrs, txt) => {
      const e = document.createElementNS(NS, tag);
      Object.entries(attrs).forEach(([k, val]) => e.setAttribute(k, val));
      if (txt) e.textContent = txt;
      svg.appendChild(e);
      return e;
    };
    const defs = mk("defs", {});
    const marker = document.createElementNS(NS, "marker");
    [["id", "k3pfeil"], ["viewBox", "0 0 10 10"], ["refX", "9"], ["refY", "5"], ["markerWidth", "7"], ["markerHeight", "7"], ["orient", "auto-start-reverse"]].forEach(([k, val]) => marker.setAttribute(k, val));
    const mp = document.createElementNS(NS, "path");
    mp.setAttribute("d", "M0,0 L10,5 L0,10 z");
    mp.setAttribute("style", "fill:var(--muted)");
    marker.appendChild(mp);
    defs.appendChild(marker);
    const B = {
      odo: [60, 20, 150, 36, "Odometrie", true], sift: [270, 20, 150, 44, "SIFT Keypoints\nmit Deskriptoren"], laser: [470, 20, 140, 36, "2D Laserscan", true],
      pred: [60, 110, 150, 44, "EKF-SLAM\nPrediction"], match: [270, 110, 150, 44, "OpenCV Brute-\nForce Matching"],
      corr: [150, 210, 240, 36, "EKF-SLAM BK Correction"], ogm: [150, 295, 240, 36, "Occupancy Grid Mapping"], grid: [210, 360, 120, 34, "Occupancy Grid (2D)", true]
    };
    const boxEl = {};
    Object.entries(B).forEach(([k, [x, y, w, h, t, daten]]) => {
      const g = document.createElementNS(NS, "g");
      const r = document.createElementNS(NS, "rect");
      [["x", x], ["y", y], ["width", w], ["height", h], ["rx", daten ? 16 : 5]].forEach(([a, b]) => r.setAttribute(a, b));
      r.setAttribute("style", "fill:var(--surface);stroke:var(--border);stroke-width:1.5");
      g.appendChild(r);
      t.split("\n").forEach((line, i, arr) => {
        const tx = document.createElementNS(NS, "text");
        tx.setAttribute("x", x + w / 2);
        tx.setAttribute("y", y + h / 2 + 4 + (i - (arr.length - 1) / 2) * 14);
        tx.setAttribute("text-anchor", "middle");
        tx.setAttribute("style", "fill:var(--text);font:12px system-ui,sans-serif");
        tx.textContent = line;
        g.appendChild(tx);
      });
      svg.appendChild(g);
      boxEl[k] = r;
    });
    const E = [
      { d: "M135,56 L135,110", lab: "", lx: 0, ly: 0, von: ["odo"], nach: "pred" },
      { d: "M345,64 L345,110", lab: "Landmarken", lx: 352, ly: 92, von: ["sift"], nach: "match" },
      { d: "M470,38 L420,42", lab: "", lx: 0, ly: 0, von: ["laser"], nach: "sift" },
      { d: "M135,154 L135,192 L210,192 L210,210", lab: "Geschätzte neue Pose", lx: 20, ly: 178, von: ["pred"], nach: "corr" },
      { d: "M345,154 L345,210", lab: "Landmarken mit Korrespondenz", lx: 352, ly: 186, von: ["match"], nach: "corr" },
      { d: "M270,246 L270,295", lab: "Korrigierte Roboterpose", lx: 278, ly: 276, von: ["corr"], nach: "ogm" },
      { d: "M540,56 L540,313 L390,313", lab: "", lx: 0, ly: 0, von: ["laser"], nach: "ogm" },
      { d: "M270,331 L270,360", lab: "", lx: 0, ly: 0, von: ["ogm"], nach: "grid" }
    ];
    const edgeEl = E.map((e) => {
      const p = mk("path", { d: e.d, "marker-end": "url(#k3pfeil)", style: "fill:none;stroke:var(--muted);stroke-width:1.5" });
      const tx = e.lab ? mk("text", { x: e.lx, y: e.ly, style: "fill:var(--muted);font:11px system-ui,sans-serif" }, e.lab) : null;
      return { p, tx };
    });
    const SCHRITTE = [
      { e: [0], t: "Odometrie liefert das Control für die EKF-Prediction." },
      { e: [2], t: "Der 2D-Laserscan geht in die Keypoint-Extraktion mit SIFT." },
      { e: [1], t: "Die Keypoints mit Deskriptoren sind die Landmarken. Sie gehen ins Brute-Force Matching." },
      { e: [3, 4], t: "Die geschätzte neue Pose und die Landmarken mit Korrespondenz gehen in die EKF-SLAM BK Correction." },
      { e: [5, 6], t: "Mit der korrigierten Roboterpose und dem Laserscan läuft Occupancy Grid Mapping (Kapitel 2)." },
      { e: [7], t: "Ergebnis ist ein 2D Occupancy Grid. Die Landmarkenkarte des EKF bleibt dünn, das Grid ist dicht." }
    ];
    let k = -1;
    function show() {
      edgeEl.forEach((x, i) => {
        const an = k >= 0 && SCHRITTE[k].e.includes(i);
        const vorher = SCHRITTE.slice(0, Math.max(k, 0)).some((st) => st.e.includes(i));
        x.p.setAttribute("style", "fill:none;stroke:" + (an ? "var(--s2)" : vorher ? "var(--accent)" : "var(--muted)") + ";stroke-width:" + (an ? 3 : 1.5));
        if (x.tx) x.tx.setAttribute("style", "fill:" + (an ? "var(--s2)" : "var(--muted)") + ";font:" + (an ? "600 " : "") + "11px system-ui,sans-serif");
      });
      v.readout.textContent = k < 0 ? "Start mit »Nächster Schritt«." : "Schritt " + (k + 1) + "/" + SCHRITTE.length + ": " + SCHRITTE[k].t;
    }
    MV.button(v.controls, "Nächster Schritt", () => { k = (k + 1) % SCHRITTE.length; show(); }, "primary");
    MV.button(v.controls, "Zurück auf Anfang", () => { k = -1; show(); });
    show();
  });
})();
