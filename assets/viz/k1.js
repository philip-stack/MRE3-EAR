/* Visualisierungen Kapitel 1, SLAM Grundlagen */
(function () {
  "use strict";
  const { M, fmt } = MV;
  const NS = "http://www.w3.org/2000/svg";
  const deg = (r) => fmt(r * 180 / Math.PI, 1) + "°";

  /* SVG-Hilfen für die Schaubilder */
  function svgRoot(stage, w, h, label) {
    const svg = document.createElementNS(NS, "svg");
    svg.setAttribute("viewBox", "0 0 " + w + " " + h);
    svg.setAttribute("role", "img");
    svg.setAttribute("aria-label", label);
    stage.appendChild(svg);
    return svg;
  }
  function mk(parent, tag, attrs, txt) {
    const e = document.createElementNS(NS, tag);
    Object.entries(attrs || {}).forEach(([k, val]) => e.setAttribute(k, val));
    if (txt !== undefined) e.textContent = txt;
    parent.appendChild(e);
    return e;
  }
  function marker(svg, id, farbe) {
    const defs = mk(svg, "defs", {});
    const m = mk(defs, "marker", { id, viewBox: "0 0 10 10", refX: 9, refY: 5, markerWidth: 7, markerHeight: 7, orient: "auto-start-reverse" });
    mk(m, "path", { d: "M0,0 L10,5 L0,10 z", style: "fill:" + farbe });
  }
  /* Box mit mehrzeiligem, zentriertem Text */
  function box(parent, x, y, w, h, t, o) {
    o = o || {};
    const g = mk(parent, "g", {});
    const r = mk(g, "rect", { x, y, width: w, height: h, rx: o.rx === undefined ? 5 : o.rx, style: "fill:var(--surface);stroke:var(--border);stroke-width:1.5" + (o.dash ? ";stroke-dasharray:5 4" : "") });
    const zeilen = t.split("\n");
    const tx = zeilen.map((line, i) => mk(g, "text", { x: x + w / 2, y: y + h / 2 + 4 + (i - (zeilen.length - 1) / 2) * 14, "text-anchor": "middle", style: "fill:var(--text);font:" + (o.bold ? "600 " : "") + "12px system-ui,sans-serif" }, line));
    return { g, r, tx };
  }
  function label(parent, x, y, t, o) {
    o = o || {};
    return mk(parent, "text", { x, y, "text-anchor": o.anchor || "start", style: "fill:" + (o.color || "var(--muted)") + ";font:" + (o.weight ? o.weight + " " : "") + (o.size || 11) + "px system-ui,sans-serif" }, t);
  }

  /* ---------- Konzept eines autonomen Roboters (F6, F10) ---------- */
  MV.viz("k1-autonom", function (v) {
    const svg = svgRoot(v.stage, 640, 420, "Konzept eines autonomen mobilen Roboters");
    marker(svg, "k1pa", "var(--muted)");
    const ebene = mk(svg, "g", {});
    const B = {
      kb: [80, 8, 170, 30, "Knowledge, Data Base"],
      mission: [390, 8, 170, 30, "Mission Commands"],
      loc: [70, 70, 190, 46, "Localization\nMap Building"],
      cog: [380, 70, 190, 46, "Cognition\nPath Planning"],
      info: [70, 180, 190, 46, "Information Extraction\nand Interpretation"],
      exec: [380, 180, 190, 46, "Path\nExecution"],
      sens: [70, 285, 190, 40, "Sensing"],
      act: [380, 285, 190, 40, "Acting"],
      env: [235, 360, 170, 46, "Real World\nEnvironment"]
    };
    const E = [
      { id: "sens-info", d: "M165,285 L165,226", lab: "Raw data", lx: 172, ly: 262 },
      { id: "info-loc", d: "M165,180 L165,116", lab: "Environment Model, Local Map", lx: 172, ly: 152 },
      { id: "loc-cog", d: "M260,93 L380,93", lab: "»Position«, Global Map", lx: 320, ly: 86, anchor: "middle" },
      { id: "cog-exec", d: "M475,116 L475,180", lab: "Path", lx: 482, ly: 152 },
      { id: "exec-act", d: "M475,226 L475,285", lab: "Actuator Commands", lx: 482, ly: 262 },
      { id: "act-env", d: "M475,325 L475,383 L405,383", lab: "", lx: 0, ly: 0 },
      { id: "env-sens", d: "M235,383 L165,383 L165,325", lab: "", lx: 0, ly: 0 },
      { id: "kb-loc", d: "M165,38 L165,70", lab: "", lx: 0, ly: 0, beide: true },
      { id: "mis-cog", d: "M475,38 L475,70", lab: "", lx: 0, ly: 0 }
    ];
    E.forEach((e) => {
      const p = mk(ebene, "path", { d: e.d, "marker-end": "url(#k1pa)", style: "fill:none;stroke:var(--muted);stroke-width:1.5" });
      if (e.beide) p.setAttribute("marker-start", "url(#k1pa)");
      if (e.lab) label(ebene, e.lx, e.ly, e.lab, { anchor: e.anchor });
    });
    const boxen = {};
    Object.entries(B).forEach(([k, [x, y, w, h, t]]) => { boxen[k] = box(ebene, x, y, w, h, t, { rx: k === "env" ? 20 : 5, bold: k !== "kb" && k !== "mission" }); });
    // Seitenbeschriftungen
    const lp = label(ebene, 0, 0, "Perception", { weight: 600, size: 12, anchor: "middle", color: "var(--text)" });
    lp.setAttribute("transform", "translate(40,200) rotate(-90)");
    const lm = label(ebene, 0, 0, "Motion Control", { weight: 600, size: 12, anchor: "middle", color: "var(--text)" });
    lm.setAttribute("transform", "translate(600,200) rotate(90)");
    // Kreislauf als laufender Punkt
    // unsichtbare Bahn durch alle Blöcke des Kreislaufs
    const kreis = [mk(svg, "path", { d: "M165,383 L165,93 L475,93 L475,383 Z", style: "fill:none;stroke:none" })];
    const punkt = mk(svg, "circle", { r: 5, style: "fill:var(--s2)" });
    const legende = mk(svg, "g", {});
    const KURS = {
      loc: ["PROB · MRE 2", "var(--s1)"], info: ["PROB · MRE 2", "var(--s1)"], sens: ["MVSR · MRE 2", "var(--s3)"],
      cog: ["BMR 5 · MSROB", "var(--s4)"], exec: ["BMR 5 · MSROB", "var(--s4)"], act: ["BMR 5 · MSROB", "var(--s4)"]
    };
    const SLAM = { loc: "var(--s2)", info: "var(--s1)", sens: "var(--s1)" };
    let modus = "konzept";
    function show() {
      legende.innerHTML = "";
      Object.entries(boxen).forEach(([k, b]) => {
        let farbe = null;
        if (modus === "kurse" && KURS[k]) farbe = KURS[k][1];
        if (modus === "slam" && SLAM[k]) farbe = SLAM[k];
        b.r.setAttribute("style", "fill:" + (farbe || "var(--surface)") + ";fill-opacity:" + (farbe ? 0.2 : 1) + ";stroke:" + (farbe || "var(--border)") + ";stroke-width:" + (farbe ? 2.5 : 1.5));
      });
      const eintraege = modus === "kurse" ? [["PROB · MRE 2", "var(--s1)"], ["MVSR · MRE 2", "var(--s3)"], ["BMR 5 · MSROB", "var(--s4)"]]
        : modus === "slam" ? [["SLAM", "var(--s2)"], ["Eingänge für SLAM", "var(--s1)"]] : [];
      eintraege.forEach(([t, f], i) => {
        mk(legende, "rect", { x: 450, y: 352 + i * 20, width: 14, height: 14, rx: 3, style: "fill:" + f });
        label(legende, 470, 364 + i * 20, t, { color: "var(--text)", size: 12 });
      });
      v.readout.textContent = modus === "kurse"
        ? "F10: Localization/Map Building und Information Extraction aus PROB (MRE 2), Sensing aus MVSR (MRE 2), Motion Control aus BMR 5 (MSROB)."
        : modus === "slam"
          ? "SLAM erledigt Localization und Map Building gleichzeitig. Es braucht dafür die extrahierten Informationen aus den Sensordaten."
          : "Kreislauf: Sensing → Raw data → Information Extraction → Local Map → Localization/Map Building → Position, Global Map → Path Planning → Path → Path Execution → Actuator Commands → Acting → Umgebung → Sensing.";
    }
    let s = 0;
    const len = kreis.map((p) => p.getTotalLength());
    const gesamt = len.reduce((a, b) => a + b, 0);
    const lpLoop = MV.loop((dt) => {
      s = (s + dt * 120) % gesamt;
      let rest = s, i = 0;
      while (i < len.length - 1 && rest > len[i]) { rest -= len[i]; i++; }
      const pt = kreis[i].getPointAtLength(Math.min(rest, len[i]));
      punkt.setAttribute("cx", pt.x); punkt.setAttribute("cy", pt.y);
    });
    const p0 = kreis[0].getPointAtLength(0);
    punkt.setAttribute("cx", p0.x); punkt.setAttribute("cy", p0.y);
    const play = MV.button(v.controls, "⏸ Pause", () => { if (lpLoop.running) { lpLoop.stop(); play.textContent = "▶ Start"; } else { lpLoop.start(); play.textContent = "⏸ Pause"; } }, "primary");
    MV.select(v.controls, { label: "Ansicht", options: [["konzept", "Konzept (F6)"], ["kurse", "Bekannte Inhalte (F10)"], ["slam", "Wo sitzt SLAM?"]], value: modus, onchange: (x) => { modus = x; show(); } });
    lpLoop.start();
    show();
  });

  /* ---------- Regelkreis a und b (F7) ---------- */
  MV.viz("k1-regelkreis", function (v) {
    const svg = svgRoot(v.stage, 640, 300, "Regelkreis der Regelungstechnik und Roboter im Regelkreis");
    marker(svg, "k1pr", "var(--muted)");
    const ga = mk(svg, "g", {}), gb = mk(svg, "g", {});
    // a: klassischer Regelkreis
    label(ga, 20, 24, "a  Regelungstechnik", { weight: 600, size: 13, color: "var(--text)" });
    label(ga, 20, 96, "Command", { color: "var(--text)", size: 12 });
    label(ga, 20, 110, "Signal", { color: "var(--text)", size: 12 });
    mk(ga, "circle", { cx: 150, cy: 100, r: 12, style: "fill:var(--surface);stroke:var(--border);stroke-width:1.5" });
    label(ga, 132, 90, "+", { color: "var(--text)", size: 13, anchor: "middle" });
    label(ga, 162, 128, "−", { color: "var(--text)", size: 14, anchor: "middle" });
    box(ga, 210, 80, 120, 40, "Controller");
    box(ga, 420, 80, 110, 40, "Process");
    label(ga, 375, 92, "Control Signal", { anchor: "middle" });
    label(ga, 600, 92, "Output", { color: "var(--text)", size: 12, anchor: "middle" });
    label(ga, 345, 196, "Feedback, Regelabweichung = Command − Output", { anchor: "middle" });
    [
      ["Command Signal → Summierstelle", "M75,100 L138,100"],
      ["Regelabweichung → Controller", "M162,100 L210,100"],
      ["Controller → Control Signal → Process", "M330,100 L420,100"],
      ["Process → Output", "M530,100 L620,100"],
      ["Output → Rückführung zur Summierstelle", "M570,100 L570,175 L150,175 L150,112"]
    ].forEach(([t, d]) => mk(ga, "path", { d, "marker-end": "url(#k1pr)", style: "fill:none;stroke:var(--muted);stroke-width:1.5" }));
    const notizA = label(ga, 320, 250, "Strecke = Process, Regler = Controller", { anchor: "middle", color: "var(--accent)", size: 12, weight: 600 });
    // b: Roboter im Regelkreis
    label(gb, 20, 24, "b  Roboterverhalten", { weight: 600, size: 13, color: "var(--text)" });
    mk(gb, "rect", { x: 30, y: 62, width: 580, height: 118, rx: 6, style: "fill:none;stroke:var(--muted);stroke-width:1.2;stroke-dasharray:5 4" });
    label(gb, 600, 172, "Robot System", { anchor: "end", color: "var(--text)", size: 11, weight: 600 });
    const bS = box(gb, 50, 100, 110, 40, "Sensors");
    const bP = box(gb, 245, 85, 150, 70, "Perception\nMapping\nPlanning");
    const bA = box(gb, 480, 100, 110, 40, "Actuators");
    label(gb, 320, 22, "Task", { color: "var(--text)", size: 12, anchor: "middle" });
    label(gb, 202, 110, "Sensed Values", { anchor: "middle" });
    label(gb, 437, 110, "Actions", { anchor: "middle" });
    mk(gb, "rect", { x: 30, y: 222, width: 580, height: 34, rx: 4, style: "fill:var(--surface-2);stroke:var(--border);stroke-width:1.5" });
    label(gb, 320, 244, "Robot's Environment", { anchor: "middle", color: "var(--text)", size: 12, weight: 600 });
    [
      ["Task → Perception, Mapping, Planning", "M320,30 L320,85"],
      ["Sensors → Sensed Values → Perception, Mapping, Planning", "M160,120 L245,120"],
      ["Perception, Mapping, Planning → Actions → Actuators", "M395,120 L480,120"],
      ["Actuators wirken auf die Umgebung", "M535,140 L535,222"],
      ["Umgebung wird von den Sensoren gemessen", "M105,222 L105,140"]
    ].forEach(([t, d]) => mk(gb, "path", { d, "marker-end": "url(#k1pr)", style: "fill:none;stroke:var(--muted);stroke-width:1.5" }));
    const entspr = mk(gb, "g", {});
    label(entspr, 320, 284, "≙ Regler (Controller)", { anchor: "middle", color: "var(--accent)", size: 12, weight: 600 });
    label(entspr, 535, 284, "≙ Teil der Strecke", { anchor: "middle", color: "var(--s4)", size: 12, weight: 600 });
    label(entspr, 105, 284, "≙ Rückführung", { anchor: "middle", color: "var(--s3)", size: 12, weight: 600 });
    label(entspr, 320, 210, "Umgebung = Teil des Feedback-Loops", { anchor: "middle", color: "var(--s4)", size: 11 });
    // unsichtbare, lückenlose Bahnen für die laufenden Signalpunkte
    const bahn = (liste) => liste.map(([t, d]) => ({ t, p: mk(svg, "path", { d, style: "fill:none;stroke:none" }) }));
    const kreisA = bahn([
      ["Regelabweichung → Controller", "M162,100 L210,100"], ["Controller", "M210,100 L330,100"],
      ["Control Signal → Process", "M330,100 L420,100"], ["Process", "M420,100 L530,100"],
      ["Output", "M530,100 L570,100"], ["Rückführung des Outputs", "M570,100 L570,175 L150,175 L150,112"],
      ["Summierstelle, Command − Output", "M150,112 L150,100 L162,100"]
    ]);
    const kreisB = bahn([
      ["Sensed Values", "M160,120 L245,120"], ["Perception, Mapping, Planning (Regler)", "M245,120 L395,120"],
      ["Actions", "M395,120 L480,120"], ["Actuators", "M480,120 L535,120 L535,140"],
      ["Actuators wirken auf die Umgebung", "M535,140 L535,222"], ["Robot's Environment verändert sich", "M535,222 L535,239 L105,239 L105,222"],
      ["Sensors messen die Veränderung", "M105,222 L105,140"], ["Sensors", "M105,140 L105,120 L160,120"]
    ]);
    const punkte = [0, 1, 2].map(() => mk(svg, "circle", { r: 5, style: "fill:var(--s2)" }));
    let modus = "a", s = 0, zeigen = true;
    function aktiv() { return modus === "a" ? kreisA : kreisB; }
    function setze() {
      const kreis = aktiv();
      const len = kreis.map((k) => k.p.getTotalLength());
      const gesamt = len.reduce((a, b) => a + b, 0);
      let aktText = "";
      punkte.forEach((pt, n) => {
        let rest = (s + n * gesamt / 3) % gesamt, i = 0;
        while (i < len.length - 1 && rest > len[i]) { rest -= len[i]; i++; }
        const q = kreis[i].p.getPointAtLength(Math.min(rest, len[i]));
        pt.setAttribute("cx", q.x); pt.setAttribute("cy", q.y);
        if (n === 0) aktText = kreis[i].t;
      });
      return aktText;
    }
    function show() {
      ga.style.display = modus === "a" ? "" : "none";
      gb.style.display = modus === "b" ? "" : "none";
      entspr.style.display = zeigen ? "" : "none";
      notizA.style.display = zeigen ? "" : "none";
      const t = setze();
      v.readout.textContent = (modus === "a"
        ? "a: Die Stellgröße entsteht aus der Regelabweichung zwischen Command und gemessenem Output."
        : "b: Der Roboter ist Regler (Perception, Mapping, Planning) und mit Sensoren und Aktoren Teil der Strecke.") + "\nSignal gerade bei: " + t;
    }
    const lp = MV.loop((dt) => {
      s += dt * 110;
      const t = setze();
      const zeile = v.readout.textContent.split("\n")[0];
      v.readout.textContent = zeile + "\nSignal gerade bei: " + t;
    });
    const play = MV.button(v.controls, "⏸ Pause", () => { if (lp.running) { lp.stop(); play.textContent = "▶ Start"; } else { lp.start(); play.textContent = "⏸ Pause"; } }, "primary");
    MV.select(v.controls, { label: "Bild", options: [["a", "a Regelungstechnik"], ["b", "b Roboterverhalten"]], value: "a", onchange: (x) => { modus = x; s = 0; show(); } });
    MV.checkbox(v.controls, { label: "Entsprechung zu a zeigen", value: true, onchange: (x) => { zeigen = x; show(); } });
    show();
    lp.start();
  });

  /* ---------- Online vs. Full SLAM als graphisches Modell (F27) ---------- */
  MV.viz("k1-graphmodell", function (v) {
    const s = { modus: "online", T: 3, N: 4 };
    const SUB = "₀₁₂₃₄₅₆₇₈₉";
    const sub = (n) => String(n).split("").map((d) => SUB[+d]).join("");
    const cv = MV.canvas(v.stage, { width: 640, height: 320, label: "Graphisches Modell von Online und Full SLAM" });
    cv.drawFn = (ctx, w, h, c) => {
      const T = s.T, dx = (w - 120) / T;
      const X = (i) => 90 + dx * (i + 0.5);
      const yx = 70, yu = 140, yz = 190, ym = 278, r = 19;
      const geschaetzt = (i) => s.modus === "full" || i === T - 1;
      // Hinterlegung der geschätzten Variablen
      ctx.save();
      ctx.fillStyle = c.accent; ctx.globalAlpha = 0.14;
      const rr = (x, y, ww, hh) => { ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(x, y, ww, hh, 14); else ctx.rect(x, y, ww, hh); ctx.fill(); };
      if (s.modus === "full") rr(X(0) - 32, yx - 30, X(T - 1) - X(0) + 64, 60);
      else rr(X(T - 1) - 32, yx - 30, 64, 60);
      rr(w / 2 - 32, ym - 30, 64, 60);
      ctx.restore();
      const pfeil = (x1, y1, x2, y2) => {
        const a = Math.atan2(y2 - y1, x2 - x1);
        MV.arrow(ctx, x1 + r * Math.cos(a), y1 + r * Math.sin(a), x2 - r * Math.cos(a), y2 - r * Math.sin(a), c.muted, 1.4, 8);
      };
      for (let i = 0; i < T; i++) {
        if (i > 0) pfeil(X(i - 1), yx, X(i), yx);
        pfeil(X(i) - 42, yu, X(i), yx);
        pfeil(X(i), yx, X(i), yz);
        pfeil(w / 2, ym, X(i), yz);
      }
      const knoten = (x, y, t, est, weg) => {
        MV.circle(ctx, x, y, r, est ? c.accent : c.surface2, weg ? c.muted : c.border, 1.5);
        if (weg) { ctx.save(); ctx.setLineDash([3, 3]); MV.circle(ctx, x, y, r + 4, null, c.muted, 1); ctx.restore(); }
        MV.text(ctx, t, x, y + 5, { size: 14, align: "center", color: est ? c.bg : c.text, bold: est });
      };
      for (let i = 0; i < T; i++) {
        knoten(X(i), yx, "x" + sub(i + 1), geschaetzt(i), !geschaetzt(i));
        knoten(X(i) - 42, yu, "u" + sub(i + 1), false);
        knoten(X(i), yz, "z" + sub(i + 1), false);
      }
      knoten(w / 2, ym, "m", true);
      MV.text(ctx, "Posen", 12, yx + 5, { size: 12, color: c.muted });
      MV.text(ctx, "Controls", 12, yu + 5, { size: 12, color: c.muted });
      MV.text(ctx, "Messungen", 12, yz + 5, { size: 12, color: c.muted });
      MV.text(ctx, "Karte", 12, ym + 5, { size: 12, color: c.muted });
      MV.circle(ctx, w - 150, ym - 12, 7, c.accent);
      MV.text(ctx, "geschätzt", w - 138, ym - 8, { size: 12, color: c.text });
      MV.circle(ctx, w - 150, ym + 10, 7, c.surface2, c.border, 1);
      MV.text(ctx, "gegeben", w - 138, ym + 14, { size: 12, color: c.text });
      if (s.modus === "online" && T > 1) MV.text(ctx, "gestrichelt: herausintegriert", w - 150, ym + 36, { size: 11, color: c.muted });
    };
    function show() {
      const nPose = s.modus === "full" ? 3 * s.T : 3, nKarte = 3 * s.N;
      const formel = s.modus === "full" ? "p(x₁:" + s.T + ", m | z₁:" + s.T + ", u₁:" + s.T + ")" : "p(x" + sub(s.T) + ", m | z₁:" + s.T + ", u₁:" + s.T + ")";
      v.readout.textContent = (s.modus === "full" ? "Full SLAM  " : "Online SLAM  ") + formel +
        "\nPosen " + (s.modus === "full" ? "3 · " + s.T + " = " + nPose : "3") + "  +  Karte 3 · " + s.N + " = " + nKarte + "  →  " + (nPose + nKarte) + " geschätzte Werte";
      cv.draw();
    }
    MV.select(v.controls, { label: "Variante", options: [["online", "Online SLAM"], ["full", "Full SLAM"]], value: s.modus, onchange: (x) => { s.modus = x; show(); } });
    MV.slider(v.controls, { label: "Zeitschritte T", min: 2, max: 6, step: 1, value: s.T, digits: 0, oninput: (x) => { s.T = x; show(); } });
    MV.slider(v.controls, { label: "Landmarken N in m", min: 1, max: 20, step: 1, value: s.N, digits: 0, oninput: (x) => { s.N = x; show(); } });
    show();
  });

  /* ---------- Motion Models F29 und F30 ---------- */
  MV.viz("k1-motion", function (v) {
    const s = { x: 2, y: 1, th: 45, v: 1.5, w: 0.6, dt: 2, n: 1, icc: true };
    const cv = MV.canvas(v.stage, { width: 640, height: 400, label: "Linearisiertes und nicht-linearisiertes Motion Model" });
    const sc = 50, ox = 30, oy = 370;
    const X = (x) => ox + x * sc, Y = (y) => oy - y * sc;
    const inv = (p) => [(p.x - ox) / sc, (oy - p.y) / sc];
    function linear() {
      const pts = [[s.x, s.y]];
      let x = s.x, y = s.y, th = s.th * Math.PI / 180;
      const h = s.dt / s.n;
      for (let i = 0; i < s.n; i++) { x += s.v * Math.cos(th) * h; y += s.v * Math.sin(th) * h; th += s.w * h; pts.push([x, y]); }
      return { pts, x, y, th };
    }
    function bogen(t) {
      const th = s.th * Math.PI / 180;
      if (Math.abs(s.w) < 1e-6) return [s.x + s.v * Math.cos(th) * t, s.y + s.v * Math.sin(th) * t];
      const r = s.v / s.w;
      return [s.x - r * Math.sin(th) + r * Math.sin(th + s.w * t), s.y + r * Math.cos(th) - r * Math.cos(th + s.w * t)];
    }
    function roboter(ctx, x, y, th, farbe, c, geist) {
      ctx.save();
      ctx.translate(X(x), Y(y)); ctx.rotate(-th);
      ctx.globalAlpha = geist ? 0.55 : 1;
      ctx.strokeStyle = farbe; ctx.lineWidth = 2; ctx.fillStyle = c.bg;
      ctx.fillRect(-13, -11, 26, 22); ctx.strokeRect(-13, -11, 26, 22);
      ctx.fillStyle = farbe; ctx.fillRect(-7, -15, 14, 4); ctx.fillRect(-7, 11, 14, 4);
      ctx.restore();
      MV.arrow(ctx, X(x), Y(y), X(x + 0.8 * Math.cos(th)), Y(y + 0.8 * Math.sin(th)), farbe, 2, 8);
    }
    cv.drawFn = (ctx, w, h, c) => {
      ctx.strokeStyle = c.grid; ctx.lineWidth = 1;
      for (let i = 0; i <= 12; i++) { ctx.beginPath(); ctx.moveTo(X(i), Y(0)); ctx.lineTo(X(i), Y(7)); ctx.stroke(); }
      for (let i = 0; i <= 7; i++) { ctx.beginPath(); ctx.moveTo(X(0), Y(i)); ctx.lineTo(X(12), Y(i)); ctx.stroke(); }
      for (let i = 0; i <= 12; i += 2) MV.text(ctx, String(i), X(i), Y(0) + 14, { size: 10, align: "center", color: c.muted });
      for (let i = 0; i <= 7; i += 1) MV.text(ctx, String(i), X(0) - 6, Y(i) + 4, { size: 10, align: "right", color: c.muted });
      ctx.save(); ctx.beginPath(); ctx.rect(X(0), Y(7), 12 * sc, 7 * sc); ctx.clip();
      const th0 = s.th * Math.PI / 180;
      // Momentanpol
      if (s.icc && Math.abs(s.w) > 1e-3) {
        const r = s.v / s.w, cx = s.x - r * Math.sin(th0), cy = s.y + r * Math.cos(th0);
        const e = bogen(s.dt);
        MV.line(ctx, [[X(s.x), Y(s.y)], [X(cx), Y(cy)], [X(e[0]), Y(e[1])]], c.muted, 1, [3, 4]);
        MV.circle(ctx, X(cx), Y(cy), 4, c.muted);
        MV.text(ctx, "Momentanpol", X(cx) + 7, Y(cy) - 6, { size: 11, color: c.muted });
      }
      // Bogen (F30)
      const arc = [];
      for (let i = 0; i <= 80; i++) { const p = bogen(s.dt * i / 80); arc.push([X(p[0]), Y(p[1])]); }
      MV.line(ctx, arc, c.s2, 2.5);
      // Linearisiert (F29)
      const L = linear();
      MV.line(ctx, L.pts.map((p) => [X(p[0]), Y(p[1])]), c.s1, 2.5, [7, 4]);
      L.pts.slice(1, -1).forEach((p) => MV.circle(ctx, X(p[0]), Y(p[1]), 3, c.s1));
      const e = bogen(s.dt), thE = th0 + s.w * s.dt;
      roboter(ctx, e[0], e[1], thE, c.s2, c, true);
      roboter(ctx, L.x, L.y, L.th, c.s1, c, true);
      roboter(ctx, s.x, s.y, th0, c.text, c, false);
      ctx.restore();
      // Legende
      ctx.fillStyle = c.bg; ctx.fillRect(w - 214, 8, 206, 44);
      MV.line(ctx, [[w - 206, 22], [w - 182, 22]], c.s1, 2.5, [7, 4]);
      MV.text(ctx, "linearisiert (F29)", w - 174, 26, { size: 12, color: c.text });
      MV.line(ctx, [[w - 206, 42], [w - 182, 42]], c.s2, 2.5);
      MV.text(ctx, "nicht-linearisiert (F30)", w - 174, 46, { size: 12, color: c.text });
    };
    function show() {
      const L = linear(), e = bogen(s.dt), th = s.th * Math.PI / 180 + s.w * s.dt;
      const d = Math.hypot(L.x - e[0], L.y - e[1]);
      v.readout.textContent = `F29 linearisiert${s.n > 1 ? " (" + s.n + " Teilschritte)" : ""}: x = ${fmt(L.x, 2)}  y = ${fmt(L.y, 2)}  θ = ${deg(th)}\n` +
        `F30 Kreisbogen: x = ${fmt(e[0], 2)}  y = ${fmt(e[1], 2)}  θ = ${deg(th)}   ·   Abstand ${fmt(d, 2)} m   ·   ωΔt = ${deg(s.w * s.dt)}   ·   v/ω = ${Math.abs(s.w) < 1e-6 ? "∞" : fmt(s.v / s.w, 2) + " m"}`;
      cv.draw();
    }
    let zieh = false;
    MV.drag(cv, {
      down(p) { const [x, y] = inv(p); zieh = Math.hypot(x - s.x, y - s.y) < 0.6; return zieh; },
      move(p) { const [x, y] = inv(p); s.x = M.clamp(Math.round(x * 2) / 2, 0, 12); s.y = M.clamp(Math.round(y * 2) / 2, 0, 7); show(); }
    });
    MV.slider(v.controls, { label: "v in m/s", min: 0, max: 2, step: 0.1, value: s.v, digits: 1, oninput: (x) => { s.v = x; show(); } });
    MV.slider(v.controls, { label: "ω in rad/s", min: -1.5, max: 1.5, step: 0.05, value: s.w, oninput: (x) => { s.w = x; show(); } });
    MV.slider(v.controls, { label: "Δt in s", min: 0.5, max: 4, step: 0.5, value: s.dt, digits: 1, oninput: (x) => { s.dt = x; show(); } });
    MV.slider(v.controls, { label: "Start θ", min: -180, max: 180, step: 15, value: s.th, fmt: (x) => x + "°", oninput: (x) => { s.th = x; show(); } });
    MV.slider(v.controls, { label: "Teilschritte n", min: 1, max: 20, step: 1, value: 1, digits: 0, oninput: (x) => { s.n = x; show(); } });
    MV.checkbox(v.controls, { label: "Momentanpol zeigen", value: true, onchange: (x) => { s.icc = x; show(); } });
    show();
  });

  /* ---------- Bananenförmige A-Posteriori-Verteilung (F31) ---------- */
  MV.viz("k1-banane", function (v) {
    const s = { traj: "a", sr: 3, st: 5, zw: false };
    // Kommandos je Schritt: [Drehung in °, Strecke in m]
    const TRAJ = {
      a: Array.from({ length: 16 }, () => [0, 0.5]),
      b: [[0, 0.5], [0, 0.5], [-90, 0.5], [0, 0.5], [90, 0.5], [0, 0.5], [90, 0.5], [0, 0.5], [0, 0.5], [-90, 0.5], [0, 0.5], [-90, 0.5], [0, 0.5], [90, 0.5], [0, 0.5], [0, 0.5]]
    };
    const NP = 1200;
    let seed = 11, wolken = [], soll = [];
    function simulieren() {
      const rnd = M.rng(seed);
      const cmd = TRAJ[s.traj];
      const parts = Array.from({ length: NP }, () => [0, 0, 0]);
      soll = [[0, 0]];
      let sx = 0, sy = 0, sth = 0;
      wolken = [];
      cmd.forEach(([dth, d], k) => {
        sth += dth * Math.PI / 180; sx += d * Math.cos(sth); sy += d * Math.sin(sth); soll.push([sx, sy]);
        parts.forEach((p) => {
          p[2] += dth * Math.PI / 180 + s.sr * Math.PI / 180 * M.gauss(rnd);
          const dd = d * (1 + s.st / 100 * M.gauss(rnd));
          p[0] += dd * Math.cos(p[2]); p[1] += dd * Math.sin(p[2]);
        });
        if (k % 4 === 3 || k === cmd.length - 1) wolken.push(parts.map((p) => [p[0], p[1]]));
      });
    }
    function statistik(pts) {
      const n = pts.length;
      const mx = pts.reduce((a, p) => a + p[0], 0) / n, my = pts.reduce((a, p) => a + p[1], 0) / n;
      let sxx = 0, syy = 0, sxy = 0;
      pts.forEach((p) => { sxx += (p[0] - mx) ** 2; syy += (p[1] - my) ** 2; sxy += (p[0] - mx) * (p[1] - my); });
      return { mx, my, S: [[sxx / n, sxy / n], [sxy / n, syy / n]] };
    }
    const cv = MV.canvas(v.stage, { width: 640, height: 340, label: "Partikelwolke nach einer Trajektorie" });
    cv.drawFn = (ctx, w, h, c) => {
      const xs = soll.map((p) => p[0]), ys = soll.map((p) => p[1]);
      const cxm = (Math.min(...xs) + Math.max(...xs)) / 2, cym = (Math.min(...ys) + Math.max(...ys)) / 2;
      const sc = 68;
      const X = (x) => w / 2 + (x - cxm) * sc, Y = (y) => h / 2 - (y - cym) * sc;
      ctx.strokeStyle = c.grid; ctx.strokeRect(6, 6, w - 12, h - 12);
      const zeige = s.zw ? wolken : wolken.slice(-1);
      ctx.fillStyle = c.s1;
      zeige.forEach((cl, k) => {
        ctx.globalAlpha = k === zeige.length - 1 ? 0.28 : 0.12;
        cl.forEach((p) => ctx.fillRect(X(p[0]) - 1, Y(p[1]) - 1, 2.2, 2.2));
      });
      ctx.globalAlpha = 1;
      MV.line(ctx, soll.map((p) => [X(p[0]), Y(p[1])]), c.text, 1.8);
      MV.circle(ctx, X(0), Y(0), 4, c.text);
      const st = statistik(wolken[wolken.length - 1]);
      MV.ellipse(ctx, X(st.mx), Y(st.my), [[st.S[0][0] * sc * sc, -st.S[0][1] * sc * sc], [-st.S[1][0] * sc * sc, st.S[1][1] * sc * sc]], 2, c.s2, null, 1.8);
      ctx.save(); ctx.strokeStyle = c.s2; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(X(st.mx) - 6, Y(st.my) - 6); ctx.lineTo(X(st.mx) + 6, Y(st.my) + 6); ctx.moveTo(X(st.mx) - 6, Y(st.my) + 6); ctx.lineTo(X(st.mx) + 6, Y(st.my) - 6); ctx.stroke(); ctx.restore();
      const e = soll[soll.length - 1];
      MV.circle(ctx, X(e[0]), Y(e[1]), 4, c.text);
      MV.text(ctx, "Start", X(0) - 8, Y(0) - 8, { size: 11, color: c.muted, align: "right" });
      MV.text(ctx, "Trajektorie " + s.traj, 16, 26, { size: 13, bold: true, color: c.text });
      MV.text(ctx, "schwarz Soll · blau Partikel · rot Gauß-Näherung 2σ, × Mittelwert", 16, h - 16, { size: 11, color: c.muted });
    };
    function show() {
      simulieren();
      const st = statistik(wolken[wolken.length - 1]);
      const e = soll[soll.length - 1];
      v.readout.textContent = `${NP} Partikel nach ${TRAJ[s.traj].length} Schritten   ·   Soll-Endpunkt (${fmt(e[0], 2)}; ${fmt(e[1], 2)})   ·   Mittelwert (${fmt(st.mx, 2)}; ${fmt(st.my, 2)})\n` +
        `σx = ${fmt(Math.sqrt(st.S[0][0]), 2)} m   σy = ${fmt(Math.sqrt(st.S[1][1]), 2)} m   ·   Mittelwert liegt ${fmt(Math.hypot(e[0] - st.mx, e[1] - st.my), 2)} m vom Soll-Endpunkt entfernt`;
      cv.draw();
    }
    MV.select(v.controls, { label: "Trajektorie", options: [["a", "a geradeaus"], ["b", "b mit Kurven"]], value: "a", onchange: (x) => { s.traj = x; show(); } });
    MV.slider(v.controls, { label: "Winkelrauschen je Schritt", min: 0, max: 8, step: 0.5, value: s.sr, fmt: (x) => fmt(x, 1) + "°", oninput: (x) => { s.sr = x; show(); } });
    MV.slider(v.controls, { label: "Streckenrauschen", min: 0, max: 20, step: 1, value: s.st, fmt: (x) => x + " %", oninput: (x) => { s.st = x; show(); } });
    MV.checkbox(v.controls, { label: "Zwischenstände zeigen", value: false, onchange: (x) => { s.zw = x; show(); } });
    MV.button(v.controls, "Neu ziehen", () => { seed = Math.floor(Math.random() * 1e6) + 1; show(); });
    show();
  });

  /* ---------- Drift und Loop Closure (F19, F34, F35) ---------- */
  MV.viz("k1-drift", function (v) {
    const s = { bias: 0.4, rausch: 1, abs: false };
    // Wahrer Pfad: Rechteck 8 m × 5 m, Schritte zu 0,25 m, Drehung an den Ecken
    const wahr = [];
    (function () {
      let x = 0, y = 0, th = 0;
      wahr.push([x, y, th]);
      [8, 5, 8, 5].forEach((len, k) => {
        for (let i = 0; i < len / 0.25; i++) {
          x += 0.25 * Math.cos(th); y += 0.25 * Math.sin(th);
          if (i === len / 0.25 - 1 && k < 3) th += Math.PI / 2;
          wahr.push([x, y, th]);
        }
      });
    })();
    const N = wahr.length - 1;
    let est, korr, t, seed = 5, lc = 0, lcZiel = 0;
    function neu() {
      const rnd = M.rng(seed);
      est = [[0, 0, 0]];
      for (let i = 1; i <= N; i++) {
        if (s.abs) {
          const sg = 0.12;
          est.push([wahr[i][0] + sg * M.gauss(rnd), wahr[i][1] + sg * M.gauss(rnd), wahr[i][2]]);
          continue;
        }
        const dth = wahr[i][2] - wahr[i - 1][2];
        const p = est[i - 1];
        const th = p[2] + (i > 1 ? (dth + (s.bias + s.rausch * M.gauss(rnd)) * Math.PI / 180) : 0);
        const d = 0.25 * (1 + 0.02 * M.gauss(rnd));
        const thFahrt = p[2];
        est.push([p[0] + d * Math.cos(thFahrt), p[1] + d * Math.sin(thFahrt), th]);
      }
      // Loop Closure: Endfehler gleichmäßig auf alle Schritte verteilen
      const ex = est[N][0] - wahr[N][0], ey = est[N][1] - wahr[N][1];
      korr = est.map((p, i) => [p[0] - ex * i / N, p[1] - ey * i / N]);
      lc = 0; lcZiel = 0;
    }
    const fehler = (arr, i) => Math.hypot(arr[i][0] - wahr[i][0], arr[i][1] - wahr[i][1]);
    const pos = (i) => [est[i][0] + (korr[i][0] - est[i][0]) * lc, est[i][1] + (korr[i][1] - est[i][1]) * lc];
    const cv = MV.canvas(v.stage, { width: 640, height: 330, label: "Wahre und geschätzte Trajektorie mit Fehlerverlauf" });
    cv.drawFn = (ctx, w, h, c) => {
      const sc = 30, ox = 70, oy = 245;
      const X = (x) => ox + x * sc, Y = (y) => oy - y * sc;
      ctx.strokeStyle = c.grid; ctx.strokeRect(6, 6, 390, h - 12);
      MV.line(ctx, wahr.map((p) => [X(p[0]), Y(p[1])]), c.muted, 2);
      const pts = [];
      for (let i = 0; i <= t; i++) { const p = pos(i); pts.push([X(p[0]), Y(p[1])]); }
      ctx.save(); ctx.beginPath(); ctx.rect(6, 6, 390, h - 12); ctx.clip();
      MV.line(ctx, pts, lc > 0 ? c.s3 : c.s2, 2);
      if (lc > 0) MV.line(ctx, est.slice(0, t + 1).map((p) => [X(p[0]), Y(p[1])]), c.s2, 1, [3, 3]);
      const p = pos(t);
      MV.circle(ctx, X(wahr[t][0]), Y(wahr[t][1]), 5, c.muted);
      MV.circle(ctx, X(p[0]), Y(p[1]), 6, lc > 0 ? c.s3 : c.s2);
      ctx.restore();
      MV.circle(ctx, X(0), Y(0), 4, c.text);
      MV.text(ctx, "Start/Ziel", X(0) + 8, Y(0) + 16, { size: 11, color: c.muted });
      MV.text(ctx, "grau wahr", 16, 24, { size: 11, color: c.muted });
      MV.text(ctx, s.abs ? "rot Absolutencoder" : "rot Odometrie", 16, 38, { size: 11, color: c.s2 });
      if (lc > 0) MV.text(ctx, "grün nach Loop Closure", 16, 52, { size: 11, color: c.s3 });
      // Fehlerverlauf
      const maxE = Math.max(1, ...est.map((_, i) => fehler(est, i)));
      const P = MV.plot(ctx, { x: 452, y: 20, w: 172, h: h - 70, xmin: 0, xmax: N, ymin: 0, ymax: Math.ceil(maxE), xticks: [0, N], yticks: [0, Math.ceil(maxE)], xlabel: "Schritt", ylabel: "Fehler in m", ylabelOffset: 30 }, c);
      const kurve = (fn, col, dash) => { const q = []; for (let i = 0; i <= t; i++) q.push([P.X(i), P.Y(fn(i))]); MV.line(ctx, q, col, 2, dash); };
      kurve((i) => fehler(est, i), c.s2);
      if (lc > 0) kurve((i) => Math.hypot(pos(i)[0] - wahr[i][0], pos(i)[1] - wahr[i][1]), c.s3);
    };
    function show() {
      const p = pos(t);
      const eAkt = Math.hypot(p[0] - wahr[t][0], p[1] - wahr[t][1]);
      const vorher = fehler(est, N);
      const maxNach = Math.max(...korr.map((q, i) => Math.hypot(q[0] - wahr[i][0], q[1] - wahr[i][1])));
      v.readout.textContent = `Schritt ${t}/${N}   ·   aktueller Positionsfehler ${fmt(eAkt, 2)} m` +
        (t === N ? `\nEndfehler ohne Loop Closure ${fmt(vorher, 2)} m` + (s.abs ? "   ·   Absolutencoder: kein Aufintegrieren" : `   ·   größter Fehler nach Loop Closure ${fmt(maxNach, 2)} m`) : "");
      cv.draw();
    }
    let acc = 0;
    const lp = MV.loop((dt) => {
      if (lc < lcZiel) { lc = Math.min(lcZiel, lc + dt * 1.2); show(); return lc < lcZiel || t < N; }
      acc += dt;
      if (acc > 0.03 && t < N) { acc = 0; t++; show(); }
      if (t >= N) { play.textContent = "▶ Fahren"; return false; }
    });
    const play = MV.button(v.controls, "▶ Fahren", () => {
      if (lp.running) { lp.stop(); play.textContent = "▶ Fahren"; return; }
      if (t >= N) { t = 0; lc = 0; lcZiel = 0; }
      play.textContent = "⏸ Pause"; lp.start();
    }, "primary");
    MV.button(v.controls, "Loop Closure", () => {
      if (s.abs) return;
      t = N; lcZiel = lc > 0 ? 0 : 1;
      if (lcZiel === 0) { lc = 0; show(); return; }
      lp.start();
    });
    MV.button(v.controls, "Neue Fahrt", () => { seed = Math.floor(Math.random() * 1e6) + 1; neu(); t = 0; show(); });
    MV.slider(v.controls, { label: "Winkelfehler je Schritt", min: 0, max: 1.5, step: 0.1, value: s.bias, fmt: (x) => fmt(x, 1) + "°", oninput: (x) => { s.bias = x; neu(); show(); } });
    MV.slider(v.controls, { label: "Winkelrauschen", min: 0, max: 3, step: 0.25, value: s.rausch, fmt: (x) => fmt(x, 2) + "°", oninput: (x) => { s.rausch = x; neu(); show(); } });
    MV.checkbox(v.controls, { label: "Absolutencoder (Industrieroboter)", value: false, onchange: (x) => { s.abs = x; neu(); show(); } });
    neu();
    t = N;
    show();
  });
})();
