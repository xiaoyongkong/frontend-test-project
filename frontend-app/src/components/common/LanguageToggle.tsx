import { useTranslation } from 'react-i18next'
import type { Language } from '@state/globalContext'
import { useGlobalDispatch, useGlobalState } from '@state/globalContext'

const LanguageToggle = () => {
  const { language } = useGlobalState()
  const dispatch = useGlobalDispatch()
  const { t } = useTranslation()

  return (
    <label className="language-toggle">
      <span>{t('language')}</span>
      <select
        value={language}
        onChange={(event) =>
          dispatch({ type: 'set-language', language: event.target.value as Language })
        }
      >
        <option value="en">EN</option>
        <option value="pt">PT</option>
      </select>
    </label>
  )
}

export default LanguageToggle
