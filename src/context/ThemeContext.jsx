// src/context/ThemeContext.jsx
import { createContext, useState, useEffect, useContext } from 'react';

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  // Başlangıçta local storage'a bak, yoksa 'light' yap
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'light';
  });

  // isDarkMode boolean değeri (bug fix)
  const isDarkMode = theme === 'dark';

  useEffect(() => {
    // 1. Local Storage'ı güncelle
    localStorage.setItem('theme', theme);
    // 2. HTML etiketine 'data-theme' özelliği ekle (CSS bunu yakalayacak)
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  return (
    <ThemeContext.Provider value={{ theme, isDarkMode, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

// Kolay kullanım için özel hook
export const useTheme = () => useContext(ThemeContext);