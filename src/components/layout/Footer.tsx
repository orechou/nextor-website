'use client';

import React from 'react';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';
import './Footer.css';

export const Footer: React.FC = () => {
  const t = useTranslations('footer');

  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Logo & Tagline */}
        <div className="footer-brand">
          <Link href="/" className="footer-logo">
            <img src="/logo.svg" alt="Nextor" className="footer-logo-icon" />
            <span className="footer-logo-text">Nextor</span>
          </Link>
          <p className="footer-tagline">
            {t('tagline')}
          </p>
        </div>

        {/* Social Links */}
        <div className="footer-social">
          <a href="https://x.com/OreoChou" target="_blank" rel="noopener noreferrer" className="social-link">
            <img src="/assets/images/icons/x.svg" alt="X" className="social-icon" />
          </a>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="footer-bottom">
        <p className="footer-copyright">
          {t('copyright')}
        </p>
      </div>
    </footer>
  );
};
