import { useQuery } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'
import { fetchLabMetrics } from '@services/mockApi'

const Labs = () => {
  const { t } = useTranslation()
  const workflow = [
    { title: t('labs.workflowSteps.sample'), detail: t('labs.workflowSteps.sampleDetail') },
    { title: t('labs.workflowSteps.prep'), detail: t('labs.workflowSteps.prepDetail') },
    { title: t('labs.workflowSteps.analysis'), detail: t('labs.workflowSteps.analysisDetail') },
    { title: t('labs.workflowSteps.dispatch'), detail: t('labs.workflowSteps.dispatchDetail') },
  ]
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
          <h3>{t('labs.workflowTitle')}</h3>
          <p className="muted-text">{t('labs.workflowSubtitle')}</p>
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
