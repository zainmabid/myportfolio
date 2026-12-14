import React, { lazy, Suspense } from 'react';
import { ThemeProvider } from '@/components/ThemeContext';
import { BackgroundEffects } from '@/components/BackgroundEffects';
import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { Brands } from '@/components/Brands';
import { Advisory } from '@/components/Advisory';
import { Projects } from '@/components/Projects';
import { PhilosophyCallout } from '@/components/PhilosophyCallout';
import { Industries } from '@/components/Industries';
import { Experience } from '@/components/Experience';
import { Skills } from '@/components/Skills';
import { Education } from '@/components/Education';
import { Contact } from '@/components/Contact';

const Certifications = lazy(() =>
  import('@/components/Certifications').then((m) => ({ default: m.Certifications }))
);
const GoogleBadges = lazy(() =>
  import('@/components/GoogleBadges').then((m) => ({ default: m.GoogleBadges }))
);

const SectionFallback: React.FC<{ id: string; theme: 'light' | 'dark' }> = ({ id, theme }) => (
  <section
    id={id}
    data-section-theme={theme}
    className={`min-h-[420px] ${
      theme === 'dark'
        ? 'bg-[#0B1220] border-b border-slate-800'
        : 'bg-[#FBFBFA] border-b border-[#E2E8F0]'
    }`}
    aria-busy="true"
  />
);

export const App: React.FC = () => {
  return (
    <ThemeProvider>
      <div className="relative min-h-screen overflow-x-clip bg-[#FBFBFA] text-[#1A1A1A] antialiased selection:bg-slate-200 selection:text-slate-900">
        <BackgroundEffects />
        <Navbar />
        <main className="relative z-10">
          <Hero />
          <Brands />
          <Advisory />
          <Projects />
          <PhilosophyCallout />
          <Industries />
          <Experience />
          <Skills />
          <Suspense fallback={<SectionFallback id="credentials" theme="light" />}>
            <Certifications />
          </Suspense>
          <Suspense fallback={<SectionFallback id="badges" theme="dark" />}>
            <GoogleBadges />
          </Suspense>
          <Education />
        </main>
        <Contact />
      </div>
    </ThemeProvider>
  );
};

export default App;
