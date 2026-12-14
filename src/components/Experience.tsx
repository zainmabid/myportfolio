import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Calendar,
  CheckCircle2,
  MapPin,
  Sparkles,
  ChevronRight
} from 'lucide-react';

interface CareerMilestone {
  id: string;
  num: string;
  phase: string;
  role: string;
  designation: string;
  subtitle: string;
  company: string;
  city: string;
  dates: string;
  year: string;
  isCurrent?: boolean;
  signalTag: string;
  signalValue: string;
  summary: string;
  details: string[];
}

const MILESTONES: CareerMilestone[] = [
  {
    id: 'zaintegrated-solutions',
    num: '01',
    phase: '01 — TODAY',
    role: 'Founder & Managing Director',
    designation: 'Founder & Managing Director',
    subtitle: 'Zaintegrated Solutions • Enterprise Automation, Auto-ID & Advisory',
    company: 'Zaintegrated Solutions',
    city: 'Lahore, Pakistan',
    dates: 'Current',
    year: 'Current',
    isCurrent: true,
    signalTag: 'SIGNAL // ACTIVE LEADERSHIP',
    signalValue: 'Zero-Loss Traceability & Industry 4.0',
    summary:
      'Directing enterprise operations consulting, Auto-ID engineering, and software products. Consultant and technical advisor to multiple national and international organizations on physical asset visibility, warehouse automation, and ERP integrations.',
    details: [
      'Directing strategic consulting for national and international enterprises scaling physical asset tracking, inventory counts, and supply chain visibility',
      'Architecting integrated solutions connecting RFID/barcode edge devices with modern cloud ERP and inventory systems',
      'Delivering vendor-neutral hardware evaluations, middleware architectures, RF site surveys, and turnkey execution roadmaps'
    ]
  },
  {
    id: 'emergtech',
    num: '02',
    phase: '02 — INDUSTRY 4.0',
    role: 'COO / CSO & Delivery Lead',
    designation: 'COO / CSO & Delivery Lead',
    subtitle: 'Enterprise Operations, RFID/Barcode Solutions & Industry 4.0',
    company: 'EmergTech Solutions Pvt. Ltd.',
    city: 'Lahore, Pakistan',
    dates: 'Apr 2025 — Jan 2026',
    year: '2025–26',
    signalTag: 'SIGNAL // FIELD AUTOMATION',
    signalValue: 'Warehouse & Production Line Automation',
    summary:
      'Led enterprise operations alongside pioneering RFID and Barcode tracking solutions and consultancy—marking the strategic transition into Industry 4.0 by bridging prior infrastructure and ERP expertise with physical asset, warehouse, and production line automation.',
    details: [
      'Directed enterprise operations and cross-functional engineering teams on turnkey RFID portals, handheld deployments, warehouse automation, and production line tracking',
      'Bridged prior IT infrastructure and ERP expertise with physical Auto-ID engineering to deliver end-to-end Industry 4.0 consultancy and rollout roadmaps',
      'Spearheaded technical pre-sales, architectural proof-of-concepts, UHF tag tuning, antenna placement, and on-site RF survey SOPs'
    ]
  },
  {
    id: 'erp-presales-consultancy',
    num: '03',
    phase: '03 — ARCHITECTURE',
    role: 'ERP Pre-Sales & Consultancy',
    designation: 'ERP Pre-Sales & Consultancy',
    subtitle: 'Enterprise Software & Business Process Solutions',
    company: 'Confidential',
    city: 'Lahore, Pakistan',
    dates: 'May 2024 — May 2025',
    year: '2024–25',
    signalTag: 'SIGNAL // ERP INTEGRATION',
    signalValue: 'Process Gap Analysis & API Integration',
    summary:
      'Delivered end-to-end ERP consultancy, pre-sales architecture, business requirement engineering, and system integration roadmaps for enterprise automation and ERP migration clients.',
    details: [
      'Spearheaded technical pre-sales, executive requirement scoping, and high-impact proof-of-concept demonstrations for ERP migration clients',
      'Conducted operational gap analysis across inventory, procurement, supply chain, and production accounting workflows',
      'Collaborated with engineering to architect API integration paths between legacy databases, edge devices, and cloud ERP systems',
      'Directed data migration schemas, custom reporting engines, SOP documentation, and hands-on end-user training'
    ]
  },
  {
    id: 'nexus',
    num: '04',
    phase: '04 — INFRASTRUCTURE & TENDERS',
    role: 'Technical Sales & Solutions Manager',
    designation: 'Technical Sales & Solutions Manager',
    subtitle: 'Cloud Hosting, Data Center Infrastructure & Govt/UN Tenders',
    company: 'Nexus Technologies',
    city: 'Islamabad, Pakistan',
    dates: 'Nov 2019 — Oct 2023',
    year: '2019–23',
    signalTag: 'SIGNAL // ENTERPRISE SCALE',
    signalValue: 'Cloud, Data Center & Govt/UN RFPs',
    summary:
      'Led technical sales, solution architecture, and institutional account growth across Cloud Hosting, Data Center services, and Enterprise Server Hardware—spearheading complex Government and United Nations tender/RFP proposals.',
    details: [
      'Architected and positioned Cloud Hosting, Data Center infrastructure services, and Enterprise Server Hardware solutions across corporate, government, and international accounts',
      'Led complex Government (PPRA) and United Nations (UN) tender bids, technical compliance matrices, and end-to-end RFP proposal engineering',
      'Bridged commercial targets with technical feasibility, ensuring zero margin slippage from executive pre-sales through implementation handoffs'
    ]
  },
  {
    id: 'eccountax',
    num: '05',
    phase: '05 — DELIVERY',
    role: 'Project Coordinator & IT Consultant',
    designation: 'Project Coordinator & IT Consultant',
    subtitle: 'IT Infrastructure & Software Delivery',
    company: 'Eccountax',
    city: 'Lahore, Pakistan',
    dates: 'Jun 2017 — Jun 2019',
    year: '2017–19',
    signalTag: 'SIGNAL // CLIENT DELIVERY',
    signalValue: 'Milestone Governance & IT Roadmaps',
    summary:
      'Coordinated project timelines, technical deliverables, and stakeholders; advised clients on IT infrastructure upgrades, cloud migrations, and software delivery workflows.',
    details: [
      'Maintained structured project milestones, risk registers, and cross-departmental delivery schedules across client engagements',
      'Facilitated client alignment workshops, translating operational requirements into actionable IT infrastructure and software tasks'
    ]
  },
  {
    id: 'operations-it-systems',
    num: '06',
    phase: '06 — FOUNDATION',
    role: 'Operations & IT Systems Lead',
    designation: 'Operations & IT Systems Lead',
    subtitle: 'IT Administration & Systems Management',
    company: 'Rational Engineering Pvt. Ltd. & Tri Tech (Pvt.) Ltd.',
    city: 'Islamabad / Lahore, Pakistan',
    dates: 'May 2011 — May 2017',
    year: '2011–17',
    signalTag: 'SIGNAL // SYSTEMS FOUNDATION',
    signalValue: 'IT Administration, SOPs & Operations',
    summary:
      'Formative multi-disciplinary leadership across IT administration, internal network infrastructure, systems management, SOP governance, and operational execution—building grassroots technical and business resilience.',
    details: [
      'Architected and administered internal IT networks, workstation provisioning, access controls, storage hierarchies, and backup/restore redundancy',
      'Drafted company-wide IT compliance SOPs, corporate documentation, vendor workflows, and hardware maintenance protocols',
      'Managed end-to-end administrative operations, digital brand presence, and cross-functional coordination between technical site teams and executive management'
    ]
  }
];

export const Experience: React.FC = () => {
  // Default to 01 — Founder & Managing Director
  const [selectedId, setSelectedId] = useState<string>(MILESTONES[0].id);

  const activeMilestone =
    MILESTONES.find((m) => m.id === selectedId) || MILESTONES[0];

  return (
    <section
      id="experience"
      data-section-theme="dark"
      className="py-28 sm:py-36 border-b border-slate-800 bg-[#0F172A] text-white"
    >
      <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8 text-left">
        {/* Section Tag Capsule */}
        <div className="mb-4">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-800/90 border border-slate-700 font-mono text-[11px] uppercase tracking-wider text-slate-200 shadow-xs">
            [ EVOLUTION MATRIX // AUTHORITY MAPPING ]
          </span>
        </div>

        {/* Heading */}
        <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.02em] text-white leading-tight max-w-3xl">
          A Decade of Software Strategy. Grounded on the Factory Floor.
        </h2>

        {/* Horizontal Line Trace Separator */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="origin-left h-[1px] bg-slate-800 my-12"
        />

        {/* The Evolution Matrix: Two Asymmetric Flat Crisp Dark Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {/* COLUMN A - THE FOUNDATION (2011 - 2024) */}
          <div className="p-8 rounded-2xl border border-slate-800 bg-[#131B2E] flex flex-col justify-between shadow-md hover:border-slate-700 transition-all duration-200">
            <div>
              <div className="flex items-center justify-between pb-3 mb-5 border-b border-slate-800">
                <span className="font-mono text-xs uppercase font-medium tracking-wider text-[#94A3B8]">
                  [ THE FOUNDATION ]
                </span>
                <span className="font-mono text-xs text-[#94A3B8]">2011 — 2024</span>
              </div>

              <h3 className="font-heading text-xl font-bold text-white tracking-[-0.02em] mb-3">
                Enterprise Tech &amp; Software Strategy
              </h3>

              <p className="text-base text-[#94A3B8] leading-relaxed font-normal">
                Over a decade operating across industrial operations, cloud &amp; data center infrastructure, enterprise software, and systems integration. Grounded in executive delivery, Govt/UN tenders, and scaled architectures.
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-800 flex items-center gap-2 font-mono text-[11px] text-[#94A3B8]">
              <span className="w-1.5 h-1.5 rounded-full bg-slate-500" />
              <span>Cloud &amp; Data Center • ERP • Enterprise Pre-sales • Govt/UN Tenders</span>
            </div>
          </div>

          {/* COLUMN B - THE FOCUS (2024 - PRESENT) */}
          <div className="p-8 rounded-2xl border border-slate-700 bg-[#162035] flex flex-col justify-between shadow-md hover:border-slate-600 transition-all duration-200">
            <div>
              <div className="flex items-center justify-between pb-3 mb-5 border-b border-slate-700">
                <span className="font-mono text-xs uppercase font-semibold tracking-wider text-white">
                  [ THE FOCUS ]
                </span>
                <span className="font-mono text-xs font-semibold text-white">2024 — PRESENT</span>
              </div>

              <h3 className="font-heading text-xl font-bold text-white tracking-[-0.02em] mb-3">
                Raw Operational Execution &amp; Industry 4.0
              </h3>

              <p className="text-base text-slate-100 leading-relaxed font-normal">
                Transitioning execution directly to raw operations. Solving the physical-to-digital disconnect by deploying active WIP automation, custom barcode tracking, production line tracking, and deep RFID integration.
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-700 flex items-center gap-2 font-mono text-[11px] text-slate-200 font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-white" />
              <span>RFID Infrastructure • WIP Automation • Zero-Loss Traceability</span>
            </div>
          </div>
        </div>

        {/* SECTION HEADER FOR INTERACTIVE TIMELINE */}
        <div className="mb-8 flex items-center justify-between pb-4 border-b border-slate-800">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-wider text-slate-400 font-semibold mb-1 flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-slate-300" />
              <span>CAREER TRAJECTORY // 6 LEADERSHIP MILESTONES</span>
            </div>
            <h3 className="font-heading text-2xl font-bold tracking-tight text-white">
              Chronological Track Record
            </h3>
          </div>
          <div className="font-mono text-xs text-[#94A3B8] hidden sm:block">
            Current (Active Leadership) ➔ 2011 (Foundation)
          </div>
        </div>

        {/* --- MAIN INTERACTIVE SHOWCASE: LEFT DETAIL CARD + RIGHT STRAIGHT VERTICAL TIMELINE --- */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* LEFT COLUMN: FEATURED DETAIL CARD */}
          <div className="lg:col-span-7 flex">
            <div className="relative w-full rounded-3xl border border-slate-800 bg-[#131B2E] shadow-2xl p-7 sm:p-9 flex flex-col justify-between min-h-[540px] overflow-hidden">
              {/* Subtle Ambient Radial Glow */}
              <div
                className="absolute -top-24 -left-24 w-72 h-72 rounded-full bg-slate-700/20 blur-3xl pointer-events-none"
                aria-hidden="true"
              />

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeMilestone.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2, ease: 'easeOut' }}
                  className="relative z-10 flex flex-col justify-between h-full"
                >
                  <div>
                    {/* Top Tag & Location Pill */}
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <span className="font-mono text-xs uppercase tracking-widest text-slate-400 font-bold">
                        {activeMilestone.phase}
                      </span>
                      <span className="font-mono text-[11px] text-slate-400 flex items-center gap-1.5 bg-[#0B1120] px-3 py-1 rounded-full border border-slate-800">
                        <MapPin className="w-3 h-3 text-slate-400" />
                        <span>{activeMilestone.city}</span>
                      </span>
                    </div>

                    {/* Prominent Role Title Heading */}
                    <h3 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white mb-2 leading-tight">
                      {activeMilestone.role}
                    </h3>

                    {/* Company & Period Badge Row */}
                    <div className="flex flex-wrap items-center gap-2 mb-6">
                      <span className="text-sm sm:text-base font-semibold text-slate-200">
                        {activeMilestone.company}
                      </span>
                      <span className="text-slate-600">•</span>
                      <span className="font-mono text-xs text-slate-400 flex items-center gap-1">
                        <Calendar className="w-3 h-3 text-slate-400" />
                        {activeMilestone.dates}
                      </span>
                      {activeMilestone.isCurrent && (
                        <span className="font-mono text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                          Active Leadership
                        </span>
                      )}
                    </div>

                    {/* Narrative Summary Callout */}
                    <div className="p-4 sm:p-5 rounded-xl bg-[#0B1120] border-l-4 border-slate-400 text-sm sm:text-base text-slate-300 leading-relaxed mb-6 font-normal">
                      {activeMilestone.summary}
                    </div>

                    {/* Key Operational Deliverables Checklist */}
                    {activeMilestone.details && activeMilestone.details.length > 0 && (
                      <div>
                        <div className="font-mono text-[10px] uppercase tracking-widest text-[#94A3B8] mb-3 font-semibold">
                          KEY OPERATIONAL DELIVERABLES
                        </div>
                        <ul className="space-y-2.5">
                          {activeMilestone.details.map((detail, idx) => (
                            <li
                              key={idx}
                              className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-200 leading-relaxed"
                            >
                              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                              <span>{detail}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  {/* Bottom Signal Badge Container */}
                  <div className="mt-8 pt-5 border-t border-slate-800 flex flex-wrap items-center justify-between gap-4">
                    <div className="inline-flex items-center gap-3 px-4 py-2.5 rounded-xl bg-[#0B1120] border border-slate-800 shadow-inner">
                      <div>
                        <div className="font-mono text-[9px] uppercase tracking-widest text-slate-400 font-bold">
                          {activeMilestone.signalTag}
                        </div>
                        <div className="text-xs sm:text-sm font-bold text-white tracking-tight mt-0.5">
                          {activeMilestone.signalValue}
                        </div>
                      </div>
                    </div>

                    <div className="font-mono text-xs text-slate-400">
                      MILESTONE // {activeMilestone.num} OF 06
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* RIGHT COLUMN: CLEAN STRAIGHT VERTICAL CAREER TIMELINE (01 -> 06) */}
          <div className="lg:col-span-5 flex">
            <div className="relative w-full rounded-3xl border border-slate-800 bg-[#131B2E] p-5 sm:p-6 flex flex-col justify-between shadow-2xl overflow-hidden">
              <div className="relative flex flex-col justify-between h-full gap-1.5">
                {/* Clean Straight Vertical Spine Line Connecting Badges 01 -> 06 */}
                <div
                  className="absolute left-[29px] top-8 bottom-8 w-[2px] bg-gradient-to-b from-white/75 via-slate-600/80 to-slate-800 pointer-events-none"
                  aria-hidden="true"
                />

                {MILESTONES.map((m) => {
                  const isActive = m.id === activeMilestone.id;

                  return (
                    <button
                      type="button"
                      key={m.id}
                      onMouseEnter={() => setSelectedId(m.id)}
                      onClick={() => setSelectedId(m.id)}
                      className={`relative z-10 w-full text-left flex items-center gap-4 px-3 py-3.5 rounded-2xl cursor-pointer group transition-all duration-150 ${
                        isActive
                          ? 'bg-[#1E293B]/95 border border-slate-600/80 shadow-md'
                          : 'hover:bg-slate-800/45 border border-transparent'
                      }`}
                    >
                      {/* Numbered Circle Badge Aligned Strictly on Straight Vertical Line */}
                      <div className="relative flex items-center justify-center shrink-0">
                        {isActive && (
                          <div className="absolute -inset-1.5 rounded-full bg-white/20 animate-pulse pointer-events-none" />
                        )}
                        <div
                          className={`w-9 h-9 rounded-full flex items-center justify-center font-mono text-xs font-bold transition-all duration-200 ${
                            isActive
                              ? 'bg-white text-slate-950 border-2 border-white shadow-lg scale-105'
                              : 'bg-[#0F172A] text-slate-400 border border-slate-700 group-hover:border-slate-500 group-hover:text-white'
                          }`}
                        >
                          {m.num}
                        </div>
                      </div>

                      {/* Role Title + Balanced Muted Subtitle */}
                      <div className="min-w-0 flex-1">
                        <div
                          className={`font-heading text-sm sm:text-[15px] leading-snug transition-colors ${
                            isActive
                              ? 'text-white font-bold'
                              : 'text-slate-200 font-semibold group-hover:text-white'
                          }`}
                        >
                          {m.designation}
                        </div>
                        <div
                          className={`text-xs leading-snug mt-0.5 transition-colors ${
                            isActive ? 'text-slate-300' : 'text-slate-400 group-hover:text-slate-300'
                          }`}
                        >
                          {m.subtitle}
                        </div>
                      </div>

                      {/* Active Chevron */}
                      <ChevronRight
                        className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
                          isActive
                            ? 'text-emerald-400 translate-x-0.5 opacity-100'
                            : 'opacity-0 group-hover:opacity-60 text-slate-400'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
