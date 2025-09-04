import { describe, it, expect } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from '../App'

describe('Form Integration Tests', () => {
  it('should show correct cards for Mr. Ollie Murphree', async () => {
    const user = userEvent.setup()
    render(<App />)
    
    // Fill form with Ollie's data
    await user.type(screen.getByLabelText(/full name/i), 'Mr. Ollie Murphree')
    await user.type(screen.getByLabelText(/date of birth/i), '1970-07-01')
    await user.selectOptions(screen.getByLabelText(/employment status/i), 'Full time')
    await user.type(screen.getByLabelText(/annual income/i), '34000')
    await user.type(screen.getByLabelText(/house number/i), '700')
    await user.type(screen.getByLabelText(/postcode/i), 'BS14 9PR')
    
    // Submit form
    await user.click(screen.getByRole('button', { name: /check eligibility/i }))
    
    // Wait for results and check correct cards are shown
    await waitFor(() => {
      expect(screen.getByText('Eligible cards')).toBeInTheDocument()
    })
    
    expect(screen.getByText('Anywhere Card')).toBeInTheDocument()
    expect(screen.getByText('Liquid Card')).toBeInTheDocument()
    expect(screen.queryByText('Student Card')).not.toBeInTheDocument()
  })

  it('should show correct cards for Miss Elizabeth Edmundson', async () => {
    const user = userEvent.setup()
    render(<App />)
    
    // Fill form with Elizabeth's data
    await user.type(screen.getByLabelText(/full name/i), 'Miss Elizabeth Edmundson')
    await user.type(screen.getByLabelText(/date of birth/i), '1984-06-29')
    await user.selectOptions(screen.getByLabelText(/employment status/i), 'Student')
    await user.type(screen.getByLabelText(/annual income/i), '17000')
    await user.type(screen.getByLabelText(/house number/i), '177')
    await user.type(screen.getByLabelText(/postcode/i), 'PH12 8UW')
    
    // Submit form
    await user.click(screen.getByRole('button', { name: /check eligibility/i }))
    
    // Wait for results and check all three cards are shown
    await waitFor(() => {
      expect(screen.getByText('Eligible cards')).toBeInTheDocument()
    })
    
    expect(screen.getByText('Anywhere Card')).toBeInTheDocument()
    expect(screen.getByText('Liquid Card')).toBeInTheDocument()
    expect(screen.getByText('Student Card')).toBeInTheDocument()
  })

  it('should show correct cards for Mr. Trevor Rieck', async () => {
    const user = userEvent.setup()
    render(<App />)
    
    // Fill form with Trevor's data
    await user.type(screen.getByLabelText(/full name/i), 'Mr. Trevor Rieck')
    await user.type(screen.getByLabelText(/date of birth/i), '1990-09-07')
    await user.selectOptions(screen.getByLabelText(/employment status/i), 'Part time')
    await user.type(screen.getByLabelText(/annual income/i), '15000')
    await user.type(screen.getByLabelText(/house number/i), '343')
    await user.type(screen.getByLabelText(/postcode/i), 'TS25 2NF')
    
    // Submit form
    await user.click(screen.getByRole('button', { name: /check eligibility/i }))
    
    // Wait for results and check only Anywhere Card is shown
    await waitFor(() => {
      expect(screen.getByText('Eligible cards')).toBeInTheDocument()
    })
    
    expect(screen.getByText('Anywhere Card')).toBeInTheDocument()
    expect(screen.queryByText('Liquid Card')).not.toBeInTheDocument()
    expect(screen.queryByText('Student Card')).not.toBeInTheDocument()
  })

  it('should show correct cards for minimum income threshold', async () => {
    const user = userEvent.setup()
    render(<App />)
    
    // Fill form with exactly £16,000 income
    await user.type(screen.getByLabelText(/full name/i), 'Test User')
    await user.type(screen.getByLabelText(/date of birth/i), '1990-01-01')
    await user.selectOptions(screen.getByLabelText(/employment status/i), 'Full time')
    await user.type(screen.getByLabelText(/annual income/i), '16000')
    
    // Submit form
    await user.click(screen.getByRole('button', { name: /check eligibility/i }))
    
    // Wait for results
    await waitFor(() => {
      expect(screen.getByText('Eligible cards')).toBeInTheDocument()
    })
    
    // Should get Anywhere Card and Liquid Card
    expect(screen.getByText('Anywhere Card')).toBeInTheDocument()
    expect(screen.getByText('Liquid Card')).toBeInTheDocument()
    expect(screen.queryByText('Student Card')).not.toBeInTheDocument()
  })

  it('should show correct cards for unemployed status', async () => {
    const user = userEvent.setup()
    render(<App />)
    
    // Fill form with unemployed status
    await user.type(screen.getByLabelText(/full name/i), 'Test User')
    await user.type(screen.getByLabelText(/date of birth/i), '1990-01-01')
    await user.selectOptions(screen.getByLabelText(/employment status/i), 'Unemployed')
    await user.type(screen.getByLabelText(/annual income/i), '0')
    
    // Submit form
    await user.click(screen.getByRole('button', { name: /check eligibility/i }))
    
    // Wait for results
    await waitFor(() => {
      expect(screen.getByText('Eligible cards')).toBeInTheDocument()

    
    // Should only get Anywhere Card
    expect(screen.getByText('Anywhere Card')).toBeInTheDocument()
    expect(screen.queryByText('Liquid Card')).not.toBeInTheDocument()
    expect(screen.queryByText('Student Card')).not.toBeInTheDocument()
    })
  })
})
