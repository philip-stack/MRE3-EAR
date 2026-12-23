/* Folien erklärt: eine Folie pro Ansicht mit Bild, Erklärung und passenden Fragen */
(function () {
  "use strict";
  const { el, progress, renderMath, initReveals, KAPITEL, folienListe, folienPfad } = MV;

  const alle = (window.FOLIEN || []).slice().sort((a, b) => a.k - b.k || a.n - b.n);
  const fragen = window.FRAGEN || [];
  const host = document.getElementById("folien");
  const pid = (f) => "f" + f.k + "-" + f.n;
  const state = { k: 1, n: 0, stern: false, status: "alle", test: false };
  const bilder = {};

  const filterBox = el("div", { class: "filters no-print" });
  const stats = el("div", { class: "stats" });
  const chips = el("div", { class: "fo-chips no-print" });
  const karte = el("article", { class: "fo-karte" });
  [filterBox, stats, chips, karte].forEach((x) => host.appendChild(x));

  const kapSel = MV.select(filterBox, { label: "Kapitel", options: KAPITEL.map((c) => [String(c.k), "K" + c.k + " " + c.titel]), value: "1", onchange(v) { zeige(Number(v), 0); } });
  MV.select(filterBox, { label: "Status", options: [["alle", "Alle"], ["offen", "noch offen"], ["unklar", "unklar"]], value: "alle", onchange(v) { state.status = v; zeige(state.k, 0); } });
  MV.checkbox(filterBox, { label: "nur Prüfungsfolien ★", value: false, onchange(v) { state.stern = v; zeige(state.k, state.n); } });
  MV.checkbox(filterBox, { label: "Selbsttest, Erklärung verdecken", value: false, onchange(v) { state.test = v; render(); } });

  function liste(k) {
    return alle.filter((f) => {
      if (f.k !== k || (state.stern && !f.stern)) return false;
      const s = progress.get(pid(f));
      if (state.status === "offen") return s === null;
      if (state.status === "unklar") return s === 0;
      return true;
    });
  }

  // Zeigt die gewünschte Folie oder die nächste erklärte danach
  function zeige(k, n) {
    state.k = k;
    const l = liste(k);
    const f = l.find((x) => x.n >= n) || l[l.length - 1];
    state.n = f ? f.n : 0;
    kapSel.set(String(k));
    history.replaceState(null, "", "#k" + k + (f ? "-" + f.n : ""));
    render();
  }

  function nachbar(d) {
    const l = liste(state.k);
    const f = d > 0 ? l.find((x) => x.n > state.n) : l.slice().reverse().find((x) => x.n < state.n);
    if (f) return f;
    let i = KAPITEL.findIndex((c) => c.k === state.k) + d;
    for (; KAPITEL[i]; i += d) {
      const m = liste(KAPITEL[i].k);
      if (m.length) return d > 0 ? m[0] : m[m.length - 1];
    }
    return null;
  }
  function gehe(d) {
    const f = nachbar(d);
    if (!f) return;
    zeige(f.k, f.n);
    if (karte.getBoundingClientRect().top < 0) karte.scrollIntoView();
  }

  // Passende Fragen, engster Folienbezug zuerst. Überblicksfragen nur, wenn es sonst keine gibt.
  function passende(f) {
    const t = fragen.filter((q) => q.k === f.k && q.folie)
      .map((q) => ({ q, l: folienListe(q.folie) })).filter((x) => x.l.includes(f.n))
      .sort((a, b) => a.l.length - b.l.length);
    const eng = t.filter((x) => x.l.length <= 4);
    return (eng.length ? eng : t.slice(0, 2)).map((x) => x.q);
  }

  function frageBox(q) {
    const box = el("div", { class: "kurzfrage" }, [el("div", { class: "q", html: q.frage })]);
    if (Array.isArray(q.optionen)) box.appendChild(el("ul", {}, q.optionen.map((o) => el("li", { html: o }))));
    const loesung = Array.isArray(q.optionen)
      ? "<p><strong>Richtig:</strong></p><ul>" + [].concat(q.richtig).map((i) => "<li>" + q.optionen[i] + "</li>").join("") + "</ul>" : "";
    box.appendChild(el("div", { class: "reveal", "data-label": "Antwort zeigen", html: loesung + (q.antwort || "") }));
    return box;
  }

  function bildBox(f) {
    const platz = () => el("div", { class: "fo-platz" }, [
      el("strong", { text: "Folie F" + f.n }),
      el("span", { text: "Öffne Foliensatz " + f.k + " in deinem eigenen PDF auf Seite " + f.n + " und lies die Erklärung daneben." })
    ]);
    if (!bilder[f.k]) return platz();
    const img = el("img", { src: folienPfad(f.k, f.n), alt: "Folie F" + f.n + ", " + f.titel });
    const fig = el("figure", { class: "fo-bild", title: "Vergrößern" }, [img]);
    img.addEventListener("error", () => fig.replaceWith(platz()));
    fig.addEventListener("click", () => MV.lightbox(f.k, [f.n], f.n));
    return fig;
  }

  function renderChips() {
    chips.innerHTML = "";
    liste(state.k).forEach((f) => {
      const s = progress.get(pid(f));
      chips.appendChild(el("button", {
        class: "fo-chip" + (f.n === state.n ? " aktiv" : "") + (s === 2 ? " ok" : s === 0 ? " no" : ""),
        type: "button", title: f.titel, "aria-current": f.n === state.n ? "true" : null,
        text: "F" + f.n + (f.stern ? " ★" : ""), onclick: () => zeige(f.k, f.n)
      }));
    });
    const kap = alle.filter((f) => f.k === state.k);
    const n = (v) => kap.filter((f) => progress.get(pid(f)) === v).length;
    stats.textContent = `Kapitel ${state.k}: ${n(2)} von ${kap.length} Folien verstanden, ${n(0)} unklar.`;
  }

  function render() {
    renderChips();
    karte.innerHTML = "";
    const f = alle.find((x) => x.k === state.k && x.n === state.n);
    if (!f) {
      karte.appendChild(el("p", { text: "Keine Folien für diese Auswahl." }));
      return;
    }
    const kap = KAPITEL.find((c) => c.k === f.k);
    const s = progress.get(pid(f));
    const bewerte = (v) => {
      const ziel = nachbar(1);
      progress.set(pid(f), v);
      if (ziel) { zeige(ziel.k, ziel.n); if (karte.getBoundingClientRect().top < 0) karte.scrollIntoView(); } else render();
    };
    const knopf = (label, cls, fn, aus) => el("button", { class: "btn " + cls, type: "button", text: label, disabled: !!aus, onclick: fn });

    karte.appendChild(el("div", { class: "frage-meta" }, [
      el("span", { class: "tag", text: "K" + f.k }),
      el("span", { class: "tag typ", text: "Folie F" + f.n }),
      f.stern ? el("span", { class: "tag stern", text: "★ Prüfungsfolie" }) : null,
      s === 2 ? el("span", { class: "tag", text: "verstanden" }) : s === 0 ? el("span", { class: "tag", text: "unklar" }) : null
    ]));
    karte.appendChild(el("h2", { class: "fo-titel", text: f.titel }));

    const text = el("div", { class: "fo-text" }, [
      el("p", { class: "fo-kern", html: f.kern }),
      el("div", { html: f.erkl }),
      f.achtung ? el("div", { class: "box hinweis" }, [el("div", { class: "box-title", text: "Folie genau lesen" }), el("p", { html: f.achtung })]) : null,
      el("div", { class: "box merk" }, [el("div", { class: "box-title", text: "Das musst du können" }), el("ul", {}, f.merk.map((m) => el("li", { html: m })))]),
      el("p", {}, [el("a", { href: "skript/" + kap.datei + "#F" + f.n, text: "Im Skript nachlesen" })])
    ]);
    const rechts = el("div");
    if (state.test) {
      text.hidden = true;
      const auf = el("div", { class: "fo-test" }, [
        el("p", { text: "Erkläre die Folie zuerst laut oder auf Papier. Decke dann auf und vergleiche." }),
        knopf("Erklärung zeigen", "primary", () => { auf.remove(); text.hidden = false; })
      ]);
      rechts.appendChild(auf);
    }
    rechts.appendChild(text);
    karte.appendChild(el("div", { class: "fo-grid" }, [el("div", { class: "fo-links" }, bildBox(f)), rechts]));

    karte.appendChild(el("div", { class: "fo-aktionen no-print" }, [
      knopf("‹ Zurück", "", () => gehe(-1), !nachbar(-1)),
      knopf("? unklar, weiter", s === 0 ? "on-0" : "", () => bewerte(0)),
      knopf("✓ verstanden, weiter", s === 2 ? "on-2" : "", () => bewerte(2)),
      knopf("Weiter ›", "", () => gehe(1), !nachbar(1))
    ]));

    const q = passende(f);
    if (q.length) {
      karte.appendChild(el("h3", { text: "Passende Fragen" }));
      q.forEach((x) => karte.appendChild(frageBox(x)));
    }
    initReveals(karte);
    renderMath(karte);
  }

  function ausHash() {
    const m = location.hash.match(/^#k([1-8])(?:-(\d+))?$/);
    if (m && KAPITEL.some((c) => c.k === Number(m[1]))) zeige(Number(m[1]), Number(m[2] || 0));
    else zeige(state.k, state.n);
  }
  window.addEventListener("hashchange", ausHash);
  document.addEventListener("keydown", (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey || /^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName) || document.querySelector(".lightbox.open")) return;
    if (e.key === "ArrowLeft") gehe(-1);
    if (e.key === "ArrowRight") gehe(1);
  });

  KAPITEL.forEach((c) => MV.folienDa(c.k, (ok) => { bilder[c.k] = ok; if (ok && c.k === state.k) render(); }));
  ausHash();
})();
