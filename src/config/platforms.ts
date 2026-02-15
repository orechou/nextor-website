export type Platform = 'macos' | 'windows' | 'linux' | 'appstore';

export interface PlatformConfig {
  id: Platform;
  name: string;
  icon: string;
  available: boolean;
  comingSoon?: boolean;
}

export const platforms: PlatformConfig[] = [
  {
    id: 'macos',
    name: 'macOS',
    icon: '/assets/images/icons/macos.svg',
    available: true
  },
  {
    id: 'windows',
    name: 'Windows',
    icon: '/assets/images/icons/windows.svg',
    available: false,
    comingSoon: true
  },
  {
    id: 'linux',
    name: 'Linux',
    icon: '/assets/images/icons/linux.svg',
    available: false,
    comingSoon: true
  },
  {
    id: 'appstore',
    name: 'App Store',
    icon: '/assets/images/icons/appstore.svg',
    available: false,
    comingSoon: true
  }
];
