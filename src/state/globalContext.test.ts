import { describe, expect, it } from 'vitest'
import { globalReducer } from '@state/globalContext'

describe('globalReducer', () => {
  it('toggles between dark and light themes', () => {
    const state = { theme: 'dark', language: 'en', sidebarCollapsed: false } as const
    const next = globalReducer(state, { type: 'toggle-theme' })
    expect(next.theme).toBe('light')
  })

  it('updates the interface language', () => {
    const state = { theme: 'dark', language: 'en', sidebarCollapsed: false } as const
    const next = globalReducer(state, { type: 'set-language', language: 'pt' })
    expect(next.language).toBe('pt')
  })
})
