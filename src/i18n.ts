import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import en from './i18n/locales/en'
import pt from './i18n/locales/pt'
import es from './i18n/locales/es'
import zh from './i18n/locales/zh'

const resources = {
  en,
  pt,
  es,
  zh,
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
