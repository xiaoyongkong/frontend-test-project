import type { ComponentType } from 'react'
import { CheckCircle, CircleDashed, Flame, PauseCircle } from 'lucide-react'
import clsx from 'clsx'
import type { Mission, MissionStatus } from '@state/missionsSlice'

type MissionCardProps = {
  mission: Mission
  onUpdateStatus: (status: MissionStatus) => void
  onAddNote: (body: string) => void
}

const statusMap: Record<MissionStatus, { label: string; icon: ComponentType<{ size?: number }> }> =
  {
    scheduled: { label: 'Scheduled', icon: CircleDashed },
    active: { label: 'Active', icon: Flame },
    complete: { label: 'Complete', icon: CheckCircle },
    hold: { label: 'Hold', icon: PauseCircle },
  }

const MissionCard = ({ mission, onUpdateStatus, onAddNote }: MissionCardProps) => {
  const StatusIcon = statusMap[mission.status].icon

  return (
    <article className="mission-card">
      <header>
        <div>
          <p className="eyebrow">{mission.region}</p>
          <h3>{mission.codename}</h3>
          <p className="muted-text">
            Lead {mission.lead} · {mission.depth}
          </p>
        </div>
        <span className={clsx('badge', `badge--${mission.status}`)}>
          <StatusIcon size={14} /> {statusMap[mission.status].label}
        </span>
      </header>

      <div className="mission-card__progress">
        <div style={{ width: `${mission.progress}%` }} />
        <span>{mission.progress}%</span>
      </div>

      <footer>
        <div className="mission-card__meta">
          <p>
            Crew <strong>{mission.crew}</strong>
          </p>
          <p>Last ping {mission.lastPing}</p>
        </div>
        <div className="mission-card__actions">
          {(['active', 'complete', 'hold', 'scheduled'] as MissionStatus[]).map((status) => (
            <button
              key={status}
              className={clsx(
                'pill-button',
                mission.status === status && 'pill-button--active',
              )}
              onClick={() => onUpdateStatus(status)}
            >
              {statusMap[status].label}
            </button>
          ))}
        </div>
        <form
          onSubmit={(event) => {
            event.preventDefault()
            const form = event.target as HTMLFormElement
            const noteInput = form.elements.namedItem('note') as HTMLInputElement
            if (noteInput.value.trim()) {
              onAddNote(noteInput.value.trim())
              noteInput.value = ''
            }
          }}
        >
          <label>
            <span>Intel</span>
            <input
              name="note"
              placeholder="Add real-time telemetry"
              autoComplete="off"
            />
          </label>
        </form>
        {mission.notes.length > 0 && (
          <ul className="mission-card__notes">
            {mission.notes.slice(0, 2).map((note) => (
              <li key={note.id}>
                <strong>{note.author}</strong>
                <p>{note.body}</p>
              </li>
            ))}
          </ul>
        )}
      </footer>
    </article>
  )
}

export default MissionCard
