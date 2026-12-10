/* Bekannte Werte Kapitel 5: Skriptbeispiele. Format [Name, ist, soll, Toleranz]. */
module.exports = (RN) => {
  const diag = RN.maha2([2, 1], [[4, 0], [0, 1]]);
  const voll1 = RN.maha2([2, 1], [[2, 1], [1, 1]]);
  const voll2 = RN.maha2([1, 2], [[2, 1], [1, 1]]);
  const S = RN.innovS([[1, 1], [0, 1]], [[1, 0], [0, 1]], [[1, 0], [0, 1]]);
  const sA = RN.maha2([1, 2], S.S), sB = RN.maha2([2, 1], S.S);
  const nn = RN.nn([5, 3], [[3, 3], [5, 5], [6, 3]], [[[4, 0], [0, 4]], [[1, 0], [0, 1]], [[0.25, 0], [0, 1]]]);
  const lp = [RN.logLik(1, 16), RN.logLik(4, 1), RN.logLik(4, 0.25)];
  const lpTab = [RN.logLikTab(1, 16), RN.logLikTab(4, 1), RN.logLikTab(4, 0.25)];
  const b = RN.batch([[1, 3, 7], [2, 6, 5]]);
  const kb = RN.kBest3([[2, 5, 7], [4, 1, 6], [3, 8, 4]]);
  const m = RN.mhtAnzahl(2, 4, 3);
  return [
    ["Mahalanobis diagonal d²", diag.d2, 2],
    ["Mahalanobis diagonal euklidisch", diag.eukl, Math.sqrt(5)],
    ["Mahalanobis voll S⁻¹", voll1.Si, [[1, -1], [-1, 2]]],
    ["Mahalanobis voll ν=(2;1)", voll1.d2, 2],
    ["Mahalanobis voll ν=(1;2)", voll2.d2, 5],
    ["S = HΣHᵀ + Q", S.S, [[3, 1], [1, 2]]],
    ["d² mit S aus HΣHᵀ + Q, ν=(1;2)", sA.d2, 2],
    ["d² mit S aus HΣHᵀ + Q, ν=(2;1)", sB.d2, 1.4],
    ["NN Distanzen", nn.d2, [1, 4, 4]],
    ["NN Wahl j* = 1", nn.j, 0],
    ["NN euklidisch wählt 3", nn.jEu, 2],
    ["MLDA ln p exakt", lp, [-3.7245, -3.8379, -3.1447], 1e-3],
    ["MLDA ln p Tabellenwerte", lpTab, [-3.7245, -3.838, -3.1450], 2e-3],
    ["MLDA p₃", Math.exp(lp[2]), 0.04308, 1e-4],
    ["SCNN J*", b.best.J, [1, 0]],
    ["SCNN Summe", b.best.s, 5],
    ["SCNN NN-Konflikt", b.indiv, [0, 0]],
    ["Murty Kosten sortiert", kb.map((x) => x.s), [7, 11, 13, 14, 16, 19]],
    ["Murty beste Zuordnung", kb[0].p, [0, 1, 2]],
    ["Murty zweitbeste Zuordnung", kb[1].p, [2, 1, 0]],
    ["Score H1", RN.score([0.5, 0.25, 0.5]), -2.7726, 1e-3],
    ["Score H2", RN.score([0.5, 0.5, 0.125]), -3.4657, 1e-3],
    ["MHT Baum F31: 2^3 Blätter bei T4", RN.mhtAnzahl(2, 3, 1).ohne, 8],
    ["MHT K=3, b=2", [m.ohne, m.kandidaten, m.verworfen], [16, 6, 3]]
  ];
};
