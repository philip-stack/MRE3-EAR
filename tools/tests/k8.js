/* Bekannte Werte Kapitel 8: Folienwerte F9, F12 und Skriptbeispiele. Format [Name, ist, soll, Toleranz]. */
module.exports = (RN) => {
  const t = [4, 3];
  const zs = RN.s8ZeroShot([1, 1, 1, 1], [[1, 2, 2, 4], [2, -1, 4, -2], [4, -2, -2, 1]]);
  const sp = RN.s8Speicher(10, 10, 2, 0.1, 516, 4);
  const oc = RN.s8Speicher(10, 10, 2, 0.1, 1, 4);
  const o = RN.s8Octree(25.6, 0.1);
  return [
    ["Kosinus t, b1", RN.s8Cos(t, [3, 4]), 0.96],
    ["Kosinus t, b2 gleiche Richtung", RN.s8Cos(t, [8, 6]), 1],
    ["Kosinus t, b3 senkrecht", RN.s8Cos(t, [-3, 4]), 0],
    ["Distanz t, b1", RN.s8Eukl(t, [3, 4]), 1.414, 1e-3],
    ["Distanz t, b2", RN.s8Eukl(t, [8, 6]), 5],
    ["Distanz t, b3", RN.s8Eukl(t, [-3, 4]), 7.071, 1e-3],
    ["F9 Skifahrer d aus cos 0,267", RN.s8DistAusCos(0.267), 1.211, 1e-3],
    ["F9 Auto d aus cos 0,159", RN.s8DistAusCos(0.159), 1.297, 1e-3],
    ["F9 Hund d aus cos 0,144", RN.s8DistAusCos(0.144), 1.308, 2e-3],
    ["Zero-Shot Kosinus", zs.sims, [0.9, 0.3, 0.1]],
    ["Zero-Shot Klasse Hund", zs.best, 0],
    ["F12 Werte je Eintrag 1+3+512", 1 + 3 + 512, 516],
    ["Speicher Zellen", sp.n, 200000],
    ["Speicher Byte je Eintrag", sp.jeEintrag, 2064],
    ["Speicher gesamt in MB", sp.gesamt / 1e6, 412.8],
    ["Occupancy in MB", oc.gesamt / 1e6, 0.8],
    ["Bilinear Beispiel", RN.s8Bilinear(0.2, 0.6, 0.4, 0.8, 0.25, 0.5).wert, 0.4],
    ["Octree 25,6 m / 10 cm Tiefe", o.tiefe, 8],
    ["Octree dichte Zellen", o.zellen, 16777216]
  ];
};
