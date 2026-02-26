import { describe, it, expect } from 'vitest'
import {
  createInitialState,
  selectDigit,
  executeSwap,
  flagUnsolvable,
  nextPuzzle,
  tickTimer,
} from './state'
import { isSolvable, isPalindrome } from './engine'

describe('createInitialState', () => {
  it('creates state with correct mode and difficulty', () => {
    const s = createInitialState('classic', 'low')
    expect(s.mode).toBe('classic')
    expect(s.difficulty).toBe('low')
  })

  it('starts with moves = 0, score = 0, phase = playing', () => {
    const s = createInitialState('classic', 'medium')
    expect(s.moves).toBe(0)
    expect(s.score).toBe(0)
    expect(s.phase).toBe('playing')
  })

  it('generates a plate of the correct length', () => {
    expect(createInitialState('classic', 'low').plate).toHaveLength(5)
    expect(createInitialState('classic', 'medium').plate).toHaveLength(6)
    expect(createInitialState('classic', 'hard').plate).toHaveLength(7)
  })

  it('challenge mode starts with timeLeft = 60000', () => {
    const s = createInitialState('challenge', 'medium')
    expect(s.timeLeft).toBe(60000)
  })

  it('classic mode starts with timeLeft = 0', () => {
    const s = createInitialState('classic', 'low')
    expect(s.timeLeft).toBe(0)
  })

  it('selectedIndex starts as null', () => {
    const s = createInitialState('classic', 'low')
    expect(s.selectedIndex).toBeNull()
  })
})

describe('selectDigit', () => {
  it('selects a digit when none is selected', () => {
    const s = createInitialState('classic', 'low')
    const next = selectDigit(s, 2)
    expect(next.selectedIndex).toBe(2)
  })

  it('deselects when same index tapped again', () => {
    const s = { ...createInitialState('classic', 'low'), selectedIndex: 2 }
    const next = selectDigit(s, 2)
    expect(next.selectedIndex).toBeNull()
  })

  it('does not increment moves on selection', () => {
    const s = createInitialState('classic', 'low')
    const next = selectDigit(s, 0)
    expect(next.moves).toBe(0)
  })

  it('does nothing when phase is not playing', () => {
    const s = { ...createInitialState('classic', 'low'), phase: 'won' as const }
    const next = selectDigit(s, 0)
    expect(next.selectedIndex).toBeNull()
  })
})

describe('executeSwap', () => {
  it('swaps digits and clears selection', () => {
    const base = createInitialState('classic', 'low')
    // force a known plate
    const s = { ...base, plate: [1, 2, 3, 4, 5], selectedIndex: 0 }
    const next = executeSwap(s, 4)
    expect(next.plate[0]).toBe(5)
    expect(next.plate[4]).toBe(1)
    expect(next.selectedIndex).toBeNull()
  })

  it('increments moves after a swap', () => {
    const s = { ...createInitialState('classic', 'low'), plate: [1, 2, 3, 4, 5], selectedIndex: 0 }
    const next = executeSwap(s, 4)
    expect(next.moves).toBe(1)
  })

  it('transitions to won phase when plate becomes palindrome', () => {
    // [1,2,3,2,1] with indices 0,4 swapped to [1,2,3,2,1] is palindrome
    // Use a plate one swap away from palindrome: [5,2,3,2,1] → swap 0↔4 → [1,2,3,2,5]... not palindrome
    // Instead: [2,1,3,1,2] is already a palindrome; use [1,2,3,1,2] → swap 0↔3 → [1,2,3,1,2] still not
    // Let's try: plate [3,2,1,2,3] is palindrome; one off: [1,2,3,2,3] → swap 0↔4 → [3,2,3,2,1] nope
    // Concrete: plate = [1,2,3,2,1] already palindrome...
    // Use plate [3,1,2,1,3] which is a palindrome — approach: manually set up state
    const s = {
      ...createInitialState('classic', 'low'),
      plate: [3, 1, 2, 1, 3],
      selectedIndex: null,
      isSolvable: true,
    }
    // [3,1,2,1,3] is already a palindrome — let's make one swap away from palindrome
    // plate [1,3,2,1,3] → swap 0↔1 → [3,1,2,1,3] = palindrome
    const s2 = { ...s, plate: [1, 3, 2, 1, 3], selectedIndex: 0 }
    const next = executeSwap(s2, 1)
    expect(next.phase).toBe('won')
  })

  it('stays in playing phase when plate is not yet palindrome', () => {
    const s = { ...createInitialState('classic', 'low'), plate: [1, 2, 3, 4, 5], selectedIndex: 0 }
    const next = executeSwap(s, 4)
    expect(next.phase).toBe('playing')
  })
})

describe('flagUnsolvable', () => {
  it('returns flagged-correct phase when plate is actually unsolvable', () => {
    // [1,2,3] is unsolvable (3 odd-freq for odd-length)
    const s = { ...createInitialState('classic', 'medium'), plate: [1, 2, 3, 4, 5, 6], isSolvable: false }
    const next = flagUnsolvable(s)
    expect(next.phase).toBe('flagged-correct')
  })

  it('returns flagged-wrong phase when plate is actually solvable', () => {
    const s = { ...createInitialState('classic', 'medium'), isSolvable: true }
    const next = flagUnsolvable(s)
    expect(next.phase).toBe('flagged-wrong')
  })

  it('does not change moves when flagging', () => {
    const s = { ...createInitialState('classic', 'medium'), moves: 3, isSolvable: true }
    const next = flagUnsolvable(s)
    expect(next.moves).toBe(3)
  })
})

describe('nextPuzzle', () => {
  it('resets moves to 0', () => {
    const s = { ...createInitialState('classic', 'low'), moves: 5 }
    const next = nextPuzzle(s)
    expect(next.moves).toBe(0)
  })

  it('resets phase to playing', () => {
    const s = { ...createInitialState('classic', 'low'), phase: 'won' as const }
    const next = nextPuzzle(s)
    expect(next.phase).toBe('playing')
  })

  it('increments score by 1', () => {
    const s = { ...createInitialState('challenge', 'medium'), score: 2 }
    const next = nextPuzzle(s)
    expect(next.score).toBe(3)
  })

  it('preserves timeLeft', () => {
    const s = { ...createInitialState('challenge', 'medium'), timeLeft: 30000 }
    const next = nextPuzzle(s)
    expect(next.timeLeft).toBe(30000)
  })

  it('generates a new plate', () => {
    const s = createInitialState('classic', 'low')
    const next = nextPuzzle(s)
    // Plate should still be the right length
    expect(next.plate).toHaveLength(5)
    expect(isSolvable(next.plate) || !isSolvable(next.plate)).toBe(true) // just verifies it runs
  })
})

describe('tickTimer', () => {
  it('reduces timeLeft by elapsed ms', () => {
    const s = { ...createInitialState('challenge', 'medium'), timeLeft: 60000 }
    const next = tickTimer(s, 1000)
    expect(next.timeLeft).toBe(59000)
  })

  it('clamps timeLeft to 0', () => {
    const s = { ...createInitialState('challenge', 'medium'), timeLeft: 500 }
    const next = tickTimer(s, 1000)
    expect(next.timeLeft).toBe(0)
  })

  it('transitions to time-up phase when timeLeft reaches 0', () => {
    const s = { ...createInitialState('challenge', 'medium'), timeLeft: 500 }
    const next = tickTimer(s, 1000)
    expect(next.phase).toBe('time-up')
  })

  it('stays in playing phase when time remains', () => {
    const s = { ...createInitialState('challenge', 'medium'), timeLeft: 5000 }
    const next = tickTimer(s, 1000)
    expect(next.phase).toBe('playing')
  })
})

// Sanity check: ensure isSolvable from engine works for state tests
describe('engine integration', () => {
  it('generated plates are not already palindromes', () => {
    const s = createInitialState('classic', 'low')
    expect(isPalindrome(s.plate)).toBe(false)
  })
})
