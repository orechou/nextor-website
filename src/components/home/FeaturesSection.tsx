'use client';

import React from 'react';
import { useTranslations } from 'next-intl';
import { Card } from '@/components/ui';
import { useInView } from '@/hooks';
import Image from 'next/image';
import './FeaturesSection.css';

export const FeaturesSection: React.FC = () => {
  const t = useTranslations('features');
  const [ref, isInView] = useInView({ threshold: 0.1, triggerOnce: true });

  const features = [
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M9 12h6m-6 4h12a2 2 0 01-2-2V5a2 2 0 01-2-2H6a2 2 0 01-2 2v14a2 2 0 012 2z" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      title: t('items.themes.title'),
      description: t('items.themes.description')
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M10 20l4-16m4 4l-4-4" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      title: t('items.highlight.title'),
      description: t('items.highlight.description')
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M9 7h6m-6 4h6a2 2 0 002 2v8a2 2 0 002-2H6a2 2 0 00-2-2V9a2 2 0 00-2-2z" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      title: t('items.math.title'),
      description: t('items.math.description')
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="3" width="18" height="18" rx="2" ry="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M3 9h18M9 21V9" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      title: t('items.mermaid.title'),
      description: t('items.mermaid.description')
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 012 21a9.003 9.003 0 018-3.354 5.646z" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      title: t('items.darkmode.title'),
      description: t('items.darkmode.description')
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M21 21l-6-6m2-5l7-7M4 10l6 6" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      title: t('items.findreplace.title'),
      description: t('items.findreplace.description')
    }
  ];

  return (
    <section id="features" ref={ref} className={`features-section ${isInView ? 'visible' : ''}`}>
      <div className="features-container">

        {/* Theme Switch Section */}
        <div className="feature-block">
          <div className="feature-header">
            <h2 className="feature-title">
              <span className="title-accent">{t('themesTitle')}</span>
              <span>{t('themesSubtitle')}</span>
            </h2>
            <p className="feature-desc">
              {t('themesDesc')}
            </p>
          </div>
          <div className="theme-showcase">
            <div className="theme-screenshot">
              <Image
                src="/assets/images/screenshots/light_mode.png"
                alt="Nextor Light Mode"
                width={1200}
                height={750}
                className="screenshot-image"
                priority
              />
              <div className="screenshot-label">{t('lightMode')}</div>
            </div>
            <div className="theme-screenshot">
              <Image
                src="/assets/images/screenshots/dark_mode.png"
                alt="Nextor Dark Mode"
                width={1200}
                height={750}
                className="screenshot-image"
                priority
              />
              <div className="screenshot-label dark">{t('darkMode')}</div>
            </div>
          </div>
        </div>

        {/* WeChat Export Section */}
        <div className="feature-block">
          <div className="feature-header">
            <h2 className="feature-title">
              <span className="title-accent">{t('wechatTitle')}</span>
              <span>{t('wechatSubtitle')}</span>
            </h2>
            <p className="feature-desc">
              {t('wechatDesc')}
            </p>
          </div>
          <div className="wechat-showcase">
            <div className="wechat-screenshot">
              <Image
                src="/assets/images/screenshots/export_wechat.png"
                alt="WeChat Export"
                width={1200}
                height={800}
                className="screenshot-image"
                priority
              />
            </div>
          </div>
        </div>

        {/* Features Grid */}
        <div className="features-section-title">
          <h2 className="section-title">
            <span className="title-accent">{t('moreTitle')}</span>
            <span>{t('moreSubtitle')}</span>
          </h2>
        </div>

        <div className="features-grid">
          {features.map((feature, index) => (
            <Card
              key={index}
              hover
              className="feature-card"
            >
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-description">{feature.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
