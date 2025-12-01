import { Moon, Sun } from 'lucide-react'
import { useGlobalDispatch, useGlobalState } from '@state/globalContext'

const ThemeToggle = () => {
  const { theme } = useGlobalState()
  const dispatch = useGlobalDispatch()

  return (
    <button
      className="pill-button"
      onClick={() => dispatch({ type: 'toggle-theme' })}
      aria-label="Toggle theme"
    >
      {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
      <span>{theme === 'light' ? 'Dim cabin' : 'Bright cabin'}</span>
    </button>
  )
}

export default ThemeToggle
