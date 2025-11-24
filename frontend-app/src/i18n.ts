import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

const resources = {
  en: {
    translation: {
      heroTitle: 'Tidal Conservatory Command Center',
      heroSubtitle:
        'Coordinating reef rescue missions, lab telemetry, and cultural data in real time.',
      cta: 'Launch New Initiative',
      nav: {
        dashboard: 'Dashboard',
        missions: 'Missions',
        collections: 'Collections',
        labs: 'Wet Labs',
      },
      stats: {
        recoveries: 'Successful rehabilitations',
        samples: 'Genomic catalog entries',
        missions: 'Active missions',
        partners: 'Community partners',
      },
      dashboard: {
        tidalHealth: 'Tidal Health Outlook',
        sonar: 'Acoustic signatures',
        reefPulse: 'Reef pulse events',
        crewReadiness: 'Crew readiness',
        fieldNotes: 'Field intel',
        signalBoost: 'Signal boost',
      },
      missions: {
        title: 'Field Missions',
        filterRegion: 'Region',
        filterStatus: 'Status',
        dispatch: 'Dispatch Update',
        notes: 'Recent notes',
        addInsight: 'Add insight',
        placeholder: 'Share a quick observation...',
      },
      collections: {
        title: 'Specimen Library',
        recentBatches: 'Recent bioreactor batches',
        filterType: 'Collection type',
      },
      labs: {
        title: 'Wet Lab Pipelines',
        sequencing: 'Sequencing lanes',
        cryo: 'Cryo pods in service',
        telemetry: 'Telemetry beacons',
      },
      theme: 'Theme',
      language: 'Language',
    },
  },
  pt: {
    translation: {
      heroTitle: 'Centro de Comando Conservatório das Marés',
      heroSubtitle:
        'Coordenando missões de resgate de recifes, telemetria de laboratório e dados culturais em tempo real.',
      cta: 'Lançar nova iniciativa',
      nav: {
        dashboard: 'Painel',
        missions: 'Missões',
        collections: 'Coleções',
        labs: 'Laboratórios',
      },
      stats: {
        recoveries: 'Reabilitações concluídas',
        samples: 'Entradas no catálogo genômico',
        missions: 'Missões ativas',
        partners: 'Parceiros comunitários',
      },
      dashboard: {
        tidalHealth: 'Perspectiva de saúde das marés',
        sonar: 'Assinaturas acústicas',
        reefPulse: 'Eventos do pulso dos recifes',
        crewReadiness: 'Prontidão das equipes',
        fieldNotes: 'Inteligência de campo',
        signalBoost: 'Impulsionar sinal',
      },
      missions: {
        title: 'Missões de Campo',
        filterRegion: 'Região',
        filterStatus: 'Status',
        dispatch: 'Atualizar despacho',
        notes: 'Notas recentes',
        addInsight: 'Adicionar insight',
        placeholder: 'Compartilhe uma observação rápida...',
      },
      collections: {
        title: 'Biblioteca de Espécimes',
        recentBatches: 'Lotes recentes do biorreator',
        filterType: 'Tipo de coleção',
      },
      labs: {
        title: 'Pipelines dos laboratórios úmidos',
        sequencing: 'Linhas de sequenciamento',
        cryo: 'Cápsulas de criogenia em uso',
        telemetry: 'Balizas de telemetria',
      },
      theme: 'Tema',
      language: 'Idioma',
    },
  },
}

void i18n.use(initReactI18next).init({
  resources,
  lng: 'en',
  fallbackLng: 'en',
  interpolation: {
    escapeValue: false,
  },
})

export default i18n
