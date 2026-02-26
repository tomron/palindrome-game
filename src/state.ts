import { generatePlate, applySwap, isPalindrome } from './engine'

export type Difficulty = 'low' | 'medium' | 'hard'
export type GameMode = 'classic' | 'challenge'
export type GamePhase = 'playing' | 'won' | 'flagged-wrong' | 'flagged-correct' | 'time-up'

export interface GameState {
  mode: GameMode
  difficulty: Difficulty
  plate: number[]
  isSolvable: boolean
  selectedIndex: number | null
  moves: number
  score: number
  timeLeft: number
  phase: GamePhase
}

export function createInitialState(mode: GameMode, difficulty: Difficulty): GameState {
  const { digits, isSolvable } = generatePlate(difficulty)
  return {
    mode,
    difficulty,
    plate: digits,
    isSolvable,
    selectedIndex: null,
    moves: 0,
    score: 0,
    timeLeft: mode === 'challenge' ? 60000 : 0,
    phase: 'playing',
  }
}

export function selectDigit(state: GameState, index: number): GameState {
  if (state.phase !== 'playing') return state
  if (state.selectedIndex === index) {
    return { ...state, selectedIndex: null }
  }
  return { ...state, selectedIndex: index }
}

export function executeSwap(state: GameState, index: number): GameState {
  if (state.selectedIndex === null || state.selectedIndex === index) return state
  const newPlate = applySwap(state.plate, state.selectedIndex, index)
  const won = isPalindrome(newPlate)
  return {
    ...state,
    plate: newPlate,
    selectedIndex: null,
    moves: state.moves + 1,
    phase: won ? 'won' : 'playing',
  }
}

export function flagUnsolvable(state: GameState): GameState {
  return {
    ...state,
    phase: state.isSolvable ? 'flagged-wrong' : 'flagged-correct',
  }
}

export function nextPuzzle(state: GameState): GameState {
  const { digits, isSolvable } = generatePlate(state.difficulty)
  return {
    ...state,
    plate: digits,
    isSolvable,
    selectedIndex: null,
    moves: 0,
    score: state.score + 1,
    phase: 'playing',
  }
}

export function tickTimer(state: GameState, elapsed: number): GameState {
  const newTimeLeft = Math.max(0, state.timeLeft - elapsed)
  return {
    ...state,
    timeLeft: newTimeLeft,
    phase: newTimeLeft === 0 ? 'time-up' : state.phase,
  }
}
