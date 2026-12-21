# pcto-web-template
TEMPLATE
# Portfolio · Hargun Pal

Portfolio personale di una studentessa del 5° anno di Informatica (IIS Marconi Pieralisi, Jesi): esperienze PCTO ed Erasmus, progetti, attività extra, hobby, CV e contatti.

🔗 **Sito online:** `https://st11237-code.github.io/NOME-REPOSITORY/` *(sostituisci NOME-REPOSITORY con il nome del tuo repository)*

Il sito è una **single page application** in HTML, CSS e JavaScript puro: nessun framework, nessuna installazione, nessun build. Funziona direttamente su GitHub Pages.

## Struttura del repository

```
.
├── index.html                  ← pagina unica: carica CSS e JS, contiene navbar, footer, lightbox
├── README.md                   ← questo file
├── .nojekyll                   ← dice a GitHub Pages di pubblicare i file così come sono
│
├── css/
│   ├── variables.css           ← colori, font, raggio dei bordi
│   └── layout.css              ← struttura e stile di tutti i componenti (+ stampa del CV)
│
├── data/
│   └── catalogo.json           ← TUTTI i contenuti: testi, schede, competenze, percorsi immagini
│
├── src/
│   └── app.js                  ← logica: legge il JSON, genera le pagine, router, lightbox, form
│
├── img/                        ← immagini del sito, divise per sezione
│   ├── pcto/                   ← logo_bimind.jpg
│   ├── erasmus/                ← dublin.jpg, trinity.jpg, howth.jpg, temple_bar.jpg
│   ├── progetti/               ← musica.jpg, villa_fontedamo.jpg, villa_2.jpeg, villa_3.jpeg
│   └── hobby/                  ← violino.jpg
│
├── assets/
│   └── CV_Hargun_Pal_IT.pdf    ← file scaricabili (CV)
│
└── docs/                       ← documentazione del progetto
    ├── manuale-utente.md
    ├── manuale-tecnico.md
    ├── guida-immagini.md
    ├── guida-pubblicazione-github.md
    ├── immagini/               ← screenshot usati nei manuali
    └── verbali-di-riunione/
        └── verbale-01.md
```

## Cosa va in ogni cartella

| Cartella / file | Cosa metterci | Cosa NON metterci |
|---|---|---|
| `index.html` | Solo struttura fissa della pagina | Testi dei progetti (stanno nel JSON) |
| `css/variables.css` | Colori, font, variabili `--...` | Regole di layout |
| `css/layout.css` | Regole di layout e componenti | Colori scritti a mano: usa le variabili |
| `data/` | File `.json` con i contenuti | Codice |
| `src/` | File `.js` | Dati o testi lunghi |
| `img/<sezione>/` | Foto e loghi usati nelle schede | Immagini pesanti (oltre 1 MB) |
| `assets/` | PDF e file da scaricare | Immagini del sito |
| `docs/` | Manuali, verbali, screenshot | File che il sito usa per funzionare |

## Come aprire il sito in locale

Il sito legge `data/catalogo.json` con `fetch`, quindi **non si apre con doppio clic** su `index.html`. Serve un piccolo server locale:

- **VS Code:** installa l'estensione *Live Server*, poi clic destro su `index.html` → *Open with Live Server*.
- **Python:** `python -m http.server 8000` nella cartella del progetto, poi apri `http://localhost:8000`.

## Come modificare i contenuti

1. Testi, schede, competenze, email, link: modifica `data/catalogo.json`.
2. Colori e font: modifica `css/variables.css`.
3. Nuove immagini: copiale in `img/<sezione>/` e scrivi il percorso nel JSON.

Dettagli nel [manuale tecnico](docs/manuale-tecnico.md).

## Documentazione

- [Manuale utente](docs/manuale-utente.md): come si naviga il sito
- [Manuale tecnico](docs/manuale-tecnico.md): come è fatto e come si modifica
- [Guida alle immagini](docs/guida-immagini.md): formati, dimensioni, nomi
- [Guida alla pubblicazione](docs/guida-pubblicazione-github.md): da zero a sito online
- [Verbali di riunione](docs/verbali-di-riunione/verbale-01.md)

## Tecnologie

HTML5 · CSS3 (variabili, grid, flexbox, glassmorphism) · JavaScript ES6+ · [Lucide Icons](https://lucide.dev) · Google Fonts (Plus Jakarta Sans, JetBrains Mono) · GitHub Pages
