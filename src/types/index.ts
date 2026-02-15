// Component Props Types
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  children: React.ReactNode;
}

export interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}

export interface AnimatedTextProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

// Feature Types
export interface Feature {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

// Sky Types
export interface SkyColors {
  top: string;
  middle: string;
  bottom: string;
}

export interface SkyStage {
  name: string;
  colors: SkyColors;
  cloudOpacity: number;
  cloudSpeed: number;
}

// Navigation Types
export interface NavItem {
  label: string;
  href: string;
}

export interface HeaderProps {
  currentPath?: string;
}

// Section Types
export interface SectionProps {
  id?: string;
  children: React.ReactNode;
  className?: string;
}
