## Context

Greenfield browser game deployed as a GitHub Pages static site. No build pipeline is strictly required; all logic runs client-side. The primary constraint is zero backend — everything (puzzle generation, timers, scoring) must live in the browser. The target is both desktop and mobile, so touch interaction and viewport responsiveness are first-class concerns.

## Goals / Non-Goals

**Goals:**
- Single-page, zero-dependency (or minimal-dependency) frontend app
- Vanilla JS with ES modules, or Vite + vanilla TS if a build step aids organisation
- Pure CSS responsive layout; lemon-yellow-green palette
- Offline-capable (all assets local, no external CDN calls at runtime)
- GitHub Actions CI/CD publishing to `gh-pages` branch on push to `main`

**Non-Goals:**
- Persistent high-score leaderboard (no backend)
- User accounts or login
- Multiplayer
- Browser support below ES2020 / modern evergreen browsers
- Accessibility beyond basic keyboard operability (can be improved later)

## Decisions

### D1 — Vanilla JS + Vite (no framework)

**Choice:** Vite as bundler/dev server, vanilla TypeScript source files, no React/Vue/Svelte.

**Rationale:** The UI is simple enough that a component framework adds weight without benefit. Vite gives hot-reload during development and produces an optimised static bundle for GitHub Pages. TypeScript improves correctness for puzzle logic (palindrome checking, solvability algorithm) without runtime overhead.

**Alternative considered:** Plain HTML + `<script type="module">` with no build step — simpler setup, but no TypeScript and awkward CSS bundling.

### D2 — Puzzle solvability algorithm

**Choice:** A digit-multiset parity check to determine solvability.

**Rationale:** A sequence of digits can be rearranged into a palindrome if and only if at most one digit has an odd frequency (the middle position). Swaps are just transpositions; they do not change the multiset, so the same parity rule applies. This is O(n) and trivially correct.

**Algorithm:**
1. Count frequency of each digit (0–9).
2. Count how many digits have an odd frequency (`oddCount`).
3. `solvable = oddCount <= 1` (for odd-length plates) or `oddCount === 0` (for even-length plates — every digit must pair up).

For **unsolvable plates** (medium/hard, 10% chance): generate an unsolvable digit sequence by intentionally making `oddCount > 1` (or `> 0` for even plates), while still looking like a plausible license plate.

### D3 — Plate length by difficulty

| Difficulty | Plate length | Unsolvable probability |
|------------|-------------|------------------------|
| Low        | 5 digits    | 0%                     |
| Medium     | 6 digits    | 10%                    |
| Hard       | 7 digits    | 10%                    |

Odd-length plates always have a fixed middle digit that doesn't need to move, which gives a natural hint at low difficulty.

### D4 — Swap interaction model

Two-tap/two-click model: player taps digit A (highlights it), then taps digit B (swap executes). Tapping A again deselects it. This works identically on touch and mouse without a drag-and-drop library.

### D5 — Challenge mode timer

Use `performance.now()` (not `Date.now()`) for the 60-second countdown to avoid drift. A single `requestAnimationFrame` loop updates the displayed countdown each frame. When the timer expires the board freezes and the final score is shown.

### D6 — State management

Plain module-level state object (no store library). Shape:

```ts
interface GameState {
  mode: 'classic' | 'challenge';
  difficulty: 'low' | 'medium' | 'hard';
  plate: number[];           // current digit array
  solution: number[];        // target palindrome (for validation)
  isSolvable: boolean;       // ground truth — never exposed to player
  selectedIndex: number | null;
  moves: number;
  score: number;             // challenge mode: puzzles solved
  timeLeft: number;          // challenge mode: ms remaining
  phase: 'playing' | 'won' | 'flagged-wrong' | 'flagged-correct' | 'time-up';
}
```

State mutations are functions exported from `engine.ts`; the UI module calls them and re-renders.

### D7 — Rendering strategy

DOM manipulation (no virtual DOM). Each state change calls a `render(state)` function that updates only the changed parts of the DOM using `textContent`, `classList`, and `setAttribute`. For the plate (max 7 digits), a full re-render of the digit row is fast enough.

### D8 — GitHub Pages deployment

- `vite.config.ts` sets `base: '/palindrome-game/'` to match the repo path.
- GitHub Actions workflow: `push` to `main` → `npm ci` → `npm run build` → deploy `dist/` to `gh-pages` branch via `peaceiris/actions-gh-pages`.

## Risks / Trade-offs

- **Solvability check for even plates is stricter** → All even-length plates require zero odd-frequency digits. This means a hard puzzle (6 digits, even) is always solvable only if all digits appear an even number of times. Generation of solvable even-length plates may need to pick digit pairs deliberately rather than random digits.
  *Mitigation*: `generatePlate(difficulty)` constructs the plate from pairs (e.g., pick 3 random digits, double each, shuffle) then scrambles. For unsolvable even plates, intentionally add one digit with odd frequency.

- **10% unsolvable rate is low but perceptible** → Players on medium/hard will rarely see unsolvable plates; the mechanic may feel under-used.
  *Mitigation*: Accept as designed. Rate can be tuned later without spec changes.

- **No persistent high scores** → Players cannot compare scores across sessions.
  *Mitigation*: `localStorage` can hold a session-best without a backend; add in a future iteration if desired.

- **Vite base path** → If the repo is ever renamed or served from a different path, `base` in `vite.config.ts` must be updated manually.
  *Mitigation*: Document in README; can be made an environment variable later.

## Open Questions

- Should the move counter penalise wrong "cannot be palindrome" flags (e.g., +3 moves), or just show an error message?
  *(Current assumption: message only, no move penalty — simpler UX)*
- Should Classic mode track and display a personal best move count per difficulty?
  *(Current assumption: show current-game moves only; no persistence in v1)*
