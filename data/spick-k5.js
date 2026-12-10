/* Spickzettel-Blöcke Kapitel 5. html ist knapp, Formeln in $…$. seite ist der Vorschlag im Baukasten. */
window.SPICK = window.SPICK || [];
window.SPICK.push(
  { id: "s5-uk", k: 5, seite: 5, titel: "EKF-SLAM UK", html: String.raw`
<p>★ Problem: Signatur $j=c_t^i$ unbekannt, Fehlzuordnung pflanzt sich fort. Ansätze: DA im SLAM schätzen · einzeln oder mehrere gleichzeitig · mehrere Hypothesen · Pose und Merkmale gemeinsam</p>
<p>★ Tracking = Objekte über Aufnahmen verfolgen, schwer durch Clutter und fehlende Beob. · SLAM: Objekte = Landmarken, Wiedererkennen, viele fehlende Beob.</p>
<p>Thrun: Prediction wie BK, $c_t^i$ → Datenassoziation, neue LM wenn alle $\pi_k>\alpha$</p>
<p>★ $\{H_1..H_n\}$, $\text{Score}_i=P(z_t|h(\bar\mu_t,m_i))$, $H^*=\arg\max$, $K^*=\bar\Sigma H_{H^*}^T(H_{H^*}\bar\Sigma H_{H^*}^T+Q)^{-1}$, $\mu=\bar\mu+K(z-h(\bar\mu,H^*))$</p>` },
  { id: "s5-maha", k: 5, seite: 5, titel: "Mahalanobis, NN, MLDA", html: String.raw`
<p>★ $d^2=(z-h)^TS_j^{-1}(z-h)$, $S_j=H_j\bar\Sigma H_j^T+Q$ · in σ: $\sqrt{d^2}$ · berücks. Unsicherheit, optimal bei Gauß, Grundlage DA</p>
<p>2×2: $S^{-1}=\frac1{ad-b^2}\begin{bmatrix}d&-b\\-b&a\end{bmatrix}$ · diag: $d^2=\nu_1^2/s_1+\nu_2^2/s_2$</p>
<p>★ Individuell = Messungen unabhängig zuordnen (NN, MLDA)</p>
<p>NN $j^*=\arg\min d_j^2$ · ★ + $O(N)$, einfach, wenig dynamisch · − Fehlzuordnung langfristig, nicht robust ggü. Clutter, wiederholende LM</p>
<p>★ MLDA $j^*=\arg\max\frac{1}{\sqrt{(2\pi)^k|S_j|}}e^{-\frac12 d_j^2}$ · $\ln p=-\frac k2\ln2\pi-\frac12\ln|S|-\frac12d^2$, $\ln2\pi=1{,}838$</p>
<p>MLDA + Unsicherheit explizit, Clutter · − $O(N^2)$, nicht-Gauß</p>` },
  { id: "s5-batch", k: 5, seite: 5, titel: "Batch, SCNN, MHDA", html: String.raw`
<p>★ Batch: mehrere Messungen gleichzeitig, optimale Zuordnung, nötig für MHDA</p>
<p>★ SCNN $J^*=\arg\min_J\sum_i d^2(z_i,m_{j_i})$, NN auf Sequenz + Konsistenzprüfung · + Genauigkeit, robust ggü. temp. Fehlmessungen · − $O(N^2)$, Verzögerung</p>
<p>★ MHDA: Clutter über die Zeit, mehrere Hypothesen/Posen behalten, im EKF bewerten (richtige zeigt sich später), komplex/dynamisch · + robust, Karte genauer · − $O(m\times n\log n)$, kaum Echtzeit</p>
<p>$H_t=\text{GenerateHypotheses}(z_t,H_{t-1})$, meist Murty</p>` },
  { id: "s5-mht", k: 5, seite: 5, titel: "MHT und Murty", html: String.raw`
<p>★ MHT: baut auf MHDA, Murty/ungarisch, Hypothesenbaum, robust in hochdynam. Umgebung · Baum $T_0$: $S_0$, rot gestr. verworfen, blau beste</p>
<p>Murty: $k$ beste Lösungen, erweitert ungarisch · $C_{ij}=\text{dist}(z_{t,j},h(x^-_{t-1,i},m_{t-1,i}))$, ★ $\text{dist}=\sqrt{(z-h)^TS^{-1}(z-h)}$</p>
<p>★ Alg.: PQ $Q$ · für jede $H_{t-1,i}$ und jede $z_{t,j}$ → $H_\text{neu}$, Score, in $Q$ · danach Best-K</p>
<p>★ $\text{Score}(H_i)=\sum_j\log p(z_{t,j}|x_t,m_{H_i})$ · ohne Pruning $b^T$ Blätter</p>
<p>★ Je $t$: Prediction · $z_t$ · Branches · je $H_i$ Update+Score · $H^*=\arg\max$ · EKF-Update mit $H^*$ · Prune & Merge</p>
<p>Update je $H_i$: $K=\bar\Sigma H^T(H\bar\Sigma H^T+R)^{-1}$ ($R$ = Messrauschen!)</p>
<p>★ + höchste Genauigkeit, korrigiert temp. Fehlzuordnungen · − extrem rechenintensiv, ungeeignet für Echtzeit</p>` }
);
