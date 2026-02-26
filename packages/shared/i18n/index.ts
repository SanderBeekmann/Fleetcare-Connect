import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import en from './locales/en.json';
import nl from './locales/nl.json';

const resources = {
  nl: { translation: nl },
  en: { translation: en },
} as const;

export function initI18n(language = 'nl') {
  if (!i18n.isInitialized) {
    i18n.use(initReactI18next).init({
      resources,
      lng: language,
      fallbackLng: 'nl',
      interpolation: {
        escapeValue: false,
      },
    });
  }

  return i18n;
}

export { i18n };
export type TranslationKey = keyof typeof nl;
