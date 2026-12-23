/* Fragen zu Kapitel 5, EKF-SLAM mit unbekannten Korrespondenzen. Antworten sind HTML, Formeln in $…$ bzw. $$…$$. */
window.FRAGEN = window.FRAGEN || [];
window.FRAGEN.push(
  {
    id: "k5-01", k: 5, typ: "aufzaehlen", folie: "F7", stern: true,
    frage: "Warum reicht EKF-SLAM mit bekannten Korrespondenzen in vielen Anwendungen nicht, und welche vier Lösungsansätze nennt F7?",
    hinweis: "Kurz das Problem, dann genau vier Ansätze.",
    antwort: String.raw`Problem: Die Zuordnung $j = c_t^i$ über eine Signatur (z. B. eindeutige Marker) ist in vielen Anwendungen unbekannt. Falsche Datenzuordnung pflanzt sich als Fehler fort, ohne dass das Verfahren damit umgehen kann.<ol><li>Schätzung der Datenzuordnung im SLAM</li><li>Zuordnung einzelner Messungen oder mehrerer Messungen gleichzeitig</li><li>Mehrere Hypothesen je Beobachtung beibehalten</li><li>Gemeinsame Schätzung von Roboterposition und Merkmalen</li></ol>`,
    bewertung: "Je Ansatz ein Punkt. Das Problem (Signatur unbekannt, Fehlerfortpflanzung) als Einleitung."
  },
  {
    id: "k5-02", k: 5, typ: "definition", folie: "F8", stern: true,
    frage: "Was versteht man unter Tracking? Was macht es schwierig, und was bedeutet Tracking im SLAM?",
    antwort: String.raw`Tracking ist in Computer Vision die Verfolgung von Objekten über mehrere Aufnahmen. Schwierig machen es <strong>Clutter</strong> (verrauschte Beobachtungen) und <strong>fehlende Beobachtungen</strong> (Objekt nicht sichtbar). Im SLAM sind die Objekte die Landmarken. Sie müssen für die Datenzuordnung wiedererkannt werden, und es gibt viele fehlende Beobachtungen.`,
    bewertung: "Definition, beide Schwierigkeiten und die Übertragung auf Landmarken."
  },
  {
    id: "k5-03", k: 5, typ: "erklaeren", folie: "F9–F12",
    frage: "Was ändert sich beim Algorithmus nach Thrun gegenüber EKF-SLAM mit bekannten Korrespondenzen, und wie lautet das State Update?",
    antwort: String.raw`Die Prediction bleibt gleich: $\bar\mu_t = g(u_t, \mu_{t-1})$, $\bar\Sigma_t = G_t\Sigma_{t-1}G_t^T + F_x^TR_tF_x$. Die Abfrage der Signatur $j = c_t^i$ wird durch eine Datenassoziation ersetzt. Korrigiert wird mit der wahrscheinlichsten Zuordnung $H^*$: $$\mu_t = \bar\mu_t + K_t(z_t - h(\bar\mu_t, H^*)), \qquad \Sigma_t = (I - K_tH_t)\bar\Sigma_t$$ Mit steigender Anzahl an Beobachtungen sinkt die Unsicherheit der jeweiligen Landmarke. Bei Thrun wird über die kleinste Mahalanobis-Distanz zugeordnet, eine neue Landmarke entsteht, wenn alle Distanzen den Schwellwert $\alpha$ überschreiten.`,
    bewertung: "Prediction unverändert, $c_t^i$ durch Datenassoziation ersetzt, Update mit $H^*$."
  },
  {
    id: "k5-04", k: 5, typ: "erklaeren", folie: "F11", stern: true,
    frage: "Beschreibe Algorithmus 3 von F11 mit Hypothesen, Bewertung, Datenassoziation und Kalman-Gain.",
    antwort: String.raw`Es gibt ein Set an Hypothesen $\{H_1, \dots, H_n\}$, also mögliche Zuordnungen. Jede wird bewertet mit $\text{Score}_i = P(z_t \mid h(\bar\mu_t, m_i))$. Die Datenassoziation wählt $H^* = \arg\max_i \text{Score}_i$. Korrigiert wird mit dem Kalman-Gain der gewählten Hypothese $$K_t^* = \bar\Sigma_t H_{t,H^*}^T(H_{t,H^*}\bar\Sigma_t H_{t,H^*}^T + Q_t)^{-1}$$`,
    bewertung: "Alle vier Bausteine, $\\arg\\max$ (nicht min) beim Score."
  },
  {
    id: "k5-05", k: 5, typ: "definition", folie: "F14", stern: true,
    frage: "Definiere die Mahalanobis-Distanz mit Innovationskovarianz und nenne ihre drei Eigenschaften laut F14.",
    antwort: String.raw`$$(z - h(x, m_j))^T S_j^{-1} (z - h(x, m_j)), \qquad S_j = H_j\bar\Sigma H_j^T + Q$$ Eigenschaften: berücksichtigt Unsicherheiten (Angabe der Distanz in $\sigma$), optimal bei Gauß'schen Unsicherheiten, Grundlage für die Datenzuordnung.`,
    bewertung: "Formel mit $S_j^{-1}$ und Definition von $S_j$, drei Eigenschaften. Die Folie schreibt die Form ohne Wurzel, in $\\sigma$ gemessen ist es die Wurzel davon."
  },
  {
    id: "k5-06", k: 5, typ: "rechnen", folie: "F14", stern: true,
    frage: "Innovation $\\nu = (2;\\ 1)$, Innovationskovarianz $S = \\begin{bmatrix} 2 & 1 \\\\ 1 & 1 \\end{bmatrix}$. Berechne die Mahalanobis-Distanz nach F14 und vergleiche mit $\\nu' = (1;\\ 2)$.",
    antwort: String.raw`$|S| = 1$, $S^{-1} = \begin{bmatrix} 1 & -1 \\ -1 & 2 \end{bmatrix}$. $$S^{-1}\nu = (1;\ 0), \quad d^2 = 2 \qquad\qquad S^{-1}\nu' = (-1;\ 3), \quad d'^2 = 5$$ Beide haben die euklidische Länge $\sqrt5$, nach Mahalanobis liegt $\nu$ deutlich näher.`,
    bewertung: "Ergebnisse $d^2 = 2$ und $d'^2 = 5$. Wurde die Wurzel gezogen, dann $1{,}414$ und $2{,}236$ mit Hinweis."
  },
  {
    id: "k5-07", k: 5, typ: "definition", folie: "F17", stern: true,
    frage: "Was ist individuelle Messdatenzuordnung, und welche Methoden gehören dazu?",
    antwort: String.raw`Einzelne Messungen werden unabhängig voneinander Landmarken zugeordnet. Gängige Methoden sind Nearest Neighbor (NN) und Maximum Likelihood Data Association (MLDA).`,
    bewertung: "»unabhängig voneinander« ist der Kern, dazu beide Methoden."
  },
  {
    id: "k5-08", k: 5, typ: "rechnen", folie: "F17–F18", stern: true,
    frage: "Messung $z = (5;\\ 3)$. Landmarken: $h_1 = (3;\\ 3)$ mit $S_1 = \\operatorname{diag}(4;\\ 4)$, $h_2 = (5;\\ 5)$ mit $S_2 = \\operatorname{diag}(1;\\ 1)$, $h_3 = (6;\\ 3)$ mit $S_3 = \\operatorname{diag}(0{,}25;\\ 1)$. Welche Landmarke wählt Nearest Neighbor?",
    antwort: String.raw`$d_1^2 = \frac{2^2}{4} = 1$, $d_2^2 = \frac{(-2)^2}{1} = 4$, $d_3^2 = \frac{(-1)^2}{0{,}25} = 4$. NN wählt $j^* = 1$. Euklidisch wäre Landmarke 3 am nächsten.`,
    bewertung: "Ergebnis $j^* = 1$. Wer euklidisch rechnet und Landmarke 3 wählt, bekommt keine Punkte."
  },
  {
    id: "k5-09", k: 5, typ: "vergleich", folie: "F19", stern: true,
    frage: "Nenne die Vor- und Nachteile von Nearest Neighbor.",
    hinweis: "Drei Vorteile, zwei Nachteile.",
    antwort: String.raw`<strong>Vorteile:</strong> recheneffizient $O(N)$ und damit echtzeitfähig, einfache Implementierung, gut für weniger dynamische Umgebungen.<br><strong>Nachteile:</strong> Fehlzuordnungen können zu langfristigen Fehlern führen. Nicht robust gegenüber Clutter und Fehlmessungen, daher ungeeignet für unstrukturierte Umgebungen mit ähnlichen oder sich wiederholenden Landmarken.`,
    bewertung: "Je Punkt anteilig. $O(N)$ nennen."
  },
  {
    id: "k5-10", k: 5, typ: "definition", folie: "F20", stern: true,
    frage: "Gib die Zuordnungsregel und die Likelihood-Funktion der Maximum Likelihood Data Association an. Was ist $k$?",
    antwort: String.raw`$$j^* = \arg\max_j p(z \mid x, m_j), \qquad p(z \mid x, m_j) = \frac{1}{\sqrt{(2\pi)^k|S_j|}}\exp\!\left(-\tfrac12(z - h(x, m_j))^T S_j^{-1}(z - h(x, m_j))\right)$$ $k$ ist die Dimension der Messung. Die Likelihood nimmt Gauß'sches Rauschen an. MLDA und NN sind oft ähnlich, MLDA berücksichtigt die Likelihood aber explizit.`,
    bewertung: "$\\arg\\max$, Normierung mit $(2\\pi)^k|S_j|$ unter der Wurzel und Faktor $-\\frac12$ im Exponenten."
  },
  {
    id: "k5-11", k: 5, typ: "rechnen", folie: "F20", stern: true,
    frage: "2D-Messung ($k = 2$), drei Landmarken mit $d_j^2 = (1;\\ 4;\\ 4)$ und $|S_j| = (16;\\ 1;\\ 0{,}25)$. Berechne $\\ln p$ je Landmarke und die MLDA-Zuordnung. Gegeben: $\\ln(2\\pi) = 1{,}838$, $\\ln 16 = 2{,}772$, $\\ln 0{,}25 = -1{,}386$.",
    antwort: String.raw`$\ln p = -\ln(2\pi) - \frac12\ln|S_j| - \frac12 d_j^2$ $$\ln p_1 = -3{,}724, \qquad \ln p_2 = -3{,}838, \qquad \ln p_3 = -3{,}145$$ MLDA wählt $j^* = 3$. NN würde Landmarke 1 wählen, MLDA bestraft deren große Unsicherheit über $|S_1|$.`,
    bewertung: "Ergebnis $j^* = 3$. Wer nur $d^2$ vergleicht, landet bei NN und Landmarke 1."
  },
  {
    id: "k5-12", k: 5, typ: "mc", folie: "F14–F21",
    frage: "Welche Aussagen zu Mahalanobis-Distanz, NN und MLDA stimmen?",
    optionen: [
      "Ein Punkt kann eine größere euklidische, aber eine kleinere Mahalanobis-Distanz haben als ein anderer.",
      "Die Innovationskovarianz ist $S_j = H_j\\bar\\Sigma H_j^T + Q$.",
      "Haben alle Landmarken dasselbe $|S_j|$, wählen NN und MLDA dieselbe Landmarke.",
      "NN wählt die Landmarke mit der größten Mahalanobis-Distanz.",
      "MLDA ist laut Folien robust gegenüber nicht-Gauß'schem Rauschen."
    ],
    richtig: [0, 1, 2],
    antwort: String.raw`Richtig sind a, b und c. d ist falsch, NN nimmt das Minimum. e ist falsch, F21 nennt Anfälligkeit für nicht-Gauß'sches Rauschen als Nachteil.`,
    bewertung: "Punkte nur bei genau a, b und c."
  },
  {
    id: "k5-13", k: 5, typ: "erklaeren", folie: "F23–F24", stern: true,
    frage: "Warum braucht man Batch-Datenzuordnung, und wie arbeitet SCNN?",
    antwort: String.raw`Bei Batch-Zuordnung werden mehrere Messungen gleichzeitig betrachtet, um eine optimale Zuordnung zu finden. Das wird für MHDA benötigt. SCNN erweitert die NN-Idee auf eine Sequenz von Beobachtungen und prüft die Konsistenz jeder Sequenz von Zuordnungen: $$J^* = \arg\min_J \sum_{i=1}^n (z_i - h(x, m_{j_i}))^T S_{j_i}^{-1}(z_i - h(x, m_{j_i}))$$ $J^*$ ist der Satz von Landmarken-Indizes, die Summe läuft über alle Beobachtungen.`,
    bewertung: "Gleichzeitige Betrachtung, Bezug zu MHDA, Formel mit Summe und $\\arg\\min$ über Sätze $J$."
  },
  {
    id: "k5-14", k: 5, typ: "rechnen", folie: "F24", stern: true,
    frage: "Zwei Messungen, drei Landmarken, jede Landmarke höchstens einmal. $d^2(z_1, m_j) = (1;\\ 3;\\ 7)$, $d^2(z_2, m_j) = (2;\\ 6;\\ 5)$. Bestimme $J^*$.",
    antwort: String.raw`Sätze: $(1,2) = 7$, $(1,3) = 6$, $(2,1) = 5$, $(2,3) = 8$, $(3,1) = 9$, $(3,2) = 13$. $J^* = (2, 1)$ mit Summe 5. Einzeln würden beide Messungen Landmarke 1 wählen.`,
    bewertung: "Ergebnis $J^* = (2, 1)$ mit Summe 5."
  },
  {
    id: "k5-15", k: 5, typ: "vergleich", folie: "F25", stern: true,
    frage: "Nenne je zwei Vor- und Nachteile von SCNN.",
    hinweis: "Zwei Vorteile, zwei Nachteile.",
    antwort: String.raw`<strong>Vorteile:</strong> verbesserte Zuordnungsgenauigkeit, Robustheit gegenüber temporären Fehlmessungen.<br><strong>Nachteile:</strong> erhöhte Rechenkomplexität $O(N^2)$ und damit ungeeignet für Echtzeit, mögliche Verzögerung in Echtzeitanwendungen.`,
    bewertung: "Je Punkt ein Viertel."
  },
  {
    id: "k5-16", k: 5, typ: "aufzaehlen", folie: "F27", stern: true,
    frage: "Beschreibe die Grundidee von Multiple Hypothesis Data Association in vier Punkten.",
    hinweis: "Vier Punkte.",
    antwort: String.raw`<ol><li>Bewältigung von Messrauschen bzw. Clutter in der Datenzuordnung über die Zeit</li><li>Beibehaltung mehrerer Zuordnungshypothesen $H$ bzw. Roboterposen</li><li>Aktualisierung und Bewertung der Hypothesen im EKF-SLAM, Annahme: die richtige Hypothese zeigt sich in Zukunft</li><li>Besonders nützlich in komplexen oder dynamischen Umgebungen</li></ol>`,
    bewertung: "Je Punkt ein Viertel. Die Annahme »richtige Hypothese zeigt sich in Zukunft« ist der Kern."
  },
  {
    id: "k5-17", k: 5, typ: "vergleich", folie: "F29, F39", stern: true,
    frage: "Vergleiche Vor- und Nachteile von MHDA und MHT.",
    hinweis: "Je Verfahren zwei Vorteile und zwei Nachteile.",
    antwort: String.raw`<table><tr><th></th><th>MHDA</th><th>MHT</th></tr><tr><td>Vorteile</td><td>hohe Robustheit gegenüber Unsicherheiten, verbesserte Genauigkeit der Kartenbildung</td><td>höchste Genauigkeit in der Datenzuordnung, kann temporäre Fehlzuordnungen korrigieren</td></tr><tr><td>Nachteile</td><td>hohe Rechenkomplexität $O(m \times n\log n)$, weniger geeignet für Echtzeit</td><td>extrem hohe Rechenkomplexität, komplett ungeeignet für Echtzeit mit begrenzten Rechenressourcen</td></tr></table>`,
    bewertung: "Acht Punkte, je einer. Die Abstufung »weniger geeignet« gegen »komplett ungeeignet« zeigen."
  },
  {
    id: "k5-18", k: 5, typ: "beschriften", folie: "F31", stern: true,
    frage: "Skizziere einen MHT-Baum über die Zeitschritte $T_0$ bis $T_4$ wie auf F31. Kennzeichne verworfene Hypothesen und die wahrscheinlichste Hypothese.",
    antwort: String.raw`Wurzel $S_0$ bei $T_0$, darunter $H_{1,1}$ bei $T_1$. Ab dort verzweigt jeder Knoten in zwei: $H_{2,1}, H_{2,2}$ bei $T_2$, $H_{3,1}$ bis $H_{3,4}$ bei $T_3$, $H_{4,1}$ bis $H_{4,8}$ bei $T_4$. Ein ganzer Teilbaum (auf F31 unter $H_{2,1}$) ist rot gestrichelt als verworfen markiert. Der Pfad $S_0 \to H_{1,1} \to H_{2,2} \to H_{3,3} \to H_{4,5}$ ist blau als wahrscheinlichste Hypothese hervorgehoben. Die Bewertung ist $\text{Bewertung}(H_i) = f(H_i)$.`,
    bewertung: "Zeitachse beschriftet, Baumstruktur mit Verzweigung, verworfene und beste Hypothese unterscheidbar markiert."
  },
  {
    id: "k5-19", k: 5, typ: "rechnen", folie: "F32–F33", stern: true,
    frage: "Kostenmatrix $C = \\begin{bmatrix} 2 & 5 & 7 \\\\ 4 & 1 & 6 \\\\ 3 & 8 & 4 \\end{bmatrix}$ (Zeile Hypothese, Spalte Beobachtung). Welche Kosten haben die zwei besten Zuordnungen, die Murty's Algorithmus liefert?",
    antwort: String.raw`Alle $3! = 6$ Zuordnungen: $(1,2,3) = 7$, $(3,2,1) = 11$, $(2,1,3) = 13$, $(2,3,1) = 14$, $(1,3,2) = 16$, $(3,1,2) = 19$. Die beste hat Kosten 7, die zweitbeste 11.`,
    bewertung: "Beide Werte 7 und 11. Zeilenminima einzeln (2, 1, 3) ergeben keine gültige Zuordnung."
  },
  {
    id: "k5-20", k: 5, typ: "rechnen", folie: "F36", stern: true,
    frage: "Unter $H_1$ haben drei Beobachtungen die Likelihoods $(0{,}5;\\ 0{,}25;\\ 0{,}5)$, unter $H_2$ $(0{,}5;\\ 0{,}5;\\ 0{,}125)$. Berechne die Scores nach F36 und bestimme $H^*$. Gegeben: $\\ln 0{,}5 = -0{,}693$, $\\ln 0{,}25 = -1{,}386$, $\\ln 0{,}125 = -2{,}079$.",
    antwort: String.raw`$$\text{Score}(H_1) = -0{,}693 - 1{,}386 - 0{,}693 = -2{,}772, \qquad \text{Score}(H_2) = -0{,}693 - 0{,}693 - 2{,}079 = -3{,}465$$ $H^* = H_1$.`,
    bewertung: "Beide Scores und $H^* = H_1$. Der größere (weniger negative) Score gewinnt."
  },
  {
    id: "k5-21", k: 5, typ: "aufzaehlen", folie: "F37", stern: true,
    frage: "Nenne die Schritte von MHT in EKF-SLAM, die je Zeitschritt ausgeführt werden.",
    hinweis: "Sieben Schritte in der richtigen Reihenfolge.",
    antwort: String.raw`<ol><li>EKF Prediction</li><li>Observe $z_t$</li><li>Generate New Branches in Trees</li><li>Für jede $H_i$: Update $H_i(z_t)$ und Compute Score$(H_i)$</li><li>$H^* = \arg\max_{H_i} \text{Score}(H_i)$</li><li>EKF Update based on $H^*$</li><li>Prune and Merge Hypothesis Trees</li></ol>Vor der Schleife: Initialize Hypothesis Trees.`,
    bewertung: "Je Schritt ein Punkt. Reihenfolge Prediction vor Branches vor Score vor Update."
  },
  {
    id: "k5-22", k: 5, typ: "mc", folie: "F28–F38",
    frage: "Welche Aussagen zu Hypothesenerstellung, Murty und MHT stimmen?",
    optionen: [
      "Murty's Algorithmus findet effizient die $k$ besten Lösungen eines Zuordnungsproblems.",
      "Der ungarische Algorithmus ist eine Erweiterung von Murty's Algorithmus.",
      "Die Kostenmatrix wird aus der Likelihood der Messungen abgeleitet, z. B. über die Mahalanobis-Distanz.",
      "Der Score einer Hypothese ist die Summe der Log-Likelihoods ihrer Beobachtungen.",
      "Beim MHT wird nur die beste Hypothese gespeichert, alle anderen werden sofort verworfen."
    ],
    richtig: [0, 2, 3],
    antwort: String.raw`Richtig sind a, c und d. b ist falsch, Murty erweitert den ungarischen Algorithmus. e ist falsch, MHT verwaltet einen Baum mit mehreren Hypothesen und beschneidet ihn nur durch Pruning.`,
    bewertung: "Punkte nur bei genau a, c und d."
  },
  {
    id: "k5-23", k: 5, typ: "erklaeren", folie: "F34", stern: true,
    frage: "Beschreibe den Algorithmus zur Hypothesenerstellung nach Murty laut F34. Was sind Eingaben und Ausgabe, und wozu dient die Prioritätswarteschlange?",
    antwort: String.raw`<p>Eingaben sind die vorherigen Hypothesen $H_{t-1}$ und die neuen Beobachtungen $z_t$. Ausgabe sind die neuen Hypothesen $H_t$.</p><ol><li>$Q$ als Prioritätswarteschlange initialisieren.</li><li>Für jede Hypothese $H_{t-1,i}$ und jede Beobachtung $z_{t,j}$ eine neue Hypothese $H_{neu}$ generieren.</li><li>$\text{Score}(H_{neu})$ berechnen.</li><li>$H_{neu}$ nach dem Score in $Q$ einfügen.</li><li>$H_t$ sind die besten $K$ Hypothesen aus $Q$.</li></ol><p>Die Warteschlange hält die Hypothesen nach Score sortiert. So lassen sich am Ende die besten $K$ direkt entnehmen.</p>`,
    bewertung: "Eingaben, Ausgabe, beide Schleifen, Score und Best-K."
  }
);
