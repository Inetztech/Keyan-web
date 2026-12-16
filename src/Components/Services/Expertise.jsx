import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
import {
  Code2,
  Smartphone,
  Database,
  Cloud,
  BarChart3,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Zap,
  Lock,
  Activity,
  Server,
  Layers,
} from "lucide-react";

// Importing your image files
import E1 from "../../aessts/Photos/A16.jpg";
import E2 from "../../aessts/services/unified_architecture.jpg";

const SERVICES = [
  {
    id: "web-development",
    icon: Code2,
    title: "Custom Web Applications",
    tagline:
      "Fast, modern web applications built using React and Next.js.",
    description:
      "We build custom web applications designed to load quickly, handle heavy daily traffic effortlessly, and connect smoothly with your existing business tools.",
    capabilities: [
      "Modern React & Next.js Web Platforms",
      "Fast, Secure API & Database Connections",
      "Interactive Portals & Business Dashboards",
    ],
    image:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Custom Web Application Development Code View",
  },
  {
    id: "mobile-apps",
    icon: Smartphone,
    title: "Mobile App Engineering",
    tagline: "Smooth mobile apps for both iPhone (iOS) and Android.",
    description:
      "Deliver fluid mobile experiences with offline support, biometric security (Face ID & Fingerprint), fast loading, and instant push notifications.",
    capabilities: [
      "Cross-Platform Apps (React Native / Flutter)",
      "High-Speed Native iOS & Android Performance",
      "Biometric Login & Instant Push Notifications",
    ],
    image:
      "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Mobile App UI Design and Development",
  },
  {
    id: "enterprise-crm",
    icon: Database,
    title: "Enterprise CRM Platforms",
    tagline: "A custom sales and customer management system tailored to your team.",
    description:
      "Stop paying expensive monthly user license fees. We build bespoke CRM tools to track leads, automate follow-ups, and keep your entire team in sync.",
    capabilities: [
      "Automated Lead Tracking & Sales Pipelines",
      "Payment Gateway & Invoice Integrations",
      "Role-Based Team Access & Audit History",
    ],
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Enterprise CRM Analytics Dashboard",
  },
  {
    id: "cloud-infrastructure",
    icon: Cloud,
    title: "Cloud Systems & DevOps",
    tagline:
      "Secure cloud hosting, automated setups, and 99.9% uptime on AWS.",
    description:
      "Run your software on secure, high-speed cloud infrastructure. We set up automated deployments and proactive monitoring so your system stays fast and always online.",
    capabilities: [
      "AWS Cloud Setup & Cost Optimization",
      "Docker Containers & Server Auto-Scaling",
      "Automated Testing & Zero-Downtime Updates",
    ],
    image:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Cloud Infrastructure & Servers",
  },
  {
    id: "data-analytics",
    icon: BarChart3,
    title: "Data Analytics & Intelligence",
    tagline: "Turn your business numbers into clean, real-time visual dashboards.",
    description:
      "Bring your sales, operations, and customer data into clear, interactive dashboards so you can spot trends and make smart business decisions quickly.",
    capabilities: [
      "Real-Time Executive Visual Dashboards",
      "Automated Data Sync Across Departments",
      "Custom Key Performance Metrics & Reports",
    ],
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Data Analytics and Intelligence Visuals",
  },
];

const PROCESS_STEPS = [
  {
    num: "01",
    title: "Discovery & Architecture",
    desc: "We analyze your business requirements, map how data should flow, and design a clear technical plan before writing code.",
    image:
      "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=600&q=80",
  },
  {
    num: "02",
    title: "Agile Development",
    desc: "Short development cycles with clear progress updates, live demo previews, and fast feedback loops.",
    image:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=600&q=80",
  },
  {
    num: "03",
    title: "Quality & Security Audit",
    desc: "Thorough automated testing, data security checks, and performance reviews before launch.",
    image:
      "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=600&q=80",
  },
  {
    num: "04",
    title: "Deployment & Scaling",
    desc: "Smooth production launch with 24/7 uptime monitoring, error alerts, and ongoing support.",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80",
  },
];

const Expertise = () => {
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
      easing: "ease-out",
    });
  }, []);

  return (
    <div className="bg-white text-slate-800 min-h-screen pt-20 font-sans selection:bg-blue-500/20 selection:text-blue-800 overflow-x-hidden">
      {/* SECTION 1 [DARK PRODUCTS THEME]: Hero Section */}
      <section className="relative overflow-hidden py-16 lg:py-24 bg-gradient-to-r from-blue-950 via-blue-950/95 to-blue-900/90 text-white flex items-center border-b border-blue-900/50">
        {/* Ambient Glow Effects matching Products Hero */}
        <div className="absolute -top-20 -left-20 w-80 h-80 bg-blue-600/25 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-700/25 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.05)_1px,transparent_0)] bg-[length:24px_24px] opacity-30 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Content Block */}
            <div className="lg:col-span-7 space-y-5" data-aos="fade-right">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-wider uppercase text-blue-300 bg-blue-900/60 border border-blue-700/60 rounded-full px-3.5 py-1 shadow-sm">
                <Layers className="w-3.5 h-3.5 text-blue-400" /> Services & Engineering
              </span>

              {/* Headline */}
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
                Enterprise{" "}
                <span className="text-blue-300">
                  Business Solutions
                </span>{" "}
                & Engineering
              </h1>

              {/* Paragraph */}
              <p className="text-blue-200/90 text-sm sm:text-base leading-relaxed max-w-2xl font-normal">
                We build dependable digital systems—from{" "}
                <span className="text-white font-semibold border-b-2 border-blue-400/50">
                  full-stack web platforms
                </span>{" "}
                and native mobile apps to custom enterprise CRMs, secure cloud setups,
                and{" "}
                <span className="text-white font-semibold border-b-2 border-blue-400/50">
                  real-time reporting dashboards
                </span>.
              </p>

              {/* CTA Buttons */}
              <div className="pt-2 flex flex-wrap gap-3">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 bg-white hover:bg-blue-50 !text-blue-950 font-semibold text-xs px-5 py-2.5 rounded-xl transition-all duration-200 shadow-md !no-underline group"
                >
                  <span>Discuss Your Project</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
                <a
                  href="#solutions"
                  className="inline-flex items-center gap-2 border border-blue-700/80 !text-white hover:bg-blue-900/60 font-semibold text-xs px-5 py-2.5 rounded-xl transition-all !no-underline"
                >
                  <span>Explore Services</span>
                </a>
              </div>
            </div>

            {/* Right Image Block */}
            <div className="lg:col-span-5" data-aos="fade-left">
              <div className="relative">
                {/* Subtle Ambient Glow */}
                <div className="absolute -inset-1.5 bg-gradient-to-tr from-blue-500 to-sky-400 rounded-3xl blur-xl opacity-25" />

                <div className="relative rounded-2xl overflow-hidden border border-blue-800/80 shadow-2xl bg-blue-900/40">
                  <img
                    src={E1}
                    alt="Keyan Technology Architecture Overview"
                    className="w-full h-auto object-cover aspect-[4/3] hover:scale-105 transition-transform duration-500"
                  />
                  {/* Dark Card Overlay for High Contrast Text */}
                  <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-blue-950 via-blue-950/85 to-transparent p-5">
                    <div className="text-xs font-bold text-white tracking-wide">
                      Marketplace System Unification
                    </div>
                    <div className="text-[11px] text-blue-300 font-medium mt-0.5">
                      Production-grade architecture tailored for growth
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2 [LIGHT THEME]: Image-Based Operations & Systems Showcase */}
      <section className="py-20 bg-white text-slate-900 border-b border-slate-100 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Image Block */}
            <div className="lg:col-span-6" data-aos="fade-right">
              <div className="relative rounded-2xl overflow-hidden border border-slate-200/90 shadow-xl bg-slate-50 group">
                <img
                  src={E2}
                  alt="Unified Architecture Framework"
                  className="w-full h-full object-cover aspect-[16/10] group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-blue-950/40 via-transparent to-transparent pointer-events-none" />
              </div>
            </div>

            {/* Content Column */}
            <div className="lg:col-span-6 space-y-5" data-aos="fade-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100">
                <Layers className="w-3.5 h-3.5 text-blue-600" />
                <span className="text-blue-600 font-bold tracking-wider uppercase text-[11px]">
                  Unified Architecture
                </span>
              </div>

              <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
                Connect Disconnected Systems with{" "}
                <span className="text-blue-600">Centralized Logic</span>
              </h2>

              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                Businesses work faster when everyone has the right information.
                Instead of letting your team's data get trapped across separate spreadsheets,
                old tools, and disconnected apps, we build central{" "}
                <span className="text-blue-600 font-semibold">
                  API connections & unified databases
                </span>{" "}
                that link your mobile apps, daily operations, and management
                dashboards together in real time.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div className="p-3.5 bg-blue-50/70 rounded-xl border border-blue-100 flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-white text-blue-600 flex items-center justify-center shrink-0 border border-blue-100 shadow-xs">
                    <Lock className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-900">
                      <span className="text-blue-600">Bank-Grade</span> Security
                    </div>
                    <div className="text-[10px] text-slate-500">
                      Enterprise-grade data encryption
                    </div>
                  </div>
                </div>

                <div className="p-3.5 bg-blue-50/70 rounded-xl border border-blue-100 flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-white text-blue-600 flex items-center justify-center shrink-0 border border-blue-100 shadow-xs">
                    <Zap className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-900">
                      <span className="text-blue-600">Instant</span> Sync
                    </div>
                    <div className="text-[10px] text-slate-500">
                      Real-time updates across apps
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3 [DARK PRODUCTS THEME]: Image-Driven Services Showcase */}
      <section id="solutions" className="py-20 bg-blue-950 text-white border-b border-blue-900/60 relative overflow-hidden scroll-mt-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.05)_1px,transparent_0)] bg-[length:24px_24px] opacity-40 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div
            className="text-center max-w-3xl mx-auto mb-16"
            data-aos="fade-up"
          >
            <span className="text-blue-400 font-bold text-xs uppercase tracking-widest">
              Specialized Capabilities
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight mt-1">
              End-to-End{" "}
              <span className="text-blue-300">Technology Solutions</span>
            </h2>
            <p className="text-blue-200/80 text-xs sm:text-sm mt-2">
              Every solution is backed by high-availability architecture,
              intuitive design, and custom codebase ownership.
            </p>
          </div>

          <div className="space-y-12">
            {SERVICES.map((srv, idx) => {
              const Icon = srv.icon;
              const isEven = idx % 2 === 0;

              return (
                <div
                  key={srv.id}
                  data-aos="fade-up"
                  className="bg-blue-900/40 rounded-3xl border border-blue-800/80 overflow-hidden shadow-2xl hover:border-blue-500/80 transition-all p-6 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
                >
                  {/* Image Block */}
                  <div
                    className={`lg:col-span-6 relative ${isEven ? "lg:order-1" : "lg:order-2"}`}
                  >
                    <div className="rounded-2xl overflow-hidden border border-blue-800/80 shadow-md group relative aspect-[16/10] bg-blue-950">
                      <img
                        src={srv.image}
                        alt={srv.imageAlt}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-blue-950/70 via-transparent to-transparent opacity-60" />

                      <div className="absolute top-4 left-4 bg-blue-950/90 backdrop-blur-md px-3 py-1.5 rounded-lg border border-blue-700/70 flex items-center gap-2">
                        <Icon className="w-4 h-4 text-blue-300" />
                        <span className="text-xs font-bold text-white">
                          {srv.title}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Details Block */}
                  <div
                    className={`lg:col-span-6 space-y-4 ${isEven ? "lg:order-2" : "lg:order-1"}`}
                  >
                    <div className="w-10 h-10 bg-blue-600 text-white rounded-xl flex items-center justify-center shadow-md border border-blue-500">
                      <Icon className="w-5 h-5" />
                    </div>

                    <h3 className="text-2xl font-bold text-white">
                      {srv.title}
                    </h3>
                    <p className="text-blue-300 font-medium text-xs sm:text-sm">
                      {srv.tagline}
                    </p>
                    <p className="text-blue-200/80 text-xs sm:text-sm leading-relaxed">
                      {srv.description}
                    </p>

                    <div className="pt-2 space-y-2 border-t border-blue-800/70">
                      <span className="text-[10px] font-bold text-blue-300 uppercase tracking-wider block mb-1">
                        Key Deliverables
                      </span>
                      {srv.capabilities.map((cap, cIdx) => (
                        <div
                          key={cIdx}
                          className="flex items-start gap-2 text-xs text-blue-100"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-blue-400 shrink-0 mt-0.5" />
                          <span>{cap}</span>
                        </div>
                      ))}
                    </div>

                    <div className="pt-3">
                      <Link
                        to="/contact"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold bg-white !text-blue-950 hover:bg-blue-50 px-4 py-2 rounded-lg transition-all shadow-sm !no-underline"
                      >
                        <span>Start {srv.title} Build</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 4 [LIGHT THEME]: Execution Methodology */}
      <section className="py-20 bg-white text-slate-900 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className="text-center max-w-3xl mx-auto mb-16"
            data-aos="fade-up"
          >
            <span className="text-blue-600 font-bold text-xs uppercase tracking-widest">
              Execution Methodology
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mt-1">
              How We Turn Requirements into{" "}
              <span className="text-blue-600">Production Systems</span>
            </h2>
            <p className="text-slate-600 text-xs sm:text-sm mt-2">
              A structured four-stage development pipeline engineered to
              eliminate delivery risks and ensure clean code deployment.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROCESS_STEPS.map((st, i) => (
              <div
                key={i}
                data-aos="fade-up"
                data-aos-delay={i * 100}
                className="bg-white border border-slate-200/90 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:border-blue-200 transition-all flex flex-col justify-between"
              >
                <div className="relative aspect-[16/10] overflow-hidden border-b border-slate-100">
                  <img
                    src={st.image}
                    alt={st.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-blue-950/60 via-transparent to-transparent" />
                  <span className="absolute top-3 left-3 bg-blue-600 text-white font-mono font-extrabold text-xs px-2.5 py-1 rounded-md shadow-md">
                    {st.num}
                  </span>
                </div>

                <div className="p-5 space-y-2 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-base font-bold text-slate-900">
                      {st.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed mt-1.5 mb-0">
                      {st.desc}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5 [DARK PRODUCTS THEME]: Call To Action Banner */}
      <section className="relative py-16 sm:py-20 bg-gradient-to-r from-blue-950 via-blue-950/95 to-blue-900/90 text-white text-center overflow-hidden">
        <div
          className="relative max-w-2xl mx-auto px-4 sm:px-6 z-10"
          data-aos="fade-up"
        >
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white mb-3 tracking-tight">
            Ready to Build Your{" "}
            <span className="text-blue-300">Custom Software</span>?
          </h2>
          <p className="text-blue-200/90 text-xs sm:text-sm leading-relaxed max-w-xl mx-auto mb-8 font-normal">
            Get in touch with our engineering team to review your requirements, receive an estimate, or view live demos.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-white hover:bg-blue-50 !text-blue-950 font-semibold text-xs px-6 py-3 rounded-xl transition-all shadow-md !no-underline"
          >
            <span>Schedule a Free Consultation</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>

      
    </div>
  );
};

export default Expertise;
