'use client';
import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import Footer from '../components/footer';
import Chatbot from '../components/chatbot';
import { WHATSAPP_URL } from '../components/header';
import { FadeUp } from '../functions/fadeup';

/* Swap these paths when the individual mascot poses are added to /public/mascots */
const MASCOT = {
  wave: '/robot-mascot.png',
  laptop: '/robot-laptop-mascot.png',
  think: '/robot-think-mascot.png',
  sit: '/robot-sit-mascot.png',
  stand: '/robot-stand-mascot.png',
  jump: '/robot-jump-mascot.png',
};

const MARQUEE = [
  'AI WORKFLOWS',
  'CUSTOM LLM APPS',
  'NEXT-GEN AUTOMATIONS',
  'HIGH-CONVERTING LANDING PAGES',
  'PROTOTYPE TO PROD IN 7 DAYS',
  'FAST EXECUTION',
];

const SERVICES = [
  {
    icon: 'globe',
    title: 'WEB PORTAL',
    items: ['Custom Website', 'Client Dashboards', 'Internal Tools'],
  },
  {
    icon: 'headset',
    title: 'SUPPORT ASSISTANTS',
    items: ['Voice Concierge', 'Smart Booking', '24/7 Chat & DM care'],
  },
  {
    icon: 'gear',
    title: 'AUTOMATION',
    items: ['Private Brain', 'Smart CRM', 'Workflow Autopilot'],
  },
];

const STEPS = [
  {
    n: 1,
    title: 'BRIEF',
    bubble: 'Got it!',
    pose: 'sit',
    doodle: 'sparkles',
    desc: 'Tell us what you need. One quick WhatsApp voice note or message is enough to get moving. No 20-page scoping docs.',
  },
  {
    n: 2,
    title: 'BUILD',
    bubble: 'Building...',
    pose: 'stand',
    doodle: 'swirls',
    desc: 'Design, code, and AI wired together — with transparent staging links and live Loom updates along the way.',
  },
  {
    n: 3,
    title: 'LAUNCH',
    bubble: 'We did it!',
    pose: 'jump',
    doodle: 'party',
    desc: 'You go live with zero headaches. We stick around for post-launch speed tuning, conversions, and maintenance.',
  },
];

const TEAM = [
  {
    initials: 'SS',
    name: 'ANGEL',
    role: 'Head of Design & Conversion Systems',
    tilt: 'md:-rotate-[2.5deg] hover:rotate-0',
  },
  {
    initials: 'SA',
    name: 'DHAIRYA',
    role: 'Head of Code, Next.js & AI Automations',
    tilt: 'md:-rotate-[2.5deg] hover:rotate-0',
  },
  {
    initials: 'SS',
    name: 'RUDRA',
    role: 'Head of Design & Conversion Systems',
    tilt: 'md:-rotate-[1.5deg] hover:rotate-0',
  },
  {
    initials: 'SA',
    name: 'HARDIK',
    role: 'Head of Code, Next.js & AI Automations',
    tilt: 'md:-rotate-[0.5deg] hover:rotate-0',
  },
];

/* ─── Decorative SVG Helpers ─────────────────────────── */
const Sparkle = ({ className = '', fill = '#FFFFFF' }) => (
  <svg viewBox="0 0 28 28" className={className} aria-hidden="true">
    <path
      d="M14 2C14.5 9.5 18.5 13.5 26 14C18.5 14.5 14.5 18.5 14 26C13.5 18.5 9.5 14.5 2 14C9.5 13.5 13.5 9.5 14 2Z"
      fill={fill}
      stroke="#141414"
      strokeWidth="2"
      strokeLinejoin="round"
    />
  </svg>
);

const ServiceIcon = ({ type }) => {
  if (type === 'globe') {
    return (
      <svg viewBox="0 0 48 48" className="w-11 h-11 flex-shrink-0" fill="none" aria-hidden="true">
        <circle cx="24" cy="24" r="19" stroke="#19A7CE" strokeWidth="2.6" />
        <ellipse cx="24" cy="24" rx="9" ry="19" stroke="#19A7CE" strokeWidth="2.4" />
        <path d="M6 19h36M6 29h36M24 5v38" stroke="#19A7CE" strokeWidth="2.2" />
      </svg>
    );
  }
  if (type === 'headset') {
    return (
      <svg viewBox="0 0 48 48" className="w-11 h-11 flex-shrink-0" fill="none" aria-hidden="true">
        <path d="M10 26v-3a14 14 0 0 1 28 0v3" stroke="#19A7CE" strokeWidth="4" strokeLinecap="round" />
        <rect x="6" y="22" width="8" height="14" rx="4" fill="#19A7CE" />
        <rect x="34" y="22" width="8" height="14" rx="4" fill="#19A7CE" />
        <path d="M36 35c0 5-5 7-11 7h-2" stroke="#19A7CE" strokeWidth="3" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 48 48" className="w-11 h-11 flex-shrink-0" fill="none" aria-hidden="true">
      <path
        d="M20.5 6h7l1.2 4.8a13.5 13.5 0 0 1 3.7 1.5l4.3-2.5 5 5-2.5 4.3a13.5 13.5 0 0 1 1.5 3.7L45 24v7l-4.8 1.2a13.5 13.5 0 0 1-1.5 3.7l2.5 4.3-5 5-4.3-2.5a13.5 13.5 0 0 1-3.7 1.5L27 48h-7l-1.2-4.8a13.5 13.5 0 0 1-3.7-1.5l-4.3 2.5-5-5 2.5-4.3a13.5 13.5 0 0 1-1.5-3.7L2 30v-7l4.8-1.2a13.5 13.5 0 0 1 1.5-3.7L5.8 13.8l5-5 4.3 2.5a13.5 13.5 0 0 1 3.7-1.5L20.5 6Z"
        fill="#19A7CE"
        transform="translate(0.5 -2) scale(0.96)"
      />
      <circle cx="23.5" cy="24" r="7" fill="#FFFFFF" />
    </svg>
  );
};

const ThoughtBubble = ({ text }) => (
  <div className="pointer-events-none select-none z-20 absolute -top-6 -right-3 md:-right-4">
    <div className="relative bg-white border-[2.5px] border-ink rounded-full px-4 py-2 shadow-[3px_3px_0_#141414]">
      <span className="font-display text-sm md:text-base text-ink whitespace-nowrap leading-none">
        {text}
      </span>
      {/* Little thought cloud trailing dots */}
      <span className="absolute -bottom-2.5 left-5 w-3 h-3 rounded-full bg-white border-2 border-ink" />
      <span className="absolute -bottom-[18px] left-3 w-2 h-2 rounded-full bg-white border-2 border-ink" />
    </div>
  </div>
);

const CurlyArrow = ({ className = '' }) => (
  <svg
    viewBox="0 0 56 46"
    fill="none"
    className={`hidden md:block pointer-events-none select-none ${className}`}
    aria-hidden="true"
  >
    <path
      d="M5 10C15 4 28 8 24 22C21 32 10 28 15 19C20 11 35 19 46 34"
      stroke="#19C4EB"
      strokeWidth="6"
      strokeLinecap="round"
    />
    <path
      d="M5 10C15 4 28 8 24 22C21 32 10 28 15 19C20 11 35 19 46 34"
      stroke="#141414"
      strokeWidth="2.2"
      strokeLinecap="round"
    />
    <path
      d="M36 33L48 36L46 24"
      stroke="#141414"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="#19C4EB"
    />
  </svg>
);

const LightningBolt = ({ className = '' }) => (
  <svg viewBox="0 0 64 92" className={className} aria-hidden="true">
    <path
      d="M38 4L8 50H30L22 88L56 38H34L38 4Z"
      fill="#141414"
      transform="translate(3,3)"
    />
    <path
      d="M38 4L8 50H30L22 88L56 38H34L38 4Z"
      fill="#1CE3FF"
      stroke="#141414"
      strokeWidth="3.5"
      strokeLinejoin="round"
    />
    <path
      d="M35 16L18 44H29L25 66"
      stroke="#FFFFFF"
      strokeWidth="2.5"
      strokeLinecap="round"
      fill="none"
    />
  </svg>
);

const StarburstBadge = ({ className = '' }) => (
  <div className={`relative w-24 h-24 md:w-28 md:h-28 flex items-center justify-center ${className}`}>
    <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-[3px_3px_0_#141414]" aria-hidden="true">
      <polygon
        points="60,4 71,21 90,12 91,32 111,32 101,50 116,64 98,74 104,94 84,93 78,113 60,101 42,113 36,93 16,94 22,74 4,64 19,50 9,32 29,32 30,12 49,21"
        fill="#FFE055"
        stroke="#141414"
        strokeWidth="3"
        strokeLinejoin="round"
      />
    </svg>
    <span className="absolute font-brut font-extrabold text-[11px] md:text-xs uppercase leading-tight text-center text-ink rotate-[4deg]">
      LET&apos;S
      <br />
      TALK
    </span>
  </div>
);

/* ─── Mini Client UI Previews (swap for real screenshots later) ─── */
const ThrillHikersPreview = () => (
  <div className="relative flex-1 bg-white overflow-hidden flex flex-col">
    {/* Mountain hero banner */}
    <div className="relative flex-1 min-h-[175px] bg-gradient-to-b from-slate-400 via-slate-500 to-slate-800 p-4 flex flex-col justify-between overflow-hidden">
      {/* Stylized mountain silhouettes */}
      <svg viewBox="0 0 400 220" preserveAspectRatio="none" className="absolute inset-0 w-full h-full" aria-hidden="true">
        <defs>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#94a3b8" />
            <stop offset="100%" stopColor="#cbd5e1" />
          </linearGradient>
        </defs>
        <rect width="400" height="220" fill="url(#sky)" />
        <polygon points="0,220 75,85 155,190 225,55 320,175 400,70 400,220" fill="#475569" />
        <polygon points="225,55 190,115 215,112 225,130 245,108 265,118" fill="#f8fafc" opacity="0.9" />
        <polygon points="75,85 52,132 70,126 84,142 102,126" fill="#f8fafc" opacity="0.85" />
        <polygon points="0,220 130,145 270,220" fill="#334155" />
        <polygon points="180,220 315,135 400,190 400,220" fill="#1e293b" />
        <circle cx="295" cy="145" r="7" fill="#ea580c" />
      </svg>
      <div className="relative z-10 max-w-[65%]">
        <p className="font-brut font-extrabold text-xl md:text-2xl leading-[0.95] text-ink">
          ASCEND
          <br />
          EVERYTHING.
        </p>
        <span className="inline-block mt-2 bg-orange-500 text-white text-[9px] font-bold uppercase px-2 py-0.5 rounded-sm">
          Shop the Peaks
        </span>
      </div>
      {/* Vertical right accent stripe */}
      <div className="absolute right-0 top-0 bottom-0 w-7 bg-orange-500/90 flex items-center justify-center">
        <span className="text-[8px] font-bold tracking-widest text-white uppercase -rotate-90 whitespace-nowrap">
          SEASON // PEAK 23
        </span>
      </div>
    </div>
    {/* Product row mock */}
    <div className="grid grid-cols-4 gap-2 p-2.5 bg-white border-t border-ink/15">
      <div className="bg-slate-900 rounded-sm p-1.5 flex flex-col justify-end h-16">
        <span className="text-[7px] font-bold text-orange-400 leading-tight uppercase">
          Alpine
          <br />
          Essentials
        </span>
      </div>
      {['bg-orange-500', 'bg-slate-800', 'bg-stone-700'].map((c, idx) => (
        <div key={idx} className="bg-stone-100 rounded-sm p-1 flex flex-col items-center justify-between h-16">
          <div className={`w-6 h-8 ${c} rounded-sm mt-1`} />
          <div className="w-full h-1 bg-ink/20 rounded-full" />
        </div>
      ))}
    </div>
  </div>
);

const ClayGlazePreview = () => (
  <div className="relative h-32 md:h-36 bg-gradient-to-br from-[#EFE6DA] via-[#E5D7C6] to-[#D4BDA4] p-3 flex items-center justify-between gap-3 overflow-hidden">
    <div className="flex-1 min-w-0">
      <p className="text-[8px] font-bold tracking-widest uppercase text-stone-600">Ad Meliora —</p>
      <p className="font-body text-sm md:text-base font-bold text-stone-800 leading-tight">
        CERAMIC STUDIO
      </p>
      <div className="mt-2 bg-[#A37B5C]/90 rounded-sm p-2 flex items-end justify-around h-14">
        <div className="w-4 h-7 rounded-t-full bg-[#E9DDD0]" />
        <div className="w-5 h-9 rounded-t-full bg-[#C28258]" />
        <div className="w-3.5 h-6 rounded-t-full bg-[#8D5538]" />
        <div className="w-4 h-8 rounded-t-full bg-[#DFCFC0]" />
      </div>
    </div>
    <div className="w-16 h-full hidden sm:flex flex-col items-center justify-center gap-1.5 opacity-90">
      <div className="w-10 h-10 rounded-full bg-[#B76E4A] border border-stone-700/20 shadow-inner" />
      <div className="w-12 h-3 rounded-full bg-[#E4D5C7]" />
    </div>
  </div>
);

const ProjectCard = ({ tag, title, children, tall = false, className = '' }) => (
  <div className={`brut-card overflow-hidden flex flex-col ${tall ? 'h-full' : ''} ${className}`}>
    <div className="flex items-center justify-between gap-2 px-3 py-2 border-b-[2.5px] border-ink bg-white">
      <span className="text-[9px] font-extrabold uppercase tracking-wide text-primary-teal truncate">
        Selected work — no fluff, just numbers
      </span>
      <span className="bg-brut-cyan-bright text-ink border-2 border-ink rounded px-1.5 py-0.5 text-[9px] font-extrabold uppercase whitespace-nowrap">
        {tag}
      </span>
    </div>
    {children}
    <div className="flex items-center justify-between px-4 py-3 border-t-[2.5px] border-ink bg-white">
      <h3 className="font-brut font-extrabold uppercase text-base md:text-lg text-ink tracking-tight">
        {title}
      </h3>
      <span className="w-9 h-9 rounded-full border-2 border-ink bg-[#FBF3E4] shadow-[2px_2px_0_#141414] flex items-center justify-center text-lg font-bold flex-shrink-0">
        ↗
      </span>
    </div>
  </div>
);

/* ─── Helpers ─────────────────────────────────────────── */
const Mascot = ({ pose, className = '', priority = false }) => (
  <div className={`relative ${className}`}>
    <Image
      src={MASCOT[pose]}
      alt="Ad Meliora robot mascot"
      fill
      sizes="(max-width: 768px) 80vw, 40vw"
      priority={priority}
      className="object-contain sticker"
    />
  </div>
);

const IconBtn = ({ icon, label }) => (
  <button
    type="button"
    aria-label={label}
    className="w-8 h-8 rounded-full border-2 border-ink bg-white shadow-[1.5px_1.5px_0_#141414] flex items-center justify-center text-ink hover:bg-brut-cyan transition-colors flex-shrink-0"
  >
    <span className="material-symbols-outlined text-base">{icon}</span>
  </button>
);

export default function Page() {
  return (
    <main className="brut-page overflow-x-hidden relative">
      {/* Animated drifting graph-paper grid background */}
      <div className="brut-grid-bg" aria-hidden="true" />

      <Chatbot />

      <div className="relative z-10 max-w-[1680px] mx-auto px-5 md:px-8 lg:px-10">
        {/* ── Hero ── */}
        <section className="pt-28 md:pt-32 pb-14 md:pb-16 grid md:grid-cols-2 gap-8 items-center min-h-[600px]">
          <div>
            <h1 className="font-display text-white hero-text-shadow text-5xl sm:text-6xl lg:text-[68px] xl:text-[78px] leading-[1.06] tracking-tight">
              Uncover Hidden
              <span className="block my-1.5">
                <span className="inline-block bg-[#1B2226] text-brut-cyan-bright italic px-4 py-1 rounded-xl shadow-[4px_4px_0_rgba(20,20,20,0.35)]">
                  Inefficiencies
                </span>
              </span>
              And Maximize
              <br />
              Productivity
            </h1>

            <p className="mt-6 max-w-md font-body text-sm md:text-[15px] font-semibold leading-relaxed text-ink">
              Get clarity on your AI potential. We bridge the gap between complex data and actionable automation with zero disruption to your stack.
            </p>

            <div className="mt-7 flex flex-wrap gap-3.5">
              <a
                href="#contact"
                className="brut-btn-rect bg-brut-cyan-bright text-white hero-text-shadow text-xs md:text-sm px-5 py-2.5 no-underline"
              >
                start a project
              </a>
              <Link
                href="/book-consultation"
                className="brut-btn-rect bg-white text-ink text-xs md:text-sm px-5 py-2.5 no-underline"
              >
                book a call
              </Link>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="brut-bob"
          >
            <Mascot pose="wave" priority className="w-full h-[350px] md:h-[520px] xl:h-[580px]" />
          </motion.div>
        </section>
      </div>

      {/* ── Marquee Ticker Strip ── */}
      <div className="relative z-10 bg-[#111518] border-y-[2.5px] border-ink overflow-hidden py-3">
        <div className="brut-marquee flex w-max gap-10 whitespace-nowrap">
          {[...MARQUEE, ...MARQUEE, ...MARQUEE, ...MARQUEE].map((m, i) => (
            <span
              key={i}
              className="font-brut text-xs font-bold uppercase tracking-wider text-white flex items-center gap-3"
            >
              <span className="text-brut-cyan-bright text-sm leading-none">✦</span>
              {m}
            </span>
          ))}
        </div>
      </div>

      <div className="relative z-10 max-w-[1680px] mx-auto px-5 md:px-8 lg:px-10">
        {/* ── What We Do (RIGHT OPTION: icon cards + Pick Your Superpower) ── */}
        <section id="what-we-do" className="pt-20 pb-16 scroll-mt-8 relative">
          <Sparkle className="w-6 h-6 absolute top-14 right-2" fill="#FFE055" />

          <FadeUp>
            <h2 className="font-display text-4xl md:text-5xl text-ink leading-none">
              What we do
            </h2>
            <div className="mt-3">
              <span className="inline-block bg-brut-cyan-bright text-white hero-text-shadow border-2 border-ink rounded-full px-4 py-1 text-[11px] font-extrabold uppercase tracking-wide shadow-[2px_2px_0_#141414]">
                Pick Your Superpower
              </span>
            </div>
          </FadeUp>

          <div className="mt-8 grid md:grid-cols-2 gap-10 items-center">
            {/* Left laptop mascot with floating sparkles */}
            <div className="relative flex items-center justify-center">
              <Sparkle className="w-5 h-5 absolute top-8 left-4" fill="#FFE46B" />
              <Sparkle className="w-4 h-4 absolute top-14 left-12" fill="#FFFFFF" />
              <Sparkle className="w-7 h-7 absolute bottom-16 right-4" fill="#FFE055" />
              <Mascot pose="laptop" className="w-full h-[320px] md:h-[520px]" />
            </div>

            {/* Right icon cards */}
            <div className="flex flex-col gap-5">
              {SERVICES.map((s, i) => (
                <FadeUp key={s.title} delay={i * 0.1}>
                  <div className="brut-card p-5 md:px-6 md:py-5">
                    <div className="flex items-center gap-3.5">
                      <ServiceIcon type={s.icon} />
                      <h3 className="font-brut font-extrabold uppercase text-base md:text-lg text-ink tracking-tight">
                        {s.title}
                      </h3>
                    </div>
                    <ul className="mt-3 space-y-1 pl-4 list-disc font-body text-xs md:text-sm font-semibold text-ink/90">
                      {s.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </FadeUp>
              ))}
            </div>
          </div>
        </section>

        {/* ── What We Did For Clients (Asymmetric Showcase) ── */}
        <section id="work" className="py-16 scroll-mt-8">
          <FadeUp>
            <h2 className="font-display text-4xl md:text-5xl text-ink leading-none">
              what we did for clients
            </h2>
          </FadeUp>

          <div className="mt-8 flex md:grid md:grid-flow-col md:auto-cols-[minmax(340px,42%)] xl:auto-cols-[minmax(400px,38%)] gap-6 overflow-x-auto no-scrollbar pb-4 flex-col md:flex-row">
            {/* Tall card 1 */}
            <FadeUp delay={0.05} className="w-full md:h-full">
              <ProjectCard tag="E-Commerce" title="Thrill Hikers" tall>
                <ThrillHikersPreview />
              </ProjectCard>
            </FadeUp>

            {/* Middle stacked pair */}
            <div className="flex flex-col gap-6 w-full">
              <FadeUp delay={0.1}>
                <ProjectCard tag="DTC Artisan" title="Clay & Glaze">
                  <ClayGlazePreview />
                </ProjectCard>
              </FadeUp>
              <FadeUp delay={0.15}>
                <ProjectCard tag="DTC Artisan" title="Clay & Glaze">
                  <ClayGlazePreview />
                </ProjectCard>
              </FadeUp>
            </div>

            {/* Tall card 3 (peeks off right edge on desktop like mockup) */}
            <FadeUp delay={0.2} className="hidden md:block md:h-full">
              <ProjectCard tag="E-Commerce" title="Thrill Hikers" tall>
                <ThrillHikersPreview />
              </ProjectCard>
            </FadeUp>
          </div>
        </section>

        {/* ── How We Do (RIGHT OPTION: speech bubbles, curly arrows, party hat) ── */}
        <section id="process" className="py-16 scroll-mt-8">
          <FadeUp>
            <h2 className="font-display text-4xl md:text-5xl text-ink leading-none">
              How we do
            </h2>
          </FadeUp>

          <div className="mt-14 relative grid md:grid-cols-3 gap-10 md:gap-9 items-stretch">
            {/* Curly hand-drawn arrows connecting steps on desktop */}
            <CurlyArrow className="w-12 h-10 absolute top-[26%] left-[31.2%] z-20" />
            <CurlyArrow className="w-12 h-10 absolute top-[62%] left-[65%] z-20" />

            {STEPS.map((s, i) => (
              <FadeUp key={s.n} delay={i * 0.1} className="relative h-full">
                <ThoughtBubble text={s.bubble} />

                <div className="brut-card p-5 pt-6 h-full flex flex-col relative overflow-visible">
                  <div className="flex items-center gap-3 pr-14">
                    <span className="w-8 h-8 rounded-full bg-brut-cyan-bright border-2 border-ink flex items-center justify-center font-brut font-extrabold text-sm text-ink flex-shrink-0">
                      {s.n}
                    </span>
                    <h3 className="font-brut font-extrabold uppercase text-base text-ink">
                      {s.title}
                    </h3>
                  </div>

                  <p className="mt-3 font-body text-xs md:text-[13px] leading-relaxed text-ink/85">
                    {s.desc}
                  </p>

                  {/* Mascot + step-specific playful doodles */}
                  <div className="relative w-full h-48 md:h-52 mt-auto pt-4 flex items-end justify-center">
                    {s.doodle === 'sparkles' && (
                      <>
                        <Sparkle className="w-5 h-5 absolute bottom-24 right-5" fill="#FFFFFF" />
                        <Sparkle className="w-3.5 h-3.5 absolute bottom-12 left-6" fill="#FFE055" />
                        <Sparkle className="w-4 h-4 absolute top-6 left-10" fill="#1CE3FF" />
                      </>
                    )}
                    {s.doodle === 'swirls' && (
                      <>
                        <svg viewBox="0 0 30 30" className="w-6 h-6 absolute top-10 left-5" fill="none" aria-hidden="true">
                          <path d="M8 24c0-6 12-4 12-10S8 12 8 6" stroke="#141414" strokeWidth="2.2" strokeLinecap="round" />
                        </svg>
                        <svg viewBox="0 0 30 30" className="w-6 h-6 absolute top-12 right-5" fill="none" aria-hidden="true">
                          <path d="M22 24c0-6-12-4-12-10s12-2 12-8" stroke="#141414" strokeWidth="2.2" strokeLinecap="round" />
                        </svg>
                        <Sparkle className="w-4 h-4 absolute bottom-16 right-8" fill="#1CE3FF" />
                        <Sparkle className="w-3.5 h-3.5 absolute bottom-20 left-8" fill="#FFE055" />
                      </>
                    )}
                    {s.doodle === 'party' && (
                      <>
                        {/* Cute party hat sitting above the mascot */}
                        <svg
                          viewBox="0 0 40 44"
                          className="w-9 h-10 absolute top-1 left-1/2  z-10 rotate-[8deg]"
                          aria-hidden="true"
                        >
                          <polygon points="20,6 6,40 34,40" fill="#19C4EB" stroke="#141414" strokeWidth="2.5" strokeLinejoin="round" />
                          <path d="M12 28L28 24M9 36L31 32" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
                          <circle cx="20" cy="6" r="4" fill="#FFE055" stroke="#141414" strokeWidth="2" />
                        </svg>
                        <Sparkle className="w-4 h-4 absolute top-8 right-6" fill="#FFE055" />
                        <Sparkle className="w-4 h-4 absolute bottom-16 left-5" fill="#1CE3FF" />
                        <span className="w-2 h-2 rounded-full bg-brut-cyan border border-ink absolute top-16 left-7" />
                        <span className="w-2 h-2 rounded-full bg-sun border border-ink absolute bottom-24 right-7" />
                      </>
                    )}
                    <Mascot pose={s.pose} className="w-full h-44 md:h-48" />
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </section>

        {/* ── Minds behind the mission (RIGHT OPTION: tilted cards + loops + peeking mascot) ── */}
        <section id="dms" className="py-16 scroll-mt-8">
          <FadeUp>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-ink leading-none">
              Minds behind the mission
            </h2>
          </FadeUp>

          <div className="mt-10 relative">
            {/* Dashed curly connector lines weaving behind cards (desktop) */}
            <svg
              viewBox="0 0 900 220"
              className="hidden md:block absolute inset-0 w-full h-full pointer-events-none select-none z-0"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M120 110 C220 20, 360 190, 455 110 C550 30, 680 180, 790 95"
                stroke="#141414"
                strokeWidth="2"
                strokeDasharray="6 6"
                opacity="0.55"
              />
              <path
                d="M250 185 C330 220, 410 155, 450 110 C490 65, 590 10, 680 40"
                stroke="#141414"
                strokeWidth="1.8"
                strokeDasharray="5 6"
                opacity="0.45"
              />
            </svg>

            {/* Dashed curly connector lines weaving behind stacked cards (mobile) */}
            <svg
              viewBox="0 0 320 420"
              preserveAspectRatio="none"
              className="md:hidden absolute inset-0 w-full h-full pointer-events-none select-none z-0"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M40 20 C260 80, 40 170, 260 220 C300 290, 30 340, 240 400"
                stroke="#141414"
                strokeWidth="2"
                strokeDasharray="6 6"
                opacity="0.45"
              />
            </svg>

            {/* Decorative sparkles */}
            <Sparkle className="w-5 h-5 absolute -top-6 right-16 md:hidden" fill="#FFFFFF" />
            <Sparkle className="w-4 h-4 absolute -bottom-5 left-2 md:hidden" fill="#1CE3FF" />

            {/* Peeking mascot */}
            <div className="absolute right-1 -top-12 w-20 h-20 rotate-[-18deg] md:left-1/2 md:right-auto md:-translate-x-1/3 md:top-1/2 md:-translate-y-1/3 md:w-32 md:h-32 md:rotate-[-30deg] z-10 pointer-events-none">
              <Mascot pose="wave" className="w-full h-full" />
            </div>

            <div className="relative z-10 grid md:grid-cols-2 gap-6 md:gap-x-12 md:gap-y-7">
              {TEAM.map((t, i) => (
                <FadeUp key={t.name} delay={i * 0.08} className="min-w-0">
                  <div className={`brut-card-tilt p-3.5 sm:p-4 md:px-5 md:py-4 flex items-center gap-3 sm:gap-3.5 min-w-0 ${t.tilt}`}>
                    <span className="bg-brut-cyan-bright w-10 h-10 sm:w-11 sm:h-11 rounded-full border-2 border-ink shadow-[2px_2px_0_#141414] flex items-center justify-center font-brut font-extrabold text-xs sm:text-sm text-ink flex-shrink-0">
                      {t.initials}
                    </span>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-brut font-extrabold uppercase text-sm sm:text-base leading-tight text-ink">
                        {t.name}
                      </h3>
                      <p className="text-[11px] font-semibold text-ink/75 leading-snug sm:truncate">
                        {t.role}
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5 sm:gap-2 flex-shrink-0">
                      <IconBtn icon="photo_camera" label={`${t.name} Instagram`} />
                      <IconBtn icon="share" label={`Share ${t.name}`} />
                    </div>
                  </div>
                </FadeUp>
              ))}
            </div>
          </div>
        </section>

        {/* ── Bottom CTA (RIGHT OPTION: tilted white card + starburst + lightning bolt) ── */}
        <section id="contact" className="py-16 md:py-24 grid md:grid-cols-2 gap-10 md:gap-8 items-center scroll-mt-8">
          {/* Left thinking robot with sparkles + lightning bolt */}
          <div className="relative flex items-center justify-center">
            <Sparkle className="w-6 h-6 absolute top-10 right-14" fill="#1CE3FF" />
            <Sparkle className="w-4 h-4 absolute top-24 right-8" fill="#FFE055" />
            <LightningBolt className="w-14 h-20 absolute bottom-4 left-4 md:left-10 z-20 -rotate-6" />
            <Mascot pose="think" className="w-full h-[350px] md:h-[460px]" />
          </div>

          {/* Right tilted brutalist CTA card */}
          <FadeUp className="relative max-w-lg mx-auto md:mx-0 w-full">
            <Sparkle className="w-6 h-6 absolute right-1 sm:-right-5 top-1/2 z-20 pointer-events-none" fill="#FFFFFF" />
            <Sparkle className="w-4 h-4 absolute right-3 sm:-right-2 top-[58%] z-20 pointer-events-none" fill="#FFE055" />

            <div className="relative bg-white border-[3px] border-ink shadow-[8px_8px_0_#141414] rounded-sm p-8 md:p-10 pb-12 md:rotate-[2.5deg]">
              {/* Starburst sticker */}
              <StarburstBadge className="absolute -top-10 -right-6 md:-top-12 md:-right-10 z-20" />

              <h2 className="font-display uppercase text-brut-cyan-bright text-4xl sm:text-5xl lg:text-[52px] leading-[0.98] tracking-tight">
                GOT A PROBLEM?
                <br />
                LET&apos;S BUILD IT.
              </h2>

              <p className="mt-5 font-body text-sm md:text-[15px] font-semibold leading-relaxed text-ink max-w-sm">
                We bridge the gap between complex data and actionable automation. At Ad Meliora, we engineer custom AI.
              </p>

              {/* Overlapping CTA pill button */}
              <div className="mt-7 md:mt-0 md:absolute md:-bottom-5 md:left-8">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="brut-btn bg-brut-cyan-bright text-ink text-xs md:text-sm uppercase px-7 py-3 no-underline"
                >
                  <span className="material-symbols-outlined text-base">chat</span>
                  Contact Us
                </a>
              </div>
            </div>
          </FadeUp>
        </section>
      </div>

      <Footer />
    </main>
  );
}
