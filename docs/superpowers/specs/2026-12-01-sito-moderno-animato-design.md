# Sito più moderno e animato — design (breve)

## Intento
Rendere il sito vetrina (autolavaggio tunnel/portale/piste + lavanderia self-service) più moderno e accattivante, con animazioni, restando un sito statico su GitHub Pages.

## Vincoli (dall'utente)
- Hosting GitHub Pages: niente build step, solo librerie leggere via CDN.
- CSS separato in `style.css`.
- Pagine dei servizi separate come ora.
- Le icone possono essere sostituite.

## Approcci considerati
1. **Vanilla CSS + JS proprio + icone Lucide in SVG inline (scelto)** — zero dipendenze esterne, animazioni con IntersectionObserver e CSS, controllo totale.
2. AOS + GSAP — più effetti pronti ma ~70 KB di JS in più per un sito vetrina.
3. Framework CSS (Tailwind/Bootstrap) — richiederebbe di riscrivere tutto il markup e romperebbe il "CSS separato".

## Design
- Palette: blu marchio `#023e8a` + giallo del logo come accento; font Poppins (titoli) e Inter (testo) self-hosted in `fonts/` (niente richieste a Google, GDPR).
- Hero con bolle di schiuma animate in CSS, gradiente, CTA; divisori a onda SVG tra sezioni.
- Card servizi con hover (zoom immagine, sollevamento); numeri con conteggio animato; card orari con icone.
- Reveal allo scroll con stagger; rispetto di `prefers-reduced-motion`.
- Icone: Lucide come SVG inline al posto di Font Awesome ed emoji (Cookiebot in blocking mode "auto" potrebbe bloccare script da CDN prima del consenso).
- JS condiviso in `script.js` (scelta mia), che sostituisce lo script duplicato nelle 6 pagine.

## Correzioni incluse
- Errore JS `parent` non definito nel sottomenu.
- Tag `<h3>…</h1>` non corrispondenti; script fuori da `</html>`.
- Cookiebot presente anche su `contatti.html` (mappa Google).

## Lasciato al builder
Dettagli di spaziature, durate delle animazioni, testi alt.
