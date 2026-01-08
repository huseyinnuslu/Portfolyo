// src/context/LanguageContext.jsx
import { createContext, useState, useEffect, useContext } from 'react';
import tr from '../data/locales/tr.json';
import en from '../data/locales/en.json';

const LanguageContext = createContext();

const languages = { tr, en };

export const LanguageProvider = ({ children }) => {
  // Başlangıçta local storage'a bak, yoksa 'tr' yap
  const [language, setLanguage] = useState(() => {
    return localStorage.getItem('language') || 'tr';
  });

  useEffect(() => {
    localStorage.setItem('language', language);
  }, [language]);

  // Çeviri fonksiyonu: t('nav.home') gibi çalışır
  const t = (key) => {
    const keys = key.split('.'); // 'nav.home' -> ['nav', 'home']
    let value = languages[language];
    
    keys.forEach(k => {
      value = value ? value[k] : key;
    });

    return value;
  };

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === 'tr' ? 'en' : 'tr'));
  };

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);