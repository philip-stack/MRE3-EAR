/* Folienerklärungen Kapitel 3 */
window.FOLIEN = window.FOLIEN || [];
window.FOLIEN.push(
  {
    k: 3, n: 4, titel: "Zusammenfassung zweite Einheit",
    kern: "Karten kennst du jetzt, ab hier geht es wieder um das Schätzen des Zustands.",
    erkl: String.raw`<p>Links stehen die Stichworte aus Kapitel 2. Rechts ist der Kreislauf aus Kapitel 1, diesmal mit dem Titel »Online-Lokalisierung mit Bayes Filter«. Schätzung mit dem Control Signal, Korrektur mit dem Measurement. Dieses Bild ist der rote Faden für das ganze Kapitel.</p>`,
    merk: ["Kreislauf beschriften können"]
  },
  {
    k: 3, n: 5, titel: "Wiederholung Radiance Fields",
    kern: "Diese Folie ist identisch mit K2 F16.",
    erkl: String.raw`<p>Training entspricht dem Mapping, Inference dem Auslesen der Karte. NeRF nutzt ein Netz mit Ray-Tracing, Gaussian Splatting eine Liste von 3D-Gauß-Verteilungen mit Rasterisierung.</p>`,
    merk: ["Siehe Kapitel 2, F16"]
  },
  {
    k: 3, n: 6, titel: "Wiederholung NeRF-Beispiel",
    kern: "Dasselbe Bild wie K2 F17, ein gerendertes Zimmer.",
    erkl: String.raw`<p>Nur Anschauung, kein neuer Inhalt.</p>`,
    merk: ["Kein eigener Prüfungsstoff"]
  },
  {
    k: 3, n: 8, titel: "Wahrscheinlichkeitsrechnung",
    kern: "Bayes dreht die Frage um: aus »was sehe ich, wenn ich dort bin« wird »wo bin ich, wenn ich das sehe«.",
    erkl: String.raw`<p><strong>Totale Wahrscheinlichkeit</strong> zerlegt ein Ereignis in alle Fälle und zählt sie zusammen.</p><p><strong>Bedingte Wahrscheinlichkeit</strong> $P(A \mid B)$ heißt »A, wenn B schon feststeht«.</p><p><strong>Bayes</strong> $$P(A \mid B) = \frac{P(B \mid A)\,P(A)}{P(B)}$$ Für den Roboter ist $A$ der Ort und $B$ die Messung. Wie wahrscheinlich eine Messung an einem Ort ist, weiß man aus dem Sensormodell. Bayes liefert daraus die Wahrscheinlichkeit des Orts.</p>`,
    merk: ["Alle drei Formeln", "Bayes mit einfachen Zahlen rechnen, Nenner über totale Wahrscheinlichkeit"],
    achtung: "Die Folie beschreibt $P(A \\cap B)$ als »A vereinigt mit B«. $\\cap$ ist der Schnitt, also »A und B gemeinsam«."
  },
  {
    k: 3, n: 9, titel: "Bayes Filter 1: Schätzung",
    kern: "Aus dem alten Glauben und dem Befehl wird ein neuer, unsicherer Glaube.",
    erkl: String.raw`<p>$$\overline{bel}(x_t) = \int p(x_t \mid u_t, x_{t-1})\, bel(x_{t-1})\, dx_{t-1}$$</p><p>In Worten: Gehe alle Orte durch, an denen ich vorher gewesen sein könnte. Wie wahrscheinlich war jeder, und wie wahrscheinlich komme ich von dort mit $u_t$ nach $x_t$? Zähle alles zusammen. Das Integral ist nur dieses Zusammenzählen.</p><p>Der Strich über $bel$ heißt »noch nicht korrigiert«. Nach diesem Schritt ist man <strong>unsicherer</strong> als vorher.</p>`,
    merk: ["Formel und Bedeutung jedes Teils", "Strich = unkorrigierte Schätzung", "Prior = Schätzung des vorherigen Zustands"]
  },
  {
    k: 3, n: 10, titel: "Bayes Filter 2: Korrektur",
    kern: "Jeder Ort wird danach gewichtet, wie gut er zur Messung passt.",
    erkl: String.raw`<p>$$bel(x_t) = \eta\, p(z_t \mid x_t)\, \overline{bel}(x_t)$$</p><p>Orte, die gut zur Messung passen, werden wahrscheinlicher, die anderen unwahrscheinlicher. Danach ergibt die Summe nicht mehr 1. Dafür ist $\eta$ da, es skaliert alles wieder auf 1.</p><p>Nach diesem Schritt ist man <strong>sicherer</strong>.</p>`,
    merk: ["Formel", "$\\eta$ = Normalisierungskonstante, damit $\\int bel(x_t)\\,dx_t = 1$", "Diskretes Beispiel mit 2 oder 3 Orten rechnen"]
  },
  {
    k: 3, n: 11, stern: true, titel: "Bayes Filter 3: was geschätzt wird",
    kern: "Der Bayes Filter liefert die Verteilung über den State, gegeben alle Messungen und alle Befehle.",
    erkl: String.raw`<p>$$bel(x_t) = p(x_t \mid z_{1:t}, u_{1:t})$$</p><p>Das Ergebnis ist keine einzelne Position, sondern eine <strong>Wahrscheinlichkeitsverteilung</strong>. Wir wollen wissen, unter welchem State die Messungen am wahrscheinlichsten sind.</p><p><strong>Keine geschlossene Lösung</strong> heißt, dass man das Integral im Allgemeinen nicht als fertige Formel ausrechnen kann. Darum braucht es Vereinfachungen wie den Kalman Filter.</p><p>»Warum heißt es Bayes Filter?« (eigene Antwort): Die Korrektur ist der Satz von Bayes. Filter heißt es, weil rekursiv aus verrauschten Daten der aktuelle Zustand herausgefiltert wird.</p>`,
    merk: ["Formel mit $z_{1:t}$ und $u_{1:t}$", "Resultat = Verteilung über den aktuellen State", "Keine geschlossene Lösung", "Namen begründen können"]
  },
  {
    k: 3, n: 12, stern: true, titel: "Kalman Filter 1: Annahmen",
    kern: "Der Kalman Filter ist der Bayes Filter für den Sonderfall, dass alles linear und Gauß-förmig ist.",
    erkl: String.raw`<p>Eine Gauß-Verteilung braucht nur zwei Größen, nämlich Mittelwert $\mu$ (wo?) und Kovarianz $\Sigma$ (wie unsicher?). Schickt man eine Glockenkurve durch eine lineare Funktion, bleibt sie eine Glockenkurve. Deshalb muss man nie ein Integral lösen, sondern nur $\mu$ und $\Sigma$ aktualisieren.</p><p>Damit das klappt, müssen drei Annahmen gelten. Bewegung linear mit Gauß-Fehler, Messung linear mit Gauß-Fehler, Startwert normalverteilt.</p>`,
    merk: ["Drei Annahmen wörtlich", "Folge: $bel(x_t)$ ist für alle $t$ eine Gauß-Verteilung (Gauß'scher Filter)", "KF = Implementierung des Bayes Filters für lineare Gauß'sche Systeme"]
  },
  {
    k: 3, n: 13, titel: "Kalman Filter 2: Algorithmus",
    kern: "Fünf Zeilen: zwei für die Schätzung, drei für die Korrektur.",
    erkl: String.raw`<ol><li>$\bar\mu_t = A_t\mu_{t-1} + B_t u_t$</li><li>$\bar\Sigma_t = A_t\Sigma_{t-1}A_t^T + R_t$</li><li>$K_t = \bar\Sigma_t C_t^T(C_t\bar\Sigma_t C_t^T + Q_t)^{-1}$</li><li>$\mu_t = \bar\mu_t + K_t(z_t - C_t\bar\mu_t)$</li><li>$\Sigma_t = (I - K_tC_t)\bar\Sigma_t$</li></ol><p>Die nächsten drei Folien erklären jede Zeile einzeln.</p>`,
    merk: ["Alle fünf Zeilen am Zettel, in der richtigen Reihenfolge"]
  },
  {
    k: 3, n: 14, titel: "Kalman Filter in der Praxis 1: Schätzung",
    kern: "Der Mittelwert wandert mit, und die Unsicherheit wächst um R.",
    erkl: String.raw`<p>$\bar\mu_t = A_t\mu_{t-1} + B_t u_t$. Alter Ort plus Wirkung des Befehls.</p><p>$\bar\Sigma_t = A_t\Sigma_{t-1}A_t^T + R_t$. Alte Unsicherheit, mitbewegt, <strong>plus</strong> neue Unsicherheit durch die Bewegung.</p><p>Beispiel in 1D mit $\mu = 2$, $\Sigma = 1$, $u = 1$, $R = 2$ ergibt $\bar\mu = 3$ und $\bar\Sigma = 3$ (eigenes Beispiel).</p>`,
    merk: ["Dimensionen: $A$ ist $n \\times n$, $B$ ist $n \\times m$, $R$ ist $n \\times n$", "$R_t$ = Prediction-Kovarianz"]
  },
  {
    k: 3, n: 15, titel: "Kalman Filter in der Praxis 2: Kalman-Gain",
    kern: "Der Kalman-Gain sagt, wie sehr man der Messung vertraut.",
    erkl: String.raw`<p>In 1D mit $C = 1$ ist der Gain einfach ein Verhältnis. $$K = \frac{\bar\Sigma}{\bar\Sigma + Q}$$</p><ul><li>Guter Sensor ($Q$ klein) ergibt $K \approx 1$, der Messung folgen.</li><li>Schlechter Sensor ($Q$ groß) ergibt $K \approx 0$, bei der Schätzung bleiben.</li></ul><p>Weiter mit dem Beispiel von F14 und $Q = 1$. $K = 3/(3+1) = 0{,}75$.</p><p>Die Matrixinversion macht das Ganze teuer, annähernd kubisch $O(k^{2{,}4})$ mit der Messdimension $k$.</p>`,
    merk: ["Definition Kalman-Gain in einem Satz", "Grenzfälle $Q \\to 0$ und $Q \\to \\infty$", "$Q_t$ = Measurement-Kovarianz, $O(k^{2{,}4})$ wegen Matrixinversion"]
  },
  {
    k: 3, n: 16, titel: "Kalman Filter in der Praxis 3: Update",
    kern: "Neue Schätzung = alte Schätzung plus Gain mal Überraschung.",
    erkl: String.raw`<p>$z_t - C_t\bar\mu_t$ ist die Differenz zwischen Gemessenem und Erwartetem, die <strong>Innovation</strong>. Ist sie 0, war die Vorhersage perfekt und nichts ändert sich.</p><p>Beispiel fertig gerechnet mit $z = 4$. $$\mu = 3 + 0{,}75\,(4 - 3) = 3{,}75$$ $$\Sigma = (1 - 0{,}75)\cdot 3 = 0{,}75$$ Die Unsicherheit ist jetzt kleiner als in Schätzung (3) <em>und</em> Messung (1). Zwei unsichere Quellen ergeben zusammen eine bessere.</p>`,
    merk: ["Kompletten 1D-Durchlauf rechnen können", "Aktuelle Pose = $\\mu_t$, der Mittelwert von $bel(x_t)$"]
  },
  {
    k: 3, n: 17, stern: true, titel: "Kalman Filter 3: Probleme",
    kern: "Roboter fahren Kurven, und Kurven sind nicht linear.",
    erkl: String.raw`<p>Das Bild kennst du aus Kapitel 1. Die echte Verteilung ist gebogen wie eine Banane. Ein Kalman Filter kann nur Ellipsen darstellen.</p><p>Im Motion Model stehen Sinus und Kosinus von $\theta$. Das lässt sich nicht als $A x + B u$ schreiben. Die Lösung ist der Extended Kalman Filter.</p>`,
    merk: ["Problem: Annahme von Linearität und Gauß'schem Fehler", "Motion Models sind keine linearen Modelle", "Lösung: EKF"]
  },
  {
    k: 3, n: 19, stern: true, titel: "EKF 1: nichtlineare Funktionen",
    kern: "Der EKF ersetzt die linearen Matrizen durch beliebige Funktionen g und h.",
    erkl: String.raw`<p>$$x_t = g(u_t, x_{t-1}) + \epsilon_t$$ $$z_t = h(x_t) + \delta_t$$</p><p>$g$ beantwortet »wo lande ich?«, $h$ beantwortet »was müsste ich von hier aus sehen?«. $\epsilon$ und $\delta$ sind Gauß'sches Rauschen mit Mittelwert 0, einmal für die Bewegung und einmal für die Messung.</p>`,
    merk: ["Beide Gleichungen", "$g$ = Zustandsänderung, $h$ = Messungsänderung", "$\\epsilon$, $\\delta$ Gauß'sche Zufallsvektoren mit Mittelwert 0", "Generalisierung: Linearitätsannahmen fallen weg"]
  },
  {
    k: 3, n: 20, stern: true, titel: "EKF 2: Probleme und Lösung",
    kern: "Nichtlineare Funktionen zerstören die Gauß-Form, darum nähert man sie durch eine Gerade an.",
    erkl: String.raw`<p>Ursache und Wirkung hängen so zusammen. $g$ und $h$ sind krumm. Dadurch ist $bel(x_t)$ keine Glockenkurve mehr, und es gibt keine geschlossene Lösung.</p><p>Der Trick ist, die krumme Funktion in der Nähe des Arbeitspunkts durch ihre <strong>Tangente</strong> zu ersetzen. Das ist die Taylor-Entwicklung ersten Grades. Danach ist wieder alles linear, und die Glockenkurve bleibt erhalten.</p><p>Der EKF ist damit eine Näherung. Je krummer die Funktion und je größer die Unsicherheit, desto schlechter passt sie.</p>`,
    merk: ["Zwei Probleme: keine geschlossene Lösung, keine Gauß-Verteilung", "Lösung: Linearisierung mit Taylor-Entwicklung ersten Grades", "Danach ist $bel(x_t)$ wieder Gauß-förmig"]
  },
  {
    k: 3, n: 21, stern: true, titel: "EKF 3: Linearisierung von g",
    kern: "Die Jakobimatrix G ist die Steigung des Motion Models am letzten bekannten Mittelwert.",
    erkl: String.raw`<p>In 1D wäre es die Tangente $f(x) \approx f(a) + f'(a)(x - a)$. In mehreren Dimensionen wird aus der Ableitung die Jakobimatrix. $$g(u_t, x_{t-1}) \approx g(u_t, \mu_{t-1}) + G_t\,(x_{t-1} - \mu_{t-1})$$</p><p>Der <strong>Arbeitspunkt</strong> ist die Stelle, an der man die Tangente anlegt. Man nimmt den wahrscheinlichsten letzten State $\mu_{t-1}$, weil man dort am ehesten ist.</p>`,
    merk: ["Taylor-Formel", "Arbeitspunkt $\\mu_{t-1}$ samt Begründung", "$G_t = g'(u_t, \\mu_{t-1})$, Jakobimatrix, $n \\times n$"]
  },
  {
    k: 3, n: 22, titel: "EKF 4: Linearisierung von h",
    kern: "Bei der Messung legt man die Tangente an der unkorrigierten Schätzung an.",
    erkl: String.raw`<p>Zum Zeitpunkt der Korrektur ist die Prediction schon gemacht. Der beste Wissensstand ist also $\bar\mu_t$. $$h(x_t) \approx h(\bar\mu_t) + H_t\,(x_t - \bar\mu_t)$$</p><p>Merke den Unterschied der Arbeitspunkte. $g$ bei $\mu_{t-1}$, $h$ bei $\bar\mu_t$.</p>`,
    merk: ["Arbeitspunkt $\\bar\\mu_t$", "$H_t = h'(\\bar\\mu_t)$"]
  },
  {
    k: 3, n: 23, stern: true, titel: "EKF in der Praxis 1: Schätzung",
    kern: "Der Mittelwert läuft durch die echte Funktion, nur die Kovarianz nutzt die Tangente.",
    erkl: String.raw`<p>$$\bar\mu_t = g(u_t, \mu_{t-1})$$ $$\bar\Sigma_t = G_t\Sigma_{t-1}G_t^T + R_t$$</p><p>Vergleiche mit dem KF. Statt $A\mu + Bu$ steht $g$, statt $A$ steht $G$. Der Aufbau bleibt gleich.</p>`,
    merk: ["Beide Formeln", "$u_t$, $g$, $G_t$, $R_t$ erklären", "$A_t$ und $B_t$ beim KF entsprechen $G_t$ beim EKF (laut Folie)"],
    achtung: "Genau genommen ersetzt $G_t$ nur $A_t$ in der Kovarianz. $B_t$ steckt mit in $g$."
  },
  {
    k: 3, n: 24, titel: "EKF in der Praxis 2: Kalman-Gain",
    kern: "Gleiche Formel wie beim KF, nur mit H statt C.",
    erkl: String.raw`<p>$$K_t = \bar\Sigma_t H_t^T(H_t\bar\Sigma_t H_t^T + Q_t)^{-1}$$ Die Bedeutung bleibt, der Gain gewichtet das Vertrauen in die Messung.</p>`,
    merk: ["$C_t$ beim KF entspricht $H_t$ beim EKF"]
  },
  {
    k: 3, n: 25, titel: "EKF in der Praxis 3: Update",
    kern: "In der Innovation steht die echte Messfunktion h, in der Kovarianz die Jakobimatrix H.",
    erkl: String.raw`<p>$$\mu_t = \bar\mu_t + K_t(z_t - h(\bar\mu_t))$$ $$\Sigma_t = (I - K_tH_t)\bar\Sigma_t$$</p><p>Typischer Fehler ist $H_t\bar\mu_t$ statt $h(\bar\mu_t)$. Merkregel (eigene Ergänzung): Mittelwerte laufen durch kleine Buchstaben $g$ und $h$, Kovarianzen durch große $G$ und $H$.</p>`,
    merk: ["Beide Formeln, $h$ und $H$ nicht verwechseln"]
  },
  {
    k: 3, n: 26, titel: "EKF: Algorithmus",
    kern: "Dieselben fünf Zeilen wie beim KF, mit g, G, h und H.",
    erkl: String.raw`<table><thead><tr><th>KF</th><th>EKF</th></tr></thead><tbody><tr><td>$A_t\mu_{t-1} + B_tu_t$</td><td>$g(u_t, \mu_{t-1})$</td></tr><tr><td>$A_t$</td><td>$G_t$</td></tr><tr><td>$C_t\bar\mu_t$</td><td>$h(\bar\mu_t)$</td></tr><tr><td>$C_t$</td><td>$H_t$</td></tr></tbody></table>`,
    merk: ["Vergleichstabelle KF und EKF", "Welche Zeilen zur Schätzung und welche zur Korrektur gehören"]
  },
  {
    k: 3, n: 28, stern: true, titel: "EKF-SLAM BK: Ausgangslage",
    kern: "Ein Roboter mit Differentialantrieb sieht Landmarken als Abstand, Winkel und Kennung.",
    erkl: String.raw`<p>Eine Messung ist $z_t^i = (r_t^i, \Phi_t^i, s_t^i)$. $r$ ist die gestrichelte Strecke zur Landmarke, $\Phi$ der Bogen zwischen Blickrichtung und Landmarke, $s$ die Signatur. Der Index $i$ zählt die Landmarken zum Zeitpunkt $t$.</p><p>Das Ziel ist, Pose <strong>und</strong> Landmarkenpositionen zu schätzen. Das Ergebnis ist eine Feature-basierte Karte.</p><p><strong>Nur positive Informationen</strong> heißt, dass man nur aus Gesehenem lernt. Dass eine Landmarke <em>nicht</em> zu sehen ist, wird nicht genutzt.</p>`,
    merk: ["Messung mit range, bearing, signature und Beschriftung im Bild", "Ziel und Basis (Odometrie und Landmarkensichtungen)", "»Nur positive Informationen« erklären"]
  },
  {
    k: 3, n: 29, stern: true, titel: "EKF-SLAM BK: Vor- und Nachteile",
    kern: "Einfach und schnell, aber eine einzige falsche Zuordnung kann alles verderben.",
    erkl: String.raw`<p>Bekannte Korrespondenz heißt, dass man bei jeder Messung weiß, welche Landmarke es war. Das macht den Algorithmus einfach.</p><p>Verwechselt man zwei Landmarken, dann korrigiert der Filter mit voller Überzeugung in die falsche Richtung. Er hat keine Möglichkeit, das später zurückzunehmen.</p>`,
    merk: ["Vorteile: geringer Rechenaufwand, geringe Komplexität (nur auf State Estimation bezogen)", "Nachteile: braucht Korrespondenz über verschiedene $t$, nicht robust gegen Fehler bei der Datenzuordnung", "Zusatz der Folie: hohe Unsicherheit führt wegen der Linearisierung zu Fehlern"]
  },
  {
    k: 3, n: 30, stern: true, titel: "Datenrepräsentation: kombinierter State",
    kern: "Pose und alle Landmarken stehen in einem einzigen langen Vektor.",
    erkl: String.raw`<p>$$y_t = (x, y, \theta,\ m_{1,x}, m_{1,y}, s_1,\ \dots,\ m_{N,x}, m_{N,y}, s_N)^T$$</p><p>Pro Landmarke kommen 3 Einträge dazu. Der Vektor hat also $3 + 3N$ Einträge, die Kovarianzmatrix $(3+3N) \times (3+3N)$.</p><p>Bei 10 Landmarken sind das 33 Einträge und $33^2 = 1089$ Matrixeinträge. Darum wird EKF-SLAM bei vielen Landmarken langsam.</p><p>Bewegung und Messung betreffen aber nur kleine Teile des States. $F_x$ und $F_{x,j}$ schneiden die richtigen Teile heraus.</p>`,
    merk: ["Aufbau von $y_t$ und Länge $3 + 3N$", "$N_t$ = Anzahl einzigartiger, bereits wahrgenommener Landmarken", "$F_x$ bildet auf das Motion Model ab, $F_{x,j}$ auf das Measurement Model"],
    achtung: "Die Folie beschriftet $m$ mit »Messung«. Gemeint sind die Landmarken der Karte."
  },
  {
    k: 3, n: 31, titel: "Übergangsfunktionen 1: F_x und G_t",
    kern: "Beim Fahren ändert sich nur die Pose, die Landmarken bleiben stehen.",
    erkl: String.raw`<p>$F_x$ ist eine 3×3-Einheitsmatrix mit $3N$ Nullspalten daneben. Sie wählt die Pose aus dem langen State aus.</p><p>$G_t = I + F_x^T(\dots)F_x$. Das $I$ heißt »alles bleibt gleich«, der Teil in der Klammer ändert nur den Block der Pose. In der Klammer steht die Ableitung des Bewegungsmodells nach $\theta$. Deshalb ist nur die <strong>dritte Spalte</strong> besetzt.</p>`,
    merk: ["Größe von $F_x$: $3 \\times (3+3N)$", "Warum nur die dritte Spalte ungleich 0 ist: die Bewegung hängt nur über $\\theta$ nichtlinear vom State ab"]
  },
  {
    k: 3, n: 32, titel: "Übergangsfunktionen 2: F_x,j",
    kern: "Eine Messung betrifft nur die Pose und genau eine Landmarke j.",
    erkl: String.raw`<p>Oben links steht wieder die Einheitsmatrix für die Pose. Weiter rechts steht eine zweite, genau an der Stelle der Landmarke $j$. Davor liegen $3j - 3$ Nullspalten (alle früheren Landmarken), dahinter $3N - 3j$.</p><p>Probe mit $N = 3$, $j = 2$. Davor 3 Nullen, dahinter 3 Nullen. Zusammen $3 + 3 + 3 + 3 = 12 = 3 + 3 \cdot 3$ Spalten, passt.</p>`,
    merk: ["Größe $6 \\times (3+3N)$", "Matrix für konkretes $N$ und $j$ aufschreiben können"]
  },
  {
    k: 3, n: 33, titel: "Übergangsfunktionen 3: H_t",
    kern: "H sagt, wie sich Abstand und Winkel ändern, wenn sich Roboter oder Landmarke ein wenig bewegen.",
    erkl: String.raw`<p>$\delta = (\delta_x, \delta_y)$ ist der Vektor vom Roboter zur Landmarke, $q = \delta_x^2 + \delta_y^2$ das Abstandsquadrat.</p><p>Die Zeilen gehören zu range, bearing und Signatur. Die Spalten gehören zu $x, y, \theta$ des Roboters und $x, y, s$ der Landmarke. Die Vorzeichen von Roboter und Landmarke sind genau entgegengesetzt. Geht der Roboter auf die Landmarke zu, ist das dasselbe, wie wenn die Landmarke auf ihn zukommt.</p><p>Beispiel $\delta = (3, 4)$ ergibt $q = 25$ und $\sqrt q = 5$.</p>`,
    merk: ["$q$ und $\\sqrt q$ berechnen", "Zeilen und Spalten von $H$ zuordnen", "Matrix mit eingesetzten Zahlen aufstellen"],
    achtung: "Die Folie nennt $\\delta$ »Differenz zwischen gemessener und erwarteter Landmarkenposition«. Nach Thrun (F35, Zeile 12) ist es die Differenz zwischen geschätzter Landmarke und geschätzter Roboterposition."
  },
  {
    k: 3, n: 34, titel: "Algorithmus 1: Prediction",
    kern: "Zeile 2 bis 5 sind der EKF-Schätzschritt, eingebettet in den großen State.",
    erkl: String.raw`<ol><li>Zeile 2: $F_x$ aufstellen.</li><li>Zeile 3: Neue Pose mit dem Kreisbogenmodell. $F_x^T$ setzt das Ergebnis an die richtige Stelle, die Landmarken bekommen 0 dazu.</li><li>Zeile 4: $G_t$ für die Linearisierung.</li><li>Zeile 5: Kovarianz. $F_x^T R_t F_x$ addiert das Bewegungsrauschen nur bei der Pose.</li></ol>`,
    merk: ["Jede Zeile in Worten erklären", "Warum sich Landmarken in der Prediction nicht ändern"]
  },
  {
    k: 3, n: 35, titel: "Algorithmus 2: Correction",
    kern: "Für jede gesehene Landmarke: erkennen, notfalls neu anlegen, erwartete Messung berechnen.",
    erkl: String.raw`<ol><li>Zeile 8: $j = c_t^i$ sagt, welche Landmarke es ist. Das ist die bekannte Korrespondenz.</li><li>Zeile 9 und 10: Noch nie gesehen? Dann Position aus Pose, $r$ und $\phi$ berechnen und in den State eintragen.</li><li>Zeile 12 und 13: $\delta$ und $q$, also Vektor und Abstandsquadrat zur Landmarke.</li><li>Zeile 14: $\hat z$ ist die <strong>erwartete</strong> Messung mit $\sqrt q$ als Abstand und $\operatorname{atan2}(\delta_y, \delta_x) - \bar\mu_{t,\theta}$ als Winkel.</li><li>Zeile 15 und 16: $F_{x,j}$ und $H_t^i$ für das Update.</li></ol>`,
    merk: ["Erwartete Messung $\\hat z$ berechnen", "Neue Landmarke initialisieren", "Reihenfolge der Schritte"]
  },
  {
    k: 3, n: 36, stern: true, titel: "Algorithmus 3: Update",
    kern: "Das normale EKF-Update, einmal pro gesehener Landmarke.",
    erkl: String.raw`<p>$$K_t^i = \bar\Sigma_t H_t^{iT}(H_t^i\bar\Sigma_t H_t^{iT} + Q_t)^{-1}$$ $$\bar\mu_t = \bar\mu_t + K_t^i(z_t^i - \hat z_t^i)$$ $$\bar\Sigma_t = (I - K_t^iH_t^i)\bar\Sigma_t$$</p><p>Links steht wieder $\bar\mu_t$ mit Strich, weil die Schleife weiterläuft. Die nächste Landmarke korrigiert das Ergebnis der vorigen. Erst nach der letzten gilt $\mu_t = \bar\mu_t$.</p><p>Obwohl nur eine Landmarke gemessen wurde, ändert $K$ den <strong>ganzen</strong> State. Das liegt an den Korrelationen in $\Sigma$.</p>`,
    merk: ["Alle drei Formeln", "Differenz ist gemessen minus erwartet", "Warum links ein Strich steht", "Warum auch andere Landmarken mitkorrigiert werden"]
  },
  {
    k: 3, n: 37, stern: true, titel: "Landmarkenerkennung 1: künstliche Landmarken",
    kern: "Klebt man Marker mit Nummern auf, ist die Zuordnung geschenkt.",
    erkl: String.raw`<p>EKF-SLAM BK setzt voraus, dass die Korrespondenz stimmt. ArUco Marker sehen ähnlich aus wie QR-Codes und enthalten eine eindeutige ID. Die ID ist direkt die Signatur.</p><p>Das geht nur, wo man vorher Marker anbringen kann. Für Search and Rescue ist es keine Option (eigene Ergänzung).</p>`,
    merk: ["Problem, Lösung, Beispiel ArUco, Korrespondenz durch ID"]
  },
  {
    k: 3, n: 38, stern: true, titel: "Landmarkenerkennung 2: natürliche Merkmale",
    kern: "Ohne Marker sucht man markante Bildpunkte und vergleicht ihre Beschreibung.",
    erkl: String.raw`<p>Zwei Schritte aus MVSR. Zuerst <strong>Keypoints</strong> finden und für jeden einen <strong>Deskriptor</strong> berechnen, also eine Art Fingerabdruck. Dann Deskriptoren zweier Bilder vergleichen. Der ähnlichste Fingerabdruck ist vermutlich dieselbe Landmarke. Das macht zum Beispiel der OpenCV Brute Force Matcher.</p>`,
    merk: ["Zwei Schritte: Keypoints und Deskriptoren, dann Matching", "Verfahren: SIFT, ORB, Harris", "Beispiel Matcher: OpenCV Brute Force"]
  },
  {
    k: 3, n: 39, titel: "Scan Matching",
    kern: "Statt einzelner Punkte legt man zwei ganze Laserscans übereinander.",
    erkl: String.raw`<p>Man verschiebt und dreht den neuen Scan so lange, bis er auf den erwarteten passt. Die gefundene Transformation ist die Landmarkenpose. Der ganze Scan zählt als eine Landmarke.</p><p>Das obere Bild (Varianz 1,0) ist weich verschwommen, das untere (0,01) scharf. Mit der weichen Kostenkarte findet ein Optimierer leichter die richtige Richtung, mit der scharfen wird das Ergebnis genauer (eigene Ergänzung).</p>`,
    merk: ["Idee in drei Schritten", "Zwei Ansätze: Optimiser wie Adam, ICP Registration"]
  },
  {
    k: 3, n: 40, stern: true, titel: "So What: komplette Pipeline",
    kern: "Aus bekannten Bausteinen entsteht ein vollständiges SLAM-System.",
    erkl: String.raw`<p>Drei Eingänge stehen oben, nämlich Odometrie, SIFT Keypoints und 2D-Laserscan.</p><ol><li>Odometrie geht in die <strong>EKF-SLAM Prediction</strong> und liefert die geschätzte neue Pose.</li><li>Keypoints gehen mit den bekannten Landmarken ins <strong>Brute-Force Matching</strong> und liefern Landmarken mit Korrespondenz.</li><li>Beides geht in die <strong>EKF-SLAM BK Correction</strong> und liefert die korrigierte Pose.</li><li>Korrigierte Pose und Laserscan gehen ins <strong>Occupancy Grid Mapping</strong> und liefern das 2D-Grid.</li></ol><p>Merke den Grund für den letzten Schritt. OGM braucht bekannte Posen, und die liefert jetzt der EKF.</p>`,
    merk: ["Pipeline aus dem Kopf zeichnen, mit allen Ein- und Ausgängen", "Zu jedem Block sagen, was hinein- und herausgeht"]
  }
);
