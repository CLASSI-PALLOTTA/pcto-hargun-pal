/* ==========================================================
   APP.JS — SPA in Vanilla JS
   1) DATI (caricati da data/catalogo.json)  2) Utility
   3) Pagine  4) Router  5) Interazioni  6) Avvio
   Per modificare testi, schede e immagini NON serve toccare
   questo file: basta editare data/catalogo.json
   ========================================================== */

/* ---------- 1) DATI ---------- */
// Il contenuto del sito sta in data/catalogo.json (percorsi relativi a index.html)
let DATA = null;

/* ---------- 2) UTILITY ---------- */
const $ = (s, r = document) => r.querySelector(s);
const app = $("#app");
// Immagine con fallback SVG sfumato se l'URL non carica
const FALLBACK = "data:image/svg+xml;utf8," + encodeURIComponent(
  "<svg xmlns='http://www.w3.org/2000/svg' width='800' height='600' viewBox='0 0 4 3'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='#0f2547'/><stop offset='1' stop-color='#1d4ed8'/></linearGradient></defs><rect width='4' height='3' fill='url(#g)'/></svg>");
const esc = t => String(t).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const img = (src, alt, cls = "img") => `<img class="${cls}" src="${src}" alt="${esc(alt)}" loading="lazy" onerror="this.onerror=null;this.src='${FALLBACK}'">`;
const tags = a => `<div class="tags">${a.map(t => `<span class="tag">${t}</span>`).join("")}</div>`;
const ico = n => `<i data-lucide="${n}"></i>`;
const itemList = filtro => Object.entries(DATA.items).filter(([, v]) => filtro(v));
const getItem = id => Object.prototype.hasOwnProperty.call(DATA.items, id) ? DATA.items[id] : null;

function toast(msg) {
  const t = $("#toast"); t.textContent = msg; t.classList.add("show");
  clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove("show"), 2400);
}

/* ---------- 3) PAGINE ---------- */
const cardHTML = ([id, v]) => `
  <a class="card glass" href="#dettaglio/${id}">
    <div class="frame">${img(v.cover, "")}</div>
    <div class="body"><h3>${v.titolo}</h3><p>${v.sotto}</p>${tags(v.tag.slice(0, 3))}</div>
  </a>`;

const pages = {
  home() {
    const i = DATA.items;
    const cells = [
      ["dettaglio/pcto-bimind", "PCTO Bimind", "Helpdesk sanitario", i["pcto-bimind"].cover],
      ["dettaglio/erasmus-dublino", "Erasmus Dublino", "Esperienza all'estero", i["erasmus-dublino"].cover],
      ["progetti", "Progetti & Extra", "Armonie Digitali · FAI", i["fai-fontedamo"].cover],
      ["dettaglio/violino", "Violino", "La mia passione", i["violino"].cover]
    ];
    return `<div class="page">
      <section class="hero">
        <div>
          <p class="mono">Benvenuto nel mio portfolio</p>
          <h1>Ciao, sono ${DATA.nome}.</h1>
          <p class="lead">${DATA.ruolo}. Mi piace capire come funzionano le cose e trovare il modo di farle funzionare meglio. Qui raccolgo esperienze, progetti e passioni di cinque anni di studio.</p>
          <div class="actions">
            <a class="btn primary" href="#chi-sono">${ico("user")} Scopri chi sono</a>
            <a class="btn" href="#contatti">${ico("mail")} Contattami</a>
          </div>
        </div>
      </section>
      <h2>Esplora il portfolio</h2>
      <div class="bento">${cells.map(c => `
        <a class="cell" href="#${c[0]}">${img(c[3], "")}
          <div class="lbl"><b>${c[1]}</b><span>${c[2]}</span></div></a>`).join("")}
      </div></div>`;
  },

  "chi-sono"() {
    const d = DATA;
    return `<div class="page">
      <div class="about">
        <div><p class="mono">Chi sono</p><h1>${d.ruolo}</h1>
          ${d.chiSono.map(p => `<p class="lead" style="margin-top:1rem">${p}</p>`).join("")}
          <p style="margin-top:1.3rem"><span class="badge">${ico("award")} ${d.inglese}</span></p>
        </div>
      </div>
      <div class="cv-head"><h2>Curriculum Vitae</h2>
        <a class="btn primary noprint" href="${d.cv}" target="_blank" rel="noopener">${ico("eye")} Visualizza CV</a></div>
      <div id="cv">
        <p class="mono" style="margin-bottom:1rem">${d.nome} · ${d.email}</p>
        <div class="cv-grid">
          <section class="glass pad"><h3>Formazione</h3><ul class="tl">${d.formazione.map(f => `<li><b>${f[1]}</b><br>${f[0]} · ${f[2]}</li>`).join("")}</ul>
            <h3 style="margin-top:1.4rem">Esperienze</h3><ul class="tl">${d.esperienze.map(f => `<li><b>${f[1]}</b><br>${f[0]} · ${f[2]}</li>`).join("")}</ul></section>
          <section class="glass pad"><h3>Competenze tecniche</h3>
            ${d.competenze.map(c => `<div class="bar"><div class="top"><span>${c[0]}</span><span class="mono">${c[1]}%</span></div>
              <div class="track"><div class="fill" data-w="${c[1]}" style="--w:${c[1]}%"></div></div></div>`).join("")}
          </section>
          <section class="glass pad"><h3>Competenze trasversali</h3>${tags(d.trasversali)}</section>
          <section class="glass pad"><h3>Lingue</h3><ul class="tl">${d.lingue.map(l => `<li><b>${l[0]}</b> · ${l[1]}</li>`).join("")}</ul></section>
        </div></div></div>`;
  },

  pcto() { return listPage("PCTO", "Il mio percorso di alternanza scuola-lavoro in ambito sanitario.", v => v.sezione === "pcto"); },
  erasmus() { return listPage("Erasmus", "Un'esperienza di lavoro e di vita a Dublino.", v => v.sezione === "erasmus"); },
  hobby() { return listPage("Hobby & attività personali", "Ciò che faccio fuori dalla scuola e come mi ha formata.", v => v.sezione === "hobby"); },

  progetti() {
    return `<div class="page"><h1>Progetti & Attività Extra</h1>
      <p class="lead" style="margin-top:.8rem">Corsi seguiti e attività svolte oltre il percorso scolastico.</p>
      <div class="filters" role="group" aria-label="Filtra per categoria">
        <button class="chip on" type="button" aria-pressed="true" data-f="all">Tutti</button><button class="chip" type="button" aria-pressed="false" data-f="corso">Progetti / Corsi</button><button class="chip" type="button" aria-pressed="false" data-f="extra">Attività Extra / FAI</button></div>
      <div class="grid" id="projGrid">${itemList(v => v.sezione === "progetti").map(cardHTML).join("")}</div></div>`;
  },

  dettaglio(id) {
    const v = getItem(id);
    if (!v) return pages.notfound();
    return `<div class="page">
      <div class="detail-head">
        <div><p class="mono">${v.sotto}</p><h1>${v.titolo}</h1><p class="lead" style="margin-top:1rem">${v.intro}</p>${tags(v.tag)}</div>
        <div class="frame glass">${img(v.cover, v.titolo)}</div>
      </div>
      <div class="cols"><div>
        ${v.blocchi.map(b => `<section class="glass pad"><h3>${b[0]}</h3><p>${b[1]}</p></section>`).join("")}
        <section class="glass pad learn"><h3>${v.imparato.titolo}</h3><p>${v.imparato.testo}</p></section>
      </div><aside>
        <section class="glass pad"><h3>Punti chiave</h3><ul class="keys">${v.punti.map(p => `<li>${p}</li>`).join("")}</ul></section>
        <section class="glass pad"><h3>Galleria</h3><div class="gallery">
          ${[v.cover, ...v.galleria].map((g, n) => `<button type="button" data-lb="${n}" aria-label="Ingrandisci foto ${n + 1}">${img(g, "")}</button>`).join("")}
        </div></section>
      </aside></div></div>`;
  },

  contatti() {
    const d = DATA;
    return `<div class="page"><h1>Contatti</h1><p class="lead" style="margin-top:.8rem">Scrivimi per un confronto, un'opportunità o semplicemente per salutare.</p>
      <div class="contact">
        <section class="glass pad"><h3>Link diretti</h3><div class="links">
          <a href="mailto:${d.email}">${ico("mail")} ${d.email}</a>
          <a href="${d.github}" target="_blank" rel="noopener">${ico("github")} GitHub</a>
          <button type="button" id="copyMail">${ico("copy")} Copia email</button></div></section>
        <section class="glass pad"><h3>Scrivimi un messaggio</h3>
          <form id="form" novalidate>
            <div><label for="n">Nome</label><input id="n" autocomplete="name" aria-describedby="n-err"><div class="err" id="n-err" aria-live="polite"></div></div>
            <div><label for="e">Email</label><input id="e" type="email" autocomplete="email" aria-describedby="e-err"><div class="err" id="e-err" aria-live="polite"></div></div>
            <div><label for="m">Messaggio</label><textarea id="m" rows="5" aria-describedby="m-err"></textarea><div class="err" id="m-err" aria-live="polite"></div></div>
            <button class="btn primary" type="submit">${ico("send")} Invia messaggio</button>
          </form></section></div></div>`;
  },

  notfound() { return `<div class="page"><h1>Pagina non trovata</h1><p style="margin:1rem 0">Il link non porta a nessuna pagina.</p><a class="btn" href="#home">Vai alla Home</a></div>`; }
};

function listPage(titolo, testo, filtro) {
  return `<div class="page"><h1>${titolo}</h1><p class="lead" style="margin-top:.8rem">${testo}</p>
    <div class="grid">${itemList(filtro).map(cardHTML).join("")}</div></div>`;
}

/* ---------- 4) ROUTER (hash → pagina) ---------- */
let navCount = 0; // pagine viste: serve a sapere se "indietro" ha senso
function render() {
  const [route, arg] = (location.hash.slice(1) || "home").split("/");
  const known = route !== "notfound" && Object.prototype.hasOwnProperty.call(pages, route);
  const item = route === "dettaglio" ? getItem(arg) : null;
  const backBtn = route === "home" || !known ? ""
    : `<button class="btn back" type="button" data-back="home">← Torna indietro</button>`;
  closeLB();
  app.innerHTML = backBtn + (known ? pages[route] : pages.notfound)(arg);
  window.scrollTo({ top: 0, behavior: "instant" });
  if (navCount > 0) app.focus({ preventScroll: true }); // al primo caricamento non rubo il focus
  navCount++;
  // nav attiva (le pagine di dettaglio evidenziano la loro sezione)
  const sez = item ? item.sezione : route;
  document.querySelectorAll("#navLinks a").forEach(a => {
    const on = a.dataset.r === sez;
    a.classList.toggle("active", on);
    on ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current");
  });
  setMenu(false);
  const nomePagina = item ? item.titolo : (DATA.menu.find(m => m[0] === route) || ["", "Portfolio"])[1];
  document.title = `${DATA.nome} · ${nomePagina}`;
  if (window.lucide) lucide.createIcons();
  // barre animate
  requestAnimationFrame(() => setTimeout(() => document.querySelectorAll(".fill").forEach(f => f.style.width = f.dataset.w + "%"), 80));
  window.currentGallery = item ? [item.cover, ...item.galleria] : [];
}

/* ---------- 5) INTERAZIONI ---------- */
// Navbar (i link vengono creati da montaNavbar(), vedi 6) AVVIO)
const burger = $("#burger"), navEl = $("#navLinks");
function setMenu(open) {
  navEl.classList.toggle("open", open);
  burger.setAttribute("aria-expanded", open);
  burger.setAttribute("aria-label", open ? "Chiudi menu" : "Apri menu");
}
burger.onclick = () => setMenu(!navEl.classList.contains("open"));

// "Vai al contenuto": non può usare href="#app" perché il router lo leggerebbe come pagina
$(".skip").addEventListener("click", e => { e.preventDefault(); app.focus(); });

// Copia negli appunti (con alternativa se la Clipboard API non è disponibile, es. http o file://)
function copyText(t) {
  if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(t);
  return new Promise((ok, ko) => {
    const ta = document.createElement("textarea");
    ta.value = t; ta.style.cssText = "position:fixed;opacity:0";
    document.body.appendChild(ta); ta.select();
    let done = false;
    try { done = document.execCommand("copy"); } catch (_) {}
    ta.remove(); done ? ok() : ko();
  });
}

// Click delegati: indietro, filtri, galleria, copia email
document.addEventListener("click", e => {
  if (!e.target.closest(".nav")) setMenu(false);
  const bk = e.target.closest("[data-back]");
  if (bk) { location.hash = "home"; return; }
  const chip = e.target.closest("[data-f]");
  if (chip) {
    document.querySelectorAll(".chip").forEach(c => { const on = c === chip; c.classList.toggle("on", on); c.setAttribute("aria-pressed", on); });
    const f = chip.dataset.f;
    const list = itemList(v => v.sezione === "progetti" && (f === "all" || v.cat === f));
    $("#projGrid").innerHTML = list.map(cardHTML).join("") || `<p>Nessun elemento in questa categoria.</p>`;
    return;
  }
  const g = e.target.closest("[data-lb]");
  if (g) { openLB(+g.dataset.lb); return; }
  if (e.target.closest("#copyMail")) {
    copyText(DATA.email).then(() => toast("Email copiata negli appunti"), () => toast("Copia non riuscita: " + DATA.email));
  }
});

// Lightbox
const LB = $("#lightbox");
let lbI = 0, lastFocus = null;
function openLB(i) {
  lastFocus = document.activeElement; lbI = i; showLB();
  LB.hidden = false; document.body.style.overflow = "hidden"; $("#lbClose").focus();
}
function closeLB() {
  if (LB.hidden) return;
  LB.hidden = true; document.body.style.overflow = "";
  if (lastFocus && document.contains(lastFocus)) lastFocus.focus();
}
function showLB() {
  const g = window.currentGallery, im = $("#lbImg");
  im.onerror = () => { im.onerror = null; im.src = FALLBACK; };
  im.src = g[lbI]; im.alt = `Foto ${lbI + 1} di ${g.length}`;
}
function stepLB(d) { const n = window.currentGallery.length; lbI = (lbI + d + n) % n; showLB(); }
$("#lbClose").onclick = closeLB;
$("#lbPrev").onclick = () => stepLB(-1);
$("#lbNext").onclick = () => stepLB(1);
LB.addEventListener("click", e => { if (e.target === LB) closeLB(); });
let touchX = null; // swipe su touch
LB.addEventListener("touchstart", e => { touchX = e.touches[0].clientX; }, { passive: true });
LB.addEventListener("touchend", e => {
  if (touchX === null) return;
  const dx = e.changedTouches[0].clientX - touchX; touchX = null;
  if (Math.abs(dx) > 50) stepLB(dx < 0 ? 1 : -1);
});
document.addEventListener("keydown", e => {
  if (e.key === "Escape") setMenu(false);
  if (LB.hidden) return;
  if (e.key === "Escape") closeLB();
  if (e.key === "ArrowLeft") stepLB(-1);
  if (e.key === "ArrowRight") stepLB(1);
  if (e.key === "Tab") { // il focus resta dentro la lightbox
    const f = [$("#lbClose"), $("#lbPrev"), $("#lbNext")], i = f.indexOf(document.activeElement);
    e.preventDefault(); f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
  }
});

// Form contatti con validazione
const RULES = {
  n: [v => v.trim().length >= 2, "Inserisci il tuo nome (almeno 2 caratteri)."],
  e: [v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()), "Inserisci un indirizzo email valido, ad esempio nome@email.it."],
  m: [v => v.trim().length >= 10, "Scrivi un messaggio di almeno 10 caratteri."]
};
function setErr(f, msg) {
  f.classList.toggle("bad", !!msg); f.setAttribute("aria-invalid", !!msg);
  f.nextElementSibling.textContent = msg || "";
}
document.addEventListener("input", e => { if (RULES[e.target.id] && e.target.classList.contains("bad")) setErr(e.target, ""); });
document.addEventListener("submit", e => {
  if (e.target.id !== "form") return;
  e.preventDefault();
  let first = null;
  Object.entries(RULES).forEach(([id, [test, msg]]) => {
    const f = $("#" + id), good = test(f.value);
    setErr(f, good ? "" : msg);
    if (!good && !first) first = f;
  });
  if (first) { first.focus(); return; }
  // Apre il client di posta: sostituisci con un servizio (Formspree, EmailJS...) se vuoi invio diretto
  const body = encodeURIComponent(`${$("#m").value}\n\n${$("#n").value} (${$("#e").value})`);
  location.href = `mailto:${DATA.email}?subject=${encodeURIComponent("Messaggio dal portfolio")}&body=${body}`;
  // il testo resta nel form: se non si apre nessun programma di posta non si perde il messaggio
  toast("Messaggio pronto: invialo dal tuo programma di posta");
});


/* ---------- 6) AVVIO ---------- */
function montaNavbar() {
  $("#brandName").textContent = DATA.nome;
  $("#navLinks").innerHTML = DATA.menu.map(m => `<a href="#${m[0]}" data-r="${m[0]}">${m[1]}</a>`).join("");
  $("#footTxt").textContent = `© ${new Date().getFullYear()} ${DATA.nome} · Portfolio`;
}

fetch("data/catalogo.json")
  .then(r => { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); })
  .then(d => {
    DATA = d;
    montaNavbar();
    window.addEventListener("hashchange", render);
    render();
  })
  .catch(err => {
    console.error(err);
    app.innerHTML = `<div class="page"><h1>Contenuti non disponibili</h1>
      <p class="lead" style="margin-top:1rem">Non riesco a caricare <code>data/catalogo.json</code>.
      Se stai aprendo index.html con doppio clic, usa un server locale (ad esempio l'estensione Live Server di VS Code) oppure il link GitHub Pages.</p></div>`;
  });
