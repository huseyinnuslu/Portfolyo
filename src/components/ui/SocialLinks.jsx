// src/components/ui/SocialLinks.jsx
import React from 'react';
import { FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa';
import './UIComponents.css';

const SocialLinks = ({ social, size = 'medium' }) => {
  if (!social) return null;

  return (
    <div className={`social-links social-links-${size}`}>
      {social.github && (
        <a 
          href={social.github} 
          target="_blank" 
          rel="noreferrer" 
          aria-label="GitHub"
          className="social-link"
        >
          <FaGithub />
        </a>
      )}
      {social.linkedin && (
        <a 
          href={social.linkedin} 
          target="_blank" 
          rel="noreferrer" 
          aria-label="LinkedIn"
          className="social-link"
        >
          <FaLinkedin />
        </a>
      )}
      {social.twitter && (
        <a 
          href={social.twitter} 
          target="_blank" 
          rel="noreferrer" 
          aria-label="Twitter"
          className="social-link"
        >
          <FaTwitter />
        </a>
      )}
    </div>
  );
};

export default SocialLinks;
