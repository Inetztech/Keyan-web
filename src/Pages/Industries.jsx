import React, { useState, useEffect } from 'react';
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
  ExternalLink, 
  Lock,
  Server,
  Zap,
  BarChart3,
  Sparkles,
  Layers,
  Globe,
  Award,
  Clock,
  Check,
  Cpu
} from 'lucide-react';

// Product Assets
import inetzImg from '../aessts/products/inetz.png';
import hostelImg from '../aessts/products/hostel.png';

// Client Logos
import microsoftLogo from '../aessts/clients/microsoft.png';
import tataLogo from '../aessts/clients/tata.webp';
import infosysLogo from '../aessts/clients/infosys.png';
import wiproLogo from '../aessts/clients/wipro.png';
import hclLogo from '../aessts/clients/hcl.png';
import accentureLogo from '../aessts/clients/accenture.png';
import techMahindraLogo from '../aessts/clients/techMahindra.png';

/* ---------------- DATA DEFINITIONS ---------------- */

const SECTORS = [
  { id: 'edtech', name: 'Education & EdTech', short: 'EdTech', icon: GraduationCap },
  { id: 'hospitality', name: 'Hospitality & Real Estate', short: 'Hospitality', icon: Building2 },
  { id: 'hrtech', name: 'HR Tech & Workforce', short: 'HR Tech', icon: Users },
  { id: 'fintech', name: 'Banking & FinTech', short: 'FinTech', icon: Landmark },
  { id: 'healthcare', name: 'Healthcare & Life Sciences', short: 'Healthcare', icon: HeartPulse },
  { id: 'ecommerce', name: 'Retail & E-Commerce', short: 'E-Commerce', icon: ShoppingCart },
  { id: 'logistics', name: 'Logistics & Supply Chain', short: 'Logistics', icon: Truck },
  { id: 'manufacturing', name: 'Manufacturing & Industrial', short: 'Manufacturing', icon: Factory },
];

const INDUSTRY_CARDS = [
  // 1. Education & EdTech (3 Cards)
  {
    id: 'edtech-1',
    sectorId: 'edtech',
    title: 'Interactive Learning Portals',
    image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80',
    subtitleLine1: 'Empower student learning.',
    subtitleLine2: 'Build skills and accelerate careers.'
  },
  {
    id: 'edtech-2',
    sectorId: 'edtech',
    title: 'Online Coding & Exam Labs',
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80',
    subtitleLine1: 'Run secure student tests.',
    subtitleLine2: 'Instant results and score tracking.'
  },
  {
    id: 'edtech-3',
    sectorId: 'edtech',
    title: 'Internship & Placement System',
    image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80',
    subtitleLine1: 'Connect job-ready talent.',
    subtitleLine2: 'Streamline company hiring.'
  },

  // 2. Hospitality & Real Estate (3 Cards)
  {
    id: 'hospitality-1',
    sectorId: 'hospitality',
    title: 'Hostel & Facility Management',
    image: 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=800&q=80',
    subtitleLine1: 'Simplify building operations.',
    subtitleLine2: 'Track room bookings easily.'
  },
  {
    id: 'hospitality-2',
    sectorId: 'hospitality',
    title: 'Automated Rent & Fee Collection',
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=800&q=80',
    subtitleLine1: 'Collect monthly rent online.',
    subtitleLine2: 'Send automatic payment reminders.'
  },
  {
    id: 'hospitality-3',
    sectorId: 'hospitality',
    title: 'Resident Care & Maintenance App',
    image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=800&q=80',
    subtitleLine1: 'Assign repair staff quickly.',
    subtitleLine2: 'Resolve resident issues fast.'
  },

  // 3. HR Tech & Workforce (3 Cards)
  {
    id: 'hrtech-1',
    sectorId: 'hrtech',
    title: 'AI Voice Candidate Screening',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80',
    subtitleLine1: 'Automate initial interview calls.',
    subtitleLine2: 'Shortlist top talent with AI.'
  },
  {
    id: 'hrtech-2',
    sectorId: 'hrtech',
    title: 'Staff Attendance & Shift Manager',
    image: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=800&q=80',
    subtitleLine1: 'Track daily staff attendance.',
    subtitleLine2: 'Manage work shifts with ease.'
  },
  {
    id: 'hrtech-3',
    sectorId: 'hrtech',
    title: 'Automated Payroll & Salary System',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80',
    subtitleLine1: 'Calculate taxes accurately.',
    subtitleLine2: 'Pay employee salaries on time.'
  },

  // 4. Banking & FinTech (3 Cards)
  {
    id: 'fintech-1',
    sectorId: 'fintech',
    title: 'Fast & Secure Payment Gateways',
    image: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=800&q=80',
    subtitleLine1: 'Accept cards, UPI & transfers.',
    subtitleLine2: 'Handle heavy transaction volumes.'
  },
  {
    id: 'fintech-2',
    sectorId: 'fintech',
    title: 'Instant Digital Loans & Verification',
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=800&q=80',
    subtitleLine1: 'Verify customer identity online.',
    subtitleLine2: 'Approve and disburse loans fast.'
  },
  {
    id: 'fintech-3',
    sectorId: 'fintech',
    title: 'Transparent Accounting Ledgers',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80',
    subtitleLine1: 'Prevent calculation mistakes.',
    subtitleLine2: 'Audit your accounts anytime.'
  },

  // 5. Healthcare & Life Sciences (3 Cards)
  {
    id: 'healthcare-1',
    sectorId: 'healthcare',
    title: 'Telehealth & Video Consultations',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80',
    subtitleLine1: 'Connect patients with doctors online.',
    subtitleLine2: 'Clear, high-quality video calls.'
  },
  {
    id: 'healthcare-2',
    sectorId: 'healthcare',
    title: 'Electronic Medical Records Sync',
    image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=800&q=80',
    subtitleLine1: 'Keep patient history organized.',
    subtitleLine2: '100% confidential health records.'
  },
  {
    id: 'healthcare-3',
    sectorId: 'healthcare',
    title: 'Pharmacy & Medicine Stock Tracker',
    image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&q=80',
    subtitleLine1: 'Track expiry dates automatically.',
    subtitleLine2: 'Never run out of essential stock.'
  },

  // 6. Retail & E-Commerce (3 Cards)
  {
    id: 'ecommerce-1',
    sectorId: 'ecommerce',
    title: 'Custom Online Shopping Stores',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=800&q=80',
    subtitleLine1: 'Fast, modern storefronts.',
    subtitleLine2: 'Handles big festive sales smoothly.'
  },
  {
    id: 'ecommerce-2',
    sectorId: 'ecommerce',
    title: 'Multi-Store Inventory Sync',
    image: 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?auto=format&fit=crop&w=800&q=80',
    subtitleLine1: 'Prevent running out of items.',
    subtitleLine2: 'Sync stock across all branches.'
  },
  {
    id: 'ecommerce-3',
    sectorId: 'ecommerce',
    title: 'Easy 1-Click Online Checkout',
    image: 'https://images.unsplash.com/photo-1556742049-0a67e557224f?auto=format&fit=crop&w=800&q=80',
    subtitleLine1: 'Make purchasing fast and easy.',
    subtitleLine2: 'Accept international payments.'
  },

  // 7. Logistics & Supply Chain (3 Cards)
  {
    id: 'logistics-1',
    sectorId: 'logistics',
    title: 'Live GPS Fleet Tracking',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80',
    subtitleLine1: 'Track vehicle locations in real time.',
    subtitleLine2: 'Monitor fuel usage and driver safety.'
  },
  {
    id: 'logistics-2',
    sectorId: 'logistics',
    title: 'Smart Delivery Route Planner',
    image: 'https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=800&q=80',
    subtitleLine1: 'Find the fastest delivery paths.',
    subtitleLine2: 'Save fuel and deliver on time.'
  },
  {
    id: 'logistics-3',
    sectorId: 'logistics',
    title: 'Warehouse Inventory Scanner',
    image: 'https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=800&q=80',
    subtitleLine1: 'Scan shipments with barcode scanners.',
    subtitleLine2: 'Speed up order dispatch.'
  },

  // 8. Manufacturing & Industrial (3 Cards)
  {
    id: 'manufacturing-1',
    sectorId: 'manufacturing',
    title: 'Factory Machine Health Tracker',
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80',
    subtitleLine1: 'Track machine operating hours.',
    subtitleLine2: 'Spot production delays early.'
  },
  {
    id: 'manufacturing-2',
    sectorId: 'manufacturing',
    title: 'AI Breakdown Prevention',
    image: 'https://images.unsplash.com/photo-1565043589221-1a6fd9ae45c7?auto=format&fit=crop&w=800&q=80',
    subtitleLine1: 'Detect abnormal machine alerts.',
    subtitleLine2: 'Fix issues before equipment stops.'
  },
  {
    id: 'manufacturing-3',
    sectorId: 'manufacturing',
    title: 'Raw Material & Supplier Orders',
    image: 'https://images.unsplash.com/photo-1504917599217-d4dc5ebe6122?auto=format&fit=crop&w=800&q=80',
    subtitleLine1: 'Automate reorders from suppliers.',
    subtitleLine2: 'Keep production lines running.'
  }
];

const COMPLIANCE_ITEMS = [
  {
    icon: ShieldCheck,
    title: 'Customer Data Privacy',
    desc: 'We store your customer data securely with strict privacy protections that comply with international regulations.'
  },
  {
    icon: Lock,
    title: 'Multi-Layer Security',
    desc: 'Role-based staff permissions, two-factor authentication, and end-to-end data encryption for complete peace of mind.'
  },
  {
    icon: Server,
    title: '99.9% Cloud Uptime',
    desc: 'Hosted on secure AWS cloud servers with automated daily backups so your business systems stay online 24/7.'
  },
  {
    icon: Zap,
    title: 'Safe & Certified Payments',
    desc: 'Bank-grade payment security so credit card details and bank accounts are protected against fraud.'
  }
];

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Requirements & Compliance Review',
    desc: 'We analyze your business rules, industry standards, and daily workflows to plan the right software foundation.'
  },
  {
    step: '02',
    title: 'Tailored System Architecture',
    desc: 'Our software architects design clean database structures, scalable backend services, and intuitive screen designs tailored to your operations.'
  },
  {
    step: '03',
    title: 'Rigorous Stress & Security Testing',
    desc: 'We thoroughly test the application against heavy traffic loads, security vulnerabilities, and real user scenarios to ensure stability.'
  },
  {
    step: '04',
    title: 'Zero-Downtime Launch & 24/7 SLA',
    desc: 'Smooth release to reliable cloud infrastructure, backed by proactive uptime monitoring and round-the-clock technical support.'
  }
];

const CLIENT_LOGOS = [
  { name: 'Microsoft', logo: microsoftLogo },
  { name: 'Tata', logo: tataLogo },
  { name: 'Infosys', logo: infosysLogo },
  { name: 'Wipro', logo: wiproLogo },
  { name: 'HCL', logo: hclLogo },
  { name: 'Accenture', logo: accentureLogo },
  { name: 'Tech Mahindra', logo: techMahindraLogo }
];

/* ---------------- MAIN COMPONENT ---------------- */

export default function Industries() {
  const [activeCategory, setActiveCategory] = useState(SECTORS[0].id);

  const filteredCards = INDUSTRY_CARDS.filter(
    (card) => card.sectorId === activeCategory
  );

  return (
    <div className="bg-white min-h-screen text-slate-900 font-sans selection:bg-blue-600 selection:text-white pt-20">

      {/* ---------------- 1. HERO SECTION ---------------- */}
      <section className="relative overflow-hidden bg-[#070e24] text-white py-20 lg:py-12 border-b border-blue-950">
        {/* Ambient background glows */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-32 -left-32 w-96 h-96 bg-blue-600/20 rounded-full blur-[120px]" />
          <div className="absolute bottom-0 -right-32 w-96 h-96 bg-indigo-600/20 rounded-full blur-[140px]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.06)_1px,transparent_0)] bg-[length:32px_32px] opacity-40" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            
            {/* Left Column Content */}
            <div className="lg:col-span-7">

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
                Software Architectures Built for <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-sky-300 to-indigo-300"> <br />High-Stakes Industries.</span>
              </h1>

              <p className="mt-6 text-base sm:text-lg text-slate-300 leading-relaxed font-normal">
                Every industry faces unique daily challenges, compliance standards, and heavy customer demand. At Keyan Software, we build purpose-driven software systems—from career learning platforms and hostel facility management to secure financial tools and healthcare portals.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#all-industries"
                  className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm px-6 py-3 rounded-xl transition-all shadow-lg shadow-blue-600/30 !no-underline"
                >
                  <span>Explore Industries</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/15 text-white border border-white/20 font-semibold text-sm px-6 py-3 rounded-xl transition-all backdrop-blur-sm !no-underline"
                >
                  <span>Get a Free Consultation</span>
                </Link>
              </div>
            </div>

            {/* Right Column: Modern Architectural & Enterprise Showcase */}
            <div className="lg:col-span-5 relative mt-8 lg:mt-0">
              {/* Ambient radial glow */}
              <div className="absolute -inset-4 bg-gradient-to-tr from-blue-600/30 via-sky-500/20 to-indigo-600/30 rounded-3xl blur-2xl opacity-75 pointer-events-none" />

              <div className="relative">
                {/* Main Hero Visual Card */}
                <div className="relative rounded-3xl overflow-hidden border border-white/15 shadow-2xl bg-slate-900 group">
                  <img
                    src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=85"
                    alt="Enterprise software architecture across modern industries"
                    className="w-full h-[360px] sm:h-[420px] object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#070e24]/80 via-transparent to-transparent pointer-events-none" />

                  {/* Sleek bottom glass bar embedded within image */}
                  <div className="absolute bottom-4 inset-x-4 bg-slate-900/80 backdrop-blur-md border border-white/15 rounded-2xl p-4 flex items-center justify-between shadow-xl">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-blue-600/30 border border-blue-500/40 flex items-center justify-center text-blue-400 shrink-0">
                        <Layers className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-sm font-bold text-white leading-tight">
                          Full-Stack Domain Solutions
                        </div>
                        <div className="text-xs text-slate-300 mt-0.5">
                          Built for High Traffic & Scale
                        </div>
                      </div>
                    </div>
                    <div className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-950/70 border border-emerald-500/40 text-emerald-400 text-xs font-semibold">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      <span>8 Verticals</span>
                    </div>
                  </div>
                </div>

                

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ---------------- 2. PROVEN FLAGSHIP SPOTLIGHTS (KEYAN PRODUCTS) ---------------- */}
      <section className="py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-blue-600 font-bold tracking-wider uppercase text-xs">
              REAL SOFTWARE IN ACTION
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950 mt-2">
              Real Software Platforms Powering Everyday Businesses
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-3">
              We don’t just build theoretical concepts. Keyan designs, builds, and maintains live software platforms that power daily operations and serve thousands of users.
            </p>
          </div>

          <div className="space-y-12">
            
            {/* SPOTLIGHT 1: EDTECH & HIGHER EDUCATION (iNetz) */}
            <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden p-6 sm:p-10 transition-all hover:shadow-2xl">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-6 space-y-5">
                  <div className="flex items-center gap-2">
                    <span className="p-2 rounded-xl bg-blue-50 text-blue-600 border border-blue-100">
                      <GraduationCap className="w-5 h-5" />
                    </span>
                    <span className="text-xs font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-3 py-1 rounded-md">
                      Education & EdTech Spotlight
                    </span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-snug">
                    iNetz Technologies: Career Training & Student Internship Platform
                  </h3>

                  <p className="text-slate-600 text-sm leading-relaxed">
                    Designed and maintained by Keyan Software, iNetz Technologies provides project-driven courses, corporate internships, and job placement assistance for thousands of engineering graduates. The system seamlessly handles live coding evaluation, industrial mentor assignments, and enterprise placement drives.
                  </p>

                  <div className="grid grid-cols-2 gap-3 pt-2">
                    <div className="border border-slate-100 bg-slate-50/70 rounded-xl p-3">
                      <div className="text-lg font-bold text-slate-900">10+ Tech Courses</div>
                      <p className="text-xs text-slate-500 mt-0.5">Full-Stack, Python, AI & Cloud</p>
                    </div>
                    <div className="border border-slate-100 bg-slate-50/70 rounded-xl p-3">
                      <div className="text-lg font-bold text-slate-900">10,000+ Internships</div>
                      <p className="text-xs text-slate-500 mt-0.5">Corporate practical projects</p>
                    </div>
                  </div>

                  <div className="pt-3 flex flex-wrap items-center gap-4">
                    <a
                      href="https://inetztech.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs px-5 py-2.5 rounded-xl transition-all shadow-md !no-underline"
                    >
                      <span>Visit inetztech.com</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                    <Link
                      to="/products#inetz"
                      className="text-xs font-bold text-slate-700 hover:text-blue-600 transition-colors inline-flex items-center gap-1 !no-underline"
                    >
                      <span>Read Product Case Study</span>
                      <ChevronRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-6">
                  <div className="rounded-2xl border border-slate-200 overflow-hidden shadow-lg bg-slate-50 p-2">
                    <img
                      src={inetzImg}
                      alt="iNetz Technologies Live Website Showcase"
                      className="w-full h-auto rounded-xl object-cover shadow-sm transition-transform duration-500 hover:scale-[1.01]"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* SPOTLIGHT 2: HOSPITALITY & FACILITY MANAGEMENT (HMS) */}
            <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden p-6 sm:p-10 transition-all hover:shadow-2xl">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-6 lg:order-2 space-y-5">
                  <div className="flex items-center gap-2">
                    <span className="p-2 rounded-xl bg-amber-50 text-amber-600 border border-amber-100">
                      <Building2 className="w-5 h-5" />
                    </span>
                    <span className="text-xs font-bold uppercase tracking-wider text-amber-700 bg-amber-50 px-3 py-1 rounded-md">
                      Facility & Real Estate Spotlight
                    </span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-snug">
                    Hostel Management System (HMS): Smart Building & Property Management Platform
                  </h3>

                  <p className="text-slate-600 text-sm leading-relaxed">
                    Designed for multi-branch PG and student hostel networks, HMS automates bed allocation, recurring student fee collections, digital entry logging, and maintenance ticket resolution across 180+ hostels.
                  </p>

                  <div className="grid grid-cols-2 gap-3 pt-2">
                    <div className="border border-slate-100 bg-slate-50/70 rounded-xl p-3">
                      <div className="text-lg font-bold text-slate-900">65,000+ Beds</div>
                      <p className="text-xs text-slate-500 mt-0.5">Real-time live occupancy</p>
                    </div>
                    <div className="border border-slate-100 bg-slate-50/70 rounded-xl p-3">
                      <div className="text-lg font-bold text-slate-900">40% Less Admin</div>
                      <p className="text-xs text-slate-500 mt-0.5">Zero paper invoice overhead</p>
                    </div>
                  </div>

                  <div className="pt-3 flex flex-wrap items-center gap-4">
                    <a
                      href="https://www.brindhavanamhostels.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-amber-600 hover:bg-amber-700 text-white font-semibold text-xs px-5 py-2.5 rounded-xl transition-all shadow-md !no-underline"
                    >
                      <span>Explore brindhavanamhostels.com</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                    <Link
                      to="/products#hms"
                      className="text-xs font-bold text-slate-700 hover:text-amber-600 transition-colors inline-flex items-center gap-1 !no-underline"
                    >
                      <span>View HMS Product Specs</span>
                      <ChevronRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-6 lg:order-1">
                  <div className="rounded-2xl border border-slate-200 overflow-hidden shadow-lg bg-slate-50 p-2">
                    <img
                      src={hostelImg}
                      alt="Hostel Management System Portal"
                      className="w-full h-auto rounded-xl object-cover shadow-sm transition-transform duration-500 hover:scale-[1.01]"
                    />
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ---------------- 3. FULL INDUSTRY DIRECTORY WITH FILTER ---------------- */}
      <section id="all-industries" className="py-20 bg-[#0c1017] text-white border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="text-blue-400 font-bold tracking-wider uppercase text-xs">
                COMPREHENSIVE SECTOR PORTFOLIO
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mt-2">
                Tailored Software Architectures for Every Domain
              </h2>
              <p className="text-slate-300 text-sm sm:text-base mt-2 max-w-2xl">
                Explore how we build custom software that solves everyday operations, keeps data safe, and delivers great customer experiences across major industries.
              </p>
            </div>

            {/* Filter Pills */}
            <div className="flex flex-wrap gap-2">
              {SECTORS.map((sec) => (
                <button
                  key={sec.id}
                  onClick={() => setActiveCategory(sec.id)}
                  className={`text-xs font-semibold px-3.5 py-1.5 rounded-lg transition-all cursor-pointer ${
                    activeCategory === sec.id
                      ? 'bg-blue-600 text-white shadow-sm border border-blue-500'
                      : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700 border border-slate-700/60'
                  }`}
                >
                  {sec.short}
                </button>
              ))}
            </div>
          </div>

          {/* Industry Cards Grid - Matched Exactly to Reference Design */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {filteredCards.map((card) => (
              <div
                key={card.id}
                className="group bg-[#2d3238] rounded-none sm:rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col hover:-translate-y-1.5 border border-slate-700/40"
              >
                {/* Top Photo Banner */}
                <div className="relative h-48 sm:h-52 w-full overflow-hidden bg-slate-900">
                  <img
                    src={card.image}
                    alt={card.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#2d3238]/60 via-transparent to-transparent opacity-30" />
                </div>

                {/* Bottom Dark Panel with Copy and Circular Blue Button */}
                <div className="p-6 bg-[#2d3238] flex items-center justify-between gap-4 flex-1">
                  <div className="flex-1 min-w-0">
                    <h3 className="text-xl font-bold text-white tracking-tight mb-2 group-hover:text-blue-400 transition-colors">
                      {card.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-300 leading-snug font-normal">
                      {card.subtitleLine1}
                      <br />
                      {card.subtitleLine2}
                    </p>
                  </div>

                  {/* Circular Blue Action Button with White Arrow */}
                  <Link
                    to="/contact"
                    className="w-9 h-9 rounded-full bg-[#3b82f6] hover:bg-blue-600 text-white flex items-center justify-center shrink-0 shadow-md group-hover:scale-105 transition-all !no-underline"
                    title={`Explore ${card.title}`}
                  >
                    <ArrowRight className="w-4 h-4 text-white transition-transform group-hover:translate-x-0.5" strokeWidth={2.2} />
                  </Link>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ---------------- 4. SECURITY, COMPLIANCE & ARCHITECTURAL INTEGRITY ---------------- */}
      <section className="py-20 bg-[#070e24] text-white relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40rem] h-[40rem] bg-blue-700/10 rounded-full blur-[140px]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.04)_1px,transparent_0)] bg-[length:24px_24px] opacity-40" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-blue-400 font-bold tracking-wider uppercase text-xs">
              FOUNDATIONAL TRUST
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mt-2">
              Cross-Industry Security & Compliance Framework
            </h2>
            <p className="text-slate-300 text-sm sm:text-base mt-3">
              Whether you operate in banking, healthcare, or logistics, your application is built from day one to follow strict privacy rules and keep your data safe.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {COMPLIANCE_ITEMS.map((item, i) => {
              const CIcon = item.icon;
              return (
                <div
                  key={i}
                  className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 backdrop-blur-sm hover:border-blue-600/60 transition-all"
                >
                  <div className="w-10 h-10 rounded-xl bg-blue-900/50 border border-blue-700/60 flex items-center justify-center text-blue-300 mb-4">
                    <CIcon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-white tracking-tight mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-12 bg-blue-950/40 border border-blue-800/60 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-1">
              <h4 className="text-base sm:text-lg font-bold text-white">
                Require specialized industry compliance verification?
              </h4>
              <p className="text-xs sm:text-sm text-slate-300">
                Our team can review your industry requirements, security setups, and data privacy safeguards.
              </p>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs sm:text-sm px-6 py-3 rounded-xl transition-all shadow-md shrink-0 !no-underline"
            >
              <span>Request Compliance Consultation</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ---------------- 5. OUR 4-STAGE DOMAIN EXECUTION PROCESS ---------------- */}
      <section className="py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-blue-600 font-bold tracking-wider uppercase text-xs">
              HOW WE DELIVER
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 tracking-tight mt-2">
              Our Industry Delivery Lifecycle
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-3">
              From the initial compliance assessment to production cloud deployment, our engineering lifecycle eliminates risks at every milestone.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROCESS_STEPS.map((step) => (
              <div
                key={step.step}
                className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm hover:shadow-md transition-all relative overflow-hidden"
              >
                <div className="text-3xl font-black text-blue-100 mb-3 tracking-tighter">
                  {step.step}
                </div>
                <h3 className="text-base font-bold text-slate-900 tracking-tight mb-2">
                  {step.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- 6. TRUSTED CLIENT & PARTNER NETWORK ---------------- */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-8">
            ENGINEERING TALENT & SYSTEMS RECOGNIZED ACROSS INDUSTRY LEADERS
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

      {/* ---------------- 7. CALL TO ACTION ---------------- */}
      <section className="relative py-20 bg-[#070e24] text-white text-center overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-blue-600/20 rounded-full blur-[140px]" />
        </div>

        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-blue-400 font-bold tracking-wider uppercase text-xs">
            START YOUR BUILD
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mt-2">
            Ready to Build a High-Impact System for Your Sector?
          </h2>
          <p className="mt-4 text-slate-300 text-sm sm:text-base leading-relaxed">
            Whether you need to scale an education platform, modernize building operations, or launch secure financial payment tools, Keyan Software provides the experienced engineers to make it happen.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm px-6 py-3.5 rounded-xl transition-all shadow-lg shadow-blue-600/30 !no-underline"
            >
              <span>Schedule a Free Project Consultation</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="tel:+919600046460"
              className="inline-flex items-center gap-2 bg-slate-900 border border-slate-800 hover:bg-slate-800 text-slate-200 font-semibold text-sm px-6 py-3.5 rounded-xl transition-all !no-underline"
            >
              <span>Call +91 96000 46460</span>
            </a>
          </div>

          <p className="mt-6 pt-2 text-xs text-slate-400">
            Work directly with experienced software engineers from start to finish.
          </p>
        </div>
      </section>

    </div>
  );
}

