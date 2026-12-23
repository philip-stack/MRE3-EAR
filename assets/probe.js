/* Probeklausur: Gruppen A bis E, Zufallsmischung, Klausurmodus mit Countdown und Notenberechnung */
(function () {
  "use strict";
  const { el, renderMath, folienLink, folienPfad } = MV;
  const P = window.PROBE;
  const GRUPPEN = ["a", "b", "c", "d", "e"];
  const N = P.a.length;
  const DAUER = 50 * 60;
  const KEY = "ear-probe-v1";
  const host = document.getElementById("probe");
  let code = "", ansicht = "", mitBild = false, uhr = 0, lauf = null, punkte = {}, zCode = "";

  /* ---------- Schaubilder ---------- */
  const pfeil = (d, cls) => `<path class="pfeil ${cls || ""}" d="${d}" marker-end="url(#pk-spitze)"/>`;
  const nr = (x, y, n) => `<circle class="nr" cx="${x}" cy="${y}" r="13"/><text class="nr-t" x="${x}" y="${y + 5}" text-anchor="middle">${n}</text>`;
  const kasten = (x, y, w, h, n) => `<rect class="kasten" x="${x}" y="${y}" width="${w}" height="${h}" rx="6"/>` + nr(x + w / 2, y + h / 2, n);
  const svg = (w, h, titel, inhalt) => `<svg class="diagramm" viewBox="0 0 ${w} ${h}" role="img" aria-label="${titel}"><defs><marker id="pk-spitze" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="pfeilspitze" d="M0 0L10 5L0 10z"/></marker></defs>${inhalt}</svg>`;
  const BILDER = {
    regelkreis: () => svg(560, 210, "Regelkreis des Roboters mit vier nummerierten Blöcken",
      `<rect class="rahmen" x="80" y="15" width="450" height="95" rx="8"/><text x="92" y="34" font-size="12">Robot System</text>` +
      kasten(100, 45, 110, 50, 1) + kasten(250, 45, 130, 50, 2) + kasten(420, 45, 95, 50, 3) + kasten(200, 145, 220, 45, 4) +
      `<text x="272" y="10" font-size="12">Task</text>` + pfeil("M315 2V43") + pfeil("M210 70H248") + pfeil("M380 70H418") + pfeil("M467 95V167H422") + pfeil("M200 167H155V97") +
      `<text x="474" y="135" font-size="12">Actions</text><text x="52" y="135" font-size="12">Sensed Values</text>`),
    posegraph: () => svg(520, 240, "Pose Graph zweier Posen mit fünf nummerierten Elementen",
      `<ellipse class="ell" cx="330" cy="75" rx="82" ry="42" transform="rotate(-18 330 75)"/><circle class="punkt" cx="330" cy="75" r="5"/>` +
      `<circle class="knoten" cx="80" cy="185" r="24"/><circle class="knoten" cx="430" cy="165" r="24"/>` +
      pfeil("M100 172L323 78") + pfeil("M334 79L410 151", "rueck") +
      nr(80, 185, 1) + nr(430, 165, 2) + nr(200, 115, 3) + nr(285, 58, 4) + nr(388, 108, 5)),
    frontback: () => svg(560, 170, "Übersicht Graph SLAM mit fünf nummerierten Elementen",
      kasten(150, 60, 130, 55, 2) + kasten(400, 60, 130, 55, 4) + pfeil("M20 88H148") + pfeil("M280 100H398") + pfeil("M465 60V25H215V58") +
      nr(75, 88, 1) + nr(340, 100, 3) + nr(340, 25, 5)),
    sensormodell: () => {
      let s = "";
      for (let r = 0; r < 7; r++) for (let c = 0; c < 5; c++) {
        const frei = c === 2 && r > 1 && r < 6, tr = c === 2 && r === 1;
        s += `<rect class="zelle${frei ? " frei" : tr ? " belegt" : ""}" x="${120 + c * 36}" y="${8 + r * 30}" width="36" height="30"/>`;
      }
      return svg(420, 235, "Grid mit Laserstrahl und drei nummerierten Feldarten",
        s + `<circle class="punkt" cx="210" cy="203" r="8"/>` + pfeil("M210 195V40") + `<text x="225" y="208" font-size="12">Roboter</text>` + nr(210, 128, 1) + nr(210, 53, 2) + nr(138, 98, 3));
    }
  };

  /* ---------- Speicher ---------- */
  const stand = () => MV.load(KEY, {});
  function merke(o) { MV.save(KEY, Object.assign(stand(), o)); }

  const ganze = (g) => g.repeat(N);
  const zieh = () => Array.from({ length: N }, () => GRUPPEN[Math.floor(Math.random() * 5)]).join("");
  const summe = (a) => (a.teile || a.mc).reduce((s, t) => s + t.p, 0);
  const name = () => (ansicht === "z" ? "Zufall" : "Gruppe " + ansicht.toUpperCase());
  const pkt = (p) => p + (p === 1 ? " Punkt" : " Punkte");
  const zahl = (x) => String(x).replace(".", ",");
  const note = (s) => (s >= 90 ? "Sehr gut" : s >= 80 ? "Gut" : s >= 70 ? "Befriedigend" : s >= 60 ? "Ausreichend" : "Ungenügend");

  function folienTag(t) {
    const s = el("span", { class: "tag", text: "K" + t.k + " Folie " + t.f });
    folienLink(s, t.k, t.f, mitBild);
    return s;
  }

  /* ---------- Aufgaben ---------- */
  function setze(id, p) {
    punkte[id] = p;
    zeigeErgebnis();
  }

  function teilBox(t, id, buchst) {
    const box = el("div", { class: "pk-teil" });
    box.appendChild(el("p", { class: "teil", html: `<strong>(${buchst})</strong> <span class="pkt">${pkt(t.p)}</span> ${t.frage}` }));
    if (t.svg) box.appendChild(el("div", { html: BILDER[t.svg]() }));
    box.appendChild(el("div", { class: "pk-feld" + (t.p > 5 || t.bild ? " gross" : ""), "aria-hidden": "true" }));
    const loes = el("div", { class: "pk-loes", hidden: true });
    loes.appendChild(el("div", { html: t.loes }));
    if (t.bild && mitBild) {
      const img = el("img", { class: "pk-folie", loading: "lazy", src: folienPfad(t.k, t.bild), alt: "Folie F" + t.bild + " als Lösungsskizze" });
      img.addEventListener("click", () => MV.lightbox(t.k, [t.bild], t.bild));
      loes.appendChild(img);
    }
    const sel = el("select", { "aria-label": "Erreichte Punkte" }, [el("option", { value: "", text: "–" })].concat(
      Array.from({ length: t.p * 2 + 1 }, (_, i) => el("option", { value: String(i / 2), text: zahl(i / 2) }))));
    sel.addEventListener("change", () => setze(id, sel.value === "" ? null : Number(sel.value)));
    loes.appendChild(el("div", { class: "pk-bewerten" }, [folienTag(t), el("label", {}, ["Meine Punkte ", sel, " von " + t.p])]));
    const b = el("button", { class: "btn small pk-knopf no-print", type: "button", text: "Lösung zeigen" });
    b.addEventListener("click", () => {
      loes.hidden = !loes.hidden;
      b.textContent = loes.hidden ? "Lösung zeigen" : "Lösung ausblenden";
    });
    box.appendChild(b);
    box.appendChild(loes);
    return box;
  }

  function mcBox(t, id, buchst) {
    const box = el("div", { class: "mc-block" });
    box.appendChild(el("p", { class: "teil", html: `<strong>(${buchst})</strong> <span class="pkt">${pkt(t.p)}</span> ${t.titel}` }));
    const lis = t.opts.map(([txt, ok]) => {
      const c = el("input", { type: "checkbox" });
      const u = el("span", { class: "urteil" });
      const li = el("li", {}, [el("label", {}, [c, el("span", { class: "aussage", html: txt }), u])]);
      return { li, c, u, ok: !!ok };
    });
    box.appendChild(el("ul", { class: "mc" }, lis.map((x) => x.li)));
    const erg = el("div", { class: "pk-loes", hidden: true });
    const b = el("button", { class: "btn small pk-knopf no-print", type: "button", text: "Auswerten" });
    box.auswerten = () => {
      if (!erg.hidden) return;
      const gut = lis.every((x) => x.c.checked === x.ok);
      lis.forEach((x) => {
        x.li.classList.add(x.ok ? "richtig" : "falsch");
        x.u.textContent = (x.ok ? "richtig" : "falsch") + (x.c.checked === x.ok ? " ✓" : " ✗");
        x.c.disabled = true;
      });
      erg.appendChild(el("p", { html: `<strong>${gut ? t.p : 0} von ${pkt(t.p)}.</strong> ${t.erkl}` }));
      erg.appendChild(folienTag(t));
      renderMath(erg);
      erg.hidden = false;
      b.hidden = true;
      setze(id, gut ? t.p : 0);
    };
    b.addEventListener("click", box.auswerten);
    box.appendChild(b);
    box.appendChild(erg);
    return box;
  }

  /* ---------- Ergebnis ---------- */
  function zeigeErgebnis() {
    const ziel = document.getElementById("pk-ergebnis");
    if (!ziel) return;
    const werte = Object.values(punkte).filter((x) => x !== null);
    const offen = ziel.anzahl - werte.length;
    const roh = werte.reduce((a, b) => a + b, 0), s = Math.floor(roh);
    ziel.innerHTML = "";
    ziel.appendChild(el("p", { html: `<strong>${zahl(roh)} von 100 Punkten</strong>${offen ? `, ${offen} ${offen === 1 ? "Teilaufgabe ist" : "Teilaufgaben sind"} noch nicht bewertet.` : `, abgerundet ${s}. Das ergibt <strong>${note(s)}</strong>.`}` }));
    if (!offen) {
      const b = Object.assign({}, stand().beste);
      if (!(b[ansicht] >= s)) { b[ansicht] = s; merke({ beste: b }); zeigeTabs(); }
    }
  }

  /* ---------- Klausurmodus ---------- */
  const leiste = el("div", { class: "pk-leiste no-print", hidden: true });
  document.body.appendChild(leiste);
  function tick() {
    const rest = Math.max(0, Math.round((lauf.ende - Date.now()) / 1000));
    leiste.querySelector(".pk-zeit").textContent = Math.floor(rest / 60) + ":" + String(rest % 60).padStart(2, "0");
    leiste.classList.toggle("knapp", rest <= 300);
    if (!rest) abgeben(true);
  }
  function starte(neu) {
    if (neu) {
      lauf = { code, ansicht, ende: Date.now() + DAUER * 1000 };
      merke({ lauf });
      baue();
    }
    document.body.classList.add("pk-laeuft");
    leiste.innerHTML = "";
    leiste.appendChild(el("span", { class: "pk-zeit", role: "timer" }));
    leiste.appendChild(el("span", { text: "2 Punkte pro Minute" }));
    leiste.appendChild(el("button", { class: "btn small primary", type: "button", text: "Abgeben", onclick: () => { if (window.confirm("Klausur abgeben und Lösungen zeigen?")) abgeben(false); } }));
    leiste.hidden = false;
    clearInterval(uhr);
    uhr = setInterval(tick, 1000);
    tick();
  }
  function beende() {
    clearInterval(uhr);
    lauf = null;
    merke({ lauf: null });
    leiste.hidden = true;
    document.body.classList.remove("pk-laeuft");
  }
  function alleZeigen() {
    host.querySelectorAll(".mc-block").forEach((b) => b.auswerten());
    host.querySelectorAll(".pk-teil").forEach((b) => { if (b.querySelector(".pk-loes").hidden) b.querySelector(".pk-knopf").click(); });
  }
  function abgeben(zeitAus) {
    beende();
    alleZeigen();
    const m = document.getElementById("pk-meldung");
    m.hidden = false;
    m.querySelector("p").textContent = (zeitAus ? "Die 50 Minuten sind um. " : "Abgegeben. ") + "Multiple Choice ist schon ausgewertet. Vergleiche jetzt jede Teilaufgabe mit der Lösung und trage deine Punkte ein. Unklare Antworten zählen wie in der echten Klausur mit den wenigsten Punkten.";
    m.scrollIntoView({ block: "center" });
  }

  /* ---------- Aufbau ---------- */
  const tabs = el("div", { class: "gruppen-tabs no-print", role: "tablist", "aria-label": "Prüfungsvariante" });
  const inhalt = el("div");
  host.appendChild(tabs);
  host.appendChild(inhalt);

  function zeigeTabs() {
    const b = stand().beste || {};
    tabs.innerHTML = "";
    GRUPPEN.concat("z").forEach((g) => tabs.appendChild(el("button", {
      type: "button", role: "tab", class: "gruppen-tab", "aria-selected": String(g === ansicht), onclick: () => wechsle(g),
      html: (g === "z" ? "Zufall" : "Gruppe " + g.toUpperCase()) + "<small>" + (g in b ? "bestes Ergebnis " + b[g] : g === "z" ? "aus A bis E gemischt" : "Übungsvariante") + "</small>"
    })));
  }

  function baue() {
    punkte = {};
    inhalt.innerHTML = "";
    const auf = [...code].map((g, i) => ({ g, a: P[g][i] }));
    inhalt.appendChild(el("div", { class: "pk-start no-print" }, [
      el("button", { class: "btn primary", type: "button", text: "Klausur starten, 50 Minuten", onclick: () => { starte(true); inhalt.scrollIntoView(); } }),
      ansicht === "z" ? el("button", { class: "btn", type: "button", text: "↻ Neu mischen", onclick: () => { zCode = zieh(); wechsle("z"); } }) : null,
      el("button", { class: "btn", type: "button", text: "Alle Lösungen zeigen", onclick: alleZeigen }),
      el("button", { class: "btn", type: "button", text: "Drucken", onclick: () => window.print() })
    ]));
    inhalt.appendChild(el("p", { class: "pk-druck", html: `<b>${name()}</b> · 50 Minuten · 100 Punkte` }));
    inhalt.appendChild(el("div", { class: "tabelle-scroll", html: `<table class="punkte"><thead><tr><th>Aufgabe</th>${auf.map((_, i) => `<th>${i + 1}</th>`).join("")}<th>Summe</th></tr></thead><tbody><tr><th>Punkte</th>${auf.map((x) => `<td>${summe(x.a)}</td>`).join("")}<td>${auf.reduce((s, x) => s + summe(x.a), 0)}</td></tr>${ansicht === "z" ? `<tr><th>Gruppe</th>${auf.map((x) => `<td>${x.g.toUpperCase()}</td>`).join("")}<td></td></tr>` : ""}</tbody></table>` }));
    inhalt.appendChild(el("div", { class: "box merk", id: "pk-meldung", hidden: true }, [el("div", { class: "box-title", text: "Auswertung" }), el("p")]));
    let anzahl = 0;
    auf.forEach((x, i) => {
      const s = el("section", { class: "aufgabe" }, [el("h2", { text: `${i + 1} · ${x.a.titel}` })]);
      if (ansicht === "z") s.firstChild.appendChild(el("span", { class: "herkunft", text: "aus Gruppe " + x.g.toUpperCase() }));
      if (x.a.mc) s.appendChild(el("p", { text: "Kreuzen Sie alle richtigen Aussagen an. Punkte gibt es nur, wenn alle richtigen und keine falschen angekreuzt sind." }));
      (x.a.teile || x.a.mc).forEach((t, j) => {
        const id = i + "-" + j;
        punkte[id] = null;
        anzahl++;
        s.appendChild((x.a.mc ? mcBox : teilBox)(t, id, String.fromCharCode(97 + j)));
      });
      inhalt.appendChild(s);
    });
    const erg = el("div", { id: "pk-ergebnis" });
    erg.anzahl = anzahl;
    inhalt.appendChild(el("section", { class: "aufgabe no-print" }, [el("h2", { text: "Ergebnis " + name() }), erg]));
    renderMath(inhalt);
    zeigeErgebnis();
  }

  function wechsle(g, c) {
    if (lauf && !window.confirm("Die laufende Klausur wird abgebrochen. Trotzdem wechseln?")) {
      history.replaceState(null, "", hashVon());
      return;
    }
    if (lauf) beende();
    ansicht = g;
    if (g === "z") zCode = c || zCode || zieh();
    code = g === "z" ? zCode : ganze(g);
    history.replaceState(null, "", hashVon());
    zeigeTabs();
    baue();
  }
  const hashVon = () => "#" + (ansicht === "z" ? "z-" + zCode : ansicht);
  function ausHash() {
    const m = location.hash.match(new RegExp("^#(?:([a-e])|z(?:-([a-e]{" + N + "}))?)$"));
    if (location.hash === hashVon()) return;
    wechsle(m ? m[1] || "z" : "a", m && m[2]);
  }

  window.addEventListener("hashchange", ausHash);
  const alt = stand().lauf;
  if (alt && alt.ende > Date.now() && new RegExp("^[a-e]{" + N + "}$").test(alt.code)) {
    // Laufende Klausur nach dem Neuladen fortsetzen
    ansicht = alt.ansicht;
    code = alt.code;
    if (ansicht === "z") zCode = code;
    history.replaceState(null, "", hashVon());
    zeigeTabs();
    baue();
    lauf = alt;
    starte(false);
  } else ausHash();
  MV.folienDa(1, (ok) => {
    if (!ok) return;
    mitBild = true;
    // Nur neu aufbauen, wenn noch nichts begonnen wurde
    if (!host.querySelector("input:checked") && Object.values(punkte).every((x) => x === null)) baue();
  });
})();
