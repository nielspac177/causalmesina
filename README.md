# causalmesina

A practical guide to **propensity score matching** and **causal inference** for clinicians, written from a neurosurgical perspective. The site includes:

- **Long-form guide** — What is a propensity score, when to use PSM, a 7-step workflow, and three neurosurgical case studies.
- **Interactive DAG** — A Cytoscape-rendered causal diagram for the *coiling-vs-clipping* example, with one-click export to DAGitty syntax.
- **Covariate screening tool** — A 6-step decision flow that classifies each candidate variable (include / mediator / collider / instrument-like / use caution) and writes a Methods-section paragraph.
- **Code map** — A self-referential dependency dashboard for this site's own source.
- **Architecture PDF** — A LaTeX-typeset, line-by-line companion document (`docs/architecture/architecture.pdf`).

The site is built with **Astro 5**, **Tailwind CSS 4**, and **Cytoscape.js**, and deployed to GitHub Pages.

---

## Quick start

```bash
npm install
npm run dev       # local dev server
npm run build     # static build → dist/
npm run preview   # serve dist/
npm run pdf       # rebuild docs/architecture/architecture.pdf
```

The dev server runs at `http://localhost:4321/causalmesina`. The base path mirrors GitHub Pages.

---

## Project layout

```
causalmesina/
├── astro.config.mjs          # Astro + Tailwind v4 + MDX + KaTeX
├── package.json
├── tsconfig.json
├── src/
│   ├── layouts/Layout.astro      # Page shell (head, fonts, header, footer)
│   ├── components/
│   │   ├── Header.astro          # Top navigation
│   │   ├── Footer.astro
│   │   ├── Hero.astro            # Index hero with TOC
│   │   └── CodeTabs.astro        # Reusable multi-language code tabs
│   ├── pages/
│   │   ├── index.astro           # The long-form guide
│   │   ├── dag.astro             # Interactive DAG
│   │   ├── tool.astro            # Covariate screening tool
│   │   ├── code.astro            # Self-referential code map
│   │   └── references.astro
│   ├── styles/global.css         # Design tokens + academic prose
│   └── lib/scanSource.ts         # Build-time import scanner
├── scripts/
│   └── build-callgraph.mjs       # Standalone CLI → public/callgraph.json
├── docs/
│   └── architecture/architecture.tex   # LaTeX companion document
├── public/
│   └── favicon.svg
└── .github/workflows/deploy.yml  # GitHub Pages deployment
```

For a guided tour, build and read `docs/architecture/architecture.pdf` (run `npm run pdf` after the first install).

---

## Design

Clinical / academic minimalist:

- Navy `#1B365D` as the primary brand colour, against a cream `#FAF7F2` background.
- Source Serif 4 for headings, Inter for body text, JetBrains Mono for code.
- Three semantic colours: sage `#5C7C5A` (include), sienna `#B85C38` (exclude), gold `#B8860B` (accent / caution).
- Max content width 68 ch for long-form prose.

The design system lives in `src/styles/global.css` as a single `@theme { … }` block. Tailwind v4 reads it directly, so component-level styling can use any token (e.g. `bg-[var(--color-navy)]`) without a separate config file.

---

## Methodology

The guide draws from the foundational PSM literature (Rosenbaum & Rubin 1983, Austin 2009/2011), variable-selection guidance (Brookhart 2006, Myers 2011), DAG-based reasoning (Textor et al. 2016), and the neurosurgical evidence base (ISAT, PUFS, ISUIA, PHASES, ELAPSS). See `/references` for the full reading list.

This site is educational. It is not a substitute for biostatistical consultation.

---

## License

MIT.
