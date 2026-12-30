import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { LANGUAGE_STORAGE_KEY, translateText } from '../config/localization';

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() =>
    localStorage.getItem(LANGUAGE_STORAGE_KEY) === 'en' ? 'en' : 'id',
  );

  const toggleLanguage = useCallback(() => {
    setLanguage((current) => (current === 'id' ? 'en' : 'id'));
  }, []);
  const t = useCallback((text, values) => translateText(language, text, values), [language]);

  useEffect(() => {
    document.documentElement.lang = language;
    localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
    document.title = t('Tutor AI MediTalk | Ruang Belajar Bahasa');
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute(
        'content',
        t(
          'Tutor AI MediTalk — Dasbor pembelajaran interaktif, tutor suara, dan antarmuka obrolan cerdas.',
        ),
      );
  }, [language, t]);

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used within LanguageProvider');
  return context;
}
