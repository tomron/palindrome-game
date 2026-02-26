import { describe, it, expect } from 'vitest'
import {
  isSolvable,
  isPalindrome,
  applySwap,
  generateSolvablePlate,
  generateUnsolvablePlate,
  generatePlate,
} from './engine'

describe('isPalindrome', () => {
  it('detects a palindrome', () => {
    expect(isPalindrome([1, 2, 1])).toBe(true)
    expect(isPalindrome([1, 2, 3, 2, 1])).toBe(true)
    expect(isPalindrome([1, 1])).toBe(true)
    expect(isPalindrome([3, 4, 4, 3])).toBe(true)
  })

  it('rejects a non-palindrome', () => {
    expect(isPalindrome([1, 2, 3])).toBe(false)
    expect(isPalindrome([1, 2, 3, 4])).toBe(false)
  })

  it('single digit is always a palindrome', () => {
    expect(isPalindrome([5])).toBe(true)
  })
})

describe('isSolvable', () => {
  it('odd-length: at most one digit with odd frequency is solvable', () => {
    // [1,2,1] → freq: 1→2, 2→1 → one odd-freq → solvable
    expect(isSolvable([1, 2, 1])).toBe(true)
    // [1,1,1] → freq: 1→3 → one odd-freq → solvable
    expect(isSolvable([1, 1, 1])).toBe(true)
    // [1,2,3,2,1] → freq: 1→2, 2→2, 3→1 → one odd-freq → solvable
    expect(isSolvable([1, 2, 3, 2, 1])).toBe(true)
  })

  it('odd-length: two or more digits with odd frequency is unsolvable', () => {
    // [1,2,3] → freq: 1→1, 2→1, 3→1 → three odd-freq → unsolvable
    expect(isSolvable([1, 2, 3])).toBe(false)
    // [1,2,3,4,5] → all frequency 1 → five odd-freq → unsolvable
    expect(isSolvable([1, 2, 3, 4, 5])).toBe(false)
  })

  it('even-length: all digits even frequency is solvable', () => {
    // [1,2,2,1] → freq: 1→2, 2→2 → all even → solvable
    expect(isSolvable([1, 2, 2, 1])).toBe(true)
    // [3,3] → freq: 3→2 → all even → solvable
    expect(isSolvable([3, 3])).toBe(true)
  })

  it('even-length: any digit with odd frequency is unsolvable', () => {
    // [1,2,3,4] → freq: all 1 → all odd → unsolvable
    expect(isSolvable([1, 2, 3, 4])).toBe(false)
    // [1,2,2,3] → freq: 1→1, 2→2, 3→1 → two odd-freq → unsolvable
    expect(isSolvable([1, 2, 2, 3])).toBe(false)
  })
})

describe('applySwap', () => {
  it('swaps two positions in the array', () => {
    expect(applySwap([1, 2, 3], 0, 2)).toEqual([3, 2, 1])
    expect(applySwap([1, 2, 3, 4], 1, 3)).toEqual([1, 4, 3, 2])
  })

  it('returns a new array, does not mutate the original', () => {
    const original = [1, 2, 3]
    const result = applySwap(original, 0, 2)
    expect(original).toEqual([1, 2, 3])
    expect(result).not.toBe(original)
  })

  it('swapping same index returns same values', () => {
    expect(applySwap([1, 2, 3], 1, 1)).toEqual([1, 2, 3])
  })
})

describe('generateSolvablePlate', () => {
  it('generates a plate of the requested length', () => {
    expect(generateSolvablePlate(5)).toHaveLength(5)
    expect(generateSolvablePlate(6)).toHaveLength(6)
    expect(generateSolvablePlate(7)).toHaveLength(7)
  })

  it('generated plate is solvable', () => {
    for (let i = 0; i < 20; i++) {
      expect(isSolvable(generateSolvablePlate(5))).toBe(true)
      expect(isSolvable(generateSolvablePlate(6))).toBe(true)
      expect(isSolvable(generateSolvablePlate(7))).toBe(true)
    }
  })

  it('generated plate is not already a palindrome', () => {
    for (let i = 0; i < 20; i++) {
      expect(isPalindrome(generateSolvablePlate(5))).toBe(false)
      expect(isPalindrome(generateSolvablePlate(6))).toBe(false)
    }
  })

  it('all digits are in range 0-9', () => {
    const plate = generateSolvablePlate(7)
    expect(plate.every(d => d >= 0 && d <= 9)).toBe(true)
  })
})

describe('generateUnsolvablePlate', () => {
  it('generates a plate of the requested length', () => {
    expect(generateUnsolvablePlate(6)).toHaveLength(6)
    expect(generateUnsolvablePlate(7)).toHaveLength(7)
  })

  it('generated plate is not solvable', () => {
    for (let i = 0; i < 20; i++) {
      expect(isSolvable(generateUnsolvablePlate(6))).toBe(false)
      expect(isSolvable(generateUnsolvablePlate(7))).toBe(false)
    }
  })
})

describe('generatePlate', () => {
  it('generates correct length for low difficulty', () => {
    const result = generatePlate('low')
    expect(result.digits).toHaveLength(5)
  })

  it('generates correct length for medium difficulty', () => {
    const result = generatePlate('medium')
    expect(result.digits).toHaveLength(6)
  })

  it('generates correct length for hard difficulty', () => {
    const result = generatePlate('hard')
    expect(result.digits).toHaveLength(7)
  })

  it('low difficulty always generates solvable plate', () => {
    for (let i = 0; i < 30; i++) {
      const result = generatePlate('low')
      expect(result.isSolvable).toBe(true)
      expect(isSolvable(result.digits)).toBe(true)
    }
  })

  it('isSolvable flag matches actual solvability', () => {
    for (let i = 0; i < 30; i++) {
      const result = generatePlate('medium')
      expect(result.isSolvable).toBe(isSolvable(result.digits))
    }
    for (let i = 0; i < 30; i++) {
      const result = generatePlate('hard')
      expect(result.isSolvable).toBe(isSolvable(result.digits))
    }
  })
})
