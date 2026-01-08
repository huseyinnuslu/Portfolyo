// src/components/ui/LanguageSwitcher.jsx
import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import './UIComponents.css';

const LanguageSwitcher = () => {
    const { language, toggleLanguage } = useLanguage();

    return (
        <button
            onClick={toggleLanguage}
            className="language-switcher-btn"
            aria-label={language === 'tr' ? 'Switch to English' : 'Türkçe\'ye geç'}
            title={language === 'tr' ? 'English' : 'Türkçe'}
        >
            {language === 'tr' ? 'EN' : 'TR'}
        </button>
    );
};

export default LanguageSwitcher;
