import { createSlice, nanoid } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'

export type MissionStatus = 'scheduled' | 'active' | 'complete' | 'hold'

export type Mission = {
  id: string
  codename: string
  region: string
  lead: string
  crew: number
  status: MissionStatus
  progress: number
  depth: string
  lastPing: string
  notes: { id: string; author: string; body: string; createdAt: string }[]
}

type MissionState = {
  items: Mission[]
}

const initialState: MissionState = {
  items: [
    {
      id: 'aurora',
      codename: 'Aurora Vent Sweep',
      region: 'South Atlantic',
      lead: 'Dr. Maia Rios',
      crew: 7,
      status: 'active',
      progress: 68,
      depth: '2.9km',
      lastPing: '6m ago',
      notes: [
        {
          id: 'n1',
          author: 'Maia',
          body: 'Hydrothermal vents stable, prepping for sensor swap.',
          createdAt: '2025-01-21T10:00:00Z',
        },
      ],
    },
    {
      id: 'kelp',
      codename: 'Kelp Cathedral Re-seeding',
      region: 'Nordic Shelf',
      lead: 'Tenzing Araujo',
      crew: 5,
      status: 'scheduled',
      progress: 34,
      depth: '1.1km',
      lastPing: '1h ago',
      notes: [],
    },
    {
      id: 'delta',
      codename: 'Delta Mangrove Pulse',
      region: 'Coral Triangle',
      lead: 'Leina Park',
      crew: 9,
      status: 'active',
      progress: 82,
      depth: 'Surface',
      lastPing: '1m ago',
      notes: [
        {
          id: 'n2',
          author: 'Leina',
          body: 'Community divers trained, drone swarm synced.',
          createdAt: '2025-01-20T08:30:00Z',
        },
      ],
    },
    {
      id: 'lumen',
      codename: 'Lumen Ridge Detox',
      region: 'Caribbean Arc',
      lead: 'Noor Idris',
      crew: 4,
      status: 'hold',
      progress: 25,
      depth: '0.6km',
      lastPing: '18m ago',
      notes: [],
    },
  ],
}

const missionsSlice = createSlice({
  name: 'missions',
  initialState,
  reducers: {
    updateMissionStatus: (
      state,
      action: PayloadAction<{
        id: string
        status: MissionStatus
        progress?: number
      }>,
    ) => {
      const mission = state.items.find((m) => m.id === action.payload.id)
      if (mission) {
        mission.status = action.payload.status
        if (typeof action.payload.progress === 'number') {
          mission.progress = action.payload.progress
        }
      }
    },
    addMissionNote: (
      state,
      action: PayloadAction<{ id: string; body: string; author: string }>,
    ) => {
      const mission = state.items.find((m) => m.id === action.payload.id)
      if (mission) {
        mission.notes.unshift({
          id: nanoid(),
          body: action.payload.body,
          author: action.payload.author,
          createdAt: new Date().toISOString(),
        })
      }
    },
  },
})

export const { addMissionNote, updateMissionStatus } = missionsSlice.actions
export default missionsSlice.reducer
