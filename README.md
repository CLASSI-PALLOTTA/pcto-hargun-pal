# Portfolio · Hargun Pal

Portfolio personale di una studentessa del 5° anno di Informatica (IIS Marconi Pieralisi, Jesi): esperienze PCTO ed Erasmus, progetti, attività extra, hobby, CV e contatti.

## Indice

1. [Il progetto](#1-il-progetto)
2. [Struttura di file e cartelle](#2-struttura-di-file-e-cartelle)
3. [Immagini](#3-immagini)
4. [Come si usa il sito](#4-come-si-usa-il-sito)
5. [index.html](#5-indexhtml)
6. [stile.css](#6-stilecss)
7. [logica.js](#7-logicajs)
8. [Come modificare il sito](#8-come-modificare-il-sito)
9. [Aprire il sito in locale](#9-aprire-il-sito-in-locale)
10. [Pubblicazione su GitHub Pages](#10-pubblicazione-su-github-pages)
11. [Problemi comuni](#11-problemi-comuni)

---

## 1. Il progetto

Il template del repository era già presente su GitHub, fornito dal professore. Partendo da quello è stato realizzato il portfolio personale.

Il sito è una **single page application** in HTML, CSS e JavaScript puro: nessun framework, nessuna installazione, nessun build.

### Cosa è stato fatto

- Sette sezioni: Home, Chi sono & CV, PCTO, Erasmus, Progetti & Extra, Hobby, Contatti.
- Cinque schede di dettaglio, ognuna con introduzione, approfondimenti, punti chiave, riflessione finale e galleria.
- Curriculum con formazione, esperienze, competenze tecniche (barre animate), competenze trasversali, lingue e PDF.
- Filtri per i progetti, galleria a schermo intero, modulo di contatto con controlli.
- Grafica scura con sfumature blu ed effetto "vetro", adattata a computer, tablet e telefono.
- Accessibilità da tastiera e versione di stampa del CV.

### Contenuti delle schede

| Scheda | Sezione | Di cosa parla |
|---|---|---|
| PCTO in Bimind | PCTO | Helpdesk per software sanitario: gestione dei ticket, confronto con il tutor |
| Erasmus a Dublino | Erasmus | Addetta alle vendite in un negozio, lavoro in inglese |
| Corso "Armonie Digitali" | Progetti (corso) | Rapporto tra codice, suono e immagine, con un piccolo progetto |
| Giornate FAI · Villa Fontedamo | Progetti (extra) | Attività di cicerone: preparazione, visite guidate, difficoltà affrontate |
| Il violino | Hobby | Studio, costanza e legame con il percorso scolastico |

### Tecnologie

HTML5 · CSS3 (variabili, grid, flexbox, glassmorphism) · JavaScript ES6+ · [Lucide Icons](https://lucide.dev) 0.469.0 (jsDelivr) · Google Fonts (Plus Jakarta Sans, JetBrains Mono) · GitHub Pages

Icone e font arrivano da internet. Se non sono raggiungibili, il sito funziona ma le icone non compaiono e vengono usati i font di sistema.

## 2. Struttura di file e cartelle

```text
.
├── assets/
│   └── CV_Hargun_Pal_IT.pdf     # curriculum scaricabile
├── css/
│   ├── variables.css            # colori, font, raggi, spaziature
│   └── layout.css               # struttura, griglie, componenti, responsive, stampa
├── data/
│   └── catalogo.json            # dati strutturati di schede e sezioni
├── docs/
│   └── verbali-di-riunione/
│       └── verbale-01.md        # documentazione delle riunioni
├── img/
│   ├── erasmus/                 # foto esperienza Erasmus
│   ├── hobby/                   # foto hobby
│   ├── pcto/                    # foto e logo PCTO
│   └── progetti/                # foto progetti e attività extra
├── src/
│   └── app.js                   # logica e funzionamento del sito
├── index.html                   # struttura fissa della pagina
└── README.md                    # documentazione del progetto
```

## 3. Immagini

Tutte le immagini stanno nella cartella `img/`.

| Scheda | Copertina (`cover`) | Altre foto (`galleria`) |
|---|---|---|
| PCTO Bimind | `img/pcto/logo_bimind.jpg` | nessuna |
| Erasmus a Dublino | `img/erasmus/dublin.jpg` | `trinity.jpg`, `howth.jpg`, `temple_bar.jpg` |
| Armonie Digitali | `img/progetti/musica.jpg` | nessuna |
| FAI Villa Fontedamo | `img/progetti/villa_fontedamo.jpg` | `villa_2.jpeg`, `villa_3.jpeg` |
| Violino | `img/hobby/violino.jpg` | nessuna |

La copertina compare nelle card, in alto nel dettaglio e come prima foto della galleria. La Home riusa le copertine. Se una foto non si carica, al suo posto appare un riquadro sfumato blu.

### Regole per i nomi

- Solo minuscole, numeri, trattino `-` o underscore `_`.
- Niente spazi, accenti o caratteri speciali (sbagliato: `foto vacanza è.JPG`; corretto: `foto_vacanza.jpg`).
- L'estensione deve essere identica a quella scritta nel codice (`.jpg` diverso da `.jpeg`).
- GitHub Pages distingue maiuscole e minuscole.

### Formato e peso consigliati

| Uso | Larghezza | Peso massimo | Formato |
|---|---|---|---|
| Copertine e galleria | 1200-1600 px | circa 300-500 KB | JPG o WebP |
| Loghi e grafiche semplici | 600-1000 px | 100 KB | PNG o JPG |

In ogni caso evitare file oltre 1 MB. Le card usano il rapporto 16:10 e ritagliano i bordi, quindi il soggetto va tenuto al centro. Per alleggerire una foto si può usare [squoosh.app](https://squoosh.app) (MozJPEG, qualità 75-80, larghezza 1600 px). `villa_fontedamo.jpg` (circa 950 KB) è la più pesante: conviene comprimerla.

### Privacy e diritti

- Non pubblicare foto di persone senza il loro consenso, soprattutto di minorenni.
- Usare foto proprie o con licenza libera (Unsplash, Pexels, Wikimedia), verificando che si possano riutilizzare.
- Il repository pubblico è visibile a tutti: non caricare documenti con dati sensibili. Il CV contiene data di nascita ed email: valutare se lasciarli.

## 4. Come si usa il sito

**Menu.** La barra in alto porta alle sezioni. Sotto i 1040 px di larghezza compare il pulsante del menu (tre linee).

| Voce | Cosa si trova |
|---|---|
| Home | Presentazione e quattro riquadri di accesso rapido |
| Chi sono & CV | Presentazione, formazione, esperienze, competenze, lingue, CV |
| PCTO | Esperienza in Bimind |
| Erasmus | Esperienza a Dublino |
| Progetti & Extra | Armonie Digitali e Giornate FAI |
| Hobby | Il violino |
| Contatti | Email, GitHub e modulo |

**Schede.** Cliccando una card si apre la pagina di dettaglio. **Torna indietro** riporta alla Home.

**Filtri.** In "Progetti & Extra": **Tutti**, **Progetti / Corsi**, **Attività Extra / FAI**.

**Galleria.** Cliccando una miniatura la foto si ingrandisce. Si scorre con le frecce sullo schermo o sulla tastiera, oppure con lo swipe; si chiude con il pulsante **X**, **Esc** o cliccando sullo sfondo.

**CV.** **Visualizza CV** apre il PDF in una nuova scheda, da cui si può scaricare. Con **Ctrl+P** dalla pagina "Chi sono & CV" si stampa il curriculum su fondo bianco.

**Contatti.** Si può cliccare sull'email, usare **Copia email** o compilare il modulo. Il modulo controlla i campi e apre il programma di posta con il messaggio pronto: il messaggio parte solo premendo *Invia* lì.

**Accessibilità.** Navigazione da tastiera (Tab, Invio, frecce, Esc), link "Vai al contenuto" al primo Tab, animazioni disattivate se il sistema ha "riduci movimento".

## 5. index.html

Contiene solo la struttura fissa. I testi del portfolio vengono inseriti da `logica.js`.

| Elemento | A cosa serve |
|---|---|
| `<head>` | Lingua italiana, titolo, descrizione, font, collegamento a `stile.css` |
| `.skip` | Link "Vai al contenuto" per chi usa la tastiera |
| `.bg-glow` | Aloni luminosi sullo sfondo |
| `<header id="nav">` | Nome (`#brandName`), pulsante menu (`#burger`), link (`#navLinks`) |
| `<main id="app">` | Area in cui viene mostrata la pagina corrente |
| `<noscript>` | Avviso se JavaScript è disattivato |
| `<footer>` | Anno e nome (`#footTxt`) |
| `#lightbox` | Finestra per le foto ingrandite |
| `#toast` | Piccoli messaggi di conferma |
| `<script>` | Carica Lucide e poi `logica.js` |

## 6. stile.css

| Blocco | Contenuto |
|---|---|
| `:root` | Colori (`--bg`, `--navy`, `--deep`, `--royal`, `--cyan`, `--txt`, `--txt2`, `--glass`, `--line`), font (`--f-main`, `--f-mono`), raggio (`--r`) |
| Base | Sfondo sfumato, titoli, link, immagini, contorno del focus |
| Navbar | Barra fissa in alto, voce attiva, pulsante del menu |
| Pagine | Larghezza massima e animazione di ingresso |
| Glass | Riquadri semitrasparenti (`.glass`) |
| Immagini | Ritaglio e zoom al passaggio del mouse |
| Bottoni / Tag | `.btn`, `.tag`, `.badge` |
| Home | Intestazione e griglia a riquadri (`.bento`) |
| Card griglia | Schede delle sezioni e filtri (`.chip`) |
| Dettaglio | Colonne, punti chiave, riflessione, galleria |
| CV | Linea del tempo e barre delle competenze |
| Contatti | Link, modulo, messaggi di errore |
| Lightbox / Toast / Footer | Foto ingrandite, notifiche, piè di pagina |
| Responsive | Adattamenti sotto 1040 px e 860 px, riduzione del movimento |
| Stampa | Solo CV, testo nero su bianco |

## 7. logica.js

Il file è diviso in: **dati**, **utility**, **pagine**, **router**, **interazioni** (l'ultima riga avvia il sito).

### Dati

Tutti i contenuti sono nell'oggetto `DATA`:

| Campo | Contenuto |
|---|---|
| `nome`, `ruolo`, `email`, `github` | Dati personali |
| `menu` | Voci della barra: `["indirizzo", "Etichetta"]` |
| `items` | Le schede |
| `chiSono` | Paragrafi di presentazione |
| `inglese` | Testo del badge della certificazione |
| `formazione`, `esperienze` | Righe `["periodo/tipo", "titolo", "dettaglio"]` |
| `competenze` | `["Nome", percentuale]` |
| `trasversali` | Elenco di etichette |
| `lingue` | `["Lingua", "Livello"]` |

### Utility

| Funzione | Cosa fa |
|---|---|
| `$` | Cerca un elemento nella pagina |
| `esc` | Rende sicuri i caratteri speciali in un testo |
| `img` | Crea un'immagine con caricamento ritardato e riserva (`FALLBACK`) |
| `tags` | Crea le etichette |
| `ico` | Inserisce un'icona Lucide |
| `itemList` | Filtra le schede |
| `getItem` | Trova una scheda dal suo `id` |
| `toast` | Mostra un messaggio temporaneo |

### Pagine

| Funzione | Cosa genera |
|---|---|
| `cardHTML` | Una card |
| `pages.home()` | Home con i riquadri |
| `pages["chi-sono"]()` | Presentazione e CV |
| `pages.pcto()`, `erasmus()`, `hobby()` | Elenchi di schede, tramite `listPage` |
| `pages.progetti()` | Elenco con filtri |
| `pages.dettaglio(id)` | Pagina di una scheda |
| `pages.contatti()` | Link e modulo |
| `pages.notfound()` | Pagina non trovata |

### Router

`render()` legge la parte dell'indirizzo dopo `#` e mostra la pagina corrispondente. Inoltre aggiunge il pulsante indietro, evidenzia la voce di menu, aggiorna il titolo, disegna le icone, anima le barre e prepara la galleria. Viene eseguita all'avvio e a ogni cambio di indirizzo (`hashchange`).

| Indirizzo | Pagina |
|---|---|
| `#home` | Home |
| `#chi-sono` | Chi sono & CV |
| `#pcto`, `#erasmus`, `#progetti`, `#hobby` | Elenchi di schede |
| `#contatti` | Contatti |
| `#dettaglio/<id>` | Dettaglio (`<id>` è la chiave in `items`) |

### Interazioni

| Funzione / parte | Cosa fa |
|---|---|
| `setMenu` | Apre e chiude il menu su schermi piccoli |
| `copyText` | Copia l'email, con un metodo alternativo se serve |
| Gestione dei click | Pulsante indietro, filtri, apertura foto, copia email |
| `openLB`, `closeLB` | Aprono e chiudono la foto ingrandita |
| `showLB`, `stepLB` | Mostrano la foto e passano alla precedente o successiva |
| Tastiera e touch | Frecce, Esc, Tab e swipe |
| `RULES`, `setErr` | Controllano il modulo: nome di almeno 2 caratteri, email valida, messaggio di almeno 10 |
| Invio del modulo | Prepara l'email con `mailto:` |

## 8. Come modificare il sito

| Cosa cambiare | Dove |
|---|---|
| Testi, email, GitHub, competenze | `DATA` in `logica.js` |
| Colori e font | `:root` in `stile.css` (un nuovo font va caricato anche in `index.html`) |
| Foto | Copiare il file in `img/` e scrivere il percorso in `cover` o `galleria` |
| CV | Sostituire il PDF mantenendo lo stesso nome (il nome è scritto in `pages["chi-sono"]`) |

**Nuova scheda:** copiare un blocco dentro `DATA.items`, cambiare `id` e testi. Compare da sola nella sua sezione.

```js
"id-scheda": {
  sezione: "progetti",        // pcto | erasmus | progetti | hobby
  cat: "extra",               // per i filtri: corso | extra (altrove uguale alla sezione)
  titolo: "Titolo",
  sotto: "Sottotitolo",
  cover: "img/foto.jpg",
  galleria: ["img/foto2.jpg"],
  tag: ["Tag1", "Tag2"],
  intro: "Frase introduttiva",
  blocchi: [["Titolo blocco", "Testo"]],
  punti: ["Punto chiave"],
  imparato: { titolo: "Cosa ho imparato", testo: "Riflessione" }
},
```

**Nuova voce di menu:** aggiungere `["nuova", "Nuova"]` a `DATA.menu` e una funzione `nuova()` in `pages`.

**Attenzione:** la Home usa direttamente gli id `pcto-bimind`, `erasmus-dublino`, `fai-fontedamo` e `violino`. Se si rinominano o si eliminano, va aggiornata anche `pages.home()`. Un errore di virgole o virgolette in `logica.js` blocca tutto il sito.

## 9. Aprire il sito in locale

Basta un doppio clic su `index.html`. In alternativa si può usare *Live Server* di VS Code, oppure `python -m http.server 8000` e aprire `http://localhost:8000`.

## 10. Pubblicazione su GitHub Pages

### Caricare i file

Se il repository esiste già (template del professore), caricare i file lì. Altrimenti: github.com > **New repository**, nome senza spazi, **Public** (necessario per Pages gratuito), senza "Add a README".

**Dal browser:** **Add file > Upload files** (in un repository vuoto: **uploading an existing file**), trascinare il *contenuto* della cartella del progetto mantenendo le sottocartelle, poi **Commit changes**. Se `.nojekyll` non viene caricato, crearlo con **Add file > Create new file** e lasciarlo vuoto.

**Con Git**, su un repository esistente:

```bash
git clone https://classi-pallotta.github.io/pcto-hargun-pal/
cd NOME-REPOSITORY
# copiare qui i file del progetto
git add .
git commit -m "Portfolio e documentazione"
git push
```

Su un repository nuovo e vuoto, dalla cartella del progetto:

```bash
git init
git add .
git commit -m "Primo commit: portfolio"
git branch -M main
git remote add origin https://classi-pallotta.github.io/pcto-hargun-pal/
git push -u origin main
```

### Attivare Pages

1. **Settings > Pages**
2. **Source: Deploy from a branch**
3. Branch **`main`**, cartella **`/ (root)`** > **Save**
4. Dopo 1-2 minuti compare il link del sito

Ogni modifica caricata su `main` viene ripubblicata in 1-2 minuti.

### Controlli finali

- [ ] Il link si apre e mostra lo stile blu
- [ ] Tutte e 7 le voci del menu funzionano
- [ ] Le foto si vedono in tutte le schede
- [ ] "Visualizza CV" apre il PDF
- [ ] Il sito funziona da telefono
- [ ] Il link del sito in questo README è quello vero

## 11. Problemi comuni

| Problema | Soluzione |
|---|---|
| Errore 404 | Controllare *Settings > Pages*, il branch e che `index.html` sia nella radice |
| Sito senza stile | Controllare che `stile.css` sia accanto a `index.html`, con lo stesso nome |
| Pagina vuota | Controllare che `logica.js` sia caricato e senza errori (console del browser, F12) |
| Immagini mancanti | Controllare la cartella `img/` e maiuscole/minuscole nei nomi |
| Icone mancanti | Controllare la connessione |
| Il modulo non apre la posta | Manca un programma di posta predefinito: usare **Copia email** |
| Modifiche non visibili | Attendere 1-2 minuti, poi **Ctrl+F5** |

---

[Verbale di riunione n. 01](docs/verbali-di-riunione/verbale-01.md)
