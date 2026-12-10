/* Visualisierungen Kapitel 5, Datenzuordnung bei EKF-SLAM mit unbekannten Korrespondenzen */
(function () {
  "use strict";
  const { M, fmt, el } = MV;

  /* Quadrierte Mahalanobis-Distanz für 2D */
  function maha(nu, S) {
    const Si = M.inv2(S);
    return nu[0] * (Si[0][0] * nu[0] + Si[0][1] * nu[1]) + nu[1] * (Si[1][0] * nu[0] + Si[1][1] * nu[1]);
  }
  /* Ellipse in Bildkoordinaten (y nach unten), S in Welteinheiten */
  function ell(ctx, x, y, S, sc, k, stroke, fill, lw) {
    const P = [[S[0][0] * sc * sc, -S[0][1] * sc * sc], [-S[1][0] * sc * sc, S[1][1] * sc * sc]];
    MV.ellipse(ctx, x, y, P, k, stroke, fill, lw);
  }
  function kreuz(ctx, x, y, r, col, lw) {
    MV.line(ctx, [[x - r, y - r], [x + r, y + r]], col, lw || 2);
    MV.line(ctx, [[x - r, y + r], [x + r, y - r]], col, lw || 2);
  }
  function rahmen(ctx, x, y, w, h, col, lw) {
    ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = lw || 2; ctx.strokeRect(x, y, w, h); ctx.restore();
  }

  /* ---------- Spielfeld NN und MLDA ---------- */
  MV.viz("k5-zuordnung", function (v) {
    const s = { z: [4.8, 4], f: 1, gate: false };
    const LM = [
      { h: [3, 5.6], S: [[1.6, 0.4], [0.4, 1.2]] },
      { h: [6.6, 6.4], S: [[0.25, 0], [0, 0.5]] },
      { h: [6, 3], S: [[0.3, -0.1], [-0.1, 0.25]] }
    ];
    const GATE = 5.99;
    const sc = 37, ox = 14, oy = 352;
    const X = (x) => ox + x * sc, Y = (y) => oy - y * sc;
    const inv = (p) => [(p.x - ox) / sc, (oy - p.y) / sc];
    const cv = MV.canvas(v.stage, { width: 640, height: 370, label: "Landmarken mit Unsicherheitsellipsen und ziehbare Messung" });
    const S = (j) => (j === 0 ? LM[0].S.map((r) => r.map((x) => x * s.f)) : LM[j].S);
    function calc() {
      return LM.map((L, j) => {
        const nu = [s.z[0] - L.h[0], s.z[1] - L.h[1]], Sj = S(j);
        const d2 = maha(nu, Sj), det = M.det2(Sj);
        const p = Math.exp(-0.5 * d2) / (2 * Math.PI * Math.sqrt(det));
        return { nu, d2, det, p, eu: Math.hypot(nu[0], nu[1]), ok: !s.gate || d2 <= GATE };
      });
    }
    function wahl(r) {
      const ok = r.map((x, j) => j).filter((j) => r[j].ok);
      if (!ok.length) return { nn: -1, ml: -1 };
      const nn = ok.reduce((a, j) => (r[j].d2 < r[a].d2 ? j : a), ok[0]);
      const ml = ok.reduce((a, j) => (r[j].p > r[a].p ? j : a), ok[0]);
      return { nn, ml };
    }
    const farbe = (c, j) => [c.s4, c.s5, c.s3][j];
    cv.drawFn = (ctx, w, h, c) => {
      const r = calc(), wl = wahl(r);
      // Gitter
      ctx.strokeStyle = c.grid; ctx.lineWidth = 1;
      for (let i = 0; i <= 10; i++) { ctx.beginPath(); ctx.moveTo(X(i), Y(0)); ctx.lineTo(X(i), Y(9)); ctx.stroke(); }
      for (let i = 0; i <= 9; i++) { ctx.beginPath(); ctx.moveTo(X(0), Y(i)); ctx.lineTo(X(10), Y(i)); ctx.stroke(); }
      // Roboter
      MV.circle(ctx, X(0.8), Y(0.8), 10, c.s1);
      MV.arrow(ctx, X(0.8), Y(0.8), X(1.8), Y(1.5), c.s1, 2.5, 8);
      MV.text(ctx, "Roboter", X(0.8) + 14, Y(0.8) + 16, { size: 11, color: c.s1 });
      LM.forEach((L, j) => {
        const col = farbe(c, j);
        ctx.save(); ctx.globalAlpha = r[j].ok ? 1 : 0.35;
        ell(ctx, X(L.h[0]), Y(L.h[1]), S(j), sc, 2, col, null, 2);
        ell(ctx, X(L.h[0]), Y(L.h[1]), S(j), sc, 1, col, null, 1);
        kreuz(ctx, X(L.h[0]), Y(L.h[1]), 5, col, 2.5);
        MV.text(ctx, "h" + (j + 1), X(L.h[0]) + 8, Y(L.h[1]) - 8, { size: 12, bold: true, color: col });
        ctx.restore();
        MV.line(ctx, [[X(s.z[0]), Y(s.z[1])], [X(L.h[0]), Y(L.h[1])]], c.muted, 1, [3, 3]);
      });
      if (wl.nn >= 0) MV.line(ctx, [[X(s.z[0]), Y(s.z[1])], [X(LM[wl.nn].h[0]), Y(LM[wl.nn].h[1])]], c.s1, 2.5);
      if (wl.ml >= 0 && wl.ml !== wl.nn) MV.line(ctx, [[X(s.z[0]), Y(s.z[1])], [X(LM[wl.ml].h[0]), Y(LM[wl.ml].h[1])]], c.s2, 2.5, [7, 4]);
      MV.circle(ctx, X(s.z[0]), Y(s.z[1]), 8, c.s3, c.text, 1.5);
      MV.text(ctx, "z", X(s.z[0]) + 10, Y(s.z[1]) + 16, { size: 13, bold: true, color: c.text });
      // Tabelle rechts
      const x0 = 402;
      MV.text(ctx, "Landmarke", x0, 22, { size: 11, color: c.muted });
      MV.text(ctx, "d²", x0 + 92, 22, { size: 11, color: c.muted });
      MV.text(ctx, "Likelihood p", x0 + 130, 22, { size: 11, color: c.muted });
      const pmax = Math.max(...r.map((x) => x.p), 1e-9);
      r.forEach((x, j) => {
        const y = 40 + j * 70;
        const col = farbe(c, j);
        MV.text(ctx, "L" + (j + 1), x0 + 4, y + 22, { size: 14, bold: true, color: col });
        MV.text(ctx, "|S| = " + fmt(x.det, 2), x0 + 4, y + 40, { size: 10, color: c.muted });
        MV.text(ctx, fmt(x.d2, 2), x0 + 92, y + 22, { size: 12, color: x.ok ? c.text : c.muted });
        ctx.fillStyle = x.ok ? col : c.grid;
        ctx.fillRect(x0 + 130, y + 10, Math.max(1, x.p / pmax * 86), 16);
        MV.text(ctx, fmt(x.p, 4), x0 + 130, y + 42, { size: 10, color: c.muted });
        if (j === wl.nn) { rahmen(ctx, x0, y, 226, 54, c.s1, 2.5); MV.text(ctx, "NN", x0 + 168, y + 46, { size: 11, bold: true, color: c.s1 }); }
        if (j === wl.ml) { rahmen(ctx, x0 + 3, y + 3, 220, 48, c.s2, 2); MV.text(ctx, "ML", x0 + 196, y + 46, { size: 11, bold: true, color: c.s2 }); }
        if (!x.ok) MV.text(ctx, "außerhalb Gate", x0 + 92, y + 40, { size: 10, color: c.s2 });
      });
      MV.line(ctx, [[x0, 262], [x0 + 22, 262]], c.s1, 2.5);
      MV.text(ctx, "Wahl NN (min d²)", x0 + 28, 266, { size: 11, color: c.text });
      MV.line(ctx, [[x0, 282], [x0 + 22, 282]], c.s2, 2.5, [7, 4]);
      MV.text(ctx, "Wahl MLDA (max p)", x0 + 28, 286, { size: 11, color: c.text });
      MV.text(ctx, "Ellipsen 1σ und 2σ von Sⱼ", x0, 310, { size: 11, color: c.muted });
      if (wl.nn < 0) MV.text(ctx, "keine Landmarke im Gate: neue Landmarke", x0, 334, { size: 11, bold: true, color: c.s2 });
    };
    function show() {
      const r = calc(), wl = wahl(r);
      v.readout.textContent = r.map((x, j) => `L${j + 1}: euklidisch ${fmt(x.eu, 2)}   d² = ${fmt(x.d2, 2)}   d = ${fmt(Math.sqrt(x.d2), 2)}σ   p = ${fmt(x.p, 4)}   ln p = ${fmt(Math.log(x.p), 2)}`).join("\n") +
        "\n" + (wl.nn < 0 ? "Alle Landmarken außerhalb des Gates" : `NN wählt L${wl.nn + 1}, MLDA wählt L${wl.ml + 1}` + (wl.nn !== wl.ml ? "  (verschieden)" : ""));
      cv.draw();
    }
    MV.drag(cv, {
      down(p) { const [x, y] = inv(p); if (Math.hypot(x - s.z[0], y - s.z[1]) > 0.8) return false; return true; },
      move(p) { const [x, y] = inv(p); s.z = [M.clamp(x, 0, 10), M.clamp(y, 0, 9)]; show(); }
    });
    MV.slider(v.controls, { label: "Unsicherheit von L1 (Faktor)", min: 0.5, max: 5, step: 0.25, value: 1, oninput: (x) => { s.f = x; show(); } });
    MV.checkbox(v.controls, { label: "Gating d² ≤ 5,99 (eigene Ergänzung)", value: false, onchange: (x) => { s.gate = x; show(); } });
    MV.button(v.controls, "Messung zurücksetzen", () => { s.z = [4.8, 4]; show(); });
    show();
  });

  /* ---------- Euklid gegen Mahalanobis ---------- */
  MV.viz("k5-mahalanobis", function (v) {
    const s = { sx: 3, sy: 1, rho: 0.15, A: [0, 2.2], B: [4, 0] };
    const sc = 28, ox = 320, oy = 172;
    const X = (x) => ox + x * sc, Y = (y) => oy - y * sc;
    const inv = (p) => [(p.x - ox) / sc, (oy - p.y) / sc];
    const cv = MV.canvas(v.stage, { width: 640, height: 344, label: "Punktwolke mit Mahalanobis-Ellipsen und zwei Punkten" });
    const Sig = () => [[s.sx * s.sx, s.rho * s.sx * s.sy], [s.rho * s.sx * s.sy, s.sy * s.sy]];
    cv.drawFn = (ctx, w, h, c) => {
      ctx.strokeStyle = c.grid; ctx.lineWidth = 1;
      for (let i = -11; i <= 11; i++) { ctx.beginPath(); ctx.moveTo(X(i), 4); ctx.lineTo(X(i), h - 4); ctx.stroke(); }
      for (let i = -6; i <= 6; i++) { ctx.beginPath(); ctx.moveTo(4, Y(i)); ctx.lineTo(w - 4, Y(i)); ctx.stroke(); }
      MV.line(ctx, [[4, Y(0)], [w - 4, Y(0)]], c.muted, 1);
      MV.line(ctx, [[X(0), 4], [X(0), h - 4]], c.muted, 1);
      for (let i = -10; i <= 10; i += 5) if (i) MV.text(ctx, String(i), X(i), Y(0) + 14, { size: 10, align: "center", color: c.muted });
      // Stichprobe über Cholesky
      const rnd = M.rng(11);
      const l11 = s.sx, l21 = s.rho * s.sy, l22 = s.sy * Math.sqrt(1 - s.rho * s.rho);
      ctx.fillStyle = c.s1; ctx.globalAlpha = 0.35;
      for (let i = 0; i < 700; i++) {
        const a = M.gauss(rnd), b = M.gauss(rnd);
        ctx.fillRect(X(l11 * a) - 1.5, Y(l21 * a + l22 * b) - 1.5, 3, 3);
      }
      ctx.globalAlpha = 1;
      [1, 2, 3].forEach((k) => {
        ell(ctx, X(0), Y(0), Sig(), sc, k, c.s1, null, 1.5);
        MV.text(ctx, "d = " + k, X(0) + 4, Y(k * s.sy) - 4, { size: 10, color: c.s1 });
      });
      MV.circle(ctx, X(0), Y(0), 4, c.text);
      [["A", s.A, c.s2], ["B", s.B, c.s4]].forEach(([n, P, col]) => {
        MV.line(ctx, [[X(0), Y(0)], [X(P[0]), Y(P[1])]], col, 1.5, [5, 3]);
        MV.circle(ctx, X(P[0]), Y(P[1]), 8, col, c.text, 1.2);
        const dm = Math.sqrt(maha(P, Sig())), de = Math.hypot(P[0], P[1]);
        const tx = X(P[0]) + 12, ty = Y(P[1]) - 8;
        ctx.save(); ctx.fillStyle = c.bg; ctx.globalAlpha = 0.85; ctx.fillRect(tx - 3, ty - 13, 98, 34); ctx.restore();
        MV.text(ctx, n + ": eukl. " + fmt(de, 2), tx, ty, { size: 11, bold: true, color: col });
        MV.text(ctx, "Mahal. " + fmt(dm, 2) + " σ", tx + 14, ty + 15, { size: 11, color: col });
      });
    };
    function show() {
      const SS = Sig();
      const r = [s.A, s.B].map((P) => ({ de: Math.hypot(P[0], P[1]), d2: maha(P, SS) }));
      v.readout.textContent = `Σ = [[${fmt(SS[0][0], 2)}, ${fmt(SS[0][1], 2)}], [${fmt(SS[1][0], 2)}, ${fmt(SS[1][1], 2)}]]\n` +
        `A = (${fmt(s.A[0], 1)}; ${fmt(s.A[1], 1)}): euklidisch ${fmt(r[0].de, 2)}, d² = ${fmt(r[0].d2, 2)}, d = ${fmt(Math.sqrt(r[0].d2), 2)}σ\n` +
        `B = (${fmt(s.B[0], 1)}; ${fmt(s.B[1], 1)}): euklidisch ${fmt(r[1].de, 2)}, d² = ${fmt(r[1].d2, 2)}, d = ${fmt(Math.sqrt(r[1].d2), 2)}σ\n` +
        `euklidisch näher: ${r[0].de < r[1].de ? "A" : "B"}   ·   nach Mahalanobis näher: ${r[0].d2 < r[1].d2 ? "A" : "B"}`;
      cv.draw();
    }
    let ziel = null;
    MV.drag(cv, {
      down(p) {
        const [x, y] = inv(p);
        if (Math.hypot(x - s.A[0], y - s.A[1]) < 0.6) ziel = "A";
        else if (Math.hypot(x - s.B[0], y - s.B[1]) < 0.6) ziel = "B";
        else return false;
        return true;
      },
      move(p) { const [x, y] = inv(p); s[ziel] = [M.clamp(Math.round(x * 5) / 5, -10, 10), M.clamp(Math.round(y * 5) / 5, -5.6, 5.6)]; show(); }
    });
    MV.slider(v.controls, { label: "σ<sub>x</sub>", min: 0.5, max: 4, step: 0.25, value: s.sx, oninput: (x) => { s.sx = x; show(); } });
    MV.slider(v.controls, { label: "σ<sub>y</sub>", min: 0.5, max: 3, step: 0.25, value: s.sy, oninput: (x) => { s.sy = x; show(); } });
    MV.slider(v.controls, { label: "Korrelation ρ", min: -0.9, max: 0.9, step: 0.05, value: s.rho, oninput: (x) => { s.rho = x; show(); } });
    show();
  });

  /* ---------- Individuelle gegen Batch-Zuordnung ---------- */
  MV.viz("k5-batch", function (v) {
    const LM = [
      { h: [3.2, 4.6], S: [[0.9, 0.2], [0.2, 0.6]] },
      { h: [4.6, 5.0], S: [[0.3, 0], [0, 0.3]] },
      { h: [7.4, 2.4], S: [[0.6, 0], [0, 0.6]] }
    ];
    const START = [[3.4, 4], [3.9, 5.7], [6.8, 3.2]];
    const s = { n: 2, z: START.map((p) => p.slice()) };
    const sc = 37, ox = 10, oy = 330;
    const X = (x) => ox + x * sc, Y = (y) => oy - y * sc;
    const inv = (p) => [(p.x - ox) / sc, (oy - p.y) / sc];
    const cv = MV.canvas(v.stage, { width: 640, height: 340, label: "Messungen, Landmarken und Zuordnungssätze" });
    function calc() {
      const zs = s.z.slice(0, s.n);
      const C = zs.map((zz) => LM.map((L) => maha([zz[0] - L.h[0], zz[1] - L.h[1]], L.S)));
      const saetze = [];
      const rek = (i, J, sum) => {
        if (i === zs.length) { saetze.push({ J: J.slice(), s: sum }); return; }
        for (let j = 0; j < LM.length; j++) if (!J.includes(j)) { J.push(j); rek(i + 1, J, sum + C[i][j]); J.pop(); }
      };
      rek(0, [], 0);
      saetze.sort((a, b) => a.s - b.s);
      const indiv = C.map((r) => r.indexOf(Math.min(...r)));
      const konflikt = new Set(indiv).size < indiv.length;
      return { C, saetze, indiv, konflikt, best: saetze[0] };
    }
    const lmFarbe = (c, j) => [c.s4, c.s5, c.s1][j];
    cv.drawFn = (ctx, w, h, c) => {
      const r = calc();
      ctx.strokeStyle = c.grid; ctx.lineWidth = 1;
      for (let i = 0; i <= 10; i++) { ctx.beginPath(); ctx.moveTo(X(i), Y(0)); ctx.lineTo(X(i), Y(8.6)); ctx.stroke(); }
      for (let i = 0; i <= 8; i++) { ctx.beginPath(); ctx.moveTo(X(0), Y(i)); ctx.lineTo(X(10), Y(i)); ctx.stroke(); }
      LM.forEach((L, j) => {
        const col = lmFarbe(c, j);
        ell(ctx, X(L.h[0]), Y(L.h[1]), L.S, sc, 2, col, null, 1.8);
        kreuz(ctx, X(L.h[0]), Y(L.h[1]), 5, col, 2.5);
        MV.text(ctx, "m" + (j + 1), X(L.h[0]) - 26, Y(L.h[1]) - 8, { size: 12, bold: true, color: col });
      });
      const zs = s.z.slice(0, s.n);
      zs.forEach((zz, i) => {
        const jn = r.indiv[i], jb = r.best.J[i];
        MV.line(ctx, [[X(zz[0]), Y(zz[1])], [X(LM[jn].h[0]), Y(LM[jn].h[1])]], r.konflikt ? c.s2 : c.muted, 1.8, [4, 4]);
        MV.line(ctx, [[X(zz[0]), Y(zz[1])], [X(LM[jb].h[0]), Y(LM[jb].h[1])]], c.s3, 2.5);
      });
      zs.forEach((zz, i) => {
        MV.circle(ctx, X(zz[0]), Y(zz[1]), 8, c.s3, c.text, 1.2);
        MV.text(ctx, "z" + (i + 1), X(zz[0]) - 26, Y(zz[1]) + 4, { size: 12, bold: true, color: c.text });
      });
      // Liste der Sätze
      const x0 = 400;
      MV.text(ctx, "Zuordnungssätze J (Landmarke je Messung)", x0, 20, { size: 11, color: c.muted });
      const smax = Math.max(...r.saetze.map((x) => x.s), 1);
      r.saetze.forEach((x, k) => {
        const y = 34 + k * 38;
        const best = k === 0;
        const nnSatz = !r.konflikt && x.J.every((j, i) => j === r.indiv[i]);
        MV.text(ctx, "(" + x.J.map((j) => j + 1).join(", ") + ")", x0, y + 16, { size: 13, bold: best, color: best ? c.s3 : c.text });
        ctx.fillStyle = best ? c.s3 : c.grid;
        ctx.fillRect(x0 + 72, y + 5, Math.max(2, x.s / smax * 110), 14);
        MV.text(ctx, fmt(x.s, 2), x0 + 188, y + 16, { size: 12, color: c.text });
        if (best) MV.text(ctx, "J*", x0 + 222, y + 16, { size: 12, bold: true, color: c.s3 });
        if (nnSatz && !best) MV.text(ctx, "NN", x0 + 222, y + 16, { size: 11, color: c.muted });
      });
      MV.text(ctx, r.konflikt ? "NN-Konflikt: gleiche Landmarke" : "NN-Zuordnung ist gültig", x0, 274, { size: 11, bold: true, color: r.konflikt ? c.s2 : c.muted });
      MV.line(ctx, [[x0, 294], [x0 + 22, 294]], c.muted, 1.8, [4, 4]);
      MV.text(ctx, "einzeln (NN)", x0 + 28, 298, { size: 11, color: c.text });
      MV.line(ctx, [[x0, 314], [x0 + 22, 314]], c.s3, 2.5);
      MV.text(ctx, "Batch, bester Satz J*", x0 + 28, 318, { size: 11, color: c.text });
    };
    function show() {
      const r = calc();
      v.readout.textContent = r.C.map((row, i) => `z${i + 1}: d² zu m1, m2, m3 = ${row.map((x) => fmt(x, 2)).join(" | ")}   NN → m${r.indiv[i] + 1}`).join("\n") +
        `\nJ* = (${r.best.J.map((j) => j + 1).join(", ")}) mit Summe ${fmt(r.best.s, 2)}` + (r.konflikt ? "   ·   individuelle Zuordnung hat einen Konflikt" : "");
      cv.draw();
    }
    let ziel = -1;
    MV.drag(cv, {
      down(p) {
        const [x, y] = inv(p);
        ziel = s.z.slice(0, s.n).findIndex((zz) => Math.hypot(x - zz[0], y - zz[1]) < 0.6);
        return ziel >= 0;
      },
      move(p) { const [x, y] = inv(p); s.z[ziel] = [M.clamp(x, 0, 10), M.clamp(y, 0, 8.6)]; show(); }
    });
    MV.select(v.controls, { label: "Anzahl Messungen", options: [["2", "2 Messungen"], ["3", "3 Messungen"]], value: "2", onchange: (x) => { s.n = Number(x); show(); } });
    MV.button(v.controls, "Zurücksetzen", () => { s.z = START.map((p) => p.slice()); show(); });
    show();
  });

  /* ---------- MHT-Baum ---------- */
  MV.viz("k5-mht", function (v) {
    const s = { K: 2, b: 2, TMAX: 5 };
    let ebenen, rnd, t;
    function reset() {
      rnd = M.rng(Math.floor(Math.random() * 1e6) + 1);
      ebenen = [[{ name: "S₀", score: 0, ll: 0, parent: -1, aktiv: true }]];
      t = 0;
    }
    const tief = (n) => String(n).split("").map((d) => "₀₁₂₃₄₅₆₇₈₉"[d]).join("");
    function neu() { reset(); for (let i = 0; i < 3; i++) schritt(); }
    function schritt() {
      if (t >= s.TMAX) return;
      const alt = ebenen[t], neu = [];
      alt.forEach((n, pi) => {
        if (!n.aktiv) return;
        const anz = t === 0 ? 1 : s.b;
        for (let k = 0; k < anz; k++) {
          const ll = t === 0 ? 0 : -Math.round((0.3 + 3.2 * rnd() * rnd() + 0.4 * rnd()) * 10) / 10;
          neu.push({ score: n.score + ll, ll, parent: pi, aktiv: true });
        }
      });
      const sortiert = neu.slice().sort((a, b) => b.score - a.score);
      sortiert.forEach((n, i) => { n.aktiv = i < s.K; });
      neu.forEach((n, i) => { n.name = "H" + tief(t + 1) + "," + tief(i + 1); });
      ebenen.push(neu);
      t++;
    }
    const cv = MV.canvas(v.stage, { width: 640, height: 400, label: "Hypothesenbaum über die Zeitschritte" });
    function besterPfad() {
      const pfad = new Set();
      const letzte = ebenen[t];
      let bi = -1;
      letzte.forEach((n, i) => { if (n.aktiv && (bi < 0 || n.score > letzte[bi].score)) bi = i; });
      for (let e = t, i = bi; e >= 0 && i >= 0; e--) { pfad.add(e + ":" + i); i = ebenen[e][i].parent; }
      return { pfad, bi };
    }
    /* Knoten ohne aktive Nachkommen in der letzten Ebene gelten als verworfen */
    function lebendig() {
      const lebt = ebenen.map((E) => E.map(() => false));
      ebenen[t].forEach((n, i) => { lebt[t][i] = n.aktiv; });
      for (let e = t; e > 0; e--) ebenen[e].forEach((n, i) => { if (lebt[e][i]) lebt[e - 1][n.parent] = true; });
      return lebt;
    }
    cv.drawFn = (ctx, w, h, c) => {
      const dy = (h - 50) / s.TMAX, y0 = 26;
      const pos = ebenen.map((E, e) => E.map((n, i) => [60 + (w - 80) * (i + 0.5) / E.length, y0 + e * dy]));
      const { pfad } = besterPfad();
      const lebt = lebendig();
      for (let e = 0; e <= s.TMAX; e++) MV.text(ctx, "T" + tief(e), 12, y0 + e * dy + 4, { size: 12, color: c.muted });
      // Kanten
      for (let e = 1; e <= t; e++) ebenen[e].forEach((n, i) => {
        const [x1, y1] = pos[e - 1][n.parent], [x2, y2] = pos[e][i];
        const blau = pfad.has(e + ":" + i), rot = !lebt[e][i];
        const r = 15, a = Math.atan2(y2 - y1, x2 - x1);
        ctx.save();
        if (rot) ctx.setLineDash([5, 4]);
        MV.arrow(ctx, x1 + r * Math.cos(a), y1 + r * Math.sin(a), x2 - r * Math.cos(a), y2 - r * Math.sin(a), blau ? c.s1 : rot ? c.s2 : c.text, blau ? 2.5 : 1.5, 7);
        ctx.restore();
      });
      // Knoten
      ebenen.forEach((E, e) => E.forEach((n, i) => {
        const [x, y] = pos[e][i];
        const blau = pfad.has(e + ":" + i), rot = !lebt[e][i];
        ctx.save();
        if (rot) ctx.setLineDash([3, 3]);
        MV.circle(ctx, x, y, 15, c.bg, blau ? c.s1 : rot ? c.s2 : c.text, blau ? 2.5 : 1.5);
        ctx.restore();
        MV.text(ctx, n.name, x, y + 4, { size: E.length > 8 ? 8 : 9, align: "center", color: blau ? c.s1 : rot ? c.s2 : c.text });
        if (e > 0) MV.text(ctx, fmt(n.score, 1), x, y + 27, { size: 9, align: "center", color: c.muted });
      }));
    };
    function show() {
      const { bi } = besterPfad();
      const E = ebenen[t];
      const verw = E.filter((n) => !n.aktiv).length;
      const ohne = t === 0 ? 1 : Math.pow(s.b, t - 1);
      v.readout.textContent = t === 0
        ? `Start bei S₀. K = ${s.K} beste werden behalten, b = ${s.b} Zweige je Hypothese.`
        : `Zeitschritt T${tief(t)}: ${E.length} Kandidaten bewertet, ${verw} verworfen, ${E.length - verw} aktiv\n` +
          `beste Hypothese ${E[bi].name} mit Score ${fmt(E[bi].score, 1)} (Summe der Log-Likelihoods entlang des Pfads)\n` +
          `ohne Pruning wären es ${s.b}^${t - 1} = ${ohne} Blätter`;
      btn.disabled = t >= s.TMAX;
      cv.draw();
    }
    const btn = MV.button(v.controls, "Nächster Zeitschritt", () => { schritt(); show(); }, "primary");
    MV.button(v.controls, "Neu", () => { neu(); show(); });
    MV.slider(v.controls, { label: "K beste behalten", min: 1, max: 4, step: 1, value: s.K, digits: 0, oninput: (x) => { s.K = x; neu(); show(); } });
    MV.slider(v.controls, { label: "Zweige b je Hypothese", min: 2, max: 3, step: 1, value: s.b, digits: 0, oninput: (x) => { s.b = x; neu(); show(); } });
    neu();
    show();
  });

  /* ---------- Kostenmatrix und k beste Zuordnungen ---------- */
  MV.viz("k5-murty", function (v) {
    const BEISPIEL = [[2, 5, 7], [4, 1, 6], [3, 8, 4]];
    const s = { C: BEISPIEL.map((r) => r.slice()), k: 3 };
    const PERM = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]];
    const grid = el("div", { style: "display:grid;grid-template-columns:auto repeat(3, 4.2em);gap:4px;align-items:center;justify-content:start;font-size:.85rem;color:var(--muted)" });
    const inputs = [];
    grid.appendChild(el("span", { text: "Cᵢⱼ" }));
    ["z₁", "z₂", "z₃"].forEach((t) => grid.appendChild(el("span", { text: t, style: "text-align:center" })));
    for (let i = 0; i < 3; i++) {
      grid.appendChild(el("span", { text: "H" + "₁₂₃"[i] }));
      inputs.push([]);
      for (let j = 0; j < 3; j++) {
        const inp = el("input", { type: "number", min: "0", max: "99", step: "1", value: String(s.C[i][j]), "aria-label": "Kosten Zeile " + (i + 1) + " Spalte " + (j + 1),
          style: "width:4em;font:inherit;color:var(--text);background:var(--surface);border:1px solid var(--border);border-radius:6px;padding:3px 4px;text-align:center" });
        inp.addEventListener("input", () => { const x = Number(inp.value); if (isFinite(x)) { s.C[i][j] = x; show(); } });
        inputs[i].push(inp);
        grid.appendChild(inp);
      }
    }
    v.stage.appendChild(grid);
    const cv = MV.canvas(v.stage, { width: 640, height: 290, label: "Alle Zuordnungen sortiert nach Kosten" });
    const calc = () => PERM.map((p) => ({ p, s: p.reduce((a, c, i) => a + s.C[i][c], 0) })).sort((a, b) => a.s - b.s);
    cv.drawFn = (ctx, w, h, c) => {
      const r = calc(), smax = Math.max(...r.map((x) => x.s), 1);
      MV.text(ctx, "Alle 3! = 6 Zuordnungen, aufsteigend (vollständige Aufzählung, nicht Murtys Partitionierung)", 10, 18, { size: 11, color: c.muted });
      r.forEach((x, k) => {
        const y = 32 + k * 42, top = k < s.k;
        const cs = 11;
        for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) {
          ctx.fillStyle = x.p[i] === j ? (top ? c.s3 : c.muted) : c.surface2;
          ctx.fillRect(40 + j * cs, y + i * cs, cs - 1, cs - 1);
        }
        MV.text(ctx, (k + 1) + ".", 12, y + 21, { size: 13, bold: top, color: top ? c.text : c.muted });
        const txt = "(" + x.p.map((j) => j + 1).join(", ") + "):  " + x.p.map((cc, i) => s.C[i][cc]).join(" + ") + " = " + x.s;
        MV.text(ctx, txt, 86, y + 21, { size: 13, bold: top, color: top ? c.text : c.muted });
        ctx.fillStyle = top ? c.s3 : c.grid;
        ctx.fillRect(330, y + 9, Math.max(2, x.s / smax * 220), 16);
        if (k === 0) MV.text(ctx, "beste (ungarisch)", 560, y + 21, { size: 10, color: c.s3 });
      });
    };
    function show() {
      const r = calc();
      v.readout.textContent = r.slice(0, s.k).map((x, k) => `${k + 1}. Hypothese: Zeile 1, 2, 3 → Spalte ${x.p.map((j) => j + 1).join(", ")}, Kosten ${x.s}`).join("\n") +
        "\nDer ungarische Algorithmus liefert nur die 1., Murty liefert die k besten in Reihenfolge.";
      cv.draw();
    }
    function setzen(C) { s.C = C; inputs.forEach((row, i) => row.forEach((inp, j) => { inp.value = String(C[i][j]); })); show(); }
    MV.slider(v.controls, { label: "k beste Hypothesen", min: 1, max: 6, step: 1, value: s.k, digits: 0, oninput: (x) => { s.k = x; show(); } });
    MV.button(v.controls, "Zufällige Matrix", () => setzen([0, 1, 2].map(() => [0, 1, 2].map(() => 1 + Math.floor(Math.random() * 9)))));
    MV.button(v.controls, "Beispiel aus dem Skript", () => setzen(BEISPIEL.map((r) => r.slice())));
    show();
  });
})();
