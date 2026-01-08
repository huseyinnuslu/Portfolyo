// src/components/section/Hero.jsx
import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import profileData from '../../data/profile.json';
import SocialLinks from '../ui/SocialLinks';
import './Hero.css';

const Hero = () => {
  const { t, language } = useLanguage();

  return (
    <section className="hero-section">
      <div className="container hero-container">
        {/* Sol Taraf: Yazılar */}
        <div className="hero-content">
          <span className="greeting">{t('hero.greeting')}</span>
          <h1 className="name">{profileData.name}</h1>

          {/* Dinamik Başlık (TR/EN) */}
          <h2 className="title">
            {language === 'tr' ? profileData.titleTR : profileData.titleEN}
          </h2>

          {/* Dinamik Biyografi (TR/EN) */}
          <p className="bio">
            {language === 'tr' ? profileData.bioTR : profileData.bioEN}
          </p>

          <div className="hero-buttons">
            <a href={profileData.cvFile} download className="btn btn-primary">
              {t('hero.downloadCV')}
            </a>

            {/* Sosyal Medya Linkleri - Yeni Bileşen */}
            <SocialLinks social={profileData.social} size="medium" />
          </div>
        </div>

        {/* Sağ Taraf: Fotoğraf */}
        <div className="hero-image">
          <div className="img-wrapper">
            <img src={profileData.avatar} alt={profileData.name} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;