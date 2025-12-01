import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import MissionCard from '@components/common/MissionCard'
import FilterSelect from '@components/common/FilterSelect'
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
          <FilterSelect
            label={t('missions.filterRegion')}
            value={regionFilter}
            options={[
              { value: 'all', label: 'All' },
              ...regions.map((region) => ({ value: region, label: region })),
            ]}
            onChange={(value) => setRegionFilter(value)}
          />
          <FilterSelect
            label={t('missions.filterStatus')}
            value={statusFilter}
            options={[
              { value: 'all', label: t('missions.status.all') },
              { value: 'scheduled', label: t('missions.status.scheduled') },
              { value: 'active', label: t('missions.status.active') },
              { value: 'complete', label: t('missions.status.complete') },
              { value: 'hold', label: t('missions.status.hold') },
            ]}
            onChange={(value) => setStatusFilter(value as MissionStatus | 'all')}
          />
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
