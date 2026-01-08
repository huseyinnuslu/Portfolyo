// src/components/layout/Navbar.jsx
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { FaBars, FaTimes } from 'react-icons/fa';
import ThemeToggle from '../ui/ThemeToggle';
import LanguageSwitcher from '../ui/LanguageSwitcher';
import './Navbar.css';

const Navbar = () => {
  const { t } = useLanguage();
  const location = useLocation();

  // Hamburger Menü Durumu (Açık/Kapalı)
  const [isOpen, setIsOpen] = useState(false);

  // Menüyü aç/kapa fonksiyonu
  const toggleMenu = () => setIsOpen(!isOpen);

  // Linke tıklayınca menüyü kapat (Mobildeyken)
  const closeMenu = () => setIsOpen(false);

  // Aktif link kontrolü (hem Türkçe hem İngilizce route'ları kontrol et)
  const isActive = (trPath, enPath) => {
    return location.pathname === trPath || location.pathname === enPath;
  };

  return (
    <nav className="navbar">
      <div className="container navbar-container">
        {/* Logo */}
        <Link to="/" className="navbar-logo" onClick={closeMenu}>
          HÜSEYİN USLU
        </Link>

        {/* Hamburger İkonu (Sadece Mobilde Görünür) */}
        <div className="menu-icon" onClick={toggleMenu}>
          {isOpen ? <FaTimes /> : <FaBars />}
        </div>

        {/* Menü Linkleri */}
        <ul className={isOpen ? 'nav-menu active' : 'nav-menu'}>
          <li className="nav-item">
            <Link
              to="/"
              className={`nav-link ${location.pathname === '/' ? 'active-link' : ''}`}
              onClick={closeMenu}
            >
              {t('nav.home')}
            </Link>
          </li>
          <li className="nav-item">
            <Link
              to="/hakkimda"
              className={`nav-link ${isActive('/hakkimda', '/about') ? 'active-link' : ''}`}
              onClick={closeMenu}
            >
              {t('nav.about')}
            </Link>
          </li>
          <li className="nav-item">
            <Link
              to="/yetenekler"
              className={`nav-link ${isActive('/yetenekler', '/skills') ? 'active-link' : ''}`}
              onClick={closeMenu}
            >
              {t('nav.skills')}
            </Link>
          </li>
          <li className="nav-item">
            <Link
              to="/projeler"
              className={`nav-link ${isActive('/projeler', '/projects') ? 'active-link' : ''}`}
              onClick={closeMenu}
            >
              {t('nav.projects')}
            </Link>
          </li>
          <li className="nav-item">
            <Link
              to="/iletisim"
              className={`nav-link ${isActive('/iletisim', '/contact') ? 'active-link' : ''}`}
              onClick={closeMenu}
            >
              {t('nav.contact')}
            </Link>
          </li>

          {/* Ayarlar (Dil ve Tema Bileşenleri) */}
          <li className="nav-item settings-item">
            <LanguageSwitcher />
            <ThemeToggle />
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;