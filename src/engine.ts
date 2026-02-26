import type { Difficulty } from './state'

export function isPalindrome(digits: number[]): boolean {
  const n = digits.length
  for (let i = 0; i < Math.floor(n / 2); i++) {
    if (digits[i] !== digits[n - 1 - i]) return false
  }
  return true
}

export function isSolvable(digits: number[]): boolean {
  const freq = new Array(10).fill(0)
  for (const d of digits) freq[d]++
  const oddCount = freq.filter(f => f % 2 !== 0).length
  if (digits.length % 2 === 0) {
    return oddCount === 0
  }
  return oddCount <= 1
}

export function applySwap(digits: number[], i: number, j: number): number[] {
  const result = [...digits]
  const tmp = result[i]
  result[i] = result[j]
  result[j] = tmp
  return result
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    const tmp = a[i]
    a[i] = a[j]
    a[j] = tmp
  }
  return a
}

export function generateSolvablePlate(length: number): number[] {
  let plate: number[]
  do {
    if (length % 2 === 0) {
      const pairs = Array.from({ length: length / 2 }, () =>
        Math.floor(Math.random() * 10)
      )
      plate = shuffle([...pairs, ...pairs])
    } else {
      const half = (length - 1) / 2
      const pairs = Array.from({ length: half }, () =>
        Math.floor(Math.random() * 10)
      )
      const middle = Math.floor(Math.random() * 10)
      plate = shuffle([...pairs, middle, ...pairs])
    }
  } while (isPalindrome(plate))
  return plate
}

export function generateUnsolvablePlate(length: number): number[] {
  let plate: number[]
  do {
    plate = Array.from({ length }, () => Math.floor(Math.random() * 10))
  } while (isSolvable(plate))
  return plate
}

export function generatePlate(
  difficulty: Difficulty
): { digits: number[]; isSolvable: boolean } {
  const lengthMap: Record<Difficulty, number> = { low: 5, medium: 6, hard: 7 }
  const length = lengthMap[difficulty]
  const canBeUnsolvable = difficulty !== 'low' && Math.random() < 0.1
  if (canBeUnsolvable) {
    return { digits: generateUnsolvablePlate(length), isSolvable: false }
  }
  return { digits: generateSolvablePlate(length), isSolvable: true }
}
