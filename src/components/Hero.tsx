import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ArrowDownRight, ExternalLink } from 'lucide-react';
import { PORTFOLIO_DATA } from '@/data/content';

export const Hero: React.FC = () => {
  const { person, heroHeadline, vCard } = PORTFOLIO_DATA;
  const statements = heroHeadline.rotatingStatements;
  const intervalMs = heroHeadline.rotationIntervalMs ?? 3800;

  const shouldReduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Automatic rotation every 3.5-4s; pauses on hover and respects prefers-reduced-motion
  useEffect(() => {
    if (shouldReduceMotion || isPaused || statements.length <= 1) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % statements.length);
    }, intervalMs);

    return () => window.clearInterval(timer);
  }, [shouldReduceMotion, isPaused, statements.length, intervalMs]);

  const activeStatement = statements[activeIndex] || statements[0] || '';

  // Staggered clip-path & Y-axis reveal easing as specified: cubic-bezier(0.16, 1, 0.3, 1)
  const easeCurve = [0.16, 1, 0.3, 1] as const;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.14,
        delayChildren: 0.1
      }
    }
  };

  const lineVariants = {
    hidden: { opacity: 0, y: 32 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: easeCurve }
    }
  };

  const photoVariants = {
    hidden: { opacity: 0, scale: 1.05 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.9, ease: easeCurve }
    }
  };

  return (
    <section
      data-section-theme="light"
      className="min-h-[100svh] w-full overflow-x-clip flex items-center pt-20 pb-10 sm:pt-24 sm:pb-12 border-b border-[#E2E8F0] bg-[#FBFBFA]"
    >
      <motion.div
        className="w-full min-w-0 max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8 text-left"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* 2-Column Split Layout (60% Text / 40% Visual Asset) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column (60% ~ 7 cols in 12-col grid) */}
          <div className="lg:col-span-7 min-w-0 flex flex-col justify-center">
            {/* Refined Editorial Eyebrow */}
            <motion.div variants={lineVariants} className="mb-4 sm:mb-5">
              <span className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white border border-[#E2E8F0] font-mono text-[11px] uppercase tracking-[0.14em] text-[#0F172A] shadow-2xs">
                <span className="w-1.5 h-1.5 rounded-full bg-[#0F766E]" aria-hidden="true" />
                <span>Executive Technology Leadership</span>
              </span>
            </motion.div>

            {/* Main Headline (Single H1 on Page with Dynamic Rotating Executive Statements) */}
            <motion.div
              variants={lineVariants}
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              onFocus={() => setIsPaused(true)}
              onBlur={() => setIsPaused(false)}
            >
              <h1 className="font-heading text-[1.75rem] sm:text-4xl lg:text-[clamp(2.25rem,3.5vw,3.3rem)] font-bold tracking-[-0.02em] text-[#1A1A1A] leading-[1.15] max-w-full break-words">
                <span className="sr-only">
                  Zain M. Abid — Solutions Architect &amp; Enterprise Automation Consultant.{' '}
                </span>
                <span className="block text-[#1A1A1A]">
                  {heroHeadline.staticPrefix}
                </span>

                {/* Stable CSS Grid Stack: Locks Exact Tallest Headline Height to Prevent Layout Jump */}
                <span
                  className="grid grid-cols-1 mt-1 sm:mt-1.5 w-full min-w-0"
                  aria-live="polite"
                  aria-atomic="true"
                >
                  {/* Invisible height-reserver placeholders for every statement */}
                  {statements.map((statement, idx) => (
                    <span
                      key={`sizer-${idx}`}
                      aria-hidden="true"
                      className="invisible pointer-events-none select-none col-start-1 row-start-1 pb-1 min-w-0"
                    >
                      {statement}
                    </span>
                  ))}

                  {/* Active animated rotating headline in restrained executive teal */}
                  <span className="col-start-1 row-start-1 relative overflow-hidden pb-1 min-w-0">
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.span
                        key={activeStatement}
                        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -12 }}
                        transition={{
                          duration: shouldReduceMotion ? 0 : 0.45,
                          ease: easeCurve
                        }}
                        className="block text-[#0F766E] underline decoration-[#0F766E]/25 underline-offset-8"
                      >
                        {activeStatement}
                      </motion.span>
                    </AnimatePresence>
                  </span>
                </span>
              </h1>
            </motion.div>

            {/* Executive Positioning Sub-text Spanning All 5 Core Capabilities */}
            <motion.p
              variants={lineVariants}
              className="mt-4 sm:mt-5 text-sm sm:text-base lg:text-[17px] text-[#475569] font-normal leading-relaxed max-w-xl"
            >
              10+ years aligning technology leadership, enterprise software architecture, and digital transformation with measurable business growth—bridging cloud &amp; ERP ecosystems with RFID, IoT, and industrial automation.
            </motion.p>

            {/* Direct Action Buttons */}
            <motion.div
              variants={lineVariants}
              className="mt-6 sm:mt-7 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#0F172A] hover:bg-[#1E293B] text-white font-medium text-sm transition-all shadow-sm"
              >
                <span>Work with me</span>
                <ArrowDownRight className="w-4 h-4 text-[#2DD4BF]" />
              </a>

              <a
                href={person.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white hover:bg-slate-50 text-[#1A1A1A] border border-[#E2E8F0] hover:border-slate-300 font-medium text-sm transition-colors shadow-xs"
              >
                <span>LinkedIn</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#475569]" />
              </a>
            </motion.div>

            {/* Space-Constrained Executive Credentials Area (Preserves Viewport Height) */}
            <motion.div
              variants={lineVariants}
              className="mt-5 pt-3.5 border-t border-[#E2E8F0] space-y-2.5"
            >
              {/* Compact Inline Track-Record Metrics */}
              <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-xs font-mono text-[#475569]">
                <span className="inline-flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#0F766E] shrink-0" aria-hidden="true" />
                  <strong className="text-[#0F172A] font-semibold">10+ Years</strong> Experience
                </span>
                <span className="inline-flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#0F766E] shrink-0" aria-hidden="true" />
                  <strong className="text-[#0F172A] font-semibold">50+</strong> Enterprise &amp; Institutional Engagements
                </span>
              </div>

              {/* Two-Group Credentials Arrangement */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-x-4 gap-y-2 pt-2 border-t border-[#E2E8F0]/70">
                <div className="sm:col-span-5 min-w-0">
                  <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#0F766E] font-semibold">
                    Professional
                  </div>
                  <div className="text-[11px] sm:text-xs font-medium text-[#0F172A] leading-snug mt-0.5">
                    PMP® • CSM® • Scrum@Scale® Practitioner
                  </div>
                </div>

                <div className="sm:col-span-7 sm:border-l sm:border-[#E2E8F0] sm:pl-4 min-w-0">
                  <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#0F766E] font-semibold">
                    Industry 4.0
                  </div>
                  <div className="text-[11px] sm:text-xs font-medium text-[#0F172A] leading-snug mt-0.5">
                    UNIDO Industry 4.0 • Smart Manufacturing — UNIDO &amp; AIM Global
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column Visual Asset (40% ~ 5 cols in 12-col grid) */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <motion.div
              variants={photoVariants}
              className="relative max-w-[300px] sm:max-w-[330px] xl:max-w-[360px] w-full"
            >
              {/* Pure White Card with 1px border #E2E8F0 and subtle depth shadow */}
              <div className="group relative rounded-2xl overflow-hidden border border-[#E2E8F0] bg-white shadow-sm hover:shadow-md p-2.5 sm:p-3.5 transition-all duration-300">
                {/* Minimalist Top Edge Strip */}
                <div className="px-3.5 py-2 rounded-t-xl border-b border-[#E2E8F0] bg-[#F4F4F0] flex items-center font-mono text-[10px] uppercase tracking-wider text-[#475569]">
                  <span className="flex items-center gap-1.5 text-[#1A1A1A] font-semibold">
                    <span className="w-2 h-2 rounded-full bg-[#0F172A]" />
                    FOUNDER &amp; MANAGING DIRECTOR
                  </span>
                </div>

                {/* High-contrast, Professional Portrait (Black & White by default, Full Color on hover) */}
                <div className="relative aspect-[1/0.92] max-h-[38vh] w-full overflow-hidden bg-slate-100">
                  {/* Studio Black & White Portrait (Default LCP Image) */}
                  <img
                    src="/zain-portrait-bw.jpg"
                    alt="Zain M. Abid - Fractional CTO & Enterprise Solutions Architect Portrait"
                    className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-102"
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                  />
                  {/* Studio Full Color Portrait (Lazy-loaded hover reveal) */}
                  <img
                    src="/zain-portrait.jpg"
                    alt="Zain M. Abid - RFID & Enterprise Automation Consultant Color Portrait"
                    className="absolute inset-0 w-full h-full object-cover object-top opacity-0 transition-all duration-700 ease-out group-hover:opacity-100 group-hover:scale-102"
                    loading="lazy"
                    decoding="async"
                  />
                  {/* Soft subtle bottom gradient to blend into card surface */}
                  <div className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-white to-transparent opacity-80 pointer-events-none" />
                </div>

                {/* Clean Editorial Caption */}
                <div className="px-3 pt-3 pb-0.5 sm:px-3.5 sm:pt-3.5 sm:pb-0.5 rounded-b-xl border-t border-[#E2E8F0] bg-white">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="font-heading font-semibold text-sm sm:text-base text-[#1A1A1A]">
                        {person.name}
                      </div>
                      <div className="text-xs text-[#475569] font-medium mt-0.5">
                        Solutions Architect &amp; Consultant
                      </div>
                    </div>
                    <img
                      src="/logos/zma.png"
                      alt="Zain M. Abid - ZMA Logo"
                      className="h-5 sm:h-6 w-auto object-contain bg-white rounded p-0.5 border border-[#E2E8F0] shrink-0 shadow-xs"
                    />
                  </div>
                  <div className="text-[#475569] mt-2 pt-2 border-t border-[#E2E8F0] flex items-center justify-between font-mono text-[10px]">
                    <span>Zaintegrated Solutions</span>
                    <span className="text-[#1A1A1A] font-medium">Lahore, PK</span>
                  </div>

                  {/* Compact Executive vCard Contact-Save QR Strip */}
                  <a
                    href={vCard.vcfFile}
                    download="Zain-M-Abid.vcf"
                    title="Scan with your phone camera or click to download vCard contact"
                    className="mt-3 pt-3 pb-0.5 px-1.5 -mx-1.5 border-t border-[#E2E8F0] flex items-center gap-3.5 group/qr rounded-xl hover:bg-[#FBFBFA] transition-colors"
                  >
                    <div className="w-[82px] h-[82px] sm:w-[88px] sm:h-[88px] shrink-0 rounded-xl bg-white border border-[#E2E8F0] group-hover/qr:border-[#0F766E]/50 p-1 shadow-2xs flex items-center justify-center transition-colors">
                      <img
                        src={vCard.qrImage}
                        alt="Zain M. Abid vCard QR Code — Scan to Save Contact"
                        className="w-full h-full object-contain"
                        style={{ imageRendering: 'pixelated' }}
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                    <div className="min-w-0 flex-1 text-left">
                      <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#0F766E] font-bold leading-tight">
                        {vCard.heading}
                      </div>
                      <div className="font-heading text-xs sm:text-[13px] font-bold text-[#0F172A] leading-snug mt-1">
                        {vCard.subline}
                      </div>
                      <div className="font-mono text-[10px] text-[#475569] mt-1 leading-tight">
                        vCard • Mobile &amp; Emails
                      </div>
                    </div>
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};
