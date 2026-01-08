// src/components/layout/Footer.jsx
import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import SocialLinks from '../ui/SocialLinks';
import profileData from '../../data/profile.json';
import './Layout.css';

const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="footer">
      <div className="container footer-content">
        <div className="footer-left">
          <p>
            &copy; {new Date().getFullYear()} <strong>{profileData.name}</strong>. {t('footer.rights')}
          </p>
        </div>

        {/* Sosyal Medya Linkleri */}
        <div className="footer-center">
          <SocialLinks social={profileData.social} size="small" />
        </div>

        <div className="footer-right">
          <span>{t('footer.madeWith')}</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;