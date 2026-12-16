import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  GraduationCap,
  Building2,
  Users,
  HeartPulse,
  Landmark,
  ShoppingCart,
  Truck,
  Factory,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  ChevronRight,
  Lock,
  Server,
  Zap,
  Sparkles,
  Layers,
  Globe,
  TrendingUp,
  AlertTriangle,
  Cpu,
  LineChart,
} from 'lucide-react';

// Client & Enterprise Ecosystem Logos
import microsoftLogo from '../aessts/clients/microsoft.png';
import tataLogo from '../aessts/clients/tata.webp';
import infosysLogo from '../aessts/clients/infosys.png';
import wiproLogo from '../aessts/clients/wipro.png';
import hclLogo from '../aessts/clients/hcl.png';
import accentureLogo from '../aessts/clients/accenture.png';
import techMahindraLogo from '../aessts/clients/techMahindra.png';

/* ---------------- MNC SECTOR TRANSFORMATION DATA ---------------- */

const SECTORS = [
  {
    id: 'fintech',
    name: 'Banking & Financial Services',
    short: 'Banking & FinTech',
    icon: Landmark,
    eyebrow: 'Financial Services Transformation',
    headline: 'Reimagining Digital Banking, Lending & Real-Time Payments',
    overview:
      'Financial institutions face unprecedented pressure from digital-first challengers, real-time payment networks, and evolving regulatory standards. We help banks, NBFCs, and FinTech innovators modernize legacy core systems into agile, audit-ready cloud platforms.',
    image:
      'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=1000&q=85',
    challenges: [
      'Slow legacy core systems delaying new digital financial products',
      'Fragmented customer onboarding and manual identity verification steps',
      'Strict data security, audit logging, and payment fraud prevention demands',
    ],
    solutions: [
      'Real-time UPI, card, and cross-border payment gateway engineering',
      'Automated digital loan origination and instant e-KYC workflows',
      'Tamper-proof double-entry accounting ledgers with live risk monitoring',
    ],
    outcomes: [
      { metric: '65%', label: 'Faster customer onboarding' },
      { metric: '99.99%', label: 'Transaction reliability' },
      { metric: '100%', label: 'Audit-ready compliance' },
    ],
  },
  {
    id: 'healthcare',
    name: 'Healthcare & Life Sciences',
    short: 'Healthcare',
    icon: HeartPulse,
    eyebrow: 'Connected Patient Care',
    headline: 'Modernizing Clinical Workflows & Secure Patient Experiences',
    overview:
      'Hospitals, diagnostic networks, and telehealth providers need seamless digital experiences that connect clinicians and patients while keeping sensitive medical histories protected around the clock.',
    image:
      'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1000&q=85',
    challenges: [
      'Disconnected patient portals, lab reports, and pharmacy inventory tools',
      'Long waiting times caused by manual appointment and triage workflows',
      'Strict patient privacy rules requiring encrypted record storage',
    ],
    solutions: [
      'High-definition telehealth consultations and digital prescription workflows',
      'Unified Electronic Medical Records (EMR) portals with role-based access',
      'Automated pharmacy stock tracking with expiry alerts and supplier syncing',
    ],
    outcomes: [
      { metric: '45%', label: 'Shorter patient wait times' },
      { metric: '24/7', label: 'Protected record access' },
      { metric: '3x', label: 'Faster lab & clinic coordination' },
    ],
  },
  {
    id: 'ecommerce',
    name: 'Retail & E-Commerce',
    short: 'Retail & E-Commerce',
    icon: ShoppingCart,
    eyebrow: 'Omnichannel Commerce',
    headline: 'Building Fast Digital Storefronts & Unified Supply Visibility',
    overview:
      'Modern shoppers expect instant page loads, personalized product discovery, and accurate real-time inventory whether they buy online, on mobile, or pick up in store.',
    image:
      'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1000&q=85',
    challenges: [
      'Slow websites crashing or lagging during festive flash sales and peak traffic',
      'Out-of-stock surprises caused by unlinked warehouse and store inventories',
      'Cart abandonment due to complex multi-step checkout experiences',
    ],
    solutions: [
      'Custom high-speed storefronts engineered to handle massive seasonal spikes',
      'Centralized multi-branch stock synchronization and smart reorder alerts',
      'Streamlined 1-click checkout with localized and international payment support',
    ],
    outcomes: [
      { metric: '2.4x', label: 'Faster page load speeds' },
      { metric: '35%', label: 'Higher checkout completion' },
      { metric: 'Zero', label: 'Downtime during peak sales' },
    ],
  },
  {
    id: 'edtech',
    name: 'Education & EdTech',
    short: 'Education & EdTech',
    icon: GraduationCap,
    eyebrow: 'Next-Generation Learning Ecosystems',
    headline: 'Powering Digital Campuses, Skill Academies & Career Portals',
    overview:
      'Universities, training institutes, and EdTech enterprises rely on engaging digital classrooms that go beyond static videos—combining interactive coding labs, mentor tracking, and employer placement pipelines.',
    image:
      'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1000&q=85',
    challenges: [
      'Low student completion rates on passive, non-interactive learning portals',
      'Manual grading, attendance tracking, and fragmented exam administration',
      'Lack of real-time tracking between student training and employer hiring',
    ],
    solutions: [
      'Interactive course management systems with live project milestones',
      'Automated online coding assessments and proctored examination portals',
      'End-to-end internship tracking and corporate placement drive dashboards',
    ],
    outcomes: [
      { metric: '90%+', label: 'Learner engagement rate' },
      { metric: '70%', label: 'Less admin evaluation effort' },
      { metric: 'Unified', label: 'Learning-to-hiring lifecycle' },
    ],
  },
  {
    id: 'logistics',
    name: 'Logistics & Supply Chain',
    short: 'Logistics',
    icon: Truck,
    eyebrow: 'Intelligent Supply Networks',
    headline: 'Connecting Fleets, Warehouses & Last-Mile Delivery in Real Time',
    overview:
      'Supply chain resilience requires end-to-end visibility from factory gate to doorstep delivery. We build control-tower platforms that cut fuel waste, prevent delays, and speed up warehouse dispatch.',
    image:
      'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1000&q=85',
    challenges: [
      'Blind spots in fleet locations, route delays, and fuel consumption',
      'Manual warehouse dispatch errors slowing down order fulfillment',
      'Fragmented communication between dispatchers, drivers, and customers',
    ],
    solutions: [
      'Live GPS fleet tracking dashboards with automated route optimization',
      'Mobile barcode and QR warehouse inventory scanning apps',
      'Real-time customer delivery tracking links and instant proof-of-delivery logs',
    ],
    outcomes: [
      { metric: '28%', label: 'Lower fleet fuel & route cost' },
      { metric: '2x', label: 'Faster warehouse dispatch' },
      { metric: '100%', label: 'Live shipment visibility' },
    ],
  },
  {
    id: 'manufacturing',
    name: 'Manufacturing & Industrial',
    short: 'Manufacturing',
    icon: Factory,
    eyebrow: 'Smart Factory Operations',
    headline: 'Transforming Plant Floor Visibility & Predictive Maintenance',
    overview:
      'Industrial manufacturers are moving from reactive repairs and paper logs to connected smart factories that detect equipment issues early and synchronize supplier procurement automatically.',
    image:
      'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1000&q=85',
    challenges: [
      'Unexpected machine breakdowns halting entire production shifts',
      'Delayed production reporting trapped in manual shift spreadsheets',
      'Raw material shortages disrupting committed delivery timelines',
    ],
    solutions: [
      'Factory machine health dashboards tracking uptime and shift output',
      'AI-assisted anomaly alerts to schedule repairs before breakdowns occur',
      'Automated raw material procurement and supplier order workflows',
    ],
    outcomes: [
      { metric: '40%', label: 'Fewer unplanned stoppages' },
      { metric: 'Live', label: 'Shift-by-shift output clarity' },
      { metric: '25%', label: 'Faster supplier restocking' },
    ],
  },
  {
    id: 'hospitality',
    name: 'Hospitality & Real Estate',
    short: 'Hospitality & PG',
    icon: Building2,
    eyebrow: 'Connected Property Operations',
    headline: 'Automating Multi-Branch Occupancy, Billing & Resident Experience',
    overview:
      'From student housing and co-living spaces to commercial real estate portfolios, operators need centralized control over room inventory, digital rent collection, and maintenance teams.',
    image:
      'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=1000&q=85',
    challenges: [
      'Manual registers causing double-bookings and poor occupancy visibility',
      'Chasing monthly rent payments and sending manual receipts',
      'Slow resolution of resident maintenance requests across multiple properties',
    ],
    solutions: [
      'Multi-property occupancy dashboards tracking every bed, room, and floor',
      'Automated recurring invoicing, online payment links, and overdue reminders',
      'Dedicated resident mobile portals for digital check-ins and service tickets',
    ],
    outcomes: [
      { metric: '40%', label: 'Reduction in manual admin' },
      { metric: '98%', label: 'On-time rent collection' },
      { metric: 'Central', label: 'Multi-branch management' },
    ],
  },
  {
    id: 'hrtech',
    name: 'HR Tech & Workforce',
    short: 'HR Tech',
    icon: Users,
    eyebrow: 'Workforce & Talent Modernization',
    headline: 'Scaling Talent Screening, Attendance & Payroll Automation',
    overview:
      'Fast-growing enterprises need streamlined talent acquisition and workforce operations—replacing slow screening calls and spreadsheet payroll with smart automation and clear analytics.',
    image:
      'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1000&q=85',
    challenges: [
      'Recruiters overwhelmed by thousands of unscreened applicant resumes',
      'Inaccurate shift and attendance tracking across hybrid or field teams',
      'Time-consuming monthly payroll runs prone to tax and deduction errors',
    ],
    solutions: [
      'AI voice-assisted candidate screening and structured evaluation scorecards',
      'Geo-verified attendance, leave approvals, and dynamic shift planners',
      'Automated statutory payroll calculations and one-click payslip distribution',
    ],
    outcomes: [
      { metric: '70%', label: 'Faster candidate shortlisting' },
      { metric: 'Zero', label: 'Manual payroll errors' },
      { metric: '100%', label: 'Unified workforce tracking' },
    ],
  },
];

const IMPACT_HIGHLIGHTS = [
  { icon: Globe, value: '8 Verticals', label: 'Dedicated Domain Practices' },
  { icon: Server, value: '99.9%', label: 'Cloud Uptime Commitment' },
  { icon: TrendingUp, value: '2x Faster', label: 'Legacy Modernization Speed' },
  { icon: ShieldCheck, value: '100%', label: 'Compliance-First Architecture' },
];

const TRANSFORMATION_PILLARS = [
  {
    icon: Cpu,
    title: 'Legacy-to-Cloud Modernization',
    desc: 'Replace rigid, outdated software with fast, cloud-ready applications without disrupting your ongoing daily business operations.',
  },
  {
    icon: LineChart,
    title: 'AI & Real-Time Data Intelligence',
    desc: 'Turn disconnected operational spreadsheets and databases into automated executive dashboards and predictive insights.',
  },
  {
    icon: ShieldCheck,
    title: 'Customer Data Privacy & Security',
    desc: 'Role-based staff permissions, two-factor logins, encrypted storage, and strict regulatory compliance built in from day one.',
  },
  {
    icon: Zap,
    title: 'High-Volume Reliability & Payments',
    desc: 'Cloud infrastructure designed to handle peak seasonal traffic spikes and high-frequency financial transactions securely.',
  },
];

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Domain & Compliance Discovery',
    desc: 'We study your industry regulations, customer journeys, and operational bottlenecks to define a practical transformation roadmap.',
  },
  {
    step: '02',
    title: 'Sector-Tailored Architecture',
    desc: 'Our engineers design secure database models, clean API integrations, and intuitive interfaces built for your daily workflows.',
  },
  {
    step: '03',
    title: 'Security & Load Validation',
    desc: 'Every platform undergoes strict security audits, automated testing, and peak-load simulations before going live.',
  },
  {
    step: '04',
    title: 'Zero-Downtime Scale & SLA',
    desc: 'Smooth rollout to resilient cloud servers backed by proactive 24/7 monitoring, backups, and long-term engineering support.',
  },
];

const CLIENT_LOGOS = [
  { name: 'Microsoft', logo: microsoftLogo },
  { name: 'Tata', logo: tataLogo },
  { name: 'Infosys', logo: infosysLogo },
  { name: 'Wipro', logo: wiproLogo },
  { name: 'HCL', logo: hclLogo },
  { name: 'Accenture', logo: accentureLogo },
  { name: 'Tech Mahindra', logo: techMahindraLogo },
];

/* ---------------- MAIN COMPONENT ---------------- */

export default function Industries() {
  const [activeSectorId, setActiveSectorId] = useState(SECTORS[0].id);

  const activeSector = SECTORS.find((s) => s.id === activeSectorId) || SECTORS[0];
  const ActiveIcon = activeSector.icon;

  return (
    <div className="bg-white min-h-screen text-slate-900 font-sans selection:bg-blue-600 selection:text-white pt-20">

      {/* ---------------- 1. EXECUTIVE HERO SECTION (Matched to Products Theme) ---------------- */}
      <section className="relative overflow-hidden bg-gradient-to-r from-blue-950 via-blue-950/95 to-blue-900/90 text-white py-14 lg:py-20 border-b border-blue-900/50">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-32 -left-32 w-96 h-96 bg-blue-600/25 rounded-full blur-[120px]" />
          <div className="absolute bottom-0 -right-32 w-96 h-96 bg-blue-700/25 rounded-full blur-[140px]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.05)_1px,transparent_0)] bg-[length:24px_24px] opacity-35" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">

            {/* Left Column Copy */}
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-wider uppercase text-blue-300 bg-blue-900/60 border border-blue-700/60 rounded-full px-3.5 py-1 shadow-sm mb-4">
                <Sparkles className="w-3.5 h-3.5 text-blue-400" />
                <span>Industries & Domain Consulting</span>
              </span>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
                Digital Reinvention Across{' '}
                <span className="text-blue-300">High-Growth Industries.</span>
              </h1>

              <p className="mt-5 text-sm sm:text-base text-blue-200/90 leading-relaxed max-w-2xl font-normal">
                From regulated financial institutions and connected hospitals to fast-moving retail, logistics, and manufacturing leaders—we help organizations modernize legacy systems, streamline operations, and build resilient software designed for their exact sector.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href="#sector-spotlight"
                  className="inline-flex items-center gap-2 bg-white hover:bg-blue-50 !text-blue-950 font-semibold text-xs sm:text-sm px-6 py-3 rounded-xl transition-all shadow-md !no-underline"
                >
                  <span>Explore Sector Insights</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 border border-blue-700/80 hover:bg-blue-900/60 !text-white font-semibold text-xs sm:text-sm px-6 py-3 rounded-xl transition-all backdrop-blur-sm !no-underline"
                >
                  <span>Request Industry Consultation</span>
                </Link>
              </div>
            </div>

            {/* Right Column: Interactive Quick-Jump Industry Practices */}
            <div className="lg:col-span-5">
              <div className="bg-blue-900/30 border border-blue-800/80 rounded-2xl p-4 sm:p-5 backdrop-blur-md shadow-2xl">
                <div className="text-[11px] font-bold tracking-widest text-blue-300 uppercase pb-2.5 mb-3 border-b border-blue-800/60 flex items-center justify-between">
                  <span>Core Industry Practices</span>
                  <span className="text-[10px] text-blue-400 font-mono">8 Sectors</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {SECTORS.map((sec) => {
                    const SecIcon = sec.icon;
                    const isSelected = activeSectorId === sec.id;
                    return (
                      <a
                        key={sec.id}
                        href="#sector-spotlight"
                        onClick={() => setActiveSectorId(sec.id)}
                        className={`group flex items-center gap-2.5 p-2.5 rounded-xl border transition-all !no-underline ${
                          isSelected
                            ? 'bg-blue-800/70 border-blue-400/70 text-white shadow-sm'
                            : 'bg-blue-950/70 border-blue-800/60 hover:border-blue-500/80 text-blue-100'
                        }`}
                      >
                        <div className="w-8 h-8 rounded-lg bg-blue-800/60 border border-blue-700/60 flex items-center justify-center shrink-0 text-blue-300 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                          <SecIcon className="w-4 h-4" />
                        </div>
                        <span className="text-xs font-semibold truncate">{sec.short}</span>
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ---------------- 2. AT-A-GLANCE METRICS BAR (Matched to TrustBand) ---------------- */}
      <section className="bg-blue-50/70 py-5 border-b border-blue-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {IMPACT_HIGHLIGHTS.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.label} className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-white border border-blue-100 flex items-center justify-center text-blue-600 shadow-xs shrink-0">
                  <Icon className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="text-sm sm:text-base font-extrabold text-slate-900 leading-none">
                    {item.value}
                  </div>
                  <div className="text-[11px] font-medium text-slate-600 mt-1 truncate">
                    {item.label}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ---------------- 3. MNC SECTOR DEEP-DIVE (Challenges -> Solutions -> Outcomes) ---------------- */}
      <section id="sector-spotlight" className="py-12 lg:py-16 bg-white border-b border-slate-100 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-8">
            <span className="text-blue-600 font-bold tracking-wider uppercase text-xs">
              SECTOR TRANSFORMATION DEEP-DIVE
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-slate-900 mt-1.5">
              Industry Challenges Met With Purpose-Built Engineering
            </h2>
            <p className="text-slate-600 text-xs sm:text-sm mt-2">
              Select an industry below to explore the operational hurdles executives face today, how our engineering teams solve them, and the business results achieved.
            </p>
          </div>

          {/* Sector Pill Tabs */}
          <div className="flex flex-wrap justify-center gap-2 mb-7">
            {SECTORS.map((sec) => {
              const Icon = sec.icon;
              const isSelected = activeSectorId === sec.id;
              return (
                <button
                  key={sec.id}
                  onClick={() => setActiveSectorId(sec.id)}
                  className={`inline-flex items-center gap-2 text-xs font-semibold px-3.5 py-1.5 rounded-xl transition-all cursor-pointer border ${
                    isSelected
                      ? 'bg-blue-950 text-white border-blue-950 shadow-md'
                      : 'bg-blue-50/70 text-slate-700 border-blue-100 hover:bg-blue-100/70 hover:text-blue-950'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{sec.short}</span>
                </button>
              );
            })}
          </div>

          {/* Active Sector Deep-Dive Card */}
          <div className="bg-white rounded-2xl border border-slate-200/90 shadow-lg overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">

              {/* Left Side: Compact Sector Visual + Outcomes Overlay */}
              <div className="lg:col-span-5 relative min-h-[220px] lg:min-h-[280px] bg-blue-950 overflow-hidden">
                <img
                  src={activeSector.image}
                  alt={activeSector.name}
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-blue-950/90 via-blue-950/20 to-transparent pointer-events-none" />

                {/* Slim Bottom Outcomes Strip */}
                <div className="absolute bottom-3 inset-x-3 bg-blue-950/85 backdrop-blur-md border border-blue-700/60 rounded-xl px-3.5 py-2.5 shadow-lg">
                  <div className="text-[9px] font-bold uppercase tracking-widest text-blue-300 mb-1.5">
                    Measurable Business Outcomes
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {activeSector.outcomes.map((out) => (
                      <div key={out.label}>
                        <div className="text-sm sm:text-base font-extrabold text-white leading-none">
                          {out.metric}
                        </div>
                        <div className="text-[10px] text-blue-200/80 leading-tight mt-0.5 truncate">
                          {out.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Side: Compact Sector Content & Solutions */}
              <div className="lg:col-span-7 p-4 sm:p-6 flex flex-col justify-between space-y-3">
                <div>
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-blue-50 border border-blue-100 text-blue-600 text-[10px] font-bold uppercase tracking-wider mb-1.5">
                    <ActiveIcon className="w-3 h-3" />
                    <span>{activeSector.eyebrow}</span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight leading-snug mb-1">
                    {activeSector.headline}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed mb-0">
                    {activeSector.overview}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {/* Industry Bottlenecks */}
                  <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-3.5 space-y-2">
                    <div className="flex items-center gap-2 text-slate-900">
                      <span className="w-5 h-5 rounded-md bg-blue-100 text-blue-700 flex items-center justify-center shrink-0">
                        <AlertTriangle className="w-3 h-3" />
                      </span>
                      <h4 className="text-xs font-bold tracking-tight mb-0">
                        Key Industry Challenges
                      </h4>
                    </div>
                    <ul className="space-y-1.5 p-0 m-0 list-none">
                      {activeSector.challenges.map((ch, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-[11px] text-slate-600 leading-snug">
                          <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 shrink-0" />
                          <span>{ch}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* How Keyan Delivers */}
                  <div className="bg-blue-50/70 border border-blue-100 rounded-xl p-3.5 space-y-2">
                    <div className="flex items-center gap-2 text-slate-900">
                      <span className="w-5 h-5 rounded-md bg-blue-600 text-white flex items-center justify-center shrink-0">
                        <Layers className="w-3 h-3" />
                      </span>
                      <h4 className="text-xs font-bold tracking-tight mb-0">
                        Tailored Keyan Solutions
                      </h4>
                    </div>
                    <ul className="space-y-1.5 p-0 m-0 list-none">
                      {activeSector.solutions.map((sol, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-[11px] text-slate-700 leading-snug font-medium">
                          <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 mt-0.5 shrink-0" />
                          <span>{sol}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Compact Action Footer */}
                <div className="pt-2.5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
                  <div className="text-[11px] text-slate-500">
                    Modernizing <span className="font-semibold text-slate-900">{activeSector.name}</span> workflows?
                  </div>
                  <Link
                    to={`/contact?subject=${encodeURIComponent(`${activeSector.name} Consultation`)}`}
                    className="inline-flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 !text-white font-semibold text-xs px-4 py-1.5 rounded-lg transition-all shadow-sm !no-underline"
                  >
                    <span>Discuss {activeSector.short} Solutions</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* ---------------- 4. ENTERPRISE TRANSFORMATION & COMPLIANCE PILLARS (DARK PRODUCTS THEME) ---------------- */}
      <section className="py-20 bg-blue-950 text-white relative overflow-hidden border-b border-blue-900/60">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.05)_1px,transparent_0)] bg-[length:24px_24px] opacity-40 pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-blue-400 font-bold tracking-wider uppercase text-xs">
              ENTERPRISE READINESS & TRUST
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mt-2">
              Cross-Industry Security, Cloud & AI Foundations
            </h2>
            <p className="text-blue-200/80 text-sm sm:text-base mt-3">
              Whether you operate in regulated banking, healthcare, or high-volume commerce, every platform is built from day one to protect data, scale effortlessly, and lower operational overhead.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TRANSFORMATION_PILLARS.map((item, i) => {
              const PIcon = item.icon;
              return (
                <div
                  key={i}
                  className="bg-blue-900/40 border border-blue-800/80 rounded-2xl p-6 shadow-lg hover:border-blue-500/80 transition-all"
                >
                  <div className="w-10 h-10 rounded-xl bg-blue-900/60 border border-blue-700/70 flex items-center justify-center text-blue-300 mb-4">
                    <PIcon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-white tracking-tight mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs text-blue-200/80 leading-relaxed mb-0">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-12 bg-blue-900/50 border border-blue-700/70 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl backdrop-blur-sm">
            <div className="space-y-1">
              <h4 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
                <Lock className="w-4 h-4 text-blue-300" />
                <span>Planning a regulated industry modernization or security review?</span>
              </h4>
              <p className="text-xs sm:text-sm text-blue-200/80 mb-0">
                Our engineering leads can audit your current architecture, data privacy setup, and cloud scalability roadmap.
              </p>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-white hover:bg-blue-50 !text-blue-950 font-semibold text-xs sm:text-sm px-6 py-3 rounded-xl transition-all shadow-md shrink-0 !no-underline"
            >
              <span>Request Compliance Consultation</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ---------------- 6. INDUSTRY DELIVERY LIFECYCLE ---------------- */}
      <section className="py-20 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-blue-600 font-bold tracking-wider uppercase text-xs">
              HOW WE DELIVER
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mt-2">
              Our Proven 4-Stage Transformation Methodology
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-3">
              From initial sector discovery to zero-downtime cloud launch, our structured methodology removes risk at every milestone.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROCESS_STEPS.map((step) => (
              <div
                key={step.step}
                className="bg-white rounded-2xl border border-slate-200/90 p-6 shadow-sm hover:shadow-md hover:border-blue-200 transition-all relative overflow-hidden"
              >
                <div className="text-3xl font-black text-blue-600/20 mb-3 tracking-tighter">
                  {step.step}
                </div>
                <h3 className="text-base font-bold text-slate-900 tracking-tight mb-2">
                  {step.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed mb-0">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- 7. TRUSTED ECOSYSTEM & TALENT NETWORK ---------------- */}
      <section className="py-16 bg-blue-50/60 border-b border-blue-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-8">
            ENGINEERING TALENT & STANDARDS RECOGNIZED ACROSS GLOBAL LEADERS
          </p>

          <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-12 md:gap-16 opacity-75 grayscale hover:grayscale-0 transition-all duration-300">
            {CLIENT_LOGOS.map((client) => (
              <img
                key={client.name}
                src={client.logo}
                alt={client.name}
                className="h-7 sm:h-9 object-contain max-w-[120px]"
              />
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- 8. EXECUTIVE CALL TO ACTION ---------------- */}
      <section className="relative py-16 sm:py-20 bg-gradient-to-r from-blue-950 via-blue-950/95 to-blue-900/90 text-white text-center overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-blue-600/20 rounded-full blur-[140px]" />
        </div>

        <div className="relative max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-blue-300 font-bold tracking-wider uppercase text-xs">
            PARTNER WITH KEYAN
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight mt-2">
            Ready to Transform Operations in Your Industry?
          </h2>
          <p className="mt-3 text-blue-200/90 text-xs sm:text-sm leading-relaxed">
            Whether you are modernizing core banking systems, connecting healthcare workflows, or automating logistics and retail operations, our experienced engineers are ready to build with you.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-white hover:bg-blue-50 !text-blue-950 font-semibold text-xs px-6 py-3 rounded-xl transition-all shadow-md !no-underline"
            >
              <span>Schedule a Free Project Consultation</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <a
              href="tel:+919600046460"
              className="inline-flex items-center gap-1.5 text-blue-300 hover:text-white text-xs font-medium transition-colors !no-underline px-3 py-2"
            >
              <span>or call +91 96000 46460</span>
            </a>
          </div>

          <p className="mt-5 pt-2 text-xs text-blue-300/70 mb-0">
            Work directly with experienced software engineers from start to finish.
          </p>
        </div>
      </section>

    </div>
  );
}
