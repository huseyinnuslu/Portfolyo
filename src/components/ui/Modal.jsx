// src/components/ui/Modal.jsx
import React, { useEffect } from 'react';
import { FaTimes, FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import { useLanguage } from '../../context/LanguageContext';
import './Modal.css';

const Modal = ({ project, onClose }) => {
    const { t, language } = useLanguage();

    // ESC tuşu ile kapatma
    useEffect(() => {
        const handleEsc = (e) => {
            if (e.key === 'Escape') onClose();
        };
        document.addEventListener('keydown', handleEsc);

        // Body scroll'u engelle
        document.body.style.overflow = 'hidden';

        return () => {
            document.removeEventListener('keydown', handleEsc);
            document.body.style.overflow = 'unset';
        };
    }, [onClose]);

    // Overlay'e tıklayınca kapat
    const handleOverlayClick = (e) => {
        if (e.target.classList.contains('modal-overlay')) {
            onClose();
        }
    };

    if (!project) return null;

    const title = language === 'tr' ? project.titleTR : project.titleEN;
    const description = language === 'tr' ? project.descriptionTR : project.descriptionEN;

    return (
        <div className="modal-overlay" onClick={handleOverlayClick}>
            <div className="modal-content">
                {/* Kapat Butonu */}
                <button className="modal-close-btn" onClick={onClose} aria-label="Close">
                    <FaTimes />
                </button>

                {/* Proje Resmi */}
                <div className="modal-image">
                    {project.image ? (
                        <img src={project.image} alt={title} />
                    ) : (
                        <div className="modal-placeholder">{title.charAt(0)}</div>
                    )}
                </div>

                {/* İçerik */}
                <div className="modal-body">
                    <span className="modal-category">{project.category}</span>
                    <h2 className="modal-title">{title}</h2>
                    <p className="modal-description">{description}</p>

                    {/* Teknolojiler */}
                    <div className="modal-tech-section">
                        <h4>{t('modal.technologies')}</h4>
                        <div className="modal-tech-tags">
                            {project.technologies.map((tech, index) => (
                                <span key={index} className="modal-tech-tag">{tech}</span>
                            ))}
                        </div>
                    </div>

                    {/* Butonlar */}
                    <div className="modal-actions">
                        {project.githubUrl && (
                            <a
                                href={project.githubUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="modal-btn modal-btn-primary"
                            >
                                <FaGithub /> {t('modal.viewCode')}
                            </a>
                        )}
                        {project.demoUrl && (
                            <a
                                href={project.demoUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="modal-btn modal-btn-outline"
                            >
                                <FaExternalLinkAlt /> {t('modal.liveDemo')}
                            </a>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Modal;
