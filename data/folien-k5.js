/* Folienerklärungen Kapitel 5 */
window.FOLIEN = window.FOLIEN || [];
window.FOLIEN.push(
  {
    k: 5, n: 4, titel: "Zusammenfassung dritte Einheit",
    kern: "Bayes Filter ist die Idee, Kalman Filter die lineare Umsetzung, EKF die Umsetzung für echte Roboter.",
    erkl: String.raw`<p>Die Banane im Bild erinnert daran, warum der lineare Kalman Filter nicht reicht. Der EKF linearisiert Motion und Measurement Model im Arbeitspunkt.</p>`,
    merk: ["Kette Bayes → KF → EKF erklären"]
  },
  {
    k: 5, n: 5, titel: "Zusammenfassung EKF-SLAM BK",
    kern: "Der Schwachpunkt war die Annahme, dass man jede Landmarke sicher wiedererkennt.",
    erkl: String.raw`<p>Die Zuordnung kam von außen, etwa über die ArUco-ID. Das ist einfach zu implementieren und schnell, in den meisten Umgebungen aber unrealistisch. Falsche Zuordnungen kann der Filter nicht reparieren. Genau dieses Problem löst Kapitel 5.</p>`,
    merk: ["Vorteil: geringer Implementierungsaufwand und Rechenkomplexität", "Nachteile: unrealistische Annahme, externe Zuordnung, kein Umgang mit Fehlern"]
  },
  {
    k: 5, n: 7, stern: true, titel: "Unbekannte Korrespondenzen",
    kern: "Der Roboter sieht etwas, weiß aber nicht, welche Landmarke es ist.",
    erkl: String.raw`<p>Stell dir einen Gang mit zehn gleichen Türen vor. Du siehst eine Tür. Welche ist es? Bei BK stünde eine Nummer darauf ($j = c_t^i$), hier nicht.</p><p>Wählt man falsch, wird die Pose falsch korrigiert. Dadurch wird die nächste Zuordnung noch eher falsch. Das ist die <strong>Fehlerfortpflanzung</strong>.</p>`,
    merk: ["Problem: Signatur in vielen Anwendungen unbekannt, Fehlerfortpflanzung", "Vier Ansätze: Zuordnung im SLAM schätzen, einzelne oder mehrere Messungen gleichzeitig zuordnen, mehrere Hypothesen behalten, Pose und Merkmale gemeinsam schätzen"]
  },
  {
    k: 5, n: 8, stern: true, titel: "Tracking",
    kern: "Landmarken wiedererkennen ist dasselbe Problem wie Personen in einem Video verfolgen.",
    erkl: String.raw`<p>Im Bild hat jede Person eine Box und eine grüne Spur. In jedem neuen Bild muss man entscheiden, welche Box zu welcher Spur gehört.</p><p>Schwierig machen es zwei Dinge. <strong>Clutter</strong> sind verrauschte oder falsche Beobachtungen, da war gar nichts. <strong>Fehlende Beobachtungen</strong> entstehen, wenn das Objekt gerade verdeckt ist. In SLAM kommt das ständig vor, weil Landmarken aus dem Sichtfeld verschwinden.</p>`,
    merk: ["Definition Tracking", "Komplexität durch Clutter und fehlende Beobachtungen", "In SLAM: Objekte = Landmarken, viele fehlende Beobachtungen"]
  },
  {
    k: 5, n: 9, titel: "Algorithmus nach Thrun",
    kern: "Fast alles bleibt wie bei BK, nur die Zeile mit der bekannten Zuordnung wird ersetzt.",
    erkl: String.raw`<p>Der blaue Kasten im Bild ist die Prediction, der grüne der Measurement Step. Der Unterschied steckt im grünen Teil. Statt $j = c_t^i$ abzufragen, probiert der Algorithmus alle bekannten Landmarken durch und nimmt die wahrscheinlichste.</p>`,
    merk: ["Was gleich bleibt (Prediction) und was ersetzt wird ($j = c_t^i$)"]
  },
  {
    k: 5, n: 10, titel: "Algorithmus 2: Schätzung",
    kern: "Die Prediction ist dieselbe wie im letzten Kapitel, das Bild zeigt das neue Problem.",
    erkl: String.raw`<p>Im Bild sind grün die echten Landmarken L1 bis L3 und rot die Messungen O1 bis O3. Die roten Pfeile sind sicher, denn das hat der Roboter gemessen. Die blauen Pfeile mit Fragezeichen sind die offenen Zuordnungen. Gehört O1 zu L1, L2 oder L3?</p><p>Durch Fehler in Pose und Messung liegen O und L nie genau aufeinander.</p>`,
    merk: ["$\\bar\\mu_t = g(u_t, \\mu_{t-1})$ und $\\bar\\Sigma_t = G_t\\Sigma_{t-1}G_t^T + F_x^TR_tF_x$", "Bild erklären: Messung gegen Datenzuordnung"],
    achtung: "Auf der Folie steht der Strich bei $\\mu_{t-1}$ und fehlt bei $\\Sigma_t$. Richtig ist er bei den beiden neuen, unkorrigierten Größen."
  },
  {
    k: 5, n: 11, stern: true, titel: "Algorithmus 3: Hypothesen",
    kern: "Man stellt mehrere Vermutungen auf, bewertet jede und nimmt die mit dem höchsten Score.",
    erkl: String.raw`<p>Eine <strong>Hypothese</strong> ist eine mögliche Zuordnung, zum Beispiel »die Messung gehört zu Landmarke 2«.</p><ol><li>Set an Hypothesen aufstellen, $\{H_1, \dots, H_n\}$.</li><li>Jede bewerten mit $\text{Score}_i = P(z_t \mid h(\bar\mu_t, m_i))$. Wie gut passt die Messung zu dem, was ich bei dieser Landmarke erwarten würde?</li><li>Die beste wählen, $H^* = \arg\max_i \text{Score}_i$.</li><li>Mit ihrem Kalman-Gain $K_t^*$ korrigieren.</li></ol>`,
    merk: ["Vier Bausteine mit Formeln", "$\\arg\\max$ liefert die Hypothese, nicht den Score-Wert"],
    achtung: "Auf der Folie steht die Korrektur vor der Bewertung. Gerechnet werden kann sie erst, wenn $H^*$ feststeht. Beim Gain fehlt außerdem der Strich über $\\Sigma_t$."
  },
  {
    k: 5, n: 12, titel: "Algorithmus 4: State Update",
    kern: "Nach der Wahl von H* läuft das normale EKF-Update, und die Unsicherheit sinkt.",
    erkl: String.raw`<p>Im Bild liegen Messung und Landmarke jetzt aufeinander, und der Roboter ist ein Stück verschoben. Die schwache Kontur zeigt die alte Lage.</p><p>Die Kovarianz hat vier Blöcke. $\Sigma_{xx}$ ist die Unsicherheit der Pose, $\Sigma_{mm}$ die der Karte. $\Sigma_{xm}$ und $\Sigma_{mx}$ verbinden beide. Je öfter eine Landmarke gesehen wird, desto kleiner wird ihre Unsicherheit.</p>`,
    merk: ["Update-Formeln mit $H^*$", "Bedeutung der vier Blöcke", "Mehr Beobachtungen = weniger Unsicherheit"]
  },
  {
    k: 5, n: 13, titel: "Übersicht der Methoden",
    kern: "Vier Stufen, von einfach und schnell bis genau und teuer.",
    erkl: String.raw`<p>Das ist die Landkarte für den Rest des Kapitels.</p><table><thead><tr><th>Ansatz</th><th>Idee</th></tr></thead><tbody><tr><td>Individuell (NN, MLDA)</td><td>jede Messung für sich</td></tr><tr><td>Batch (SCNN)</td><td>alle Messungen eines Zeitpunkts gemeinsam</td></tr><tr><td>MHDA</td><td>mehrere Zuordnungen parallel behalten</td></tr><tr><td>MHT</td><td>mehrere Zuordnungen über die Zeit als Baum</td></tr></tbody></table>`,
    merk: ["Einteilung und alle Abkürzungen ausschreiben"]
  },
  {
    k: 5, n: 14, stern: true, titel: "Mahalanobis-Distanz",
    kern: "Ein Abstand, der mitrechnet, in welche Richtung man unsicher ist.",
    erkl: String.raw`<p>$$(z - h(x, m_j))^T S_j^{-1}(z - h(x, m_j))$$ $$S_j = H_j\bar\Sigma H_j^T + Q$$</p><p>Statt in Metern misst man in <strong>Standardabweichungen</strong>. Ein Meter daneben ist bei $\sigma = 1$ m normal, bei $\sigma = 0{,}1$ m sind es zehn $\sigma$ und damit fast unmöglich.</p><p>Im Bild sind die Ellipsen Linien gleicher Mahalanobis-Distanz. $S_j$ enthält beide Unsicherheiten, die der Schätzung ($H\bar\Sigma H^T$) und die des Sensors ($Q$).</p><p>Bei einer Diagonalmatrix ist es einfach $d^2 = \frac{\nu_1^2}{S_{11}} + \frac{\nu_2^2}{S_{22}}$.</p>`,
    merk: ["Formel und $S_j$ (Innovationskovarianz)", "Drei Eigenschaften: berücksichtigt Unsicherheiten, optimal bei Gauß, Grundlage der Datenzuordnung", "2D-Beispiel mit Inverser rechnen"],
    achtung: "Die Formel auf F14 ist ohne Wurzel, also genau genommen das Quadrat. Auf F33 steht sie mit Wurzel. Für den Vergleich zweier Landmarken ist das egal."
  },
  {
    k: 5, n: 15, titel: "Mahalanobis-Distanz: Beispiel",
    kern: "Der weiter entfernte Punkt kann der wahrscheinlichere sein.",
    erkl: String.raw`<p>Der rechte Stern liegt bei etwa $x = 4$, der obere bei $y = 2$. Mit dem Lineal ist der obere näher am Mittelpunkt. Die Datenwolke ist aber in x-Richtung breit und in y-Richtung schmal. Der rechte Stern liegt mitten in der Wolke, der obere am Rand. Nach Mahalanobis ist also der rechte näher.</p>`,
    merk: ["Bild erklären und skizzieren können", "Euklidisch gegen Mahalanobis abgrenzen"]
  },
  {
    k: 5, n: 17, stern: true, titel: "Individuelle Messdatenzuordnung",
    kern: "Jede Messung sucht sich ihre Landmarke allein, ohne auf die anderen zu achten.",
    erkl: String.raw`<p>Der Roboter (blau) sieht drei Punkte und ordnet sie nacheinander zu. Die Reihenfolge und die anderen Messungen spielen keine Rolle.</p><p>Das ist einfach, hat aber eine Schwäche. Zwei Messungen können bei derselben Landmarke landen, und niemand merkt den Widerspruch (eigene Ergänzung).</p>`,
    merk: ["Definition mit »unabhängig voneinander«", "Methoden NN und MLDA"]
  },
  {
    k: 5, n: 18, titel: "Nearest Neighbor (NN)",
    kern: "Nimm die Landmarke mit der kleinsten Mahalanobis-Distanz.",
    erkl: String.raw`<p>$$j^* = \arg\min_j\ (z - h(x, m_j))^T S_j^{-1}(z - h(x, m_j))$$</p><p>So rechnet man. Für jede Landmarke die erwartete Messung $h$ bestimmen, die Differenz zur echten Messung bilden, $d^2$ berechnen und die kleinste nehmen.</p>`,
    merk: ["Formel mit $\\arg\\min$", "Mit mehreren Landmarken durchrechnen", "$h$, $H_j$, $Q$ erklären"],
    achtung: "$P$ ist hier dieselbe Kovarianz wie sonst $\\bar\\Sigma$."
  },
  {
    k: 5, n: 19, stern: true, titel: "NN: Vor- und Nachteile",
    kern: "Schnell und simpel, aber ein Fehler bleibt für immer.",
    erkl: String.raw`<p>$O(N)$ heißt, dass man bei $N$ Landmarken $N$ Abstände berechnet. Doppelt so viele Landmarken kosten doppelt so viel Zeit, das geht in Echtzeit.</p><p>NN entscheidet sofort und endgültig. Bei zehn gleichen Türen geht das schief, und Clutter wird genauso zugeordnet wie echte Messungen.</p>`,
    merk: ["Vorteile: $O(N)$ und echtzeitfähig, einfach, gut in weniger dynamischen Umgebungen", "Nachteile: langfristige Fehler durch Fehlzuordnung, nicht robust gegen Clutter, ungeeignet bei ähnlichen oder sich wiederholenden Landmarken"]
  },
  {
    k: 5, n: 20, stern: true, titel: "Maximum Likelihood Data Association",
    kern: "Nimm die Landmarke, unter der die Messung am wahrscheinlichsten ist.",
    erkl: String.raw`<p>$$j^* = \arg\max_j\ \frac{1}{\sqrt{(2\pi)^k\,|S_j|}}\exp\left(-\tfrac12 d_j^2\right)$$</p><p>Im Exponenten steckt wieder die Mahalanobis-Distanz. Der Unterschied zu NN ist der Vorfaktor mit $|S_j|$. Eine sehr unsichere Landmarke hat eine breite, <strong>flache</strong> Glocke. Sie passt zu allem ein bisschen, aber zu nichts richtig. MLDA bestraft das, NN nicht.</p><p>Deshalb können beide verschieden wählen, wenn die $S_j$ verschieden groß sind.</p>`,
    merk: ["Formel, $\\arg\\max$ statt $\\arg\\min$", "$k$ = Dimension der Messung", "Unterschied zu NN: Vorfaktor mit $|S_j|$", "Zum Rechnen vergleicht man $\\ln|S_j| + d_j^2$, der kleinste Wert gewinnt (eigene Ergänzung)", "NN und MLDA sind oft ähnlich, MLDA berücksichtigt die Likelihood aber explizit"]
  },
  {
    k: 5, n: 21, titel: "MLDA: Vor- und Nachteile",
    kern: "Geht besser mit Unsicherheit um, kostet laut Folie aber mehr.",
    erkl: String.raw`<p>MLDA kommt mit Messrauschen besser zurecht, weil die Unsicherheit ausdrücklich in der Bewertung steht. Alles hängt an der Annahme, dass das Rauschen Gauß-förmig ist. Stimmt die nicht, stimmen auch die Likelihoods nicht.</p>`,
    merk: ["Vorteile: Unsicherheit explizit, besser bei Clutter", "Nachteile: $O(N^2)$ laut Folie, anfällig bei nicht-Gauß'schem Rauschen"],
    achtung: "Für eine einzelne Messung ist auch MLDA linear in der Zahl der Landmarken. In der Prüfung gilt der Folienwert $O(N^2)$."
  },
  {
    k: 5, n: 23, stern: true, titel: "Batch-Datenzuordnung",
    kern: "Alle Messungen eines Zeitpunkts werden gemeinsam zugeordnet, wie ein Puzzle.",
    erkl: String.raw`<p>Bei einem Puzzle legst du ein Teil nicht nur nach Farbe, sondern prüfst, ob alle Teile zusammenpassen. Genauso betrachtet Batch alle Beobachtungen gleichzeitig. Ein Satz von Zuordnungen, der insgesamt stimmig ist, schlägt lauter Einzelentscheidungen.</p>`,
    merk: ["Grund: optimale Zuordnung durch gleichzeitige Betrachtung", "Voraussetzung für MHDA", "Methode: SCNN"]
  },
  {
    k: 5, n: 24, stern: true, titel: "SCNN",
    kern: "Wie NN, aber die Summe aller Distanzen soll minimal sein und alles muss zusammenpassen.",
    erkl: String.raw`<p>$$J^* = \arg\min_J \sum_{i=1}^{n}(z_i - h(x, m_{j_i}))^T S_{j_i}^{-1}(z_i - h(x, m_{j_i}))$$</p><p>$J$ ist ein ganzer Satz von Zuordnungen, zum Beispiel »Messung 1 zu L2, Messung 2 zu L1«. Man rechnet für jeden Satz die Summe und nimmt den kleinsten.</p><p>Entscheidend ist die <strong>Konsistenzprüfung</strong>. Ohne sie wäre das Ergebnis dasselbe wie NN für jede Messung einzeln. In den Übungen hier gilt als Konsistenz, dass jede Landmarke höchstens einmal vergeben wird (eigene Annahme).</p>`,
    merk: ["Grundidee: NN auf eine Sequenz erweitert, mit Konsistenzprüfung", "$J^*$ = Satz von Landmarken-Indizes", "Zwei Messungen und zwei Landmarken durchrechnen"]
  },
  {
    k: 5, n: 25, stern: true, titel: "SCNN: Vor- und Nachteile",
    kern: "Genauer als NN, dafür langsamer.",
    erkl: String.raw`<p>Eine einzelne Fehlmessung fällt auf, weil sie nicht zum Rest passt. Darum ist SCNN robuster gegen <strong>temporäre</strong> Fehlmessungen. Der Preis ist $O(N^2)$ und eine mögliche Verzögerung.</p>`,
    merk: ["Vorteile: verbesserte Zuordnungsgenauigkeit, robust gegen temporäre Fehlmessungen", "Nachteile: $O(N^2)$, mögliche Verzögerung in Echtzeit", "$O(N^2)$ heißt laut Folie: ungeeignet für Echtzeitanwendungen"]
  },
  {
    k: 5, n: 27, stern: true, titel: "MHDA: Grundidee",
    kern: "Wenn du unsicher bist, entscheide dich noch nicht, sondern behalte mehrere Möglichkeiten.",
    erkl: String.raw`<p>Wie ein Ermittler mit mehreren Verdächtigen. Jeder neue Hinweis macht manche wahrscheinlicher und andere unwahrscheinlicher. Irgendwann bleibt einer übrig.</p><p>Die zentrale Annahme lautet, dass sich die richtige Hypothese in <strong>Zukunft</strong> zeigt. Bis dahin wird jede Hypothese im EKF-SLAM mitgeführt und bewertet.</p>`,
    merk: ["Messrauschen und Clutter über die Zeit bewältigen", "Mehrere Hypothesen bzw. Roboterposen beibehalten", "Aktualisieren und bewerten in EKF-SLAM", "Annahme: richtige Hypothese zeigt sich in Zukunft", "Besonders nützlich in komplexen oder dynamischen Umgebungen"]
  },
  {
    k: 5, n: 28, titel: "Hypothesenerstellung",
    kern: "Neue Hypothesen entstehen, indem man jede alte mit jeder möglichen neuen Zuordnung kombiniert.",
    erkl: String.raw`<p>$$H_t = \text{GenerateHypotheses}(z_t, H_{t-1})$$ Aus 3 alten Hypothesen und 4 möglichen Zuordnungen werden 12 neue. Das wächst rasend schnell, deshalb braucht man ein Verfahren, das nur die besten liefert. Das ist Murty.</p>`,
    merk: ["Eingaben $z_t$ und $H_{t-1}$, Ausgabe $H_t$", "Anzahl neuer Hypothesen abschätzen"]
  },
  {
    k: 5, n: 29, stern: true, titel: "MHDA: Vor- und Nachteile",
    kern: "Sehr robust, aber rechenintensiv.",
    erkl: String.raw`<p>Eine Fehlentscheidung ist nicht mehr endgültig, weil die Alternative noch da ist. Das macht Karte und Zuordnung besser. Jede Hypothese kostet aber einen eigenen Filter.</p>`,
    merk: ["Vorteile: hohe Robustheit gegen Unsicherheiten, bessere Kartenbildung", "Nachteile: $O(m \\times n \\log n)$, weniger geeignet für Echtzeit"]
  },
  {
    k: 5, n: 31, stern: true, titel: "Multiple Hypothesis Tracking",
    kern: "MHT organisiert die Hypothesen als Baum, der mit jedem Zeitschritt wächst und beschnitten wird.",
    erkl: String.raw`<p>Lies das Bild von oben nach unten. $T_0$ bis $T_4$ sind Zeitschritte. Jeder Knoten ist eine Hypothese, jede Verzweigung eine Mehrdeutigkeit.</p><ul><li><strong>Blau</strong> ist der derzeit wahrscheinlichste Pfad.</li><li><strong>Rot gestrichelt</strong> sind verworfene Äste.</li><li><strong>Schwarz</strong> sind Alternativen, die noch leben.</li></ul><p>Ein Pfad von oben bis unten ist eine vollständige Geschichte, wie alle Messungen zugeordnet wurden.</p>`,
    merk: ["Baum zeichnen und Farben erklären", "MHDA ist die Grundlage, meist mit Murty oder Derivaten des ungarischen Algorithmus", "Vorteil in hochdynamischen Umgebungen", "Wachstum: bei 2 Ästen pro Schritt $2^t$ Blätter", "Schreibweise: Hypothesenbaum $= \\{H_1, \\dots, H_n\\}$, Bewertung$(H_i) = f(H_i)$"]
  },
  {
    k: 5, n: 32, titel: "Murty's Algorithmus",
    kern: "Der ungarische Algorithmus findet die beste Zuordnung, Murty die k besten.",
    erkl: String.raw`<p>Ein <strong>Zuordnungsproblem</strong> kennst du von Taxis und Fahrgästen. Jede Kombination hat Kosten, gesucht ist die billigste Gesamtverteilung. Der ungarische Algorithmus liefert genau eine Lösung. Murty liefert auch die zweit- und drittbeste. Genau das braucht man, um mehrere Hypothesen zu behalten.</p>`,
    merk: ["Zweck: k-beste Lösungen eines Zuordnungsproblems", "Erweiterung des ungarischen Algorithmus", "Kostenmatrix kommt aus der Likelihood der Messungen"]
  },
  {
    k: 5, n: 33, stern: true, titel: "Kostenmatrix",
    kern: "In der Matrix steht für jedes Paar aus Hypothese und Messung, wie schlecht es passt.",
    erkl: String.raw`<p>$$C_{ij} = \text{dist}(z_{t,j},\ h(x^-_{t-1,i}, m_{t-1,i}))$$ $$\text{dist}(z, h) = \sqrt{(z-h)^TS^{-1}(z-h)}$$</p><p>Zeile $i$ steht für die Hypothese, Spalte $j$ für die Beobachtung. Kleine Zahl heißt gute Übereinstimmung.</p><p>Beispiel mit 2×2. Bei $C = \begin{bmatrix}1 & 4\\ 2 & 3\end{bmatrix}$ kosten die beiden Zuordnungen $1 + 3 = 4$ und $4 + 2 = 6$. Die beste hat Kosten 4, die zweitbeste 6.</p>`,
    merk: ["Bedeutung von $C_{ij}$, Kosten = Mahalanobis-Distanz mit Wurzel", "k-beste Zuordnungen aus 3×3-Matrix ablesen (6 Möglichkeiten)"]
  },
  {
    k: 5, n: 34, stern: true, titel: "Algorithmus zur Hypothesenerstellung",
    kern: "Zwei Schleifen erzeugen alle Kombinationen, behalten werden nur die K besten.",
    erkl: String.raw`<p>In Worten.</p><ol><li>Leere Prioritätswarteschlange $Q$ anlegen, also eine Liste, die nach Score sortiert bleibt.</li><li>Für jede alte Hypothese und jede neue Beobachtung eine neue Hypothese bilden.</li><li>Score berechnen und in $Q$ einsortieren.</li><li>Am Ende die besten $K$ entnehmen.</li></ol><p>Ohne den letzten Schritt würde die Zahl der Hypothesen explodieren.</p>`,
    merk: ["Pseudocode wiedergeben, Eingaben und Ausgabe", "Zweck der Prioritätswarteschlange und von Best-K"],
    achtung: "$Q$ ist hier die Warteschlange, nicht das Messrauschen. Der echte Murty-Algorithmus erzeugt nicht alle Kombinationen, sondern zerlegt das Problem geschickter."
  },
  {
    k: 5, n: 35, titel: "MHT: mathematische Darstellung",
    kern: "Der Score eines Pfads ist die Summe der Log-Wahrscheinlichkeiten seiner Beobachtungen.",
    erkl: String.raw`<p>Eigentlich müsste man Wahrscheinlichkeiten multiplizieren. Viele kleine Zahlen multipliziert ergeben fast 0. Mit dem Logarithmus wird daraus eine Summe, und die ist numerisch harmlos. Denselben Trick kennst du von den Log-Odds.</p>`,
    merk: ["Warum Logarithmus: aus Produkt wird Summe", "Score beurteilt die Güte über die Zeit"]
  },
  {
    k: 5, n: 36, stern: true, titel: "Bewertungsmechanismus",
    kern: "Je besser die Messungen zur Hypothese passen, desto höher der Score.",
    erkl: String.raw`<p>$$\text{Score}(H_i) = \sum_{j=1}^{N}\log p(z_{t,j} \mid x_t, m_{H_i})$$</p><p>Jede Hypothese hat ihre eigene Karte $m_{H_i}$. Für jede Beobachtung fragt man »wie wahrscheinlich ist das, wenn diese Karte stimmt?« und addiert die Logarithmen.</p><p>Logarithmen von Wahrscheinlichkeiten unter 1 sind negativ. Der beste Score ist also der, der am <strong>nächsten bei 0</strong> liegt. $-2$ schlägt $-5$.</p>`,
    merk: ["Formel und alle Symbole", "Fasst Log-Wahrscheinlichkeiten aller Beobachtungen zusammen", "Nutzt das Messmodell $p(z_t \\mid x_t, m)$ aus EKF-SLAM", "Zwei Hypothesen per Score vergleichen"],
    achtung: "Die Folie schreibt »Hypothese $T_i$«, gemeint ist $H_i$."
  },
  {
    k: 5, n: 37, stern: true, titel: "MHT in EKF-SLAM",
    kern: "Vorhersagen, messen, verzweigen, bewerten, beste wählen, updaten, beschneiden.",
    erkl: String.raw`<p>Das ist der komplette Ablauf pro Zeitschritt.</p><ol><li>EKF Prediction</li><li>Messung $z_t$ aufnehmen</li><li>Neue Äste im Baum erzeugen</li><li>Jede Hypothese updaten und ihren Score berechnen</li><li>$H^* = \arg\max \text{Score}$</li><li>EKF Update mit $H^*$</li><li><strong>Prune</strong> (schlechte Äste entfernen) und <strong>Merge</strong> (ähnliche zusammenlegen)</li></ol><p>Das Flussdiagramm rechts zeigt zusätzlich den Fall der bekannten Zuordnung. Dann überspringt man den ganzen Baum.</p>`,
    merk: ["Schritte in Reihenfolge", "Prune und Merge erklären", "Flussdiagramm: Verzweigung bei bekannter gegen unbekannter Zuordnung"],
    achtung: "Im Pseudocode kommt Prune und Merge nach dem Update, im Flussdiagramm davor."
  },
  {
    k: 5, n: 38, titel: "EKF-Update pro Hypothese",
    kern: "Jede Hypothese hat ihren eigenen Mittelwert, ihre eigene Kovarianz und ihren eigenen Gain.",
    erkl: String.raw`<p>Das sind die bekannten drei EKF-Formeln, nur mit dem Index $H_i$. Bei 10 Hypothesen laufen also 10 EKFs nebeneinander. Das erklärt den Rechenaufwand auf F39.</p>`,
    merk: ["EKF-Update wiedererkennen", "Jede Hypothese wird einzeln aktualisiert"],
    achtung: "$R$ ist hier das Messrauschen, sonst heißt es in den Folien $Q$."
  },
  {
    k: 5, n: 39, stern: true, titel: "MHT: Vor- und Nachteile",
    kern: "Das genaueste Verfahren und zugleich das teuerste.",
    erkl: String.raw`<p>MHT kann eine Fehlzuordnung später korrigieren, weil der richtige Ast noch im Baum ist. Dafür wächst der Baum extrem.</p><p>Diskussion »Vorteile ohne den Rechenaufwand?« (eigene Antwort): Zum einen kann man stark beschneiden, also nur die besten $K$ Hypothesen behalten. Zum anderen führt die Frage zu Graph SLAM in Kapitel 6. Dort lassen sich Zuordnungen nach der Optimierung neu bewerten.</p>`,
    merk: ["Vorteile: höchste Genauigkeit, temporäre Fehlzuordnungen korrigierbar", "Nachteile: extrem hohe Rechenkomplexität, komplett ungeeignet für Echtzeit mit begrenzten Ressourcen", "Diskussionsfrage beantworten können"]
  }
);
