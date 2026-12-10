/* Spickzettel-Blöcke Kapitel 3. html ist knapp, Formeln in $…$. seite ist der Vorschlag im Baukasten. */
window.SPICK = window.SPICK || [];
window.SPICK.push(
  { id: "s3-bayes", k: 3, seite: 3, titel: "Wahrscheinlichkeit und Bayes Filter", html: String.raw`
<p>$P(A)=\sum_n P(A\cap B_n)$ · $P(A|B)=\frac{P(A\cap B)}{P(B)}$ · $P(A|B)=\frac{P(B|A)P(A)}{P(B)}$</p>
<p>★ $bel(x_t)=p(x_t|z_{1:t},u_{1:t})$, keine geschlossene Lösung</p>
<p>Pred. $\overline{bel}(x_t)=\int p(x_t|u_t,x_{t-1})\,bel(x_{t-1})dx_{t-1}$</p>
<p>Korr. $bel(x_t)=\eta\,p(z_t|x_t)\,\overline{bel}(x_t)$, $\eta$ normiert</p>` },
  { id: "s3-kf", k: 3, seite: 3, titel: "Kalman Filter", html: String.raw`
<p>★ Annahmen: (1) $p(x_t|u_t,x_{t-1})$ linear + Gauß, (2) $p(z_t|x_t)$ linear + Gauß, (3) $bel(x_0)$ normalverteilt</p>
<p>$\bar\mu=A\mu+Bu$, $\bar\Sigma=A\Sigma A^T+R$</p>
<p>$K=\bar\Sigma C^T(C\bar\Sigma C^T+Q)^{-1}$, $O(k^{2.4})$</p>
<p>$\mu=\bar\mu+K(z-C\bar\mu)$, $\Sigma=(I-KC)\bar\Sigma$</p>
<p>1D: $K=\frac{\bar\Sigma}{\bar\Sigma+Q}$, $\Sigma=(1-K)\bar\Sigma$</p>
<p>★ Probleme: Linearisierung unrealistisch, Motion Models nicht linear → EKF</p>` },
  { id: "s3-ekf", k: 3, seite: 3, titel: "Extended Kalman Filter", html: String.raw`
<p>★ $x_t=g(u_t,x_{t-1})+\epsilon_t$, $z_t=h(x_t)+\delta_t$</p>
<p>★ Probleme: keine geschl. Lösung, bel nicht Gauß → Taylor 1. Grades</p>
<p>$G_t=\partial g/\partial x$ in $\mu_{t-1}$ · $H_t=h'$ in $\bar\mu_t$</p>
<p>$\bar\mu=g(u,\mu)$, $\bar\Sigma=G\Sigma G^T+R$</p>
<p>$K=\bar\Sigma H^T(H\bar\Sigma H^T+Q)^{-1}$, $\mu=\bar\mu+K(z-h(\bar\mu))$, $\Sigma=(I-KH)\bar\Sigma$</p>
<p>KF $A,B$ ↔ EKF $G$ · KF $C$ ↔ EKF $H$</p>` },
  { id: "s3-ekfslam", k: 3, seite: 4, titel: "EKF-SLAM BK", html: String.raw`
<p>★ $z=(r,\phi,s)$ · nur »positive« Infos · Vorteile: Rechenaufwand, Komplexität gering · Nachteile: braucht Korrespondenz, nicht robust bei Fehlzuordnung</p>
<p>★ $y_t=(x,y,\theta,m_{1x},m_{1y},s_1,\dots)$, Länge $3N+3$</p>
<p>$F_x$: $3\times(3N+3)$ · $F_{x,j}$: $6\times(3N+3)$, $3j-3$ | $3N-3j$ Nullen</p>
<p>Pred. $\Delta x=-\frac v\omega\sin\theta+\frac v\omega\sin(\theta+\omega\Delta t)$, $\Delta y=\frac v\omega\cos\theta-\frac v\omega\cos(\theta+\omega\Delta t)$, $\Delta\theta=\omega\Delta t$</p>
<p>$G_{13}=-\frac v\omega\cos\theta+\frac v\omega\cos(\theta+\omega\Delta t)$, $G_{23}=-\frac v\omega\sin\theta+\frac v\omega\sin(\theta+\omega\Delta t)$</p>
<p>$\bar\Sigma=G\Sigma G^T+F_x^TRF_x$</p>
<p>Neu: $\mu_j=(\mu_x+r\cos(\phi+\theta),\ \mu_y+r\sin(\phi+\theta),\ s)$</p>
<p>$\delta=\mu_j-\mu_{xy}$, $q=\delta^T\delta$, $\hat z=(\sqrt q,\ \operatorname{atan2}(\delta_y,\delta_x)-\theta,\ s)$</p>
<p>$H=\frac1q\begin{bmatrix}-\sqrt q\delta_x&-\sqrt q\delta_y&0&\sqrt q\delta_x&\sqrt q\delta_y&0\\\delta_y&-\delta_x&-q&-\delta_y&\delta_x&0\\0&0&0&0&0&q\end{bmatrix}F_{x,j}$</p>
<p>★ $K=\bar\Sigma H^T(H\bar\Sigma H^T+Q)^{-1}$, $\mu\mathrel{+}=K(z-\hat z)$, $\Sigma=(I-KH)\bar\Sigma$</p>` },
  { id: "s3-landmarken", k: 3, seite: 4, titel: "Landmarken und Pipeline", html: String.raw`
<p>★ ArUco (ID) · Keypoints + Deskriptoren + Brute Force Matcher · SIFT, ORB, Harris</p>
<p>Scan Matching: ganzer Scan = Landmarke, Optimiser (Adam) oder ICP</p>
<p>★ Pipeline: Odometrie → Prediction → Pose · Laserscan → SIFT → Landmarken → BF-Matching → mit Korrespondenz → Correction → korr. Pose → OGM (+Laserscan) → Grid</p>` },
  { id: "s3-werte", k: 3, seite: 8, titel: "Wertetabelle ohne Taschenrechner (eigene Ergänzung)", html: String.raw`
<table><tr><th>α</th><th>0°</th><th>30°</th><th>45°</th><th>60°</th><th>90°</th></tr>
<tr><td>sin</td><td>0</td><td>0,5</td><td>0,707</td><td>0,866</td><td>1</td></tr>
<tr><td>cos</td><td>1</td><td>0,866</td><td>0,707</td><td>0,5</td><td>0</td></tr></table>
<p>$\sqrt2=1{,}414$ · $\sqrt3=1{,}732$ · $\sqrt5=2{,}236$ · $\pi=3{,}1416$ · 1 rad = 57,30°</p>
<p>$\operatorname{atan2}(y,x)$: (4,3)→53,13° · (3,4)→36,87° · (12,5)→67,38° · (5,12)→22,62° · Quadrant über Vorzeichen von $x$ und $y$</p>` }
);
