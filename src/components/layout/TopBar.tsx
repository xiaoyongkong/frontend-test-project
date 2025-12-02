import { useMemo, useState } from 'react'
import { Search } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import ThemeToggle from '@components/common/ThemeToggle'
import LanguageToggle from '@components/common/LanguageToggle'
import { useAuth } from '@state/AuthContext'
import { useAppSelector } from '@state/store'
import { collections } from '@data/collections'
import type { FormEvent } from 'react'

const TopBar = () => {
  const { t } = useTranslation()
  const [query, setQuery] = useState('')
  const missions = useAppSelector((state) => state.missions.items)
  useAuth()
  const navigate = useNavigate()
  const options = useMemo(() => {
    const missionOptions = missions.map((mission) => ({
      id: `mission-${mission.id}`,
      label: `${mission.codename} (${mission.region})`,
      type: 'mission' as const,
    }))
    const collectionOptions = collections.map((collection) => ({
      id: `collection-${collection.id}`,
      label: `${collection.title} (collection)` ,
      type: 'collection' as const,
    }))
    return [...missionOptions, ...collectionOptions]
  }, [missions])

  const resolveAndNavigate = (value: string) => {
    const normalized = value.trim().toLowerCase()
    if (!normalized) return false

    const matchFromLabel = options.find((option) => option.label.toLowerCase() === normalized)
    if (matchFromLabel) {
      navigate(`/${matchFromLabel.type === 'mission' ? 'missions' : 'collections'}#${matchFromLabel.id}`)
      return true
    }

    const missionMatch = missions.find(
      (mission) =>
        mission.codename.toLowerCase().includes(normalized) ||
        mission.region.toLowerCase().includes(normalized) ||
        mission.lead.toLowerCase().includes(normalized),
    )
    if (missionMatch) {
      navigate(`/missions#${missionMatch.id}`)
      return true
    }

    const collectionMatch = collections.find((collection) =>
      collection.title.toLowerCase().includes(normalized),
    )
    if (collectionMatch) {
      navigate(`/collections#${collectionMatch.id}`)
      return true
    }

    navigate('/')
    return true
  }

  const handleSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (resolveAndNavigate(query)) {
      setQuery('')
    }
  }

  return (
    <header className="topbar">
      <div>
        <p className="eyebrow">Tidal Conservatory</p>
        <h1>{t('heroTitle')}</h1>
        <p className="muted-text">{t('heroSubtitle')}</p>
      </div>

      <div className="topbar__actions">
        <form className="search" onSubmit={handleSearch}>
          <Search size={16} />
          <input
            type="search"
            placeholder={t('placeholders.search')}
            value={query}
            onChange={(event) => {
              const value = event.target.value
              setQuery(value)
              const match = options.find((option) => option.label === value)
              if (match) {
                resolveAndNavigate(match.label)
                setQuery('')
              }
            }}
            aria-label={t('placeholders.search')}
            list="search-hints"
          />
          <datalist id="search-hints">
            {options.map((option) => (
              <option key={option.id} value={option.label} />
            ))}
          </datalist>
        </form>
        <ThemeToggle />
        <LanguageToggle />
      </div>
    </header>
  )
}

export default TopBar
