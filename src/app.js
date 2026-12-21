/* ==========================================================
   LOGICA.JS — SPA in Vanilla JS
   1) DATI (tutto il contenuto da personalizzare è qui)
   2) Utility  3) Pagine  4) Router  5) Interazioni
   ========================================================== */

/* ---------- 1) DATI ---------- */

const DATA = {
  nome: "Hargun Pal",
  ruolo: "Studentessa del 5° anno di Informatica",
  email: "st11237@iismarconipieralisi.it",    
  github: "https://github.com/st11237-code",   

  // ---- SEZIONI DEL MENU ----
  menu: [
    ["home", "Home"], ["chi-sono", "Chi sono & CV"], ["pcto", "PCTO"],
    ["erasmus", "Erasmus"], ["progetti", "Progetti & Extra"], ["hobby", "Hobby"], ["contatti", "Contatti"]
  ],

  // ---- SCHEDE (ognuna ha una pagina di dettaglio) ----
  items: {
    "pcto-bimind": {
      sezione: "pcto", cat: "pcto", titolo: "PCTO in Bimind", sotto: "Helpdesk · Software sanitario · Italia",
      cover: "img/logo_bimind.jpg",
      galleria: [],
      tag: ["Helpdesk", "Software sanitario", "Problem solving", "Team"],
      intro: "Il mio percorso per le competenze trasversali e l'orientamento si è svolto in Bimind, azienda che sviluppa e gestisce software per la sanità. Sono stata inserita nel reparto Helpdesk.",
      blocchi: [
        ["L'azienda", "Bimind è una realtà italiana che progetta software gestionali per strutture sanitarie. Il suo core business è fornire strumenti digitali affidabili a chi lavora ogni giorno con dati delicati e tempi stretti."],
        ["Le mie mansioni nell'helpdesk", "Ho affiancato il team nella gestione dei ticket di assistenza: lettura e classificazione delle richieste, prime verifiche sui problemi segnalati dagli utenti, ricerca di soluzioni nella documentazione interna e aggiornamento dello stato delle segnalazioni."],
        ["Dalla scuola al lavoro", "Ho ritrovato concetti studiati in classe: basi di dati, ragionamento logico per isolare un errore, reti e gestione dei sistemi. Vederli applicati a un caso reale ha dato loro un senso nuovo."],
        ["Confronto con il tutor", "Il tutor aziendale mi ha seguita con incontri periodici: mi ha spiegato come si priorizza una richiesta, come si comunica con un utente non tecnico e come si documenta una soluzione perché sia utile al resto del team."]
      ],
      punti: ["Gestione ticket e priorità", "Comunicazione chiara con utenti non tecnici", "Uso di strumenti di assistenza e documentazione", "Lavoro in team e rispetto delle scadenze"],
      imparato: {
        titolo: "Cosa ho imparato e cosa mi ha lasciato",
        testo: "Ho capito che dietro a ogni software c'è una persona che ha bisogno di aiuto, e che saper ascoltare è tecnica quanto saper programmare. Ho imparato a mantenere la calma sotto pressione, a spiegare in modo semplice e a chiedere aiuto al momento giusto. Mi ha lasciato la voglia di lavorare in un ambito in cui la tecnologia ha un impatto concreto sulle persone."
      }
    },
    "erasmus-dublino": {
      sezione: "erasmus", cat: "erasmus", titolo: "Erasmus a Dublino", sotto: "Addetta alle vendite · Irlanda",
      cover: "img/dublin.jpg",
      galleria: ["img/trinity.jpg", "img/howth.jpg", "img/temple_bar.jpg"],
      tag: ["Inglese B2", "Retail", "Autonomia", "Esperienza internazionale"],
      intro: "Ho trascorso il periodo Erasmus a Dublino, lavorando come addetta alle vendite in un negozio. Per la prima volta ho vissuto e lavorato in un contesto interamente in lingua inglese.",
      blocchi: [
        ["L'esperienza", "Un tirocinio all'estero in un negozio nel centro città, a contatto diretto con clienti locali e turisti, in un ambiente dinamico e multiculturale."],
        ["Le attività quotidiane", "Accoglienza e assistenza ai clienti, consigli sui prodotti, riordino e allestimento degli scaffali, uso della cassa, gestione dei resi e collaborazione con i colleghi per i turni."],
        ["La città", "Dublino mi ha insegnato a orientarmi in un posto nuovo, a organizzare il mio tempo tra lavoro e vita quotidiana e a confrontarmi con abitudini diverse dalle mie."]
      ],
      punti: ["Inglese B2 usato ogni giorno", "Relazione con il pubblico", "Gestione autonoma di tempi e spostamenti", "Adattamento a un contesto multiculturale"],
      imparato: {
        titolo: "Cosa ho imparato e cosa mi ha lasciato",
        testo: "Ho usato l'inglese B2 in situazioni vere, non da esercizio: capire accenti diversi, rispondere in fretta, risolvere un malinteso con un cliente. Ho imparato a essere autonoma, a gestire un'attività anche quando non è la mia preferita e a relazionarmi con persone molto diverse. Mi ha lasciato più sicurezza e la certezza di voler lavorare in un contesto internazionale."
      }
    },
    "armonie-digitali": {
      sezione: "progetti", cat: "corso", titolo: "Corso “Armonie Digitali”", sotto: "Progetti / Corsi · Tecnologia e creatività",
      cover: "img/musica.jpg",
      galleria: [],
      tag: ["Programmazione creativa", "Suono digitale", "Design", "Corso"],
      intro: "Un corso che unisce informatica e creatività, esplorando il rapporto tra codice, suono e immagine.",
      blocchi: [
        ["Cosa prevedeva il corso", "Lezioni e laboratori su come la tecnologia può generare e trasformare suoni e visualizzazioni, con un approccio pratico e creativo."],
        ["Cosa ho seguito", "Ho seguito gli incontri e realizzato un piccolo progetto in cui ho collegato un'idea musicale a una resa visiva, scrivendo codice e provando diverse soluzioni fino al risultato finale."]
      ],
      punti: ["Collegamento tra musica e informatica", "Sperimentazione e prove ripetute", "Presentazione del lavoro svolto"],
      imparato: {
        titolo: "Cosa ho imparato e cosa mi ha lasciato",
        testo: "Ho scoperto che la programmazione può essere un linguaggio espressivo, non solo uno strumento tecnico. Mi ha insegnato a sperimentare senza paura di sbagliare e a unire due passioni: la musica e l'informatica."
      }
    },
    "fai-fontedamo": {
      sezione: "progetti", cat: "extra", titolo: "Giornate FAI · Villa Fontedamo", sotto: "Attività extra · Cicerone",
      cover: "img/villa_fontedamo.jpg",
      galleria: ["img/villa_2.jpeg", "img/villa_3.jpeg"],
      tag: ["Cicerone", "Public speaking", "Storia dell'arte", "FAI"],
      intro: "Durante le Giornate FAI ho fatto da cicerone a Villa Fontedamo, accogliendo i visitatori e raccontando la storia e l'arte del luogo.",
      blocchi: [
        ["Il ruolo", "Accoglienza dei gruppi, spiegazione storico-artistica degli ambienti e risposta alle domande del pubblico, di età e interessi molto diversi."],
        ["La preparazione", "Studio di materiali storici e artistici sulla villa, stesura di un percorso di visita, prove di esposizione con i compagni e confronto con i referenti FAI."],
        ["Impressioni e criticità", "Molto positivi il contatto con le persone e la curiosità dei visitatori. Una criticità è stata gestire l'emozione nei primi gruppi e rispettare i tempi con molti visitatori: ho risolto con una scaletta più chiara e frasi più brevi."]
      ],
      punti: ["Esposizione orale davanti a un pubblico", "Sintesi di contenuti complessi", "Accoglienza e gestione dei gruppi", "Valorizzazione del patrimonio culturale"],
      imparato: {
        titolo: "Cosa ho imparato e cosa mi ha lasciato",
        testo: "Ho imparato a studiare un argomento a fondo e a renderlo comprensibile, adattando il linguaggio a chi ascolta. Parlare in pubblico è diventato più naturale. Mi ha lasciato il valore della cultura condivisa e più fiducia nelle mie capacità comunicative."
      }
    },
    "violino": {
      sezione: "hobby", cat: "hobby", titolo: "Il violino", sotto: "Hobby · Studio e costanza",
      cover: "img/violino.jpg",
      galleria: [],
      tag: ["Musica", "Disciplina", "Ascolto", "Espressività"],
      intro: "Ho suonato il violino per diversi anni: è stata la mia attività personale più importante e il mio modo di staccare dallo schermo.",
      blocchi: [
        ["La passione", "Il violino richiedeva studio quotidiano, pazienza e orecchio. Ogni brano parte da pochi minuti di esercizio e arriva, con il tempo, a un risultato che si può condividere."],
        ["Costanza e studio", "Scale, esercizi tecnici e repertorio, con obiettivi settimanali. Il progresso è lento e si vede solo se si è costanti."]
      ],
      punti: ["Studio regolare e obiettivi a breve termine", "Ascolto di sé e degli altri", "Esibizioni davanti a un pubblico", "Cura del dettaglio"],
      imparato: {
        titolo: "Cosa mi ha lasciato e come si collega al mio percorso",
        testo: "Disciplina: studiare ogni giorno è come fare debug, si migliora correggendo piccoli errori. Ascolto: nella musica d'insieme e nel lavoro di team ci si accorda con gli altri. Espressività: ogni brano ha un'interpretazione, come ogni soluzione tecnica ha il suo stile. Emozione: suonare davanti a un pubblico mi ha insegnato a gestire l'ansia, utile anche per l'esposizione orale dell'esame."
      }
    }
  },

  // ---- CHI SONO & CV ----
  chiSono: [
    "Sono una studentessa del 5° anno di Informatica, appassionata di tecnologia e di risoluzione dei problemi. In questi cinque anni ho costruito basi solide in sviluppo web, logica di programmazione, gestione di sistemi e dati e lavoro in team.",
    "Guardo al futuro con chiarezza: voglio proseguire gli studi all'università e costruire un percorso professionale che valorizzi quanto ho imparato, per arrivare a un lavoro che mi soddisfi e mi appassioni davvero."
  ],
  inglese: "Certificazione di Inglese · livello B2",
  formazione: [
    ["2022 – oggi", "Diploma in Informatica (5° anno)", "Istituto Tecnico · Indirizzo Informatica e Telecomunicazioni"],
    ["2024", "Certificazione Inglese B2", "Cambridge"]
  ],
  esperienze: [
    ["PCTO", "Bimind – Helpdesk", "Assistenza utenti su software sanitario"],
    ["Erasmus", "Dublino – Addetta alle vendite", "Relazione con il pubblico in lingua inglese"],
    ["Volontariato", "FAI – Cicerone a Villa Fontedamo", "Visite guidate storico-artistiche"]
  ],
  competenze: [["HTML / CSS", 90], ["JavaScript", 75], ["Basi di dati / SQL", 75], ["Programmazione (logica)", 80], ["Reti e sistemi", 70], ["Git", 65]],
  trasversali: ["Problem solving", "Lavoro in team", "Comunicazione", "Autonomia", "Gestione del tempo", "Public speaking"],
  lingue: [["Italiano", "Madrelingua"], ["Inglese", "B2 certificato"]]
};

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
        <a class="btn primary noprint" href="CV_Hargun_Pal_IT.pdf" target="_blank" rel="noopener">${ico("eye")} Visualizza CV</a></div>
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
// Navbar
$("#brandName").textContent = DATA.nome;
$("#navLinks").innerHTML = DATA.menu.map(m => `<a href="#${m[0]}" data-r="${m[0]}">${m[1]}</a>`).join("");
$("#footTxt").textContent = `© ${new Date().getFullYear()} ${DATA.nome} · Portfolio`;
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

window.addEventListener("hashchange", render);
render();
