// src/pages/About.jsx
import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import profileData from '../data/profile.json';
import { FaGraduationCap, FaBriefcase, FaUser, FaHeart } from 'react-icons/fa';
import * as FaIcons from 'react-icons/fa';
import '../styles/About.css';

const About = () => {
  const { t, language } = useLanguage();

  // Dinamik ikon seçimi
  const getIcon = (iconName) => {
    if (!iconName) return null;
    const IconComponent = FaIcons[iconName];
    return IconComponent ? <IconComponent /> : null;
  };

  return (
    <div className="container page-section">
      <h1 className="section-title">{t('about.title')}</h1>

      <div className="about-content">
        {/* Sol Taraf: Biyografi */}
        <div className="about-bio-card">
          <div className="bio-header">
            <div className="bio-icon">
              <FaUser />
            </div>
            <h2>{t('about.whoAmI')}</h2>
          </div>

          {/* Biyografi Yazısı (TR/EN) */}
          <p className="bio-text">
            {language === 'tr' ? profileData.aboutDescTR : profileData.aboutDescEN}
          </p>

          <div className="bio-stats">
            <div className="stat-item">
              <span className="stat-number">1+</span>
              <span className="stat-label">{t('about.yearsExp')}</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">6+</span>
              <span className="stat-label">{t('about.projects')}</span>
            </div>
          </div>
        </div>

        {/* Sağ Taraf: Zaman Çizelgesi (Timeline) */}
        <div className="timeline-section">

          {/* DENEYİM LİSTESİ */}
          <h3 className="timeline-title">
            <FaBriefcase /> {t('about.experience')}
          </h3>
          <div className="timeline">
            {profileData.experience.map((exp, index) => (
              <div key={index} className="timeline-item">
                <div className="timeline-dot"></div>
                <div className="timeline-content">
                  <span className="timeline-date">
                    {language === 'tr' ? exp.dateTR : exp.dateEN}
                  </span>
                  <h4>{language === 'tr' ? exp.roleTR : exp.roleEN}</h4>
                  <h5>{exp.company}</h5>
                  <p>{language === 'tr' ? exp.descTR : exp.descEN}</p>
                </div>
              </div>
            ))}
          </div>

          {/* EĞİTİM LİSTESİ */}
          <h3 className="timeline-title" style={{ marginTop: '30px' }}>
            <FaGraduationCap /> {t('about.education')}
          </h3>
          <div className="timeline">
            {profileData.education.map((edu, index) => (
              <div key={index} className="timeline-item">
                <div className="timeline-dot"></div>
                <div className="timeline-content">
                  <span className="timeline-date">
                    {language === 'tr' ? edu.dateTR : edu.dateEN}
                  </span>
                  <h4>{language === 'tr' ? edu.degreeTR : edu.degreeEN}</h4>
                  <h5>{edu.school}</h5>
                  <p>{language === 'tr' ? edu.descTR : edu.descEN}</p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>

      {/* Hobiler Bölümü - YENİ */}
      {profileData.hobbies && profileData.hobbies.length > 0 && (
        <div className="hobbies-section">
          <h3 className="hobbies-title">
            <FaHeart /> {t('about.hobbies')}
          </h3>
          <div className="hobbies-grid">
            {profileData.hobbies.map((hobby, index) => (
              <div key={index} className="hobby-card">
                <div className="hobby-icon">
                  {getIcon(hobby.icon)}
                </div>
                <span className="hobby-name">
                  {language === 'tr' ? hobby.nameTR : hobby.nameEN}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default About;