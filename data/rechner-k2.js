/* Rechentrainer Kapitel 2: Log-Odds, Occupancy Grid Mapping, Inverse Range Sensor Model, Octree, TSDF, Punktrate */
(function (root) {
  "use strict";
  const { z, kl, ri, rc } = root.RH;
  const R = root.RECHNER;
  const DEG = Math.PI / 180;
  const nice = (x, d) => Math.abs(x * 10 ** (d || 3) - Math.round(x * 10 ** (d || 3))) < 1e-9;
  const gcd = (a, b) => (b ? gcd(b, a % b) : a);
  const tausender = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, "{.}");

  /* ---------- Reine Rechenfunktionen ---------- */
  Object.assign(root.RECHNEN, {
    /** prob2log von F25 */
    prob2log(p) { return Math.log(p / (1 - p)); },
    /** log2prob von F25 */
    log2prob(l) { return 1 - 1 / (1 + Math.exp(l)); },
    /** Zellupdate nach F21 über nOcc belegte und nFree freie Messungen, Start bei l_0. */
    ogmUpdate(p0, pOcc, pFree, nOcc, nFree) {
      const lg = root.RECHNEN.prob2log;
      const l0 = lg(p0), lo = lg(pOcc), lf = lg(pFree);
      const l = l0 + nOcc * (lo - l0) + nFree * (lf - l0);
      return { l0, lo, lf, l, odds: Math.exp(l), p: 1 - 1 / (1 + Math.exp(l)) };
    },
    /** inverse_range_sensor_model nach F23. beams: [{th, z}] relativ zur Blickrichtung, Winkel in rad. */
    irsm(rx, ry, rth, xi, yi, beams, alpha, beta, zmax) {
      const r = Math.hypot(xi - rx, yi - ry);
      let phi = Math.atan2(yi - ry, xi - rx) - rth;
      phi = Math.atan2(Math.sin(phi), Math.cos(phi));
      let k = 0;
      beams.forEach((b, q) => { if (Math.abs(phi - b.th) < Math.abs(phi - beams[k].th)) k = q; });
      const zk = beams[k].z, thk = beams[k].th;
      let fall = "l0";
      if (r > Math.min(zmax, zk + alpha / 2) || Math.abs(phi - thk) > beta / 2) fall = "l0";
      else if (zk < zmax && Math.abs(r - zk) < alpha / 2) fall = "occ";
      else if (r <= zk) fall = "free";
      return { r, phi, k, zk, thk, fall };
    },
    /** Punkte pro Sekunde eines rotierenden LiDAR nach F11. */
    lidarRate(f, ebenen, aufl) { return f * ebenen * Math.round(360 / aufl); },
    /** Octree mit Wurzelkante L: Kante und Voxelanzahl auf Ebene d. */
    octree(L, d) { return { kante: L / 2 ** d, anzahl: 8 ** d, quad: 4 ** d }; },
    /** Benötigte Tiefe für Auflösung res. */
    octreeTiefe(L, res) { return Math.ceil(Math.log2(L / res) - 1e-9); },
    /** Normierte TSDF wie in der Legende von F15, Werte in [−1, 1]. */
    tsdf(d, tau) { return Math.max(-1, Math.min(1, d / tau)); },
    /** Zellen und Byte eines vollen Grids. */
    gridSpeicher(ausdehnung, res, byteJeZelle) {
      const n = ausdehnung.reduce((a, e) => a * Math.round(e / res), 1);
      return { n, bytes: n * byteJeZelle };
    }
  });
  const RN = root.RECHNEN;

  const LN = String.raw`\ln 2 \approx 0{,}693`, LN3 = String.raw`\ln 3 \approx 1{,}099`;
  /* Wahrscheinlichkeiten mit Odds n/d und ln aus ln 2 und ln 3 */
  const ODDS = [
    { p: 0.1, n: 1, d: 9, lt: String.raw`-2\ln 3`, lh: -2.198 },
    { p: 0.2, n: 1, d: 4, lt: String.raw`-2\ln 2`, lh: -1.386 },
    { p: 0.25, n: 1, d: 3, lt: String.raw`-\ln 3`, lh: -1.099 },
    { p: 0.4, n: 2, d: 3, lt: String.raw`\ln 2 - \ln 3`, lh: -0.406 },
    { p: 0.5, n: 1, d: 1, lt: "0", lh: 0 },
    { p: 0.6, n: 3, d: 2, lt: String.raw`\ln 3 - \ln 2`, lh: 0.406 },
    { p: 0.75, n: 3, d: 1, lt: String.raw`\ln 3`, lh: 1.099 },
    { p: 0.8, n: 4, d: 1, lt: String.raw`2\ln 2`, lh: 1.386 },
    { p: 0.9, n: 9, d: 1, lt: String.raw`2\ln 3`, lh: 2.198 }
  ];
  const find = (p) => ODDS.find((q) => Math.abs(q.p - p) < 1e-9);
  const bruch = (n, d) => { const g = gcd(n, d); n /= g; d /= g; return d === 1 ? String(n) : String.raw`\tfrac{${n}}{${d}}`; };
  const ob = (e) => bruch(e.n, e.d);

  /* ---------- Generatoren ---------- */
  R.push({
    id: "r2-logodds", k: 2, folie: "F22, F25", titel: "Wahrscheinlichkeit und Log-Odds umrechnen (prob2log, log2prob)",
    gen() {
      const auswahl = ODDS.filter((e) => e.p !== 0.5);
      const a = rc(auswahl);
      let b;
      do { b = rc(auswahl); } while (b === a);
      return {
        frage: String.raw`a) Berechne die Log-Odds $l$ einer Zelle mit $p = ${z(a.p)}$. b) Eine Zelle hat $l = ${z(b.lh)}$. Wie groß ist ihre Belegungswahrscheinlichkeit $p$? Gegeben: $${LN}$, $${LN3}$.`,
        loesung: String.raw`a) Odds $\frac{p}{1-p} = \frac{${z(a.p)}}{${z(1 - a.p)}} = ${ob(a)}$, also $$l = \ln ${ob(a)} = ${a.lt} \approx ${z(a.lh)}$$ b) $l = ${z(b.lh)} \approx ${b.lt}$, also Odds $e^l = ${ob(b)}$. $$p = 1 - \frac{1}{1 + e^l} = \frac{\text{Odds}}{1 + \text{Odds}} = ${z(b.p)}$$ Kontrolle: $l > 0$ heißt $p > 0{,}5$, $l < 0$ heißt $p < 0{,}5$.`,
        ergebnis: [{ label: "l (a)", wert: Math.log(a.p / (1 - a.p)), tol: 0.01 }, { label: "p (b)", wert: b.p, tol: 0.002 }]
      };
    }
  });

  R.push({
    id: "r2-update", k: 2, folie: "F19, F21–F22, F25", stern: true, titel: "Zellupdate über mehrere Scans und Rückrechnung auf p",
    gen() {
      let p0, po, pf, a, b, r;
      for (let i = 0; i < 3000; i++) {
        p0 = rc([0.5, 0.5, 0.5, 0.25, 0.2]);
        po = rc([0.6, 0.75, 0.8, 0.9]); pf = rc([0.4, 0.25, 0.2, 0.1]);
        a = ri(0, 4); b = ri(0, 3);
        if (a + b < 2 || po <= p0 || pf >= p0) continue;
        r = RN.ogmUpdate(p0, po, pf, a, b);
        if (nice(r.p, 3) && r.p > 0.001 && r.p < 0.999) break;
      }
      const E0 = find(p0), Eo = find(po), Ef = find(pf);
      const lHand = E0.lh + a * (Eo.lh - E0.lh) + b * (Ef.lh - E0.lh);
      // Odds als Bruch
      const fo = [Eo.n * E0.d, Eo.d * E0.n], ff = [Ef.n * E0.d, Ef.d * E0.n];
      let N = E0.n * fo[0] ** a * ff[0] ** b, D = E0.d * fo[1] ** a * ff[1] ** b;
      const g = gcd(N, D); N /= g; D /= g;
      const prior = p0 === 0.5 ? String.raw`$l_0 = \ln 1 = 0$` : String.raw`$l_0 = \ln ${ob(E0)} = ${E0.lt} \approx ${z(E0.lh)}$`;
      return {
        frage: String.raw`Eine Zelle hat die Prior-Belegungswahrscheinlichkeit $p_0 = ${z(p0)}$. Das inverse Messmodell liefert $p_{occ} = ${z(po)}$ für »belegt« und $p_{free} = ${z(pf)}$ für »frei«. Die Zelle wird ${a}-mal als belegt und ${b}-mal als frei gemessen. Berechne $l_t$ mit dem Update von F21 und die Wahrscheinlichkeit $p$. Gegeben: $${LN}$, $${LN3}$.`,
        loesung: String.raw`Log-Odds ${prior}, $l_{occ} = ${Eo.lt} \approx ${z(Eo.lh)}$, $l_{free} = ${Ef.lt} \approx ${z(Ef.lh)}$. Start ist $l_0$, jedes Update addiert $l_{meas} - l_0$. $$l_t = ${z(E0.lh)} + ${a}\cdot(${z(Eo.lh)} - ${kl(E0.lh)}) + ${b}\cdot(${z(Ef.lh)} - ${kl(E0.lh)}) \approx ${z(lHand)}$$ Ohne Taschenrechner über die Odds. Startodds $${ob(E0)}$, Faktor je Treffer $${bruch(fo[0], fo[1])}$, je Freimessung $${bruch(ff[0], ff[1])}$. $$\text{Odds} = ${ob(E0)}\cdot\left(${bruch(fo[0], fo[1])}\right)^{${a}}\cdot\left(${bruch(ff[0], ff[1])}\right)^{${b}} = ${bruch(N, D)}, \qquad p = \frac{\text{Odds}}{1 + \text{Odds}} = \frac{${N}}{${N + D}} = ${z(r.p, 3)}$$`,
        ergebnis: [{ label: "lₜ", wert: r.l, tol: 0.02 }, { label: "p", wert: r.p, tol: 0.002 }]
      };
    }
  });

  R.push({
    id: "r2-irsm", k: 2, folie: "F23–F24", stern: true, titel: "Inverse Range Sensor Model: Zelle einordnen",
    gen() {
      const BEAMS = [-60, -30, 0, 30, 60];
      const th = rc([0, 90, 180, -90]);
      const rx = ri(0, 4), ry = ri(0, 4);
      const rel = rc([[2, 0], [3, 0], [4, 0], [5, 0], [4, 3], [4, -3], [3, 4], [3, -4], [8, 6], [6, -8], [0, 3], [0, -2]]);
      const c = Math.round(Math.cos(th * DEG)), s = Math.round(Math.sin(th * DEG));
      const xi = rx + c * rel[0] - s * rel[1], yi = ry + s * rel[0] + c * rel[1];
      const alpha = rc([0.4, 0.5, 1]), beta = rc([10, 15, 20]), zmax = rc([8, 10]);
      const r0 = Math.hypot(rel[0], rel[1]);
      const phi0 = Math.atan2(rel[1], rel[0]) / DEG;
      let k = 0;
      BEAMS.forEach((b, q) => { if (Math.abs(phi0 - b) < Math.abs(phi0 - BEAMS[k])) k = q; });
      const zs = BEAMS.map(() => ri(2, 9));
      const d = rc([-2, -1, -0.1, 0, 0.1, 1, 2, "max"]);
      zs[k] = d === "max" ? zmax : Math.max(1, +(r0 + d).toFixed(3));
      const beams = BEAMS.map((b, q) => ({ th: b * DEG, z: zs[q] }));
      const res = RN.irsm(rx, ry, th * DEG, xi, yi, beams, alpha, beta * DEG, zmax);
      const wert = { occ: 1.099, free: -1.099, l0: 0 }[res.fall];
      const name = { occ: "l_{occ}", free: "l_{free}", l0: "l_0" }[res.fall];
      const phiD = Math.round(res.phi / DEG * 100) / 100, thk = BEAMS[res.k];
      const hilf = Number.isInteger(phiD) ? "" : String.raw` Gegeben: $\arctan(4/3) \approx 53{,}13^\circ$, $\arctan(3/4) \approx 36{,}87^\circ$.`;
      const c1a = res.r > Math.min(zmax, res.zk + alpha / 2), c1b = Math.abs(res.phi / DEG - thk) > beta / 2;
      const schritte = [String.raw`$r = \sqrt{(${xi} - ${kl(rx)})^2 + (${yi} - ${kl(ry)})^2} = ${z(res.r)}\,$m und $\phi = \operatorname{atan2}(${yi - ry}, ${xi - rx}) - ${kl(th)}^\circ = ${z(Math.atan2(yi - ry, xi - rx) / DEG, 2)}^\circ - ${kl(th)}^\circ = ${z(phiD, 2)}^\circ$ (auf $\pm 180^\circ$ normiert).`,
        String.raw`Nächster Strahl $k$ hat $\theta_{k,sens} = ${thk}^\circ$, also $|\phi - \theta_k| = ${z(Math.abs(phiD - thk), 2)}^\circ$ und $z_t^k = ${z(res.zk)}\,$m.`,
        String.raw`Prüfung 1: $\min(z_{max}, z^k + \alpha/2) = ${z(Math.min(zmax, res.zk + alpha / 2))}$. Ist $r$ größer? ${c1a ? "Ja" : "Nein"}. Ist $|\phi - \theta_k| > \beta/2 = ${z(beta / 2)}^\circ$? ${c1b ? "Ja" : "Nein"}.${c1a || c1b ? " Also $l_0$." : ""}`];
      if (!(c1a || c1b)) {
        const c2 = res.zk < zmax && Math.abs(res.r - res.zk) < alpha / 2;
        schritte.push(String.raw`Prüfung 2: Gilt $z^k < z_{max}$ und $|r - z^k| = ${z(Math.abs(res.r - res.zk))} < \alpha/2 = ${z(alpha / 2)}$? ${c2 ? "Ja, also $l_{occ}$." : "Nein."}`);
        if (!c2) schritte.push(String.raw`Prüfung 3: Gilt $r \le z^k$? ${res.r <= res.zk ? "Ja, also $l_{free}$." : "Nein, also $l_0$."}`);
      }
      return {
        frage: String.raw`Roboterpose $x_t = (${rx};\ ${ry};\ ${th}^\circ)$. Der Scanner hat Strahlen bei $\theta_{j,sens} = ${BEAMS.map((b) => b + "^\\circ").join(",\\ ")}$ mit den Messungen $z_t = (${zs.map((q) => z(q)).join(";\\ ")})\,$m, $z_{max} = ${zmax}\,$m, $\alpha = ${z(alpha)}\,$m, $\beta = ${beta}^\circ$. Welchen Wert gibt inverse_range_sensor_model für die Zelle mit Schwerpunkt $(${xi};\ ${yi})$ zurück? Es gilt $l_{occ} = 1{,}099$, $l_{free} = -1{,}099$, $l_0 = 0$.${hilf}`,
        loesung: schritte.join(" ") + String.raw` $$\text{Rückgabe } ${name} = ${z(wert)}$$`,
        ergebnis: [{ label: "r in m", wert: res.r, tol: 0.01 }, { label: "φ in °", wert: res.phi / DEG, tol: 0.05 }, { label: "Rückgabewert", wert, tol: 0.01 }]
      };
    }
  });

  R.push({
    id: "r2-lidar", k: 2, folie: "F11", titel: "Punktrate eines 3D-LiDAR und Speicherbedarf (Speicher eigene Ergänzung)",
    gen() {
      const f = rc([5, 10, 20]), n = rc([16, 32, 64]), a = rc([0.1, 0.2, 0.4]), B = rc([12, 16]), T = rc([10, 20, 60]);
      const rate = RN.lidarRate(f, n, a), ges = rate * T, mb = ges * B / 1e6;
      return {
        frage: String.raw`Ein rotierender 3D-LiDAR dreht mit $${f}\,$Hz, hat $${n}$ Ebenen und eine horizontale Auflösung von $${z(a)}^\circ$. Jeder Punkt wird mit $${B}\,$Byte gespeichert. Wie viele Punkte liefert er pro Sekunde, wie viele Millionen nach $${T}\,$s, und wie viel Speicher in MB ($10^6\,$Byte) braucht die unkomprimierte Karte dann?`,
        loesung: String.raw`Punkte je Umdrehung und Ebene $360^\circ / ${z(a)}^\circ = ${Math.round(360 / a)}$. $$${f}\,\text{Hz} \cdot ${n} \cdot ${Math.round(360 / a)} = ${tausender(rate)}\ \text{Punkte/s}$$ Nach $${T}\,$s sind es $${z(ges / 1e6, 3)}$ Mio. Punkte, also $${z(ges / 1e6, 3)}\cdot 10^6 \cdot ${B}\,\text{Byte} = ${z(mb, 3)}\,$MB. Ohne Downsampling wächst die Karte linear mit der Zeit.`,
        ergebnis: [{ label: "Punkte/s", wert: rate, tol: 0.5 }, { label: "Mio. Punkte", wert: ges / 1e6, tol: 0.001 }, { label: "MB", wert: mb, tol: 0.01 }]
      };
    }
  });

  R.push({
    id: "r2-octree", k: 2, folie: "F14", stern: true, titel: "Octree: Kantenlänge, Voxelanzahl und Tiefe",
    gen() {
      let L, d, d2;
      for (let i = 0; i < 200; i++) {
        L = rc([8, 12.8, 16, 25.6, 32]); d = ri(2, 6); d2 = ri(4, 9);
        if (nice(L / 2 ** d, 4) && nice(L / 2 ** d2, 4)) break;
      }
      const o = RN.octree(L, d), res = L / 2 ** d2;
      return {
        frage: String.raw`Ein Octree hat einen Wurzelwürfel mit Kantenlänge $${z(L)}\,$m. a) Wie lang ist die Kante eines Voxels auf Ebene $${d}$, und wie viele Voxel hat diese Ebene, wenn alles unterteilt ist? b) Wie viele Ebenen braucht man für eine Auflösung von $${z(res, 4)}\,$m?`,
        loesung: String.raw`Jede Unterteilung halbiert die Kante in allen drei Richtungen und erzeugt 8 Kinder. $$\text{Kante} = \frac{${z(L)}}{2^{${d}}} = ${z(o.kante, 4)}\,\text{m}, \qquad \text{Anzahl} = 8^{${d}} = ${tausender(o.anzahl)}$$ b) $\frac{${z(L)}}{${z(res, 4)}} = ${2 ** d2} = 2^{${d2}}$, also $${d2}$ Ebenen unter der Wurzel. Im 2D-Analogon (Quadtree) wären es $4^{${d}} = ${tausender(o.quad)}$ Zellen auf Ebene $${d}$.`,
        ergebnis: [{ label: "Kante in m", wert: o.kante, tol: 0.0005 }, { label: "Anzahl Voxel", wert: o.anzahl, tol: 0.5 }, { label: "Ebenen", wert: d2, tol: 0.1 }]
      };
    }
  });

  R.push({
    id: "r2-tsdf", k: 2, folie: "F15", stern: true, titel: "ESDF und TSDF berechnen (Normierung auf [−1, 1] eigene Ergänzung)",
    gen() {
      if (Math.random() < 0.5) {
        const W = rc([3, 4, 5]), tau = rc([0.2, 0.25, 0.5, 1]);
        const d1 = rc([0.1, 0.15, 0.2, 0.3, 0.5, 1, 2]), d2 = rc([0.05, 0.1, 0.2, 0.3, 1]);
        const t1 = RN.tsdf(d1, tau), t2 = RN.tsdf(-d2, tau);
        return {
          frage: String.raw`Ein Roboter blickt entlang eines Strahls auf eine Wand im Abstand $${W}\,$m. Die TSDF ist mit $\tau = ${z(tau)}\,$m trunkiert und auf $[-1, 1]$ normiert, positiv vor der Oberfläche. Berechne die TSDF-Werte der Punkte im Abstand $${z(W - d1)}\,$m und $${z(W + d2)}\,$m vom Roboter.`,
          loesung: String.raw`Vorzeichenbehafteter Abstand zur Oberfläche $d = ${W} - r$. $$d_1 = ${W} - ${z(W - d1)} = ${z(d1)}\,\text{m} \Rightarrow \text{tsdf} = \operatorname{clamp}\left(\tfrac{${z(d1)}}{${z(tau)}}, -1, 1\right) = ${z(t1)}$$ $$d_2 = ${W} - ${z(W + d2)} = ${z(-d2)}\,\text{m} \Rightarrow \text{tsdf} = \operatorname{clamp}\left(\tfrac{${z(-d2)}}{${z(tau)}}, -1, 1\right) = ${z(t2)}$$ Werte bei $\pm 1$ sind trunkiert. Weit entfernte Hindernisse sind nicht relevant.`,
          ergebnis: [{ label: "tsdf Punkt 1", wert: t1, tol: 0.005 }, { label: "tsdf Punkt 2", wert: t2, tol: 0.005 }]
        };
      }
      const px = ri(0, 4), py = ri(0, 4);
      const rel = [[3, 4], [4, 3], [5, 0], [0, 4], [6, 8], [2, 0], [0, 3], [-3, 4], [4, -3], [0, -5]];
      const H = [];
      while (H.length < 3) { const q = rc(rel); if (!H.includes(q)) H.push(q); }
      const ds = H.map(([a, b]) => Math.hypot(a, b)), dmin = Math.min(...ds);
      const tau = rc([2, 4, 5, 10]);
      const t = RN.tsdf(dmin, tau);
      return {
        frage: String.raw`In einer 2D-Karte liegen Hinderniszellen bei ${H.map(([a, b]) => "$(" + (px + a) + ";\\ " + (py + b) + ")$").join(", ")}. Berechne den ESDF-Wert der freien Zelle $(${px};\ ${py})$ und ihren TSDF-Wert bei Trunkierung $\tau = ${tau}\,$m (normiert auf $[-1, 1]$, positiv im freien Raum).`,
        loesung: String.raw`Abstände ${H.map(([a, b], i) => "$\\sqrt{" + a * a + " + " + b * b + "} = " + z(ds[i]) + "$").join(", ")}. Der ESDF-Wert ist der Abstand zum nächsten Hindernis, $d = ${z(dmin)}\,$m. $$\text{tsdf} = \operatorname{clamp}\left(\tfrac{${z(dmin)}}{${tau}}, -1, 1\right) = ${z(t)}$$`,
        ergebnis: [{ label: "ESDF in m", wert: dmin, tol: 0.01 }, { label: "TSDF", wert: t, tol: 0.005 }]
      };
    }
  });

  R.push({
    id: "r2-grid", k: 2, folie: "F8", stern: true, titel: "Speicherbedarf Occupancy Grid und Landmarkenliste (eigene Ergänzung)",
    gen() {
      const a = rc([20, 40, 50, 100]), b = rc([10, 20, 40]), res = rc([0.05, 0.1, 0.2, 0.5]);
      const h3 = rc([2, 4]), n = rc([100, 200, 500]);
      const g2 = RN.gridSpeicher([a, b], res, 1), g3 = RN.gridSpeicher([a, b, h3], res, 1);
      return {
        frage: String.raw`Eine Halle misst $${a}\,\text{m} \times ${b}\,\text{m}$ bei $${h3}\,$m Höhe. a) Wie viele Zellen hat ein 2D Occupancy Grid mit $${z(res)}\,$m Auflösung, und wie viele kB ($10^3\,$Byte) braucht es bei 1 Byte je Zelle? b) Wie viele Voxel hat ein volles 3D-Grid gleicher Auflösung? c) Wie viele Byte braucht eine Liste von $${n}$ 3D-Landmarken mit je drei float32 ($12\,$Byte)?`,
        loesung: String.raw`a) $\frac{${a}}{${z(res)}}\cdot\frac{${b}}{${z(res)}} = ${Math.round(a / res)}\cdot ${Math.round(b / res)} = ${tausender(g2.n)}$ Zellen, also $${z(g2.bytes / 1e3, 3)}\,$kB. b) $${Math.round(a / res)}\cdot ${Math.round(b / res)}\cdot ${Math.round(h3 / res)} = ${tausender(g3.n)}$ Voxel. c) $${n}\cdot 12 = ${tausender(n * 12)}\,$Byte. Das Grid speichert auch alle freien Zellen explizit, die Landmarkenliste nur die Landmarken.`,
        ergebnis: [{ label: "Zellen 2D", wert: g2.n, tol: 0.5 }, { label: "kB 2D", wert: g2.bytes / 1e3, tol: 0.05 }, { label: "Voxel 3D", wert: g3.n, tol: 0.5 }, { label: "Byte Landmarken", wert: n * 12, tol: 0.5 }]
      };
    }
  });

  if (typeof module !== "undefined") module.exports = RN;
})(typeof window !== "undefined" ? window : globalThis);
