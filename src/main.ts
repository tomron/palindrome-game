import './style.css'
import {
  createInitialState,
  selectDigit,
  executeSwap,
  flagUnsolvable,
  nextPuzzle,
  tickTimer,
  type GameMode,
  type Difficulty,
  type GameState,
} from './state'
import {
  renderPlate,
  renderHUD,
  renderFlagArea,
  renderNextArea,
  renderEndScreen,
  showScreen,
} from './render'

// ── App state ──────────────────────────────────────────────────────────────
let state: GameState
let rafId: number | null = null
let lastTimestamp: number | null = null
let flagClearTimeout: ReturnType<typeof setTimeout> | null = null

// ── Render loop ────────────────────────────────────────────────────────────
function render(): void {
  renderPlate(state, handleDigitClick)
  renderHUD(state)
  renderFlagArea(state, handleFlag)
  renderNextArea(state, handleNext)

  if (state.phase === 'time-up') {
    renderEndScreen(state)
  }
}

// ── Event handlers ─────────────────────────────────────────────────────────
function handleDigitClick(index: number): void {
  if (flagClearTimeout !== null) {
    clearTimeout(flagClearTimeout)
    flagClearTimeout = null
  }

  if (state.selectedIndex === null) {
    state = selectDigit(state, index)
  } else if (state.selectedIndex === index) {
    state = selectDigit(state, index) // deselect
  } else {
    state = executeSwap(state, index)

    // Challenge mode: auto-advance immediately on win
    if (state.mode === 'challenge' && state.phase === 'won') {
      state = nextPuzzle(state)
    }
  }
  render()
}

function handleFlag(): void {
  state = flagUnsolvable(state)
  render()

  if (state.phase === 'flagged-wrong') {
    flagClearTimeout = setTimeout(() => {
      if (state.phase === 'flagged-wrong') {
        state = { ...state, phase: 'playing' }
        render()
      }
      flagClearTimeout = null
    }, 2000)
  } else if (state.phase === 'flagged-correct') {
    // Challenge: auto-advance; Classic: show next button (handled by renderNextArea)
    if (state.mode === 'challenge') {
      state = nextPuzzle(state)
      render()
    }
  }
}

function handleNext(): void {
  state = nextPuzzle(state)
  render()
}

// ── Timer RAF loop ─────────────────────────────────────────────────────────
function timerLoop(ts: number): void {
  if (lastTimestamp !== null) {
    const elapsed = ts - lastTimestamp
    state = tickTimer(state, elapsed)
    renderHUD(state)
    if (state.phase === 'time-up') {
      renderEndScreen(state)
      rafId = null
      return
    }
  }
  lastTimestamp = ts
  rafId = requestAnimationFrame(timerLoop)
}

// ── Game start/stop ────────────────────────────────────────────────────────
function startGame(mode: GameMode, difficulty: Difficulty): void {
  if (rafId !== null) {
    cancelAnimationFrame(rafId)
    rafId = null
  }
  lastTimestamp = null
  state = createInitialState(mode, difficulty)
  showScreen('game-screen')
  render()

  if (mode === 'challenge') {
    rafId = requestAnimationFrame(timerLoop)
  }
}

// ── Start screen setup ─────────────────────────────────────────────────────
function setupStartScreen(): void {
  let selectedMode: GameMode = 'classic'
  let selectedDifficulty: Difficulty = 'low'

  function setActive(container: string, attr: string, value: string): void {
    document.querySelectorAll<HTMLElement>(`#${container} [${attr}]`).forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute(attr) === value)
    })
  }

  document.querySelectorAll<HTMLElement>('#mode-buttons [data-mode]').forEach(btn => {
    btn.addEventListener('click', () => {
      selectedMode = btn.dataset.mode as GameMode
      setActive('mode-buttons', 'data-mode', selectedMode)
    })
  })

  document.querySelectorAll<HTMLElement>('#difficulty-buttons [data-difficulty]').forEach(btn => {
    btn.addEventListener('click', () => {
      selectedDifficulty = btn.dataset.difficulty as Difficulty
      setActive('difficulty-buttons', 'data-difficulty', selectedDifficulty)
    })
  })

  document.getElementById('start-btn')?.addEventListener('click', () => {
    startGame(selectedMode, selectedDifficulty)
  })

  document.getElementById('play-again-btn')?.addEventListener('click', () => {
    showScreen('start-screen')
  })

  document.getElementById('menu-btn')?.addEventListener('click', () => {
    if (rafId !== null) cancelAnimationFrame(rafId)
    showScreen('start-screen')
  })
}

// ── Bootstrap ──────────────────────────────────────────────────────────────
setupStartScreen()
showScreen('start-screen')
