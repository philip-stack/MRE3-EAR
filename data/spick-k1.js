/* Spickzettel-Blöcke Kapitel 1. html ist knapp, Formeln in $…$. seite ist der Vorschlag im Baukasten. */
window.SPICK = window.SPICK || [];
window.SPICK.push(
  { id: "s1-problematik", k: 1, seite: 1, titel: "SLAM Problematik", html: String.raw`
<p>★ F7: Stellgröße aus Regelabweichung (a) · Roboter = Regler &amp; Teil der Strecke (b) · Umgebung im Feedback-Loop (Aktoren wirken, Sensoren messen)</p>
<p>b: Task → Perception/Mapping/Planning → Actions → Actuators → Environment → Sensors → Sensed Values</p>
<p>★ zeit-diskret: State $x_t$/$\mu_x$ · Measurement $z_t$ · Control $u_t$ · Transition $p(x_t|u_t,x_{t-1})$ · Fehlerquelle Transition Model</p>
<p>★ Fehler integriert sich auf, kein Ground Truth nach 1. Bewegung · Industrie: Absolutencoder, unabhängig</p>
<p>Lösung braucht Motion-Model, Sensor-Model, Filter (Prediction ↔ Update)</p>
<p>★ Chicken&amp;Egg: Lokalisierung braucht Karte, Mapping braucht Pose → Karte in den State</p>
<p>Aspekte: Feature Extraction, Matching, Fusion (OGM), Geschwindigkeit · Zwilling: vorhanden? akkurat? aktuell?</p>` },
  { id: "s1-notation", k: 1, seite: 1, titel: "Notation und Motion Models", html: String.raw`
<p>$x_t=[x,y,\theta]$, $u_t=[v_t,\omega_t]$, $z_t=[l_x,l_y,l_s]$ bzw. $[l_r,l_b,l_s]$</p>
<p>$l_r=\sqrt{\Delta x^2+\Delta y^2}$, $l_b=\operatorname{atan2}(\Delta y,\Delta x)-\theta$ · $l_x=x+l_r\cos(l_b+\theta)$</p>
<p>F29: $x_t=x+v\cos\theta\,\Delta t$, $y_t=y+v\sin\theta\,\Delta t$, $\theta_t=\theta+\omega\Delta t$</p>
<p>F30: $x_t=x-\frac v\omega\sin\theta+\frac v\omega\sin(\theta+\omega\Delta t)$, $y_t=y+\frac v\omega\cos\theta-\frac v\omega\cos(\theta+\omega\Delta t)$</p>
<p>★ F31: Posterior nach Trajektorie bananenförmig, nicht Gauß</p>` },
  { id: "s1-loesung", k: 1, seite: 1, titel: "Lösungsansätze", html: String.raw`
<p>★ Online: Karte + aktuelle Pose, keine Korrektur alter Posen · $p(x_t,m|z_{1:t},u_{1:t})$, $3+3N$</p>
<p>★ Full: Karte + alle Posen, rekursive Korrektur, erst durch lineare Algebra möglich · $p(x_{1:t},m|\dots)$, $3T+3N$</p>
<p>★ Static World: $p(z_t|z_{1:t-1},m)=p(z_t|m)$ · Markov: $P(x_t|x_{t-1},\dots,x_1)=P(x_t|x_{t-1})$</p>
<p>★ Filter: (EK-)Lokalisierung + Landmarken im State, $l_n=(x_n,y_n,s_n)$, $\dim=3+3N$</p>
<p>Graph: Nodes Posen, Edges Odometrie/Messungen, Construction, Optimisation</p>
<p>★ Optimisation teuer (hochdim. Error-Min.) · Loop Closure: bekannte Posen wiedererkennen, Schleifen in Optimierung</p>` }
);
