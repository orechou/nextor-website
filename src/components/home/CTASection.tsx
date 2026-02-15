'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui';
import { useInView } from '@/hooks';
import './CTASection.css';

export const CTASection: React.FC = () => {
  const [ref, isInView] = useInView({ threshold: 0.3, triggerOnce: true });
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle email submission
    console.log('Email submitted:', email);
    setEmail('');
  };

  return (
    <section ref={ref} className={`cta-section ${isInView ? 'visible' : ''}`}>
      <div className="cta-container">
        <div className="cta-content">
          {/* Background decoration */}
          <div className="cta-decoration">
            <div className="decoration-circle decoration-1"></div>
            <div className="decoration-circle decoration-2"></div>
            <div className="decoration-circle decoration-3"></div>
          </div>

          {/* Content */}
          <div className="cta-inner">
            <h2 className="cta-title">
              准备好开启你的
              <span className="title-highlight">写作之旅</span>
              了吗？
            </h2>

            <p className="cta-subtitle">
              Nextor 完全免费开源，现在就下载体验。
              <br />
              加入我们的社区，与数千名创作者一起写作。
            </p>

            {/* Email Form */}
            <form className="cta-form" onSubmit={handleSubmit}>
              <input
                type="email"
                placeholder="输入你的邮箱..."
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="cta-input"
                required
              />
              <Button type="submit" size="lg" className="cta-button">
                免费下载
              </Button>
            </form>

            {/* Trust badges */}
            <div className="cta-trust">
              <div className="trust-badge">
                <svg className="trust-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <span>开源免费</span>
              </div>
              <div className="trust-badge">
                <svg className="trust-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <span>隐私安全</span>
              </div>
              <div className="trust-badge">
                <svg className="trust-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <span>跨平台支持</span>
              </div>
            </div>

            {/* Download stats */}
            <div className="cta-stats">
              <div className="stat-item">
                <div className="stat-value">10K+</div>
                <div className="stat-label">活跃用户</div>
              </div>
              <div className="stat-item">
                <div className="stat-value">4.9</div>
                <div className="stat-label">用户评分</div>
              </div>
              <div className="stat-item">
                <div className="stat-value">50+</div>
                <div className="stat-label">主题样式</div>
              </div>
            </div>
          </div>
        </div>

        {/* Platform links */}
        <div className="platform-links">
          <a href="#" className="platform-link">
            <svg className="platform-icon" viewBox="0 0 24 24" fill="currentColor">
              <path d="M0 3.449L9.75 2.1v9.451H0m10.949-9.602L24 0v11.4H10.949M0 12.6h9.75v9.451L0 20.699M10.949 12.6H24V24l-12.9-1.801"/>
            </svg>
            <span>Windows</span>
          </a>
          <a href="#" className="platform-link">
            <svg className="platform-icon" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12.015 2.008L12.002 2c-5.523 0-10 4.477-10 10s4.477 10 10 10 10-4.477 10-10-4.477-10-10-10zm7.29 9.992c-.911.024-2.341.124-2.966.276-.323.081-.553.376-.553.703v6.902a.782.782 0 00.777.777h2.332a.782.782 0 00.777-.777v-7.27a.782.782 0 00-.366-.611z"/>
            </svg>
            <span>macOS</span>
          </a>
          <a href="#" className="platform-link">
            <svg className="platform-icon" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12.504 0c-.155 0-.315.008-.48.021-4.226.333-3.105 4.807-3.17 6.298-.076 1.092-.3 1.953-1.05 3.02-.885 1.051-2.127 2.75-2.716 4.521-.278.832-.41 1.684-.287 2.489a.424.424 0 00-.11.135c-.26.268-.45.6-.539.953-.207.857-.083 1.94.264 2.988.349 1.056.949 2.07 1.842 2.655.357.232.77.332 1.198.276.182.56.466 1.102.834 1.578.525.674 1.196 1.165 1.906 1.36.032.009.065.013.098.013a.36.36 0 00.146-.031c.896-.383 1.556-.984 2.01-1.717.453.733 1.114 1.334 2.01 1.717a.36.36 0 00.146.031c.033 0 .066-.004.098-.013.71-.195 1.381-.686 1.906-1.36.368-.476.652-1.018.834-1.578.428.056.841-.044 1.198-.276.893-.585 1.493-1.599 1.842-2.655.347-1.047.471-2.13.264-2.988-.09-.353-.28-.685-.539-.953a.424.424 0 00-.11-.135c.123-.805-.009-1.657-.287-2.489-.589-1.77-1.831-3.47-2.716-4.521-.75-1.067-.974-1.928-1.05-3.02-.065-1.491 1.056-5.965-3.17-6.298-.165-.013-.325-.021-.48-.021zm0 .48c.15 0 .303.007.46.02 3.316.261 2.351 3.815 2.421 5.338.08 1.16.33 2.127 1.117 3.242.883 1.048 2.1 2.712 2.674 4.436.267.802.38 1.6.237 2.355-.004.02.003.04.018.055.25.25.416.564.494.877.178.738.062 1.76-.266 2.75-.329.99-.902 1.948-1.738 2.498-.27.176-.57.242-.873.197-.072.005-.123.07-.133.14-.17.565-.446 1.097-.803 1.56-.493.637-1.125 1.096-1.768 1.27-.845-.36-1.51-.956-1.964-1.688l-.002-.002c-.355-.546-.602-1.15-.748-1.775a.118.118 0 00-.115-.09.118.118 0 00-.088.034l-.002.002c-.454.732-1.12 1.328-1.964 1.688-.643-.174-1.275-.633-1.768-1.27-.357-.463-.633-.995-.803-1.56-.01-.07-.06-.135-.133-.14-.303.045-.603-.021-.873-.197-.836-.55-1.409-1.508-1.738-2.498-.328-.99-.444-2.012-.266-2.75.078-.313.244-.627.494-.877.015-.015.022-.035.018-.055-.143-.755-.03-1.553.237-2.355.574-1.724 1.791-3.388 2.674-4.436.787-1.115 1.037-2.082 1.117-3.242.07-1.523-.895-5.077 2.421-5.338.157-.013.31-.02.46-.02z"/>
            </svg>
            <span>Linux</span>
          </a>
        </div>
      </div>
    </section>
  );
};
