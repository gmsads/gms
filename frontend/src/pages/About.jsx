import React, { useRef, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  Award,
  Target,
  Eye,
  ArrowUpRight,
  PhoneCall,
  Sparkles,
  Building2,
  Users,
  Clock,
  MapPin,
  CheckCircle2,
  Layers,
  Printer,
  Truck,
  Megaphone,
  Zap,
  ArrowRight
} from 'lucide-react';
import { motion, useInView, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import SEOHead from '../components/common/SEOHead';
import { seoOverrides } from '../data/seoOverrides';
import { getFaqSchema } from '../utils/seo';
import Breadcrumbs from '../components/common/Breadcrumbs';
import Button from '../components/common/Button';
import { companyInfo } from '../data/company';
import { useEnquiryModal } from '../hooks/useEnquiryModal';

/* ============================================================
   DATA
   ============================================================ */
const factsheetRows = [
  { label: 'Company Name', value: `${companyInfo.name} (${companyInfo.brandMotto})`, icon: Building2 },
  { label: 'Core Specialization', value: companyInfo.tagline, icon: Sparkles },
  { label: 'Industry Experience', value: '10+ Years of Experience', icon: Clock },
  { label: 'Customer Track Record', value: '5K+ Happy Customers', icon: Users },
  { label: 'Service Promise', value: '1-Stop Solution & 100% On-Time Delivery', icon: CheckCircle2 },
  { label: 'Company CEO / Partner', value: companyInfo.ceo, icon: Award },
  { label: 'Legal Status of Firm', value: companyInfo.legalStatus, icon: ShieldCheck },
  {
    label: 'Direct Contact Numbers',
    value: `${companyInfo.phoneInternational} / ${companyInfo.secondaryPhoneInternational}`,
    icon: PhoneCall
  },
  { label: 'L. B. Nagar Office Address', value: companyInfo.address.full, icon: MapPin }
];

const capabilityPillars = [
  {
    title: 'Mobile Van & Transit Media Manufacturing',
    description:
      'Custom fabrication and deployment of LED video vans, night-visibility branded vans, audio system vans, mild steel election campaign vans, auto rickshaw hoods, city bus wraps, and tricycle ad boards.',
    icon: Truck,
    accent: '#F59E0B',
    number: '01'
  },
  {
    title: 'Signage & Outdoor Hoardings',
    description:
      '3D LED acrylic letter sign boards, backlit signage, programmable LED display boards, weatherproof No Parking boards (metal, PVC, flute board, flex), and large outdoor hoardings.',
    icon: Layers,
    accent: '#0EA5E9',
    number: '02'
  },
  {
    title: 'Event & Promotional Infrastructure',
    description:
      'High-altitude promotional sky balloons, custom advertising balloons, portable 6x6 ft promotional canopy tents, gazebo tents, and retractable roll-up standees.',
    icon: Megaphone,
    accent: '#10B981',
    number: '03'
  },
  {
    title: 'Commercial Printing & Broadcast Media',
    description:
      'High-volume offset & digital printing for flyers, pamphlets, brochures, posters, ID cards, leaflets, and visiting cards, plus newspaper, FM radio, TV, and cinema hall advertising.',
    icon: Printer,
    accent: '#EC4899',
    number: '04'
  }
];

const visionMissionQuality = [
  {
    id: 'vision',
    icon: Eye,
    title: 'Our Vision',
    tagline: 'WHERE WE ARE GOING',
    description:
      'To be the most trusted, full-spectrum outdoor advertising and branding powerhouse in Hyderabad and Telangana — empowering brands to command visibility across every street, transit corridor, and commercial hub.',
    accent: '#0EA5E9'
  },
  {
    id: 'mission',
    icon: Target,
    title: 'Our Mission',
    tagline: 'HOW WE GET THERE',
    description:
      'To plan, manufacture, and execute flawless advertising, signage, and printing solutions under expert supervision while keeping prices accessible and delivering on time, every time.',
    accent: '#F59E0B'
  },
  {
    id: 'quality',
    icon: Award,
    title: 'Commitment to Quality & Satisfaction',
    tagline: 'WHAT WE GUARANTEE',
    description:
      'We lay great emphasis on the durability of our materials — from weather-resistant acrylic and rust-free metal boards to high-luminance LED panels — achieving a verified 100% Quality Satisfaction score from our clients.',
    accent: '#10B981'
  }
];

/* ============================================================
   UTILITY: Split-word kinetic headline
   ============================================================ */
function KineticHeading({ text, inView, className = '', delay = 0, wordDelay = 0.06 }) {
  const words = text.split(' ');
  return (
    <span className={className}>
      {words.map((word, i) => (
        <motion.span
          key={`${word}-${i}`}
          initial={{ opacity: 0, y: 40, rotateX: -40 }}
          animate={inView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
          transition={{
            delay: delay + i * wordDelay,
            duration: 0.7,
            ease: [0.22, 1, 0.36, 1]
          }}
          className="inline-block mr-[0.25em] origin-bottom"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {word}
        </motion.span>
      ))}
    </span>
  );
}

/* ============================================================
   ANIMATED COUNTER
   ============================================================ */
function AnimatedCounter({ value, duration = 1.6, suffix = '' }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const numeric = parseFloat(String(value).replace(/[^0-9.]/g, '')) || 0;

  useEffect(() => {
    if (!inView) return;
    let raf;
    const start = performance.now();
    const tick = (now) => {
      const progress = Math.min((now - start) / (duration * 1000), 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(numeric * eased));
      if (progress < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, numeric, duration]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

/* ============================================================
   SECTION 1: HERO — Compact Cinematic Billboard (~20% Screen Height)
   ============================================================ */
function AboutHero() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start']
  });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '25%']);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0.4]);

  return (
    <section
      ref={ref}
      className="relative bg-gms-dark-gradient text-white overflow-hidden border-b border-white/10"
    >
      {/* Sleek diagonal watermark number */}
      <motion.span
        initial={{ opacity: 0, x: 50 }}
        animate={inView ? { opacity: 0.08, x: 0 } : {}}
        transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute -right-4 -top-6 font-heading font-black text-[120px] sm:text-[180px] lg:text-[220px] leading-none text-white select-none"
        style={{ letterSpacing: '-0.05em' }}
      >
        01
      </motion.span>

      {/* Diagonal gold band */}
      <motion.div
        initial={{ x: '-120%', skewX: -12 }}
        animate={inView ? { x: '0%', skewX: -12 } : {}}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
        className="pointer-events-none absolute top-1/3 -left-20 w-[120%] h-14 sm:h-20 bg-gradient-to-r from-transparent via-amber-400/20 to-transparent"
      />

      {/* Ambient glow orbs */}
      <div className="absolute -bottom-20 -left-20 w-72 h-72 rounded-full bg-gold/15 blur-[100px] pointer-events-none" />
      <div className="absolute -top-20 right-10 w-72 h-72 rounded-full bg-sky-400/10 blur-[100px] pointer-events-none" />

      <motion.div style={{ y, opacity }} className="container-luxury relative z-10 py-6 sm:py-8 lg:py-9">
        <Breadcrumbs
          light
          items={[
            { label: 'Home', path: '/' },
            { label: 'About Us', path: '/about-us' }
          ]}
        />

        {/* Compact typewriter eyebrow */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.2, duration: 0.4 }}
          className="flex items-center gap-2.5 mt-2.5 mb-2"
        >
          <span className="w-8 h-0.5 bg-amber-400" />
          <span className="text-[10px] sm:text-[11px] font-heading font-black uppercase tracking-[0.3em] text-amber-300">
            The Company • Hyderabad HQ
          </span>
        </motion.div>

        {/* Compact kinetic headline */}
        <h1 className="font-heading font-black text-white leading-tight tracking-tight max-w-4xl text-2xl sm:text-3xl lg:text-[38px]">
          <KineticHeading
            text="About Global"
            inView={inView}
            delay={0.3}
            wordDelay={0.06}
          />{' '}
          <span className="relative inline-block mx-1">
            <motion.span
              initial={{ clipPath: 'inset(0 100% 0 0)' }}
              animate={inView ? { clipPath: 'inset(0 0% 0 0)' } : {}}
              transition={{ delay: 0.7, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="bg-gradient-to-r from-amber-300 via-yellow-400 to-amber-500 bg-clip-text text-transparent italic"
              style={{ fontStyle: 'italic' }}
            >
              Marketing
            </motion.span>
          </span>{' '}
          <KineticHeading
            text="Solutions"
            inView={inView}
            delay={0.9}
            wordDelay={0.06}
          />
        </h1>

        {/* Body copy + inline stat pills */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mt-3 max-w-3xl space-y-2.5"
        >
          <p className="text-xs sm:text-sm text-white/85 leading-relaxed">
            Global Marketing Solutions is an advertising, branding, signage and printing business
            based in Hyderabad. Our team helps businesses plan promotional formats, coordinate
            production and execute outdoor campaigns across local markets.
          </p>

          <div className="flex flex-wrap items-center gap-1.5 pt-1">
            {[
              { v: '10+', l: 'Years' },
              { v: '5K+', l: 'Customers' },
              { v: '100%', l: 'On-Time' },
              { v: '1-Stop', l: 'Solution' }
            ].map((s, i) => (
              <motion.span
                key={s.l}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 1.2 + i * 0.05, duration: 0.3 }}
                className="inline-flex items-baseline gap-1 px-2.5 py-1 rounded-full bg-white/5 border border-white/15 backdrop-blur-sm"
              >
                <span className="font-heading font-black text-amber-300 text-xs sm:text-sm">{s.v}</span>
                <span className="text-[9px] sm:text-[10px] font-heading font-bold uppercase tracking-wider text-white/60">
                  {s.l}
                </span>
              </motion.span>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}

/* ============================================================
   SECTION 2: STORY — "Magazine spread"
   Left: massive drop-cap paragraph + floating CEO signature card
   Right: image with vertical "since 2014" tag + stacked stats
   ============================================================ */
function AboutStory() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section ref={ref} className="relative py-12 sm:py-20 bg-ivory border-b border-border overflow-hidden">
      <div className="container-luxury">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* LEFT: magazine-style */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-center gap-3 mb-6"
            >
              <span className="text-[10px] font-heading font-black uppercase tracking-[0.4em] text-gold">
                Chapter One
              </span>
              <span className="flex-1 h-px bg-gradient-to-r from-gold to-transparent" />
            </motion.div>

            <h2 className="font-heading font-black text-ink leading-[1.05] mb-6 text-3xl sm:text-4xl lg:text-5xl">
              <KineticHeading
                text="Our team"
                inView={inView}
                delay={0.2}
                wordDelay={0.05}
              />
            </h2>

            {/* Drop-cap paragraph */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.6, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="text-sm sm:text-base text-ink leading-relaxed"
            >
              <span className="float-left font-heading font-black text-6xl sm:text-7xl leading-[0.8] text-gold mr-3 mt-1">
                G
              </span>
              <strong>lobal Marketing Solutions (GMS)</strong> in L. B. Nagar, Hyderabad brings{' '}
              <strong className="text-brand-indigo">10+ years of experience</strong> and{' '}
              <strong className="text-brand-indigo">5K+ happy customers</strong> across outdoor
              advertising, transit media, 3D LED &amp; acrylic sign boards, and commercial printing.
              What began as a small fabrication workshop has grown into one of Hyderabad's most
              vertically integrated brand-execution partners.
            </motion.div>

            {/* CEO signature block — hand-signed feel */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.9, duration: 0.6 }}
              className="mt-8 relative pl-6 border-l-2 border-gold"
            >
              <p
                className="font-heading italic text-2xl sm:text-3xl text-ink leading-tight"
                style={{ fontFamily: 'Georgia, serif' }}
              >
                “Every sign we build carries our name too.”
              </p>
              <div className="mt-3 flex items-center gap-3">
                <span className="w-10 h-10 rounded-full bg-gms-gradient text-white font-heading font-black flex items-center justify-center text-sm">
                  RB
                </span>
                <div>
                  <p className="font-heading font-bold text-ink text-sm">{companyInfo.ceo}</p>
                  <p className="text-[10px] font-heading font-bold uppercase tracking-widest text-gold">
                    Founder &amp; CEO
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* RIGHT: image with editorial tag + stacked stats */}
          <div className="lg:col-span-5 relative">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              {/* Vertical rotated tag */}
              <div className="absolute -left-6 sm:-left-8 top-8 z-20 hidden sm:flex flex-col items-center gap-3">
                <span className="text-[10px] font-heading font-black uppercase tracking-[0.3em] text-gold origin-bottom-right rotate-180"
                  style={{ writingMode: 'vertical-rl' }}
                >
                  L. B. Nagar HQ • Est. 2014
                </span>
                <span className="w-px h-16 bg-gradient-to-b from-gold to-transparent" />
              </div>

              <div className="relative rounded-2xl overflow-hidden border border-border shadow-editorial-lg bg-primary">
                <img
                  src={companyInfo.infrastructurePhotos[1].image}
                  alt={companyInfo.infrastructurePhotos[1].alt}
                  className="w-full aspect-[4/5] object-cover"
                />
                {/* Overlay title */}
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-[#0B2545] via-[#0B2545]/70 to-transparent">
                  <span className="text-[10px] font-heading font-black uppercase tracking-[0.25em] text-amber-300 block">
                    {companyInfo.infrastructurePhotos[1].subtitle}
                  </span>
                  <h4 className="font-heading font-bold text-white text-sm mt-1">
                    {companyInfo.infrastructurePhotos[1].title}
                  </h4>
                </div>
              </div>

              {/* Stacked stat chips overlapping the image */}
              <div className="absolute -bottom-6 -right-4 sm:-right-6 flex flex-col gap-2">
                {[
                  { v: '10+', l: 'Years', c: 'from-amber-400 to-yellow-500' },
                  { v: '5K+', l: 'Customers', c: 'from-sky-400 to-blue-500' }
                ].map((s, i) => (
                  <motion.div
                    key={s.l}
                    initial={{ opacity: 0, x: 30 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.9 + i * 0.15, duration: 0.5 }}
                    className={`bg-gradient-to-br ${s.c} text-[#0B2545] rounded-xl px-4 py-2.5 shadow-xl`}
                  >
                    <span className="font-heading font-black text-2xl block leading-none">
                      <AnimatedCounter value={parseInt(s.v)} suffix={s.v.replace(/[0-9]/g, '')} />
                    </span>
                    <span className="text-[9px] font-heading font-black uppercase tracking-widest block mt-0.5">
                      {s.l}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   SECTION 3: VISION/MISSION/QUALITY — "Stacked bookmarks"
   Cards are tilted like bookmarks peeking out of a shelf.
   On hover, the card straightens and pulls forward.
   ============================================================ */
function AboutVisionMission() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [active, setActive] = useState(0);

  return (
    <section ref={ref} className="relative py-16 sm:py-24 bg-white border-b border-border overflow-hidden">
      {/* Huge outlined word behind */}
      <motion.span
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 1.2, delay: 0.3 }}
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-heading font-black text-[15vw] leading-none whitespace-nowrap select-none"
        style={{
          WebkitTextStroke: '1px rgba(11,37,69,0.06)',
          color: 'transparent'
        }}
      >
        PRINCIPLES
      </motion.span>

      <div className="container-luxury relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-10">
          <div>
            <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.2 }}
              className="flex items-center gap-3 mb-3"
            >
              <span className="w-10 h-0.5 bg-gold" />
              <span className="text-[10px] font-heading font-black uppercase tracking-[0.4em] text-gold">
                What Drives Us
              </span>
            </motion.div>
            <h2 className="font-heading font-black text-ink text-3xl sm:text-4xl lg:text-5xl leading-[1.05] max-w-2xl">
              <KineticHeading
                text="Areas served"
                inView={inView}
                delay={0.3}
                wordDelay={0.04}
              />
            </h2>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.9, duration: 0.6 }}
            className="text-xs sm:text-sm text-ink-muted leading-relaxed max-w-sm border-l-2 border-gold pl-4"
          >
            Every sign board fabricated, flyer printed, and mobile van deployed is governed by
            strict quality verification and customer accountability.
          </motion.p>
        </div>

        {/* Bookmark cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          {visionMissionQuality.map((item, idx) => {
            const Icon = item.icon;
            const isActive = active === idx;
            return (
              <motion.div
                key={item.id}
                initial={{
                  opacity: 0,
                  y: 60,
                  rotateZ: idx === 0 ? -4 : idx === 2 ? 4 : 0
                }}
                animate={
                  inView
                    ? {
                        opacity: 1,
                        y: isActive ? -8 : 0,
                        rotateZ: isActive ? 0 : idx === 0 ? -4 : idx === 2 ? 4 : 0
                      }
                    : {}
                }
                transition={{
                  delay: 0.5 + idx * 0.15,
                  duration: 0.7,
                  ease: [0.22, 1, 0.36, 1]
                }}
                onMouseEnter={() => setActive(idx)}
                className="relative cursor-default"
                style={{ transformStyle: 'preserve-3d' }}
              >
                <div
                  className="relative p-6 sm:p-7 rounded-2xl bg-white border-2 overflow-hidden transition-shadow duration-500"
                  style={{
                    borderColor: isActive ? item.accent : '#E5E7EB',
                    boxShadow: isActive
                      ? `0 20px 60px -15px ${item.accent}66, 0 0 0 1px ${item.accent}22`
                      : '0 4px 20px -10px rgba(0,0,0,0.08)'
                  }}
                >
                  {/* Big number watermark */}
                  <span
                    className="absolute -top-6 -right-4 font-heading font-black text-[120px] leading-none select-none transition-colors duration-500"
                    style={{ color: `${item.accent}10` }}
                  >
                    0{idx + 1}
                  </span>

                  {/* Icon chip */}
                  <div
                    className="relative w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-transform duration-500"
                    style={{
                      backgroundColor: `${item.accent}15`,
                      color: item.accent,
                      transform: isActive ? 'scale(1.1) rotate(-6deg)' : 'scale(1)'
                    }}
                  >
                    <Icon className="w-6 h-6" />
                  </div>

                  <span
                    className="relative text-[10px] font-heading font-black uppercase tracking-[0.25em] block mb-2"
                    style={{ color: item.accent }}
                  >
                    {item.tagline}
                  </span>
                  <h3 className="relative font-heading font-black text-ink text-xl mb-3 leading-tight">
                    {item.title}
                  </h3>
                  <p className="relative text-sm text-ink-muted leading-relaxed">
                    {item.description}
                  </p>

                  {/* Bottom accent bar */}
                  <motion.div
                    className="absolute bottom-0 left-0 right-0 h-1"
                    style={{ backgroundColor: item.accent }}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: isActive ? 1 : 0 }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   SECTION 4: CAPABILITIES — "Interactive index"
   Left: giant vertical number that changes per active capability
   Right: accordion-style list; each item expands to show text
   ============================================================ */
function AboutCapabilities() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [openIdx, setOpenIdx] = useState(0);
  const active = capabilityPillars[openIdx];
  const ActiveIcon = active.icon;

  return (
    <section ref={ref} className="relative py-16 sm:py-24 bg-[#0B2545] text-white overflow-hidden">
      {/* Ambient accent glow matching active capability */}
      <motion.div
        key={active.number}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="pointer-events-none absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full blur-[140px]"
        style={{ backgroundColor: `${active.accent}33` }}
        transition={{ duration: 0.8 }}
      />

      <div className="container-luxury relative z-10">
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.2 }}
          className="flex items-center gap-3 mb-3"
        >
          <span className="w-10 h-0.5 bg-amber-400" />
          <span className="text-[10px] font-heading font-black uppercase tracking-[0.4em] text-amber-300">
            What We Do
          </span>
        </motion.div>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-12">
          <h2 className="font-heading font-black text-white text-3xl sm:text-4xl lg:text-5xl leading-[1.05] max-w-2xl">
            <KineticHeading
              text="Facilities and workflow"
              inView={inView}
              delay={0.3}
              wordDelay={0.04}
            />
          </h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.9 }}
            className="text-xs sm:text-sm text-white/60 leading-relaxed max-w-sm"
          >
            Complete vertical integration from design and printing to fleet fabrication and
            outdoor installation.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10">
          {/* LEFT: giant active number + icon */}
          <div className="lg:col-span-5 relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.number}
                initial={{ opacity: 0, y: 30, rotateX: -20 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                exit={{ opacity: 0, y: -30, rotateX: 20 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="relative"
              >
                <span
                  className="font-heading font-black leading-[0.8] block select-none"
                  style={{
                    fontSize: 'clamp(8rem, 20vw, 16rem)',
                    color: 'transparent',
                    WebkitTextStroke: `2px ${active.accent}`
                  }}
                >
                  {active.number}
                </span>
                <div
                  className="absolute top-1/2 -translate-y-1/2 right-0 w-20 h-20 sm:w-24 sm:h-24 rounded-2xl flex items-center justify-center rotate-6"
                  style={{ backgroundColor: active.accent, color: '#0B2545' }}
                >
                  <ActiveIcon className="w-10 h-10" />
                </div>
              </motion.div>
            </AnimatePresence>

            <motion.h3
              key={`title-${active.number}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="font-heading font-black text-white text-2xl sm:text-3xl leading-tight mt-6 max-w-sm"
            >
              {active.title}
            </motion.h3>
          </div>

          {/* RIGHT: expandable accordion */}
          <div className="lg:col-span-7 space-y-2">
            {capabilityPillars.map((cap, idx) => {
              const Icon = cap.icon;
              const isOpen = idx === openIdx;
              return (
                <motion.div
                  key={cap.number}
                  initial={{ opacity: 0, x: 40 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{
                    delay: 0.5 + idx * 0.1,
                    duration: 0.6,
                    ease: [0.22, 1, 0.36, 1]
                  }}
                  className="border-b border-white/10"
                >
                  <button
                    type="button"
                    onClick={() => setOpenIdx(idx)}
                    onMouseEnter={() => setOpenIdx(idx)}
                    className="w-full flex items-center gap-4 py-4 text-left group"
                  >
                    {/* Mini number */}
                    <span
                      className="font-heading font-black text-sm tabular-nums transition-colors duration-300 shrink-0"
                      style={{ color: isOpen ? cap.accent : 'rgba(255,255,255,0.3)' }}
                    >
                      {cap.number}
                    </span>

                    {/* Mini icon */}
                    <span
                      className="shrink-0 w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-300"
                      style={{
                        backgroundColor: isOpen ? `${cap.accent}22` : 'rgba(255,255,255,0.05)',
                        color: isOpen ? cap.accent : 'rgba(255,255,255,0.4)'
                      }}
                    >
                      <Icon className="w-4 h-4" />
                    </span>

                    {/* Title */}
                    <h4
                      className={`flex-1 font-heading font-bold text-sm sm:text-base transition-colors duration-300 ${
                        isOpen ? 'text-white' : 'text-white/60'
                      }`}
                    >
                      {cap.title}
                    </h4>

                    {/* Plus/Minus indicator */}
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.3 }}
                      className="shrink-0 w-6 h-6 flex items-center justify-center"
                      style={{ color: isOpen ? cap.accent : 'rgba(255,255,255,0.4)' }}
                    >
                      <Zap className="w-4 h-4" />
                    </motion.span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="pb-5 pl-16 pr-4 text-sm text-white/70 leading-relaxed">
                          {cap.description}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   SECTION 5: FACTSHEET — "Data dashboard"
   Not a table. Big stat tiles, radial progress, an animated
   contact card. Feels like a live dashboard.
   ============================================================ */
function AboutFactsheet() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const { openEnquiryModal } = useEnquiryModal();

  const bigStats = [
    { value: 10, suffix: '+', label: 'Years of Experience', icon: Clock, accent: '#F59E0B' },
    { value: 5, suffix: 'K+', label: 'Happy Customers', icon: Users, accent: '#0EA5E9' },
    { value: 100, suffix: '%', label: 'On-Time Delivery', icon: CheckCircle2, accent: '#10B981' },
    { value: 26, suffix: '+', label: 'Service Categories', icon: Layers, accent: '#EC4899' }
  ];

  return (
    <section ref={ref} className="relative py-16 sm:py-24 bg-gradient-to-b from-ivory to-white overflow-hidden">
      <div className="container-luxury relative z-10">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-10">
          <div>
            <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.2 }}
              className="flex items-center gap-3 mb-3"
            >
              <span className="w-10 h-0.5 bg-gold" />
              <span className="text-[10px] font-heading font-black uppercase tracking-[0.4em] text-gold">
                Verified Data
              </span>
            </motion.div>
            <h2 className="font-heading font-black text-ink text-3xl sm:text-4xl lg:text-5xl leading-[1.05]">
              <KineticHeading
                text="Verified business details"
                inView={inView}
                delay={0.3}
                wordDelay={0.05}
              />
            </h2>
          </div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.9 }}
            className="flex flex-wrap gap-3"
          >
            <Button onClick={() => openEnquiryModal()} variant="gold" icon={ArrowUpRight}>
              Request Quote
            </Button>
            <Button
              href={companyInfo.phoneHref}
              variant="outlineDark"
              icon={PhoneCall}
              iconPosition="left"
            >
              Call {companyInfo.primaryPhone}
            </Button>
          </motion.div>
        </div>

        {/* BIG STAT TILES */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-10">
          {bigStats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 40, scale: 0.95 }}
                animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
                transition={{
                  delay: 0.4 + idx * 0.12,
                  duration: 0.7,
                  ease: [0.22, 1, 0.36, 1]
                }}
                className="relative p-5 sm:p-6 rounded-2xl bg-white border-2 overflow-hidden group"
                style={{ borderColor: '#E5E7EB' }}
              >
                {/* Accent corner blob */}
                <div
                  className="absolute -top-10 -right-10 w-32 h-32 rounded-full opacity-10 blur-2xl transition-opacity duration-500 group-hover:opacity-25"
                  style={{ backgroundColor: stat.accent }}
                />

                <div className="relative flex items-start justify-between mb-4">
                  <span
                    className="w-10 h-10 rounded-lg flex items-center justify-center"
                    style={{ backgroundColor: `${stat.accent}15`, color: stat.accent }}
                  >
                    <Icon className="w-5 h-5" />
                  </span>
                  <span
                    className="text-[9px] font-heading font-black uppercase tracking-[0.25em]"
                    style={{ color: stat.accent }}
                  >
                    0{idx + 1}
                  </span>
                </div>

                <div className="relative">
                  <span className="font-heading font-black text-ink text-4xl sm:text-5xl leading-none block">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  </span>
                  <span className="text-[10px] sm:text-[11px] font-heading font-bold uppercase tracking-wider text-ink-muted block mt-2">
                    {stat.label}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* COMPANY DETAILS DASHBOARD */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          {/* CEO spotlight card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.6, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 relative rounded-2xl bg-gradient-to-br from-[#0B2545] via-[#0F5298] to-[#0B2545] p-6 sm:p-8 text-white overflow-hidden"
          >
            {/* Diagonal gold accent */}
            <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-gold/20 blur-3xl" />

            <span className="text-[10px] font-heading font-black uppercase tracking-[0.4em] text-amber-300 block mb-3">
              Leadership
            </span>

            <div className="relative">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-400 to-yellow-500 text-[#0B2545] font-heading font-black flex items-center justify-center text-2xl mb-4 rotate-3">
                RB
              </div>
              <h3 className="font-heading font-black text-2xl sm:text-3xl leading-tight">
                {companyInfo.ceo}
              </h3>
              <p className="text-[11px] font-heading font-bold uppercase tracking-widest text-sky-300 mt-1">
                Founder &amp; CEO
              </p>

              <div className="mt-6 pt-6 border-t border-white/15 space-y-3">
                <div className="flex items-start gap-3">
                  <ShieldCheck className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[9px] font-heading font-black uppercase tracking-[0.2em] text-white/50">
                      Legal Status
                    </p>
                    <p className="text-sm text-white/90">{companyInfo.legalStatus}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Sparkles className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[9px] font-heading font-black uppercase tracking-[0.2em] text-white/50">
                      Core Specialization
                    </p>
                    <p className="text-sm text-white/90">{companyInfo.tagline}</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact + HQ card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.75, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 rounded-2xl bg-white border-2 border-border p-6 sm:p-8 relative overflow-hidden"
          >
            <span className="text-[10px] font-heading font-black uppercase tracking-[0.4em] text-gold block mb-4">
              Corporate Details
            </span>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5">
              <div>
                <p className="text-[9px] font-heading font-black uppercase tracking-[0.25em] text-brand-indigo mb-1">
                  Company
                </p>
                <p className="text-sm font-heading font-bold text-ink leading-tight">
                  {companyInfo.name}
                </p>
                <p className="text-[11px] text-ink-muted mt-0.5">
                  {companyInfo.brandMotto}
                </p>
              </div>

              <div>
                <p className="text-[9px] font-heading font-black uppercase tracking-[0.25em] text-brand-indigo mb-1">
                  Service Promise
                </p>
                <p className="text-sm font-heading font-bold text-ink leading-tight">
                  1-Stop • 100% On-Time
                </p>
                <p className="text-[11px] text-ink-muted mt-0.5">
                  Verified track record
                </p>
              </div>

              <div className="sm:col-span-2">
                <p className="text-[9px] font-heading font-black uppercase tracking-[0.25em] text-brand-indigo mb-1">
                  Direct Numbers
                </p>
                <div className="flex flex-wrap gap-2 mt-1">
                  {[companyInfo.phoneInternational, companyInfo.secondaryPhoneInternational].map(
                    (num) => (
                      <span
                        key={num}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gold/10 border border-gold/30 text-xs font-heading font-bold text-ink"
                      >
                        <PhoneCall className="w-3 h-3 text-gold" />
                        {num}
                      </span>
                    )
                  )}
                </div>
              </div>

              <div className="sm:col-span-2 pt-4 border-t border-border">
                <p className="text-[9px] font-heading font-black uppercase tracking-[0.25em] text-brand-indigo mb-1">
                  Head Office
                </p>
                <div className="flex items-start gap-2 mt-1">
                  <MapPin className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                  <p className="text-sm text-ink leading-snug">{companyInfo.address.full}</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   FINAL CTA — thick gold slab
   ============================================================ */
function AboutFinalCTA() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const { openEnquiryModal } = useEnquiryModal();

  return (
    <section
      ref={ref}
      className="relative py-12 sm:py-16 bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 overflow-hidden"
    >
      <motion.span
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 0.15 } : {}}
        className="absolute -top-10 left-1/2 -translate-x-1/2 font-heading font-black text-[20vw] leading-none text-[#0B2545] whitespace-nowrap select-none pointer-events-none"
      >
        LET'S TALK
      </motion.span>

      <div className="container-luxury relative z-10 flex flex-col lg:flex-row items-center justify-between gap-6 text-center lg:text-left">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          <h2 className="font-heading font-black text-[#0B2545] text-3xl sm:text-4xl lg:text-5xl leading-[1.05] max-w-xl">
            Got a brand to build? Let's make it impossible to ignore.
          </h2>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="flex flex-wrap items-center justify-center gap-3 shrink-0"
        >
          <button
            type="button"
            onClick={() => openEnquiryModal()}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#0B2545] text-white hover:bg-[#0F5298] font-heading font-black text-xs sm:text-sm uppercase tracking-wider transition-all shadow-xl"
          >
            Meet the team
            <ArrowUpRight className="w-4 h-4" />
          </button>
          <Link
            to="/contact-us"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-white text-[#0B2545] hover:bg-gray-100 font-heading font-black text-xs sm:text-sm uppercase tracking-wider transition-all shadow-md"
          >
            Contact the Hyderabad team
            <ArrowUpRight className="w-4 h-4" />
          </Link>
          <a
            href={companyInfo.phoneHref}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-white text-[#0B2545] hover:bg-gray-100 font-heading font-black text-xs sm:text-sm uppercase tracking-wider transition-all shadow-md"
          >
            <PhoneCall className="w-4 h-4" />
            Call Now
          </a>
        </motion.div>
      </div>
    </section>
  );
}

export default function About() {
  return (
    <>
      <SEOHead
        title={seoOverrides['/about-us'].title}
        description={seoOverrides['/about-us'].description}
        canonicalPath="/about-us"
        extraSchema={[seoOverrides['/about-us'].extraSchema, getFaqSchema(seoOverrides['/about-us'].faqs)]}
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: 'About Us', path: '/about-us' }
        ]}
        keywords="About Global Marketing Solutions Hyderabad, Advertising Agency in Hyderabad, Rudraram Bala Brahma Chary GMS, Outdoor Advertising Manufacturer Hyderabad"
      />

      <AboutHero />
      <AboutStory />
      <AboutVisionMission />
      <AboutCapabilities />
      <AboutFactsheet />
      <section className="py-12 bg-ivory border-t border-border">
        <div className="container-luxury max-w-4xl">
          <h2 className="font-heading text-xl sm:text-2xl font-extrabold text-ink mb-4">
            Frequently Asked Questions
          </h2>
          <div className="rounded-xl border border-border bg-white p-5 sm:p-6 shadow-xs">
            <h3 className="font-heading text-sm sm:text-base font-bold text-ink mb-2">
              Who leads Global Marketing Solutions?
            </h3>
            <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
              Global Marketing Solutions (GMS) is led by CEO Mr. Rudraram Bala Brahma Chary from our
              L. B. Nagar, Hyderabad headquarters.
            </p>
          </div>
        </div>
      </section>
      <AboutFinalCTA />
    </>
  );
}