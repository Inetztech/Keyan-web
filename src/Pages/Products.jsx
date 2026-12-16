import React, { useEffect, useRef, useState } from 'react';
import {
  GraduationCap, Building2, Mic, ArrowRight, ChevronRight, ChevronDown,
  Users, KeyRound, Headphones, TrendingUp, ShieldCheck,
  BedDouble, Wallet, Wrench, FileAudio, BarChart3, Sparkles, Briefcase, ExternalLink,
  BookOpen, Award, Mail, Copy, Check, MessageSquare, Target, BellRing, ClipboardList
} from 'lucide-react';

import LiveSitePreview from '../Components/Common/LiveSitePreview';

/* ---------------- helpers ---------------- */

function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          obs.unobserve(el);
        }
      },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, inView];
}

function useCountUp(target, inView, duration = 1400) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let start = null;
    let raf;
    const step = (t) => {
      if (start === null) start = t;
      const progress = Math.min((t - start) / duration, 1);
      setValue(Math.round(progress * target));
      if (progress < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, target, duration]);
  return value;
}

/* ---------------- data ---------------- */

const PRODUCTS = [
  {
    id: 'hms',
    index: '01',
    theme: 'light',
    reverse: false,
    icon: Building2,
    domain: 'hostel-web-three.vercel.app',
    liveUrl: 'https://hostel-web-three.vercel.app/',
    embedLive: true,
    eyebrow: 'Hostel & Managed Residences Platform',
    name: 'ZayoStays',
    tagline: 'Every room, every fee, every request — run from a single dashboard.',
    description:
      'ZayoStays gives hostel and PG operators real-time visibility into occupancy, fees, and maintenance. Wardens stop chasing paperwork and start managing every hostel property and student booking from wherever they are.',
    features: [
      { icon: BedDouble, title: 'Live occupancy', text: 'See exactly which beds are filled, vacant, or under maintenance across every block, updated in real time.' },
      { icon: Wallet, title: 'Fee tracking', text: 'Collect payments, send reminders, and flag overdue accounts automatically.' },
      { icon: Wrench, title: 'Maintenance requests', text: 'Residents log issues directly; staff get alerts and can close them out from the same screen.' },
    ],
    stats: [
      { value: 180, suffix: '+', label: 'Hostels onboarded' },
      { value: 65000, suffix: '+', label: 'Beds managed' },
      { value: 40, suffix: '%', label: 'Less time on manual admin' },
    ],
    image: null,
    imageAlt: 'ZayoStays Hostel Management Live Website',
  },
  {
    id: 'ai-voice-interview',
    index: '02',
    theme: 'dark',
    reverse: true,
    icon: Mic,
    domain: 'inetz-assessment.onrender.com',
    liveUrl: 'https://inetz-assessment.onrender.com/candidate/portal',
    embedLive: true,
    eyebrow: 'Hiring & assessment',
    name: 'AI Voice Interview',
    tagline: 'AI voice interviews that scale your hiring without losing the human read.',
    description:
      'AI Voice Interview lets candidates interview by voice with an AI interviewer on their own schedule. Every session is transcribed and scored against your role criteria, so recruiters review a scorecard instead of scrubbing through recordings.',
    features: [
      { icon: Headphones, title: 'Interview anytime', text: 'Candidates complete a natural, spoken interview whenever it suits them, no scheduling back-and-forth.' },
      { icon: FileAudio, title: 'Live transcription', text: 'Every answer is transcribed and time-stamped as the interview happens.' },
      { icon: BarChart3, title: 'Structured scoring', text: 'Responses are scored against the criteria you set, giving every candidate a consistent, defensible evaluation.' },
    ],
    stats: [
      { value: 500, suffix: '+', label: 'Interviews conducted' },
      { value: 70, suffix: '%', label: 'Faster time-to-shortlist' },
      { value: 4.8, suffix: '/5', label: 'Candidate experience rating' },
    ],
    image: null,
    imageAlt: 'AI Voice Interview & Candidate Assessment Portal',
  },
  {
    id: 'lead-desk',
    index: '03',
    theme: 'light',
    reverse: false,
    icon: Target,
    domain: 'lms-frontend-inetz.vercel.app',
    liveUrl: 'https://lms-frontend-inetz.vercel.app/',
    embedLive: true,
    eyebrow: 'Lead Management System',
    name: 'Lead Desk',
    tagline: 'Better conversations start here. Keep every lead, follow-up, and conversation in one place.',
    description:
      'Lead Desk is a focused lead management workspace built to give sales and admissions teams a clearer view of their pipeline. Track incoming leads, manage assignments, stay on top of follow-ups, and monitor your team’s progress without messy spreadsheets.',
    features: [
      {
        icon: ClipboardList,
        title: 'Organize Leads & Assignments',
        text: 'Capture every incoming inquiry in one shared workspace and assign leads to the right team member with clear ownership.',
      },
      {
        icon: BellRing,
        title: 'Stay on Top of Follow-Ups',
        text: 'Keep every conversation and scheduled follow-up in one place so no potential customer or opportunity slips through the cracks.',
      },
      {
        icon: TrendingUp,
        title: "See Your Team's Progress",
        text: 'Get a clearer, real-time view of your entire sales pipeline, active conversations, and conversion performance across the team.',
      },
    ],
    stats: [
      { value: 100, suffix: '%', label: 'Centralized lead tracking' },
      { value: 24, suffix: '/7', label: 'Workspace access' },
      { value: 1, suffix: ' Hub', label: 'For leads, chats & follow-ups' },
    ],
    image: null,
    imageAlt: 'Lead Desk - Lead Management Workspace Live Website',
  },
  {
    id: 'inetz',
    index: '04',
    theme: 'dark',
    reverse: true,
    icon: GraduationCap,
    domain: 'inetztech.com',
    liveUrl: 'https://inetztech.com/',
    embedLive: true,
    eyebrow: 'Courses • Internships • Job Placement',
    name: 'iNetz Technologies',
    tagline: 'Stop Learning Only in Theory. Start Building Real Projects & Get Hired.',
    description:
      'iNetz Technologies is a dedicated career acceleration platform focused on practical tech education: industry-led technical courses, hands-on corporate internships, and guaranteed job placement support. We help students and fresh graduates bridge the gap between classroom theory and high-growth IT careers.',
    features: [
      {
        icon: BookOpen,
        title: 'Industry-Led Courses',
        text: 'Project-driven training in Full-Stack Web Development, Python, AI & ML, Cloud Computing, and Software Engineering. Students code daily and build real-world applications instead of just memorizing theory.',
      },
      {
        icon: Briefcase,
        title: 'Hands-On Internships',
        text: 'Real-time corporate internships with daily coding tasks, industrial mentorship, and live production exposure to build confidence, practical skills, and a strong project portfolio.',
      },
      {
        icon: Award,
        title: '100% Job Placement Assistance',
        text: 'End-to-end career guidance including professional resume building, technical mock interviews, soft skills training, and direct placement drives across our network of IT partner companies.',
      },
    ],
    stats: [
      { value: 10, suffix: '+', label: 'Tech Courses' },
      { value: 10000, suffix: '+', label: 'Internships Completed' },
      { value: 95, suffix: '%', label: 'Placement Success Rate' },
    ],
    image: null,
    imageAlt: 'iNetz Technologies - Courses, Internships and Job Placement Platform',
  },
];

/* ---------------- LIVE IFRAME / SCREENSHOT BROWSER FRAME ---------------- */

function BrowserFrame({ domain, image, liveUrl, embedLive, alt, dark }) {
  return (
    <div className={`rounded-2xl overflow-hidden shadow-xl border transition-all duration-300 ${
      dark ? 'border-blue-800/80 bg-blue-900/40 shadow-blue-950/40' : 'border-slate-200/90 bg-white shadow-slate-200/80'
    }`}>
      {/* Top Browser URL Bar */}
      <div className={`flex items-center justify-between px-3.5 py-2 border-b flex-none gap-2 ${
        dark ? 'bg-blue-900/90 border-blue-800' : 'bg-slate-50/90 border-slate-200/80'
      }`}>
        <div className="flex items-center gap-1.5 flex-none">
          <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
        </div>

        <div className={`flex-1 max-w-[200px] sm:max-w-xs mx-auto rounded-lg px-3 py-1 text-[11px] sm:text-xs text-center truncate font-mono select-all ${
          dark ? 'bg-blue-950/80 text-blue-300 border border-blue-800/60' : 'bg-white text-slate-600 border border-slate-200/90 shadow-xs'
        }`}>
          {domain}
        </div>

        {liveUrl ? (
          <a
            href={liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-1 rounded-lg transition-all no-underline flex-none ${
              dark
                ? 'bg-blue-800 text-blue-200 hover:bg-blue-700 border border-blue-700'
                : 'bg-blue-50 text-blue-600 hover:bg-blue-100 border border-blue-200'
            }`}
          >
            <span>Visit Site</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        ) : (
          <div className="w-16" />
        )}
      </div>

      {/* Embedded Live Website or High-Resolution Screenshot */}
      <div className="relative w-full overflow-hidden bg-white group">
        {embedLive && liveUrl ? (
          <LiveSitePreview url={liveUrl} title={alt} />
        ) : (
          <a
            href={liveUrl || '#'}
            target={liveUrl ? '_blank' : '_self'}
            rel={liveUrl ? 'noopener noreferrer' : ''}
            className="block w-full relative cursor-pointer"
          >
            <img
              src={image}
              alt={alt}
              className="w-full h-auto object-cover object-top transition-transform duration-500 group-hover:scale-[1.01]"
            />
            {liveUrl && (
              <div className="absolute inset-0 bg-blue-950/15 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
                <span className="bg-white/95 text-slate-900 text-xs font-bold px-3.5 py-1.5 rounded-lg shadow-lg flex items-center gap-1.5 border border-slate-200">
                  <span>Open {domain}</span>
                  <ExternalLink className="w-3.5 h-3.5 text-blue-600" />
                </span>
              </div>
            )}
          </a>
        )}
      </div>
    </div>
  );
}

function Hero() {
  const [ref, inView] = useInView(0.1);
  return (
    <section ref={ref} className="relative mt-18 overflow-hidden bg-blue-950 py-10 lg:py-14 min-h-[85vh] flex items-center justify-center border-b border-blue-900/50">
      <div className="absolute inset-0 pointer-events-none">
        <img
          src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=2000&q=80"
          alt="Team collaborating"
          className="w-full h-full object-cover opacity-15 kenburns"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-blue-950 via-blue-950/95 to-blue-900/90" />
        <div className="blob blob-a" />
        <div className="blob blob-b" />
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            <div className={`fade-up ${inView ? 'in' : ''}`}>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-wider uppercase text-blue-300 bg-blue-900/60 border border-blue-700/60 rounded-full px-3.5 py-1 shadow-sm">
                <Sparkles className="w-3.5 h-3.5 text-blue-400" /> Software studio
              </span>
            </div>

            <h1 className={`fade-up delay-1 ${inView ? 'in' : ''} mt-4 text-2xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight`}>
              Proven Products & Platforms.<br className="hidden sm:block" /> Real Systems Powering Production.
            </h1>

            <p className={`fade-up delay-2 ${inView ? 'in' : ''} mt-3.5 text-xs sm:text-sm text-blue-200/90 max-w-lg leading-relaxed`}>
              Alongside custom engineering for our enterprise clients, we develop and scale proprietary software platforms—showcasing live systems across career acceleration, facility management, AI-driven hiring, and sales lead management.
            </p>

            <div className={`fade-up delay-3 ${inView ? 'in' : ''} mt-6 flex flex-wrap items-center gap-3`}>
              <a href="#hms" className="group inline-flex items-center gap-2 bg-white !text-blue-950 hover:bg-blue-50 font-semibold text-xs px-5 py-2.5 rounded-xl transition-all shadow-md !no-underline">
                <span>Explore products</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </a>
              <a href="#contact" className="inline-flex items-center gap-2 border border-blue-700/80 !text-white hover:!text-white hover:bg-blue-900/60 font-semibold text-xs px-5 py-2.5 rounded-xl transition-all !no-underline">
                <span>Talk to us</span>
              </a>
            </div>
          </div>

          <div className={`lg:col-span-5 fade-up delay-4 ${inView ? 'in' : ''}`}>
            <div className="bg-blue-900/30 border border-blue-800/80 rounded-2xl p-4 sm:p-5 backdrop-blur-md shadow-2xl space-y-3">
              <div className="text-[11px] font-bold tracking-widest text-blue-300 uppercase pb-1 border-b border-blue-800/60 flex items-center justify-between">
                <span>Flagship Systems</span>
                <span className="text-[10px] text-blue-400 font-mono">v2.4 Live</span>
              </div>

              {PRODUCTS.slice(0, 3).map((p) => {
                const Icon = p.icon;
                return (
                  <a
                    key={p.id}
                    href={`#${p.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      document.getElementById(p.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }}
                    className="group flex items-center justify-between bg-blue-950/70 border border-blue-800/60 hover:border-blue-500/80 rounded-xl p-3 transition-all duration-200 hover:scale-[1.02] shadow-sm !no-underline"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-9 h-9 rounded-lg bg-blue-800/50 border border-blue-700/50 flex items-center justify-center flex-none group-hover:bg-blue-600 transition-colors">
                        <Icon className="w-4 h-4 text-blue-200 group-hover:text-white" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-white text-xs sm:text-sm font-bold truncate group-hover:text-blue-300 transition-colors mb-0">
                          {p.name}
                        </p>
                        <p className="text-blue-300/80 text-[11px] truncate mb-0">
                          {p.eyebrow}
                        </p>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-blue-400 group-hover:text-white transition-transform group-hover:translate-x-1 shrink-0 ml-2" />
                  </a>
                );
              })}

              {PRODUCTS.length > 3 && (
                <a
                  href={`#${PRODUCTS[3].id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById(PRODUCTS[3].id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }}
                  className="group flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-blue-950/60 border border-blue-800/60 hover:border-blue-500/80 hover:bg-blue-900/70 text-xs font-semibold !text-blue-200 hover:!text-white transition-all !no-underline cursor-pointer"
                >
                  <span>View More</span>
                  <ChevronDown className="w-3.5 h-3.5 transition-transform group-hover:translate-y-0.5" />
                </a>
              )}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

function StatBlock({ value, suffix, label, dark, inView }) {
  const isDecimal = !Number.isInteger(value);
  const count = useCountUp(isDecimal ? value * 10 : value, inView);
  const display = isDecimal ? (count / 10).toFixed(1) : count.toLocaleString();
  return (
    <div className="min-w-0">
      <p className={`text-lg sm:text-xl font-extrabold tracking-tight ${dark ? 'text-white' : 'text-slate-900'}`}>
        {display}
        <span className={dark ? 'text-blue-400' : 'text-blue-600'}>{suffix}</span>
      </p>
      <p className={`mt-0.5 text-[10px] font-medium ${dark ? 'text-blue-300' : 'text-slate-500'}`}>{label}</p>
    </div>
  );
}

function ProductSection({ product }) {
  const [ref, inView] = useInView(0.15);
  const dark = product.theme === 'dark';
  const Icon = product.icon;

  return (
    <section
      id={product.id}
      ref={ref}
      className={`relative py-8 lg:py-10 border-b z-10 scroll-mt-20 ${
        dark ? 'bg-blue-950 border-blue-900/60 text-white' : 'bg-white border-slate-100 text-slate-900'
      }`}
    >
      {dark && (
        <div className="absolute inset-0 pointer-events-none">
          <div className="blob blob-c" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.05)_1px,transparent_0)] bg-[length:24px_24px] opacity-40" />
        </div>
      )}

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          
          <div className={`lg:col-span-6 flex flex-col fade-side ${product.reverse ? 'from-right lg:order-2' : 'from-left lg:order-1'} ${inView ? 'in' : ''}`}>
            <div className={`inline-flex items-center gap-1.5 text-[11px] font-bold tracking-widest uppercase mb-1 ${dark ? 'text-blue-400' : 'text-blue-600'}`}>
              <Icon className="w-3.5 h-3.5" />
              <span>{product.eyebrow}</span>
            </div>

            <h2 className={`text-xl sm:text-2xl lg:text-3xl font-extrabold tracking-tight mb-2 ${dark ? 'text-white' : 'text-slate-900'}`}>
              {product.name}
            </h2>

            <p className={`text-[11px] sm:text-xs leading-relaxed mb-3 ${dark ? 'text-blue-200/80' : 'text-slate-600'}`}>
              {product.description}
            </p>

            <div className="w-full">
              <BrowserFrame
                domain={product.domain}
                image={product.image}
                liveUrl={product.liveUrl}
                embedLive={product.embedLive}
                alt={product.imageAlt}
                dark={dark}
              />
            </div>
          </div>

          <div className={`lg:col-span-6 flex flex-col justify-center fade-side ${product.reverse ? 'from-left lg:order-1' : 'from-right lg:order-2'} ${inView ? 'in' : ''}`}>
            <p className={`text-xs sm:text-sm font-semibold leading-snug ${dark ? 'text-blue-200' : 'text-blue-600'}`}>
              {product.tagline}
            </p>

            <div className="mt-4 space-y-2.5">
              {product.features.map((f) => {
                const FIcon = f.icon;
                return (
                  <div key={f.title} className="flex items-start gap-2.5">
                    <div className={`w-6 h-6 rounded flex items-center justify-center flex-none mt-0.5 border ${
                      dark ? 'bg-blue-900/60 border-blue-700 text-blue-300' : 'bg-blue-50 border-blue-100 text-blue-600'
                    }`}>
                      <FIcon className="w-3 h-3" />
                    </div>
                    <div className="min-w-0">
                      <p className={`font-bold text-xs ${dark ? 'text-white' : 'text-slate-900'}`}>{f.title}</p>
                      <p className={`text-[11px] leading-normal ${dark ? 'text-blue-200/70' : 'text-slate-500'}`}>{f.text}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className={`mt-4 grid grid-cols-3 gap-2 pt-3 border-t ${dark ? 'border-blue-900/80' : 'border-slate-100'}`}>
              {product.stats.map((s) => (
                <StatBlock key={s.label} value={s.value} suffix={s.suffix} label={s.label} dark={dark} inView={inView} />
              ))}
            </div>

            <div className="pt-4 flex flex-wrap gap-2.5">
              {product.liveUrl ? (
                <a
                  href={product.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group inline-flex items-center gap-1.5 font-semibold text-xs px-4 py-2 rounded-lg transition-all shadow-sm !no-underline ${
                    dark ? 'bg-white !text-blue-950 hover:bg-blue-50' : 'bg-blue-600 !text-white hover:bg-blue-700'
                  }`}
                >
                  <span>Explore {product.name}</span>
                  <ExternalLink className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                </a>
              ) : (
                <a
                  href="#contact"
                  className={`group inline-flex items-center gap-1.5 font-semibold text-xs px-4 py-2 rounded-lg transition-all shadow-sm !no-underline ${
                    dark ? 'bg-white !text-blue-950 hover:bg-blue-50' : 'bg-blue-600 !text-white hover:bg-blue-700'
                  }`}
                >
                  <span>See {product.name} in action</span>
                  <ChevronRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </a>
              )}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

function TrustBand() {
  const [ref, inView] = useInView(0.2);
  const items = [
    { icon: ShieldCheck, label: 'Verified & secure' },
    { icon: Users, label: 'Built for real teams' },
    { icon: KeyRound, label: 'Role-based access' },
    { icon: TrendingUp, label: 'Scales with you' },
  ];
  return (
    <section ref={ref} className="bg-blue-50/70 py-4 border-b border-blue-100 z-10 relative">
      <div className={`max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 sm:grid-cols-4 gap-3 fade-up ${inView ? 'in' : ''}`}>
        {items.map((it) => {
          const Icon = it.icon;
          return (
            <div key={it.label} className="flex items-center gap-2 justify-center sm:justify-start min-w-0">
              <Icon className="w-3.5 h-3.5 text-blue-600 flex-none" />
              <span className="text-xs font-semibold text-slate-800 truncate">{it.label}</span>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function CTA() {
  const [ref, inView] = useInView(0.2);
  const [copied, setCopied] = useState(false);
  const [showMenu, setShowMenu] = useState(false);

  const email = 'info@keyansoftware.com';
  const subject = 'New Project Inquiry - Keyan Software';
  const body = 'Hi Keyan Team,\n\nI would like to discuss a software project with you:\n\n';

  const mailtoUri = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  const gmailUri = `https://mail.google.com/mail/?view=cm&fs=1&to=${email}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  const handleEmailClick = (e) => {
    // Attempt standard mailto protocol
    window.location.href = mailtoUri;
    // Also toggle the options dropdown for users without a desktop email client configured
    setShowMenu((prev) => !prev);
  };

  const copyToClipboard = (e) => {
    e.stopPropagation();
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <section id="contact" ref={ref} className="relative bg-blue-950 py-12 sm:py-14 overflow-visible z-20 text-center">
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=2000&q=80"
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover opacity-10"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-blue-950 via-blue-950/95 to-blue-900/90" />
      </div>

      <div className={`relative max-w-2xl mx-auto px-4 sm:px-6 z-10 fade-up ${inView ? 'in' : ''}`}>
        <h2 className="text-xl sm:text-3xl font-extrabold text-white tracking-tight">Have a system in mind?</h2>
        <p className="mt-2 text-blue-200/90 text-xs sm:text-sm max-w-lg mx-auto leading-relaxed">
          We take on a small number of builds at a time. Tell us what you're trying to run, and we'll tell you honestly if we're a fit.
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          {/* Email button container with popover */}
          <div className="relative inline-block text-left">
            <a
              href={mailtoUri}
              onClick={handleEmailClick}
              className="inline-flex items-center gap-2 bg-white !text-blue-950 hover:bg-blue-50 font-semibold text-xs px-5 py-2.5 rounded-xl transition-all shadow-md !no-underline cursor-pointer group border border-transparent hover:border-blue-200"
            >
              <Mail className="w-3.5 h-3.5 text-blue-600 shrink-0" />
              <span className="!text-blue-950 !no-underline font-semibold">{email}</span>
              <ArrowRight className="w-3.5 h-3.5 text-blue-950 transition-transform group-hover:translate-x-0.5" />
            </a>

            {showMenu && (
              <>
                <div
                  className="fixed inset-0 z-40"
                  onClick={() => setShowMenu(false)}
                />
                <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-3 w-72 bg-white rounded-2xl shadow-2xl border border-slate-200 p-2 z-50 text-slate-800 text-left">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 px-3 py-1.5 border-b border-slate-100 flex items-center justify-between">
                    <span>Send Message To</span>
                    <span className="text-[9px] text-blue-600 font-normal">info@keyansoftware.com</span>
                  </div>

                  <div className="space-y-1 pt-1">
                    <a
                      href={gmailUri}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setShowMenu(false)}
                      className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 hover:text-blue-600 hover:bg-blue-50 transition-colors !no-underline"
                    >
                      <span className="w-6 h-6 rounded-lg bg-red-50 text-red-600 flex items-center justify-center font-bold text-[11px] shrink-0">
                        M
                      </span>
                      <div className="flex-1 min-w-0">
                        <p className="truncate">Open in Gmail (Web)</p>
                      </div>
                      <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
                    </a>

                    <a
                      href={mailtoUri}
                      onClick={() => setShowMenu(false)}
                      className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 hover:text-blue-600 hover:bg-blue-50 transition-colors !no-underline"
                    >
                      <span className="w-6 h-6 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                        <Mail className="w-3.5 h-3.5" />
                      </span>
                      <div className="flex-1 min-w-0">
                        <p className="truncate">Default Mail App (Outlook)</p>
                      </div>
                    </a>

                    <button
                      type="button"
                      onClick={copyToClipboard}
                      className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 hover:text-blue-600 hover:bg-blue-50 transition-colors cursor-pointer text-left"
                    >
                      <span className="w-6 h-6 rounded-lg bg-slate-100 text-slate-600 flex items-center justify-center shrink-0">
                        {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                      </span>
                      <div className="flex-1 min-w-0">
                        <p className="truncate">{copied ? 'Copied to Clipboard!' : 'Copy Email Address'}</p>
                      </div>
                    </button>

                    <a
                      href="/contact"
                      onClick={() => setShowMenu(false)}
                      className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 hover:text-blue-600 hover:bg-blue-50 transition-colors !no-underline border-t border-slate-100 mt-1 pt-2"
                    >
                      <span className="w-6 h-6 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                        <MessageSquare className="w-3.5 h-3.5" />
                      </span>
                      <div className="flex-1 min-w-0">
                        <p className="truncate">Website Contact Form</p>
                      </div>
                      <ArrowRight className="w-3 h-3 text-slate-400" />
                    </a>
                  </div>
                </div>
              </>
            )}
          </div>

          <a href="tel:+919600046460" className="inline-flex items-center gap-1.5 text-blue-300 hover:text-white text-xs font-medium transition-colors !no-underline">
            <span>or call +91 96000 46460</span>
          </a>
        </div>
      </div>
    </section>
  );
}

/* ---------------- root ---------------- */

export default function ProductsPage() {
  useEffect(() => {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap';
    document.head.appendChild(link);
    return () => { document.head.removeChild(link); };
  }, []);

  return (
    <div style={{ fontFamily: "'Inter', ui-sans-serif, system-ui, sans-serif" }} className="bg-white w-full overflow-x-hidden text-slate-900">
      <style>{`
        @keyframes fadeUp { from { opacity:0; transform:translateY(12px);} to { opacity:1; transform:translateY(0);} }
        .fade-up { opacity:0; }
        .fade-up.in { animation: fadeUp .5s ease forwards; }
        .fade-up.delay-1.in { animation-delay:.08s; }
        .fade-up.delay-2.in { animation-delay:.15s; }
        .fade-up.delay-3.in { animation-delay:.22s; }
        .fade-up.delay-4.in { animation-delay:.3s; }

        @keyframes fadeSideL { from { opacity:0; transform:translateX(-16px);} to { opacity:1; transform:translateX(0);} }
        @keyframes fadeSideR { from { opacity:0; transform:translateX(16px);} to { opacity:1; transform:translateX(0);} }
        .fade-side { opacity:0; }
        .fade-side.from-left.in { animation: fadeSideL .5s ease forwards; }
        .fade-side.from-right.in { animation: fadeSideR .5s ease forwards; }

        @keyframes kenburns { 0% { transform:scale(1); } 100% { transform:scale(1.08); } }
        .kenburns { animation: kenburns 20s ease-in-out infinite alternate; }

        .blob { position:absolute; border-radius:9999px; filter: blur(80px); opacity:0.3; pointer-events:none; }
        .blob-a { width:280px; height:280px; background:#2563eb; top:-80px; left:-80px; }
        .blob-b { width:260px; height:260px; background:#1d4ed8; bottom:-100px; right:-80px; }
        .blob-c { width:280px; height:280px; background:#1d4ed8; top:30%; right:-100px; opacity:0.2; }

        @media (prefers-reduced-motion: reduce) {
          .fade-up, .fade-side { opacity:1 !important; animation:none !important; }
          .kenburns { animation:none !important; }
        }
      `}</style>

      <Hero />
      {PRODUCTS.map((p, i) => (
        <React.Fragment key={p.id}>
          <ProductSection product={p} />
          {i === 0 && <TrustBand />}
        </React.Fragment>
      ))}
      <CTA />
    </div>
  );
}
