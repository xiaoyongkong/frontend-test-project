import type { ReactElement } from 'react'
import type { RenderOptions } from '@testing-library/react'
import { render } from '@testing-library/react'
import { Provider } from 'react-redux'
import { MemoryRouter } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { configureStore } from '@reduxjs/toolkit'
import missionsReducer from '@state/missionsSlice'
import { GlobalProvider } from '@state/globalContext'
import type { RootState } from '@state/store'
import './i18n'

type ExtendedRenderOptions = {
  route?: string
  preloadedState?: Partial<RootState>
} & Omit<RenderOptions, 'wrapper'>

export const renderWithProviders = (
  ui: ReactElement,
  { route = '/', preloadedState, ...renderOptions }: ExtendedRenderOptions = {},
) => {
  window.history.pushState({}, 'Test page', route)
  const store = configureStore({
    reducer: { missions: missionsReducer },
    preloadedState: preloadedState as RootState | undefined,
  })
  const queryClient = new QueryClient()

  function Wrapper({ children }: { children: React.ReactNode }) {
    return (
      <Provider store={store}>
        <QueryClientProvider client={queryClient}>
          <MemoryRouter initialEntries={[route]}>
            <GlobalProvider>{children}</GlobalProvider>
          </MemoryRouter>
        </QueryClientProvider>
      </Provider>
    )
  }

  return render(ui, { wrapper: Wrapper, ...renderOptions })
}
