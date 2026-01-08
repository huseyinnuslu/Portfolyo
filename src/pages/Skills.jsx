// src/pages/Skills.jsx
import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import skillsData from '../data/skills.json';
import SkillBar from '../components/ui/SkillBar';
import '../styles/Skills.css';

const Skills = () => {
  const { t, language } = useLanguage();

  return (
    <div className="container page-section">
      <h1 className="section-title">{t('skills.title')}</h1>
      <p className="skills-description">{t('skills.description')}</p>

      <div className="skills-container">
        {skillsData.map((category, catIndex) => (
          <div key={catIndex} className="skill-category">
            <h3 className="category-title">
              {language === 'tr' ? category.categoryTR : category.categoryEN}
            </h3>
            <div className="skills-list">
              {category.items.map((skill, skillIndex) => (
                <SkillBar
                  key={skillIndex}
                  name={skill.name}
                  level={skill.level}
                  icon={skill.icon}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Skills;