// src/pages/Contact.jsx
import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { FaEnvelope, FaMapMarkerAlt, FaPhone } from 'react-icons/fa';
import SocialLinks from '../components/ui/SocialLinks';
import ContactForm from '../components/ui/ContactForm';
import profileData from '../data/profile.json';
import '../styles/Contact.css';

const Contact = () => {
  const { t } = useLanguage();

  return (
    <div className="container page-section">
      <h1 className="section-title">{t('contact.title')}</h1>

      <div className="contact-container">
        {/* Sol Taraf: İletişim Bilgileri */}
        <div className="contact-info">
          <h3>{t('contact.getInTouch')}</h3>
          <p>{t('contact.description')}</p>

          <div className="info-item">
            <FaEnvelope className="icon" />
            <span>{profileData.email}</span>
          </div>

          {profileData.phone && (
            <div className="info-item">
              <FaPhone className="icon" />
              <span>{profileData.phone}</span>
            </div>
          )}

          <div className="info-item">
            <FaMapMarkerAlt className="icon" />
            <span>{profileData.location}</span>
          </div>

          {/* Sosyal Medya Linkleri - YENİ */}
          <div className="contact-social">
            <SocialLinks social={profileData.social} size="medium" />
          </div>
        </div>

        {/* Sağ Taraf: İletişim Formu - YENİ BİLEŞEN */}
        <ContactForm />
      </div>
    </div>
  );
};

export default Contact;