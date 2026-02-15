'use client';

import React, { useMemo, useState, useEffect } from 'react';
import { useScrollProgress } from '@/hooks';
import { getSkyColors } from '@/utils/skyColors';
import './SkyBackground.css';

export const SkyBackground: React.FC = () => {
  const [isClient, setIsClient] = useState(false);
  const scrollProgress = useScrollProgress();

  // Ensure we only generate random positions on client once
  useEffect(() => {
    setIsClient(true);
  }, []);

  const { background, cloudOpacity } = useMemo(
    () => getSkyColors(scrollProgress),
    [scrollProgress]
  );

  // Generate star positions once on client
  const stars = useMemo(() => {
    if (!isClient) return [];
    return Array.from({ length: 100 }, () => ({
      left: Math.random() * 100,
      top: Math.random() * 60,
      animationDelay: Math.random() * 3,
      animationDuration: 2 + Math.random() * 3
    }));
  }, [isClient]);

  if (!isClient) {
    return null; // Don't render on server to avoid hydration mismatch
  }

  return (
    <div className="sky-background" style={{ background }}>
      {/* Stars for night time */}
      <div className="stars" style={{ opacity: Math.max(0, (scrollProgress - 0.7) * 3.33) }}>
        {stars.map((star, i) => (
          <div
            key={i}
            className="star"
            style={{
              left: `${star.left}%`,
              top: `${star.top}%`,
              animationDelay: `${star.animationDelay}s`,
              animationDuration: `${star.animationDuration}s`
            }}
          />
        ))}
      </div>

      {/* Cloud layers */}
      <div className="clouds" style={{ opacity: cloudOpacity }}>
        {/* Back layer - slower */}
        <div className="cloud-layer cloud-layer-back">
          {Array.from({ length: 5 }, (_, i) => (
            <div
              key={`back-${i}`}
              className="cloud cloud-large"
              style={{
                left: `${i * 25}%`,
                top: `${10 + i * 8}%`,
                animationDelay: `${i * 1.5}s`
              }}
            />
          ))}
        </div>

        {/* Middle layer */}
        <div className="cloud-layer cloud-layer-middle">
          {Array.from({ length: 6 }, (_, i) => (
            <div
              key={`middle-${i}`}
              className="cloud cloud-medium"
              style={{
                left: `${i * 20}%`,
                top: `${20 + i * 6}%`,
                animationDelay: `${i * 2}s`
              }}
            />
          ))}
        </div>

        {/* Front layer - faster */}
        <div className="cloud-layer cloud-layer-front">
          {Array.from({ length: 4 }, (_, i) => (
            <div
              key={`front-${i}`}
              className="cloud cloud-small"
              style={{
                left: `${i * 30}%`,
                top: `${15 + i * 10}%`,
                animationDelay: `${i * 1}s`
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
