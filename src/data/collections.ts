export type Collection = {
  id: string
  title: string
  biome: string
  temperature: string
  ph: string
  samples: number
  curator: string
  tags: string[]
}

export const collections: Collection[] = [
  {
    id: 'nebula',
    title: 'Nebula Coral Bloom',
    biome: 'Mesophotic reef',
    temperature: '14ºC',
    ph: '8.1',
    samples: 128,
    curator: 'Dr. Tari Pereira',
    tags: ['bioluminescence', 'spectral'],
  },
  {
    id: 'solace',
    title: 'Solace Mangrove Transcriptome',
    biome: 'Delta lagoon',
    temperature: '22ºC',
    ph: '7.6',
    samples: 86,
    curator: 'Anaïs Barreto',
    tags: ['RNA-seq', 'resilience'],
  },
  {
    id: 'cobalt',
    title: 'Cobalt Ridge Microbiome',
    biome: 'Deep ridge',
    temperature: '4ºC',
    ph: '7.9',
    samples: 203,
    curator: 'Hassan Puri',
    tags: ['microbial', 'detox'],
  },
  {
    id: 'aura',
    title: 'Aura Sponge Acoustic Set',
    biome: 'Seamount cavern',
    temperature: '9ºC',
    ph: '8.3',
    samples: 64,
    curator: 'Rika Ogawa',
    tags: ['bioacoustic', 'analytics'],
  },
]
