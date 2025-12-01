import type { Language } from '@state/globalContext'
import { useGlobalDispatch, useGlobalState } from '@state/globalContext'

import { ChevronDown } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

const languageMeta: Record<Language, { flag: string; label: string }> = {
  en: { flag: '🇺🇸', label: 'EN-US' },
  pt: { flag: '🇧🇷', label: 'PT-BR' },
  es: { flag: '🇪🇸', label: 'ES-ES' },
  zh: { flag: '🇨🇳', label: 'ZH-CN' },
}

const LanguageToggle = () => {
  const { language } = useGlobalState()
  const dispatch = useGlobalDispatch()
  const active = languageMeta[language]
  const [open, setOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) {
        setOpen(false)
      }
    }
    document.addEventListener('click', handleClick)
    return () => document.removeEventListener('click', handleClick)
  }, [])

  return (
    <div className="language-toggle" ref={containerRef}>
      <button
        type="button"
        className="language-toggle__button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((state) => !state)}
      >
        <span className="language-toggle__flag" role="img" aria-hidden="true">
          {active.flag}
        </span>
        <span className="language-toggle__label">{active.label}</span>
        <ChevronDown size={14} aria-hidden="true" />
      </button>

      {open && (
        <ul className="language-toggle__menu" role="listbox">
          {Object.entries(languageMeta).map(([value, meta]) => (
            <li key={value}>
              <button
                type="button"
                className="language-toggle__option"
                onClick={() => {
                  setOpen(false)
                  dispatch({ type: 'set-language', language: value as Language })
                }}
                aria-selected={language === value}
              >
                <span role="img" aria-hidden="true">
                  {meta.flag}
                </span>
                {meta.label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default LanguageToggle
