#!/usr/bin/env node
/* Testet RECHNEN gegen bekannte Werte (tools/tests/kN.js) und lässt jeden Generator 300 Mal laufen.
   Aufruf im Repo-Wurzelverzeichnis: node tools/test-rechner.js */
"use strict";
const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
require(path.join(root, "data", "rechner-basis.js"));
const dateien = fs.readdirSync(path.join(root, "data")).filter((f) => /^rechner-k\d\.js$/.test(f)).sort();
dateien.forEach((f) => require(path.join(root, "data", f)));
const RN = globalThis.RECHNEN;
const GEN = globalThis.RECHNER;

let fehler = 0, ok = 0;
const nah = (a, b, tol) => {
  if (Array.isArray(b)) return Array.isArray(a) && a.length === b.length && b.every((x, i) => nah(a[i], x, tol));
  return typeof a === "number" && Math.abs(a - b) <= tol;
};

/* Bekannte Werte aus Folien und Skriptbeispielen */
const testDir = path.join(__dirname, "tests");
fs.readdirSync(testDir).filter((f) => /^k\d\.js$/.test(f)).sort().forEach((f) => {
  const faelle = require(path.join(testDir, f))(RN);
  faelle.forEach(([name, ist, soll, tol]) => {
    if (nah(ist, soll, tol === undefined ? 1e-6 : tol)) ok++;
    else { fehler++; console.log(`✗ ${f} ${name}: ist ${JSON.stringify(ist)}, soll ${JSON.stringify(soll)}`); }
  });
});

/* Generatoren */
const ids = new Set();
GEN.forEach((g) => {
  if (ids.has(g.id)) { fehler++; console.log("✗ doppelte id " + g.id); }
  ids.add(g.id);
  for (let i = 0; i < 300; i++) {
    let r;
    try { r = g.gen(); } catch (e) { fehler++; console.log(`✗ ${g.id} wirft: ${e.message}`); return; }
    const text = r.frage + " " + r.loesung;
    const probleme = [];
    if (/NaN|undefined|Infinity/.test(text)) probleme.push("NaN/undefined/Infinity");
    if (text.includes("${")) probleme.push("${ im Text");
    if (text.includes(" ")) probleme.push("NBSP");
    if (((r.frage.match(/\$/g) || []).length) % 2) probleme.push("ungerade $ in frage");
    if (((r.loesung.match(/\$/g) || []).length) % 2) probleme.push("ungerade $ in loesung");
    (r.ergebnis || []).forEach((e) => { if (!isFinite(e.wert)) probleme.push("Ergebnis " + e.label + " nicht endlich"); });
    if (probleme.length) { fehler++; console.log(`✗ ${g.id} Lauf ${i}: ${probleme.join(", ")}\n  ${text.slice(0, 300)}`); return; }
  }
  ok++;
});

console.log(`${dateien.length} Dateien, ${GEN.length} Generatoren, ${ok} ok, ${fehler} Fehler`);
process.exit(fehler ? 1 : 0);
