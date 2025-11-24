import { describe, expect, it } from 'vitest'
import { fireEvent, screen } from '@testing-library/react'
import Missions from '@pages/Missions'
import { renderWithProviders } from '@/test-utils'

describe('Missions page', () => {
  it('filters by mission status and updates dispatch buttons', () => {
    renderWithProviders(<Missions />)

    const statusSelect = screen.getByLabelText(/Status/i)
    fireEvent.change(statusSelect, { target: { value: 'hold' } })
    expect(screen.getByText(/Lumen Ridge Detox/i)).toBeInTheDocument()

    const completeButton = screen.getAllByRole('button', { name: /Complete/i })[0]
    fireEvent.click(completeButton)
    expect(screen.queryByText(/Lumen Ridge Detox/i)).not.toBeInTheDocument()
  })
})
