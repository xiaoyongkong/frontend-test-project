import { useQuery } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'
import { fetchLabMetrics } from '@services/mockApi'

const workflow = [
  { title: 'Sample arrival', detail: 'Drone locker 04 decompress' },
  { title: 'Sequencing prep', detail: 'Metagenomics + metabolics' },
  { title: 'Analysis', detail: 'Coral immune response AI fit' },
  { title: 'Dispatch', detail: 'Upload remedial protocol' },
]

const Labs = () => {
  const { t } = useTranslation()
  const { data } = useQuery({
    queryKey: ['labs'],
    queryFn: fetchLabMetrics,
  })

  return (
    <section className="page">
      <header className="page-header">
        <div>
          <p className="eyebrow">Lab mesh</p>
          <h2>{t('labs.title')}</h2>
        </div>
      </header>

      <article className="panel lab-metrics">
        <div>
          <p className="muted-text">{t('labs.sequencing')}</p>
          <strong>{data?.sequencing ?? '—'}</strong>
        </div>
        <div>
          <p className="muted-text">{t('labs.cryo')}</p>
          <strong>{data?.cryoPods ?? '—'}</strong>
        </div>
        <div>
          <p className="muted-text">{t('labs.telemetry')}</p>
          <strong>{data?.telemetry ?? '—'}</strong>
        </div>
      </article>

      <article className="panel workflow">
        <header>
          <h3>Biofabrication pipeline</h3>
          <p className="muted-text">Adaptive process</p>
        </header>
        <ol>
          {workflow.map((step) => (
            <li key={step.title}>
              <strong>{step.title}</strong>
              <p>{step.detail}</p>
            </li>
          ))}
        </ol>
      </article>
    </section>
  )
}

export default Labs
