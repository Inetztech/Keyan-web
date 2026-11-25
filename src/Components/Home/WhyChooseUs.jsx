import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Users, Zap, Cpu, ShieldCheck, Gauge, Clock,
  ArrowRight, Sparkles, Check,
  Lock, TrendingUp, Layers, Award
} from 'lucide-react';

const ADVANTAGES = [
  {
    id: 'senior-talent',
    icon: Users,
    stat: '6+ Years',
    statLabel: 'Avg Experience',
    title: 'Experienced Developers Only',
    description:
      'Work directly with seasoned software engineers who build it right the first time—no junior developers practicing on your project.',
    tags: ['Direct Developer Access', 'Expert Team', 'Senior Engineers Only'],
  },
  {
    id: 'velocity',
    icon: Zap,
    stat: '2x',
    statLabel: 'Faster Launch',
    title: 'Fast, On-Time Delivery',
    description:
      'We work in quick 2-week cycles to get working software into your hands fast, helping you reach your customers and goals sooner.',
    tags: ['2-Week Milestones', 'Quick Turnaround', 'On-Time Delivery'],
  },
  {
    id: 'architecture',
    icon: Cpu,
    stat: '99.9%',
    statLabel: 'Uptime Reliability',
    title: 'Built to Scale Without Crashing',
    description:
      'Clean, modern code built to load fast and handle thousands of visitors smoothly, so your website or app never slows down as you grow.',
    tags: ['Fast Loading', 'Rock-Solid Stability', 'High Security'],
  },
  {
    id: 'ownership',
    icon: ShieldCheck,
    stat: '100%',
    statLabel: 'Your Property',
    title: '100% You Own Everything',
    description:
      'All source code, designs, and files belong to you from day one. No monthly licensing traps, no hostage code, and zero vendor lock-in.',
    tags: ['100% Code Ownership', 'No Hidden Fees', 'Zero Lock-In'],
  },
  {
    id: 'transparency',
    icon: Gauge,
    stat: '100%',
    statLabel: 'Transparency',
    title: 'Clear Updates & Zero Guesswork',
    description:
      'See live working demos every two weeks, chat with your team on Slack/Teams anytime, and always know exactly what is being built.',
    tags: ['Live Demos', 'Direct Chat Access', 'Clear Milestones'],
  },
  {
    id: 'support',
    icon: Clock,
    stat: '24/7',
    statLabel: 'Help Available',
    title: 'Support That Stays With You',
    description:
      'We don’t disappear after launch. Our team is available 24/7 to keep your software secure, fix issues quickly, and add new features.',
    tags: ['24/7 Monitoring', 'Quick Bug Fixes', 'Long-Term Partner'],
  },
];

const COMPARISON = [
  {
    criteria: 'The Development Team',
    traditional: 'Often assigned to junior interns or offshore freelancers with high turnover',
    keyan: 'Dedicated experienced engineers and tech leads who take full ownership',
  },
  {
    criteria: 'Delivery Speed',
    traditional: 'Long months of waiting with delayed launch dates and slow progress',
    keyan: 'Fast 2-week cycles so you see working results within the first month',
  },
  {
    criteria: 'Code Ownership',
    traditional: 'Proprietary platforms that trap you with monthly licensing fees',
    keyan: 'You own 100% of your source code, accounts, and designs from day one',
  },
  {
    criteria: 'Communication',
    traditional: 'Slow email replies, confusing tech talk, and hard-to-reach managers',
    keyan: 'Direct chat with your engineers, clear plain English, and regular live demos',
  },
  {
    criteria: 'Software Quality',
    traditional: 'Rushed templates that break as soon as your web traffic grows',
    keyan: 'Clean, custom code built to handle heavy traffic and scale easily',
  },
  {
    criteria: 'After-Launch Support',
    traditional: 'Hard to get help after final payment, expensive hourly fees',
    keyan: 'Friendly 24/7 support, fast bug fixes, and continuous improvements',
  },
];

const GUARANTEES = [
  {
    icon: Award,
    title: 'Bug-Free Quality Assurance',
    desc: 'Every feature is thoroughly tested on multiple devices and browsers before launch to ensure a smooth, reliable experience.',
  },
  {
    icon: Lock,
    title: 'Strict Privacy & Security',
    desc: 'Your business ideas, customer data, and source code are protected with strict confidentiality agreements and modern security.',
  },
  {
    icon: TrendingUp,
    title: 'No Surprise Bills',
    desc: 'Clear upfront pricing with milestone approvals. You know the exact cost before work begins, with zero hidden fees.',
  },
  {
    icon: Layers,
    title: 'A True Tech Partner',
    desc: 'We think like your tech co-founders—advising you on the smartest, most cost-effective ways to grow your business.',
  },
];

const WhyChooseUs = () => {
  const [activeTab, setActiveTab] = useState('pillars'); // 'pillars' | 'comparison' | 'guarantees'

  return (
    <section id="why-choose-us" className="py-16 lg:py-20 bg-gradient-to-b from-[#f8fafc] via-white to-[#f1f5f9] text-slate-900 relative overflow-hidden border-b border-slate-100">
      
      {/* Decorative ambient elements matching Keyan website design language */}
      <div className="absolute inset-0 pointer-events-none select-none overflow-hidden">
        <div className="absolute -top-32 right-1/4 w-[36rem] h-[36rem] bg-blue-500/[0.04] rounded-full blur-[140px]" />
        <div className="absolute bottom-0 left-10 w-[30rem] h-[30rem] bg-indigo-500/[0.04] rounded-full blur-[140px]" />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              'linear-gradient(to right, #0F172A 1px, transparent 1px), linear-gradient(to bottom, #0F172A 1px, transparent 1px)',
            backgroundSize: '56px 56px',
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">

        {/* Section Header - User-Friendly & Inviting */}
        <div className="max-w-3xl mx-auto text-center space-y-3 mb-10" data-aos="fade-up">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200/80 shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-blue-600" />
            <span className="text-blue-700 font-bold tracking-wider uppercase text-[11px]">
              Why Choose Keyan
            </span>
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0c1a30] tracking-tight leading-tight">
            Software Development Made <br />
            <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-500 bg-clip-text text-transparent">
              Simple, Fast & Reliable
            </span>
          </h2>

          <p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto font-normal">
            Clear communication, honest pricing, and direct access to experienced engineers. We build reliable software that helps your business grow.
          </p>

          {/* Interactive Navigation Pills */}
          <div className="pt-2 flex flex-wrap justify-center gap-2">
            {[
              { id: 'pillars', label: 'Why Choose Us' },
              { id: 'comparison', label: 'Keyan vs Others' },
              { id: 'guarantees', label: 'Our Promises to You' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`text-xs font-semibold px-3.5 py-1.5 rounded-lg transition-all duration-200 cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-[#0b1329] text-white shadow-sm'
                    : 'bg-white text-slate-600 hover:text-slate-900 hover:bg-slate-100 border border-slate-200/80'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* ==================== VIEW 1: USER-FRIENDLY COMPACT CARDS ==================== */}
        {activeTab === 'pillars' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 items-stretch" data-aos="fade-up">
            {ADVANTAGES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.id}
                  className="group relative bg-white rounded-xl p-5 sm:p-5.5 border border-slate-200/80 shadow-xs hover:shadow-lg hover:border-blue-300/80 hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between overflow-hidden"
                >
                  {/* Subtle top hover accent line */}
                  <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-500 via-indigo-500 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />

                  <div>
                    {/* Header: Icon + Stat Pill */}
                    <div className="flex items-center justify-between gap-3">
                      <div className="w-9 h-9 rounded-lg bg-blue-50 border border-blue-100/80 text-blue-600 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors duration-200 shadow-xs flex-shrink-0">
                        <Icon className="w-4.5 h-4.5" strokeWidth={1.8} />
                      </div>
                      <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-blue-50/80 border border-blue-100 text-blue-700 text-[11px] font-bold">
                        <span>{item.stat}</span>
                        <span className="text-[10px] font-medium text-slate-500">{item.statLabel}</span>
                      </div>
                    </div>

                    {/* Title */}
                    <h3 className="text-sm sm:text-base font-bold text-[#0c1a30] mt-3 mb-1 leading-snug group-hover:text-blue-600 transition-colors duration-200">
                      {item.title}
                    </h3>

                    {/* Concise, Easy-to-Understand Description */}
                    <p className="text-xs text-slate-500 leading-relaxed font-normal">
                      {item.description}
                    </p>
                  </div>

                  {/* Compact Tags Row */}
                  <div className="pt-3 mt-3 border-t border-slate-100/90 flex flex-wrap gap-1.5 items-center">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center gap-1 text-[10px] font-medium text-slate-600 bg-slate-50 border border-slate-200/60 px-2 py-0.5 rounded"
                      >
                        <span className="w-1 h-1 rounded-full bg-blue-500" />
                        {tag}
                      </span>
                    ))}
                  </div>

                </div>
              );
            })}
          </div>
        )}

        {/* ==================== VIEW 2: HONEST COMPARISON MATRIX ==================== */}
        {activeTab === 'comparison' && (
          <div className="max-w-5xl mx-auto bg-white rounded-xl border border-slate-200/90 shadow-lg overflow-hidden" data-aos="fade-up">
            <div className="bg-[#0b1329] text-white p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-blue-400 font-bold uppercase tracking-wider text-[10px] block">
                  Clear &amp; Honest Comparison
                </span>
                <h3 className="text-lg sm:text-xl font-extrabold text-white mt-0.5">
                  How Keyan Compares to Other Agencies
                </h3>
              </div>
              <div className="inline-flex items-center gap-1.5 bg-blue-500/20 border border-blue-400/30 px-3 py-1 rounded-full text-xs text-blue-200 self-start sm:self-center font-medium">
                <Check className="w-3.5 h-3.5 text-blue-400" />
                <span>Zero Compromises</span>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                    <th className="py-3 px-5 w-1/4">What Matters Most</th>
                    <th className="py-3 px-5 w-3/8 text-slate-600">Typical Agency Experience</th>
                    <th className="py-3 px-5 w-3/8 bg-blue-50/60 text-blue-900 border-l border-r border-blue-100">
                      The Keyan Experience
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs">
                  {COMPARISON.map((row) => (
                    <tr key={row.criteria} className="hover:bg-slate-50/80 transition-colors">
                      <td className="py-3 px-5 font-bold text-[#0c1a30] align-top">
                        {row.criteria}
                      </td>
                      <td className="py-3 px-5 text-slate-500 leading-relaxed align-top">
                        <div className="flex items-start gap-1.5">
                          <span className="text-red-400 font-bold text-xs leading-none mt-0.5">✕</span>
                          <span>{row.traditional}</span>
                        </div>
                      </td>
                      <td className="py-3 px-5 text-slate-800 leading-relaxed align-top bg-blue-50/30 border-l border-r border-blue-100">
                        <div className="flex items-start gap-1.5 font-medium">
                          <span className="text-blue-600 font-bold text-xs leading-none mt-0.5">✓</span>
                          <span>{row.keyan}</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ==================== VIEW 3: OUR PROMISES TO YOU ==================== */}
        {activeTab === 'guarantees' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5" data-aos="fade-up">
            {GUARANTEES.map((g) => {
              const Icon = g.icon;
              return (
                <div
                  key={g.title}
                  className="bg-white rounded-xl p-5 border border-slate-200/80 shadow-xs hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 flex flex-col justify-between"
                >
                  <div>
                    <div className="w-9 h-9 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center mb-3.5 border border-blue-100">
                      <Icon className="w-4.5 h-4.5" strokeWidth={1.8} />
                    </div>
                    <h3 className="text-sm font-bold text-[#0c1a30] mb-1.5 leading-snug">
                      {g.title}
                    </h3>
                    <p className="text-xs text-slate-500 leading-relaxed font-normal">
                      {g.desc}
                    </p>
                  </div>
                  <div className="pt-3 mt-4 border-t border-slate-100 flex items-center gap-1.5 text-blue-600 font-semibold text-[11px]">
                    <span>Our Promise</span>
                    <Check className="w-3 h-3" />
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Bottom Callout Banner - Inviting & Helpful */}
        <div
          className="mt-12 bg-[#030a1c] text-white rounded-2xl p-6 sm:p-8 lg:p-10 relative overflow-hidden shadow-xl border border-slate-800"
          data-aos="fade-up"
        >
          {/* Ambient Glow */}
          <div className="absolute top-0 right-0 w-72 h-72 bg-blue-600/15 rounded-full blur-[90px] pointer-events-none" />
          <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-indigo-500/10 rounded-full blur-[80px] pointer-events-none" />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="max-w-2xl space-y-2">
              <span className="inline-flex items-center gap-2 text-blue-400 font-semibold tracking-wider text-[11px] uppercase">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                Let's Talk
              </span>
              <h3 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-white tracking-tight leading-tight">
                Have an idea? Let's make it happen.
              </h3>
              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed max-w-xl font-light">
                Tell us about your project. We’ll provide an honest evaluation, a clear plan, and a realistic estimate with zero pressure.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 flex-shrink-0">
              <Link
                to="/contact"
                className="group inline-flex items-center gap-2 bg-blue-500 hover:bg-blue-400 text-white font-semibold text-xs sm:text-sm px-5 py-3 rounded-lg transition-all duration-200 shadow-md shadow-blue-500/20 !no-underline"
              >
                <span>Get a Free Consultation</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
              <Link
                to="/expertise"
                className="inline-flex items-center gap-2 border border-slate-700 hover:border-slate-500 text-slate-200 font-medium text-xs sm:text-sm px-5 py-3 rounded-lg transition-colors duration-200 !no-underline"
              >
                View Our Services
              </Link>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default WhyChooseUs;
