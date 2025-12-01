import { describe, expect, it } from 'vitest'
import missionsReducer, { addMissionNote, updateMissionStatus } from '@state/missionsSlice'

describe('missionsSlice', () => {
  it('updates mission status with dispatch payload', () => {
    const initialState = missionsReducer(undefined, { type: 'init' })
    const updated = missionsReducer(
      initialState,
      updateMissionStatus({ id: 'aurora', status: 'complete', progress: 100 }),
    )
    const mission = updated.items.find((m) => m.id === 'aurora')
    expect(mission?.status).toBe('complete')
    expect(mission?.progress).toBe(100)
  })

  it('persists intel notes chronologically', () => {
    const initialState = missionsReducer(undefined, { type: 'init' })
    const updated = missionsReducer(
      initialState,
      addMissionNote({ id: 'kelp', author: 'QA', body: 'Testing dispatch note' }),
    )
    const mission = updated.items.find((m) => m.id === 'kelp')
    expect(mission?.notes[0]?.body).toContain('Testing')
  })
})
