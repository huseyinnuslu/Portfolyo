// src/pages/Projects.jsx
import React, { useState } from 'react';
import ProjectCard from '../components/ui/ProjectCard';
import Modal from '../components/ui/Modal';
import projectData from '../data/projects.json';
import { useLanguage } from '../context/LanguageContext';
import '../styles/Projects.css';

const Projects = () => {
  const { t, language } = useLanguage();
  const [filter, setFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  // Kategorileri otomatik bul
  const categories = ['All', ...new Set(projectData.map(item => item.category))];

  const filteredProjects = filter === 'All'
    ? projectData
    : projectData.filter(project => project.category === filter);

  // Modal açma fonksiyonu
  const openModal = (project) => {
    setSelectedProject(project);
  };

  // Modal kapatma fonksiyonu
  const closeModal = () => {
    setSelectedProject(null);
  };

  return (
    <div className="container page-section">
      <h1 className="section-title">{t('projects.title')}</h1>

      {/* Filtreleme Butonları */}
      <div className="filter-buttons">
        {categories.map((cat, index) => (
          <button
            key={index}
            className={`filter-btn ${filter === cat ? 'active' : ''}`}
            onClick={() => setFilter(cat)}
          >
            {cat === 'All' ? t('projects.all') : cat}
          </button>
        ))}
      </div>

      {/* Proje Listesi */}
      <div className="projects-grid">
        {filteredProjects.map((project) => (
          <ProjectCard
            key={project.id}
            project={{
              ...project,
              title: language === 'tr' ? project.titleTR : project.titleEN,
              description: language === 'tr' ? project.descriptionTR : project.descriptionEN
            }}
            onClick={() => openModal(project)}
          />
        ))}
      </div>

      {/* Proje Detay Modalı */}
      {selectedProject && (
        <Modal
          project={selectedProject}
          onClose={closeModal}
        />
      )}
    </div>
  );
};

export default Projects;