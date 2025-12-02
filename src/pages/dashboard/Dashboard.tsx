import { useQuery } from '@tanstack/react-query'
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis } from 'recharts'
import { useTranslation } from 'react-i18next'
import StatCard from '@components/common/StatCard'
import { fetchPartnerSignals, fetchTrendData } from '@services/mockApi'

const Dashboard = () => {
  const { data: trend } = useQuery({
    queryKey: ['trend'],
    queryFn: fetchTrendData,
  })
  const { data: partners } = useQuery({
    queryKey: ['partners'],
    queryFn: fetchPartnerSignals,
  })
  const { t } = useTranslation()

  return (
    <section className="page dashboard">
      <div className="grid stats-grid">
        <StatCard label={t('stats.recoveries')} value="1,208" trend={t('stats.trends.recoveries')} />
        <StatCard label={t('stats.samples')} value="8.3k" trend={t('stats.trends.samples')} />
        <StatCard label={t('stats.missions')} value="12" trend={t('stats.trends.missions')} />
        <StatCard label={t('stats.partners')} value="58" trend={t('stats.trends.partners')} />
      </div>

      <div className="grid">
        <article className="panel chart-panel">
          <header>
            <h2>{t('dashboard.tidalHealth')}</h2>
            <p className="muted-text">6 day forecast</p>
          </header>
          <div className="chart-wrapper">
            {trend && (
              <ResponsiveContainer width="100%" height={280}>
                <AreaChart data={trend}>
                  <defs>
                    <linearGradient id="health" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#34d399" stopOpacity={0.8} />
                      <stop offset="100%" stopColor="#0f172a" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="timestamp" />
                  <Tooltip />
                  <Area
                    type="monotone"
                    dataKey="health"
                    stroke="#10b981"
                    fill="url(#health)"
                    strokeWidth={2}
                    name={t('dashboard.metrics.health')}
                  />
                  <Area
                    type="natural"
                    dataKey="signal"
                    stroke="#38bdf8"
                    fillOpacity={0}
                    strokeWidth={2}
                    strokeDasharray="5 5"
                    name={t('dashboard.metrics.signal')}
                  />
                </AreaChart>
              </ResponsiveContainer>
            )}
          </div>
        </article>

        <article className="panel signal-panel">
          <header>
            <h2>{t('dashboard.signalBoost')}</h2>
            <p className="muted-text">{t('dashboard.partners.header')}</p>
          </header>
          <ul>
            {partners?.map((partner) => (
              <li key={partner.id}>
                <div>
                  <strong>{t(`dashboard.partners.entries.${partner.id}.org`)}</strong>
                  <p>{t(`dashboard.partners.entries.${partner.id}.focus`)}</p>
                </div>
                <span>
                  {partner.signal}
                  <small className={partner.delta > 0 ? 'up' : 'down'}>
                    {partner.delta > 0 ? '+' : ''}
                    {partner.delta}
                  </small>
                </span>
              </li>
            ))}
          </ul>
        </article>
      </div>

      <div className="grid triple">
        <article className="panel">
          <h3>{t('dashboard.sonar')}</h3>
          <p>{t('dashboard.sonarCopy')}</p>
        </article>
        <article className="panel">
          <h3>{t('dashboard.reefPulse')}</h3>
          <p>{t('dashboard.reefCopy')}</p>
        </article>
        <article className="panel">
          <h3>{t('dashboard.crewReadiness')}</h3>
          <p>{t('dashboard.crewCopy')}</p>
        </article>
      </div>
    </section>
  )
}

export default Dashboard
