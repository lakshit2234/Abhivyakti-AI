# Abhivyakti — UI/UX Demo Prototype

Direct ISL → Marathi/Hindi translation concept. Clickable demo, mock recognition layer, built to the team's UI/UX Prototype Build Specification.

**Status: UI/UX demo only.** No trained ISL recognition model or translation API is connected. All translations shown are fixed, labelled "demo"/"illustrative" samples (see `src/data/demoScenarios.ts`). Do not present this as a working recognition system.

## Run it

```bash
npm install
npm run dev       # http://localhost:5173
```

Build for production / to host as a static demo:

```bash
npm run build
npm run preview
```

## What's implemented (spec section 5)

- **Home** — purpose statement, language selector (Marathi/Hindi), Live Translation + Upload Video cards
- **Live camera** — `getUserMedia` preview, permission denied/unsupported/error states, Start/End session, demo-mode badge
- **Video upload** — drag-and-drop + browse, MP4/WebM/MOV validation, 200 MB limit, preview player, remove/replace
- **Processing** — staged progress (upload → analyse → translate), no fabricated accuracy/confidence
- **Result** — large translated text, Speak (Web Speech API, graceful fallback), Copy, Try again, Home
- **Counter mode** — two-panel Deaf-user / Staff illustrative two-way interaction
- **Help / accessibility** — how it works, camera troubleshooting, privacy note

## Architecture notes

- `src/services/translationService.ts` is the only thing the UI calls. It currently delegates to `mockTranslationService.ts`. Swap the implementation for a real backend call when a validated model/API exists — no UI changes needed.
- `src/types/translation.ts` defines the stable `TranslationRequest` / `TranslationResult` contract from the spec.
- Camera/video stay local: nothing is uploaded to a server in this prototype.
- Tech: React + TypeScript + Vite, Tailwind CSS v4, React Router.

## Not yet done / explicitly out of scope

See spec sections 3 and 13 — no real ISL recognition, no certified translation, no reverse sign-avatar generation, no backend. Decisions to confirm before a real pilot are listed in section 13 of the build spec.

## GPU note

Your RTX 5070 isn't used by this prototype (it's a pure front-end demo). It becomes relevant once you train/run a real ISL recognition model behind `translationService.ts`.
