import { describe, it, expect } from 'vitest'
import { CARDS } from '../domain/card'

describe('Credit Card Data', () => {
  it('should have exactly 3 cards', () => {
    expect(CARDS).toHaveLength(3)
  })

  it('should have correct Anywhere Card data', () => {
    const anywhereCard = CARDS.find(card => card.id === 'anywhere')
    expect(anywhereCard).toBeDefined()
    expect(anywhereCard?.name).toBe('Anywhere Card')
    expect(anywhereCard?.apr).toBe(33.9)
    expect(anywhereCard?.creditAvailaible).toBe(300)
    expect(anywhereCard?.balanceTransferOfferDuration).toBe(0)
    expect(anywhereCard?.purchaseOfferDuration).toBe(0)
  })

  it('should have correct Liquid Card data', () => {
    const liquidCard = CARDS.find(card => card.id === 'liquid')
    expect(liquidCard).toBeDefined()
    expect(liquidCard?.name).toBe('Liquid Card')
    expect(liquidCard?.apr).toBe(33.9)
    expect(liquidCard?.creditAvailaible).toBe(3000)
    expect(liquidCard?.balanceTransferOfferDuration).toBe(12)
    expect(liquidCard?.purchaseOfferDuration).toBe(6)
  })

  it('should have correct Student Card data', () => {
    const studentCard = CARDS.find(card => card.id === 'student')
    expect(studentCard).toBeDefined()
    expect(studentCard?.name).toBe('Student Card')
    expect(studentCard?.apr).toBe(18.9)
    expect(studentCard?.creditAvailaible).toBe(1200)
    expect(studentCard?.balanceTransferOfferDuration).toBe(0)
    expect(studentCard?.purchaseOfferDuration).toBe(6)
  })

  it('should have unique card IDs', () => {
    const ids = CARDS.map(card => card.id)
    const uniqueIds = new Set(ids)
    expect(uniqueIds.size).toBe(ids.length)
  })

  it('should have valid numeric values', () => {
    CARDS.forEach(card => {
      expect(typeof card.apr).toBe('number')
      expect(typeof card.creditAvailaible).toBe('number')
      expect(typeof card.balanceTransferOfferDuration).toBe('number')
      expect(typeof card.purchaseOfferDuration).toBe('number')
      
      expect(card.apr).toBeGreaterThan(0)
      expect(card.creditAvailaible).toBeGreaterThan(0)
      expect(card.balanceTransferOfferDuration).toBeGreaterThanOrEqual(0)
      expect(card.purchaseOfferDuration).toBeGreaterThanOrEqual(0)
    })
  })
})
