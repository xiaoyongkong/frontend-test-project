const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

const baseTrend = [
  { timestamp: '2025-01-18', health: 62, signal: 24 },
  { timestamp: '2025-01-19', health: 65, signal: 32 },
  { timestamp: '2025-01-20', health: 71, signal: 28 },
  { timestamp: '2025-01-21', health: 74, signal: 35 },
  { timestamp: '2025-01-22', health: 76, signal: 33 },
  { timestamp: '2025-01-23', health: 80, signal: 38 },
]

const partnerSignals = [
  {
    org: 'Samoa Reef Trust',
    focus: 'Community watchers',
    signal: 92,
    delta: 5,
  },
  {
    org: 'Andes Glider Coop',
    focus: 'Cold-plume drones',
    signal: 78,
    delta: 2,
  },
  {
    org: 'Bahia Cultural Guild',
    focus: 'Traditional sonar',
    signal: 88,
    delta: -3,
  },
]

export type TrendPoint = (typeof baseTrend)[number]

export const fetchTrendData = async (): Promise<TrendPoint[]> => {
  await sleep(260)
  return baseTrend.map((point) => ({
    ...point,
    health: point.health + Math.round(Math.random() * 4 - 2),
    signal: point.signal + Math.round(Math.random() * 5 - 2),
  }))
}

export const fetchPartnerSignals = async () => {
  await sleep(180)
  return partnerSignals.map((partner) => ({
    ...partner,
    signal: partner.signal + Math.round(Math.random() * 8 - 4),
  }))
}

export const fetchLabMetrics = async () => {
  await sleep(220)
  return {
    sequencing: 12,
    cryoPods: 18,
    telemetry: 47,
  }
}
