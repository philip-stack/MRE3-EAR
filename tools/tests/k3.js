/* Bekannte Werte Kapitel 3: Skriptbeispiele und Folienformeln. Format [Name, ist, soll, Toleranz]. */
module.exports = (RN) => {
  const D = Math.PI / 180;
  const kf = RN.kf1d(2, 1, 1, 1, 1, 2, 1, 1, 4);
  const zh = RN.zhat(1, 2, 90 * D, 4, 6);
  const v = RN.velocity(0, 0, 0, Math.PI / 2, Math.PI / 2, 1);
  const b = RN.bayes(0.8, 0.2, 0.2);
  return [
    ["Bayes Türbeispiel P(z)", b.pz, 0.32],
    ["Bayes Türbeispiel Posterior", b.post, 0.5],
    ["KF Beispiel μ̄", kf.mb, 3],
    ["KF Beispiel Σ̄", kf.Sb, 3],
    ["KF Beispiel K", kf.K, 0.75],
    ["KF Beispiel μ", kf.m, 3.75],
    ["KF Beispiel Σ", kf.Sg, 0.75],
    ["ẑ Range", zh.r, 5],
    ["ẑ Bearing", zh.phi / D, -36.8699, 1e-3],
    ["H Zeile 1", RN.hLow(3, 4)[0], [-0.6, -0.8, 0, 0.6, 0.8, 0]],
    ["H Zeile 2", RN.hLow(3, 4)[1], [0.16, -0.12, -1, -0.16, 0.12, 0]],
    ["Landmarke initialisieren", RN.lmInit(2, 1, 90 * D, 3, -90 * D), [5, 1]],
    ["Velocity Δx Δy", [v.dx, v.dy], [1, 1]],
    ["Velocity G13 G23", [v.g13, v.g23], [-1, 1]],
    ["State-Länge F30 bei N=10", RN.dims(10, 4).n, 33],
    ["F_x,j Nullen bei N=10, j=4", [RN.dims(10, 4).vor, RN.dims(10, 4).nach], [9, 18]],
    ["Diskreter Bayes normiert", RN.bayesDiskret([0.25, 0.25, 0.25, 0.25], [0.8, 0.2, 0.8, 0.2]).post, [0.4, 0.1, 0.4, 0.1]],
    ["Kovarianz-Prediction", RN.covPred2([[1, 1], [0, 1]], [[1, 0], [0, 1]], [[0, 0], [0, 0]]).P, [[2, 1], [1, 1]]]
  ];
};
