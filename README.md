# BREAKROOM — Digital stress relief

A playful, browser-based digital rage room. Switch environments, choose a tool, and break a small batch of furniture and props in each room. All four rooms use optimized photographic backgrounds; fragile items use custom visual assets and furniture props use dimensional vector art. Everything is fictional and resets automatically—no real people or objects are involved. The training dummy is an inanimate practice prop; the Sri Lankan rupee-inspired notes are clearly marked props, not reproductions of legal tender.

## Run locally

```sh
npm install
npm run dev
```

Vite prints a local URL. For a production build:

```sh
npm run build
npm run preview
```

The deployable site is generated in `dist/`. This is a static site and can be hosted free on GitHub Pages, Cloudflare Pages, Netlify, or Vercel; configure the build command as `npm run build` and output directory as `dist`. A GitHub Pages workflow is included for this repository and publishes updates from the active feature branch. No app backend or API is required. Google Fonts are an optional online font enhancement; system fonts remain available if offline.

## Controls

- The full-width controls now sit above the room scene; choose one of four rooms or select individual props.
- Free Play lets you break a small roomful at your own pace. Arcade Rush gives you 60 seconds and five active props, continuously replacing broken props until time runs out.
- Choose Fist, Hammer, Slice, or Bomb; keyboard shortcuts are 1–4. Bombs damage nearby targets together.
- Each prop takes repeated hits before it breaks; damage marks build with each impact. Slice by dragging across props. Arcade scores and personal best are shown in the HUD.
- Select a single prop such as Sri Lankan-inspired fictional notes to practice tearing it. Build combos for score multipliers.
- Sound is off by default; optional procedural impact, glass chime and paper-tear effects play when enabled.
- Reset clears the session score. The next target appears automatically.

## Project layout

- `index.html` — application shell and accessible page structure
- `src/main.js` — room selection, targets, pointer interactions, score, effects
- `src/style.css` — responsive visual design and room environments
