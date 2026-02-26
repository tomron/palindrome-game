## 1. Project Scaffold

- [x] 1.1 Initialise Vite + TypeScript project (`npm create vite@latest . -- --template vanilla-ts`)
- [x] 1.2 Configure `vite.config.ts` with `base: '/palindrome-game/'`
- [x] 1.3 Set up `tsconfig.json` targeting ES2020 with strict mode
- [x] 1.4 Add `.gitignore` (node_modules, dist)
- [x] 1.5 Create `src/` directory structure: `engine.ts`, `state.ts`, `render.ts`, `main.ts`, `style.css`
- [x] 1.6 Verify `npm run dev` serves a blank page without errors

## 2. Puzzle Engine

- [x] 2.1 Implement `isSolvable(digits: number[]): boolean` using digit-frequency parity check (odd-length: ≤1 odd-freq digit; even-length: 0 odd-freq digits)
- [x] 2.2 Implement `generateSolvablePlate(length: number): number[]` — build from pairs + optional middle, then shuffle until not already a palindrome
- [x] 2.3 Implement `generateUnsolvablePlate(length: number): number[]` — generate a plate that fails the parity check
- [x] 2.4 Implement `generatePlate(difficulty: Difficulty): { digits: number[], isSolvable: boolean }` — calls solvable or unsolvable generator based on 10% probability for medium/hard
- [x] 2.5 Implement `applySwap(digits: number[], i: number, j: number): number[]` — returns new array with positions i and j swapped
- [x] 2.6 Implement `isPalindrome(digits: number[]): boolean`
- [x] 2.7 Write unit tests (or manual test assertions) for `isSolvable`, `isPalindrome`, `applySwap`, and `generatePlate`

## 3. Game State

- [x] 3.1 Define `GameState` interface and `Difficulty`, `GameMode`, `GamePhase` types in `state.ts`
- [x] 3.2 Implement `createInitialState(mode, difficulty): GameState` — initialises state with first puzzle
- [x] 3.3 Implement `selectDigit(state, index): GameState` — handles first-tap selection and deselection
- [x] 3.4 Implement `executeSwap(state, index): GameState` — performs swap, increments moves, checks for win
- [x] 3.5 Implement `flagUnsolvable(state): GameState` — returns correct or wrong-flag state
- [x] 3.6 Implement `nextPuzzle(state): GameState` — loads next puzzle, resets moves, preserves score/timer
- [x] 3.7 Implement `tickTimer(state, elapsed: number): GameState` — reduces timeLeft, transitions to `time-up` phase at 0

## 4. Game Board UI

- [x] 4.1 Create plate container element in `index.html` and style digit tiles in `style.css` (plate look, min 44×44 px touch targets)
- [x] 4.2 Implement `renderPlate(state)` in `render.ts` — creates/updates digit tile elements with correct values and CSS classes (default / selected / won)
- [x] 4.3 Wire click and touch (`touchend`) event listeners on digit tiles to `selectDigit` / `executeSwap` state actions
- [x] 4.4 Apply disabled / non-interactive styling when `state.phase !== 'playing'`

## 5. HUD (Move Counter, Timer, Score)

- [x] 5.1 Add HUD section to `index.html` with slots for move counter, countdown timer, and score
- [x] 5.2 Implement `renderHUD(state)` — always shows move counter; shows timer + score only in challenge mode
- [x] 5.3 Hide timer and score elements when in Classic mode

## 6. Unsolvable Mechanic

- [x] 6.1 Add "Cannot be palindrome" button to `index.html`
- [x] 6.2 Show/hide the button based on difficulty (hidden for Low, visible for Medium/Hard)
- [x] 6.3 Wire button click to `flagUnsolvable` state action
- [x] 6.4 Implement `renderFlagFeedback(state)` — display error message when `phase === 'flagged-wrong'`, hide otherwise
- [x] 6.5 Auto-clear wrong-flag message after 2 seconds (or on next interaction) and return phase to `'playing'`

## 7. Game Modes & Timer Loop

- [x] 7.1 Implement `startGame(mode, difficulty)` in `main.ts` — builds initial state and kicks off render loop
- [x] 7.2 Implement `requestAnimationFrame` loop for Challenge mode: call `tickTimer`, re-render HUD, stop loop when `phase === 'time-up'`
- [x] 7.3 Implement auto-advance to next puzzle when `phase === 'won'` in Challenge mode (immediate, no pause)
- [x] 7.4 Implement manual advance (click/tap next-puzzle button) in Classic mode after win

## 8. Start Screen

- [x] 8.1 Add start screen markup to `index.html` with mode buttons (Classic / Challenge) and difficulty buttons (Low / Medium / Hard)
- [x] 8.2 Style start screen with lemon palette — prominent, friendly, mobile-centered layout
- [x] 8.3 Implement selection state for mode and difficulty (active button highlight)
- [x] 8.4 Wire "Start Game" button to `startGame(selectedMode, selectedDifficulty)`
- [x] 8.5 Show start screen on initial load; hide it when game starts

## 9. End Screen

- [x] 9.1 Add end screen markup to `index.html` (win message, stats, play-again button)
- [x] 9.2 Implement `renderEndScreen(state)` — show for Classic win (display moves used) or Challenge time-up (display final score)
- [x] 9.3 Wire "Play Again" button to return to start screen

## 10. Visual Design & Responsiveness

- [x] 10.1 Define CSS custom properties for lemon palette (lemon yellow, lime green, off-white, dark text)
- [x] 10.2 Style the license plate container with plate-like appearance (rounded rect, border, background tint)
- [x] 10.3 Apply responsive layout with CSS flexbox/grid; test at 320 px, 375 px, 768 px, 1280 px viewports
- [x] 10.4 Ensure digit tiles are ≥44×44 px on all breakpoints
- [x] 10.5 Add smooth CSS transitions for digit tile state changes (selected, won)
- [x] 10.6 Polish typography — clear, legible digits; appropriate font size scaling

## 11. GitHub Actions CI/CD

- [x] 11.1 Create `.github/workflows/deploy.yml` — trigger on push to `main`
- [x] 11.2 Add steps: checkout → `npm ci` → `npm run build` → deploy `dist/` to `gh-pages` branch via `peaceiris/actions-gh-pages`
- [ ] 11.3 Enable GitHub Pages in repo settings (source: `gh-pages` branch)
- [ ] 11.4 Verify deployed URL `https://<username>.github.io/palindrome-game/` loads correctly

## 12. Final QA

- [ ] 12.1 Play through Low / Medium / Hard in Classic mode — verify plate lengths, move counter, win detection
- [ ] 12.2 Play through Challenge mode — verify 60-second timer, score increments, end screen
- [ ] 12.3 Trigger and verify unsolvable plate mechanic — correct flag advances, wrong flag shows message without move penalty
- [ ] 12.4 Test on a physical mobile device (or browser DevTools mobile emulation at 375 px)
- [x] 12.5 Run `npm run build` locally and verify `dist/` loads from file or local server without errors
