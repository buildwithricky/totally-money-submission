import { describe, it, expect } from 'vitest'
import { eligibleCardIds } from '../domain/rules'
import type { UserInput, EmploymentStatus } from '../domain/types'

// Test data based on the provided customer examples
const ollieMurphree: UserInput = {
  fullName: "Mr. Ollie Murphree",
  dateOfBirth: "1970-07-01",
  employmentStatus: "Full time" as EmploymentStatus,
  annualIncome: 34000,
  houseNumber: "700",
  postcode: "BS14 9PR"
}

const elizabethEdmundson: UserInput = {
  fullName: "Miss Elizabeth Edmundson", 
  dateOfBirth: "1984-06-29",
  employmentStatus: "Student" as EmploymentStatus,
  annualIncome: 17000,
  houseNumber: "177",
  postcode: "PH12 8UW"
}

const trevorRieck: UserInput = {
  fullName: "Mr. Trevor Rieck",
  dateOfBirth: "1990-09-07", 
  employmentStatus: "Part time" as EmploymentStatus,
  annualIncome: 15000,
  houseNumber: "343",
  postcode: "TS25 2NF"
}

describe('Credit Card Eligibility Rules', () => {
  describe('Mr. Ollie Murphree (Full time, £34,000)', () => {
    it('should be eligible for Anywhere Card and Liquid Card', () => {
      const result = eligibleCardIds(ollieMurphree)
      expect(result).toContain('anywhere')
      expect(result).toContain('liquid')
      expect(result).not.toContain('student')
      expect(result).toHaveLength(2)
    })
  })

  describe('Miss Elizabeth Edmundson (Student, £17,000)', () => {
    it('should be eligible for Anywhere Card, Liquid Card, and Student Card', () => {
      const result = eligibleCardIds(elizabethEdmundson)
      expect(result).toContain('anywhere')
      expect(result).toContain('liquid')
      expect(result).toContain('student')
      expect(result).toHaveLength(3)
    })
  })

  describe('Mr. Trevor Rieck (Part time, £15,000)', () => {
    it('should be eligible for Anywhere Card only', () => {
      const result = eligibleCardIds(trevorRieck)
      expect(result).toContain('anywhere')
      expect(result).not.toContain('liquid')
      expect(result).not.toContain('student')
      expect(result).toHaveLength(1)
    })
  })

  describe('Edge Cases', () => {
    it('should handle minimum income threshold (£16,000)', () => {
      const user: UserInput = {
        fullName: "Test User",
        dateOfBirth: "1990-01-01",
        employmentStatus: "Full time" as EmploymentStatus,
        annualIncome: 16000,
        houseNumber: "123",
        postcode: "SW1A 1AA"
      }
      
      const result = eligibleCardIds(user)
      expect(result).toContain('anywhere')
      expect(result).toContain('liquid')
      expect(result).not.toContain('student')
    })

    it('should handle income just below threshold (£15,999)', () => {
      const user: UserInput = {
        fullName: "Test User",
        dateOfBirth: "1990-01-01",
        employmentStatus: "Full time" as EmploymentStatus,
        annualIncome: 15999,
        houseNumber: "123",
        postcode: "SW1A 1AA"
      }
      
      const result = eligibleCardIds(user)
      expect(result).toContain('anywhere')
      expect(result).not.toContain('liquid')
      expect(result).not.toContain('student')
    })

    it('should handle unemployed status', () => {
      const user: UserInput = {
        fullName: "Test User",
        dateOfBirth: "1990-01-01",
        employmentStatus: "Unemployed" as EmploymentStatus,
        annualIncome: 0,
        houseNumber: "123",
        postcode: "SW1A 1AA"
      }
      
      const result = eligibleCardIds(user)
      expect(result).toContain('anywhere')
      expect(result).not.toContain('liquid')
      expect(result).not.toContain('student')
    })

    it('should handle part-time with high income', () => {
      const user: UserInput = {
        fullName: "Test User",
        dateOfBirth: "1990-01-01",
        employmentStatus: "Part time" as EmploymentStatus,
        annualIncome: 20000,
        houseNumber: "123",
        postcode: "SW1A 1AA"
      }
      
      const result = eligibleCardIds(user)
      expect(result).toContain('anywhere')
      expect(result).toContain('liquid')
      expect(result).not.toContain('student')
    })

    it('should handle zero income', () => {
      const user: UserInput = {
        fullName: "Test User",
        dateOfBirth: "1990-01-01",
        employmentStatus: "Full time" as EmploymentStatus,
        annualIncome: 0,
        houseNumber: "123",
        postcode: "SW1A 1AA"
      }
      
      const result = eligibleCardIds(user)
      expect(result).toContain('anywhere')
      expect(result).not.toContain('liquid')
      expect(result).not.toContain('student')
    })

    it('should handle negative income', () => {
      const user: UserInput = {
        fullName: "Test User",
        dateOfBirth: "1990-01-01",
        employmentStatus: "Full time" as EmploymentStatus,
        annualIncome: -1000,
        houseNumber: "123",
        postcode: "SW1A 1AA"
      }
      
      const result = eligibleCardIds(user)
      expect(result).toContain('anywhere')
      expect(result).not.toContain('liquid')
      expect(result).not.toContain('student')
    })
  })
})
