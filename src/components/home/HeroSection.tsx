'use client';

import React, { useState } from 'react';
import { useTranslations } from 'next-intl';
import { useInView } from '@/hooks';
import Image from 'next/image';
import { platforms } from '@/config/platforms';
import './HeroSection.css';

type Platform = 'macos' | 'windows' | 'linux' | 'appstore';

export const HeroSection: React.FC = () => {
  const t = useTranslations('hero');
  const tc = useTranslations('common');
  const [ref, isInView] = useInView({ threshold: 0.3 });
  const [selectedPlatform, setSelectedPlatform] = useState<Platform>('macos');

  return (
    <section ref={ref} className={`hero-section ${isInView ? 'visible' : ''}`}>
      <div className="hero-container">
        <div className="hero-image">
          <div className="hero-screenshot">
            <Image
              src="/assets/images/hero/hero.png"
              alt="Nextor Markdown Editor"
              width={1200}
              height={600}
              className="screenshot-img"
              priority
            />
          </div>
        </div>

        <div className="hero-content">
          <h1 className="hero-title">
            <span className="title-line">{t('title1')}<span className="highlight-next">{t('titleHighlight')}</span>t</span>
            <span className="title-line">Markdown edi<span className="highlight-tor">{t('titleHighlight2')}</span></span>
          </h1>

          <p className="hero-subtitle">
            {t('subtitle1')}
            <br />
            {t('subtitle2')}
            <br />
            {t('subtitle3')}
          </p>

          <div className="platform-download">
            <div className="platform-label">{t('selectPlatform')}</div>
            <div className="platform-buttons">
              {platforms.map((platform) => (
                <button
                  key={platform.id}
                  className={`platform-button ${selectedPlatform === platform.id ? 'active' : ''} ${!platform.available ? 'disabled' : ''}`}
                  onClick={() => platform.available && setSelectedPlatform(platform.id)}
                  disabled={!platform.available}
                >
                  <img src={platform.icon} alt={platform.name} className="platform-icon" />
                  <span className="platform-name">{platform.name}</span>
                  {platform.comingSoon && <span className="platform-badge">{tc('comingSoon')}</span>}
                </button>
              ))}
            </div>
          </div>

          <div className="hero-trust">
            <div className="trust-item">
              <svg className="trust-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span>{t('trust.opensource')}</span>
            </div>
            <div className="trust-item">
              <svg className="trust-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span>{t('trust.privacy')}</span>
            </div>
            <div className="trust-item">
              <svg className="trust-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M13 10V3L4 14h7v7l9-11h-7z" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span>{t('trust.lightweight')}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="scroll-indicator">
        <div className="scroll-arrow"></div>
        <div className="scroll-arrow"></div>
      </div>
    </section>
  );
};
