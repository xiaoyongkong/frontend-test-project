import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { collections } from '@data/collections'
import FilterSelect from '@components/common/FilterSelect'

const batchLog = [
  { id: 'BR-482', reagent: 'Cold-press lipid', readyIn: '8h' },
  { id: 'BR-483', reagent: 'Antho guard', readyIn: '4h' },
  { id: 'BR-484', reagent: 'Spore cradle', readyIn: '2h' },
]

const Collections = () => {
  const { t } = useTranslation()
  const [filter, setFilter] = useState('all')
  const tags = useMemo(
    () => Array.from(new Set(collections.flatMap((collection) => collection.tags))),
    [],
  )

  const filtered = collections.filter(
    (collection) => filter === 'all' || collection.tags.includes(filter),
  )

  return (
    <section className="page">
      <header className="page-header">
        <div>
          <p className="eyebrow">Biovault</p>
          <h2>{t('collections.title')}</h2>
        </div>
        <FilterSelect
          label={t('collections.filterType')}
          value={filter}
          options={[{ value: 'all', label: 'All' }, ...tags.map((tag) => ({ value: tag, label: tag }))]}
          onChange={(value) => setFilter(value)}
        />
      </header>

      <div className="collection-grid">
        {filtered.map((collection) => (
          <article
            key={collection.id}
            className="panel collection-card"
            id={`collection-${collection.id}`}
          >
            <header>
              <h3>{collection.title}</h3>
              <p className="muted-text">{collection.biome}</p>
            </header>
            <dl>
              <div>
                <dt>{t('collections.labels.temp')}</dt>
                <dd>{collection.temperature}</dd>
              </div>
              <div>
                <dt>{t('collections.labels.ph')}</dt>
                <dd>{collection.ph}</dd>
              </div>
              <div>
                <dt>{t('collections.labels.samples')}</dt>
                <dd>{collection.samples}</dd>
              </div>
              <div>
                <dt>{t('collections.labels.curator')}</dt>
                <dd>{collection.curator}</dd>
              </div>
            </dl>
            <div className="tag-row">
              {collection.tags.map((tag) => (
                <span key={tag} className="badge">
                  {tag}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>

      <article className="panel batch-panel">
        <header>
          <h3>{t('collections.recentBatches')}</h3>
          <p className="muted-text">Cryo & micro-bioreactors</p>
        </header>
        <ul>
          {batchLog.map((batch) => (
            <li key={batch.id}>
              <strong>{batch.id}</strong>
              <span>{batch.reagent}</span>
              <small>{batch.readyIn}</small>
            </li>
          ))}
        </ul>
      </article>
    </section>
  )
}

export default Collections
