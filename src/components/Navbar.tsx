import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { PORTFOLIO_DATA } from '@/data/content';

const NAV_LINKS = [
  { label: 'Expertise', href: '#expertise', id: 'expertise' },
  { label: 'Advisory', href: '#advisory', id: 'advisory' },
  { label: 'Industries', href: '#industries', id: 'industries' },
  { label: 'Career', href: '#experience', id: 'experience' },
  { label: 'Credentials', href: '#credentials', id: 'credentials' },
  { label: 'Contact', href: '#contact', id: 'contact' }
];

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  // navbarTheme is 'dark' when section background is light,
  // and 'light' when section background is dark.
  const [navbarTheme, setNavbarTheme] = useState<'light' | 'dark'>('dark');

  useEffect(() => {
    let ticking = false;

    const updateNavbarState = () => {
      setScrolled(window.scrollY > 20);

      // 1. Dynamic light/dark contrast inversion based on section behind navbar
      const checkY = 56;
      const sections = document.querySelectorAll<HTMLElement>('[data-section-theme]');
      let currentSectionTheme: 'light' | 'dark' = 'light';

      for (let i = 0; i < sections.length; i++) {
        const rect = sections[i].getBoundingClientRect();
        if (rect.top <= checkY && rect.bottom > checkY) {
          currentSectionTheme = (sections[i].dataset.sectionTheme as 'light' | 'dark') || 'light';
          break;
        }
      }

      setNavbarTheme(currentSectionTheme === 'light' ? 'dark' : 'light');

      // 2. Subtle active-section scroll tracking
      const scrollMarker = window.innerHeight * 0.28;
      let currentActive = '';

      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= scrollMarker && rect.bottom > 80) {
          currentActive = link.id;
        }
      }

      // Highlight Contact when scrolled to the bottom of the page
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 48) {
        currentActive = 'contact';
      }

      setActiveSection(currentActive);
      ticking = false;
    };

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateNavbarState);
        ticking = true;
      }
    };

    updateNavbarState();

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  const isDark = navbarTheme === 'dark';

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-300 ${
        isDark
          ? scrolled
            ? 'bg-[#0B1220]/95 backdrop-blur-md border-b border-slate-800 shadow-lg'
            : 'bg-[#0B1220]/90 backdrop-blur-md border-b border-slate-800/80 shadow-md'
          : scrolled
            ? 'bg-[#FBFBFA]/95 backdrop-blur-md border-b border-[#E2E8F0] shadow-sm'
            : 'bg-[#FBFBFA]/90 backdrop-blur-md border-b border-[#E2E8F0]/80 shadow-xs'
      }`}
    >
      <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-[74px]">
          {/* Left: ZMA Brand Logo & Executive Identity */}
          <a
            href="#"
            className="flex items-center gap-3 group focus-visible:outline-none"
            aria-label="Back to top"
          >
            <div
              className={`h-8 sm:h-9 px-2 py-0.5 rounded-lg bg-white shadow-xs flex items-center justify-center shrink-0 transition-all ${
                isDark
                  ? 'border border-slate-700 group-hover:border-[#2DD4BF]/60'
                  : 'border border-[#E2E8F0] group-hover:border-[#0F766E]/50'
              }`}
            >
              <img
                src="/logos/zma.png"
                alt="Zain M. Abid - ZMA Logo"
                className="h-full w-auto object-contain"
              />
            </div>
            <div className="flex flex-col text-left">
              <span
                className={`font-heading font-bold text-sm sm:text-base tracking-[-0.02em] transition-colors ${
                  isDark
                    ? 'text-white group-hover:text-slate-200'
                    : 'text-[#1A1A1A] group-hover:text-slate-700'
                }`}
              >
                {PORTFOLIO_DATA.person.name}
              </span>
              <span
                className={`font-mono text-[9px] sm:text-[10px] uppercase tracking-wider transition-colors ${
                  isDark ? 'text-slate-400' : 'text-[#475569]'
                }`}
              >
                Technology Leadership &amp; Architecture
              </span>
            </div>
          </a>

          {/* Right: Desktop Navigation Links with Subtle Active Indicator */}
          <div className="hidden md:flex items-center">
            <nav className="flex items-center gap-6" aria-label="Main Navigation">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    aria-current={isActive ? 'true' : undefined}
                    className={`relative text-xs uppercase font-mono tracking-wider transition-colors py-1.5 ${
                      isActive
                        ? isDark
                          ? 'text-[#2DD4BF] font-semibold'
                          : 'text-[#0F766E] font-semibold'
                        : isDark
                          ? 'text-slate-300 hover:text-white font-medium'
                          : 'text-[#475569] hover:text-[#1A1A1A] font-medium'
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <span
                        className={`absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full transition-all ${
                          isDark ? 'bg-[#2DD4BF]' : 'bg-[#0F766E]'
                        }`}
                        aria-hidden="true"
                      />
                    )}
                  </a>
                );
              })}
            </nav>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="flex items-center md:hidden">
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className={`p-2.5 rounded-xl border transition-colors cursor-pointer ${
                isDark
                  ? 'border-slate-700 bg-slate-800/90 text-white hover:bg-slate-700'
                  : 'border-[#E2E8F0] bg-white text-[#1A1A1A] hover:bg-slate-100'
              }`}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Improved Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          className={`md:hidden border-b px-4 py-4 shadow-xl text-left transition-colors ${
            isDark
              ? 'border-slate-800 bg-[#0B1220]/98 backdrop-blur-md'
              : 'border-[#E2E8F0] bg-[#FBFBFA]/98 backdrop-blur-md'
          }`}
        >
          <nav className="flex flex-col space-y-1" aria-label="Mobile Navigation">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  aria-current={isActive ? 'true' : undefined}
                  className={`flex items-center justify-between font-mono text-xs uppercase tracking-wider px-3.5 py-3 rounded-xl transition-colors ${
                    isActive
                      ? isDark
                        ? 'bg-[#131B2E] text-[#2DD4BF] font-semibold border border-slate-800'
                        : 'bg-white text-[#0F766E] font-semibold border border-[#E2E8F0] shadow-2xs'
                      : isDark
                        ? 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                        : 'text-[#475569] hover:text-[#1A1A1A] hover:bg-white'
                  }`}
                >
                  <span>{link.label}</span>
                  {isActive && (
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        isDark ? 'bg-[#2DD4BF]' : 'bg-[#0F766E]'
                      }`}
                      aria-hidden="true"
                    />
                  )}
                </a>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
};
