/* Rechentrainer Kapitel 8: Ähnlichkeitsmaße, Zero-Shot, Speicher semantischer Karten, Interpolation, Octree */
(function (root) {
  "use strict";
  const { z, kl, ri, rc, shuffle } = root.RH;
  const R = root.RECHNER;
  const nice = (x, d) => Math.abs(x * 10 ** (d || 3) - Math.round(x * 10 ** (d || 3))) < 1e-9;

  /* ---------- Reine Rechenfunktionen ---------- */
  Object.assign(root.RECHNEN, {
    s8Dot(a, b) { return a.reduce((s, x, i) => s + x * b[i], 0); },
    s8Norm(a) { return Math.sqrt(a.reduce((s, x) => s + x * x, 0)); },
    /** Kosinus-Ähnlichkeit nach F9. */
    s8Cos(a, b) { return root.RECHNEN.s8Dot(a, b) / (root.RECHNEN.s8Norm(a) * root.RECHNEN.s8Norm(b)); },
    /** Euklidische Distanz nach F9. */
    s8Eukl(a, b) { return Math.sqrt(a.reduce((s, x, i) => s + (x - b[i]) ** 2, 0)); },
    /** Distanz normierter Vektoren aus der Kosinus-Ähnlichkeit. */
    s8DistAusCos(c) { return Math.sqrt(2 - 2 * c); },
    /** Zero-Shot nach F8: Index der größten Kosinus-Ähnlichkeit. */
    s8ZeroShot(bild, prompts) {
      const sims = prompts.map((p) => root.RECHNEN.s8Cos(bild, p));
      return { sims, best: sims.indexOf(Math.max(...sims)) };
    },
    /** Speicher einer dichten Karte, Zellen aus Kantenlängen und Auflösung. */
    s8Speicher(Lx, Ly, Lz, r, werte, byte) {
      const n = Math.round(Lx / r) * Math.round(Ly / r) * Math.round(Lz / r);
      return { n, jeEintrag: werte * byte, gesamt: n * werte * byte };
    },
    s8Bilinear(q00, q10, q01, q11, u, v) {
      const oben = q00 + u * (q10 - q00), unten = q01 + u * (q11 - q01);
      return { oben, unten, wert: oben + v * (unten - oben) };
    },
    /** Octree für einen Würfel mit Kantenlänge L und Voxelgröße r, L/r Zweierpotenz. */
    s8Octree(L, r) {
      const k = Math.round(L / r);
      return { k, tiefe: Math.round(Math.log2(k)), zellen: k ** 3 };
    }
  });
  const RN = root.RECHNEN;

  /* Ganzzahlige Vektoren mit ganzzahliger Länge */
  const VEK = {
    2: [[3, 4], [4, 3], [5, 0], [0, 5], [6, 8], [8, 6], [1, 0], [0, 1], [5, 12], [12, 5], [3, -4], [-4, 3], [-3, 4], [4, -3], [0, 2], [2, 0]],
    3: [[1, 2, 2], [2, 1, 2], [2, 2, 1], [2, 3, 6], [6, 2, 3], [3, 6, 2], [1, -2, 2], [-2, 1, 2], [2, -2, 1], [0, 3, 4], [4, 0, 3], [2, 6, 9], [1, 4, 8], [4, 4, 7]],
    4: [[1, 1, 1, 1], [1, 2, 2, 4], [2, -1, 4, -2], [4, -2, -2, 1], [2, 4, 5, 6], [1, -1, 1, -1], [2, 2, 1, 4], [4, 2, 2, 1], [1, 1, -1, 1], [-1, 2, 2, 4], [0, 3, 0, 4]]
  };
  const vt = (v) => "(" + v.map((x) => z(x)).join(";\\ ") + ")";
  const qs = (v) => v.map((x) => kl(x) + "^2").join(" + ");
  const prod = (a, b) => a.map((x, i) => kl(x) + "\\cdot " + kl(b[i])).join(" + ");

  /* ---------- Generatoren ---------- */
  R.push({
    id: "r8-cos", k: 8, folie: "F7, F9", stern: true, titel: "Kosinus-Ähnlichkeit zweier Feature-Vektoren",
    gen() {
      let a, b, c;
      for (let i = 0; i < 500; i++) {
        const dim = rc([2, 3, 4]);
        const fa = rc([1, 1, 2]);
        a = rc(VEK[dim]).map((x) => x * fa);
        b = rc(VEK[dim]);
        c = RN.s8Cos(a, b);
        if (nice(c, 3) && Math.abs(c) < 0.9999 && a.join() !== b.join()) break;
      }
      const d = RN.s8Dot(a, b), na = RN.s8Norm(a), nb = RN.s8Norm(b);
      return {
        frage: String.raw`Ein Text-Feature ist $f_i = ${vt(a)}$, ein Bild-Feature $f_j = ${vt(b)}$. Berechne Skalarprodukt, beide Längen und die Kosinus-Ähnlichkeit $\text{sim}_{\cos}(f_i, f_j)$.`,
        loesung: String.raw`$$f_i\cdot f_j = ${prod(a, b)} = ${d}$$ $$\lVert f_i\rVert = \sqrt{${qs(a)}} = ${z(na)}, \qquad \lVert f_j\rVert = \sqrt{${qs(b)}} = ${z(nb)}$$ $$\text{sim}_{\cos} = \frac{${d}}{${z(na)}\cdot ${z(nb)}} = \frac{${d}}{${z(na * nb)}} = ${z(c)}$$ Der Wert liegt in $[-1, 1]$ und hängt nur vom Winkel ab, nicht von den Längen.`,
        ergebnis: [{ label: "fᵢ·fⱼ", wert: d }, { label: "‖fᵢ‖", wert: na }, { label: "‖fⱼ‖", wert: nb }, { label: "sim_cos", wert: c, tol: 0.001 }]
      };
    }
  });

  R.push({
    id: "r8-eukl", k: 8, folie: "F9", titel: "Euklidische Distanz und Vergleich mit der Kosinus-Ähnlichkeit",
    gen() {
      let a, b, c;
      for (let i = 0; i < 500; i++) {
        a = rc(VEK[2]);
        const fb = rc([1, 2]);
        b = rc(VEK[2]).map((x) => x * fb);
        c = RN.s8Cos(a, b);
        if (nice(c, 3) && a.join() !== b.join()) break;
      }
      const diff = a.map((x, i) => x - b[i]);
      const q = diff.reduce((s, x) => s + x * x, 0);
      const d = Math.sqrt(q);
      const wurzel = Number.isInteger(d) ? z(d) : String.raw`\sqrt{${q}} \approx ${z(d, 3)}`;
      const gegeben = Number.isInteger(d) ? "" : String.raw` Gegeben: $\sqrt{${q}} \approx ${z(d, 3)}$.`;
      return {
        frage: String.raw`Gegeben sind $f_i = ${vt(a)}$ und $f_j = ${vt(b)}$. Berechne die euklidische Distanz $d(f_i, f_j)$ und die Kosinus-Ähnlichkeit.${gegeben}`,
        loesung: String.raw`$$f_i - f_j = ${vt(diff)}, \qquad d = \sqrt{${qs(diff)}} = ${wurzel}$$ $$\text{sim}_{\cos} = \frac{${prod(a, b)}}{${z(RN.s8Norm(a))}\cdot ${z(RN.s8Norm(b))}} = \frac{${RN.s8Dot(a, b)}}{${z(RN.s8Norm(a) * RN.s8Norm(b))}} = ${z(c)}$$ Die Distanz misst auch den Längenunterschied, die Kosinus-Ähnlichkeit nur den Winkel. Bei normierten Vektoren gilt $d = \sqrt{2 - 2\,\text{sim}_{\cos}}$.`,
        ergebnis: [{ label: "d", wert: d, tol: 0.01 }, { label: "sim_cos", wert: c, tol: 0.001 }]
      };
    }
  });

  R.push({
    id: "r8-zeroshot", k: 8, folie: "F7–F9", stern: true, titel: "CLIP Zero-Shot-Klassifikation über die Kosinus-Ähnlichkeit",
    gen() {
      const KL = ["Hund", "Katze", "Auto", "Fahrrad", "Skifahrer", "Baum"];
      let bild, ps, r;
      for (let i = 0; i < 3000; i++) {
        const dim = rc([2, 3, 4]);
        bild = rc(VEK[dim]);
        ps = shuffle(VEK[dim].filter((p) => p.join() !== bild.join())).slice(0, 3);
        r = RN.s8ZeroShot(bild, ps);
        const sorted = r.sims.slice().sort((x, y) => y - x);
        if (r.sims.every((x) => nice(x, 3)) && sorted[0] - sorted[1] > 0.05) break;
      }
      const namen = shuffle(KL.slice()).slice(0, 3);
      const nb = RN.s8Norm(bild);
      const zeilen = ps.map((p, j) => String.raw`\text{sim}(f_B, t_${j + 1}) &= \frac{${RN.s8Dot(bild, p)}}{${z(nb)}\cdot ${z(RN.s8Norm(p))}} = ${z(r.sims[j])}`).join(String.raw` \\ `);
      return {
        frage: String.raw`Ein Bild hat das Feature $f_B = ${vt(bild)}$. Die Prompts »A photo of a …« liefern ${ps.map((p, j) => String.raw`»${namen[j]}« $t_${j + 1} = ${vt(p)}$`).join(", ")}. Berechne die drei Kosinus-Ähnlichkeiten. Welche Klasse sagt CLIP zero-shot vorher? Gib die Nummer 1 bis 3 an.`,
        loesung: String.raw`$\lVert f_B\rVert = ${z(nb)}$, die Prompt-Längen sind ${ps.map((p) => "$" + z(RN.s8Norm(p)) + "$").join(", ")}. $$\begin{aligned} ${zeilen} \end{aligned}$$ Der größte Wert gehört zu $t_${r.best + 1}$. Vorhersage $\arg\max$ ist »${namen[r.best]}«.`,
        ergebnis: r.sims.map((x, j) => ({ label: "sim t" + (j + 1), wert: x, tol: 0.002 })).concat([{ label: "Klasse Nr.", wert: r.best + 1 }])
      };
    }
  });

  R.push({
    id: "r8-speicher", k: 8, folie: "F12", stern: true, titel: "Speicherbedarf einer semantischen Karte gegenüber einem Occupancy Grid",
    gen() {
      const r = rc([0.1, 0.2, 0.5]);
      const Lx = rc([4, 5, 8, 10, 20]), Ly = rc([4, 5, 10, 20]), Lz = rc([1, 2]);
      const byte = rc([4, 4, 2]);
      const res = RN.s8Speicher(Lx, Ly, Lz, r, 516, byte), occ = RN.s8Speicher(Lx, Ly, Lz, r, 1, byte);
      const nx = Math.round(Lx / r), ny = Math.round(Ly / r), nz = Math.round(Lz / r);
      const mb = (b) => z(b / 1e6, 4);
      return {
        frage: String.raw`Ein Raum von $${Lx}\,\text{m}\times ${Ly}\,\text{m}\times ${Lz}\,\text{m}$ wird mit Zellen von $${z(r * 100)}\,$cm kartiert. Jeder Karteneintrag enthält $p_{occ}\in\mathbb R^1$, $p_{rgb}\in\mathbb R^3$ und $p_{feat}\in\mathbb R^{512}$, jeder Wert ist ${byte === 4 ? "float32 (4 Byte)" : "float16 (2 Byte)"}. Berechne die Zellanzahl, die Byte je Eintrag, den Speicher in MB ($1\,\text{MB} = 10^6\,$Byte) und den Faktor gegenüber einem reinen Occupancy Grid.`,
        loesung: String.raw`Zellen $${nx}\cdot ${ny}\cdot ${nz} = ${res.n}$. Werte je Eintrag $1 + 3 + 512 = 516$, also $516\cdot ${byte} = ${res.jeEintrag}\,$Byte. $$S = ${res.n}\cdot ${res.jeEintrag} = ${res.gesamt}\,\text{Byte} = ${mb(res.gesamt)}\,\text{MB}$$ Occupancy allein $${res.n}\cdot ${byte} = ${occ.gesamt}\,\text{Byte} = ${mb(occ.gesamt)}\,\text{MB}$. Faktor $516$, die Zahl der Werte je Eintrag.`,
        ergebnis: [{ label: "Zellen", wert: res.n }, { label: "Byte je Eintrag", wert: res.jeEintrag }, { label: "Speicher in MB", wert: res.gesamt / 1e6, tol: 0.01 }, { label: "Faktor", wert: 516 }]
      };
    }
  });

  R.push({
    id: "r8-skalierung", k: 8, folie: "F24–F25", stern: true, titel: "Dichte Karte gegen Octree, Skalierung mit der Szenengröße (eigene Ergänzung)",
    gen() {
      const r = rc([0.05, 0.1, 0.2, 0.25, 0.5]);
      const e = ri(4, 8);
      const L = r * 2 ** e;
      const o = RN.s8Octree(L, r), o2 = RN.s8Octree(2 * L, r);
      return {
        frage: String.raw`Ein würfelförmiger Bereich mit Kantenlänge $L = ${z(L, 2)}\,$m wird bis auf Voxel mit $${z(r * 100)}\,$cm Kantenlänge aufgelöst. Wie viele Zellen hat ein dichtes Gitter, und wie viele Ebenen (Tiefe) braucht ein Octree? Wie ändern sich beide Werte, wenn sich $L$ verdoppelt?`,
        loesung: String.raw`Zellen je Kante $${z(L, 2)} / ${z(r, 2)} = ${o.k} = 2^{${o.tiefe}}$. Dichtes Gitter $${o.k}^3 = ${o.zellen}$ Zellen. Jede Octree-Ebene halbiert die Kante, also Tiefe $${o.tiefe}$. Bei $2L$ sind es $${o2.k}^3 = ${o2.zellen}$ Zellen, also achtmal so viele (linear in der Zellanzahl, kubisch in $L$). Der Octree braucht nur eine Ebene mehr, Tiefe $${o2.tiefe}$.`,
        ergebnis: [{ label: "Zellen dicht", wert: o.zellen }, { label: "Octree-Tiefe", wert: o.tiefe }, { label: "Zellen bei 2L", wert: o2.zellen }, { label: "Tiefe bei 2L", wert: o2.tiefe }]
      };
    }
  });

  R.push({
    id: "r8-interp", k: 8, folie: "F10", titel: "Bilineare Interpolation einer Multi-Scale-Heatmap (eigene Ergänzung)",
    gen() {
      let q, u, v, res;
      for (let i = 0; i < 500; i++) {
        q = [0, 1, 2, 3].map(() => rc([0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8]));
        u = rc([0.25, 0.5, 0.75]); v = rc([0.25, 0.5, 0.75]);
        res = RN.s8Bilinear(q[0], q[1], q[2], q[3], u, v);
        if (nice(res.wert, 3) && nice(res.oben, 3) && nice(res.unten, 3)) break;
      }
      return {
        frage: String.raw`Vier benachbarte Bildausschnitte haben in ihren Mittelpunkten die Kosinus-Ähnlichkeit zum Prompt oben links $${z(q[0])}$, oben rechts $${z(q[1])}$, unten links $${z(q[2])}$ und unten rechts $${z(q[3])}$. Ein Pixel liegt bei $u = ${z(u)}$ (Anteil nach rechts) und $v = ${z(v)}$ (Anteil nach unten). Welchen Wert bekommt es durch bilineare Interpolation?`,
        loesung: String.raw`$$\text{oben} = ${z(q[0])} + ${z(u)}\cdot(${z(q[1])} - ${z(q[0])}) = ${z(res.oben)}$$ $$\text{unten} = ${z(q[2])} + ${z(u)}\cdot(${z(q[3])} - ${z(q[2])}) = ${z(res.unten)}$$ $$\text{Pixel} = ${z(res.oben)} + ${z(v)}\cdot(${z(res.unten)} - ${z(res.oben)}) = ${z(res.wert)}$$ Die Werte gehen weich ineinander über. Deshalb ist die Heatmap auf F10 unscharf.`,
        ergebnis: [{ label: "oben", wert: res.oben }, { label: "unten", wert: res.unten }, { label: "Pixel", wert: res.wert, tol: 0.001 }]
      };
    }
  });

  if (typeof module !== "undefined") module.exports = RN;
})(typeof window !== "undefined" ? window : globalThis);
