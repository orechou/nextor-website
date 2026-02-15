'use client';

import { Header, Footer, SkyBackground } from '@/components';
import { HeroSection, FeaturesSection } from '@/components/home';

export default function HomePage() {
  return (
    <>
      <SkyBackground />
      <Header />

      <main>
        <HeroSection />
        <FeaturesSection />
      </main>

      <Footer />
    </>
  );
}
