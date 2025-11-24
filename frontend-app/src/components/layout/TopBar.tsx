import { Search } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import ThemeToggle from '@components/common/ThemeToggle'
import LanguageToggle from '@components/common/LanguageToggle'

const TopBar = () => {
  const { t } = useTranslation()

  return (
    <header className="topbar">
      <div>
        <p className="eyebrow">Tidal Conservatory</p>
        <h1>{t('heroTitle')}</h1>
        <p className="muted-text">{t('heroSubtitle')}</p>
      </div>

      <div className="topbar__actions">
        <label className="search">
          <Search size={16} />
          <input placeholder="Search instrumentation, crews, regions" />
        </label>
        <ThemeToggle />
        <LanguageToggle />
      </div>
    </header>
  )
}

export default TopBar
