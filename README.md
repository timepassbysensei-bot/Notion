# Ravi Dey — "Genzway Kinetic" Portfolio

A premium, high-performance rebuild of the personal portfolio & interactive
web experience for **Ravi Dey** (aka *Sleep Sensei*). Bold, brutalist, clean
and highly kinetic — built with a modern, modular, production-ready stack.

## Stack

| Concern        | Choice                                    |
| -------------- | ----------------------------------------- |
| Framework      | React 18 + Vite                           |
| Styling        | Tailwind CSS (custom `Genzway Kinetic` theme) |
| Animation      | Framer Motion                             |
| Smooth scroll  | Lenis                                     |
| Email          | EmailJS (`@emailjs/browser`)              |
| AI chat        | Netlify Function + `@google/genai` (Gemini) |
| Fonts          | Clash Display + Neue Montreal (Fontshare), JetBrains Mono |

## Design system

- **Palette:** obsidian `#0a0a0a`, grainy off-white `#f4f4f0`, one aggressive
  accent — Electric Lime `#ccff00` (Vivid Orange `#ff4f00` used *very* sparingly).
- **Type:** massive brutalist display headings, clean sans body, mono captions.
- **Layout:** editorial grids, Bento boxes, sharp 1px borders, big section numbers.
- **Motion:** Lenis smooth scroll, mask-reveal headings, infinite marquees,
  colour-invert hovers, and a spring-physics inverse-colour custom cursor.

## Sections

`Loader → Hero → Skills → Journey (Bento) → Milestones → Favorites → Quiz →
Name Search → Anime Gallery → Shreyas AI → Contact → Footer`, plus global
Loading Screen, floating vinyl Audio Player, and layout-scaling Modals
(Quiz / Search / Anime).

## Getting started

```bash
npm install
cp .env.example .env      # fill in EmailJS + Gemini keys
npm run dev               # http://localhost:5173
```

### Build

```bash
npm run build             # → dist/
npm run preview
```

## Environment variables

See [`.env.example`](./.env.example). Frontend vars are prefixed `VITE_`;
the Gemini key is **server-only** and must never be prefixed with `VITE_`.

| Variable | Where | Purpose |
| --- | --- | --- |
| `VITE_EMAILJS_SERVICE_ID` / `_TEMPLATE_ID` / `_PUBLIC_KEY` | client | Contact form |
| `VITE_CHAT_ENDPOINT` | client | Shreyas AI endpoint (default Netlify path) |
| `VITE_AUDIO_SRC` | client | Audio player track URL |
| `GEMINI_API_KEY` | server | Google Gemini auth |
| `GEMINI_MODEL` | server | Model name (default `gemini-2.5-flash`) |

> **Model note:** the original brief referenced `gemini-3.5-flash`. That model
> name is not currently available on the public API, so the function defaults
> to `gemini-2.5-flash` and is fully configurable via `GEMINI_MODEL`.

## Deploy (Netlify)

`netlify.toml` is preconfigured: build `npm run build`, publish `dist`,
functions in `netlify/functions`. Set `GEMINI_API_KEY` (and optionally
`GEMINI_MODEL`) plus the `VITE_*` vars in the Netlify dashboard.

The Shreyas AI persona is an **independent AI built by Ravi Dey**, and the
system prompt firmly denies any LLM roots per the brief.

## Project structure

```
index.html
netlify/functions/chat.js     # Shreyas AI backend
src/
  main.jsx  App.jsx  index.css
  data/content.js             # single source of truth for all copy/data
  hooks/                      # lenis, scroll-lock, reduced-motion
  components/                 # loader, cursor, marquee, sections, modals…
```
