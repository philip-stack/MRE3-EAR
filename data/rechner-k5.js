/* Rechentrainer Kapitel 5: Mahalanobis, NN, MLDA, SCNN, Murty und MHT-Score */
(function (root) {
  "use strict";
  const { z, kl, ri, rc, mat, vec } = root.RH;
  const R = root.RECHNER;
  const nice = (x, d) => Math.abs(x * 10 ** (d || 3) - Math.round(x * 10 ** (d || 3))) < 1e-9;
  const LN2PI = 1.838;
  /* Gerundete ln-Werte, die in Fragen als »Gegeben« stehen */
  const LN = { 0.0625: -2.773, 0.1: -2.303, 0.125: -2.079, 0.2: -1.609, 0.25: -1.386, 0.5: -0.693, 0.8: -0.223, 1: 0, 2: 0.693, 4: 1.386, 8: 2.079, 16: 2.773 };
  /* Für MLDA ln 16 = 2 ln 4, damit ½ ln|S| höchstens drei Nachkommastellen hat */
  const LNM = { 0.25: -1.386, 1: 0, 4: 1.386, 16: 2.772 };
  const PERM3 = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]];

  /* ---------- Reine Rechenfunktionen ---------- */
  Object.assign(root.RECHNEN, {
    /** Quadrierte Mahalanobis-Distanz nach F14 für 2D-Innovation nu und 2×2-Kovarianz S. */
    maha2(nu, S) {
      const D = S[0][0] * S[1][1] - S[0][1] * S[1][0];
      const Si = [[S[1][1] / D, -S[0][1] / D], [-S[1][0] / D, S[0][0] / D]];
      const Sn = [Si[0][0] * nu[0] + Si[0][1] * nu[1], Si[1][0] * nu[0] + Si[1][1] * nu[1]];
      const d2 = nu[0] * Sn[0] + nu[1] * Sn[1];
      return { det: D, Si, Sn, d2, d: Math.sqrt(d2), eukl: Math.hypot(nu[0], nu[1]) };
    },
    /** Innovationskovarianz S = H Σ Hᵀ + Q für 2×2-Matrizen. */
    innovS(H, Sig, Q) {
      const HS = H.map((r) => [0, 1].map((j) => r[0] * Sig[0][j] + r[1] * Sig[1][j]));
      const HSH = HS.map((r) => [0, 1].map((j) => r[0] * H[j][0] + r[1] * H[j][1]));
      return { HS, HSH, S: HSH.map((r, i) => r.map((v, j) => v + Q[i][j])) };
    },
    /** NN nach F18: argmin der Mahalanobis-Distanz, zum Vergleich auch euklidisch. */
    nn(zz, hs, Ss) {
      const d2 = hs.map((h, j) => root.RECHNEN.maha2([zz[0] - h[0], zz[1] - h[1]], Ss[j]).d2);
      const eu = hs.map((h) => Math.hypot(zz[0] - h[0], zz[1] - h[1]));
      return { d2, eu, j: d2.indexOf(Math.min(...d2)), jEu: eu.indexOf(Math.min(...eu)) };
    },
    /** Log-Likelihood der Gauß-Dichte aus F20: ln p = −(k/2) ln 2π − ½ ln|S| − ½ d². */
    logLik(d2, detS, k) {
      const kk = k || 2;
      return -kk / 2 * Math.log(2 * Math.PI) - 0.5 * Math.log(detS) - 0.5 * d2;
    },
    /** Dieselbe Rechnung mit den gerundeten Tabellenwerten der Fragen (k = 2). */
    logLikTab(d2, detS) { return -LN2PI - 0.5 * LNM[detS] - 0.5 * d2; },
    /** Batch-Zuordnung: alle injektiven Zuordnungssätze, Kostenmatrix C[i][j] mit Messung i und Landmarke j. */
    batch(C) {
      const n = C.length, m = C[0].length, saetze = [];
      const rek = (i, J, s) => {
        if (i === n) { saetze.push({ J: J.slice(), s }); return; }
        for (let j = 0; j < m; j++) if (!J.includes(j)) { J.push(j); rek(i + 1, J, s + C[i][j]); J.pop(); }
      };
      rek(0, [], 0);
      saetze.sort((a, b) => a.s - b.s);
      const indiv = C.map((r) => r.indexOf(Math.min(...r)));
      return { saetze, best: saetze[0], indiv };
    },
    /** Alle 3! Zuordnungen einer 3×3-Kostenmatrix aufsteigend, gleiches Ergebnis wie Murty, aber per Aufzählung. */
    kBest3(C) {
      return PERM3.map((p) => ({ p, s: p.reduce((a, c, i) => a + C[i][c], 0) })).sort((a, b) => a.s - b.s);
    },
    /** MHT-Score nach F36 als Summe der Log-Likelihoods. */
    score(ps) { return ps.reduce((a, p) => a + Math.log(p), 0); },
    /** Anzahl Hypothesen: b Zweige je Blatt, T Schritte, Pruning auf die K besten. */
    mhtAnzahl(b, T, K) {
      let alle = 1;
      for (let t = 0; t < T; t++) alle *= b;
      return { ohne: alle, kandidaten: K * b, verworfen: K * b - K };
    }
  });
  const RN = root.RECHNEN;

  /* ---------- Generatoren ---------- */
  R.push({
    id: "r5-maha-diag", k: 5, folie: "F14", stern: true, titel: "Mahalanobis-Distanz mit diagonaler Innovationskovarianz",
    gen() {
      let nu, s1, s2, r;
      for (let i = 0; i < 500; i++) {
        nu = [ri(-4, 4), ri(-4, 4)];
        s1 = rc([1, 4, 9, 16, 0.25]); s2 = rc([1, 4, 9, 0.25]);
        if (!nu[0] && !nu[1]) continue;
        r = RN.maha2(nu, [[s1, 0], [0, s2]]);
        if ([1, 4, 9, 16, 25].some((q) => Math.abs(r.d2 - q) < 1e-9)) break;
      }
      const zz = [ri(2, 8), ri(2, 8)], h = [zz[0] - nu[0], zz[1] - nu[1]];
      return {
        frage: String.raw`Messung $z = (${zz[0]};\ ${zz[1]})$, erwartete Messung $h(x, m_j) = (${h[0]};\ ${h[1]})$, Innovationskovarianz $S_j = \operatorname{diag}(${z(s1)};\ ${z(s2)})$. Berechne die Mahalanobis-Distanz nach F14 (ohne Wurzel) und gib an, wie viele $\sigma$ die Messung von der Erwartung entfernt ist.`,
        loesung: String.raw`Innovation $z - h = (${nu[0]};\ ${nu[1]})$. Bei diagonalem $S_j$ ist $S_j^{-1} = \operatorname{diag}(1/${z(s1)};\ 1/${z(s2)})$. $$d^2 = \frac{${kl(nu[0])}^2}{${z(s1)}} + \frac{${kl(nu[1])}^2}{${z(s2)}} = ${z(nu[0] * nu[0] / s1)} + ${z(nu[1] * nu[1] / s2)} = ${z(r.d2)}$$ Die Distanz in $\sigma$ ist die Wurzel, $d = \sqrt{${z(r.d2)}} = ${z(r.d)}\,\sigma$. Zum Vergleich ist die euklidische Distanz $\sqrt{${nu[0] * nu[0] + nu[1] * nu[1]}} \approx ${z(r.eukl, 3)}$.`,
        ergebnis: [{ label: "d² (F14)", wert: r.d2, tol: 0.01 }, { label: "d in σ", wert: r.d, tol: 0.01 }]
      };
    }
  });

  const SVOLL = [[[2, 1], [1, 1]], [[2, -1], [-1, 1]], [[5, 2], [2, 1]], [[1, 1], [1, 2]], [[3, 1], [1, 2]], [[3, 1], [1, 1]], [[4, 2], [2, 2]], [[2, 1], [1, 3]]];
  R.push({
    id: "r5-maha-voll", k: 5, folie: "F14–F15", stern: true, titel: "Mahalanobis-Distanz mit korrelierter Kovarianz",
    gen() {
      let S, nu, r;
      for (let i = 0; i < 500; i++) {
        S = rc(SVOLL); nu = [ri(-3, 3), ri(-3, 3)];
        if (!nu[0] && !nu[1]) continue;
        r = RN.maha2(nu, S);
        if (nice(r.d2, 3) && r.Si.flat().every((x) => nice(x, 3))) break;
      }
      const D = r.det;
      const adj = [[S[1][1], -S[0][1]], [-S[1][0], S[0][0]]];
      return {
        frage: String.raw`Innovation $\nu = z - h(x, m_j) = ${vec(nu)}$, Innovationskovarianz $S_j = ${mat(S)}$. Berechne $S_j^{-1}$ und die Mahalanobis-Distanz $\nu^T S_j^{-1} \nu$ nach F14.`,
        loesung: String.raw`$|S_j| = ${S[0][0]}\cdot ${S[1][1]} - ${kl(S[0][1])}\cdot ${kl(S[1][0])} = ${D}$. $$S_j^{-1} = \frac{1}{${D}}${mat(adj)} = ${mat(r.Si)}$$ $$S_j^{-1}\nu = ${vec(r.Sn)}, \qquad d^2 = \nu^T S_j^{-1}\nu = ${kl(nu[0])}\cdot ${kl(r.Sn[0])} + ${kl(nu[1])}\cdot ${kl(r.Sn[1])} = ${z(r.d2)}$$ Die euklidische Länge ist $\sqrt{${nu[0] * nu[0] + nu[1] * nu[1]}}$. Liegt $\nu$ entlang der Korrelation, ist $d^2$ klein, quer dazu groß.`,
        ergebnis: [{ label: "(S⁻¹)₁₁", wert: r.Si[0][0], tol: 0.005 }, { label: "(S⁻¹)₁₂", wert: r.Si[0][1], tol: 0.005 }, { label: "(S⁻¹)₂₂", wert: r.Si[1][1], tol: 0.005 }, { label: "d²", wert: r.d2, tol: 0.01 }]
      };
    }
  });

  R.push({
    id: "r5-innov", k: 5, folie: "F14", stern: true, titel: "Innovationskovarianz S = H Σ̄ Hᵀ + Q",
    gen() {
      const H = [[rc([1, 1, 2, -1]), rc([0, 1, -1])], [rc([0, 0, 1]), rc([1, 2])]];
      const Sig = [[rc([1, 2, 4]), 0], [0, rc([1, 2])]];
      if (Math.random() < 0.4) { const o = rc([-1, 1]); Sig[0][1] = o; Sig[1][0] = o; }
      const Q = [[rc([0.5, 1, 2]), 0], [0, rc([0.5, 1])]];
      const r = RN.innovS(H, Sig, Q);
      return {
        frage: String.raw`Für eine Landmarke gilt $H_j = ${mat(H)}$, $\bar\Sigma = ${mat(Sig)}$ und $Q = ${mat(Q)}$ (zur Vereinfachung $2\times2$). Berechne die Innovationskovarianz $S_j = H_j\bar\Sigma H_j^T + Q$.`,
        loesung: String.raw`$$H_j\bar\Sigma = ${mat(r.HS)}, \qquad H_j\bar\Sigma H_j^T = ${mat(r.HSH)}$$ $$S_j = ${mat(r.HSH)} + ${mat(Q)} = ${mat(r.S)}$$ $S_j$ ist symmetrisch, Kontrolle $S_{12} = S_{21}$. Je größer $\bar\Sigma$ oder $Q$, desto größer $S_j$ und desto kleiner die Mahalanobis-Distanz derselben Innovation.`,
        ergebnis: [{ label: "S₁₁", wert: r.S[0][0] }, { label: "S₁₂", wert: r.S[0][1] }, { label: "S₂₂", wert: r.S[1][1] }]
      };
    }
  });

  R.push({
    id: "r5-nn", k: 5, folie: "F17–F18", stern: true, titel: "Nearest Neighbor mit Mahalanobis-Distanz",
    gen() {
      let zz, hs, Ss, r, best;
      for (let i = 0; i < 800; i++) {
        zz = [ri(3, 7), ri(3, 7)];
        hs = [0, 1, 2].map(() => [zz[0] + ri(-3, 3), zz[1] + ri(-3, 3)]);
        Ss = [0, 1, 2].map(() => [[rc([0.25, 1, 4, 9]), 0], [0, rc([0.25, 1, 4, 9])]]);
        r = RN.nn(zz, hs, Ss);
        const so = r.d2.slice().sort((a, b) => a - b), se = r.eu.slice().sort((a, b) => a - b);
        const ok = so[1] - so[0] >= 0.5 && se[1] - se[0] > 0.1 && r.d2.every((x) => nice(x, 3)) && hs.every((h) => h[0] !== zz[0] || h[1] !== zz[1]);
        if (ok) { best = { zz, hs, Ss, r }; if (r.j !== r.jEu) break; }
      }
      if (best) ({ zz, hs, Ss, r } = best);
      const zeile = (j) => String.raw`d_${j + 1}^2 = \frac{${kl(zz[0] - hs[j][0])}^2}{${z(Ss[j][0][0])}} + \frac{${kl(zz[1] - hs[j][1])}^2}{${z(Ss[j][1][1])}} = ${z(r.d2[j])}`;
      const sd = (j) => String.raw`S_${j + 1} = \operatorname{diag}(${z(Ss[j][0][0])};\ ${z(Ss[j][1][1])})`;
      return {
        frage: String.raw`Messung $z = (${zz[0]};\ ${zz[1]})$. Drei Landmarken haben die erwarteten Messungen $h_1 = (${hs[0][0]};\ ${hs[0][1]})$, $h_2 = (${hs[1][0]};\ ${hs[1][1]})$, $h_3 = (${hs[2][0]};\ ${hs[2][1]})$ und die Innovationskovarianzen $${sd(0)}$, $${sd(1)}$, $${sd(2)}$. Welcher Landmarke ordnet Nearest Neighbor nach F18 die Messung zu?`,
        loesung: String.raw`$$${zeile(0)}$$ $$${zeile(1)}$$ $$${zeile(2)}$$ Kleinste Mahalanobis-Distanz, also $j^* = ${r.j + 1}$. ${r.j !== r.jEu ? `Euklidisch läge Landmarke ${r.jEu + 1} am nächsten. Die Unsicherheit ändert die Wahl.` : `Hier wählt auch die euklidische Distanz Landmarke ${r.jEu + 1}.`}`,
        ergebnis: [{ label: "d₁²", wert: r.d2[0], tol: 0.01 }, { label: "d₂²", wert: r.d2[1], tol: 0.01 }, { label: "d₃²", wert: r.d2[2], tol: 0.01 }, { label: "j*", wert: r.j + 1 }]
      };
    }
  });

  R.push({
    id: "r5-mlda", k: 5, folie: "F20", stern: true, titel: "MLDA über die Log-Likelihood",
    gen() {
      let d2, det, lp, j, jNN;
      for (let i = 0; i < 800; i++) {
        d2 = [0, 1, 2].map(() => rc([0.5, 1, 2, 3, 4, 5, 6]));
        det = [0, 1, 2].map(() => rc([0.25, 1, 4, 16]));
        lp = d2.map((d, k) => RN.logLikTab(d, det[k]));
        const so = lp.slice().sort((a, b) => b - a), sd = d2.slice().sort((a, b) => a - b);
        j = lp.indexOf(so[0]); jNN = d2.indexOf(sd[0]);
        if (so[0] - so[1] > 0.05 && sd[1] > sd[0] && (j !== jNN || i > 600)) break;
      }
      const lnS = [...new Set(det)].sort((a, b) => a - b).map((d) => String.raw`\ln ${z(d)} = ${z(LNM[d], 3)}`).join(",\\ ");
      const zeile = (k) => String.raw`\ln p_${k + 1} = -${z(LN2PI, 3)} - \tfrac12\cdot ${kl(LNM[det[k]], 3)} - \tfrac12\cdot ${z(d2[k])} = ${z(lp[k], 3)}`;
      return {
        frage: String.raw`Für eine 2D-Messung ($k = 2$) und drei Landmarken gilt: Mahalanobis-Distanzen $d_j^2 = (${d2.map((x) => z(x)).join(";\\ ")})$, Determinanten $|S_j| = (${det.map((x) => z(x)).join(";\\ ")})$. Berechne $\ln p(z\mid x, m_j)$ für alle drei und bestimme die MLDA-Zuordnung $j^*$. Gegeben: $\ln(2\pi) = ${z(LN2PI, 3)}$, $${lnS}$.`,
        loesung: String.raw`Logarithmus der Dichte von F20 mit $k = 2$: $$\ln p = -\ln(2\pi) - \tfrac12\ln|S_j| - \tfrac12 d_j^2$$ $$${zeile(0)}$$ $$${zeile(1)}$$ $$${zeile(2)}$$ Größte Log-Likelihood, also $j^* = ${j + 1}$. Der Logarithmus ist monoton, die Wahl ist dieselbe wie mit $p$ selbst. ${j !== jNN ? String.raw`NN hätte Landmarke ${jNN + 1} mit der kleinsten Mahalanobis-Distanz gewählt. MLDA bestraft große Unsicherheit über den Term $|S_j|$.` : "NN wählt hier dieselbe Landmarke."}`,
        ergebnis: [{ label: "ln p₁", wert: lp[0], tol: 0.01 }, { label: "ln p₂", wert: lp[1], tol: 0.01 }, { label: "ln p₃", wert: lp[2], tol: 0.01 }, { label: "j*", wert: j + 1 }]
      };
    }
  });

  R.push({
    id: "r5-scnn", k: 5, folie: "F23–F24", stern: true, titel: "Batch-Zuordnung über die Summe der Distanzen (SCNN)",
    gen() {
      let C, r;
      for (let i = 0; i < 800; i++) {
        C = [0, 1].map(() => [0, 1, 2].map(() => ri(1, 9)));
        r = RN.batch(C);
        if (r.saetze[1].s > r.best.s && (r.indiv[0] === r.indiv[1] || i > 600)) break;
      }
      const name = (J) => "(" + J.map((j) => j + 1).join(",\\ ") + ")";
      const liste = r.saetze.map((s) => String.raw`${name(s.J)}: \ ${C[0][s.J[0]]} + ${C[1][s.J[1]]} = ${s.s}`).join(String.raw`\\ `);
      return {
        frage: String.raw`Zwei Messungen $z_1, z_2$ und drei Landmarken. Die Mahalanobis-Distanzen $d^2(z_i, m_j)$ zu $m_1, m_2, m_3$ sind für $z_1$: $(${C[0].join(";\\ ")})$ und für $z_2$: $(${C[1].join(";\\ ")})$. Jede Landmarke darf höchstens einer Messung zugeordnet werden. Bestimme den besten Zuordnungssatz $J^* = (j_1, j_2)$ und seine Summe.`,
        loesung: String.raw`Alle Sätze $(j_1, j_2)$ mit $j_1 \ne j_2$ und ihre Summe $\sum_i d^2(z_i, m_{j_i})$, aufsteigend: $$\begin{gathered}${liste}\end{gathered}$$ Also $J^* = ${name(r.best.J)}$ mit Summe ${r.best.s}. ${r.indiv[0] === r.indiv[1] ? `Einzeln (NN) wollten beide Messungen Landmarke ${r.indiv[0] + 1}. Erst die gemeinsame Betrachtung löst den Konflikt.` : String.raw`Einzeln (NN) ergäbe sich $(${r.indiv[0] + 1},\ ${r.indiv[1] + 1})$.`}`,
        ergebnis: [{ label: "j₁", wert: r.best.J[0] + 1 }, { label: "j₂", wert: r.best.J[1] + 1 }, { label: "Summe", wert: r.best.s }]
      };
    }
  });

  R.push({
    id: "r5-murty", k: 5, folie: "F32–F33", stern: true, titel: "k-beste Zuordnungen einer 3×3-Kostenmatrix",
    gen() {
      let C, r;
      for (let i = 0; i < 800; i++) {
        C = [0, 1, 2].map(() => [0, 1, 2].map(() => ri(1, 9)));
        r = RN.kBest3(C);
        if (r[0].s < r[1].s && r[1].s < r[2].s) break;
      }
      const name = (p) => "(" + p.map((j) => j + 1).join(",\\ ") + ")";
      const liste = r.map((x) => String.raw`${name(x.p)}: \ ${x.p.map((c, i) => C[i][c]).join(" + ")} = ${x.s}`).join(String.raw`\\ `);
      return {
        frage: String.raw`Kostenmatrix $C = ${mat(C)}$ mit Zeile $i$ für die Vorhersage der Hypothese $H_{t-1,i}$ und Spalte $j$ für die Beobachtung $z_{t,j}$. Jede Zeile bekommt genau eine Spalte und umgekehrt. Bestimme die Kosten der drei besten Zuordnungen, so wie Murty's Algorithmus sie liefert.`,
        loesung: String.raw`Bei $3\times3$ gibt es nur $3! = 6$ Zuordnungen. Angegeben ist die Spalte für Zeile 1, 2 und 3, aufsteigend nach Kosten: $$\begin{gathered}${liste}\end{gathered}$$ Die drei besten haben die Kosten ${r[0].s}, ${r[1].s} und ${r[2].s}. Murty findet dieselben, ohne alle aufzuzählen. Er löst das Problem mit der ungarischen Methode und teilt den Lösungsraum dann systematisch auf.`,
        ergebnis: [{ label: "beste Kosten", wert: r[0].s }, { label: "zweitbeste", wert: r[1].s }, { label: "drittbeste", wert: r[2].s }]
      };
    }
  });

  const PS = [0.8, 0.5, 0.25, 0.2, 0.125, 0.1];
  R.push({
    id: "r5-score", k: 5, folie: "F35–F36", stern: true, titel: "MHT-Score als Summe der Log-Likelihoods",
    gen() {
      let H, sc;
      for (let i = 0; i < 500; i++) {
        H = [0, 1, 2].map(() => [0, 1, 2].map(() => rc(PS)));
        sc = H.map((ps) => ps.reduce((a, p) => a + LN[p], 0));
        const so = sc.slice().sort((a, b) => b - a);
        if (so[0] - so[1] > 0.05) break;
      }
      const best = sc.indexOf(Math.max(...sc));
      const used = [...new Set(H.flat())].sort((a, b) => b - a).map((p) => String.raw`\ln ${z(p)} = ${z(LN[p], 3)}`).join(",\\ ");
      const zeile = (k) => String.raw`\text{Score}(H_${k + 1}) = ${H[k].map((p) => String.raw`\ln ${z(p)}`).join(" + ")} = ${z(sc[k], 3)}`;
      return {
        frage: String.raw`Drei Hypothesen ordnen dieselben drei Beobachtungen unterschiedlich zu. Die Likelihoods $p(z_{t,j}\mid x_t, m_{H_i})$ der drei Beobachtungen sind für $H_1$: $(${H[0].map((x) => z(x)).join(";\\ ")})$, für $H_2$: $(${H[1].map((x) => z(x)).join(";\\ ")})$, für $H_3$: $(${H[2].map((x) => z(x)).join(";\\ ")})$. Berechne die Scores nach F36 und bestimme $H^*$. Gegeben: $${used}$.`,
        loesung: String.raw`$$${zeile(0)}$$ $$${zeile(1)}$$ $$${zeile(2)}$$ $H^* = \arg\max_i \text{Score}(H_i) = H_${best + 1}$. Die Summe der Logarithmen ist der Logarithmus des Produkts. Eine einzige sehr unwahrscheinliche Zuordnung drückt den Score stark.`,
        ergebnis: [{ label: "Score H₁", wert: sc[0], tol: 0.01 }, { label: "Score H₂", wert: sc[1], tol: 0.01 }, { label: "Score H₃", wert: sc[2], tol: 0.01 }, { label: "Index von H*", wert: best + 1 }]
      };
    }
  });

  R.push({
    id: "r5-mht-anzahl", k: 5, folie: "F31, F34", stern: true, titel: "Wachstum des Hypothesenbaums mit und ohne Pruning",
    gen() {
      const b = ri(2, 4), T = ri(3, b === 4 ? 4 : 5), K = ri(2, 5);
      const r = RN.mhtAnzahl(b, T, K);
      return {
        frage: String.raw`In einem MHT entstehen aus jeder Hypothese pro Zeitschritt $b = ${b}$ neue Zweige. Wie viele Blatt-Hypothesen gibt es nach $T = ${T}$ Zeitschritten ohne Pruning? Wie viele Kandidaten werden pro Schritt bewertet, wenn nach jedem Schritt nur die $K = ${K}$ besten bleiben, und wie viele davon werden verworfen?`,
        loesung: String.raw`Ohne Pruning vervielfacht jeder Schritt die Blätter um $b$: $$b^T = ${b}^${T} = ${r.ohne}$$ Mit Pruning bleiben $K = ${K}$ Hypothesen und jede erzeugt ${b} Zweige. Pro Schritt werden $K\cdot b = ${r.kandidaten}$ Kandidaten bewertet und $K\cdot b - K = ${r.verworfen}$ verworfen (rot gestrichelt wie auf F31). Der Aufwand wächst so nur linear mit $T$ statt exponentiell.`,
        ergebnis: [{ label: "Blätter ohne Pruning", wert: r.ohne }, { label: "Kandidaten je Schritt", wert: r.kandidaten }, { label: "verworfen je Schritt", wert: r.verworfen }]
      };
    }
  });

  if (typeof module !== "undefined") module.exports = RN;
})(typeof window !== "undefined" ? window : globalThis);
