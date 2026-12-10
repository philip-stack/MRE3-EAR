/* Visualisierungen Kapitel 7, Pose Graph Optimierung und Semantic SLAM */
(function () {
  "use strict";
  const { M, fmt } = MV;
  /* Zahl kurz: höchstens d Nachkommastellen, Nullen am Ende weg */
  const kurz = (x, d) => {
    let s = fmt(x, d === undefined ? 2 : d);
    if (s.includes(",")) s = s.replace(/0+$/, "").replace(/,$/, "");
    return s === "−0" ? "0" : s;
  };
  const grad = (r) => kurz(r * 180 / Math.PI, 1) + "°";

  /* SE(2)-Hilfen, Pose [x, y, θ] */
  const se2 = {
    mul(a, b) { const c = Math.cos(a[2]), s = Math.sin(a[2]); return [a[0] + c * b[0] - s * b[1], a[1] + s * b[0] + c * b[1], M.wrap(a[2] + b[2])]; },
    inv(a) { const c = Math.cos(a[2]), s = Math.sin(a[2]); return [-c * a[0] - s * a[1], s * a[0] - c * a[1], -a[2]]; },
    log(T) {
      const th = M.wrap(T[2]);
      if (Math.abs(th) < 1e-9) return [T[0], T[1], 0];
      const A = Math.sin(th) / th, B = (1 - Math.cos(th)) / th, D = A * A + B * B;
      return [(A * T[0] + B * T[1]) / D, (-B * T[0] + A * T[1]) / D, th];
    }
  };

  /* ---------- GraphSLAM in 1D nach Thrun ---------- */
  MV.viz("k7-graphslam1d", function (v) {
    const s = { u1: 5, u2: 3, z0: 9, z2: 2, wO: 1, wM: 1, k: 0 };
    const NAMEN = ["x₀", "x₁", "x₂", "m"];
    const SCHRITTE = ["Start, Ω und ξ sind leer", "Anker x₀ = 0", "Odometrie u₁ (x₁ − x₀)", "Odometrie u₂ (x₂ − x₁)", "Messung z₀ (m − x₀)", "Messung z₂ (m − x₂)", "Reduktion auf die Posen", "Lösung μ = Ω̃⁻¹ ξ̃"];
    function cons() {
      return [
        { anker: true, i: 0, wert: 0, w: 1 },
        { i: 0, j: 1, d: s.u1, w: s.wO },
        { i: 1, j: 2, d: s.u2, w: s.wO },
        { i: 0, j: 3, d: s.z0, w: s.wM },
        { i: 2, j: 3, d: s.z2, w: s.wM }
      ];
    }
    function baue(anz) {
      const O = Array.from({ length: 4 }, () => [0, 0, 0, 0]), xi = [0, 0, 0, 0];
      cons().slice(0, anz).forEach((c) => {
        if (c.anker) { O[0][0] += c.w; xi[0] += c.w * c.wert; return; }
        O[c.i][c.i] += c.w; O[c.j][c.j] += c.w; O[c.i][c.j] -= c.w; O[c.j][c.i] -= c.w;
        xi[c.i] -= c.w * c.d; xi[c.j] += c.w * c.d;
      });
      return { O, xi };
    }
    function loesung() {
      const { O, xi } = baue(5);
      const Ot = [0, 1, 2].map((a) => [0, 1, 2].map((b) => O[a][b] - O[a][3] * O[3][b] / O[3][3]));
      const xt = [0, 1, 2].map((a) => xi[a] - O[a][3] * xi[3] / O[3][3]);
      const mu = M.solve(Ot, xt);
      const m = (xi[3] - O[3][0] * mu[0] - O[3][1] * mu[1] - O[3][2] * mu[2]) / O[3][3];
      return { O, xi, Ot, xt, mu, m };
    }
    const cv = MV.canvas(v.stage, { width: 640, height: 350, label: "Posen auf einer Linie und Informationsmatrix" });
    cv.drawFn = (ctx, w, h, c) => {
      const L = loesung();
      const init = [0, s.u1, s.u1 + s.u2, s.z0];
      const X = (x) => 50 + (x + 1) / 16 * (w - 90);
      // Achse
      const yI = 70, yL = 122;
      ctx.strokeStyle = c.grid; ctx.lineWidth = 1;
      for (let t = -1; t <= 15; t++) { ctx.beginPath(); ctx.moveTo(X(t), yL + 10); ctx.lineTo(X(t), yL + 15); ctx.stroke(); }
      for (let t = 0; t <= 15; t += 3) MV.text(ctx, String(t), X(t), yL + 28, { size: 10, align: "center", color: c.muted });
      MV.line(ctx, [[X(-1), yI], [X(15), yI]], c.grid, 1);
      MV.line(ctx, [[X(-1), yL], [X(15), yL]], c.grid, 1);
      MV.text(ctx, "Initialisierung", 6, yI - 8, { size: 10, color: c.muted });
      MV.text(ctx, "Lösung", 6, yL - 8, { size: 10, color: c.muted });
      // Constraint-Bögen über der Initialisierung
      const anz = Math.min(s.k, 5);
      const bogen = (a, b, col, hoch, lab) => {
        const xa = X(init[a]), xb = X(init[b]);
        ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 1.6; ctx.beginPath();
        ctx.moveTo(xa, yI - 8); ctx.quadraticCurveTo((xa + xb) / 2, yI - 8 - hoch, xb, yI - 8); ctx.stroke(); ctx.restore();
        MV.text(ctx, lab, (xa + xb) / 2, yI - 8 - hoch / 2 - 3, { size: 10, align: "center", color: col });
      };
      if (anz >= 2) bogen(0, 1, c.s1, 26, "u₁ = " + kurz(s.u1, 1));
      if (anz >= 3) bogen(1, 2, c.s1, 26, "u₂ = " + kurz(s.u2, 1));
      if (anz >= 4) bogen(0, 3, c.s4, 58, "z₀ = " + kurz(s.z0, 1));
      if (anz >= 5) bogen(2, 3, c.s4, 14, "z₂");
      const marke = (x, y, i, col, voll) => {
        if (i === 3) {
          ctx.save(); ctx.beginPath(); ctx.moveTo(x, y - 7); ctx.lineTo(x + 7, y + 6); ctx.lineTo(x - 7, y + 6); ctx.closePath();
          if (voll) { ctx.fillStyle = col; ctx.fill(); } else { ctx.strokeStyle = col; ctx.lineWidth = 1.5; ctx.stroke(); }
          ctx.restore();
        } else MV.circle(ctx, x, y, 6, voll ? col : null, voll ? null : col, 1.5);
      };
      init.forEach((x, i) => { marke(X(x), yI, i, c.muted, false); MV.text(ctx, NAMEN[i], X(x), yI + 20, { size: 10, align: "center", color: c.muted }); });
      if (s.k >= 7) {
        const sol = [L.mu[0], L.mu[1], L.mu[2], L.m];
        sol.forEach((x, i) => { marke(X(x), yL, i, i === 3 ? c.s4 : c.s2, true); MV.text(ctx, NAMEN[i], X(x), yL - 11, { size: 10, align: "center", color: i === 3 ? c.s4 : c.s2 }); });
      }
      if (anz >= 1) MV.text(ctx, "⚓", X(0) - 26, yI + 5, { size: 12, color: c.text });
      // Matrizen
      const cs = 36, y0 = 196;
      const vorher = baue(Math.max(anz - 1, 0)), jetzt = baue(anz);
      const zelle = (x, y, val, hell, leer) => {
        ctx.fillStyle = hell ? c.accent : c.surface;
        ctx.globalAlpha = hell ? 0.3 : 1;
        ctx.fillRect(x, y, cs - 2, cs - 2);
        ctx.globalAlpha = 1;
        ctx.strokeStyle = c.grid; ctx.strokeRect(x + 0.5, y + 0.5, cs - 3, cs - 3);
        if (!leer) MV.text(ctx, kurz(val, 2), x + cs / 2 - 1, y + cs / 2 + 4, { size: 11, align: "center", color: Math.abs(val) < 1e-9 ? c.muted : c.text });
      };
      const xO = 48;
      MV.text(ctx, "Ω", xO + 2 * cs, y0 - 10, { size: 13, bold: true, align: "center" });
      MV.text(ctx, "ξ", xO + 4 * cs + 14 + cs / 2, y0 - 10, { size: 13, bold: true, align: "center" });
      for (let r = 0; r < 4; r++) {
        MV.text(ctx, NAMEN[r], xO - 8, y0 + r * cs + cs / 2 + 4, { size: 11, align: "right", color: c.muted });
        for (let q = 0; q < 4; q++) zelle(xO + q * cs, y0 + r * cs, jetzt.O[r][q], s.k <= 5 && Math.abs(jetzt.O[r][q] - vorher.O[r][q]) > 1e-9, false);
        zelle(xO + 4 * cs + 14, y0 + r * cs, jetzt.xi[r], s.k <= 5 && Math.abs(jetzt.xi[r] - vorher.xi[r]) > 1e-9, false);
      }
      const xR = 300;
      MV.text(ctx, "Ω̃", xR + 1.5 * cs, y0 - 10, { size: 13, bold: true, align: "center" });
      MV.text(ctx, "ξ̃", xR + 3 * cs + 14 + cs / 2, y0 - 10, { size: 13, bold: true, align: "center" });
      MV.text(ctx, "μ", xR + 4 * cs + 40 + cs / 2, y0 - 10, { size: 13, bold: true, align: "center" });
      for (let r = 0; r < 3; r++) {
        for (let q = 0; q < 3; q++) zelle(xR + q * cs, y0 + r * cs, L.Ot[r][q], s.k === 6, s.k < 6);
        zelle(xR + 3 * cs + 14, y0 + r * cs, L.xt[r], s.k === 6, s.k < 6);
      }
      for (let r = 0; r < 4; r++) zelle(xR + 4 * cs + 40, y0 + r * cs, r < 3 ? L.mu[r] : L.m, s.k === 7, s.k < 7);
      if (s.k < 6) MV.text(ctx, "erst nach der Reduktion", xR, y0 + 3 * cs + 22, { size: 10, color: c.muted });
    };
    function show() {
      const L = loesung();
      let t = "Schritt " + s.k + "/7 · " + SCHRITTE[s.k];
      const c = cons()[s.k - 1];
      if (s.k >= 1 && s.k <= 5) {
        if (c.anker) t += "\nΩ₀₀ += 1, ξ₀ += 1 · 0";
        else t += `\nΩ${"₀₁₂₃"[c.i]}${"₀₁₂₃"[c.i]} += ${kurz(c.w)}, Ω${"₀₁₂₃"[c.j]}${"₀₁₂₃"[c.j]} += ${kurz(c.w)}, Ω${"₀₁₂₃"[c.i]}${"₀₁₂₃"[c.j]} = Ω${"₀₁₂₃"[c.j]}${"₀₁₂₃"[c.i]} −= ${kurz(c.w)}, ξ${"₀₁₂₃"[c.i]} −= ${kurz(c.w * c.d)}, ξ${"₀₁₂₃"[c.j]} += ${kurz(c.w * c.d)}`;
      }
      if (s.k === 6) t += `\nΩ̃ = Ωₓₓ − Ωₓₘ Ωₘₘ⁻¹ Ωₘₓ mit Ωₘₘ = ${kurz(L.O[3][3])}, die Landmarke ist herausgerechnet`;
      if (s.k === 7) t += `\nx = (${L.mu.map((x) => kurz(x)).join("; ")}), m = ${kurz(L.m)} · Widerspruch der Initialisierung ${kurz(s.u1 + s.u2 + s.z2 - s.z0)}`;
      v.readout.textContent = t;
      cv.draw();
    }
    MV.button(v.controls, "Nächster Schritt", () => { s.k = Math.min(7, s.k + 1); show(); }, "primary");
    MV.button(v.controls, "Zurück", () => { s.k = Math.max(0, s.k - 1); show(); });
    MV.button(v.controls, "Alles", () => { s.k = 7; show(); });
    MV.slider(v.controls, { label: "Messung z₀ = m − x₀", min: 6, max: 13, step: 0.5, value: s.z0, digits: 1, oninput: (x) => { s.z0 = x; show(); } });
    MV.slider(v.controls, { label: "Odometrie u₁", min: 3, max: 7, step: 0.5, value: s.u1, digits: 1, oninput: (x) => { s.u1 = x; show(); } });
    MV.slider(v.controls, { label: "Gewicht Odometrie", min: 0.5, max: 4, step: 0.5, value: s.wO, digits: 1, oninput: (x) => { s.wO = x; show(); } });
    MV.slider(v.controls, { label: "Gewicht Messungen", min: 0.5, max: 4, step: 0.5, value: s.wM, digits: 1, oninput: (x) => { s.wM = x; show(); } });
    show();
  });

  /* ---------- PGO mit Gradientenabstieg ---------- */
  MV.viz("k7-pgo-sgd", function (v) {
    const P = [[0.4, 0.4], [1.5, 0.7], [2.4, 1.6], [2.7, 2.9], [2.2, 3.9], [3.5, 4.6]];
    const n = P.length, N = 3 * (n - 1), S = 2;
    const TH = P.map((p, i) => { const q = P[Math.min(i + 1, n - 1)], r = P[Math.max(i - 1, 0)]; return i < n - 1 ? Math.atan2(q[1] - p[1], q[0] - p[0]) : Math.atan2(p[1] - r[1], p[0] - r[0]); });
    const s = { lr: 0.7, su: 0.35, sz: 0.04, seed: 3 };
    let o, z, t, t0, hist, epoch;
    function reset() {
      const rnd = M.rng(s.seed);
      o = P.map((p) => [Math.floor(p[0] / S) * S, Math.floor(p[1] / S) * S, 0]);
      z = P.map((p, i) => [p[0] - o[i][0] + s.sz * M.gauss(rnd), p[1] - o[i][1] + s.sz * M.gauss(rnd), TH[i] + s.sz * M.gauss(rnd)]);
      t = [];
      for (let i = 0; i < n - 1; i++) t.push([P[i + 1][0] - P[i][0] + s.su * M.gauss(rnd), P[i + 1][1] - P[i][1] + s.su * M.gauss(rnd), TH[i + 1] - TH[i] + s.su * M.gauss(rnd)]);
      t0 = t.map((r) => r.slice());
      epoch = 0; hist = [loss()];
    }
    function fehler() { return t.map((ti, i) => [0, 1, 2].map((k) => o[i][k] + z[i][k] + ti[k] - o[i + 1][k] - z[i + 1][k])); }
    function loss() { return fehler().reduce((a, e) => a + e.reduce((b, x) => b + x * x, 0), 0) / N; }
    function schritt() {
      if (epoch >= 100) return false;
      const e = fehler();
      t = t.map((ti, i) => ti.map((x, k) => x - s.lr * 2 * e[i][k] / N));
      epoch++; hist.push(loss());
      return true;
    }
    const pfad = (tt) => { const p = [[o[0][0] + z[0][0], o[0][1] + z[0][1]]]; tt.forEach((ti) => { const l = p[p.length - 1]; p.push([l[0] + ti[0], l[1] + ti[1]]); }); return p; };
    const cv = MV.canvas(v.stage, { width: 640, height: 330, label: "Trajektorien und Loss-Verlauf" });
    cv.drawFn = (ctx, w, h, c) => {
      const x0 = 14, y0 = 12, Sz = 300, sc = Sz / 5.6;
      const X = (x) => x0 + (x + 0.4) * sc, Y = (y) => y0 + Sz - (y + 0.4) * sc;
      ctx.save(); ctx.beginPath(); ctx.rect(x0, y0, Sz, Sz); ctx.clip();
      ctx.strokeStyle = c.grid; ctx.lineWidth = 1;
      for (let g = 0; g <= 4; g += S) { ctx.beginPath(); ctx.moveTo(X(g), Y(-0.4)); ctx.lineTo(X(g), Y(5.2)); ctx.stroke(); ctx.beginPath(); ctx.moveTo(X(-0.4), Y(g)); ctx.lineTo(X(5.2), Y(g)); ctx.stroke(); }
      const seen = new Set();
      o.forEach((oo) => {
        const key = oo[0] + "," + oo[1];
        if (seen.has(key)) return;
        seen.add(key);
        MV.arrow(ctx, X(oo[0]), Y(oo[1]), X(oo[0]) + 16, Y(oo[1]), c.muted, 1.2, 5);
        MV.arrow(ctx, X(oo[0]), Y(oo[1]), X(oo[0]), Y(oo[1]) - 16, c.muted, 1.2, 5);
      });
      o.forEach((oo, i) => MV.line(ctx, [[X(oo[0]), Y(oo[1])], [X(oo[0] + z[i][0]), Y(oo[1] + z[i][1])]], c.s3, 1.2, [2, 3]));
      MV.line(ctx, P.map((p) => [X(p[0]), Y(p[1])]), c.muted, 2.5);
      const pp = pfad(t0), po = pfad(t);
      MV.line(ctx, pp.map((p) => [X(p[0]), Y(p[1])]), c.s1, 1.8);
      pp.forEach((p) => MV.circle(ctx, X(p[0]), Y(p[1]), 3, c.s1));
      MV.line(ctx, po.map((p) => [X(p[0]), Y(p[1])]), c.s2, 2, [5, 3]);
      po.forEach((p, i) => { MV.circle(ctx, X(p[0]), Y(p[1]), 4, c.bg, c.s2, 1.5); });
      ctx.restore();
      ctx.strokeStyle = c.muted; ctx.strokeRect(x0, y0, Sz, Sz);
      [["wahr", c.muted, null], ["Prediction", c.s1, null], ["optimiert", c.s2, [5, 3]], ["Messung z", c.s3, [2, 3]]].forEach(([lab, col, d], i) => {
        MV.line(ctx, [[x0 + 196, y0 + Sz - 66 + i * 15], [x0 + 214, y0 + Sz - 66 + i * 15]], col, 2, d);
        MV.text(ctx, lab, x0 + 219, y0 + Sz - 62 + i * 15, { size: 10, color: c.text });
      });
      // Loss-Plot
      const ymin = 1e-8, ymax = 100;
      const Pl = MV.plot(ctx, { x: 390, y: 14, w: w - 404, h: h - 60, xmin: 0, xmax: 100, ymin, ymax, logY: true, xticks: [0, 20, 40, 60, 80, 100], yticks: [1e-8, 1e-6, 1e-4, 1e-2, 1, 100], yfmt: (q) => "1e" + Math.round(Math.log10(q)).toString().replace("-", "−"), xlabel: "Epoche", ylabel: "MSE-Loss", ylabelOffset: 44 }, c);
      Pl.clip();
      MV.line(ctx, hist.map((L, k) => [Pl.X(k), Pl.Y(M.clamp(L, ymin, ymax * 10))]), c.s2, 2);
      Pl.unclip();
    };
    function show() {
      const f = 1 - 2 * s.lr / N;
      const fehlerPos = (pp) => pp.reduce((a, p, i) => a + Math.hypot(p[0] - P[i][0], p[1] - P[i][1]), 0) / n;
      const urteil = Math.abs(f) < 1 ? (f < 0 ? "schwingt, konvergiert" : "konvergiert") : "divergiert";
      v.readout.textContent = `Epoche ${epoch}/100   L = ${hist[hist.length - 1].toExponential(2).replace(".", ",")}   N = 3(n−1) = ${N}\nFaktor je Epoche 1 − 2η/N = ${fmt(f, 3)} → ${urteil}   mittlerer Positionsfehler: Prediction ${fmt(fehlerPos(pfad(t0)), 2)} m, optimiert ${fmt(fehlerPos(pfad(t)), 2)} m`;
      cv.draw();
    }
    let acc = 0;
    const lp = MV.loop((dt) => { acc += dt; let weiter = true; while (acc > 0.04) { acc -= 0.04; weiter = schritt(); } show(); if (!weiter) { play.textContent = "▶ Optimieren"; return false; } return true; });
    const play = MV.button(v.controls, "▶ Optimieren", () => {
      if (lp.running) { lp.stop(); play.textContent = "▶ Optimieren"; }
      else { if (epoch >= 100) { t = t0.map((r) => r.slice()); epoch = 0; hist = [loss()]; } lp.start(); play.textContent = "⏸ Pause"; }
    }, "primary");
    MV.button(v.controls, "Eine Epoche", () => { schritt(); show(); });
    MV.button(v.controls, "Neues Rauschen", () => { lp.stop(); play.textContent = "▶ Optimieren"; s.seed = Math.floor(Math.random() * 1e6) + 1; reset(); show(); });
    MV.slider(v.controls, { label: "Lernrate η", min: 0.1, max: 16, step: 0.1, value: s.lr, digits: 1, oninput: (x) => { s.lr = x; show(); } });
    MV.slider(v.controls, { label: "Odometrierauschen", min: 0, max: 0.6, step: 0.05, value: s.su, oninput: (x) => { s.su = x; lp.stop(); play.textContent = "▶ Optimieren"; reset(); show(); } });
    MV.slider(v.controls, { label: "Messrauschen z", min: 0, max: 0.2, step: 0.01, value: s.sz, oninput: (x) => { s.sz = x; lp.stop(); play.textContent = "▶ Optimieren"; reset(); show(); } });
    reset();
    show();
  });

  /* ---------- Mannigfaltigkeit SO(2) ---------- */
  MV.viz("k7-mannigfaltigkeit", function (v) {
    const s = { tx: 30 * Math.PI / 180, ty: 150 * Math.PI / 180, phi: 60 * Math.PI / 180 };
    const cx = 175, cy = 190, R = 95;
    const P = (a, r) => [cx + (r || R) * Math.cos(a), cy - (r || R) * Math.sin(a)];
    const cv = MV.canvas(v.stage, { width: 640, height: 360, label: "Einheitskreis mit Tangente" });
    const bogen = (ctx, a0, d, r, col, lw) => {
      ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.beginPath();
      ctx.arc(cx, cy, r, -a0, -(a0 + d), d > 0); ctx.stroke(); ctx.restore();
    };
    cv.drawFn = (ctx, w, h, c) => {
      MV.line(ctx, [[cx - R - 30, cy], [cx + R + 30, cy]], c.grid, 1);
      MV.line(ctx, [[cx, cy - R - 30], [cx, cy + R + 30]], c.grid, 1);
      MV.circle(ctx, cx, cy, R, null, c.s1, 2.5);
      MV.text(ctx, "Mannigfaltigkeit SO(2)", cx - R - 6, cy + R + 28, { size: 11, color: c.s1 });
      // Tangente an x
      const [xx, xy] = P(s.tx), tdx = -Math.sin(s.tx), tdy = -Math.cos(s.tx);
      const L = 1.7 * R;
      MV.line(ctx, [[xx - tdx * L, xy - tdy * L], [xx + tdx * L, xy + tdy * L]], c.s2, 1.5, [6, 4]);
      MV.text(ctx, "Tangentialraum an x", xx - tdx * 1.45 * R - 8, xy - tdy * 1.45 * R, { size: 11, color: c.s2, align: "right" });
      // y ⊖ x als Bogen
      const d = M.wrap(s.ty - s.tx);
      bogen(ctx, s.tx, d, R - 16, c.s4, 3);
      // Inkrement
      const tp = [xx + tdx * s.phi * R, xy + tdy * s.phi * R];
      MV.line(ctx, [[xx, xy], tp], c.s2, 3);
      MV.circle(ctx, tp[0], tp[1], 6, c.s2);
      MV.text(ctx, "x + φ", tp[0] + 9, tp[1] - 6, { size: 11, color: c.s2 });
      bogen(ctx, s.tx, s.phi, R + 9, c.s3, 3);
      const [gx, gy] = P(s.tx + s.phi);
      MV.circle(ctx, gx, gy, 6, c.s3);
      MV.text(ctx, "x ⊕ φ", gx + (Math.cos(s.tx + s.phi) >= 0 ? 10 : -50), gy + (Math.sin(s.tx + s.phi) >= 0 ? -10 : 18), { size: 11, color: c.s3 });
      const [yx, yy] = P(s.ty);
      MV.circle(ctx, yx, yy, 9, c.s4);
      MV.text(ctx, "y", yx - 3, yy + 4, { size: 11, bold: true, color: c.bg });
      MV.circle(ctx, xx, xy, 9, c.s1);
      MV.text(ctx, "x", xx - 3, xy + 4, { size: 11, bold: true, color: c.bg });
      // Rechte Seite
      const tx0 = 360;
      const zeilen = [
        ["Gruppe (Mannigfaltigkeit)", c.text, true],
        ["x = R(" + grad(s.tx) + "), y = R(" + grad(s.ty) + ")", c.muted],
        ["x⁻¹y = R(θy − θx)", c.muted],
        ["", c.muted],
        ["Tangentialraum (Gerade)", c.text, true],
        ["Inkrement φ = " + grad(s.phi), c.muted],
        ["x ⊕ φ = x·exp(φ) = R(" + grad(M.wrap(s.tx + s.phi)) + ")", c.s3],
        ["y ⊖ x = log(x⁻¹y) = " + grad(d), c.s4],
        ["normale Differenz θy − θx = " + grad(s.ty - s.tx), c.muted],
        ["", c.muted],
        ["Abstand von x + φ zum Kreis " + fmt(Math.hypot(1, s.phi) - 1, 3), c.s2]
      ];
      zeilen.forEach(([t, col, b], i) => MV.text(ctx, t, tx0, 40 + i * 22, { size: 12, color: col, bold: !!b }));
    };
    function show() {
      const d = M.wrap(s.ty - s.tx);
      v.readout.textContent = `θx = ${grad(s.tx)}  θy = ${grad(s.ty)}  φ = ${grad(s.phi)}\nx ⊕ φ = ${grad(M.wrap(s.tx + s.phi))}   y ⊖ x = wrap(θy − θx) = ${grad(d)}   ‖(x + φ)‖ = ${fmt(Math.hypot(1, s.phi), 3)} statt 1`;
      cv.draw();
    }
    let ziel = null;
    const winkel = (p) => Math.atan2(cy - p.y, p.x - cx);
    MV.drag(cv, {
      down(p) {
        const [xx, xy] = P(s.tx), [yx, yy] = P(s.ty);
        if (Math.hypot(p.x - xx, p.y - xy) < 20) ziel = "tx";
        else if (Math.hypot(p.x - yx, p.y - yy) < 20) ziel = "ty";
        else return false;
        return true;
      },
      move(p) { const a = Math.round(winkel(p) * 180 / Math.PI / 5) * 5; s[ziel] = M.wrap(a * Math.PI / 180); show(); }
    });
    MV.slider(v.controls, { label: "Inkrement φ", min: -180, max: 180, step: 5, value: 60, fmt: (x) => x + "°", oninput: (x) => { s.phi = x * Math.PI / 180; show(); } });
    show();
  });

  /* ---------- Transformationsfehler in SE(2) ---------- */
  MV.viz("k7-se2-fehler", function (v) {
    const D = Math.PI / 180;
    const s = { xi: [1, 2, 90 * D], xj: [0, 5, 180 * D], z: [2, 0, 90 * D] };
    const sc = 50, ox = 60, oy = 315;
    const X = (x) => ox + x * sc, Y = (y) => oy - y * sc;
    const inv = (p) => [(p.x - ox) / sc, (oy - p.y) / sc];
    const cv = MV.canvas(v.stage, { width: 640, height: 340, label: "Zwei Posen und eine relative Messung" });
    const pose = (ctx, p, col, lab, dash) => {
      const c = Math.cos(p[2]), si = Math.sin(p[2]);
      ctx.save(); if (dash) ctx.setLineDash([4, 3]);
      MV.circle(ctx, X(p[0]), Y(p[1]), 8, dash ? null : col, dash ? col : null, 1.5);
      ctx.restore();
      MV.arrow(ctx, X(p[0]), Y(p[1]), X(p[0] + 1.1 * c), Y(p[1] + 1.1 * si), col, 2.5, 8);
      MV.line(ctx, [[X(p[0]), Y(p[1])], [X(p[0] - 0.6 * si), Y(p[1] + 0.6 * c)]], col, 1.2);
      MV.text(ctx, lab, X(p[0]) + 12, Y(p[1]) + 18, { size: 12, color: col, bold: true });
    };
    cv.drawFn = (ctx, w, h, c) => {
      ctx.strokeStyle = c.grid; ctx.lineWidth = 1;
      for (let i = -1; i <= 11; i++) { ctx.beginPath(); ctx.moveTo(X(i), Y(-0.4)); ctx.lineTo(X(i), Y(6.2)); ctx.stroke(); }
      for (let i = 0; i <= 6; i++) { ctx.beginPath(); ctx.moveTo(X(-1.2), Y(i)); ctx.lineTo(X(11.5), Y(i)); ctx.stroke(); }
      for (let i = 0; i <= 10; i += 2) MV.text(ctx, String(i), X(i), Y(0) + 14, { size: 10, align: "center", color: c.muted });
      for (let i = 2; i <= 6; i += 2) MV.text(ctx, String(i), X(0) - 6, Y(i) + 4, { size: 10, align: "right", color: c.muted });
      const pred = se2.mul(s.xi, s.z);
      MV.line(ctx, [[X(s.xi[0]), Y(s.xi[1])], [X(pred[0]), Y(pred[1])]], c.muted, 1.5, [5, 4]);
      MV.text(ctx, "zᵢⱼ", (X(s.xi[0]) + X(pred[0])) / 2 + 6, (Y(s.xi[1]) + Y(pred[1])) / 2 - 6, { size: 11, color: c.muted });
      MV.line(ctx, [[X(pred[0]), Y(pred[1])], [X(s.xj[0]), Y(s.xj[1])]], c.s2, 2, [2, 3]);
      pose(ctx, pred, c.muted, "xᵢ zᵢⱼ", true);
      pose(ctx, s.xi, c.s1, "xᵢ");
      pose(ctx, s.xj, c.s2, "xⱼ");
    };
    const p3 = (a) => `(${kurz(a[0])}; ${kurz(a[1])}; ${grad(a[2])})`;
    function show() {
      const rel = se2.mul(se2.inv(s.xi), s.xj), err = se2.mul(se2.inv(s.z), rel), r = se2.log(err);
      v.readout.textContent = `zᵢⱼ = ${p3(s.z)}   xᵢ⁻¹xⱼ = ${p3(rel)}\nT_err = zᵢⱼ⁻¹(xᵢ⁻¹xⱼ) = ${p3(err)}\nrᵢⱼ = log(T_err) = (ρx ${kurz(r[0], 3)}; ρy ${kurz(r[1], 3)}; φ ${kurz(r[2], 3)} rad)   ‖r‖² = ${kurz(r[0] * r[0] + r[1] * r[1] + r[2] * r[2], 3)}`;
      cv.draw();
    }
    let ziel = null;
    const snap = (x) => Math.round(x * 2) / 2;
    MV.drag(cv, {
      down(p) {
        const [x, y] = inv(p);
        if (Math.hypot(x - s.xi[0], y - s.xi[1]) < 0.6) ziel = "xi";
        else if (Math.hypot(x - s.xj[0], y - s.xj[1]) < 0.6) ziel = "xj";
        else return false;
        return true;
      },
      move(p) { const [x, y] = inv(p); s[ziel] = [M.clamp(snap(x), -1, 11), M.clamp(snap(y), 0, 6), s[ziel][2]]; show(); }
    });
    MV.slider(v.controls, { label: "θ von xᵢ", min: -180, max: 180, step: 15, value: 90, fmt: (x) => x + "°", oninput: (x) => { s.xi[2] = x * D; show(); } });
    MV.slider(v.controls, { label: "θ von xⱼ", min: -180, max: 180, step: 15, value: 180, fmt: (x) => x + "°", oninput: (x) => { s.xj[2] = x * D; show(); } });
    MV.slider(v.controls, { label: "Messung zᵢⱼ vorwärts", min: -3, max: 4, step: 0.5, value: 2, digits: 1, unit: "m", oninput: (x) => { s.z[0] = x; show(); } });
    MV.slider(v.controls, { label: "Messung zᵢⱼ Drehung", min: -180, max: 180, step: 15, value: 90, fmt: (x) => x + "°", oninput: (x) => { s.z[2] = x * D; show(); } });
    show();
  });

  /* ---------- Optischer Fluss ---------- */
  MV.viz("k7-fluss", function (v) {
    const s = { art: "vor", v: 0.5, obj: true };
    const ZN = 2, ZF = 8;
    const nah = (x, y) => Math.abs(x) < 0.3 && Math.abs(y) < 0.22;
    const inObj = (x, y) => x > 0.5 && x < 0.82 && y > -0.42 && y < -0.08;
    function fluss(x, y) {
      const Z = nah(x, y) ? ZN : ZF;
      let u = 0, w = 0;
      if (s.art === "vor") { u = x * s.v / Z; w = y * s.v / Z; }
      else if (s.art === "seit") { u = -s.v / Z; }
      else { const om = 0.25 * s.v; u = -om * (1 + x * x); w = -om * x * y; }
      if (s.obj && inObj(x, y)) { u += -0.12 * s.v; w += 0.05 * s.v; }
      return [u, w];
    }
    const cv = MV.canvas(v.stage, { width: 640, height: 320, label: "Flussvektoren im Bild" });
    const x0 = 40, y0 = 20, W = 560, H = 280;
    const X = (x) => x0 + (x + 1) / 2 * W, Y = (y) => y0 + (0.5 - y) / 1 * H;
    cv.drawFn = (ctx, w, h, c) => {
      ctx.fillStyle = c.surface; ctx.fillRect(x0, y0, W, H);
      ctx.fillStyle = c.surface2; ctx.fillRect(X(-0.3), Y(0.22), X(0.3) - X(-0.3), Y(-0.22) - Y(0.22));
      ctx.fillStyle = c.surface2; ctx.fillRect(X(0) - 62, Y(0.22) - 20, 124, 17); ctx.fillRect(x0 + 4, y0 + 4, 132, 17);
      MV.text(ctx, "nahe Kiste, Z = 2 m", X(0), Y(0.22) - 7, { size: 11, align: "center", color: c.text });
      MV.text(ctx, "Hintergrund, Z = 8 m", x0 + 10, y0 + 17, { size: 11, color: c.text });
      if (s.obj) {
        ctx.save(); ctx.strokeStyle = c.s2; ctx.setLineDash([4, 3]); ctx.strokeRect(X(0.5), Y(-0.08), X(0.82) - X(0.5), Y(-0.42) - Y(-0.08)); ctx.restore();
        MV.text(ctx, "bewegtes Objekt", X(0.66), Y(-0.42) + 14, { size: 11, align: "center", color: c.s2 });
      }
      ctx.strokeStyle = c.border || c.grid; ctx.strokeRect(x0, y0, W, H);
      const G = 400;
      for (let i = 0; i < 17; i++) for (let j = 0; j < 9; j++) {
        const x = -0.94 + i * 1.88 / 16, y = -0.44 + j * 0.88 / 8;
        const [u, w2] = fluss(x, y);
        const col = s.obj && inObj(x, y) ? c.s2 : nah(x, y) ? c.s1 : c.muted;
        const L = Math.hypot(u, w2) * G;
        if (L < 1.5) MV.circle(ctx, X(x), Y(y), 1.5, col);
        else MV.arrow(ctx, X(x), Y(y), X(x) + u * G * W / 2 / 280, Y(y) - w2 * G, col, 1.6, Math.min(7, 2 + L / 4));
      }
    };
    function show() {
      const fn = Math.hypot(...fluss(0.2, 0.1)), ff = Math.hypot(...fluss(-0.6, 0.1));
      v.readout.textContent = `Flussbetrag bei x = 0,2 (Kiste): ${fmt(fn, 3)}   bei x = −0,6 (Hintergrund): ${fmt(ff, 3)}\nVerhältnis ${ff > 1e-9 ? fmt(fn / ff, 2) : "–"} · bei Translation skaliert der Fluss mit 1/Z, Z_fern/Z_nah = ${ZF / ZN}`;
      cv.draw();
    }
    MV.select(v.controls, { label: "Eigenbewegung", options: [["vor", "Vorwärtsfahrt"], ["seit", "Seitwärtsfahrt"], ["dreh", "Drehung (Gieren)"]], value: "vor", onchange: (x) => { s.art = x; show(); } });
    MV.slider(v.controls, { label: "Geschwindigkeit", min: 0, max: 1, step: 0.05, value: s.v, oninput: (x) => { s.v = x; show(); } });
    MV.checkbox(v.controls, { label: "bewegtes Objekt", value: true, onchange: (x) => { s.obj = x; show(); } });
    show();
  });

  /* ---------- Dynamische Objekte ausblenden ---------- */
  MV.viz("k7-dynamisch", function (v) {
    const RW = 10, RH = 6, CELL = 0.1, NX = 100, NY = 60;
    const SEG = [[0, 0, 10, 0], [10, 0, 10, 6], [10, 6, 0, 6], [0, 6, 0, 0],
      [2, 4, 3, 4], [3, 4, 3, 4.8], [3, 4.8, 2, 4.8], [2, 4.8, 2, 4],
      [7.6, 1.8, 8.6, 1.8], [8.6, 1.8, 8.6, 2.6], [8.6, 2.6, 7.6, 2.6], [7.6, 2.6, 7.6, 1.8],
      [8.2, 4.5, 8.8, 4.5], [8.8, 4.5, 8.8, 5.6]];
    const s = { maske: false, rate: 1, t: 0 };
    let stat, dyn, masked, rnd, hits = [];
    function clear() { stat = new Uint16Array(NX * NY); dyn = new Uint16Array(NX * NY); masked = 0; }
    const robot = () => [5 + 3.8 * Math.sin(s.t * 0.35), 1.0];
    const person = () => { const a = 0.5 + 0.5 * Math.sin(s.t * 0.6); return [3.6 + 2.8 * a, 1.9 + 3.4 * Math.abs(Math.sin(s.t * 0.27))]; };
    function ray(ox, oy, dx, dy, P) {
      let best = 12, typ = 0;
      SEG.forEach(([ax, ay, bx, by]) => {
        const ex = bx - ax, ey = by - ay, den = dx * ey - dy * ex;
        if (Math.abs(den) < 1e-12) return;
        const tt = ((ax - ox) * ey - (ay - oy) * ex) / den, u = ((ax - ox) * dy - (ay - oy) * dx) / den;
        if (tt > 0 && u >= 0 && u <= 1 && tt < best) { best = tt; typ = 0; }
      });
      const fx = ox - P[0], fy = oy - P[1], b = fx * dx + fy * dy, cc = fx * fx + fy * fy - 0.3 * 0.3, disc = b * b - cc;
      if (disc > 0) { const tt = -b - Math.sqrt(disc); if (tt > 0 && tt < best) { best = tt; typ = 1; } }
      return [best, typ];
    }
    function step() {
      s.t += 0.12;
      const [rx, ry] = robot(), P = person();
      hits = [];
      for (let k = 0; k < 120; k++) {
        const a = k / 120 * 2 * Math.PI, dx = Math.cos(a), dy = Math.sin(a);
        const [d, typ] = ray(rx, ry, dx, dy, P);
        if (d >= 12) continue;
        const dd = d + 0.02 * M.gauss(rnd);
        const hx = rx + dx * dd, hy = ry + dy * dd;
        const weg = typ === 1 && s.maske && rnd() < s.rate;
        hits.push([hx, hy, typ, weg]);
        if (weg) { masked++; continue; }
        const ix = Math.floor(hx / CELL), iy = Math.floor(hy / CELL);
        if (ix < 0 || iy < 0 || ix >= NX || iy >= NY) continue;
        if (typ === 1) dyn[iy * NX + ix]++; else stat[iy * NX + ix]++;
      }
    }
    const cv = MV.canvas(v.stage, { width: 640, height: 240, label: "Szene mit Person und entstehende Karte" });
    cv.drawFn = (ctx, w, h, c) => {
      const sc = 30, L0 = 10, R0 = 330, T0 = 36;
      const XL = (x) => L0 + x * sc, XR = (x) => R0 + x * sc, Y = (y) => T0 + (RH - y) * sc;
      MV.text(ctx, "Szene und Laserscan", L0, 22, { size: 12, bold: true });
      MV.text(ctx, "Karte aus allen Scans", R0, 22, { size: 12, bold: true });
      const [rx, ry] = robot(), P = person();
      hits.forEach(([hx, hy, typ, weg], k) => { if (k % 3 === 0) MV.line(ctx, [[XL(rx), Y(ry)], [XL(hx), Y(hy)]], c.grid, 0.6); });
      SEG.forEach(([ax, ay, bx, by]) => MV.line(ctx, [[XL(ax), Y(ay)], [XL(bx), Y(by)]], c.text, 2));
      MV.circle(ctx, XL(P[0]), Y(P[1]), 0.3 * sc, null, c.s4, 2);
      MV.text(ctx, "Person", XL(P[0]) + 12, Y(P[1]) - 8, { size: 10, color: c.s4 });
      hits.forEach(([hx, hy, typ, weg]) => {
        ctx.fillStyle = typ === 0 ? c.s1 : weg ? c.s3 : c.s2;
        ctx.fillRect(XL(hx) - 1.5, Y(hy) - 1.5, 3, 3);
      });
      MV.circle(ctx, XL(rx), Y(ry), 7, c.s1);
      ctx.strokeStyle = c.muted; ctx.strokeRect(R0, T0, RW * sc, RH * sc);
      for (let iy = 0; iy < NY; iy++) for (let ix = 0; ix < NX; ix++) {
        const k = iy * NX + ix;
        if (dyn[k]) { ctx.fillStyle = c.s2; ctx.fillRect(XR(ix * CELL), Y((iy + 1) * CELL), 3, 3); }
        else if (stat[k]) { ctx.fillStyle = c.text; ctx.fillRect(XR(ix * CELL), Y((iy + 1) * CELL), 3, 3); }
      }
    };
    function show() {
      let ns = 0, nd = 0;
      for (let k = 0; k < stat.length; k++) { if (dyn[k]) nd++; else if (stat[k]) ns++; }
      v.readout.textContent = `Kartenzellen statisch ${ns}   Artefakte durch die Person ${nd}   ausgeblendete Personenpunkte ${masked}\nMaske ${s.maske ? "an, Erkennungsrate " + Math.round(s.rate * 100) + " %" : "aus, Static World Assumption verletzt"}`;
      cv.draw();
    }
    let acc = 0;
    const lp = MV.loop((dt) => { acc += dt; if (acc > 0.06) { acc = 0; step(); show(); } });
    const play = MV.button(v.controls, "▶ Start", () => { if (lp.running) { lp.stop(); play.textContent = "▶ Start"; } else { lp.start(); play.textContent = "⏸ Pause"; } }, "primary");
    MV.button(v.controls, "Karte leeren", () => { clear(); show(); });
    MV.checkbox(v.controls, { label: "Semantische Maske (Personen ausblenden)", value: false, onchange: (x) => { s.maske = x; clear(); show(); } });
    MV.slider(v.controls, { label: "Erkennungsrate Segmentierung", min: 0.5, max: 1, step: 0.05, value: 1, fmt: (x) => Math.round(x * 100) + " %", oninput: (x) => { s.rate = x; } });
    rnd = M.rng(11);
    clear();
    for (let i = 0; i < 60; i++) step();
    show();
  });

  /* ---------- Bayes'sche Regression als Stellvertreter für ein BNN ---------- */
  MV.viz("k7-bnn", function (v) {
    const K = 15, ELL = 1, ALPHA = 1;
    const C = Array.from({ length: K }, (_, k) => -7 + 14 * k / (K - 1));
    const phi = (x) => C.map((c) => Math.exp(-((x - c) ** 2) / (2 * ELL * ELL)));
    const f = (x) => 1.5 * Math.sin(0.9 * x);
    const s = { sig: 0.2, n: 8, seed: 5, epi: true, ale: true, samp: true, probe: 4.5 };
    let data, m, S, Lc, samples;
    function fit() {
      const rnd = M.rng(s.seed);
      data = [];
      for (let i = 0; i < s.n; i++) { const x = -4.5 + 2.5 * rnd(); data.push([x, f(x) + s.sig * M.gauss(rnd)]); }
      for (let i = 0; i < s.n; i++) { const x = 1 + 2 * rnd(); data.push([x, f(x) + s.sig * M.gauss(rnd)]); }
      const beta = 1 / (s.sig * s.sig);
      const A = Array.from({ length: K }, (_, i) => Array.from({ length: K }, (_, j) => (i === j ? ALPHA : 0)));
      const b = new Array(K).fill(0);
      data.forEach(([x, y]) => { const p = phi(x); for (let i = 0; i < K; i++) { b[i] += beta * p[i] * y; for (let j = 0; j < K; j++) A[i][j] += beta * p[i] * p[j]; } });
      S = M.eye(K).map((e) => M.solve(A, e));
      m = M.solve(A, b);
      // Cholesky von S für Stichproben
      Lc = Array.from({ length: K }, () => new Array(K).fill(0));
      for (let i = 0; i < K; i++) for (let j = 0; j <= i; j++) {
        let sum = (S[i][j] + S[j][i]) / 2;
        for (let k = 0; k < j; k++) sum -= Lc[i][k] * Lc[j][k];
        Lc[i][j] = i === j ? Math.sqrt(Math.max(sum, 1e-12)) : sum / Lc[j][j];
      }
      const r2 = M.rng(99);
      samples = [0, 1, 2, 3, 4].map(() => { const e = C.map(() => M.gauss(r2)); return m.map((mi, i) => mi + Lc[i].reduce((a, l, k) => a + l * e[k], 0)); });
    }
    const pred = (x) => {
      const p = phi(x);
      const mu = p.reduce((a, q, i) => a + q * m[i], 0);
      let ve = 0;
      for (let i = 0; i < K; i++) for (let j = 0; j < K; j++) ve += p[i] * S[i][j] * p[j];
      return { mu, se: Math.sqrt(Math.max(ve, 0)), sa: s.sig };
    };
    const cv = MV.canvas(v.stage, { width: 640, height: 320, label: "Vorhersage mit Unsicherheitsband" });
    let Pl = null;
    cv.drawFn = (ctx, w, h, c) => {
      Pl = MV.plot(ctx, { x: 44, y: 12, w: w - 60, h: h - 50, xmin: -6, xmax: 6, ymin: -4, ymax: 4, xticks: [-6, -4, -2, 0, 2, 4, 6], yticks: [-4, -2, 0, 2, 4], xlabel: "Eingang x" }, c);
      Pl.clip();
      const xs = [];
      for (let x = -6; x <= 6.001; x += 0.05) xs.push(x);
      const pr = xs.map(pred);
      const band = (fn, col, alpha) => {
        ctx.save(); ctx.globalAlpha = alpha; ctx.fillStyle = col; ctx.beginPath();
        xs.forEach((x, i) => { const y = Pl.Y(pr[i].mu + fn(pr[i])); if (i) ctx.lineTo(Pl.X(x), y); else ctx.moveTo(Pl.X(x), y); });
        for (let i = xs.length - 1; i >= 0; i--) ctx.lineTo(Pl.X(xs[i]), Pl.Y(pr[i].mu - fn(pr[i])));
        ctx.closePath(); ctx.fill(); ctx.restore();
      };
      if (s.ale) band((p) => 2 * Math.sqrt(p.se * p.se + p.sa * p.sa), c.s4, 0.22);
      if (s.epi) band((p) => 2 * p.se, c.s1, 0.35);
      MV.line(ctx, xs.map((x) => [Pl.X(x), Pl.Y(f(x))]), c.muted, 1.2, [4, 4]);
      if (s.samp) samples.forEach((wv) => MV.line(ctx, xs.map((x) => [Pl.X(x), Pl.Y(phi(x).reduce((a, q, i) => a + q * wv[i], 0))]), c.s5, 1));
      MV.line(ctx, xs.map((x, i) => [Pl.X(x), Pl.Y(pr[i].mu)]), c.text, 2);
      data.forEach(([x, y]) => MV.circle(ctx, Pl.X(x), Pl.Y(y), 3.5, c.s2));
      MV.line(ctx, [[Pl.X(s.probe), Pl.Y(4)], [Pl.X(s.probe), Pl.Y(-4)]], c.accent, 2);
      Pl.unclip();
      [["epistemisch ±2σ", c.s1], ["gesamt mit aleatorisch ±2σ", c.s4], ["Stichproben-Netze", c.s5], ["wahre Funktion", c.muted]].forEach(([t, col], i) => {
        ctx.fillStyle = col; ctx.fillRect(56, 22 + i * 15, 12, 6);
        MV.text(ctx, t, 72, 29 + i * 15, { size: 10, color: c.text });
      });
    };
    function show() {
      const p = pred(s.probe);
      v.readout.textContent = `an x = ${fmt(s.probe, 1)}: Vorhersage ${fmt(p.mu, 2)}   σ epistemisch ${fmt(p.se, 3)}   σ aleatorisch ${fmt(p.sa, 3)}   σ gesamt ${fmt(Math.hypot(p.se, p.sa), 3)}\n${2 * s.n} Trainingspunkte in [−4,5; −2] und [1; 3]`;
      cv.draw();
    }
    MV.drag(cv, {
      down(p) { if (!Pl || Math.abs(p.x - Pl.X(s.probe)) > 16) return false; return true; },
      move(p) { s.probe = M.clamp(Math.round((-6 + (p.x - 44) / (640 - 60) * 12) * 10) / 10, -6, 6); show(); }
    });
    MV.slider(v.controls, { label: "Rauschen σ", min: 0.05, max: 0.8, step: 0.05, value: s.sig, oninput: (x) => { s.sig = x; fit(); show(); } });
    MV.slider(v.controls, { label: "Punkte je Bereich", min: 1, max: 30, step: 1, value: s.n, digits: 0, oninput: (x) => { s.n = x; fit(); show(); } });
    MV.slider(v.controls, { label: "Ablesestelle x", min: -6, max: 6, step: 0.1, value: s.probe, digits: 1, oninput: (x) => { s.probe = x; show(); } });
    MV.checkbox(v.controls, { label: "epistemisch", value: true, onchange: (x) => { s.epi = x; show(); } });
    MV.checkbox(v.controls, { label: "aleatorisch", value: true, onchange: (x) => { s.ale = x; show(); } });
    MV.checkbox(v.controls, { label: "Stichproben", value: true, onchange: (x) => { s.samp = x; show(); } });
    MV.button(v.controls, "Neue Stichprobe", () => { s.seed = Math.floor(Math.random() * 1e6) + 1; fit(); show(); });
    fit();
    show();
  });
})();
