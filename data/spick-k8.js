/* Spickzettel-Blöcke Kapitel 8. html ist knapp, Formeln in $…$. seite ist der Vorschlag im Baukasten. */
window.SPICK = window.SPICK || [];
window.SPICK.push(
  { id: "s8-fm", k: 8, seite: 8, titel: "Foundation Models und VLM", html: String.raw`
<p>★ Probleme: rechen-/datenintensiv, keine Annotationen, Redundanz (gleiche Physik) → FM: gleiche Semantik für viele Tasks, riesige Daten, universelle Repr.</p>
<p>Ziele Repr.: lin. Separierbarkeit, Invarianz (gleich), Äquivarianz (vorhersagbar mit), Entkoppelung, Transfer</p>
<p>DINOv2: Crops annähern + Entropie max., Student optimiert, Teacher folgt langsam</p>
<p>★ VLM: Text und Bild in einen Feature-Space, CLIP je 1 Vektor $\in\mathbb R^{512}$ · Zero-Shot $\arg\max_j \text{sim}_{\cos}$</p>` },
  { id: "s8-rechnen", k: 8, seite: 8, titel: "Ähnlichkeit und Speicher", html: String.raw`
<p>$d=\lVert f_i-f_j\rVert_2$ · $\text{sim}_{\cos}=\frac{f_i\cdot f_j}{\lVert f_i\rVert\lVert f_j\rVert}$ · normiert $d=\sqrt{2-2\,\text{sim}}$</p>
<p>Multi-Scale CLIP: Ausschnitte + Interpolation → unscharf · MaskCLIP Rauschen · DINO 1 Feature/Patch</p>
<p>★ Eintrag $p_{occ}\in\mathbb R^1,p_{rgb}\in\mathbb R^3,p_{feat}\in\mathbb R^{512}$ = 516 Werte · $S=n\cdot516\cdot4\,$B</p>
<p>★ dicht/flach: Costmap einfach, $O(n)$, $n\propto L^3$ · Octree $d=\log_2(L/r)$</p>` },
  { id: "s8-spatial", k: 8, seite: 8, titel: "Spatial AI", html: String.raw`
<p>★ Semantic SLAM = Pretraining (global, Weltwissen) + Optimierung pro Szene (lokal) → Spatial AI = Geometrie + Semantik</p>
<p>Bitter Lesson: Suche + Lernen schlagen Heuristiken · VGGT: kamera-agnostisch, keine Kalibrierung</p>
<p>★ Nachteile E2E: alles in GPU-Speicher, keine Multimodal-Korrektur, nicht erklärbar</p>
<p>SpatialLM: Punktwolke → Encoder → Tokens → LLM → 3D-Szene → Textabfragen</p>
<p>★ VLA: Text → Stellgrößen · SLAM noch nötig: explizite Karten (S&amp;R), keine Garantien · EU AI Act: Hochrisiko → Doku, Monitoring, Safety, Interpretierbarkeit, Robustheit, Fallback</p>` }
);
