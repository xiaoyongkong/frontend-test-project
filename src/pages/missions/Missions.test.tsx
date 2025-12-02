import { describe, expect, it } from 'vitest'
import { fireEvent, screen } from '@testing-library/react'
import Missions from '@pages/missions/Missions'
import { renderWithProviders } from '@/test-utils'

describe('Missions page', () => {
  it('filters by mission status and updates dispatch buttons', () => {
    renderWithProviders(<Missions />)

    const statusFilter = screen.getByRole('button', { name: /status filter/i })
    fireEvent.click(statusFilter)
    const holdOption = screen.getByRole('option', { name: /hold/i })
    fireEvent.click(holdOption)
    expect(screen.getByText(/Lumen Ridge Detox/i)).toBeInTheDocument()

    const completeButton = screen.getAllByRole('button', { name: /Complete/i })[0]
    fireEvent.click(completeButton)
    expect(screen.queryByText(/Lumen Ridge Detox/i)).not.toBeInTheDocument()
  })
})
