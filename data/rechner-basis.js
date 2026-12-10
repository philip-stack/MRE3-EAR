/* Rechentrainer, gemeinsame Basis. RECHNEN sammelt reine Rechenfunktionen aller Kapitel, RECHNER die Generatoren.
   Läuft im Browser und in Node (Tests), deshalb ohne MV. */
(function (root) {
  "use strict";
  root.RECHNEN = root.RECHNEN || {};
  root.RECHNER = root.RECHNER || [];

  /** Zahl mit Dezimalkomma und fester Stellenzahl. */
  function fmt(x, d) {
    if (!isFinite(x)) return x > 0 ? "∞" : x < 0 ? "−∞" : "–";
    let s = Number(x).toFixed(d === undefined ? 2 : d);
    if (/^-0(\.0+)?$/.test(s)) s = s.slice(1);
    return s;
  }
  /** Für LaTeX: Dezimalkomma ohne Abstand, Minus bleibt ASCII. */
  const t = (x, d) => fmt(x, d).replace(".", "{,}");
  /** Für LaTeX: höchstens d Nachkommastellen, Nullen am Ende weg. */
  function z(x, d) {
    let s = fmt(x, d === undefined ? 3 : d);
    if (s.includes(".")) s = s.replace(/0+$/, "").replace(/\.$/, "");
    if (s === "-0") s = "0";
    return s.replace(".", "{,}");
  }
  /** Negative Zahlen in Klammern, für Produkte im Rechenweg. */
  const kl = (x, d) => (x < 0 ? "(" + z(x, d) + ")" : z(x, d));
  const ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const rc = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const rs = (a, b, step) => +(a + step * Math.floor(Math.random() * (Math.round((b - a) / step) + 1))).toFixed(6);
  /** Matrix als bmatrix, Einträge werden mit z formatiert, Strings bleiben. */
  const mat = (P, d) => "\\begin{bmatrix}" + P.map((r) => r.map((v) => (typeof v === "number" ? z(v, d) : v)).join(" & ")).join(" \\\\ ") + "\\end{bmatrix}";
  const vec = (v, d) => mat(v.map((x) => [x]), d);
  /** Durchmischen ohne Rückgabe neuer Referenz. */
  function shuffle(a) {
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }

  root.RH = { fmt, t, z, kl, ri, rc, rs, mat, vec, shuffle };
  if (typeof module !== "undefined") module.exports = root.RH;
})(typeof window !== "undefined" ? window : globalThis);
