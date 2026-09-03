# Cinematic Web Experiences

A Next.js gallery for four self-contained browser experiences — an interactive film, a 3D
portfolio, a generative timeline tree and an AI console. Every frame in all four is generated
live from code: no video, no image assets, no 3D model files.

![Glorious Purpose](public/thumbs/glorious-purpose.jpg)

## The collection

| | Experience | What it is | Stack |
|---|---|---|---|
| 01 | **Glorious Purpose** | A 260-second interactive short film — a Temporal Loom spins and fails, timelines die, and a World Tree grows out of them | Three.js · GLSL · post-FX |
| 02 | **Infinity Portfolio** | A portfolio played as an Infinity Gauntlet — six shader gems on an orbit, each flying into a procedural gold gauntlet to reveal a facet; a Ram1 / Ram2 toggle swaps between two people's real résumé data | Three.js · GLSL · PMREM |
| 03 | **Timeline Tree** | A cosmic tree grown through seven stages from a single seed, scrubbable frame by frame | Three.js · GLSL |
| 04 | **JARVIS Interface** | An AI console that visualises its own thinking — core, neural web, search-and-zoom, HUD | Canvas 2D · Web Audio |

Each one lives in [`public/experiences/`](public/experiences) as a single HTML file. They have no
build step and no dependency on this app — open one straight from disk and it runs.

## Running it

```bash
npm install
npm run dev        # http://localhost:3000
```

```bash
npm run build      # static export into ./out
```

`next.config.ts` sets `output: "export"`, so the build produces a plain folder of files. Any
static host will serve it — Vercel, Netlify, GitHub Pages, or `npx serve out`.

`vercel.json` exists for one reason: Vercel's Next.js builder turns every `.html` file in the
export into an extensionless route, including the experiences copied verbatim out of `public/`.
That leaves them live at `/experiences/<slug>` but 404 at `/experiences/<slug>.html`, which is
the real filename every other host serves. The rewrite in there puts the `.html` path back, so
the single URL in `src/data/experiences.ts` works locally and in production alike.

## How it is put together

```
src/
├─ app/
│  ├─ page.tsx                    landing page — hero, gallery, craft notes
│  └─ experience/[slug]/page.tsx  full-screen viewer for one experience
├─ components/
│  ├─ ExperienceCard.tsx          gallery card
│  ├─ Viewer.tsx                  iframe stage with auto-hiding chrome
│  └─ Starfield.tsx               hero background
└─ data/experiences.ts            the one place titles, copy and controls live
```

Adding or editing an experience means dropping its HTML into `public/experiences/` and adding an
entry to `src/data/experiences.ts` — the card, the route and the viewer all read from there.

The app itself depends only on `next`, `react` and `react-dom`. Styling is plain CSS with CSS
Modules; there is no UI framework.

### Card artwork

The thumbnails in `public/thumbs/` are real frames, captured from the experiences by driving each
one to a chosen moment and screenshotting it:

```bash
npm run thumbs                    # all four
node tools/shoot-thumbs.js jarvis-ui
```

That script needs `playwright-core` and a Chromium binary, which it resolves from the environment
(`PW_DIR` and `CHROME` override the defaults). It is a maintenance tool — the generated JPEGs are
committed, so nothing about the build depends on it.

## Credits

Built by [Ramprasanth Sakthivel](https://github.com/Ramprasanth7119), 2026.
