# Beon Animation Portfolio Site Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a 3-page portfolio website (Beranda, Brand, Dokumentasi) that shows off the 7 Beon animation styles. It is a static React site with heavy Framer Motion interaction, deployed to Vercel.

**Architecture:** Static SPA. Vite + React + TypeScript, with `react-router` for 3 routes and `AnimatePresence` page transitions. All content lives in typed data files (`src/data/*`) holding ID/EN strings. Videos are pre-encoded by an ffmpeg script into `public/videos/`. The pixel avatar is data (palette + rows) rendered as SVG.

**Tech Stack:** Vite, React 19, TypeScript, Tailwind CSS v4, `motion` (Framer Motion, `motion/react`), `react-router`, Vitest + Testing Library + jsdom, ffmpeg, `sharp` (dev only, avatar conversion), Vercel.

**Spec:** `docs/superpowers/specs/2026-12-14-beon-portfolio-site-design.md`

## Global Constraints

- Never write to anything under `/Users/qaesyaar/Documents/Beon Animation`. Read and copy only.
- 3 routes only: `/` (Beranda), `/brand`, `/dokumentasi`. Keep copy minimal and limited to the main points.
- Two languages: ID and EN. Default is `id`. The choice persists in `localStorage` key `lang`. Every user-visible string exists in both languages.
- Token copy: 3D Ricks Clip `15–20%`, the other 6 styles `8–12%`. Footnote: "perkiraan, kuota 5 jam Claude Pro" / "estimate, Claude Pro 5-hour quota".
- Render copy is the same for all styles: "8–10 menit di MacBook Pro M1 Pro punya Qaysar" / "8–10 min on Qaysar's MacBook Pro M1 Pro". The tone is playful.
- Full videos: no watermark, `preload="none"`, loaded only when the detail opens. Loops: `autoplay muted loop playsinline`.
- Navbar has a GitHub icon link to `https://github.com/Qaysaraeel/beon-animation`. The repo stays private, so that link is accepted as broken for the public.
- `prefers-reduced-motion`: no floating, orbiting or swaying. Cards sit still in their slots.
- Neutral visual frame. Palette, fonts and spacing come from the `ui-ux-pro-max` skill. Motion patterns come from the `framer-motion` skill.
- Hosting: Vercel Hobby on the default `*.vercel.app` domain, with one OG image for the whole site.

## Review Focus

1. Deep link or refresh on `/brand` or `/dokumentasi` on Vercel → the page loads and does not 404. Test is in Task 8.
2. Close the detail or open a different style → the previous full video pauses, so two audio tracks never play at once. Test is in Task 5.
3. Drag a brand card on the clothesline → the drag does not also open the detail. Only a tap or click opens it. Test is in Task 6.
4. Tap a moving card on a phone or touchscreen → the detail opens. Loops autoplay on iOS (`muted playsinline`). Checked in the browser in Task 8.
5. Switch language while a detail dialog is open → the dialog text switches and the dialog stays open. Test is in Task 5.

---

## File map

```
package.json, vite.config.ts, vercel.json, index.html
scripts/encode-videos.sh          ffmpeg: source mp4 → loop/full/poster
scripts/pixelate-avatar.mjs       sharp: avatar-ref.webp → src/avatar/avatarData.ts
assets-src/avatar-ref.webp        (exists) avatar reference
public/videos/<id>-{loop,full}.mp4, public/videos/<id>-poster.jpg
public/brand/<brandId>.svg, public/og.png
src/main.tsx, src/App.tsx         router + AnimatePresence
src/index.css                     Tailwind + @theme tokens
src/i18n/lang.tsx                 LangProvider, useLang
src/i18n/ui.ts                    UI strings
src/data/types.ts, styles.ts, brands.ts, docs.ts
src/components/Navbar.tsx, Dialog.tsx, PageTransition.tsx
src/avatar/avatarData.ts, PixelAvatar.tsx
src/pages/Home.tsx, home/FloatingCards.tsx, home/StyleDetail.tsx, home/HeroText.tsx, home/Loader.tsx
src/pages/Brand.tsx, brand/Clothesline.tsx, brand/BrandDetail.tsx
src/pages/Docs.tsx, docs/Stepper.tsx, docs/StageTimeline.tsx, docs/CopyButton.tsx
src/**/*.test.tsx                 next to the file under test
```

## Shared interfaces (src/data/types.ts, src/i18n/lang.tsx)

```ts
export type Lang = 'id' | 'en';
export type I18n = Record<Lang, string>;

export type StyleId = '3d-ricks-clip' | 'flat-hud-explainer' | 'cut-paper-collage'
  | 'pop-comic-page' | 'blueprint-simulator' | 'pixel-rpg-quest' | 'ricks-stickman';
export interface StyleItem {
  id: StyleId; no: number; name: string; group: '2D' | '3D';
  tokenPct: [number, number];          // [15,20] or [8,12]
  tagline: I18n;                       // one line, from docs/STYLES.md
  loopSrc: string; fullSrc: string; poster: string;   // '/videos/<id>-loop.mp4' etc.
}

export type BrandId = 'jh' | 'mebiso' | 'ngalup';
export interface BrandItem {
  id: BrandId; name: string; logo: string;            // '/brand/<id>.svg'
  palette: { name: string; hex: string }[];
  about: I18n; talent: I18n; rules: I18n[];           // rules length 2–3
}

export interface DocStep { no: 1 | 2 | 3 | 4; title: I18n; body: I18n;
  example?: { kind: 'folder' | 'command'; text: string } }
export interface Stage { no: 0 | 1 | 2 | 3 | 4 | 5; name: I18n; claudeSends: I18n; youReply: I18n }

// lang.tsx
export function LangProvider(props: { children: React.ReactNode }): JSX.Element;
export function useLang(): { lang: Lang; setLang(l: Lang): void; t(s: I18n): string };
```

---

### Task 1: Scaffold, theme, i18n, navbar shell

**Files:**
- Create: Vite project files, `src/index.css`, `src/i18n/lang.tsx`, `src/i18n/ui.ts`, `src/components/Navbar.tsx`, `src/components/PageTransition.tsx`, `src/App.tsx`, placeholder `src/pages/{Home,Brand,Docs}.tsx`, `src/data/types.ts`
- Test: `src/i18n/lang.test.tsx`, `src/components/Navbar.test.tsx`

**Interfaces:**
- Produces: `LangProvider`, `useLang`, all types above, `ui` (a `Record<string, I18n>`), `<Navbar/>`, `<PageTransition>{children}</PageTransition>`

- [ ] **Step 1:** In the site root, run `git init` and `npm create vite@latest . -- --template react-ts`. Install `motion react-router` and the dev deps `tailwindcss @tailwindcss/vite vitest @testing-library/react @testing-library/user-event @testing-library/jest-dom jsdom`. Add `"test": "vitest run"` and a vitest `environment: 'jsdom'` setup. Add `.gitignore` entries for `node_modules dist`.
- [ ] **Step 2:** Invoke the `ui-ux-pro-max` skill with the query "minimal neutral creative portfolio, soft sky gradient, playful". Write the chosen tokens (colors, font pair, radius, shadow) into `@theme` in `src/index.css`, and load the fonts in `index.html`.
- [ ] **Step 3: Write failing tests**

```tsx
// lang.test.tsx
test('default lang is id', ...)            // render consumer → t({id:'Halo',en:'Hello'}) === 'Halo'
test('setLang persists to localStorage', ...) // setLang('en') → localStorage.getItem('lang') === 'en'
test('reads saved lang on mount', ...)     // localStorage 'lang'='en' before render → 'Hello'
// Navbar.test.tsx
test('has 3 page links', ...)              // hrefs '/', '/brand', '/dokumentasi'
test('github link', ...)                   // href 'https://github.com/Qaysaraeel/beon-animation', target _blank, rel noopener
test('lang toggle switches labels', ...)   // click toggle → link text changes ID→EN
```

- [ ] **Step 4:** Run `npm test`. Expected: FAIL.
- [ ] **Step 5:** Implement `LangProvider`/`useLang`. `t` falls back to `id` when a string is empty. Implement the Navbar as pills with an active-route indicator (motion `layoutId="nav-pill"`), the GitHub icon, and an ID/EN toggle. In `App.tsx`, wrap `<Routes location={location} key={location.pathname}>` in `<AnimatePresence mode="wait">`, with each page inside `PageTransition` (fade + slight y, using the `framer-motion` skill pattern).
- [ ] **Step 6:** Run `npm test`. Expected: PASS. Run `npm run build` and confirm it succeeds.
- [ ] **Step 7:** Commit `feat: scaffold site shell, theme, i18n, navbar`.

### Task 2: Video encoding pipeline

**Files:**
- Create: `scripts/encode-videos.sh`, outputs in `public/videos/`

**Interfaces:**
- Produces: for each `StyleId`, the files `/videos/<id>-loop.mp4`, `/videos/<id>-full.mp4`, `/videos/<id>-poster.jpg`

- [ ] **Step 1:** Write `scripts/encode-videos.sh`. `SRC="/Users/qaesyaar/Documents/Beon Animation/contoh-style"` is read-only. It maps ids to sources as listed in spec section 5.1, using `Practiclass-Final-9x16.mp4` for `ricks-stickman`. For each video it produces:
  - loop: `-ss 8 -t 6 -an -vf scale=360:-2 -c:v libx264 -crf 30 -preset slow -movflags +faststart`
  - full: `-vf scale=720:-2 -c:v libx264 -crf 26 -c:a aac -b:a 128k -movflags +faststart`
  - poster: `-ss 8 -frames:v 1 -vf scale=360:-2 -q:v 4`
  
  Use `set -euo pipefail` and quote every path.
- [ ] **Step 2:** Run `bash scripts/encode-videos.sh`, then `du -sh public/videos` and `ls public/videos | wc -l`. Expected: 21 files. Each loop ≤ 1.5 MB, each full ≤ 12 MB, total ≤ 90 MB. If a full is over budget, raise its crf by 2 and re-run that file.
- [ ] **Step 3:** Watch each loop. If the 8–14 s window looks bad (a blank or transition frame), change that style's start time in the script and re-run.
- [ ] **Step 4:** Run `git status` and confirm that no path under `Beon Animation` is listed. Commit `feat: add encoded style videos`.

### Task 3: Content data

**Files:**
- Create: `src/data/styles.ts`, `src/data/brands.ts`, `src/data/docs.ts`, `public/brand/{jh,mebiso,ngalup}.svg` (copied from `JH/brand/logo jagoan hosting.svg`, `MB/brand/logo mebiso.svg`, `NG/brand/logo ngalup.svg`)
- Test: `src/data/data.test.ts`

**Interfaces:**
- Produces: `styles: StyleItem[]` (7, ordered 01→07), `brands: BrandItem[]` (3), `docSteps: DocStep[]` (4), `stages: Stage[]` (6)

- [ ] **Step 1: Write failing tests**

```ts
test('7 styles in order', () => expect(styles.map(s=>s.no)).toEqual([1,2,3,4,5,6,7]));
test('token ranges', () => { expect(byId('3d-ricks-clip').tokenPct).toEqual([15,20]);
  styles.filter(s=>s.id!=='3d-ricks-clip').forEach(s=>expect(s.tokenPct).toEqual([8,12])); });
test('only 3d-ricks-clip is 3D', ...);
test('every I18n has non-empty id and en', ...);   // walk all data recursively
test('every asset path exists in public/', ...);   // fs.existsSync('public'+path)
test('brand rules length 2-3, palette hex valid', ...); // /^#[0-9a-f]{6}$/i
test('4 doc steps, 6 stages 0..5', ...);
```

- [ ] **Step 2:** Run `npm test src/data`. Expected: FAIL.
- [ ] **Step 3:** Fill in the data. Each tagline is one line from `Beon Animation/docs/STYLES.md`. Brand fields come from `.claude/skills/beon-brand-*/SKILL.md`: palette swatches, talent, 2–3 rules, and an about line. `docSteps` and `stages` come from `docs/PANDUAN.md` sections 1–4, and stage text comes from its table. Example command: `Eksekusi folder \`JH/REELS-IG/[REELS-IG - 7 Des] Website Skala Besar - Online Editing\`, style pixel RPG.` Write the EN translations yourself and keep them short.
- [ ] **Step 4:** Run `npm test`. Expected: PASS.
- [ ] **Step 5:** Commit `feat: add style, brand and docs content`.
- [ ] **Step 6: User checkpoint.** Show the user the brand rules and swatches and the ID/EN copy as a short list. Apply their edits before continuing.

### Task 4: Pixel avatar from reference

**Files:**
- Create: `scripts/pixelate-avatar.mjs`, `src/avatar/avatarData.ts`, `src/avatar/PixelAvatar.tsx`
- Test: `src/avatar/PixelAvatar.test.tsx`

**Interfaces:**
- Produces: `avatarData: { palette: string[]; rows: string[]; eyeCells: [number, number][]; blinkRows: Record<number,string> }`. Each palette char is a single character and `.` means transparent. Also `<PixelAvatar size={number} lookX={-1|0|1} blinking={boolean} />`.

- [ ] **Step 1:** `npm i -D sharp`. Write `scripts/pixelate-avatar.mjs`:
  - Load `assets-src/avatar-ref.webp` and trim the white margin.
  - Estimate the cell size from the run lengths of the black outline (expect about 40–48 columns).
  - Sample the median color of each cell's center 50%.
  - Treat near-white as transparent.
  - Quantize to ≤12 colors with k-means.
  - Write `src/avatar/avatarData.ts`.
- [ ] **Step 2:** Run `node scripts/pixelate-avatar.mjs`. Render the data to a PNG preview at 10×: add a `--preview out.png` flag that writes to the scratchpad. Compare it side by side with the reference. Fix stray cells by hand-editing `rows`, focusing on the outline, eyes, nose dot, blush and ears. Then define `eyeCells` and `blinkRows`. A blink replaces the eye rows with a 1-cell dark line.
- [ ] **Step 3: Write failing tests**

```tsx
test('all rows same width', ...);
test('every char is "." or a palette index', ...);
test('renders one rect per non-transparent cell', ...); // container.querySelectorAll('rect').length === count
test('svg has shape-rendering crispEdges and role img with aria-label', ...);
test('blinking swaps eye rows', ...);   // eye cell fill changes when blinking
test('lookX=1 shifts pupils 1 cell right', ...);
```

- [ ] **Step 4:** Implement `PixelAvatar`. Merge horizontal runs of the same color into one `<rect>` per run, and adjust the rect-count test to count runs. The component drives a random blink every 3–6 s and gets `lookX` from the pointer position relative to the avatar. Hair sways 1px via a motion `y` loop on the hair rows group. Under reduced motion it does not sway and keeps the blink. Run `npm test`. Expected: PASS.
- [ ] **Step 5:** Commit `feat: pixel avatar converted from reference`.
- [ ] **Step 6: User checkpoint.** Send the user the 10× preview next to the reference and wait for their OK. Their edits go into `rows`.

### Task 5: Beranda (floating cards, hero, style detail)

**Files:**
- Create: `src/pages/Home.tsx`, `src/pages/home/{FloatingCards,StyleDetail,HeroText,Loader}.tsx`, `src/components/Dialog.tsx`
- Test: `src/pages/Home.test.tsx`, `src/components/Dialog.test.tsx`

**Interfaces:**
- Consumes: `styles`, `PixelAvatar`, `useLang`, `ui`
- Produces: `<Dialog open onClose labelledBy>{children}</Dialog>`. Dialog behavior: focus trap, Esc closes, backdrop click closes, focus returns to the trigger, body scroll locked. Task 6 reuses it.

- [ ] **Step 1: Write failing tests**

```tsx
test('renders 7 cards with poster and loop video muted/playsInline/loop', ...);
test('click 3D card opens dialog with name, "15–20%", render text, footnote', ...);
test('click HUD card shows "8–12%"', ...);
test('full video has preload="none" and controls', ...);
test('Esc closes dialog; focus returns to card', ...);
test('opening another style pauses the previous full video', ...); // spy HTMLMediaElement.prototype.pause
test('closing dialog pauses full video', ...);
test('switching lang while open keeps dialog open and changes text', ...);
test('reduced motion: cards have data-static="true"', ...); // mock matchMedia
```

- [ ] **Step 2:** Run `npm test src/pages/Home`. Expected: FAIL.
- [ ] **Step 3:** Implement. Use the `framer-motion` skill patterns.
  - **Layout.** `FloatingCards` uses fixed anchor slots, as 7 percentage positions around the center. Desktop (≥1024 px) drifts each card ±12 px on a slow random loop. Below 1024 px the cards are ±64–72 px wide and orbit the avatar on one rotating ring.
  - **Hero area.** Cards never cover the hero box: the slots sit outside it.
  - **Shared transition.** Each card has `layoutId={\`card-${id}\`}`. `StyleDetail` uses the same `layoutId`, so the card grows into the dialog.
  - **Loop playback.** An IntersectionObserver plus `visibilitychange` pause off-screen loops.
  - **Hero text.** `HeroText` types out and cycles 2–3 short lines from `ui`. It sits beside a speech bubble over the avatar.
  - **Loader.** It counts 0→100% while the posters load, then fades out.
- [ ] **Step 4:** Run `npm test`. Expected: PASS. Then run `npm run dev` and check in the browser pane at desktop and at the mobile preset. Cards float or orbit, a click opens the detail, and audio plays only in the detail.
- [ ] **Step 5:** Commit `feat: home page with floating style cards and detail`.

### Task 6: Brand page (clothesline)

**Files:**
- Create: `src/pages/Brand.tsx`, `src/pages/brand/{Clothesline,BrandDetail}.tsx`
- Test: `src/pages/Brand.test.tsx`

**Interfaces:**
- Consumes: `brands`, `Dialog`, `useLang`

- [ ] **Step 1: Write failing tests**

```tsx
test('renders rope and 3 hanging cards with logos', ...);
test('click card opens detail with about, talent, rules, swatches (hex shown)', ...);
test('drag beyond 5px does not open detail', ...); // fire pointerdown/move(20px)/up → no dialog
test('Esc closes detail', ...);
```

- [ ] **Step 2:** Run `npm test src/pages/Brand`. Expected: FAIL.
- [ ] **Step 3:** Implement the rope as an SVG path. Its sag and tilt follow pointer x through a spring. Each card hangs from a clip, sways with a spring rotate around its top pivot, and uses `drag` with `dragSnapToOrigin`. A click counts only when pointer travel is under 5 px. On open, the card animates off the clip via `layoutId` into `BrandDetail` inside `Dialog`. Under reduced motion there is no sway and no tilt.
- [ ] **Step 4:** Run `npm test`. Expected: PASS. Check in the browser.
- [ ] **Step 5:** Commit `feat: brand clothesline page`.

### Task 7: Dokumentasi page

**Files:**
- Create: `src/pages/Docs.tsx`, `src/pages/docs/{Stepper,StageTimeline,CopyButton}.tsx`
- Test: `src/pages/Docs.test.tsx`

**Interfaces:**
- Consumes: `docSteps`, `stages`, `useLang`

- [ ] **Step 1: Write failing tests**

```tsx
test('4 steps, first open by default, others collapsed', ...);
test('clicking step 2 opens it and closes step 1', ...);
test('copy button writes example text to clipboard and shows copied state', ...); // mock navigator.clipboard.writeText
test('stage timeline: clicking stage 3 shows its claudeSends and youReply', ...);
```

- [ ] **Step 2:** Run `npm test src/pages/Docs`. Expected: FAIL.
- [ ] **Step 3:** Implement the vertical stepper with motion height-auto expand and code blocks for the examples. `StageTimeline` lives inside step 3 and is a horizontal 0–5 row with a sliding indicator (`layoutId`).
- [ ] **Step 4:** Run `npm test`. Expected: PASS. Check in the browser.
- [ ] **Step 5:** Commit `feat: documentation stepper page`.

### Task 8: Polish and deploy

**Files:**
- Create: `vercel.json`, `public/og.png`
- Modify: `index.html` (title, description, OG tags)
- Test: `scripts/check-dist.test.ts`

- [ ] **Step 1:** Write `vercel.json` with `{"rewrites":[{"source":"/(.*)","destination":"/index.html"}]}`. Write a test asserting that file content, so deep links work. Run `npm test`. Expected: PASS.
- [ ] **Step 2:** Build `public/og.png` at 1200×630: the avatar plus 3–4 posters on the theme background. Render it with sharp from the existing assets. Add the meta tags.
- [ ] **Step 3:** Run `npm run build && npx vite preview`. In the browser pane check:
  - all 3 routes
  - a refresh on `/brand`
  - the mobile preset: orbit cards and tapping one opens the detail
  - reduced motion: everything still
  - keyboard Tab through the navbar, cards and dialog
  - no console errors
- [ ] **Step 4:** Commit `chore: og image, meta, vercel config`.
- [ ] **Step 5: User checkpoint.** Ask the user before deploying, because publishing makes the site public. On their yes, deploy with the `deploy-to-vercel` skill and report the `*.vercel.app` URL.
