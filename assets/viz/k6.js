/* Visualisierungen Kapitel 6, Einführung Graph SLAM */
(function () {
  "use strict";
  const { M, fmt } = MV;
  const deg = (r) => fmt(r * 180 / Math.PI, 0) + "°";

  /* ---------- SE(2)-Hilfen, Pose als [x, y, θ] ---------- */
  const wrap = M.wrap;
  const comp = (a, b) => {
    const c = Math.cos(a[2]), s = Math.sin(a[2]);
    return [a[0] + c * b[0] - s * b[1], a[1] + s * b[0] + c * b[1], wrap(a[2] + b[2])];
  };
  const inv = (a) => {
    const c = Math.cos(a[2]), s = Math.sin(a[2]);
    return [-c * a[0] - s * a[1], s * a[0] - c * a[1], wrap(-a[2])];
  };
  // e_ij = t2v(Z⁻¹ · Xᵢ⁻¹ · Xⱼ) wie bei Grisetti
  const fehler = (xi, xj, z) => comp(inv(z), comp(inv(xi), xj));
  const chi = (e, w) => w[0] * e[0] * e[0] + w[1] * e[1] * e[1] + w[2] * e[2] * e[2];
  const v2t = (p) => [[Math.cos(p[2]), -Math.sin(p[2]), p[0]], [Math.sin(p[2]), Math.cos(p[2]), p[1]], [0, 0, 1]];

  /** Pose als Dreieck mit Spitze in Blickrichtung. */
  function poseTri(ctx, x, y, th, size, fill, stroke) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(-th);
    ctx.beginPath();
    ctx.moveTo(size, 0);
    ctx.lineTo(-size * 0.7, size * 0.6);
    ctx.lineTo(-size * 0.7, -size * 0.6);
    ctx.closePath();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 1.5; ctx.stroke(); }
    ctx.restore();
  }

  /** 3×3-Matrix als Text ins Canvas. */
  function matText(ctx, A, x, y, name, c, col) {
    MV.text(ctx, name, x, y, { size: 12, bold: true, color: col || c.text });
    const cw = 50, rh = 17, y0 = y + 8;
    ctx.save();
    ctx.strokeStyle = c.muted;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x + 6, y0); ctx.lineTo(x + 2, y0); ctx.lineTo(x + 2, y0 + 3 * rh + 4); ctx.lineTo(x + 6, y0 + 3 * rh + 4);
    ctx.moveTo(x + 3 * cw + 4, y0); ctx.lineTo(x + 3 * cw + 8, y0); ctx.lineTo(x + 3 * cw + 8, y0 + 3 * rh + 4); ctx.lineTo(x + 3 * cw + 4, y0 + 3 * rh + 4);
    ctx.stroke();
    ctx.restore();
    for (let r = 0; r < 3; r++) for (let k = 0; k < 3; k++) {
      MV.text(ctx, fmt(A[r][k], 2), x + (k + 1) * cw - 4, y0 + (r + 1) * rh - 2, { size: 12, align: "right", color: c.text });
    }
  }

  /* ---------- Pose-Graph-Baukasten ---------- */
  MV.viz("k6-posegraph", function (v) {
    const N = 12, RAD = 3;
    const wahr = [];
    for (let i = 0; i < N; i++) { const a = 2 * Math.PI * i / N; wahr.push([RAD * Math.sin(a), -RAD * Math.cos(a), wrap(a)]); }
    const s = { drift: 4, wLoop: 10, zeigWahr: true };
    let est, kanten, n, iter, rnd, lauf = false, bis = 0;
    const W_ODO = [1, 1, 4];

    function reset() {
      rnd = M.rng(11);
      est = [wahr[0].slice()];
      kanten = [];
      n = 1; iter = 0;
    }
    function fahren() {
      if (n >= N) return;
      const z = comp(inv(wahr[n - 1]), wahr[n]);
      // Odometrie mit Rauschen und systematischem Winkelfehler
      z[0] *= 1 + 0.03 * M.gauss(rnd);
      z[1] += 0.04 * M.gauss(rnd);
      z[2] += -M.rad(s.drift) + 0.02 * M.gauss(rnd);
      kanten.push({ i: n - 1, j: n, z, typ: "odo" });
      est.push(comp(est[n - 1], z));
      n++;
    }
    function loopClosure() {
      if (n < N || kanten.some((k) => k.typ === "loop")) return;
      kanten.push({ i: N - 1, j: 0, z: comp(inv(wahr[N - 1]), wahr[0]), typ: "loop" });
    }
    const gew = (k) => (k.typ === "loop" ? [s.wLoop, s.wLoop, 4 * s.wLoop] : W_ODO);
    const F = () => kanten.reduce((acc, k) => acc + chi(fehler(est[k.i], est[k.j], k.z), gew(k)), 0);
    // Ein Gradientenschritt mit numerischem Gradienten, Knoten 0 bleibt fest
    function gdSchritt() {
      const h = 1e-5, eta = 0.01, G = est.map(() => [0, 0, 0]);
      for (let a = 1; a < n; a++) for (let d = 0; d < 3; d++) {
        const o = est[a][d];
        est[a][d] = o + h; const f1 = F();
        est[a][d] = o - h; const f2 = F();
        est[a][d] = o;
        G[a][d] = (f1 - f2) / (2 * h);
      }
      for (let a = 1; a < n; a++) {
        const st = [eta * G[a][0], eta * G[a][1], eta * G[a][2]];
        const len = Math.hypot(st[0], st[1]);
        const f = len > 0.05 ? 0.05 / len : 1;
        est[a][0] -= st[0] * f; est[a][1] -= st[1] * f; est[a][2] = wrap(est[a][2] - M.clamp(st[2], -0.05, 0.05));
      }
      iter++;
    }

    const cv = MV.canvas(v.stage, { width: 640, height: 400, label: "Pose-Graph mit Odometrie- und Loop-Closure-Kanten" });
    const sc = 40, ox = 320, oy = 205;
    const X = (x) => ox + x * sc, Y = (y) => oy - y * sc;
    cv.drawFn = (ctx, w, h, c) => {
      ctx.strokeStyle = c.grid; ctx.lineWidth = 1;
      for (let gx = -8; gx <= 8; gx++) { ctx.beginPath(); ctx.moveTo(X(gx), 0); ctx.lineTo(X(gx), h); ctx.stroke(); }
      for (let gy = -5; gy <= 5; gy++) { ctx.beginPath(); ctx.moveTo(0, Y(gy)); ctx.lineTo(w, Y(gy)); ctx.stroke(); }
      if (s.zeigWahr) {
        MV.line(ctx, wahr.concat([wahr[0]]).map((p) => [X(p[0]), Y(p[1])]), c.muted, 1, [3, 4]);
        wahr.forEach((p) => poseTri(ctx, X(p[0]), Y(p[1]), p[2], 7, null, c.muted));
      }
      kanten.forEach((k) => {
        const e = fehler(est[k.i], est[k.j], k.z);
        const stress = Math.sqrt(chi(e, gew(k)));
        const col = stress > 0.6 ? c.s2 : k.typ === "loop" ? c.text : c.s4;
        MV.line(ctx, [[X(est[k.i][0]), Y(est[k.i][1])], [X(est[k.j][0]), Y(est[k.j][1])]], col, 1.5 + Math.min(3, stress), k.typ === "loop" ? [3, 3] : [7, 4]);
      });
      est.slice(0, n).forEach((p, i) => {
        poseTri(ctx, X(p[0]), Y(p[1]), p[2], 10, i === 0 ? c.s5 : c.s1);
        MV.text(ctx, "x" + i, X(p[0]) + 9, Y(p[1]) - 9, { size: 11, color: c.muted });
      });
      const lg = [["Pose (Knoten)", c.s1], ["Odometrie-Kante", c.s4], ["Loop Closure", c.text], ["gespannte Kante", c.s2], ["x0 fest (Anker)", c.s5]];
      lg.forEach(([t, col], i) => {
        ctx.fillStyle = col; ctx.fillRect(12, 14 + i * 17, 14, 4);
        MV.text(ctx, t, 32, 20 + i * 17, { size: 11, color: c.text });
      });
      if (s.zeigWahr) MV.text(ctx, "gestrichelt grau: wahre Posen", w - 12, h - 10, { size: 11, color: c.muted, align: "right" });
    };
    function show() {
      const nOdo = kanten.filter((k) => k.typ === "odo").length, nLoop = kanten.length - nOdo;
      const pe = est.slice(0, n).reduce((acc, p, i) => acc + Math.hypot(p[0] - wahr[i][0], p[1] - wahr[i][1]), 0) / n;
      const lk = kanten.find((k) => k.typ === "loop");
      let zeile2 = n < N ? "Fahren, bis der Roboter wieder am Start ist (" + n + "/" + N + " Posen)." : lk ? "" : "Zurück am Start. Jetzt die Loop Closure hinzufügen.";
      if (lk) {
        const e = fehler(est[lk.i], est[lk.j], lk.z);
        zeile2 = "Loop-Closure-Fehler e = (" + fmt(e[0], 2) + "; " + fmt(e[1], 2) + "; " + deg(e[2]) + ")   Ω_loop = diag(" + s.wLoop + ", " + s.wLoop + ", " + 4 * s.wLoop + ")";
      }
      v.readout.textContent = "Knoten " + n + "   Kanten " + kanten.length + " (Odometrie " + nOdo + ", Loop Closure " + nLoop + ")   F(x) = Σ eᵀΩe = " + fmt(F(), 3) +
        "\nmittlerer Positionsfehler zur Wahrheit " + fmt(pe, 2) + " m   Gradientenschritte " + iter + " (η = 0,01)\n" + zeile2;
      cv.draw();
    }
    const lp = MV.loop(() => {
      for (let i = 0; i < 12; i++) gdSchritt();
      show();
      if (iter >= bis || F() < 1e-6) { lauf = false; optBtn.textContent = "Optimieren"; return false; }
      return true;
    });
    MV.button(v.controls, "Fahren", () => { fahren(); show(); }, "primary");
    MV.button(v.controls, "Ganze Runde", () => { while (n < N) fahren(); show(); });
    MV.button(v.controls, "Loop Closure hinzufügen", () => { loopClosure(); show(); });
    const optBtn = MV.button(v.controls, "Optimieren", () => {
      if (lauf) { lp.stop(); lauf = false; optBtn.textContent = "Optimieren"; return; }
      bis = iter + 1500;
      lauf = true; optBtn.textContent = "⏸ Anhalten"; lp.start();
    }, "primary");
    MV.button(v.controls, "Neu", () => { lp.stop(); lauf = false; optBtn.textContent = "Optimieren"; reset(); show(); });
    MV.slider(v.controls, { label: "Winkelfehler je Schritt", min: 0, max: 8, step: 1, value: s.drift, fmt: (x) => x + "°", oninput: (x) => { s.drift = x; } });
    MV.slider(v.controls, { label: "Gewicht Loop Closure", min: 1, max: 30, step: 1, value: s.wLoop, digits: 0, oninput: (x) => { s.wLoop = x; show(); } });
    MV.checkbox(v.controls, { label: "wahre Posen zeigen", value: true, onchange: (x) => { s.zeigWahr = x; show(); } });
    // Knoten ziehen, um den Graphen zu verbiegen
    let ziel = -1;
    MV.drag(cv, {
      down(p) {
        ziel = -1;
        for (let i = 1; i < n; i++) if (Math.hypot(p.x - X(est[i][0]), p.y - Y(est[i][1])) < 14) ziel = i;
        return ziel > 0;
      },
      move(p) {
        est[ziel][0] = M.clamp((p.x - ox) / sc, -7.8, 7.8);
        est[ziel][1] = M.clamp((oy - p.y) / sc, -4.8, 4.8);
        show();
      }
    });
    reset();
    show();
  });

  /* ---------- Aufbau Front-End und Back-End (F13) ---------- */
  MV.viz("k6-aufbau", function (v) {
    const NS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(NS, "svg");
    svg.setAttribute("viewBox", "0 0 640 210");
    svg.setAttribute("role", "img");
    svg.setAttribute("aria-label", "Graph-SLAM Übersicht mit Front-End und Back-End");
    v.stage.appendChild(svg);
    const mk = (tag, attrs, txt, parent) => {
      const e = document.createElementNS(NS, tag);
      Object.entries(attrs).forEach(([k, val]) => e.setAttribute(k, val));
      if (txt) e.textContent = txt;
      (parent || svg).appendChild(e);
      return e;
    };
    const defs = mk("defs", {});
    const marker = mk("marker", { id: "k6pfeil", viewBox: "0 0 10 10", refX: "9", refY: "5", markerWidth: "7", markerHeight: "7", orient: "auto-start-reverse" }, null, defs);
    mk("path", { d: "M0,0 L10,5 L0,10 z", style: "fill:var(--muted)" }, null, marker);
    const box = (x, y, w, h, zeilen, rund) => {
      const r = mk("rect", { x, y, width: w, height: h, rx: rund ? 16 : 5, style: "fill:var(--surface);stroke:var(--border);stroke-width:1.5" });
      zeilen.forEach((t, i) => mk("text", { x: x + w / 2, y: y + h / 2 + 4 + (i - (zeilen.length - 1) / 2) * 16, "text-anchor": "middle", style: "fill:var(--text);font:" + (i === 0 ? "600 " : "") + "13px system-ui,sans-serif" }, t));
      return r;
    };
    const B = {
      sens: box(10, 110, 110, 40, ["Sensordaten"], true),
      fe: box(160, 100, 160, 60, ["Graph Erstellung", "(Front-End)"]),
      be: box(450, 100, 170, 60, ["Graph Optimierung", "(Back-End)"])
    };
    const E = [
      { d: "M120,130 L160,130", lab: [], von: "sens" },
      { d: "M320,130 L450,130", lab: [["Graph", 385, 150], ["(Knoten und Kanten)", 385, 166]] },
      { d: "M535,100 L535,40 L240,40 L240,100", lab: [["Positionen der Knoten", 388, 32]] }
    ];
    const edgeEl = E.map((e) => ({
      p: mk("path", { d: e.d, "marker-end": "url(#k6pfeil)", style: "fill:none;stroke:var(--muted);stroke-width:1.5" }),
      t: e.lab.map(([t, x, y]) => mk("text", { x, y, "text-anchor": "middle", style: "fill:var(--muted);font:12px system-ui,sans-serif" }, t))
    }));
    const SCHRITTE = [
      { e: [0], b: ["sens", "fe"], t: "Sensordaten wie Odometrie und Laserscans gehen ins Front-End." },
      { e: [1], b: ["fe", "be"], t: "Das Front-End erstellt den Graphen. Knoten sind Posen, Kanten sind Constraints aus Odometrie und Messungen." },
      { e: [2], b: ["be", "fe"], t: "Das Back-End optimiert den Graphen und gibt die korrigierten Positionen der Knoten zurück." },
      { e: [0, 1, 2], b: ["fe"], t: "Mit der konsistenten Karte findet das Front-End neue Beschränkungen leichter, weil der Suchraum kleiner wird." }
    ];
    let k = -1;
    function show() {
      edgeEl.forEach((x, i) => {
        const an = k >= 0 && SCHRITTE[k].e.includes(i);
        x.p.setAttribute("style", "fill:none;stroke:" + (an ? "var(--s2)" : "var(--muted)") + ";stroke-width:" + (an ? 3 : 1.5));
        x.t.forEach((t) => t.setAttribute("style", "fill:" + (an ? "var(--s2)" : "var(--muted)") + ";font:" + (an ? "600 " : "") + "12px system-ui,sans-serif"));
      });
      Object.entries(B).forEach(([n, r]) => {
        const an = k >= 0 && SCHRITTE[k].b.includes(n);
        r.setAttribute("style", "fill:var(--surface);stroke:" + (an ? "var(--accent)" : "var(--border)") + ";stroke-width:" + (an ? 2.5 : 1.5));
      });
      v.readout.textContent = k < 0 ? "Start mit »Nächster Schritt«." : "Schritt " + (k + 1) + "/" + SCHRITTE.length + ": " + SCHRITTE[k].t;
    }
    MV.button(v.controls, "Nächster Schritt", () => { k = (k + 1) % SCHRITTE.length; show(); }, "primary");
    MV.button(v.controls, "Zurück auf Anfang", () => { k = -1; show(); });
    show();
  });

  /* ---------- SE(2): Komposition, relative Pose und Kantenfehler ---------- */
  MV.viz("k6-se2", function (v) {
    const s = { xi: [2, 1, Math.PI / 2], xj: [1, 4, Math.PI], z: null };
    const OM = [4, 4, 16];
    const sc = 38, ox = 26, oy = 340;
    const X = (x) => ox + x * sc, Y = (y) => oy - y * sc;
    const cv = MV.canvas(v.stage, { width: 640, height: 360, label: "Zwei Posen als Koordinatensysteme mit Transformationsmatrizen" });
    function frame(ctx, p, name, col, c) {
      const L = 1.1;
      MV.arrow(ctx, X(p[0]), Y(p[1]), X(p[0] + L * Math.cos(p[2])), Y(p[1] + L * Math.sin(p[2])), c.s2, 2.5, 8);
      MV.arrow(ctx, X(p[0]), Y(p[1]), X(p[0] - L * Math.sin(p[2])), Y(p[1] + L * Math.cos(p[2])), c.s3, 2.5, 8);
      MV.circle(ctx, X(p[0]), Y(p[1]), 7, col);
      MV.text(ctx, name, X(p[0]) - 10, Y(p[1]) + 18, { size: 13, bold: true, color: col, align: "right" });
    }
    cv.drawFn = (ctx, w, h, c) => {
      ctx.strokeStyle = c.grid; ctx.lineWidth = 1;
      for (let i = 0; i <= 9; i++) { ctx.beginPath(); ctx.moveTo(X(i), Y(0)); ctx.lineTo(X(i), Y(8.5)); ctx.stroke(); }
      for (let i = 0; i <= 8; i++) { ctx.beginPath(); ctx.moveTo(X(0), Y(i)); ctx.lineTo(X(9), Y(i)); ctx.stroke(); }
      for (let i = 0; i <= 9; i++) MV.text(ctx, String(i), X(i), Y(0) + 14, { size: 10, align: "center", color: c.muted });
      for (let i = 0; i <= 8; i += 2) MV.text(ctx, String(i), X(0) - 5, Y(i) + 4, { size: 10, align: "right", color: c.muted });
      // relative Pose als Verbindung
      MV.line(ctx, [[X(s.xi[0]), Y(s.xi[1])], [X(s.xj[0]), Y(s.xj[1])]], c.s5, 1.5, [5, 4]);
      const mx = (s.xi[0] + s.xj[0]) / 2, my = (s.xi[1] + s.xj[1]) / 2;
      MV.text(ctx, s.z ? "virtuelle Messung" : "zᵢⱼ", X(mx) + 6, Y(my) - 6, { size: 12, color: c.s5 });
      if (s.z) {
        const g = comp(s.xi, s.z);
        // Messung von xⱼ aus xᵢ mit Unsicherheitsellipse aus Ω
        const S = [[sc * sc / OM[0], 0], [0, sc * sc / OM[1]]];
        MV.ellipse(ctx, X(g[0]), Y(g[1]), S, 1, c.s1, null, 1.5);
        ctx.save(); ctx.globalAlpha = 0.18; MV.ellipse(ctx, X(g[0]), Y(g[1]), S, 1, null, c.s1); ctx.restore();
        MV.arrow(ctx, X(s.xi[0]), Y(s.xi[1]), X(g[0]), Y(g[1]), c.s1, 1.5, 8);
        poseTri(ctx, X(g[0]), Y(g[1]), g[2], 9, c.s1);
        MV.text(ctx, "Messung ⟨zᵢⱼ, Ωᵢⱼ⟩", X(g[0]), Y(g[1]) + 34, { size: 11, color: c.s1, align: "center" });
        if (Math.hypot(g[0] - s.xj[0], g[1] - s.xj[1]) > 0.05) MV.arrow(ctx, X(g[0]), Y(g[1]), X(s.xj[0]), Y(s.xj[1]), c.s4, 2, 8);
      }
      frame(ctx, s.xi, "xᵢ", c.text, c);
      frame(ctx, s.xj, "xⱼ", c.text, c);
      // Matrizen rechts
      const x0 = 400;
      const Mi = v2t(s.xi), Mj = v2t(s.xj), Z = M.matMul(v2t(inv(s.xi)), Mj);
      matText(ctx, Mi, x0, 20, "Mᵢ", c);
      matText(ctx, Mj, x0, 105, "Mⱼ", c);
      matText(ctx, Z, x0, 190, "Mᵢ⁻¹ · Mⱼ  (relative Pose)", c, c.s5);
      MV.text(ctx, "x-Achse rot, y-Achse grün", x0, 290, { size: 11, color: c.muted });
      MV.text(ctx, "Posen ziehen, Winkel mit Reglern", x0, 306, { size: 11, color: c.muted });
      if (s.z) MV.text(ctx, "Pfeil orange: Fehler eᵢⱼ", x0, 322, { size: 11, color: c.s4 });
    };
    function show() {
      const r = comp(inv(s.xi), s.xj);
      const back = comp(s.xi, r);
      let t = "xᵢ = (" + fmt(s.xi[0], 1) + "; " + fmt(s.xi[1], 1) + "; " + deg(s.xi[2]) + ")   xⱼ = (" + fmt(s.xj[0], 1) + "; " + fmt(s.xj[1], 1) + "; " + deg(s.xj[2]) + ")" +
        "\nrelative Pose Mᵢ⁻¹Mⱼ = (" + fmt(r[0], 2) + "; " + fmt(r[1], 2) + "; " + deg(r[2]) + ")   Kontrolle xᵢ ⊕ (Mᵢ⁻¹Mⱼ) = (" + fmt(back[0], 2) + "; " + fmt(back[1], 2) + "; " + deg(back[2]) + ") = xⱼ";
      if (s.z) {
        const e = fehler(s.xi, s.xj, s.z);
        t += "\nzᵢⱼ = (" + fmt(s.z[0], 2) + "; " + fmt(s.z[1], 2) + "; " + deg(s.z[2]) + ")   eᵢⱼ = t2v(zᵢⱼ⁻¹ Mᵢ⁻¹ Mⱼ) = (" + fmt(e[0], 2) + "; " + fmt(e[1], 2) + "; " + fmt(e[2], 2) + " rad)   eᵀΩe = " + fmt(chi(e, OM), 2) + " mit Ω = diag(4, 4, 16)";
      }
      v.readout.textContent = t;
      cv.draw();
    }
    let ziel = null;
    const snap = (x) => Math.round(x * 2) / 2;
    MV.drag(cv, {
      down(p) {
        const x = (p.x - ox) / sc, y = (oy - p.y) / sc;
        if (Math.hypot(x - s.xj[0], y - s.xj[1]) < 0.6) ziel = "xj";
        else if (Math.hypot(x - s.xi[0], y - s.xi[1]) < 0.6) ziel = "xi";
        else return false;
        return true;
      },
      move(p) {
        s[ziel][0] = M.clamp(snap((p.x - ox) / sc), 0, 9);
        s[ziel][1] = M.clamp(snap((oy - p.y) / sc), 0, 8);
        show();
      }
    });
    const fw = (x) => x + "°";
    const thI = MV.slider(v.controls, { label: "θᵢ", min: -180, max: 180, step: 15, value: 90, fmt: fw, oninput: (x) => { s.xi[2] = M.rad(x); show(); } });
    const thJ = MV.slider(v.controls, { label: "θⱼ", min: -180, max: 180, step: 15, value: 180, fmt: fw, oninput: (x) => { s.xj[2] = M.rad(x); show(); } });
    MV.button(v.controls, "Messung zᵢⱼ festhalten", () => { s.z = comp(inv(s.xi), s.xj); show(); }, "primary");
    MV.button(v.controls, "Messung löschen", () => { s.z = null; show(); });
    MV.button(v.controls, "Beispiel aus dem Skript", () => { s.xi = [2, 1, Math.PI / 2]; s.xj = [1, 4, Math.PI]; s.z = null; thI.set(90); thJ.set(180); show(); });
    show();
  });

  /* ---------- Front-End-Aufbau und Informationsmatrix (F20–F22) ---------- */
  MV.viz("k6-frontend", function (v) {
    const NAMEN = ["x₁", "x₂", "x₃", "x₄", "m₁", "m₂", "m₃", "m₄"];
    const POS = [[40, 270], [115, 245], [195, 262], [275, 232], [55, 120], [150, 85], [235, 140], [300, 75]];
    const KANTEN = [[0, 4, "a"], [0, 1, "b"], [1, 4, "c"], [1, 5, "c"], [1, 2, "c"], [2, 5, "c"], [2, 6, "c"], [2, 3, "c"], [3, 6, "c"], [3, 7, "c"]];
    let k = 0;
    const s = { marg: false };
    const cv = MV.canvas(v.stage, { width: 640, height: 320, label: "Graph mit Posen und Landmarken und zugehörige Informationsmatrix" });
    function struktur() {
      const A = NAMEN.map(() => new Array(8).fill(0));
      const knoten = new Set();
      KANTEN.slice(0, k).forEach(([i, j], n) => {
        knoten.add(i); knoten.add(j);
        [[i, i], [j, j], [i, j], [j, i]].forEach(([a, b]) => { A[a][b] = n === k - 1 ? 2 : A[a][b] || 1; });
      });
      return { A, knoten };
    }
    // Strukturelle Auffüllung beim Wegmarginalisieren von x₁ bis x₃
    function marginal(A, knoten) {
      const B = A.map((r) => r.map((x) => (x ? 1 : 0)));
      const weg = [0, 1, 2].filter((i) => knoten.has(i));
      const fill = NAMEN.map(() => new Array(8).fill(false));
      weg.forEach((e) => {
        const nb = [];
        for (let j = 0; j < 8; j++) if (j !== e && B[e][j] && !weg.slice(0, weg.indexOf(e)).includes(j)) nb.push(j);
        nb.forEach((a) => nb.forEach((b) => { if (!B[a][b]) { B[a][b] = 1; fill[a][b] = true; } }));
      });
      return { B, weg, fill };
    }
    cv.drawFn = (ctx, w, h, c) => {
      const { A, knoten } = struktur();
      ctx.strokeStyle = c.grid; ctx.strokeRect(10, 10, 330, 300);
      KANTEN.slice(0, k).forEach(([i, j], n) => {
        const pose = j < 4;
        MV.line(ctx, [POS[i], POS[j]], n === k - 1 ? c.s2 : pose ? c.s4 : c.muted, n === k - 1 ? 3 : 2, pose ? null : [5, 4]);
      });
      knoten.forEach((i) => {
        const [x, y] = POS[i];
        if (i < 4) poseTri(ctx, x, y, i === 3 ? 0.4 : i === 2 ? -0.3 : 0.25, 11, c.s1);
        else {
          ctx.save(); ctx.translate(x, y); ctx.fillStyle = c.s5; ctx.beginPath();
          for (let q = 0; q < 10; q++) { const r = q % 2 ? 4.5 : 11, a = -Math.PI / 2 + q * Math.PI / 5; ctx.lineTo(r * Math.cos(a), r * Math.sin(a)); }
          ctx.closePath(); ctx.fill(); ctx.restore();
        }
        MV.text(ctx, NAMEN[i], x + 10, y + (i < 4 ? 20 : -12), { size: 12, color: c.text });
      });
      const phase = k === 0 ? "" : k === 1 ? "(a) Initialbeobachtung" : k === 2 ? "(b) Roboterbewegung" : "(c) mehrere Schritte später";
      MV.text(ctx, phase, 20, 30, { size: 12, bold: true, color: c.text });
      MV.text(ctx, "Pose", 20, 50, { size: 11, color: c.s1 });
      MV.text(ctx, "Landmarke", 58, 50, { size: 11, color: c.s5 });
      MV.text(ctx, "Bewegung", 130, 50, { size: 11, color: c.s4 });
      MV.text(ctx, "Beobachtung", 192, 50, { size: 11, color: c.muted });
      // Matrix
      const x0 = 400, y0 = 46, q = 28;
      MV.text(ctx, s.marg ? "Ω nach Marginalisieren von x₁…x₃" : "Informationsmatrix Ω", x0, 22, { size: 12, bold: true, color: c.text });
      NAMEN.forEach((t, i) => {
        MV.text(ctx, t, x0 + (i + 0.5) * q, y0 - 6, { size: 11, align: "center", color: c.muted });
        MV.text(ctx, t, x0 - 6, y0 + (i + 0.5) * q + 4, { size: 11, align: "right", color: c.muted });
      });
      const mg = s.marg ? marginal(A, knoten) : null;
      for (let r = 0; r < 8; r++) for (let col = 0; col < 8; col++) {
        let f = c.surface2;
        if (mg) {
          if (mg.weg.includes(r) || mg.weg.includes(col)) f = c.bg;
          else if (mg.fill[r][col]) f = c.s5;
          else if (mg.B[r][col]) f = c.s1;
        } else if (A[r][col] === 2) f = c.s2;
        else if (A[r][col] === 1) f = c.s1;
        ctx.fillStyle = f;
        ctx.fillRect(x0 + col * q, y0 + r * q, q - 2, q - 2);
      }
      ctx.strokeStyle = c.muted; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(x0 + 4 * q - 1, y0); ctx.lineTo(x0 + 4 * q - 1, y0 + 8 * q); ctx.moveTo(x0, y0 + 4 * q - 1); ctx.lineTo(x0 + 8 * q, y0 + 4 * q - 1); ctx.stroke();
      MV.text(ctx, s.marg ? "violett: neue Einträge durch Auffüllung" : "rot: neu durch die letzte Kante", x0, y0 + 8 * q + 18, { size: 11, color: s.marg ? c.s5 : c.s2 });
    };
    function show() {
      const { A, knoten } = struktur();
      let nz = 0;
      if (s.marg) {
        const mg = marginal(A, knoten);
        const rest = [...Array(8).keys()].filter((i) => !mg.weg.includes(i));
        rest.forEach((a) => rest.forEach((b) => { if (mg.B[a][b]) nz++; }));
        v.readout.textContent = "Nach dem Wegmarginalisieren von " + mg.weg.length + " Posen: " + nz + " von " + rest.length * rest.length + " Einträgen ≠ 0 (" + fmt(100 * nz / (rest.length * rest.length), 0) + " %)\nDie Landmarken sind jetzt untereinander verbunden, die Matrix wird dicht wie die Kovarianz im EKF-SLAM.";
      } else {
        A.forEach((r) => r.forEach((x) => { if (x) nz++; }));
        const last = k ? KANTEN[k - 1] : null;
        v.readout.textContent = (last ? "Kante " + NAMEN[last[0]] + "–" + NAMEN[last[1]] + (last[1] < 4 ? " (Bewegung)" : " (Beobachtung)") + " füllt Ω an (" + NAMEN[last[0]] + "," + NAMEN[last[0]] + "), (" + NAMEN[last[1]] + "," + NAMEN[last[1]] + ") und an beiden Kreuzpositionen" : "Start mit »Nächste Kante«.") +
          "\nKanten " + k + "/" + KANTEN.length + "   Einträge ≠ 0: " + nz + " von 64 (" + fmt(100 * nz / 64, 0) + " %)";
      }
      cv.draw();
    }
    MV.button(v.controls, "Nächste Kante", () => { if (k < KANTEN.length) k++; show(); }, "primary");
    MV.button(v.controls, "Zurück auf Anfang", () => { k = 0; show(); });
    MV.checkbox(v.controls, { label: "x₁ bis x₃ wegmarginalisieren (eigene Ergänzung)", value: false, onchange: (x) => { s.marg = x; show(); } });
    show();
  });

  /* ---------- Low Drift Assumption (F24) ---------- */
  MV.viz("k6-lowdrift", function (v) {
    // Wahrer Pfad: Rechteckrunde mit Rückkehr und Weiterfahrt
    const wahr = [];
    const ecke = [[0, 0], [7, 0], [7, 4], [0, 4], [0, 0.3], [6, 0.3]];
    for (let s = 0; s < ecke.length - 1; s++) {
      const [a, b] = [ecke[s], ecke[s + 1]];
      const L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.round(L / 0.5);
      for (let i = 0; i < n; i++) wahr.push([a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n]);
    }
    wahr.push(ecke[ecke.length - 1]);
    const N = wahr.length, LETZTE = 6;
    const s = { t: 46, drift: 0.5, r: 1.2, k: 2, maha: false };
    function schaetzung() {
      // Drift: kleiner Winkelfehler je Schritt, aufintegriert
      const est = [wahr[0].slice()];
      let phi = 0;
      for (let i = 1; i < N; i++) {
        phi += M.rad(s.drift) * 0.6;
        const dx = wahr[i][0] - wahr[i - 1][0], dy = wahr[i][1] - wahr[i - 1][1];
        est.push([est[i - 1][0] + Math.cos(phi) * dx - Math.sin(phi) * dy, est[i - 1][1] + Math.sin(phi) * dx + Math.cos(phi) * dy]);
      }
      return est;
    }
    const SIG0 = 0.12;
    function auswerten() {
      const est = schaetzung(), t = s.t, cur = est[t];
      const res = [];
      for (let i = 0; i < t - LETZTE; i++) {
        const d = Math.hypot(est[i][0] - cur[0], est[i][1] - cur[1]);
        const sig = SIG0 * Math.sqrt(t - i);
        const dm = d / sig;
        const kand = s.maha ? dm <= s.k : d <= s.r;
        const echt = Math.hypot(wahr[i][0] - wahr[t][0], wahr[i][1] - wahr[t][1]) < 0.55;
        res.push({ i, d, dm, sig, kand, echt });
      }
      return { est, res };
    }
    const cv = MV.canvas(v.stage, { width: 640, height: 330, label: "Geschätzte Trajektorie mit Suchradius für Loop Closures" });
    const sc = 50, ox = 50, oy = 262;
    const X = (x) => ox + x * sc, Y = (y) => oy - y * sc;
    cv.drawFn = (ctx, w, h, c) => {
      const { est, res } = auswerten();
      const cur = est[s.t];
      ctx.strokeStyle = c.grid; ctx.strokeRect(8, 8, w - 16, h - 16);
      MV.line(ctx, wahr.slice(0, s.t + 1).map((p) => [X(p[0]), Y(p[1])]), c.muted, 1, [3, 4]);
      MV.line(ctx, est.slice(0, s.t + 1).map((p) => [X(p[0]), Y(p[1])]), c.s1, 1.5);
      res.forEach((r) => {
        const p = est[r.i];
        if (r.kand) {
          MV.line(ctx, [[X(cur[0]), Y(cur[1])], [X(p[0]), Y(p[1])]], c.s3, 1.2);
          if (s.maha) { ctx.save(); ctx.globalAlpha = 0.5; MV.circle(ctx, X(p[0]), Y(p[1]), s.k * r.sig * sc, null, c.s3, 1); ctx.restore(); }
        }
        MV.circle(ctx, X(p[0]), Y(p[1]), r.kand ? 5 : 3, r.kand ? c.s3 : c.s1);
        if (r.echt && !r.kand) MV.circle(ctx, X(p[0]), Y(p[1]), 8, null, c.s2, 2);
      });
      for (let i = Math.max(0, s.t - LETZTE); i < s.t; i++) MV.circle(ctx, X(est[i][0]), Y(est[i][1]), 3, c.grid, c.muted, 1);
      if (!s.maha) { ctx.save(); ctx.setLineDash([4, 4]); MV.circle(ctx, X(cur[0]), Y(cur[1]), s.r * sc, null, c.accent, 1.5); ctx.restore(); }
      const dir = Math.atan2(est[s.t][1] - est[s.t - 1][1], est[s.t][0] - est[s.t - 1][0]);
      poseTri(ctx, X(cur[0]), Y(cur[1]), dir, 12, c.s4);
      MV.text(ctx, "Pose n", X(cur[0]) + 10, Y(cur[1]) + 22, { size: 12, bold: true, color: c.s4 });
      const lg = [["geschätzte Trajektorie", c.s1], ["Kandidat für Loop Closure", c.s3], ["echte Wiederkehr, verpasst", c.s2], ["wahre Trajektorie", c.muted]];
      lg.forEach(([t, col], i) => { ctx.fillStyle = col; ctx.fillRect(w - 178, 20 + i * 17, 14, 4); MV.text(ctx, t, w - 160, 26 + i * 17, { size: 11, color: c.text }); });
    };
    function show() {
      const { res } = auswerten();
      const k = res.filter((r) => r.kand), echt = res.filter((r) => r.echt), getroffen = echt.filter((r) => r.kand);
      const best = k.slice().sort((a, b) => (s.maha ? a.dm - b.dm : a.d - b.d))[0];
      v.readout.textContent = "Pose n = " + s.t + "   " + (s.maha ? "Schwelle " + fmt(s.k, 1) + " σ, σ wächst mit √(Schritte seit Pose i)" : "Suchradius " + fmt(s.r, 1) + " m") +
        "\nKandidaten " + k.length + (best ? "   bester Kandidat Pose " + best.i + " mit d = " + fmt(best.d, 2) + " m" + (s.maha ? " = " + fmt(best.dm, 1) + " σ" : "") : "") +
        "\nechte Wiederkehr an " + echt.length + " alten Posen, davon " + getroffen.length + " im Suchbereich" + (echt.length && !getroffen.length ? ", Loop Closure verpasst" : "") + "   falsche Kandidaten " + k.filter((r) => !r.echt).length;
      cv.draw();
    }
    MV.slider(v.controls, { label: "aktuelle Pose n", min: 20, max: N - 1, step: 1, value: s.t, digits: 0, oninput: (x) => { s.t = x; show(); } });
    MV.slider(v.controls, { label: "Drift (Winkelfehler)", min: 0, max: 3, step: 0.1, value: s.drift, digits: 1, oninput: (x) => { s.drift = x; show(); } });
    const rS = MV.slider(v.controls, { label: "Suchradius r", min: 0.3, max: 3, step: 0.1, value: s.r, digits: 1, oninput: (x) => { s.r = x; show(); } });
    const kS = MV.slider(v.controls, { label: "Schwelle in σ", min: 0.5, max: 4, step: 0.1, value: s.k, digits: 1, oninput: (x) => { s.k = x; show(); } });
    kS.el.style.display = "none";
    MV.select(v.controls, { label: "Distanz", options: [["e", "euklidisch"], ["m", "Mahalanobis"]], value: "e", onchange: (x) => {
      s.maha = x === "m";
      rS.el.style.display = s.maha ? "none" : "";
      kS.el.style.display = s.maha ? "" : "none";
      show();
    } });
    show();
  });

  /* ---------- Gradient Descent beim Geradenfit (F33–F37) ---------- */
  MV.viz("k6-gd", function (v) {
    const rnd = M.rng(3);
    const P = [];
    for (let i = 0; i < 40; i++) { const x = -2 + 4 * i / 39; P.push([x, 2.5 * x + 1 + 0.45 * M.gauss(rnd)]); }
    const NP = P.length;
    const L = (k, d) => P.reduce((a, [x, y]) => a + (k * x + d - y) ** 2, 0) / NP;
    const grad = (k, d) => {
      let gk = 0, gd = 0;
      P.forEach(([x, y]) => { const r = k * x + d - y; gk += 2 * r * x / NP; gd += 2 * r / NP; });
      return [gk, gd];
    };
    const s = { eta: 0.05, zwei: true, k: 1.5, d: 0.1, pfad: [], t: 0, start: [1.5, 0.1] };
    function reset() { s.k = s.start[0]; s.d = s.zwei ? s.start[1] : 1; s.t = 0; s.pfad = [[s.k, s.d]]; }
    function schritt() {
      if (!isFinite(L(s.k, s.d)) || L(s.k, s.d) > 1e6) return;
      const [gk, gd] = grad(s.k, s.d);
      s.k -= s.eta * gk;
      if (s.zwei) s.d -= s.eta * gd;
      s.t++;
      s.pfad.push([s.k, s.d]);
      if (s.pfad.length > 400) s.pfad.shift();
    }
    const cv = MV.canvas(v.stage, { width: 640, height: 330, label: "Punktewolke mit Gerade und Fehlerfunktion" });
    const R = { x: 360, y: 16, w: 250, h: 260 };
    cv.drawFn = (ctx, w, h, c) => {
      // links Daten und Gerade
      const A = MV.plot(ctx, { x: 44, y: 16, w: 260, h: 260, xmin: -2.2, xmax: 2.2, ymin: -6, ymax: 7, xticks: [-2, -1, 0, 1, 2], yticks: [-6, -3, 0, 3, 6], xlabel: "x", ylabel: "y", ylabelOffset: 30 }, c);
      A.clip();
      P.forEach(([x, y]) => MV.circle(ctx, A.X(x), A.Y(y), 3, c.s1));
      MV.line(ctx, [[A.X(-2.2), A.Y(s.k * -2.2 + s.d)], [A.X(2.2), A.Y(s.k * 2.2 + s.d)]], c.s4, 2.5);
      A.unclip();
      MV.text(ctx, "y = k·x + d", 52, 34, { size: 12, color: c.s4 });
      if (s.zwei) {
        // rechts Loss-Fläche L(k, d) als Farbfläche
        const B = MV.plot(ctx, Object.assign({ xmin: 0, xmax: 4, ymin: -1, ymax: 3, xticks: [0, 1, 2, 3, 4], yticks: [-1, 0, 1, 2, 3], xlabel: "k", ylabel: "d", ylabelOffset: 22, grid: false }, R), c);
        const n = 50, lmax = Math.log(1 + L(0, -1));
        ctx.save();
        for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
          const k = 4 * (i + 0.5) / n, d = -1 + 4 * (j + 0.5) / n;
          ctx.globalAlpha = 0.85 * (1 - Math.log(1 + L(k, d)) / lmax);
          ctx.fillStyle = c.s1;
          ctx.fillRect(R.x + i * R.w / n, R.y + R.h - (j + 1) * R.h / n, R.w / n + 0.5, R.h / n + 0.5);
        }
        ctx.restore();
        B.clip();
        MV.line(ctx, s.pfad.map(([k, d]) => [B.X(k), B.Y(d)]), c.text, 1.5);
        s.pfad.forEach(([k, d]) => MV.circle(ctx, B.X(k), B.Y(d), 2.2, c.text));
        MV.circle(ctx, B.X(s.k), B.Y(s.d), 5, c.s4, c.text, 1);
        B.unclip();
        MV.text(ctx, "Loss-Fläche L(k, d), dunkel = klein", R.x, R.y + R.h + 44, { size: 11, color: c.muted });
      } else {
        const lm = 10;
        const B = MV.plot(ctx, Object.assign({ xmin: 0, xmax: 4, ymin: 0, ymax: lm, xticks: [0, 1, 2, 3, 4], yticks: [0, 2, 4, 6, 8, 10], xlabel: "k", ylabel: "L(k)", ylabelOffset: 26 }, R), c);
        const pts = [];
        for (let k = 0; k <= 4.001; k += 0.02) pts.push([B.X(k), B.Y(Math.min(L(k, 1), lm))]);
        B.clip();
        MV.line(ctx, pts, c.s1, 2);
        MV.line(ctx, s.pfad.map(([k]) => [B.X(k), B.Y(Math.min(L(k, 1), lm))]), c.text, 1, [3, 3]);
        s.pfad.forEach(([k]) => MV.circle(ctx, B.X(k), B.Y(Math.min(L(k, 1), lm)), 2.5, c.text));
        MV.circle(ctx, B.X(s.k), B.Y(Math.min(L(s.k, 1), lm)), 5, c.s4, c.text, 1);
        B.unclip();
        MV.text(ctx, "Loss-Kurve L(k) bei d = 1", R.x, R.y + R.h + 44, { size: 11, color: c.muted });
      }
    };
    function show() {
      const l = L(s.k, s.d), [gk, gd] = grad(s.k, s.d);
      const div = !isFinite(l) || l > 1e6;
      v.readout.textContent = "t = " + s.t + "   k = " + fmt(s.k, 3) + "   d = " + fmt(s.d, 3) + (s.zwei ? "" : " (fest)") + "   L = MSE = " + (div ? "divergiert" : fmt(l, 3)) +
        "\n∂L/∂k = " + fmt(gk, 3) + (s.zwei ? "   ∂L/∂d = " + fmt(gd, 3) : "") + "   nächster Schritt −η·∇L = (" + fmt(-s.eta * gk, 3) + (s.zwei ? "; " + fmt(-s.eta * gd, 3) : "") + ")" +
        (div ? "\nDie Lernrate ist zu groß, die Parameter springen über das Minimum hinaus und schaukeln sich auf." : "");
      cv.draw();
    }
    const lp = MV.loop((dt) => { acc += dt; if (acc > 0.12) { acc = 0; schritt(); show(); if (s.t > 300) { play.textContent = "▶ Laufen"; return false; } } return true; });
    let acc = 0;
    MV.button(v.controls, "Schritt", () => { schritt(); show(); }, "primary");
    MV.button(v.controls, "10 Schritte", () => { for (let i = 0; i < 10; i++) schritt(); show(); });
    const play = MV.button(v.controls, "▶ Laufen", () => { if (lp.running) { lp.stop(); play.textContent = "▶ Laufen"; } else { lp.start(); play.textContent = "⏸ Pause"; } });
    MV.button(v.controls, "Zurücksetzen", () => { lp.stop(); play.textContent = "▶ Laufen"; reset(); show(); });
    MV.slider(v.controls, { label: "Lernrate η", min: 0.01, max: 1, step: 0.01, value: s.eta, oninput: (x) => { s.eta = x; show(); } });
    MV.select(v.controls, { label: "Modellparameter", options: [["2", "k und d (Fläche)"], ["1", "nur k, d = 1 (Kurve)"]], value: "2", onchange: (x) => {
      s.zwei = x === "2";
      s.start = s.zwei ? [1.5, 0.1] : [0.2, 1];
      reset(); show();
    } });
    // Klick in die Loss-Darstellung setzt den Startpunkt
    MV.drag(cv, {
      down(p) {
        if (p.x < R.x || p.x > R.x + R.w || p.y < R.y || p.y > R.y + R.h) return false;
        const k = 4 * (p.x - R.x) / R.w;
        const d = s.zwei ? -1 + 4 * (R.y + R.h - p.y) / R.h : 1;
        s.start = [k, d];
        reset(); show();
        return false;
      }
    });
    reset();
    show();
  });
})();
