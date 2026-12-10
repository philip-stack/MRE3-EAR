/* Bekannte Werte Kapitel 2: Folienbeispiele und Skriptbeispiele. Format [Name, ist, soll, Toleranz]. */
module.exports = (RN) => {
  const D = Math.PI / 180;
  const beams = [{ th: 0, z: 4 }];
  const irsm = (x, y) => RN.irsm(0, 0, 90 * D, x, y, beams, 0.5, 10 * D, 8).fall === "occ" ? 1 : RN.irsm(0, 0, 90 * D, x, y, beams, 0.5, 10 * D, 8).fall === "free" ? -1 : 0;
  const u1 = RN.ogmUpdate(0.5, 0.75, 0.25, 2, 0);
  const u2 = RN.ogmUpdate(0.5, 0.75, 0.25, 2, 1);
  const u3 = RN.ogmUpdate(0.5, 0.75, 0.45, 2, 1);
  return [
    ["F11 VLP-16 Punktrate", RN.lidarRate(20, 16, 0.4), 288000],
    ["F25 prob2log(0.75)", RN.prob2log(0.75), 1.0986, 1e-4],
    ["F25 prob2log(0.45)", RN.prob2log(0.45), -0.2007, 1e-4],
    ["F25 prob2log(0.5) = l0", RN.prob2log(0.5), 0],
    ["F25 log2prob(prob2log(0.75))", RN.log2prob(RN.prob2log(0.75)), 0.75],
    ["F25 Update belegt", RN.prob2log(0.75) - RN.prob2log(0.5), 1.0986, 1e-4],
    ["Zwei Treffer p_occ 0,75: Odds 9", u1.odds, 9, 1e-9],
    ["Zwei Treffer p_occ 0,75: p", u1.p, 0.9],
    ["Zwei Treffer, ein frei mit 0,25: p", u2.p, 0.75],
    ["Zwei Treffer, ein frei mit 0,45 (F25): p", u3.p, 81 / 92, 1e-9],
    ["IRSM Zelle (0;2) frei", irsm(0, 2), -1],
    ["IRSM Zelle (0;4,2) belegt", irsm(0, 4.2), 1],
    ["IRSM Zelle (0;5) l0", irsm(0, 5), 0],
    ["IRSM Zelle (3;4) außerhalb Strahl", irsm(3, 4), 0],
    ["Octree 16 m Ebene 6", [RN.octree(16, 6).kante, RN.octree(16, 6).anzahl], [0.25, 262144]],
    ["Octree Tiefe 16 m auf 0,25 m", RN.octreeTiefe(16, 0.25), 6],
    ["TSDF 0,2 m vor Wand, τ 0,5", RN.tsdf(0.2, 0.5), 0.4],
    ["TSDF 1 m vor Wand trunkiert", RN.tsdf(1, 0.5), 1],
    ["TSDF 0,1 m hinter Wand", RN.tsdf(-0.1, 0.5), -0.2],
    ["Grid 50 m × 40 m bei 0,05 m", RN.gridSpeicher([50, 40], 0.05, 1).n, 800000]
  ];
};
