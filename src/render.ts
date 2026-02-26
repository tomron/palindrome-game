import type { GameState } from './state'

function $(id: string): HTMLElement {
  const el = document.getElementById(id)
  if (!el) throw new Error(`#${id} not found`)
  return el
}

export function renderPlate(
  state: GameState,
  onDigitClick: (index: number) => void
): void {
  const plate = $('plate')
  plate.innerHTML = ''
  const disabled = state.phase !== 'playing'

  state.plate.forEach((digit, i) => {
    const tile = document.createElement('button')
    tile.className = 'digit-tile'
    tile.textContent = String(digit)
    tile.disabled = disabled
    if (i === state.selectedIndex) tile.classList.add('selected')
    if (state.phase === 'won' || state.phase === 'flagged-correct') tile.classList.add('solved')
    tile.addEventListener('click', () => onDigitClick(i))
    plate.appendChild(tile)
  })
}

export function renderHUD(state: GameState): void {
  $('move-counter').textContent = String(state.moves)

  const challengeEls = document.querySelectorAll<HTMLElement>('.challenge-only')
  const isChallenge = state.mode === 'challenge'
  challengeEls.forEach(el => el.classList.toggle('hidden', !isChallenge))

  if (isChallenge) {
    $('score-display').textContent = String(state.score)
    $('timer-display').textContent = String(Math.ceil(state.timeLeft / 1000))
  }
}

export function renderFlagArea(
  state: GameState,
  onFlag: () => void
): void {
  const flagArea = $('flag-area')
  const flagFeedback = $('flag-feedback')
  const flagBtn = $('flag-btn') as HTMLButtonElement

  const showFlag =
    (state.difficulty === 'medium' || state.difficulty === 'hard') &&
    state.phase === 'playing'
  const showFeedback = state.phase === 'flagged-wrong'

  flagArea.classList.toggle('hidden', !showFlag && !showFeedback)
  flagFeedback.classList.toggle('hidden', !showFeedback)
  flagBtn.classList.toggle('hidden', !showFlag)

  flagBtn.onclick = onFlag
}

export function renderNextArea(
  state: GameState,
  onNext: () => void
): void {
  const nextArea = $('next-area')
  const show =
    state.mode === 'classic' &&
    (state.phase === 'won' || state.phase === 'flagged-correct')
  nextArea.classList.toggle('hidden', !show)
  $('next-btn').onclick = onNext
}

export function renderEndScreen(state: GameState): void {
  if (state.phase !== 'time-up') return
  $('game-screen').classList.add('hidden')
  const endScreen = $('end-screen')
  endScreen.classList.remove('hidden')
  $('end-title').textContent = "Time's Up!"
  $('end-stats').textContent = `You solved ${state.score} puzzle${state.score !== 1 ? 's' : ''}!`
}

export function showScreen(id: 'start-screen' | 'game-screen' | 'end-screen'): void {
  for (const name of ['start-screen', 'game-screen', 'end-screen'] as const) {
    document.getElementById(name)?.classList.toggle('hidden', name !== id)
  }
}
