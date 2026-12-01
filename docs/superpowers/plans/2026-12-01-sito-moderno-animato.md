# Sito moderno e animato — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [x]`) syntax for tracking.

**Goal:** Restyling moderno con animazioni del sito statico, senza build step.

**Architecture:** HTML statico per pagina + `style.css` unico + nuovo `script.js` condiviso. Animazioni in CSS guidate da classi aggiunte da IntersectionObserver.

**Tech Stack:** HTML/CSS/JS vanilla, font Poppins e Inter self-hosted (`fonts/`), icone Lucide come SVG inline. Nessuna libreria esterna.

**Spec:** `docs/superpowers/specs/2026-12-01-sito-moderno-animato-design.md`

## Global Constraints
- Nessun build step; solo CDN con versione esatta.
- Tutto lo stile in `style.css`; nessun `style=""` inline nuovo.
- Pagine: index, autolavaggio-tunnel, autolavaggio-portale, autolavaggio-piste, lavanderia, contatti restano file separati.
- `prefers-reduced-motion: reduce` → nessuna animazione, contenuto visibile.
- Contenuto senza JS: gli elementi `.reveal` devono restare visibili (classe `js` su `<html>` abilita l'animazione).

## Review Focus
- JS disabilitato o bloccato da Cookiebot → testo visibile, icone assenti ma layout integro.
- Mobile ≤ 850px: menu hamburger apre/chiude, sottomenu servizi visibile nel pannello.
- Desktop: sottomenu apribile sia con hover sia con click, si chiude cliccando fuori.
- Header fisso non copre il titolo delle pagine servizio.
- Contatore numeri parte una sola volta e termina al valore esatto.

---

### Task 1: script.js condiviso
**Files:** Create `script.js`; Modify tutte le 6 pagine (rimuovere script inline, aggiungere `<script src="script.js" defer>`).
- [x] Header `.scrolled` dopo 50px; hamburger con `aria-expanded`; sottomenu (fix `parent`); chiusura al click fuori.
- [x] Reveal: `.reveal` → `.visible` con stagger da `data-delay` (ms) o indice nel `.reveal-group`.
- [x] Counter: `[data-count]` anima da 0 al valore in 1.6s easeOutCubic, una volta.
- [x] Verifica: nessun errore in console su ogni pagina (headless Chrome).

### Task 2: style.css redesign
**Files:** Modify `style.css` (riscrittura con variabili `:root`).
- [x] Token: `--blue:#023e8a`, `--blue-dark:#012a5e`, `--blue-light:#d8e3fc`, `--yellow:#ffc300`.
- [x] Hero con gradiente, bolle animate, CTA; header glass; card servizi, stats, orari, feature list, contatti, footer.
- [x] Verifica: screenshot desktop 1440 e mobile 390 di ogni pagina.

### Task 3: markup pagine
**Files:** Modify le 6 pagine HTML.
- [x] Nuove classi, icone Lucide SVG inline, fix tag h1/h3, Cookiebot su tutte le pagine, Font Awesome rimosso.
- [x] Verifica: screenshot + `grep -c "fa-"` = 0.
