/* Bekannte Werte Kapitel 1: Skriptbeispiele und Folienformeln. Format [Name, ist, soll, Toleranz]. */
module.exports = (RN) => {
  const D = Math.PI / 180;
  const p = RN.k1Polar(2, 1, 90 * D, -2, 4);
  const lin = RN.k1Linear(2, 1, 90 * D, Math.PI / 2, Math.PI / 2, 1);
  const vel = RN.k1Velocity(2, 1, 90 * D, Math.PI / 2, Math.PI / 2, 1);
  const lin2 = RN.k1Linear(1, 2, 60 * D, 2, Math.PI / 6, 1);
  return [
    ["Polar Range (Skript F17)", p.r, 5],
    ["Polar Bearing (Skript F17)", p.b / D, 53.1301, 1e-3],
    ["Polar → Welt (Skript F17)", RN.k1Welt(1, 2, 30 * D, 4, 60 * D), [1, 6]],
    ["Rückrichtung Polar-Beispiel", RN.k1Welt(2, 1, 90 * D, 5, p.b), [-2, 4]],
    ["Linearisiert Skript x, y", [lin[0], lin[1]], [2, 1 + Math.PI / 2]],
    ["Linearisiert Skript θ", lin[2] / D, 180],
    ["Velocity Skript x, y", [vel[0], vel[1]], [1, 2]],
    ["Velocity Skript θ", vel[2] / D, 180],
    ["Linearisiert Frage k1-18", [lin2[0], lin2[1], lin2[2] / D], [2, 2 + Math.sqrt(3), 90]],
    ["Variablen T=100, N=10", [RN.k1Variablen(100, 10).online, RN.k1Variablen(100, 10).full], [33, 330]],
    ["Variablen T=50, N=8 (Frage k1-15)", [RN.k1Variablen(50, 8).online, RN.k1Variablen(50, 8).full], [27, 174]],
    ["State N=4 und N=6", [RN.k1State(4).n, RN.k1State(4).sigma, RN.k1State(6).n, RN.k1State(6).sigma], [15, 225, 21, 441]]
  ];
};
