import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Context (Tema ve Dil)
import { ThemeProvider } from './context/ThemeContext';
import { LanguageProvider } from './context/LanguageContext';

// Bileşenler (Layout)
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';

// Sayfalar
import Home from './pages/Home';
import About from './pages/About';
import Skills from './pages/Skills';
import Projects from './pages/Projects';
import Contact from './pages/Contact';

import './App.css';

function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <Router>
          <div className="app-container">
            {/* Navbar Her Sayfada Görünür */}
            <Navbar />

            {/* Sayfa İçerikleri Burada Değişir */}
            <div className="main-content">
              <Routes>
                {/* Türkçe Route'lar (Proje gereksinimine göre) */}
                <Route path="/" element={<Home />} />
                <Route path="/hakkimda" element={<About />} />
                <Route path="/yetenekler" element={<Skills />} />
                <Route path="/projeler" element={<Projects />} />
                <Route path="/iletisim" element={<Contact />} />

                {/* Eski İngilizce route'lar da çalışsın (geriye uyumluluk) */}
                <Route path="/about" element={<About />} />
                <Route path="/skills" element={<Skills />} />
                <Route path="/projects" element={<Projects />} />
                <Route path="/contact" element={<Contact />} />
              </Routes>
            </div>

            {/* Footer Her Sayfada Görünür */}
            <Footer />
          </div>
        </Router>
      </LanguageProvider>
    </ThemeProvider>
  );
}

export default App;