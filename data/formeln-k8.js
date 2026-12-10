/* Formelblatt Kapitel 8. tex ist Display-LaTeX ohne Begrenzer. */
window.FORMELN = window.FORMELN || [];
window.FORMELN.push({
  k: 8, titel: "Spatial AI",
  items: [
    { name: "CLIP Feature-Vektoren", folie: "F7 ★", tex: String.raw`f_\text{Text} \in \mathbb R^{512}, \qquad f_\text{Bild} \in \mathbb R^{512}`, sym: "je ein Vektor pro Textphrase bzw. Bild", quirk: "512 gilt für Varianten wie ViT-B/32, andere haben 768 oder mehr. Trainiert wurde CLIP mit rund 400 Mio. Web-Bild-Text-Paaren, nicht mit COCO." },
    { name: "Kontrastive Ähnlichkeitsmatrix", folie: "F8", tex: String.raw`S_{ij} = I_i \cdot T_j, \quad i, j = 1, \dots, N`, sym: "Diagonale (passende Bild-Text-Paare) groß, Rest klein", quirk: "F8 nennt die Abbildung »dreistufiges Training«. Nur Stufe 1 ist Training." },
    { name: "Zero-Shot-Klassifikation", folie: "F8", tex: String.raw`\hat c = \arg\max_j\ \text{sim}_{\cos}(f_\text{Bild}, f_{\text{Text},j})`, sym: "Prompt »A photo of a {object}« je Klasse" },
    { name: "Euklidische Distanz", folie: "F9", tex: String.raw`d(f_i, f_j) = \lVert f_i - f_j\rVert_2 = \sqrt{\textstyle\sum_k (f_{i,k} - f_{j,k})^2}`, sym: "klein = ähnlich" },
    { name: "Kosinus-Ähnlichkeit", folie: "F9", tex: String.raw`\text{sim}_{\cos}(f_i, f_j) = \frac{f_i \cdot f_j}{\lVert f_i\rVert\,\lVert f_j\rVert}`, sym: "in [−1, 1], groß = ähnlich, unabhängig von der Länge" },
    { name: "Distanz normierter Vektoren (eigene Ergänzung)", folie: "F9", tex: String.raw`\lVert f_i\rVert = \lVert f_j\rVert = 1 \ \Rightarrow\ d = \sqrt{2 - 2\,\text{sim}_{\cos}}`, sym: "passt zu den Werten auf F9, z. B. 0,267 → 1,211" },
    { name: "Bilineare Interpolation (eigene Ergänzung)", folie: "F10", tex: String.raw`q(u, v) = (1-v)\,[q_{00} + u(q_{10} - q_{00})] + v\,[q_{01} + u(q_{11} - q_{01})]`, sym: "u Anteil nach rechts, v Anteil nach unten zwischen vier Ausschnittmitten" },
    { name: "Karteneintrag", folie: "F12 ★", tex: String.raw`p_{occ} \in \mathbb R^1, \quad p_{rgb} \in \mathbb R^3, \quad p_{feat} \in \mathbb R^{512} \ \Rightarrow\ 516 \text{ Werte}`, sym: "belegt, Farbe, VLM-Feature" },
    { name: "Speicher dichter Karten (eigene Ergänzung)", folie: "F12 ★", tex: String.raw`S = \frac{L_x}{r}\cdot\frac{L_y}{r}\cdot\frac{L_z}{r}\cdot n_\text{Werte}\cdot b`, sym: "r Zellgröße, b Byte je Wert (float32 = 4)" },
    { name: "Skalierung flacher Repräsentationen", folie: "F24 ★", tex: String.raw`O(n), \qquad n \propto L^3 \text{ (3D, feste Auflösung)}`, sym: "n Karteneinträge, L Kantenlänge", quirk: "»Bestenfalls lineare Komplexität« ist linear in n. In der Szenengröße L ist das in 3D kubisch." },
    { name: "Octree-Tiefe (eigene Ergänzung)", folie: "F25", tex: String.raw`d = \log_2\frac{L}{r}, \qquad n_\text{dicht} = \left(\frac{L}{r}\right)^3 = 8^d`, sym: "Abfrage über d Ebenen statt über alle Zellen" }
  ]
});
