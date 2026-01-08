// src/components/ui/SkillBar.jsx
import React from 'react';
import * as FaIcons from 'react-icons/fa';
import * as SiIcons from 'react-icons/si';
import * as IoIcons from 'react-icons/io5';
import * as VscIcons from 'react-icons/vsc';
import './UIComponents.css';

const SkillBar = ({ name, level, icon }) => {
    // Dinamik ikon seçimi
    const getIcon = (iconName) => {
        if (!iconName) return null;

        // Fa ikonları
        if (iconName.startsWith('Fa')) {
            const IconComponent = FaIcons[iconName];
            return IconComponent ? <IconComponent /> : null;
        }
        // Si ikonları
        if (iconName.startsWith('Si')) {
            const IconComponent = SiIcons[iconName];
            return IconComponent ? <IconComponent /> : null;
        }
        // Io ikonları
        if (iconName.startsWith('Io')) {
            const IconComponent = IoIcons[iconName];
            return IconComponent ? <IconComponent /> : null;
        }
        // Vsc ikonları (VS Code)
        if (iconName.startsWith('Vsc')) {
            const IconComponent = VscIcons[iconName];
            return IconComponent ? <IconComponent /> : null;
        }
        return null;
    };

    return (
        <div className="skill-bar-item">
            <div className="skill-bar-header">
                <div className="skill-info">
                    <span className="skill-icon">{getIcon(icon)}</span>
                    <span className="skill-name">{name}</span>
                </div>
                <span className="skill-percentage">{level}%</span>
            </div>
            <div className="skill-bar-track">
                <div
                    className="skill-bar-fill"
                    style={{ width: `${level}%` }}
                ></div>
            </div>
        </div>
    );
};

export default SkillBar;
