// Sky gradient colors for different times of day
export const skyStages = {
  dawn: {
    top: '#FFE5EC',    // Soft pink
    middle: '#FFB4D2', // Rose
    bottom: '#FFCCB8'  // Peach
  },
  morning: {
    top: '#87CEEB',    // Sky blue
    middle: '#B0E2FF', // Light blue
    bottom: '#E0F6FF'  // Pale blue
  },
  afternoon: {
    top: '#87CEEB',    // Sky blue
    middle: '#B0E2FF', // Light blue
    bottom: '#E0F6FF'  // Pale blue
  },
  evening: {
    top: '#FFD700',    // Golden
    middle: '#FFA500', // Orange
    bottom: '#FFE5B4'  // Warm cream
  },
  dusk: {
    top: '#1e3a8a',    // Deep blue
    middle: '#4338ca',  // Purple-blue
    bottom: '#7c3aed'  // Purple
  },
  night: {
    top: '#0f172a',    // Very dark blue
    middle: '#1e1b4b',  // Dark indigo
    bottom: '#312e81'  // Indigo
  }
};

export interface SkyGradient {
  background: string;
  cloudOpacity: number;
}

// Get sky colors based on scroll progress (0-1)
export function getSkyColors(scrollProgress: number): SkyGradient {
  const stages = [
    { threshold: 0, stage: 'dawn' },
    { threshold: 0.2, stage: 'morning' },
    { threshold: 0.4, stage: 'afternoon' },
    { threshold: 0.6, stage: 'evening' },
    { threshold: 0.8, stage: 'dusk' },
    { threshold: 1, stage: 'night' }
  ];

  // Find current stage and next stage
  let currentStage = 'dawn';
  let nextStage = 'morning';
  let stageProgress = 0;

  for (let i = 0; i < stages.length - 1; i++) {
    if (scrollProgress >= stages[i].threshold && scrollProgress < stages[i + 1].threshold) {
      currentStage = stages[i].stage;
      nextStage = stages[i + 1].stage;
      const range = stages[i + 1].threshold - stages[i].threshold;
      stageProgress = (scrollProgress - stages[i].threshold) / range;
      break;
    }
  }

  if (scrollProgress >= 0.8) {
    currentStage = 'night';
    nextStage = 'night';
    stageProgress = 0;
  }

  // Interpolate between stages
  const currentColors = skyStages[currentStage as keyof typeof skyStages];
  const nextColors = skyStages[nextStage as keyof typeof skyStages];

  const top = interpolateColor(currentColors.top, nextColors.top, stageProgress);
  const middle = interpolateColor(currentColors.middle, nextColors.middle, stageProgress);
  const bottom = interpolateColor(currentColors.bottom, nextColors.bottom, stageProgress);

  // Cloud opacity varies by time of day
  const cloudOpacity = 1 - scrollProgress * 0.6;

  return {
    background: `linear-gradient(180deg, ${top} 0%, ${middle} 50%, ${bottom} 100%)`,
    cloudOpacity
  };
}

// Interpolate between two hex colors
function interpolateColor(color1: string, color2: string, factor: number): string {
  const c1 = hexToRgb(color1);
  const c2 = hexToRgb(color2);

  if (!c1 || !c2) return color1;

  const r = Math.round(c1.r + (c2.r - c1.r) * factor);
  const g = Math.round(c1.g + (c2.g - c1.g) * factor);
  const b = Math.round(c1.b + (c2.b - c1.b) * factor);

  return rgbToHex(r, g, b);
}

function hexToRgb(hex: string): { r: number; g: number; b: number } | null {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16)
      }
    : null;
}

function rgbToHex(r: number, g: number, b: number): string {
  return '#' + [r, g, b].map(x => x.toString(16).padStart(2, '0')).join('');
}
