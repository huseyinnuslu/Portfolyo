// src/components/ui/ProjectCard.jsx
import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { FaGithub, FaExternalLinkAlt, FaEye } from 'react-icons/fa';

const ProjectCard = ({ project, onClick }) => {
  const { t } = useLanguage();

  const handleCardClick = (e) => {
    // Link tıklamalarında modal açılmasın
    if (e.target.tagName === 'A' || e.target.closest('a')) {
      return;
    }
    if (onClick) onClick();
  };

  return (
    <div className="project-card" onClick={handleCardClick}>
      {/* Proje Resmi Alanı */}
      <div className="card-image">
        {project.image ? (
          <img
            src={project.image}
            alt={project.title}
            className="project-img"
          />
        ) : (
          <div className="placeholder-img">{project.title.charAt(0)}</div>
        )}

        {/* Overlay - Detay Butonu */}
        <div className="card-overlay">
          <button className="view-details-btn">
            <FaEye /> {t('projects.viewDetails')}
          </button>
        </div>
      </div>

      <div className="card-content">
        <span className="project-category">{project.category}</span>
        <h3 className="project-title">{project.title}</h3>
        <p className="project-desc">{project.description}</p>

        {/* Teknolojiler */}
        <div className="tech-tags">
          {project.technologies.slice(0, 4).map((tech, index) => (
            <span key={index} className="tech-tag">{tech}</span>
          ))}
          {project.technologies.length > 4 && (
            <span className="tech-tag tech-more">+{project.technologies.length - 4}</span>
          )}
        </div>

        {/* Butonlar */}
        <div className="card-actions">
          {project.githubUrl && (
            <a href={project.githubUrl} target="_blank" rel="noreferrer" className="btn-small">
              <FaGithub /> GitHub
            </a>
          )}
          {project.demoUrl && (
            <a href={project.demoUrl} target="_blank" rel="noreferrer" className="btn-small btn-outline">
              <FaExternalLinkAlt /> Demo
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;