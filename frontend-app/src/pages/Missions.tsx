import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import MissionCard from '@components/common/MissionCard'
import { useAppDispatch, useAppSelector } from '@state/store'
import { addMissionNote, updateMissionStatus } from '@state/missionsSlice'
import type { MissionStatus } from '@state/missionsSlice'

const Missions = () => {
  const { t } = useTranslation()
  const missions = useAppSelector((state) => state.missions.items)
  const dispatch = useAppDispatch()
  const [regionFilter, setRegionFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState<MissionStatus | 'all'>('all')

  const regions = useMemo(
    () => Array.from(new Set(missions.map((mission) => mission.region))),
    [missions],
  )

  const filtered = missions.filter((mission) => {
    const matchesRegion = regionFilter === 'all' || mission.region === regionFilter
    const matchesStatus = statusFilter === 'all' || mission.status === statusFilter
    return matchesRegion && matchesStatus
  })

  return (
    <section className="page">
      <header className="page-header">
        <div>
          <p className="eyebrow">Dispatch</p>
          <h2>{t('missions.title')}</h2>
        </div>
        <div className="filters">
          <label>
            {t('missions.filterRegion')}
            <select value={regionFilter} onChange={(event) => setRegionFilter(event.target.value)}>
              <option value="all">All</option>
              {regions.map((region) => (
                <option key={region} value={region}>
                  {region}
                </option>
              ))}
            </select>
          </label>
          <label>
            {t('missions.filterStatus')}
            <select
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value as MissionStatus | 'all')}
            >
              <option value="all">All</option>
              <option value="scheduled">Scheduled</option>
              <option value="active">Active</option>
              <option value="complete">Complete</option>
              <option value="hold">Hold</option>
            </select>
          </label>
        </div>
      </header>
      <div className="mission-grid">
        {filtered.map((mission) => (
          <MissionCard
            key={mission.id}
            mission={mission}
            onUpdateStatus={(status) => dispatch(updateMissionStatus({ id: mission.id, status }))}
            onAddNote={(body) =>
              dispatch(
                addMissionNote({
                  id: mission.id,
                  body,
                  author: 'Dispatch',
                }),
              )
            }
          />
        ))}
      </div>
    </section>
  )
}

export default Missions
