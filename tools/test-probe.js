#!/usr/bin/env node
/* Prüft die Probeklausur: Punktesummen, Struktur und die Rechenergebnisse. Aufruf: node tools/test-probe.js */
"use strict";
const fs = require("fs"), path = require("path"), vm = require("vm");
global.window = {};
["probe-ab.js", "probe-cde.js"].forEach((f) => vm.runInThisContext(fs.readFileSync(path.join(__dirname, "..", "data", f), "utf8")));
const P = window.PROBE;
let fehler = 0, ok = 0;
const pruefe = (name, b) => { if (b) ok++; else { fehler++; console.log("✗ " + name); } };
const summe = (a) => (a.teile || a.mc).reduce((s, t) => s + t.p, 0);

for (const g of "abcde") {
  pruefe(g + " Summe 100", P[g].reduce((s, a) => s + summe(a), 0) === 100);
  P[g].forEach((a, i) => {
    pruefe(`${g}${i + 1} Punkte wie Gruppe A`, summe(a) === summe(P.a[i]));
    (a.teile || a.mc).forEach((t, j) => {
      pruefe(`${g}${i + 1}${j} Felder`, t.p && t.k && /^F\d/.test(t.f) && (a.mc ? t.opts.length === 4 && t.opts.some((o) => o[1]) && t.opts.some((o) => !o[1]) : t.frage && t.loes));
    });
  });
}

/* Rechenergebnisse unabhängig nachgerechnet, erwarteter Text muss in der Lösung stehen */
const de = (x, n) => String(+x.toFixed(n === undefined ? 2 : n)).replace(".", "{,}");
const steht = (g, a, t, ...werte) => werte.forEach((w) => pruefe(`${g}${a}${"abc"[t]} enthält ${w}`, P[g][a - 1].teile[t].loes.includes(w)));
const kf = (m, S, u, R, Q, z) => { const mb = m + u, Sb = S + R, K = Sb / (Sb + Q); return [mb, Sb, K, mb + K * (z - mb), (1 - K) * Sb]; };
steht("a", 2, 1, de(8 / 2 ** 4), String(8 ** 4));
steht("a", 3, 1, ...kf(4, 2, 2, 2, 4, 8).map((x) => `\\mathbf{${de(x)}}`));
steht("e", 3, 1, ...kf(1, 3, 2, 3, 2, 7).slice(2).map((x) => `\\mathbf{${de(x)}}`));
const d2 = [[4 - 2, 0, 4, 1], [0, 2 - 4, 1, 1], [4 - 5, 0, 0.25, 1]].map(([a, b, s, t]) => a * a / s + b * b / t);
pruefe("a5 d²", d2.join() === "1,4,4");
steht("a", 6, 1, `\\mathbf{${1 * (2 - 0 - 2) ** 2 + 2 * (5 - 2 - 2) ** 2 + 3 * (5 - 0 - 4) ** 2}}`);
steht("a", 8, 1, `\\mathbf{${1e6 * 516 * 4 / 1e6}}`);
const odds = 4 * 4 * 0.5;
pruefe("b2 p", Math.abs(odds / (1 + odds) - 8 / 9) < 1e-12);
const pr = [0.5 * 0.2, 0.3 * 0.6, 0.2 * 0.1], sp = pr[0] + pr[1] + pr[2];
pruefe("b3 bel", [1 / 3, 3 / 5, 1 / 15].every((x, i) => Math.abs(pr[i] / sp - x) < 1e-12) && Math.abs(1 / sp - 10 / 3) < 1e-9);
steht("b", 4, 0, String(3 + 30), String(33 ** 2));
pruefe("b5 MLDA", Math.log(9) + 2 > Math.log(1) + 3);
const e1 = 0 + 1 + 2 - (3 + 1), e2 = 3 + 1 + 5 - (5 + 2);
steht("b", 7, 1, `\\mathbf{${e1}}`, `\\mathbf{${e2}}`, `\\mathbf{${de((e1 * e1 + e2 * e2) / 2)}}`);
steht("b", 8, 1, `\\mathbf{${de(24 / 25)}}`, `\\mathbf{${de(20 / 25)}}`);
steht("c", 1, 2, String(3 + 18), String(60 + 18));
const H = 4, K = H / (H * H + 4);
steht("c", 3, 2, `\\mathbf{${de(K)}}`, `\\mathbf{${de(2 + K * (5 - 4))}}`, `\\mathbf{${de(1 - K * H)}}`);
pruefe("c4 erwartete Messung", Math.hypot(3, 4) === 5 && Math.abs(Math.atan2(4, 3) * 180 / Math.PI - 53.13) < 0.01);
const rad = Math.PI / 180, oplus = ([x, y, t], [a, b, s]) => [x + a * Math.cos(t * rad) - b * Math.sin(t * rad), y + a * Math.sin(t * rad) + b * Math.cos(t * rad), t + s].map((v) => Math.round(v * 1e6) / 1e6 + 0);
pruefe("c6 Komposition", oplus([1, 2, 90], [2, 1, -90]).join() === "0,4,0");
const v = Math.PI, w = Math.PI / 2;
pruefe("d1 Kreisbogen", Math.abs(v / w * Math.sin(w) - 2) < 1e-9 && Math.abs(v / w - v / w * Math.cos(w) - 2) < 1e-9);
pruefe("d4 neue Landmarke", oplus([1, 2, 90], [4 * Math.cos(-90 * rad), 4 * Math.sin(-90 * rad), 0]).slice(0, 2).join() === "5,2");
const C = [[3, 1, 5], [2, 4, 6], [7, 3, 2]];
const kosten = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]].map((q) => q.reduce((s, c, r) => s + C[r][c], 0));
pruefe("d5 Murty " + kosten, kosten.join() === "9,12,5,14,10,16");
pruefe("d6 Ω", 1 * 2 + 1 * -1 === 1 && 1 * -1 + 1 * 1 === 0 && 1 * 2 + 2 * -1 === 0 && 1 * -1 + 2 * 1 === 1);
steht("e", 2, 2, "576.000", de(5.76));
steht("e", 5, 1, de(-3 * 0.69), de(-4 * 0.69));
const t1 = 1 - 0.25 * 2 * (1 - 3), t2 = t1 - 0.25 * 2 * (t1 - 3);
steht("e", 6, 1, `\\mathbf{${de(t1)}}`, `\\mathbf{${de(t2)}}`);

console.log(`${ok} ok, ${fehler} Fehler`);
process.exit(fehler ? 1 : 0);
