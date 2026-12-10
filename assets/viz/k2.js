/* Visualisierungen Kapitel 2, Kartenformate, Quadtree, ESDF/TSDF, Inverse Sensor Model und Occupancy Grid Mapping */
(function () {
  "use strict";
  const { M, fmt } = MV;
  const RAD = Math.PI / 180;

  /* ---------- Gemeinsame Szene, Raum 16 m × 10 m ---------- */
  const RAUM_W = 16, RAUM_H = 10;
  const POLYS = [
    [[0, 0], [16, 0], [16, 10], [0, 10]],
    [[10, 6], [12.5, 6], [12.5, 8], [10, 8]],
    [[3, 6.5], [4, 6.5], [4, 7.5], [3, 7.5]]
  ];
  const STUBS = [[[6, 0], [6, 4]], [[8, 10], [8, 7.5]]];
  const SEG = [];
  POLYS.forEach((p) => p.forEach((a, i) => { const b = p[(i + 1) % p.length]; SEG.push([a[0], a[1], b[0], b[1]]); }));
  STUBS.forEach(([a, b]) => SEG.push([a[0], a[1], b[0], b[1]]));
  const ECKEN = POLYS.flat().concat([[6, 4], [8, 7.5]]);

  /** Abstand entlang eines Strahls bis zum ersten Segment, sonst zmax. */
  function strahl(ox, oy, a, zmax, segs) {
    const dx = Math.cos(a), dy = Math.sin(a);
    let best = zmax;
    for (const [x1, y1, x2, y2] of segs || SEG) {
      const ex = x2 - x1, ey = y2 - y1, den = dx * ey - dy * ex;
      if (Math.abs(den) < 1e-12) continue;
      const wx = x1 - ox, wy = y1 - oy;
      const t = (wx * ey - wy * ex) / den, u = (wx * dy - wy * dx) / den;
      if (t > 1e-6 && u >= 0 && u <= 1 && t < best) best = t;
    }
    return best;
  }

  const PFAD = [[2, 2.5], [3, 5], [7, 5.2], [9, 4.5], [11, 2.5], [14, 3], [14.5, 8.5], [9.5, 9], [9, 6.5], [6, 8.5], [2, 8.5], [1.5, 5]];
  const PFAD_L = PFAD.reduce((s, p, i) => { const q = PFAD[(i + 1) % PFAD.length]; return s + Math.hypot(q[0] - p[0], q[1] - p[1]); }, 0);
  /** Pose auf dem Rundkurs nach Bogenlänge s, Blickrichtung in Fahrtrichtung. */
  function pose(s) {
    s = ((s % PFAD_L) + PFAD_L) % PFAD_L;
    for (let i = 0; i < PFAD.length; i++) {
      const p = PFAD[i], q = PFAD[(i + 1) % PFAD.length];
      const l = Math.hypot(q[0] - p[0], q[1] - p[1]);
      if (s <= l) return { x: p[0] + (q[0] - p[0]) * s / l, y: p[1] + (q[1] - p[1]) * s / l, th: Math.atan2(q[1] - p[1], q[0] - p[0]) };
      s -= l;
    }
    return { x: PFAD[0][0], y: PFAD[0][1], th: 0 };
  }
  /** 360°-Laserscan mit n Strahlen, Winkel relativ zur Blickrichtung. */
  function scan(p, n, zmax, sigma, rnd) {
    const out = [];
    for (let i = 0; i < n; i++) {
      const a = -Math.PI + 2 * Math.PI * i / n;
      const wahr = strahl(p.x, p.y, p.th + a, zmax);
      const treffer = wahr < zmax;
      const z = treffer ? Math.max(0.05, wahr + sigma * M.gauss(rnd)) : zmax;
      out.push({ a, z, treffer });
    }
    return out;
  }
  function karte(x0, y0, sc, h) {
    const HH = h === undefined ? RAUM_H : h;
    return { X: (x) => x0 + x * sc, Y: (y) => y0 + (HH - y) * sc, inv: (p) => [(p.x - x0) / sc, HH - (p.y - y0) / sc], sc };
  }
  function raumZeichnen(ctx, K, farbe, lw, dash) {
    ctx.save();
    ctx.strokeStyle = farbe; ctx.lineWidth = lw || 2; ctx.lineCap = "round";
    if (dash) ctx.setLineDash(dash);
    SEG.forEach(([x1, y1, x2, y2]) => { ctx.beginPath(); ctx.moveTo(K.X(x1), K.Y(y1)); ctx.lineTo(K.X(x2), K.Y(y2)); ctx.stroke(); });
    ctx.restore();
  }
  function roboter(ctx, K, p, farbe, r) {
    const x = K.X(p.x), y = K.Y(p.y), rr = r || 6;
    MV.circle(ctx, x, y, rr, farbe);
    MV.line(ctx, [[x, y], [x + (rr + 6) * Math.cos(p.th), y - (rr + 6) * Math.sin(p.th)]], farbe, 2);
  }
  const bytes = (b) => (b >= 1e6 ? fmt(b / 1e6, 2) + " MB" : b >= 1e3 ? fmt(b / 1e3, 1) + " kB" : Math.round(b) + " B");
  const deg = (r) => fmt(r / RAD, 1) + "°";

  /* Vorzeichenbehaftete Abstandsfunktionen einfacher Formen */
  function sdBox(x, y, x1, y1, x2, y2) {
    const qx = Math.abs(x - (x1 + x2) / 2) - (x2 - x1) / 2, qy = Math.abs(y - (y1 + y2) / 2) - (y2 - y1) / 2;
    return Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0);
  }
  function sdKapsel(x, y, ax, ay, bx, by, r) {
    const px = x - ax, py = y - ay, ex = bx - ax, ey = by - ay;
    const h = M.clamp((px * ex + py * ey) / (ex * ex + ey * ey), 0, 1);
    return Math.hypot(px - ex * h, py - ey * h) - r;
  }

  /* ---------- 1 · Kartenformate an derselben Szene ---------- */
  MV.viz("k2-formate", function (v) {
    const s = { modus: "grid", res: 0.5, n: 4 };
    const rnd = M.rng(11);
    const NP = 12, NB = 180, ZMAX = 8;
    const POSEN = Array.from({ length: NP }, (_, i) => pose(0.3 + i * PFAD_L / NP));
    const SCANS = POSEN.map((p) => scan(p, NB, ZMAX, 0.03, rnd).map((b) => Object.assign(b, { x: p.x + b.z * Math.cos(p.th + b.a), y: p.y + b.z * Math.sin(p.th + b.a) })));
    const cv = MV.canvas(v.stage, { width: 640, height: 392, label: "Dieselbe Szene als Landmarken, Occupancy Grid, Point Cloud oder Mesh" });
    const K = karte(32, 16, 36);

    function grid() {
      const nx = Math.ceil(RAUM_W / s.res - 1e-9), ny = Math.ceil(RAUM_H / s.res - 1e-9);
      const g = new Uint8Array(nx * ny);
      const idx = (x, y) => M.clamp(Math.floor(y / s.res), 0, ny - 1) * nx + M.clamp(Math.floor(x / s.res), 0, nx - 1);
      for (let k = 0; k < s.n; k++) {
        const p = POSEN[k];
        SCANS[k].forEach((b) => {
          const ca = Math.cos(p.th + b.a), sa = Math.sin(p.th + b.a);
          for (let t = 0; t < b.z - s.res * 0.5; t += s.res / 3) { const i = idx(p.x + t * ca, p.y + t * sa); if (!g[i]) g[i] = 1; }
          if (b.treffer) g[idx(b.x, b.y)] = 2;
        });
      }
      return { nx, ny, g };
    }
    function landmarken() {
      const seen = new Set();
      for (let k = 0; k < s.n; k++) {
        const p = POSEN[k];
        ECKEN.forEach((e, j) => {
          const d = Math.hypot(e[0] - p.x, e[1] - p.y);
          if (d < ZMAX && strahl(p.x, p.y, Math.atan2(e[1] - p.y, e[0] - p.x), d + 0.2) >= d - 0.05) seen.add(j);
        });
      }
      return Array.from(seen).sort((a, b) => a - b);
    }
    function punkte() {
      const pts = [];
      for (let k = 0; k < s.n; k++) SCANS[k].forEach((b) => { if (b.treffer) pts.push(b); });
      return pts;
    }
    function kanten() {
      const e = [];
      for (let k = 0; k < s.n; k++) {
        const S = SCANS[k];
        S.forEach((b, i) => {
          const q = S[(i + 1) % S.length];
          if (b.treffer && q.treffer && Math.hypot(q.x - b.x, q.y - b.y) < 0.5) e.push([b, q]);
        });
      }
      return e;
    }

    let info = "";
    cv.drawFn = (ctx, w, h, c) => {
      ctx.strokeStyle = c.grid; ctx.strokeRect(K.X(0), K.Y(RAUM_H), RAUM_W * K.sc, RAUM_H * K.sc);
      if (s.modus === "grid") {
        const G = grid();
        let fr = 0, be = 0;
        for (let j = 0; j < G.ny; j++) for (let i = 0; i < G.nx; i++) {
          const val = G.g[j * G.nx + i];
          const x = K.X(i * s.res), y = K.Y((j + 1) * s.res), cw = s.res * K.sc;
          if (val === 1) { fr++; ctx.fillStyle = c.s3; ctx.globalAlpha = 0.22; ctx.fillRect(x, y, cw, cw); ctx.globalAlpha = 1; }
          else if (val === 2) { be++; ctx.fillStyle = c.s1; ctx.fillRect(x, y, cw, cw); }
        }
        if (s.res >= 0.25) {
          ctx.strokeStyle = c.grid; ctx.lineWidth = 0.5;
          for (let i = 0; i <= G.nx; i++) { ctx.beginPath(); ctx.moveTo(K.X(i * s.res), K.Y(0)); ctx.lineTo(K.X(i * s.res), K.Y(RAUM_H)); ctx.stroke(); }
          for (let j = 0; j <= G.ny; j++) { ctx.beginPath(); ctx.moveTo(K.X(0), K.Y(j * s.res)); ctx.lineTo(K.X(RAUM_W), K.Y(j * s.res)); ctx.stroke(); }
        }
        const n = G.nx * G.ny;
        info = `Occupancy Grid ${G.nx} × ${G.ny} = ${n} Zellen bei ${fmt(s.res, 2)} m Rasterweite\nbelegt ${be} (blau), frei ${fr} (grün), unbekannt ${n - be - fr} · Speicher ${bytes(n)} bei 1 Byte je Zelle. Freie und unbekannte Zellen kosten genauso Speicher.`;
      } else if (s.modus === "lm") {
        raumZeichnen(ctx, K, c.grid, 1.5, [4, 4]);
        const L = landmarken();
        L.forEach((j, n) => {
          const [x, y] = ECKEN[j];
          ctx.save(); ctx.translate(K.X(x), K.Y(y)); ctx.fillStyle = c.s4; ctx.beginPath();
          ctx.moveTo(0, -8); ctx.lineTo(7, 5); ctx.lineTo(-7, 5); ctx.closePath(); ctx.fill(); ctx.restore();
          MV.text(ctx, String(n + 1), K.X(x) + (x > 15 ? -9 : 9), K.Y(y) + (y > 9.5 ? 14 : -6), { size: 11, color: c.s4, align: x > 15 ? "right" : "left" });
        });
        info = `Liste mit ${L.length} Landmarken (Ecken) in Weltkoordinaten, je x, y als float32\nSpeicher ${L.length} · 8 Byte = ${bytes(L.length * 8)}. Die Form der Wände steht nicht in der Karte (gestrichelt nur zur Orientierung).`;
      } else if (s.modus === "pc") {
        const P = punkte();
        ctx.fillStyle = c.s1;
        P.forEach((b) => ctx.fillRect(K.X(b.x) - 1.2, K.Y(b.y) - 1.2, 2.4, 2.4));
        info = `Point Cloud mit ${P.length} Punkten, ohne Diskretisierung\nSpeicher ${P.length} · 8 Byte = ${bytes(P.length * 8)} (2D, x und y als float32, in 3D 12 Byte je Punkt). Zwischen den Punkten ist keine Oberfläche.`;
      } else {
        const P = punkte(), E = kanten();
        ctx.save(); ctx.strokeStyle = c.s5; ctx.lineWidth = 2;
        E.forEach(([a, b]) => { ctx.beginPath(); ctx.moveTo(K.X(a.x), K.Y(a.y)); ctx.lineTo(K.X(b.x), K.Y(b.y)); ctx.stroke(); });
        ctx.restore();
        ctx.fillStyle = c.s1;
        P.forEach((b) => ctx.fillRect(K.X(b.x) - 1, K.Y(b.y) - 1, 2, 2));
        info = `Mesh (2D-Analogon) aus ${P.length} Punkten und ${E.length} Verbindungen (Abstand < 0,5 m)\nSpeicher ${P.length} · 8 Byte + ${E.length} · 8 Byte (zwei Indizes) = ${bytes(P.length * 8 + E.length * 8)}. Die Linien bilden geschlossene Flächen ab.`;
      }
      for (let k = 0; k < s.n; k++) roboter(ctx, K, POSEN[k], c.s2, 5);
    };
    function show() { cv.draw(); v.readout.textContent = info; }
    MV.select(v.controls, { label: "Kartenformat", value: s.modus, options: [["lm", "Liste an Landmarken"], ["grid", "Occupancy Grid"], ["pc", "Point Cloud"], ["mesh", "Mesh (2D-Analogon)"]], onchange: (x) => { s.modus = x; show(); } });
    MV.slider(v.controls, { label: "Anzahl Scans", min: 1, max: NP, step: 1, value: s.n, digits: 0, oninput: (x) => { s.n = x; show(); } });
    MV.slider(v.controls, { label: "Rasterweite Grid", min: 0.1, max: 1, step: 0.05, value: s.res, unit: "m", oninput: (x) => { s.res = x; show(); } });
    show();
  });

  /* ---------- 2 · Quadtree als 2D-Analogon des Octrees ---------- */
  MV.viz("k2-quadtree", function (v) {
    const L = 16, MAXD = 7, S = 380, sc = S / L, X0 = 10, Y0 = 10;
    const sdf = (x, y) => Math.min(Math.hypot(x - 11.5, y - 11) - 2.5, sdBox(x, y, 2, 2.5, 7, 4.5), sdKapsel(x, y, 2.5, 13.5, 8, 9, 0.35));
    const X = (x) => X0 + x * sc, Y = (y) => Y0 + (L - y) * sc;
    function knoten(x, y, s, d) {
      const hh = s / 2, dd = sdf(x + hh, y + hh), r = hh * Math.SQRT2;
      return { x, y, s, d, kids: null, typ: dd > r ? "frei" : dd < -r ? "belegt" : "gemischt" };
    }
    function teilen(n) {
      const h = n.s / 2;
      n.kids = [knoten(n.x, n.y, h, n.d + 1), knoten(n.x + h, n.y, h, n.d + 1), knoten(n.x, n.y + h, h, n.d + 1), knoten(n.x + h, n.y + h, h, n.d + 1)];
    }
    let root, ebene = MAXD, meldung = "";
    function reset() {
      root = knoten(0, 0, L, 0);
      const auf = (n) => { if (n.d < 3 && n.typ === "gemischt") { teilen(n); n.kids.forEach(auf); } };
      auf(root);
      meldung = "";
    }
    /** Sichtbare Blätter bis zur Anzeige-Ebene. */
    function blaetter() {
      const out = [];
      const geh = (n) => { if (!n.kids || n.d >= ebene) out.push(n); else n.kids.forEach(geh); };
      geh(root);
      return out;
    }
    const cv = MV.canvas(v.stage, { width: 640, height: 400, label: "Quadtree über einer Karte mit drei Hindernissen" });
    cv.drawFn = (ctx, w, h, c) => {
      const B = blaetter();
      B.forEach((n) => {
        ctx.fillStyle = n.typ === "belegt" ? c.s1 : n.typ === "gemischt" ? c.s4 : c.surface;
        ctx.globalAlpha = n.typ === "frei" ? 1 : n.typ === "belegt" ? 0.85 : 0.55;
        ctx.fillRect(X(n.x), Y(n.y + n.s), n.s * sc, n.s * sc);
        ctx.globalAlpha = 1;
        ctx.strokeStyle = c.muted; ctx.lineWidth = 0.6;
        ctx.strokeRect(X(n.x) + 0.3, Y(n.y + n.s) + 0.3, n.s * sc - 0.6, n.s * sc - 0.6);
      });
      // wahre Hindernisse als Umriss
      ctx.save(); ctx.strokeStyle = c.text; ctx.lineWidth = 1.5; ctx.setLineDash([4, 3]);
      ctx.beginPath(); ctx.arc(X(11.5), Y(11), 2.5 * sc, 0, 2 * Math.PI); ctx.stroke();
      ctx.strokeRect(X(2), Y(4.5), 5 * sc, 2 * sc);
      ctx.beginPath(); ctx.moveTo(X(2.5), Y(13.5)); ctx.lineTo(X(8), Y(9)); ctx.lineWidth = 0.7 * sc; ctx.globalAlpha = 0.25; ctx.setLineDash([]); ctx.lineCap = "round"; ctx.stroke();
      ctx.restore();
      // Statistik je Ebene
      const proE = new Array(MAXD + 1).fill(0);
      const zaehl = (n) => { proE[n.d]++; if (n.kids && n.d < ebene) n.kids.forEach(zaehl); };
      zaehl(root);
      const px = 412;
      MV.text(ctx, "Knoten je Ebene", px, 24, { size: 12, bold: true });
      const mx = Math.max(...proE, 1);
      proE.forEach((n, d) => {
        const y = 38 + d * 26;
        MV.text(ctx, "Ebene " + d, px, y + 13, { size: 11, color: c.muted });
        ctx.fillStyle = d <= ebene ? c.accent : c.grid;
        ctx.fillRect(px + 58, y + 3, Math.max(1, n / mx * 110), 13);
        MV.text(ctx, String(n), px + 174, y + 14, { size: 11, color: c.text });
      });
      const ly = 38 + (MAXD + 1) * 26 + 12;
      [["belegt", c.s1, 0.85], ["gemischt (gilt als belegt)", c.s4, 0.55], ["frei", c.surface, 1]].forEach(([t, f, a], i) => {
        ctx.globalAlpha = a; ctx.fillStyle = f; ctx.fillRect(px, ly + i * 18, 12, 12); ctx.globalAlpha = 1;
        ctx.strokeStyle = c.muted; ctx.strokeRect(px + 0.5, ly + i * 18 + 0.5, 11, 11);
        MV.text(ctx, t, px + 18, ly + i * 18 + 10, { size: 11, color: c.text });
      });
    };
    function show() {
      const B = blaetter();
      const dmax = Math.max(...B.map((n) => n.d));
      const nb = B.filter((n) => n.typ === "belegt").length, ng = B.filter((n) => n.typ === "gemischt").length;
      v.readout.textContent = `${B.length} Blätter (belegt ${nb}, gemischt ${ng}, frei ${B.length - nb - ng}) · tiefste Ebene ${dmax} · kleinste Kante 16 m / 2^${dmax} = ${fmt(L / 2 ** dmax, 3)} m\n` +
        `Volles Raster gleicher Auflösung: 4^${dmax} = ${4 ** dmax} Zellen · 3D-Octree: 8 Kinder je Teilung, volles Gitter 8^${dmax} = ${(8 ** dmax).toLocaleString("de-AT")} Voxel` + (meldung ? "\n" + meldung : "");
      cv.draw();
    }
    MV.drag(cv, {
      down(p) {
        const x = (p.x - X0) / sc, y = L - (p.y - Y0) / sc;
        if (x < 0 || x > L || y < 0 || y > L) return false;
        let n = root;
        while (n.kids && n.d < ebene) n = n.kids[(x >= n.x + n.s / 2 ? 1 : 0) + (y >= n.y + n.s / 2 ? 2 : 0)];
        if (n.kids) meldung = "Diese Zelle ist schon geteilt. Erhöhe die Anzeige-Ebene.";
        else if (n.d >= MAXD) meldung = "Maximale Tiefe " + MAXD + " erreicht.";
        else if (n.typ !== "gemischt") meldung = "Die Zelle ist ganz " + n.typ + ". Teilen bringt hier keine neue Information.";
        else if (n.d >= ebene) meldung = "Erhöhe die Anzeige-Ebene, um tiefer zu teilen.";
        else { teilen(n); meldung = "Zelle auf Ebene " + n.d + " in 4 Kinder geteilt (Kante " + fmt(n.s / 2, 3) + " m)."; }
        show();
        return false;
      }
    });
    MV.button(v.controls, "Gemischte Zellen eine Ebene teilen", () => {
      blaetter().forEach((n) => { if (n.typ === "gemischt" && n.d < Math.min(MAXD, ebene)) teilen(n); });
      meldung = ""; show();
    }, "primary");
    MV.button(v.controls, "Zurücksetzen", () => { reset(); show(); });
    MV.slider(v.controls, { label: "Anzeige bis Ebene", min: 0, max: MAXD, step: 1, value: ebene, digits: 0, oninput: (x) => { ebene = x; meldung = ""; show(); } });
    reset();
    show();
  });

  /* ---------- 3 · ESDF und TSDF in 2D ---------- */
  MV.viz("k2-tsdf", function (v) {
    const W = 12, H = 8, RES = 0.25, NX = 48, NY = 32, sc = 50, X0 = 20, Y0 = 10, ZMAX = 10;
    const sdf = (x, y) => Math.min(sdBox(x, y, -2, 6.5, 14, 10), sdBox(x, y, 8, 3, 9.8, 4.4), Math.hypot(x - 3.2, y - 4.4) - 0.6);
    const X = (x) => X0 + x * sc, Y = (y) => Y0 + (H - y) * sc;
    const s = { modus: "tsdf", tau: 0.5, fov: 70, r: { x: 6, y: 1.2, th: 90 * RAD }, sel: [26, 24] };
    function trace(ox, oy, a) {
      const ca = Math.cos(a), sa = Math.sin(a);
      let t = 0;
      for (let i = 0; i < 300; i++) {
        const d = sdf(ox + t * ca, oy + t * sa);
        if (d < 0.002) return t;
        t += d;
        if (t > ZMAX) return ZMAX;
      }
      return ZMAX;
    }
    /** TSDF einer Zelle entlang des Sehstrahls, null wenn nicht beobachtet. */
    function tsdf(i, j) {
      const cx = (i + 0.5) * RES, cy = (j + 0.5) * RES;
      const dx = cx - s.r.x, dy = cy - s.r.y, r = Math.hypot(dx, dy);
      const rel = M.wrap(Math.atan2(dy, dx) - s.r.th);
      if (Math.abs(rel) > s.fov * RAD / 2) return { grund: "außerhalb des Sichtfelds" };
      const D = trace(s.r.x, s.r.y, Math.atan2(dy, dx));
      if (D >= ZMAX) return { grund: "kein Hindernis auf dem Strahl" };
      const dr = D - r;
      if (dr < -s.tau) return { grund: "hinter der Oberfläche verdeckt", dr };
      return { wert: M.clamp(dr / s.tau, -1, 1), dr };
    }
    const cv = MV.canvas(v.stage, { width: 640, height: 420, label: "ESDF bzw. TSDF als Farbfeld" });
    cv.drawFn = (ctx, w, h, c) => {
      for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) {
        const x = X(i * RES), y = Y((j + 1) * RES), cw = RES * sc;
        if (s.modus === "esdf") {
          const d = sdf((i + 0.5) * RES, (j + 0.5) * RES);
          ctx.fillStyle = d >= 0 ? c.s2 : c.s1;
          ctx.globalAlpha = 0.08 + 0.72 * Math.min(Math.abs(d) / 4, 1);
        } else {
          const t = tsdf(i, j);
          if (t.wert === undefined) continue;
          ctx.fillStyle = t.wert >= 0 ? c.s2 : c.s1;
          ctx.globalAlpha = 0.85 * (1 - Math.abs(t.wert)) + 0.03;
        }
        ctx.fillRect(x, y, cw + 0.3, cw + 0.3);
        ctx.globalAlpha = 1;
      }
      if (s.modus === "esdf") {
        // Isolinien im Abstand 1 m
        ctx.save(); ctx.strokeStyle = c.text; ctx.globalAlpha = 0.45; ctx.lineWidth = 1;
        const f = (i, j) => Math.floor(sdf((i + 0.5) * RES, (j + 0.5) * RES));
        for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) {
          if (i + 1 < NX && f(i, j) !== f(i + 1, j)) { ctx.beginPath(); ctx.moveTo(X((i + 1) * RES), Y(j * RES)); ctx.lineTo(X((i + 1) * RES), Y((j + 1) * RES)); ctx.stroke(); }
          if (j + 1 < NY && f(i, j) !== f(i, j + 1)) { ctx.beginPath(); ctx.moveTo(X(i * RES), Y((j + 1) * RES)); ctx.lineTo(X((i + 1) * RES), Y((j + 1) * RES)); ctx.stroke(); }
        }
        ctx.restore();
      }
      // Hindernisse schraffiert
      ctx.save();
      ctx.beginPath();
      ctx.rect(X(0), Y(H), W * sc, 1.5 * sc);
      ctx.rect(X(8), Y(4.4), 1.8 * sc, 1.4 * sc);
      ctx.moveTo(X(3.8), Y(4.4)); ctx.arc(X(3.2), Y(4.4), 0.6 * sc, 0, 2 * Math.PI);
      ctx.clip();
      ctx.strokeStyle = c.muted; ctx.lineWidth = 1;
      for (let k = -h; k < w; k += 9) { ctx.beginPath(); ctx.moveTo(k, h); ctx.lineTo(k + h, 0); ctx.stroke(); }
      ctx.restore();
      ctx.save(); ctx.strokeStyle = c.text; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(X(0), Y(6.5)); ctx.lineTo(X(W), Y(6.5)); ctx.stroke();
      ctx.strokeRect(X(8), Y(4.4), 1.8 * sc, 1.4 * sc);
      ctx.beginPath(); ctx.arc(X(3.2), Y(4.4), 0.6 * sc, 0, 2 * Math.PI); ctx.stroke();
      ctx.restore();
      // Sichtfeld
      [-1, 1].forEach((sg) => {
        const a = s.r.th + sg * s.fov * RAD / 2, D = Math.min(trace(s.r.x, s.r.y, a), 12);
        MV.line(ctx, [[X(s.r.x), Y(s.r.y)], [X(s.r.x + D * Math.cos(a)), Y(s.r.y + D * Math.sin(a))]], c.muted, 1.5, [2, 4]);
      });
      // Roboter
      ctx.save(); ctx.translate(X(s.r.x), Y(s.r.y)); ctx.rotate(-(s.r.th - Math.PI / 2));
      ctx.fillStyle = c.surface; ctx.strokeStyle = c.text; ctx.lineWidth = 2;
      ctx.fillRect(-16, -14, 32, 34); ctx.strokeRect(-16, -14, 32, 34);
      ctx.beginPath(); ctx.arc(0, -2, 7, 0, 2 * Math.PI); ctx.stroke();
      ctx.restore();
      // Auswahl
      ctx.strokeStyle = c.accent; ctx.lineWidth = 2.5;
      ctx.strokeRect(X(s.sel[0] * RES), Y((s.sel[1] + 1) * RES), RES * sc, RES * sc);
      MV.text(ctx, s.modus === "esdf" ? "rot: Abstand > 0 (frei) · blau: < 0 (im Hindernis) · Linien je 1 m" : "rot: vor der Oberfläche · blau: dahinter · weiß: ±1 (trunkiert) oder unbeobachtet", X(0) + 4, Y(0) - 6, { size: 11, color: c.text });
    };
    function show() {
      const [i, j] = s.sel, cx = (i + 0.5) * RES, cy = (j + 0.5) * RES;
      const d = sdf(cx, cy), t = tsdf(i, j);
      let ts = t.wert === undefined ? "nicht beobachtet, " + t.grund : `Abstand entlang des Strahls ${fmt(t.dr, 2)} m → tsdf = clamp(${fmt(t.dr, 2)} / ${fmt(s.tau, 2)}) = ${fmt(t.wert, 2)}`;
      let band = 0, beob = 0;
      for (let jj = 0; jj < NY; jj++) for (let ii = 0; ii < NX; ii++) { const q = tsdf(ii, jj); if (q.wert !== undefined) { beob++; if (Math.abs(q.wert) < 1) band++; } }
      v.readout.textContent = `Zelle (${fmt(cx, 3)}; ${fmt(cy, 3)}) m · ESDF d = ${fmt(d, 2)} m\nTSDF bei τ = ${fmt(s.tau, 2)} m: ${ts}\n${beob} Zellen beobachtet, davon ${band} mit |tsdf| < 1. Nur diese tragen Information über die Oberfläche.`;
      cv.draw();
    }
    let zieh = false;
    MV.drag(cv, {
      down(p) {
        const x = (p.x - X0) / sc, y = H - (p.y - Y0) / sc;
        if (Math.hypot(x - s.r.x, y - s.r.y) < 0.5) { zieh = true; return true; }
        if (x >= 0 && x < W && y >= 0 && y < H) { s.sel = [Math.floor(x / RES), Math.floor(y / RES)]; show(); }
        return false;
      },
      move(p) {
        if (!zieh) return;
        const x = M.clamp((p.x - X0) / sc, 0.4, W - 0.4), y = M.clamp(H - (p.y - Y0) / sc, 0.4, H - 0.4);
        if (sdf(x, y) > 0.45) { s.r.x = x; s.r.y = y; show(); }
      },
      up() { zieh = false; }
    });
    MV.select(v.controls, { label: "Darstellung", value: s.modus, options: [["tsdf", "TSDF (trunkiert, nur Sichtfeld)"], ["esdf", "ESDF (ganze Karte)"]], onchange: (x) => { s.modus = x; show(); } });
    MV.slider(v.controls, { label: "Trunkierung τ", min: 0.25, max: 2, step: 0.25, value: s.tau, unit: "m", oninput: (x) => { s.tau = x; show(); } });
    MV.slider(v.controls, { label: "Blickrichtung", min: 30, max: 150, step: 5, value: 90, fmt: (x) => x + "°", oninput: (x) => { s.r.th = x * RAD; show(); } });
    MV.slider(v.controls, { label: "Öffnungswinkel Sichtfeld", min: 20, max: 120, step: 5, value: s.fov, fmt: (x) => x + "°", oninput: (x) => { s.fov = x; show(); } });
    show();
  });

  /* ---------- 4 · Inverse Range Sensor Model ---------- */
  MV.viz("k2-irsm", function (v) {
    const RES = 0.5, NX = 16, NY = 14, sc = 40, X0 = 16, Y0 = 12;
    const ROB = { x: 4, y: -0.5, th: 90 * RAD };
    const s = { alpha: 0.5, beta: 10, zmax: 6, n: 5, wand: 4, sel: [7, 7] };
    const X = (x) => X0 + x * sc, Y = (y) => Y0 + (NY * RES - y) * sc;
    const wandSeg = () => [[-1, s.wand, 5.5, s.wand + 1.2]];
    function strahlen() {
      const out = [];
      for (let j = 0; j < s.n; j++) {
        const th = s.n === 1 ? 0 : (-45 + 90 * j / (s.n - 1)) * RAD;
        out.push({ th, z: strahl(ROB.x, ROB.y, ROB.th + th, s.zmax, wandSeg()) });
      }
      return out;
    }
    /** inverse_range_sensor_model nach Thrun, liefert Fall und Zwischenwerte. */
    function modell(i, j, B) {
      const xi = (i + 0.5) * RES, yi = (j + 0.5) * RES;
      const r = Math.hypot(xi - ROB.x, yi - ROB.y);
      const phi = M.wrap(Math.atan2(yi - ROB.y, xi - ROB.x) - ROB.th);
      let k = 0;
      B.forEach((b, q) => { if (Math.abs(phi - b.th) < Math.abs(phi - B[k].th)) k = q; });
      const zk = B[k].z, thk = B[k].th;
      const c1 = r > Math.min(s.zmax, zk + s.alpha / 2) || Math.abs(phi - thk) > s.beta * RAD / 2;
      const c2 = zk < s.zmax && Math.abs(r - zk) < s.alpha / 2;
      const c3 = r <= zk;
      const fall = c1 ? "l0" : c2 ? "occ" : c3 ? "free" : "l0";
      return { xi, yi, r, phi, k, zk, thk, c1, c2, c3, fall };
    }
    const cv = MV.canvas(v.stage, { width: 640, height: 345, label: "Zellen im Sichtbereich eines Laserscanners nach dem inversen Messmodell" });
    let zaehler = { l0: 0, occ: 0, free: 0 };
    cv.drawFn = (ctx, w, h, c) => {
      const B = strahlen();
      zaehler = { l0: 0, occ: 0, free: 0 };
      for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) {
        const m = modell(i, j, B);
        zaehler[m.fall]++;
        const x = X(i * RES), y = Y((j + 1) * RES), cw = RES * sc;
        if (m.fall === "occ") { ctx.fillStyle = c.s1; ctx.fillRect(x, y, cw, cw); }
        else if (m.fall === "free") { ctx.fillStyle = c.muted; ctx.globalAlpha = 0.45; ctx.fillRect(x, y, cw, cw); ctx.globalAlpha = 1; }
        ctx.strokeStyle = c.grid; ctx.lineWidth = 1; ctx.strokeRect(x + 0.5, y + 0.5, cw - 1, cw - 1);
      }
      // Hindernis
      ctx.save();
      ctx.beginPath(); ctx.rect(X(0), Y(NY * RES), NX * RES * sc, NY * RES * sc); ctx.clip();
      const [[ax, ay, bx, by]] = wandSeg().map(([a, b, cc, d]) => [a, b, cc, d]);
      MV.line(ctx, [[X(ax), Y(ay)], [X(bx), Y(by)]], c.s4, 4);
      // Strahlen
      B.forEach((b) => {
        const a = ROB.th + b.th;
        MV.line(ctx, [[X(ROB.x), Y(ROB.y)], [X(ROB.x + b.z * Math.cos(a)), Y(ROB.y + b.z * Math.sin(a))]], c.s2, 1.5, [2, 3]);
        if (b.z < s.zmax) MV.circle(ctx, X(ROB.x + b.z * Math.cos(a)), Y(ROB.y + b.z * Math.sin(a)), 3.5, c.s2);
      });
      ctx.restore();
      // Roboter
      ctx.fillStyle = c.surface; ctx.strokeStyle = c.text; ctx.lineWidth = 2;
      ctx.fillRect(X(ROB.x) - 18, Y(ROB.y) - 12, 36, 30); ctx.strokeRect(X(ROB.x) - 18, Y(ROB.y) - 12, 36, 30);
      MV.circle(ctx, X(ROB.x), Y(ROB.y), 5, null, c.text, 2);
      // Auswahl
      const m = modell(s.sel[0], s.sel[1], B);
      ctx.strokeStyle = c.s5; ctx.lineWidth = 3;
      ctx.strokeRect(X(s.sel[0] * RES), Y((s.sel[1] + 1) * RES), RES * sc, RES * sc);
      // Algorithmus mit Werten
      const px = 362;
      let y = 22;
      const zeile = (t, o) => { MV.text(ctx, t, px, y, Object.assign({ size: 12, color: c.text }, o || {})); y += 17; };
      zeile("inverse_range_sensor_model", { bold: true });
      zeile(`Zelle mᵢ, Mitte (${fmt(m.xi, 2)}; ${fmt(m.yi, 2)}) m`, { color: c.muted });
      zeile(`r = ${fmt(m.r, 2)} m`);
      zeile(`φ = atan2(…) − θ = ${deg(m.phi)}`);
      zeile(`k = ${m.k + 1}, θₖ = ${deg(m.thk)}, zᵏ = ${fmt(m.zk, 2)} m`);
      y += 6;
      const tr = (ok, fall) => ({ color: m.fall === fall && ok ? c.s5 : c.text, bold: m.fall === fall && ok });
      zeile("① r > min(zₘₐₓ, zᵏ + α/2) oder", tr(m.c1, "l0"));
      zeile(`    |φ − θₖ| > β/2 ? ${m.c1 ? "ja → l₀" : "nein"}`, tr(m.c1, "l0"));
      zeile("② zᵏ < zₘₐₓ und |r − zᵏ| < α/2 ?", tr(!m.c1 && m.c2, "occ"));
      zeile(`    ${m.c1 ? "nicht geprüft" : m.c2 ? "ja → l_occ" : "nein"}`, tr(!m.c1 && m.c2, "occ"));
      zeile(`③ r ≤ zᵏ ? ${m.c1 || m.c2 ? "nicht geprüft" : m.c3 ? "ja → l_free" : "nein → l₀"}`, tr(!m.c1 && !m.c2 && m.c3, "free"));
      y += 10;
      [["befahrbar, l_free", c.muted, 0.45], ["Hindernis, l_occ", c.s1, 1], ["ungesehen, l₀", c.bg, 1]].forEach(([t, f, a]) => {
        ctx.globalAlpha = a; ctx.fillStyle = f; ctx.fillRect(px, y - 10, 12, 12); ctx.globalAlpha = 1;
        ctx.strokeStyle = c.muted; ctx.lineWidth = 1; ctx.strokeRect(px + 0.5, y - 9.5, 11, 11);
        zeile("    " + t);
      });
    };
    function show() {
      cv.draw();
      v.readout.textContent = `${s.n} Strahlen, α = ${fmt(s.alpha, 1)} m, β = ${s.beta}°, zₘₐₓ = ${s.zmax} m\nl_free: ${zaehler.free} Zellen · l_occ: ${zaehler.occ} Zellen · l₀: ${zaehler.l0} Zellen`;
    }
    MV.drag(cv, {
      down(p) {
        const x = (p.x - X0) / sc, y = NY * RES - (p.y - Y0) / sc;
        if (x < 0 || x >= NX * RES || y < 0 || y >= NY * RES) return false;
        s.sel = [Math.floor(x / RES), Math.floor(y / RES)];
        show();
        return false;
      }
    });
    MV.slider(v.controls, { label: "Hindernisdicke α", min: 0.1, max: 2, step: 0.1, value: s.alpha, digits: 1, unit: "m", oninput: (x) => { s.alpha = x; show(); } });
    MV.slider(v.controls, { label: "Strahlbreite β", min: 2, max: 40, step: 1, value: s.beta, fmt: (x) => x + "°", oninput: (x) => { s.beta = x; show(); } });
    MV.slider(v.controls, { label: "Reichweite zₘₐₓ", min: 2, max: 7, step: 0.5, value: s.zmax, digits: 1, unit: "m", oninput: (x) => { s.zmax = x; show(); } });
    MV.slider(v.controls, { label: "Anzahl Strahlen", min: 1, max: 9, step: 1, value: s.n, digits: 0, oninput: (x) => { s.n = x; show(); } });
    MV.slider(v.controls, { label: "Abstand Hindernis", min: 1.5, max: 6.5, step: 0.25, value: s.wand, unit: "m", oninput: (x) => { s.wand = x; show(); } });
    show();
  });

  /* ---------- 5 · Occupancy Grid Mapping mit Log-Odds ---------- */
  MV.viz("k2-ogm", function (v) {
    const RES = 0.25, NX = 64, NY = 40, NB = 90, ZMAX = 6, STEP = 0.5;
    const K = karte(32, 10, 36);
    const s = { pocc: 0.75, pfree: 0.45, sigma: 0.03, drift: false, anzeige: "p", sel: [0, 12] };
    const logit = (p) => Math.log(p / (1 - p));
    const prob = (l) => 1 - 1 / (1 + Math.exp(l));
    let Lg, hist, nOcc, nFree, last, art, stamp, sPos, scans, rnd, fehler, aktPose;
    function reset() {
      Lg = new Float64Array(NX * NY); hist = Array.from({ length: NX * NY }, () => []);
      nOcc = new Uint16Array(NX * NY); nFree = new Uint16Array(NX * NY);
      last = new Int32Array(NX * NY).fill(-1); art = new Uint8Array(NX * NY);
      stamp = 0; sPos = 0; scans = 0; rnd = M.rng(21); fehler = { x: 0, y: 0, th: 0 };
      aktPose = pose(0);
    }
    function schritt() {
      const p = pose(sPos);
      if (s.drift) { fehler.th += 0.02 * M.gauss(rnd); fehler.x += 0.04 * M.gauss(rnd); fehler.y += 0.04 * M.gauss(rnd); }
      const est = s.drift ? { x: p.x + fehler.x, y: p.y + fehler.y, th: p.th + fehler.th } : p;
      const S = scan(p, NB, ZMAX, s.sigma, rnd);
      stamp++;
      const touched = [];
      const mark = (x, y, occ) => {
        const i = Math.floor(x / RES), j = Math.floor(y / RES);
        if (i < 0 || j < 0 || i >= NX || j >= NY) return;
        const id = j * NX + i;
        if (last[id] !== stamp) { last[id] = stamp; art[id] = occ ? 1 : 0; touched.push(id); }
        else if (occ) art[id] = 1;
      };
      S.forEach((b) => {
        const a = est.th + b.a, ca = Math.cos(a), sa = Math.sin(a);
        const frei = b.treffer ? b.z - RES / 2 : b.z;
        for (let t = 0; t < frei; t += RES / 2) mark(est.x + t * ca, est.y + t * sa, false);
        if (b.treffer) for (let t = b.z - RES / 2; t <= b.z + RES / 2; t += RES / 2) mark(est.x + t * ca, est.y + t * sa, true);
      });
      const lo = logit(s.pocc), lf = logit(s.pfree);
      touched.forEach((id) => {
        if (art[id]) { Lg[id] += lo; nOcc[id]++; } else { Lg[id] += lf; nFree[id]++; }
        hist[id].push(Lg[id]);
      });
      aktPose = est;
      sPos += STEP; scans++;
    }
    const cv = MV.canvas(v.stage, { width: 640, height: 480, label: "Occupancy Grid nach mehreren Scans und Verlauf einer Zelle" });
    cv.drawFn = (ctx, w, h, c) => {
      for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) {
        const l = Lg[j * NX + i];
        const x = K.X(i * RES), y = K.Y((j + 1) * RES), cw = RES * K.sc + 0.3;
        if (s.anzeige === "p") { ctx.fillStyle = c.text; ctx.globalAlpha = prob(l) * 0.92; }
        else { ctx.fillStyle = l >= 0 ? c.s1 : c.s4; ctx.globalAlpha = Math.min(Math.abs(l) / 5, 1) * 0.9; }
        ctx.fillRect(x, y, cw, cw);
        ctx.globalAlpha = 1;
      }
      raumZeichnen(ctx, K, c.s3, 1, [3, 4]);
      roboter(ctx, K, aktPose, c.s2, 6);
      ctx.strokeStyle = c.s5; ctx.lineWidth = 2.5;
      ctx.strokeRect(K.X(s.sel[0] * RES) - 1, K.Y((s.sel[1] + 1) * RES) - 1, RES * K.sc + 2, RES * K.sc + 2);
      // Verlauf der gewählten Zelle
      const H = hist[s.sel[1] * NX + s.sel[0]];
      const nmax = Math.max(10, H.length);
      const P = MV.plot(ctx, { x: 70, y: 386, w: 540, h: 60, xmin: 0, xmax: nmax, ymin: 0, ymax: 1, yticks: [0, 0.5, 1], ydigits: 1, xticks: [0, Math.round(nmax / 2), nmax], xlabel: "Anzahl Updates der markierten Zelle", ylabel: "p", ylabelOffset: 30 }, c);
      MV.line(ctx, [[P.X(0), P.Y(0.5)]].concat(H.map((l, k) => [P.X(k + 1), P.Y(prob(l))])), c.s5, 2);
      H.forEach((l, k) => MV.circle(ctx, P.X(k + 1), P.Y(prob(l)), 2.5, c.s5));
    };
    function show() {
      const id = s.sel[1] * NX + s.sel[0], l = Lg[id];
      let beob = 0, binaer = 0;
      for (let k = 0; k < NX * NY; k++) if (nOcc[k] + nFree[k] > 0) { beob++; const p = prob(Lg[k]); if (p < 0.1 || p > 0.9) binaer++; }
      v.readout.textContent = `Scans ${scans} · l_occ = ln(${fmt(s.pocc, 2)}/${fmt(1 - s.pocc, 2)}) = ${fmt(logit(s.pocc), 3)} · l_free = ln(${fmt(s.pfree, 2)}/${fmt(1 - s.pfree, 2)}) = ${fmt(logit(s.pfree), 3)} · l₀ = 0\n` +
        `${beob} Zellen beobachtet, davon ${beob ? fmt(100 * binaer / beob, 0) : 0} % fast binär (p < 0,1 oder p > 0,9)\n` +
        `markierte Zelle: ${nOcc[id]}× belegt, ${nFree[id]}× frei → l = ${fmt(l, 3)}, p = 1 − 1/(1 + e^l) = ${fmt(prob(l), 3)}`;
      cv.draw();
    }
    MV.drag(cv, {
      down(p) {
        const [x, y] = K.inv(p);
        if (x < 0 || x >= RAUM_W || y < 0 || y >= RAUM_H) return false;
        s.sel = [Math.floor(x / RES), Math.floor(y / RES)];
        show();
        return false;
      }
    });
    let acc = 0;
    const lp = MV.loop((dt) => { acc += dt; if (acc > 0.12) { acc = 0; schritt(); show(); } });
    const play = MV.button(v.controls, "▶ Start", () => { if (lp.running) { lp.stop(); play.textContent = "▶ Start"; } else { lp.start(); play.textContent = "⏸ Pause"; } }, "primary");
    MV.button(v.controls, "Ein Scan", () => { schritt(); show(); });
    MV.button(v.controls, "Neu", () => { reset(); show(); });
    MV.select(v.controls, { label: "Anzeige", value: s.anzeige, options: [["p", "Wahrscheinlichkeit p"], ["l", "Log-Odds l"]], onchange: (x) => { s.anzeige = x; show(); } });
    MV.slider(v.controls, { label: "p_occ", min: 0.55, max: 0.95, step: 0.05, value: s.pocc, oninput: (x) => { s.pocc = x; show(); } });
    MV.slider(v.controls, { label: "p_free", min: 0.05, max: 0.45, step: 0.05, value: s.pfree, oninput: (x) => { s.pfree = x; show(); } });
    MV.slider(v.controls, { label: "Messrauschen σ", min: 0, max: 0.2, step: 0.01, value: s.sigma, unit: "m", oninput: (x) => { s.sigma = x; } });
    MV.checkbox(v.controls, { label: "Posen mit Odometriefehler", value: false, onchange: (x) => { s.drift = x; } });
    reset();
    for (let k = 0; k < 3; k++) schritt();
    show();
  });

  /* ---------- 6 · Posenbasierte Point Cloud Fusion ---------- */
  MV.viz("k2-fusion", function (v) {
    const NB = 120, ZMAX = 8;
    const s = { voxel: 0.5 };
    let rnd, roh, k, lokal, akt, karteP;
    const K = karte(228, 28, 25);
    function downsample(pts, vox) {
      if (!vox) return pts;
      const m = new Map();
      pts.forEach(([x, y]) => {
        const key = Math.floor(x / vox) + "," + Math.floor(y / vox);
        const e = m.get(key);
        if (e) { e[0] += x; e[1] += y; e[2]++; } else m.set(key, [x, y, 1]);
      });
      return Array.from(m.values(), (e) => [e[0] / e[2], e[1] / e[2]]);
    }
    function reset() { rnd = M.rng(5); roh = []; k = 0; lokal = []; akt = pose(0); karteP = []; }
    function schritt() {
      const p = pose(k * 1.2);
      // 1. Einlesen im Sensor-Koordinatensystem
      lokal = scan(p, NB, ZMAX, 0.03, rnd).filter((b) => b.treffer).map((b) => [b.z * Math.cos(b.a), b.z * Math.sin(b.a)]);
      // 2. Transformation ins Weltsystem, 3. Integration
      const c = Math.cos(p.th), sn = Math.sin(p.th);
      lokal.forEach(([x, y]) => roh.push([c * x - sn * y + p.x, sn * x + c * y + p.y]));
      karteP = downsample(roh, s.voxel);
      akt = p; k++;
    }
    const cv = MV.canvas(v.stage, { width: 640, height: 300, label: "Scan im Sensor-Koordinatensystem und fusionierte Karte" });
    cv.drawFn = (ctx, w, h, c) => {
      // Sensorfenster
      const cx = 108, cy = 150, ss = 11;
      MV.text(ctx, "1. Scan im Sensor-KS", 10, 18, { size: 12, bold: true });
      ctx.strokeStyle = c.grid; ctx.strokeRect(14, 28, 188, 250);
      ctx.fillStyle = c.s4;
      lokal.forEach(([x, y]) => ctx.fillRect(cx - y * ss - 1.2, cy - x * ss - 1.2, 2.4, 2.4));
      MV.arrow(ctx, cx, cy, cx, cy - 24, c.s2, 2, 7);
      MV.arrow(ctx, cx, cy, cx - 24, cy, c.s3, 2, 7);
      MV.text(ctx, "xₛ", cx + 5, cy - 18, { size: 11, color: c.s2 });
      MV.text(ctx, "yₛ", cx - 28, cy + 14, { size: 11, color: c.s3 });
      // Karte
      MV.text(ctx, "2. Transformation, 3. Integration im Welt-KS", 228, 18, { size: 12, bold: true });
      ctx.strokeStyle = c.grid; ctx.strokeRect(K.X(0), K.Y(RAUM_H), RAUM_W * K.sc, RAUM_H * K.sc);
      if (s.voxel) {
        ctx.save(); ctx.strokeStyle = c.grid; ctx.lineWidth = 0.5;
        if (s.voxel >= 0.2) {
          for (let x = 0; x <= RAUM_W + 1e-9; x += s.voxel) { ctx.beginPath(); ctx.moveTo(K.X(x), K.Y(0)); ctx.lineTo(K.X(x), K.Y(RAUM_H)); ctx.stroke(); }
          for (let y = 0; y <= RAUM_H + 1e-9; y += s.voxel) { ctx.beginPath(); ctx.moveTo(K.X(0), K.Y(y)); ctx.lineTo(K.X(RAUM_W), K.Y(y)); ctx.stroke(); }
        }
        ctx.restore();
      }
      ctx.fillStyle = c.s1;
      karteP.forEach(([x, y]) => ctx.fillRect(K.X(x) - 1.3, K.Y(y) - 1.3, 2.6, 2.6));
      const cth = Math.cos(akt.th), sth = Math.sin(akt.th);
      ctx.fillStyle = c.s4;
      lokal.forEach(([x, y]) => ctx.fillRect(K.X(cth * x - sth * y + akt.x) - 1, K.Y(sth * x + cth * y + akt.y) - 1, 2, 2));
      roboter(ctx, K, akt, c.s2, 5);
    };
    function show() {
      const T = `T = [cos θ  −sin θ  x; sin θ  cos θ  y] mit x = ${fmt(akt.x, 2)} m, y = ${fmt(akt.y, 2)} m, θ = ${deg(akt.th)}`;
      v.readout.textContent = `Scan ${k} mit ${lokal.length} Punkten · ${T}\n` +
        `Rohpunkte ${roh.length} (${bytes(roh.length * 8)}) · Karte nach voxel_down_sample(${fmt(s.voxel, 2)}) ${karteP.length} Punkte (${bytes(karteP.length * 8)}) = ${roh.length ? fmt(100 * karteP.length / roh.length, 1) : 0} % der Rohdaten`;
      cv.draw();
    }
    let acc = 0;
    const lp = MV.loop((dt) => { acc += dt; if (acc > 0.25) { acc = 0; schritt(); show(); } });
    MV.button(v.controls, "Nächster Scan", () => { schritt(); show(); }, "primary");
    const play = MV.button(v.controls, "▶ Start", () => { if (lp.running) { lp.stop(); play.textContent = "▶ Start"; } else { lp.start(); play.textContent = "⏸ Pause"; } });
    MV.button(v.controls, "Neu", () => { reset(); schritt(); show(); });
    MV.slider(v.controls, { label: "Voxelgröße (0 = aus)", min: 0, max: 1, step: 0.05, value: s.voxel, unit: "m", oninput: (x) => { s.voxel = x; karteP = downsample(roh, s.voxel); show(); } });
    reset();
    schritt();
    show();
  });
})();
