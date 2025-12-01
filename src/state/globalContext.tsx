/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useReducer } from 'react'
import i18n from '@/i18n'

export type Theme = 'light' | 'dark'
export type Language = 'en' | 'pt' | 'es' | 'zh'

type GlobalState = {
  theme: Theme
  language: Language
  sidebarCollapsed: boolean
}

type Action =
  | { type: 'toggle-theme' }
  | { type: 'set-theme'; theme: Theme }
  | { type: 'set-language'; language: Language }
  | { type: 'toggle-sidebar' }

const GlobalStateContext = createContext<GlobalState | null>(null)
const GlobalDispatchContext = createContext<React.Dispatch<Action> | null>(null)

const initialState: GlobalState = {
  theme: 'dark',
  language: 'en',
  sidebarCollapsed: false,
}

const globalReducer = (state: GlobalState, action: Action): GlobalState => {
  switch (action.type) {
    case 'toggle-theme':
      return { ...state, theme: state.theme === 'light' ? 'dark' : 'light' }
    case 'set-theme':
      return { ...state, theme: action.theme }
    case 'set-language':
      return { ...state, language: action.language }
    case 'toggle-sidebar':
      return { ...state, sidebarCollapsed: !state.sidebarCollapsed }
    default:
      return state
  }
}

const getStoredPreference = <T,>(key: string, fallback: T): T => {
  if (typeof window === 'undefined') return fallback
  const value = window.localStorage.getItem(key)
  return (value as T | null) ?? fallback
}

export const GlobalProvider = ({ children }: { children: React.ReactNode }) => {
  const [state, dispatch] = useReducer(globalReducer, initialState, (state) => ({
    ...state,
    theme: getStoredPreference<Theme>('theme', state.theme),
    language: getStoredPreference<Language>('language', state.language),
  }))

  useEffect(() => {
    document.documentElement.dataset.theme = state.theme
    window.localStorage.setItem('theme', state.theme)
  }, [state.theme])

  useEffect(() => {
    if (i18n.language !== state.language) {
      void i18n.changeLanguage(state.language)
    }
    window.localStorage.setItem('language', state.language)
  }, [state.language])

  return (
    <GlobalStateContext.Provider value={state}>
      <GlobalDispatchContext.Provider value={dispatch}>
        {children}
      </GlobalDispatchContext.Provider>
    </GlobalStateContext.Provider>
  )
}

export const useGlobalState = () => {
  const ctx = useContext(GlobalStateContext)
  if (!ctx) {
    throw new Error('useGlobalState must be used within GlobalProvider')
  }
  return ctx
}

export const useGlobalDispatch = () => {
  const ctx = useContext(GlobalDispatchContext)
  if (!ctx) {
    throw new Error('useGlobalDispatch must be used within GlobalProvider')
  }
  return ctx
}

export { globalReducer }
