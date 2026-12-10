/* Bekannte Werte Kapitel 6: Skriptbeispiele. Format [Name, ist, soll, Toleranz]. */
module.exports = (RN) => {
  const P = [[-1, -1], [0, 1], [1, 3], [2, 5]];
  const gd = RN.g6Gd(P, 0, 1, 0.1, true);
  const gd1 = RN.g6Gd(P, 0, 1, 0.1, false);
  const can = RN.g6Canon([[2, 1], [1, 1]], [3, 1]);
  const graph = RN.g6F([
    { xi: [0, 0, 0], xj: [2, 0, 0], z: [2, 0, 0], w: [1, 1, 1] },
    { xi: [2, 0, 0], xj: [5, 1, 0], z: [2, 0, 0], w: [1, 1, 1] },
    { xi: [0, 0, 0], xj: [5, 1, 0], z: [4, 0, 0], w: [4, 4, 4] }
  ]);
  return [
    ["SE(2)-Matrix (2; 1; 90°)", RN.g6Mat([2, 1, 90]), [[0, -1, 2], [1, 0, 1], [0, 0, 1]]],
    ["Komposition (2; 1; 90°) ⊕ (3; 1; 90°)", RN.g6Compose([2, 1, 90], [3, 1, 90]), [1, 4, 180]],
    ["Inverse von (2; 1; 90°)", RN.g6Inverse([2, 1, 90]), [-1, 2, -90]],
    ["Relative Pose Mᵢ⁻¹Mⱼ", RN.g6Rel([2, 1, 90], [1, 4, 180]), [3, 1, 90]],
    ["Kantenfehler mit z = (3; 0; 90°)", RN.g6Err([2, 1, 90], [1, 4, 180], [3, 0, 90]), [1, 0, 0]],
    ["eᵀΩe der Kante, Ω = diag(4, 4, 16)", RN.g6Chi2([1, 0, 0], [4, 4, 16]), 4],
    ["F(x) Beispiel drei Kanten", graph.F, 10],
    ["F(x) Teilfehler", graph.teile.map((t) => t.c), [0, 2, 8]],
    ["Ω aus Σ", can.O, [[1, -1], [-1, 2]]],
    ["ξ = Ωμ", can.xi, [2, -1]],
    ["Mahalanobis² von (4; 1)", RN.g6Maha2(can.O, [3, 1], [4, 1]), 1],
    ["Mahalanobis² von (3; 2)", RN.g6Maha2(can.O, [3, 1], [3, 2]), 2],
    ["MSE bei k = 0, d = 1", RN.g6Mse(P, 0, 1).L, 6],
    ["Gradient ∂L/∂k, ∂L/∂d", [gd.gk, gd.gd], [-6, -2]],
    ["GD-Schritt k, d", [gd.k1, gd.d1], [0.6, 1.2]],
    ["Loss nach dem Schritt", gd.L1, 2.7],
    ["GD nur k (d = 1 fest)", [gd1.k1, gd1.d1, gd1.L1], [0.6, 1, 2.94]],
    ["Perfekter Fit k = 2, d = 1", RN.g6Mse(P, 2, 1).L, 0]
  ];
};
