/* Bekannte Werte Kapitel 7: Skriptbeispiele. Format [Name, ist, soll, Toleranz]. */
module.exports = (RN) => {
  const D = Math.PI / 180;
  const g = RN.p7Omega(4, [{ anker: true, i: 0, wert: 0 }, { i: 0, j: 1, d: 5 }, { i: 1, j: 2, d: 3 }, { i: 0, j: 3, d: 9 }, { i: 2, j: 3, d: 2 }]);
  const red = RN.p7Reduktion(g.O, g.xi, 3);
  const mu = RN.p7Loese(red.Ot, red.xt);
  const f = RN.p7Fehler([[0, 0, 0], [2, 0, 0], [2, 2, 0]], [[0.5, 0.5, 0], [0.5, 1, 0], [1, 0.5, 0]], [[2, 2, 0], [-1, 1.5, 0]]);
  const s = RN.p7Sgd(5, 0.7, 3);
  const se = RN.p7Se2Fehler([1, 2, 90 * D], [0, 5, 180 * D], [2, 0, 90 * D]);
  const so = RN.p7So2(150, -150, 60);
  return [
    ["1D Ω", g.O, [[3, -1, 0, -1], [-1, 2, -1, 0], [0, -1, 2, -1], [-1, 0, -1, 2]]],
    ["1D ξ", g.xi, [-14, 2, 1, 11]],
    ["1D Ω̃", red.Ot, [[2.5, -1, -0.5], [-1, 2, -1], [-0.5, -1, 1.5]]],
    ["1D ξ̃", red.xt, [-8.5, 2, 6.5]],
    ["1D Posen", mu, [0, 4.75, 7.5]],
    ["1D Landmarke", RN.p7Landmarke(g.O, g.xi, mu, 3), 9.25],
    ["F12 Fehler e0", f.e[0], [0, 1.5, 0]],
    ["F12 Fehler e1", f.e[1], [-1.5, 0, 0]],
    ["F13 MSE", f.mse, 0.75],
    ["F13 Code mit 3n", f.mseCode, 0.5],
    ["Gradient x01", f.grad[0], [0, 0.5, 0]],
    ["SGD lr 0,7 Fehlerfolge", s.es, [5, -2, 0.8, -0.32]],
    ["SE(2) x_i⁻¹x_j", [se.rel[0], se.rel[1], se.rel[2] / D], [3, 1, 90]],
    ["SE(2) T_err", [se.err[0], se.err[1], se.err[2] / D], [1, -1, 0]],
    ["SE(2) Residuum", se.r, [1, -1, 0]],
    ["SE(2) log bei 90°", RN.p7Log([1, 0, Math.PI / 2]), [Math.PI / 4, -Math.PI / 4, Math.PI / 2]],
    ["SO(2) Minus", so.minus, 60],
    ["SO(2) Plus", so.plus, -150]
  ];
};
