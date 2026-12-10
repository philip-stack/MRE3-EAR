/* Visualisierungen Kapitel 8, Foundation Models, VLM, semantische Karten und Spatial AI */
(function () {
  "use strict";
  const { M, fmt } = MV;
  const NS = "http://www.w3.org/2000/svg";
  /* Text mit Hintergrundfläche, damit Linien ihn nicht stören */
  function etikett(ctx, t, x, y, o, bg) {
    ctx.save();
    ctx.font = (o.bold ? "600 " : "") + (o.size || 11) + "px system-ui, -apple-system, Segoe UI, sans-serif";
    const tw = ctx.measureText(t).width, sz = o.size || 11;
    const x0 = o.align === "center" ? x - tw / 2 : o.align === "right" ? x - tw : x;
    ctx.fillStyle = bg; ctx.globalAlpha = 0.85; ctx.fillRect(x0 - 3, y - sz, tw + 6, sz + 5);
    ctx.restore();
    MV.text(ctx, t, x, y, o);
  }

  /* ---------- Invarianz und Äquivarianz ---------- */
  MV.viz("k8-invarianz", function (v) {
    const s = { a: 30, tx: 1, ty: 0.5 };
    // L-förmiges Werkstück, lokale Koordinaten in m
    const roh = [[0, 0], [3, 0], [3, 1], [1, 1], [1, 2.5], [0, 2.5]];
    const cx0 = roh.reduce((p, q) => p + q[0], 0) / roh.length, cy0 = roh.reduce((p, q) => p + q[1], 0) / roh.length;
    const basis = roh.map(([x, y]) => [x - cx0 - 1.2, y - cy0 - 0.4]);
    function trafo(P) {
      const a = s.a * Math.PI / 180, c = Math.cos(a), sn = Math.sin(a);
      return P.map(([x, y]) => [c * x - sn * y + s.tx, sn * x + c * y + s.ty]);
    }
    function merkmale(P) {
      let A = 0, U = 0;
      const kanten = [];
      for (let i = 0; i < P.length; i++) {
        const [x1, y1] = P[i], [x2, y2] = P[(i + 1) % P.length];
        A += x1 * y2 - x2 * y1;
        const l = Math.hypot(x2 - x1, y2 - y1);
        U += l; kanten.push(l);
      }
      const cx = P.reduce((p, q) => p + q[0], 0) / P.length, cy = P.reduce((p, q) => p + q[1], 0) / P.length;
      let sxx = 0, syy = 0, sxy = 0;
      P.forEach(([x, y]) => { sxx += (x - cx) ** 2; syy += (y - cy) ** 2; sxy += (x - cx) * (y - cy); });
      const phi = 0.5 * Math.atan2(2 * sxy, sxx - syy);
      return { A: Math.abs(A) / 2, U, kanten: kanten.sort((p, q) => p - q), cx, cy, phi };
    }
    const cv = MV.canvas(v.stage, { width: 640, height: 300, label: "Werkstück vor und nach der Transformation" });
    cv.drawFn = (ctx, w, h, c) => {
      const sc = 40, ox = 180, oy = 150;
      const X = (x) => ox + x * sc, Y = (y) => oy - y * sc;
      ctx.strokeStyle = c.grid; ctx.lineWidth = 1;
      for (let i = -4; i <= 4; i++) { ctx.beginPath(); ctx.moveTo(X(i), Y(-3.5)); ctx.lineTo(X(i), Y(3.5)); ctx.stroke(); }
      for (let i = -3; i <= 3; i++) { ctx.beginPath(); ctx.moveTo(X(-4.2), Y(i)); ctx.lineTo(X(4.2), Y(i)); ctx.stroke(); }
      const poly = (P, fill, stroke, dash) => {
        ctx.save(); ctx.beginPath();
        P.forEach(([x, y], i) => (i ? ctx.lineTo(X(x), Y(y)) : ctx.moveTo(X(x), Y(y))));
        ctx.closePath();
        if (fill) { ctx.globalAlpha = 0.25; ctx.fillStyle = fill; ctx.fill(); ctx.globalAlpha = 1; }
        ctx.strokeStyle = stroke; ctx.lineWidth = 2; if (dash) ctx.setLineDash(dash); ctx.stroke(); ctx.restore();
      };
      const m0 = merkmale(basis), P = trafo(basis), m1 = merkmale(P);
      poly(basis, null, c.muted, [4, 4]);
      poly(P, c.s1, c.s1);
      const achse = (m, col) => {
        MV.circle(ctx, X(m.cx), Y(m.cy), 4, col);
        MV.arrow(ctx, X(m.cx), Y(m.cy), X(m.cx + 1.4 * Math.cos(m.phi)), Y(m.cy + 1.4 * Math.sin(m.phi)), col, 2, 8);
      };
      achse(m0, c.muted);
      achse(m1, c.s4);
      MV.text(ctx, "gestrichelt: Original", 12, h - 26, { size: 11, color: c.muted });
      MV.text(ctx, "blau: transformiert, orange: Schwerpunkt und Hauptachse", 12, h - 10, { size: 11, color: c.muted });
      // Feature-Tafel rechts
      const x0 = 390;
      MV.text(ctx, "Invariante Features", x0, 30, { size: 13, bold: true, color: c.s3 });
      MV.text(ctx, "Fläche  " + fmt(m1.A, 2) + " m²", x0, 52, { size: 12 });
      MV.text(ctx, "Umfang  " + fmt(m1.U, 2) + " m", x0, 70, { size: 12 });
      MV.text(ctx, "Kanten  " + m1.kanten.map((k) => fmt(k, 1)).join(" "), x0, 88, { size: 12 });
      MV.text(ctx, "f(T x) = f(x), immer gleich", x0, 108, { size: 11, color: c.muted });
      MV.text(ctx, "Äquivariante Features", x0, 150, { size: 13, bold: true, color: c.s4 });
      MV.text(ctx, "Schwerpunkt  (" + fmt(m1.cx, 2) + "; " + fmt(m1.cy, 2) + ")", x0, 172, { size: 12 });
      const phiDeg = (((m1.phi * 180 / Math.PI) % 180) + 180) % 180;
      MV.text(ctx, "Hauptachse  " + fmt(phiDeg, 1) + "° (mod 180°)", x0, 190, { size: 12 });
      MV.text(ctx, "f(T x) = T' f(x), bewegt sich mit", x0, 210, { size: 11, color: c.muted });
    };
    function show() {
      const m0 = merkmale(basis), m1 = merkmale(trafo(basis));
      const a = s.a * Math.PI / 180;
      const ex = Math.cos(a) * m0.cx - Math.sin(a) * m0.cy + s.tx, ey = Math.sin(a) * m0.cx + Math.cos(a) * m0.cy + s.ty;
      const p0 = (((m0.phi * 180 / Math.PI) % 180) + 180) % 180;
      const erw = (((p0 + s.a) % 180) + 180) % 180;
      const p1 = (((m1.phi * 180 / Math.PI) % 180) + 180) % 180;
      v.readout.textContent = `Fläche original ${fmt(m0.A, 2)} m², transformiert ${fmt(m1.A, 2)} m²   Umfang ${fmt(m0.U, 2)} → ${fmt(m1.U, 2)} m\nSchwerpunkt erwartet R·c₀ + t = (${fmt(ex, 2)}; ${fmt(ey, 2)}), gemessen (${fmt(m1.cx, 2)}; ${fmt(m1.cy, 2)})   Hauptachse erwartet ${fmt(erw, 1)}°, gemessen ${fmt(p1, 1)}°`;
      cv.draw();
    }
    MV.slider(v.controls, { label: "Drehwinkel α", min: -180, max: 180, step: 5, value: s.a, fmt: (x) => x + "°", oninput: (x) => { s.a = x; show(); } });
    MV.slider(v.controls, { label: "Verschiebung tₓ in m", min: -2, max: 2, step: 0.5, value: s.tx, digits: 1, oninput: (x) => { s.tx = x; show(); } });
    MV.slider(v.controls, { label: "Verschiebung tᵧ in m", min: -2, max: 2, step: 0.5, value: s.ty, digits: 1, oninput: (x) => { s.ty = x; show(); } });
    show();
  });

  /* ---------- DINOv2 Training als SVG ---------- */
  MV.viz("k8-dino", function (v) {
    const svg = document.createElementNS(NS, "svg");
    svg.setAttribute("viewBox", "0 0 640 420");
    svg.setAttribute("role", "img");
    svg.setAttribute("aria-label", "Ablaufdiagramm des DINOv2 Trainings");
    v.stage.appendChild(svg);
    const mk = (tag, attrs, txt, parent) => {
      const e = document.createElementNS(NS, tag);
      Object.entries(attrs).forEach(([k, val]) => e.setAttribute(k, val));
      if (txt) e.textContent = txt;
      (parent || svg).appendChild(e);
      return e;
    };
    const defs = mk("defs", {});
    const marker = mk("marker", { id: "k8pfeil", viewBox: "0 0 10 10", refX: "9", refY: "5", markerWidth: "7", markerHeight: "7", orient: "auto-start-reverse" }, null, defs);
    mk("path", { d: "M0,0 L10,5 L0,10 z", style: "fill:var(--muted)" }, null, marker);
    const B = {
      bild: [250, 10, 140, 36, "Eingangsbild"],
      glob: [60, 80, 170, 40, "Global Crops, m = 2"], lok: [410, 80, 170, 40, "Local Crops, n = 2"],
      teach: [60, 160, 170, 44, "Teacher ViT\n(grob, ohne Gradient)"], stud: [410, 160, 170, 44, "Student ViT\n(fein, wird optimiert)"],
      th: [60, 236, 170, 32, "Patch Head · CLS Head"], sh: [410, 236, 170, 32, "CLS Head · Patch Head"],
      dino: [200, 310, 240, 44, "DINO Loss\nFeatures gleicher Ausschnitte annähern"], koleo: [448, 300, 186, 44, "Koleo Loss\nEntropie der CLS Tokens max."],
      upd: [200, 372, 240, 40, "Anpassung: Loss optimiert Student,\nTeacher folgt langsam"]
    };
    const boxEl = {};
    Object.entries(B).forEach(([k, [x, y, w, h, t]]) => {
      const g = mk("g", {});
      boxEl[k] = mk("rect", { x, y, width: w, height: h, rx: 6, style: "fill:var(--surface);stroke:var(--border);stroke-width:1.5" }, null, g);
      t.split("\n").forEach((line, i, arr) => {
        mk("text", { x: x + w / 2, y: y + h / 2 + 4 + (i - (arr.length - 1) / 2) * 14, "text-anchor": "middle", style: "fill:var(--text);font:12px system-ui,sans-serif" }, line, g);
      });
    });
    const E = [
      "M290,46 L170,80", "M350,46 L470,80",
      "M145,120 L145,160", "M495,120 L495,160",
      "M145,204 L145,236", "M495,204 L495,236",
      "M145,268 L145,332 L200,332", "M495,268 L495,290 L440,318",
      "M545,268 L545,300",
      "M320,354 L320,372", "M440,392 L620,392 L620,182 L580,182", "M410,182 L230,182"
    ];
    const edgeEl = E.map((d) => mk("path", { d, "marker-end": "url(#k8pfeil)", style: "fill:none;stroke:var(--muted);stroke-width:1.5" }));
    mk("text", { x: 320, y: 176, "text-anchor": "middle", style: "fill:var(--muted);font:11px system-ui,sans-serif" }, "EMA der Gewichte");
    const SCHRITTE = [
      { e: [0, 1], b: ["bild", "glob", "lok"], t: "Aus einem unbeschrifteten Eingangsbild entstehen zwei globale und zwei lokale Bildausschnitte." },
      { e: [2, 3], b: ["teach", "stud"], t: "Die globalen Crops gehen in den Teacher ViT (grob), die lokalen in den Student ViT (fein)." },
      { e: [4, 5], b: ["th", "sh"], t: "Beide Netze geben über einen Patch Head Features je Bildausschnitt und über einen CLS Head ein Feature für das ganze Bild aus." },
      { e: [6, 7], b: ["dino"], t: "Der DINO Loss nähert die Features gleicher Bildausschnitte von Teacher und Student an. Das erzeugt Invarianz." },
      { e: [8], b: ["koleo"], t: "Der Koleo Loss maximiert die Entropie zwischen den CLS Tokens. So fallen nicht alle Bilder auf dasselbe Feature zusammen." },
      { e: [9, 10, 11], b: ["upd", "teach"], t: "Der Loss optimiert nur den Student. Der Teacher folgt den Gewichten langsam als gleitender Mittelwert (Model Distillation)." }
    ];
    let k = -1;
    function show() {
      const an = k >= 0 ? SCHRITTE[k] : { e: [], b: [] };
      const vorher = SCHRITTE.slice(0, Math.max(k, 0));
      edgeEl.forEach((p, i) => {
        const on = an.e.includes(i), war = vorher.some((st) => st.e.includes(i));
        p.setAttribute("style", "fill:none;stroke:" + (on ? "var(--s2)" : war ? "var(--accent)" : "var(--muted)") + ";stroke-width:" + (on ? 3 : 1.5));
      });
      Object.entries(boxEl).forEach(([key, r]) => {
        const on = an.b.includes(key);
        r.setAttribute("style", "fill:var(--surface);stroke:" + (on ? "var(--s2)" : "var(--border)") + ";stroke-width:" + (on ? 2.5 : 1.5));
      });
      v.readout.textContent = k < 0 ? "Start mit »Nächster Schritt«." : "Schritt " + (k + 1) + "/" + SCHRITTE.length + ": " + SCHRITTE[k].t;
    }
    MV.button(v.controls, "Nächster Schritt", () => { k = (k + 1) % SCHRITTE.length; show(); }, "primary");
    MV.button(v.controls, "Zurück auf Anfang", () => { k = -1; show(); });
    show();
  });

  /* ---------- Latenter Raum ---------- */
  MV.viz("k8-latent", function (v) {
    const MODI = {
      suche: {
        frei: { name: "Skiing in the mountains", p: [0.8, 0.3], form: "quadrat" },
        fest: [
          { name: "Skifahrer", p: [1.2, 0.7] }, { name: "Auto", p: [0.35, 0.25] },
          { name: "Katze", p: [-0.9, 0.5] }, { name: "Hund", p: [-0.7, -0.8] }
        ]
      },
      zeroshot: {
        frei: { name: "Bild", p: [-0.5, -0.4], form: "kreis" },
        fest: [
          { name: "a photo of a dog", p: [-0.8, -0.9] }, { name: "a photo of a cat", p: [-1.0, 0.4] },
          { name: "a photo of a car", p: [0.3, 1.1] }, { name: "skiing", p: [1.1, 0.2] }
        ]
      }
    };
    const s = { modus: "suche", norm: false };
    const R0 = 1.6;
    const cv = MV.canvas(v.stage, { width: 640, height: 360, label: "Zweidimensionaler latenter Raum" });
    const S = 340, ox = 10 + S / 2, oy = 10 + S / 2, sc = S / 2 / R0;
    const X = (x) => ox + x * sc, Y = (y) => oy - y * sc;
    const inv = (p) => [(p.x - ox) / sc, (oy - p.y) / sc];
    const nrm = (p) => { const l = Math.hypot(p[0], p[1]) || 1; return [p[0] / l, p[1] / l]; };
    const eff = (p) => (s.norm ? nrm(p) : p);
    function werte() {
      const m = MODI[s.modus], f = eff(m.frei.p);
      return m.fest.map((o) => {
        const g = eff(o.p);
        const dot = f[0] * g[0] + f[1] * g[1];
        const cos = dot / (Math.hypot(f[0], f[1]) * Math.hypot(g[0], g[1]) || 1);
        return { name: o.name, g, cos, d: Math.hypot(f[0] - g[0], f[1] - g[1]) };
      });
    }
    cv.drawFn = (ctx, w, h, c) => {
      const m = MODI[s.modus];
      ctx.strokeStyle = c.grid; ctx.lineWidth = 1; ctx.strokeRect(10, 10, S, S);
      for (let i = -1.5; i <= 1.5; i += 0.5) {
        ctx.beginPath(); ctx.moveTo(X(i), Y(-R0)); ctx.lineTo(X(i), Y(R0)); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(X(-R0), Y(i)); ctx.lineTo(X(R0), Y(i)); ctx.stroke();
      }
      ctx.save(); ctx.setLineDash([3, 4]); MV.circle(ctx, ox, oy, sc, null, c.muted, 1); ctx.restore();
      MV.text(ctx, "Einheitskreis", X(0.72), Y(-0.78), { size: 10, color: c.muted });
      MV.text(ctx, "2D statt 512D", 16, 26, { size: 11, color: c.muted });
      const r = werte();
      const best = r.reduce((b, x, i) => (x.cos > r[b].cos ? i : b), 0);
      const nah = r.reduce((b, x, i) => (x.d < r[b].d ? i : b), 0);
      const f = eff(m.frei.p);
      const colFest = s.modus === "suche" ? c.s4 : c.s1, colFrei = s.modus === "suche" ? c.s1 : c.s4;
      r.forEach((o, i) => {
        MV.line(ctx, [[ox, oy], [X(o.g[0]), Y(o.g[1])]], colFest, i === best ? 2.5 : 1.2);
        MV.line(ctx, [[X(f[0]), Y(f[1])], [X(o.g[0]), Y(o.g[1])]], c.grid, 1, [3, 3]);
        if (s.modus === "suche") MV.circle(ctx, X(o.g[0]), Y(o.g[1]), 7, colFest);
        else { ctx.fillStyle = colFest; ctx.fillRect(X(o.g[0]) - 6, Y(o.g[1]) - 6, 12, 12); }
        const rechts = o.g[0] >= 0;
        etikett(ctx, o.name, X(o.g[0]) + (rechts ? -10 : 10), Y(o.g[1]) - 10, { size: 11, color: c.text, align: rechts ? "right" : "left" }, c.bg);
      });
      MV.arrow(ctx, ox, oy, X(f[0]), Y(f[1]), colFrei, 2.5, 9);
      if (m.frei.form === "quadrat") { ctx.fillStyle = colFrei; ctx.fillRect(X(f[0]) - 8, Y(f[1]) - 8, 16, 16); }
      else MV.circle(ctx, X(f[0]), Y(f[1]), 8, colFrei);
      etikett(ctx, m.frei.name, X(f[0]), Y(f[1]) + 24, { size: 11, color: colFrei, align: "center", bold: true }, c.bg);
      // Balken rechts
      const x0 = S + 30, bw = w - x0 - 14;
      MV.text(ctx, s.modus === "suche" ? "Prompt gegen jedes Bild" : "Bild gegen jeden Prompt", x0, 24, { size: 12, bold: true });
      const dmax = Math.max(2, ...r.map((o) => o.d));
      r.forEach((o, i) => {
        const y = 44 + i * 76;
        MV.text(ctx, o.name, x0, y + 10, { size: 12, bold: true, color: c.text });
        MV.text(ctx, "cos " + fmt(o.cos, 3) + (i === best ? " (max)" : "") + "   d " + fmt(o.d, 3) + (i === nah ? " (min)" : ""), x0 + bw, y + 10, { size: 10, color: c.muted, align: "right" });
        // Kosinus von −1 bis 1
        const xm = x0 + bw / 2;
        ctx.fillStyle = c.surface2; ctx.fillRect(x0, y + 18, bw, 14);
        ctx.fillStyle = c.s3; ctx.fillRect(Math.min(xm, xm + o.cos * bw / 2), y + 18, Math.abs(o.cos) * bw / 2, 14);
        ctx.strokeStyle = c.muted; ctx.beginPath(); ctx.moveTo(xm, y + 16); ctx.lineTo(xm, y + 34); ctx.stroke();
        ctx.fillStyle = c.surface2; ctx.fillRect(x0, y + 38, bw, 14);
        ctx.fillStyle = c.s5; ctx.fillRect(x0, y + 38, o.d / dmax * bw, 14);
      });
    };
    function show() {
      const r = werte();
      const best = r.reduce((b, x, i) => (x.cos > r[b].cos ? i : b), 0);
      const nah = r.reduce((b, x, i) => (x.d < r[b].d ? i : b), 0);
      const f = eff(MODI[s.modus].frei.p);
      const kopf = s.modus === "suche" ? "Prompt" : "Bild";
      v.readout.textContent = `${kopf} f = (${fmt(f[0], 2)}; ${fmt(f[1], 2)}), ‖f‖ = ${fmt(Math.hypot(f[0], f[1]), 2)}\n` +
        r.map((o) => `${o.name}: cos = ${fmt(o.cos, 3)}, d = ${fmt(o.d, 3)}`).join("   ") +
        `\nGrößte Kosinus-Ähnlichkeit: ${r[best].name}   kleinste Distanz: ${r[nah].name}` +
        (s.modus === "zeroshot" ? `   Zero-Shot-Klasse: ${r[best].name}` : "") + (best === nah ? "" : "   (Maße uneinig)");
      cv.draw();
    }
    MV.drag(cv, {
      down(p) {
        const [x, y] = inv(p), f = eff(MODI[s.modus].frei.p);
        return Math.hypot(x - f[0], y - f[1]) < 0.25;
      },
      move(p) {
        let q = inv(p).map((x) => M.clamp(x, -R0 + 0.05, R0 - 0.05));
        if (Math.hypot(q[0], q[1]) < 0.05) return;
        if (s.norm) q = nrm(q);
        MODI[s.modus].frei.p = q;
        show();
      }
    });
    MV.select(v.controls, { label: "Modus", options: [["suche", "Suche: ein Prompt, vier Bilder"], ["zeroshot", "Zero-Shot: ein Bild, vier Prompts"]], value: "suche", onchange: (x) => { s.modus = x; show(); } });
    MV.checkbox(v.controls, { label: "Vektoren normieren (wie CLIP)", value: false, onchange: (x) => { s.norm = x; show(); } });
    show();
  });

  /* ---------- Kosinus gegen euklidisch ---------- */
  MV.viz("k8-kosinus", function (v) {
    const s = { lam: 2, th: 20 };
    const fi = [2, 1];
    const fj = (lam, th) => {
      const a = th * Math.PI / 180, c = Math.cos(a), sn = Math.sin(a);
      return [lam * (c * fi[0] - sn * fi[1]), lam * (sn * fi[0] + c * fi[1])];
    };
    const masse = (lam, th) => {
      const g = fj(lam, th);
      const dot = fi[0] * g[0] + fi[1] * g[1];
      return { g, dot, cos: dot / (Math.hypot(...fi) * Math.hypot(...g)), d: Math.hypot(fi[0] - g[0], fi[1] - g[1]) };
    };
    const cv = MV.canvas(v.stage, { width: 640, height: 320, label: "Zwei Vektoren und ihre Ähnlichkeitsmaße" });
    cv.drawFn = (ctx, w, h, c) => {
      const ox = 150, oy = 200, sc = 26;
      const X = (x) => ox + x * sc, Y = (y) => oy - y * sc;
      ctx.strokeStyle = c.grid; ctx.lineWidth = 1;
      for (let i = -5; i <= 6; i++) { ctx.beginPath(); ctx.moveTo(X(i), 10); ctx.lineTo(X(i), h - 10); ctx.stroke(); }
      for (let i = -4; i <= 7; i++) { if (Y(i) < 10 || Y(i) > h - 10) continue; ctx.beginPath(); ctx.moveTo(X(-5.4), Y(i)); ctx.lineTo(X(6.2), Y(i)); ctx.stroke(); }
      const r = masse(s.lam, s.th);
      const cl = (x) => M.clamp(x, -5.4, 6.2), clY = (y) => M.clamp(y, -4.2, 7.4);
      MV.line(ctx, [[X(fi[0]), Y(fi[1])], [X(cl(r.g[0])), Y(clY(r.g[1]))]], c.s5, 2, [5, 4]);
      MV.arrow(ctx, ox, oy, X(fi[0]), Y(fi[1]), c.s1, 3, 10);
      MV.arrow(ctx, ox, oy, X(cl(r.g[0])), Y(clY(r.g[1])), c.s4, 3, 10);
      const a0 = Math.atan2(fi[1], fi[0]), a1 = Math.atan2(r.g[1], r.g[0]);
      ctx.save(); ctx.strokeStyle = c.s3; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(ox, oy, 30, -a0, -a1, true); ctx.stroke(); ctx.restore();
      MV.text(ctx, "fᵢ", X(fi[0]) + 8, Y(fi[1]) + 4, { size: 13, bold: true, color: c.s1 });
      MV.text(ctx, "fⱼ", X(cl(r.g[0])) + 8, Y(clY(r.g[1])) - 6, { size: 13, bold: true, color: c.s4 });
      MV.text(ctx, "d", (X(fi[0]) + X(cl(r.g[0]))) / 2 + 6, (Y(fi[1]) + Y(clY(r.g[1]))) / 2, { size: 12, bold: true, color: c.s5 });
      // Kurven über λ
      const px = 340, pw = w - px - 14;
      const P1 = MV.plot(ctx, { x: px, y: 16, w: pw, h: 110, xmin: 0, xmax: 3, ymin: -1, ymax: 1, xticks: [0, 1, 2, 3], yticks: [-1, 0, 1], ylabel: "cos" , ylabelOffset: 26 }, c);
      const P2 = MV.plot(ctx, { x: px, y: 170, w: pw, h: 110, xmin: 0, xmax: 3, ymin: 0, ymax: 8, xticks: [0, 1, 2, 3], yticks: [0, 4, 8], xlabel: "Längenfaktor von fⱼ", ylabel: "d", ylabelOffset: 26 }, c);
      const p1 = [], p2 = [];
      for (let l = 0.05; l <= 3.001; l += 0.05) { const q = masse(l, s.th); p1.push([P1.X(l), P1.Y(q.cos)]); p2.push([P2.X(l), P2.Y(Math.min(q.d, 8))]); }
      MV.line(ctx, p1, c.s3, 2);
      MV.line(ctx, p2, c.s5, 2);
      MV.circle(ctx, P1.X(s.lam), P1.Y(r.cos), 5, c.s3);
      MV.circle(ctx, P2.X(s.lam), P2.Y(Math.min(r.d, 8)), 5, c.s5);
    };
    function show() {
      const r = masse(s.lam, s.th);
      v.readout.textContent = `fᵢ = (2; 1), fⱼ = (${fmt(r.g[0], 2)}; ${fmt(r.g[1], 2)})   fᵢ·fⱼ = ${fmt(r.dot, 2)}   ‖fᵢ‖ = ${fmt(Math.hypot(...fi), 3)}, ‖fⱼ‖ = ${fmt(Math.hypot(...r.g), 3)}\nsim_cos = ${fmt(r.cos, 3)} (= cos ${s.th}°)   d = ‖fᵢ − fⱼ‖ = ${fmt(r.d, 3)}`;
      cv.draw();
    }
    MV.slider(v.controls, { label: "Längenfaktor von fⱼ", min: 0.2, max: 3, step: 0.1, value: s.lam, digits: 1, oninput: (x) => { s.lam = x; show(); } });
    MV.slider(v.controls, { label: "Winkel zwischen fᵢ und fⱼ", min: 0, max: 180, step: 5, value: s.th, fmt: (x) => x + "°", oninput: (x) => { s.th = x; show(); } });
    show();
  });

  /* ---------- Multi-Scale-Heatmap ---------- */
  MV.viz("k8-multiscale", function (v) {
    const W = 48, H = 36;
    const s = { crop: 8, multi: true, patch: 6 };
    // Zielobjekt: Vase mit Blüten
    const ziel = (x, y) => (x >= 20 && x < 26 && y >= 20 && y < 30) || Math.hypot(x - 22.5, y - 15) < 5;
    const maske = [];
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) maske.push(ziel(x + 0.5, y + 0.5) ? 1 : 0);
    // Summentabelle für schnelle Anteile
    const SAT = Array.from({ length: H + 1 }, () => new Array(W + 1).fill(0));
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) SAT[y + 1][x + 1] = maske[y * W + x] + SAT[y][x + 1] + SAT[y + 1][x] - SAT[y][x];
    function anteil(x0, y0, x1, y1) {
      x0 = M.clamp(Math.round(x0), 0, W); x1 = M.clamp(Math.round(x1), 0, W); y0 = M.clamp(Math.round(y0), 0, H); y1 = M.clamp(Math.round(y1), 0, H);
      const n = (x1 - x0) * (y1 - y0);
      return n > 0 ? (SAT[y1][x1] - SAT[y0][x1] - SAT[y1][x0] + SAT[y0][x0]) / n : 0;
    }
    function skala(g) {
      // Ausschnitte der Größe g mit Schrittweite g/2, Wert = Objektanteil, dann bilinear interpoliert
      const st = g / 2, nx = Math.floor((W - g) / st) + 1, ny = Math.floor((H - g) / st) + 1;
      const val = [];
      for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) val.push(anteil(i * st, j * st, i * st + g, j * st + g));
      const out = new Array(W * H);
      for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
        const u = M.clamp((x + 0.5 - g / 2) / st, 0, nx - 1), w2 = M.clamp((y + 0.5 - g / 2) / st, 0, ny - 1);
        const i0 = Math.floor(u), j0 = Math.floor(w2), i1 = Math.min(i0 + 1, nx - 1), j1 = Math.min(j0 + 1, ny - 1);
        const fu = u - i0, fv = w2 - j0;
        const a = val[j0 * nx + i0] * (1 - fu) + val[j0 * nx + i1] * fu;
        const b = val[j1 * nx + i0] * (1 - fu) + val[j1 * nx + i1] * fu;
        out[y * W + x] = a * (1 - fv) + b * fv;
      }
      return { out, n: nx * ny };
    }
    function berechne() {
      const gr = s.multi ? [s.crop, s.crop * 2].filter((g) => g <= H) : [s.crop];
      let sum = new Array(W * H).fill(0), n = 0;
      gr.forEach((g) => { const r = skala(g); n += r.n; r.out.forEach((x, i) => { sum[i] += x / gr.length; }); });
      const mx = Math.max(...sum) || 1;
      const heat = sum.map((x) => x / mx);
      const p = s.patch, px = Math.ceil(W / p), py = Math.ceil(H / p);
      const patch = new Array(W * H);
      for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
        const i = Math.floor(x / p), j = Math.floor(y / p);
        patch[y * W + x] = anteil(i * p, j * p, i * p + p, j * p + p);
      }
      const pm = Math.max(...patch) || 1;
      const patchN = patch.map((x) => x / pm);
      const mae = (a) => a.reduce((acc, x, i) => acc + Math.abs(x - maske[i]), 0) / a.length;
      return { heat, patch: patchN, n, gr, np: px * py, eH: mae(heat), eP: mae(patchN) };
    }
    const cv = MV.canvas(v.stage, { width: 640, height: 210, label: "Bild, Multi-Scale-Heatmap und Patch-Features" });
    cv.drawFn = (ctx, w, h, c) => {
      const r = berechne();
      const ps = 4, top = 30, gap = (w - 3 * W * ps) / 4;
      const xs = [gap, 2 * gap + W * ps, 3 * gap + 2 * W * ps];
      // Bild
      const x0 = xs[0];
      ctx.fillStyle = c.surface2; ctx.fillRect(x0, top, W * ps, H * ps);
      ctx.fillStyle = c.s1; ctx.globalAlpha = 0.35; ctx.fillRect(x0 + 32 * ps, top + 4 * ps, 12 * ps, 10 * ps); ctx.globalAlpha = 1;
      ctx.fillStyle = c.muted; ctx.fillRect(x0 + 6 * ps, top + 30 * ps, 38 * ps, 3 * ps);
      ctx.fillRect(x0 + 4 * ps, top + 20 * ps, 8 * ps, 10 * ps);
      ctx.fillStyle = c.s4; ctx.fillRect(x0 + 20 * ps, top + 20 * ps, 6 * ps, 10 * ps);
      ctx.fillStyle = c.s2; MV.circle(ctx, x0 + 22.5 * ps, top + 15 * ps, 5 * ps, c.s2);
      MV.text(ctx, "Bild, Prompt »Vase mit Blumen«", x0, top - 10, { size: 11, color: c.muted });
      const karte = (xx, werte, titel) => {
        ctx.fillStyle = c.surface2; ctx.fillRect(xx, top, W * ps, H * ps);
        ctx.fillStyle = c.s2;
        for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
          ctx.globalAlpha = werte[y * W + x];
          ctx.fillRect(xx + x * ps, top + y * ps, ps, ps);
        }
        ctx.globalAlpha = 1;
        // Objektumriss
        ctx.save(); ctx.strokeStyle = c.text; ctx.lineWidth = 1; ctx.setLineDash([3, 3]);
        ctx.strokeRect(xx + 20 * ps, top + 20 * ps, 6 * ps, 10 * ps);
        ctx.beginPath(); ctx.arc(xx + 22.5 * ps, top + 15 * ps, 5 * ps, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
        MV.text(ctx, titel, xx, top - 10, { size: 11, color: c.muted });
      };
      karte(xs[1], r.heat, "Multi-Scale, interpoliert");
      karte(xs[2], r.patch, "ein Feature pro Patch");
      // Ausschnittraster andeuten
      ctx.save(); ctx.strokeStyle = c.s5; ctx.lineWidth = 1.5;
      ctx.strokeRect(xs[0] + 0.5, top + 0.5, s.crop * ps, s.crop * ps);
      ctx.strokeRect(xs[0] + s.crop / 2 * ps + 0.5, top + 0.5, s.crop * ps, s.crop * ps);
      ctx.strokeStyle = c.s3;
      for (let x = 0; x <= W; x += s.patch) { ctx.beginPath(); ctx.moveTo(xs[2] + x * ps, top); ctx.lineTo(xs[2] + x * ps, top + H * ps); ctx.globalAlpha = 0.5; ctx.stroke(); }
      for (let y = 0; y <= H; y += s.patch) { ctx.beginPath(); ctx.moveTo(xs[2], top + y * ps); ctx.lineTo(xs[2] + W * ps, top + y * ps); ctx.stroke(); }
      ctx.restore();
      MV.text(ctx, "violett: zwei Ausschnitte mit halber Überlappung", xs[0], top + H * ps + 18, { size: 10, color: c.muted });
      MV.text(ctx, "gestrichelt: wahre Objektgrenze, rot: hohe Ähnlichkeit", xs[1], top + H * ps + 34, { size: 10, color: c.muted });
    };
    function show() {
      const r = berechne();
      v.readout.textContent = `Multi-Scale: Ausschnittgrößen ${r.gr.join(" und ")} px, ${r.n} Ausschnitte = ${r.n} Feature-Vektoren, mittlerer Fehler zur Objektmaske ${fmt(r.eH, 3)}\nPatch: ${s.patch} × ${s.patch} px, ${r.np} Patches = ${r.np} Features bei ${W * 1} × ${H} Pixeln, mittlerer Fehler ${fmt(r.eP, 3)}`;
      cv.draw();
    }
    MV.slider(v.controls, { label: "Ausschnittgröße in px", min: 4, max: 24, step: 4, value: s.crop, digits: 0, oninput: (x) => { s.crop = x; show(); } });
    MV.checkbox(v.controls, { label: "zweite, doppelt so große Skala mitteln", value: true, onchange: (x) => { s.multi = x; show(); } });
    MV.slider(v.controls, { label: "Patchgröße in px", min: 2, max: 12, step: 2, value: s.patch, digits: 0, oninput: (x) => { s.patch = x; show(); } });
    show();
  });

  /* ---------- Speicherbedarf ---------- */
  const groesse = (b) => {
    const E = [["TB", 1e12], ["GB", 1e9], ["MB", 1e6], ["kB", 1e3]];
    for (const [u, f] of E) if (b >= f) return fmt(b / f, b / f < 10 ? 2 : 1) + " " + u;
    return fmt(b, 0) + " B";
  };
  MV.viz("k8-speicher", function (v) {
    const s = { L: 10, r: 0.1, form: "raum", dim: 512, byte: 4 };
    function calc(L) {
      const n1 = Math.round(L / s.r);
      const hz = s.form === "2d" ? 1 : s.form === "raum" ? Math.round(2 / s.r) : n1;
      const n = n1 * n1 * hz;
      const occ = n * 1 * s.byte, rgb = n * 4 * s.byte, feat = n * (4 + s.dim) * s.byte;
      return { n, n1, hz, occ, rgb, feat };
    }
    const cv = MV.canvas(v.stage, { width: 640, height: 300, label: "Speicherbedarf verschiedener Karteneinträge" });
    cv.drawFn = (ctx, w, h, c) => {
      const r = calc(s.L);
      // Balken auf log. Achse von 1 kB bis 10 TB
      const x0 = 110, x1 = 300, lo = 3, hi = 13;
      const X = (b) => x0 + (Math.log10(Math.max(b, 1e3)) - lo) / (hi - lo) * (x1 - x0);
      MV.text(ctx, "Speicher je Karte (log)", 10, 22, { size: 12, bold: true });
      [3, 6, 9, 12].forEach((e) => {
        ctx.strokeStyle = c.grid; ctx.beginPath(); ctx.moveTo(X(10 ** e), 34); ctx.lineTo(X(10 ** e), 230); ctx.stroke();
        MV.text(ctx, ["1 kB", "1 MB", "1 GB", "1 TB"][(e - 3) / 3], X(10 ** e), 246, { size: 10, color: c.muted, align: "center" });
      });
      const B = [["p_occ", "1 Wert", r.occ, c.s3], ["+ p_rgb", "4 Werte", r.rgb, c.s1], ["+ p_feat", (4 + s.dim) + " Werte", r.feat, c.s2]];
      B.forEach(([lab, sub, val, col], i) => {
        const y = 48 + i * 62;
        MV.text(ctx, lab, 10, y + 14, { size: 12, bold: true, color: col });
        MV.text(ctx, sub, 10, y + 30, { size: 10, color: c.muted });
        ctx.fillStyle = col; ctx.fillRect(x0, y, X(val) - x0, 26);
        MV.text(ctx, groesse(val), x0 + 4, y + 44, { size: 11, color: c.text });
      });
      // Lineare Skalierung über Zellanzahl
      const px = 380, pw = w - px - 16;
      const nmax = r.n * 2;
      const ymax = r.feat * 2;
      const P = MV.plot(ctx, { x: px, y: 20, w: pw, h: 210, xmin: 0, xmax: nmax, ymin: 0, ymax, xticks: [0, nmax / 2, nmax], yticks: [0, ymax / 2, ymax],
        xfmt: (t) => (t === 0 ? "0" : t >= 1e6 ? fmt(t / 1e6, 1) + " Mio" : fmt(t / 1e3, 0) + " T"), yfmt: (t) => (t === 0 ? "0" : groesse(t)), xlabel: "Zellanzahl n", ylabelOffset: 0 }, c);
      MV.line(ctx, [[P.X(0), P.Y(0)], [P.X(nmax), P.Y(r.feat * 2)]], c.s2, 2);
      MV.line(ctx, [[P.X(0), P.Y(0)], [P.X(nmax), P.Y(r.occ * 2)]], c.s3, 2);
      MV.circle(ctx, P.X(r.n), P.Y(r.feat), 5, c.s2);
      MV.circle(ctx, P.X(r.n), P.Y(r.occ), 5, c.s3);
      MV.text(ctx, "mit Feature, O(n)", P.X(nmax * 0.52), P.Y(r.feat * 1.04) - 14, { size: 11, color: c.s2, align: "right" });
      MV.text(ctx, "nur Occupancy", P.X(nmax) - 4, P.Y(0) - 8, { size: 11, color: c.s3, align: "right" });
    };
    function show() {
      const r = calc(s.L);
      const fz = s.form === "2d" ? `${r.n1} · ${r.n1}` : `${r.n1} · ${r.n1} · ${r.hz}`;
      v.readout.textContent = `Zellen ${fz} = ${r.n.toLocaleString("de-DE")}   Werte je Eintrag 1 + 3 + ${s.dim} = ${4 + s.dim}   je Eintrag ${(4 + s.dim) * s.byte} Byte\nOccupancy ${groesse(r.occ)}   mit Farbe ${groesse(r.rgb)}   mit Feature ${groesse(r.feat)}   Faktor ${4 + s.dim}\nDoppelte Kantenlänge: Faktor ${s.form === "2d" ? 4 : s.form === "raum" ? 4 : 8} bei den Zellen, also ${groesse(calc(s.L * 2).feat)} mit Feature`;
      cv.draw();
    }
    MV.slider(v.controls, { label: "Kantenlänge L in m", min: 2, max: 50, step: 1, value: s.L, digits: 0, oninput: (x) => { s.L = x; show(); } });
    MV.select(v.controls, { label: "Auflösung r", options: [["0.05", "5 cm"], ["0.1", "10 cm"], ["0.2", "20 cm"], ["0.5", "50 cm"]], value: "0.1", onchange: (x) => { s.r = Number(x); show(); } });
    MV.select(v.controls, { label: "Karte", options: [["2d", "2D, L × L"], ["raum", "3D, L × L × 2 m"], ["wuerfel", "3D, L × L × L"]], value: "raum", onchange: (x) => { s.form = x; show(); } });
    MV.select(v.controls, { label: "Feature-Dimension", options: [["512", "512 (F12)"], ["768", "768"], ["1024", "1024"]], value: "512", onchange: (x) => { s.dim = Number(x); show(); } });
    MV.select(v.controls, { label: "Datentyp", options: [["4", "float32, 4 Byte"], ["2", "float16, 2 Byte"]], value: "4", onchange: (x) => { s.byte = Number(x); show(); } });
    show();
  });

  /* ---------- Quadtree und Knowledge Graph ---------- */
  MV.viz("k8-hierarchie", function (v) {
    const RAUM = [
      { name: "Küche", r: [0, 0, 6, 7], obj: [["Herd", [0.5, 0.4, 2, 1.4]], ["Spüle", [2.6, 0.4, 4, 1.2]], ["Kühlschrank", [4.6, 0.3, 5.7, 1.6]]] },
      { name: "Wohnzimmer", r: [6, 0, 16, 10], obj: [["Sofa", [8, 1, 12, 2.5]], ["Tisch", [9, 5, 11, 7]], ["TV", [13, 8.4, 15.6, 9.2]]] },
      { name: "Bad", r: [0, 7, 6, 16], obj: [["Dusche", [0.4, 13.5, 2.5, 15.6]], ["Waschbecken", [4, 14.6, 5.6, 15.6]]] },
      { name: "Schlafzimmer", r: [6, 10, 16, 16], obj: [["Bett", [10, 12, 14, 15.6]], ["Schrank", [6.4, 14.4, 8, 15.8]]] }
    ];
    const OBJ = [];
    RAUM.forEach((R, ri) => R.obj.forEach(([n, b]) => OBJ.push({ n, b, ri })));
    const s = { tiefe: 5, ziel: "Herd", offen: [true, false, false, false] };
    const schneidet = (a, b) => a[0] < b[2] && a[2] > b[0] && a[1] < b[3] && a[3] > b[1];
    const innen = (a, b) => a[0] >= b[0] && a[2] <= b[2] && a[1] >= b[1] && a[3] <= b[3];
    function baum(box, d) {
      const node = { box, d, kinder: null };
      const teilt = d < s.tiefe && OBJ.some((o) => schneidet(box, o.b) && !innen(box, o.b));
      if (teilt) {
        const [x0, y0, x1, y1] = box, mx = (x0 + x1) / 2, my = (y0 + y1) / 2;
        node.kinder = [[x0, y0, mx, my], [mx, y0, x1, my], [x0, my, mx, y1], [mx, my, x1, y1]].map((b) => baum(b, d + 1));
      }
      return node;
    }
    const zaehle = (n) => (n.kinder ? 1 + n.kinder.reduce((a, k) => a + zaehle(k), 0) : 1);
    const blaetter = (n, out) => { if (n.kinder) n.kinder.forEach((k) => blaetter(k, out)); else out.push(n); return out; };
    function pfad(root, p) {
      const out = [root];
      let n = root;
      while (n.kinder) { n = n.kinder.find((k) => p[0] >= k.box[0] && p[0] < k.box[2] && p[1] >= k.box[1] && p[1] < k.box[3]); out.push(n); }
      return out;
    }
    const zielObj = () => OBJ.find((o) => o.n === s.ziel);
    const cv = MV.canvas(v.stage, { width: 640, height: 340, label: "Quadtree einer Wohnung und Knowledge Graph" });
    const MS = 300, mx0 = 14, my0 = 24, msc = MS / 16;
    const MX = (x) => mx0 + x * msc, MY = (y) => my0 + y * msc;
    let knoten = [];
    cv.drawFn = (ctx, w, h, c) => {
      const root = baum([0, 0, 16, 16], 0);
      const o = zielObj(), mitte = [(o.b[0] + o.b[2]) / 2, (o.b[1] + o.b[3]) / 2];
      const pf = pfad(root, mitte);
      // Räume
      RAUM.forEach((R, i) => {
        ctx.fillStyle = i % 2 ? c.surface2 : c.surface; ctx.fillRect(MX(R.r[0]), MY(R.r[1]), (R.r[2] - R.r[0]) * msc, (R.r[3] - R.r[1]) * msc);
      });
      pf.forEach((n, i) => { ctx.fillStyle = c.s1; ctx.globalAlpha = 0.08 + 0.06 * i; ctx.fillRect(MX(n.box[0]), MY(n.box[1]), (n.box[2] - n.box[0]) * msc, (n.box[3] - n.box[1]) * msc); });
      ctx.globalAlpha = 1;
      OBJ.forEach((ob) => {
        ctx.fillStyle = ob.n === s.ziel ? c.s2 : c.muted;
        ctx.fillRect(MX(ob.b[0]), MY(ob.b[1]), (ob.b[2] - ob.b[0]) * msc, (ob.b[3] - ob.b[1]) * msc);
      });
      ctx.strokeStyle = c.grid; ctx.lineWidth = 1;
      blaetter(root, []).forEach((n) => ctx.strokeRect(MX(n.box[0]) + 0.5, MY(n.box[1]) + 0.5, (n.box[2] - n.box[0]) * msc - 1, (n.box[3] - n.box[1]) * msc - 1));
      const last = pf[pf.length - 1];
      ctx.strokeStyle = c.s1; ctx.lineWidth = 2; ctx.strokeRect(MX(last.box[0]), MY(last.box[1]), (last.box[2] - last.box[0]) * msc, (last.box[3] - last.box[1]) * msc);
      RAUM.forEach((R) => etikett(ctx, R.name, MX(R.r[0]) + 4, MY(R.r[3]) - 5, { size: 11, color: c.text }, c.surface));
      MV.text(ctx, "Quadtree (2D-Schnitt eines Octrees)", mx0, 14, { size: 11, color: c.muted });
      // Graph
      knoten = [];
      const box = (x, y, t, an, typ, extra) => {
        ctx.font = "11px system-ui, sans-serif";
        const bw = Math.max(ctx.measureText(t).width + 12, 40), bh = 20;
        ctx.fillStyle = an ? c.s1 : c.surface; ctx.strokeStyle = an ? c.s1 : c.muted; ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.rect(x - bw / 2, y - bh / 2, bw, bh); ctx.fill(); ctx.stroke();
        MV.text(ctx, t, x, y + 4, { size: 11, align: "center", color: an ? c.bg : c.text });
        knoten.push({ x0: x - bw / 2, x1: x + bw / 2, y0: y - bh / 2, y1: y + bh / 2, typ, extra });
      };
      MV.text(ctx, "Knowledge Graph, »Teil von«", 330, 14, { size: 11, color: c.muted });
      const rx = 446, ox2 = 568, wx = 358, wy = 170;
      const ry = (i) => 50 + i * 80;
      RAUM.forEach((R, i) => MV.line(ctx, [[wx, wy], [rx, ry(i)]], o.ri === i ? c.s1 : c.grid, o.ri === i ? 2.5 : 1.2));
      RAUM.forEach((R, i) => {
        if (!s.offen[i]) return;
        R.obj.forEach(([n], j) => MV.line(ctx, [[rx, ry(i)], [ox2, ry(i) - 22 + j * 22]], n === s.ziel ? c.s1 : c.grid, n === s.ziel ? 2.5 : 1.2));
      });
      box(wx, wy, "Wohnung", true, "root");
      RAUM.forEach((R, i) => {
        box(rx, ry(i), R.name + (s.offen[i] ? " ▾" : " ▸"), o.ri === i, "raum", i);
        if (s.offen[i]) R.obj.forEach(([n], j) => box(ox2, ry(i) - 22 + j * 22, n, n === s.ziel, "obj", n));
      });
    };
    function show() {
      const root = baum([0, 0, 16, 16], 0);
      const o = zielObj(), mitte = [(o.b[0] + o.b[2]) / 2, (o.b[1] + o.b[3]) / 2];
      const pf = pfad(root, mitte);
      const R = RAUM[o.ri];
      const dicht = 4 ** s.tiefe;
      v.readout.textContent = `Abfrage »${s.ziel}«: Wohnung → ${R.name} → ${s.ziel}   Graph: ${RAUM.length} Räume + ${R.obj.length} Objekte = ${RAUM.length + R.obj.length} Vergleiche statt ${OBJ.length} flach\nQuadtree: Pfad über ${pf.length} Zellen (Tiefe ${pf.length - 1}), Baum hat ${zaehle(root)} Knoten   dichtes Gitter auf Tiefe ${s.tiefe}: 4^${s.tiefe} = ${dicht} Zellen, flache Suche im ungünstigsten Fall über alle`;
      cv.draw();
    }
    MV.drag(cv, {
      down(p) {
        const k = knoten.find((n) => p.x >= n.x0 && p.x <= n.x1 && p.y >= n.y0 && p.y <= n.y1);
        if (k && k.typ === "raum") { s.offen[k.extra] = !s.offen[k.extra]; show(); }
        if (k && k.typ === "obj") { s.ziel = k.extra; sel.set(k.extra); show(); }
        return false;
      }
    });
    const sel = MV.select(v.controls, { label: "Abfrage", options: OBJ.map((o) => o.n), value: s.ziel, onchange: (x) => {
      s.ziel = x;
      s.offen[zielObj().ri] = true;
      show();
    } });
    MV.slider(v.controls, { label: "maximale Tiefe", min: 1, max: 6, step: 1, value: s.tiefe, digits: 0, oninput: (x) => { s.tiefe = x; show(); } });
    show();
  });
})();
