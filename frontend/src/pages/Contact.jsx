import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import {
  MapPin,
  Phone,
  MessageCircle,
  Building2,
  ShieldCheck,
  ExternalLink,
  Navigation
} from 'lucide-react';
import SEOHead from '../components/common/SEOHead';
import { seoOverrides } from '../data/seoOverrides';
import { getFaqSchema } from '../utils/seo';
import Breadcrumbs from '../components/common/Breadcrumbs';
import EnquiryForm from '../components/common/EnquiryForm';
import SocialLinks from '../components/common/SocialLinks';
import { companyInfo } from '../data/company';
import { buildWhatsAppLink } from '../utils/enquiry';

/* ============================================================
   KINETIC HEADING — 3D Split-Word Kinetic Reveal (as in About)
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
   CONTACT HERO — Compact Typographic Billboard (~20% Screen Height)
   ============================================================ */
function ContactHero() {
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
        05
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
            { label: 'Contact Us', path: '/contact-us' }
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
            Headquarters &amp; Direct Desk • L. B. Nagar, Hyderabad
          </span>
        </motion.div>

        {/* Compact kinetic headline */}
        <h1 className="font-heading font-black text-white leading-tight tracking-tight max-w-4xl text-2xl sm:text-3xl lg:text-[38px]">
          <KineticHeading
            text="Contact Global Marketing"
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
              Solutions
            </motion.span>
          </span>{' '}
          <KineticHeading
            text="in LB Nagar"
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
            Contact our Hyderabad team to discuss advertising, printing, signage or a promotional
            campaign. Share your required format, locality, quantity or dates and your preferred
            contact method.
          </p>

          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <a
              href="#contact-quote-form"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-gold-gradient text-[#0B2545] text-xs font-heading font-extrabold uppercase tracking-wider shadow-sm hover:opacity-95 transition-opacity"
            >
              Request quotation
            </a>
            <Link
              to="/services"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white/10 border border-white/25 text-white text-xs font-heading font-bold hover:bg-white/20 transition-colors"
            >
              Explore services before enquiring
            </Link>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 pt-1">
            {[
              { v: 'L. B. Nagar', l: 'Hyderabad HQ' },
              { v: '10+', l: 'Years' },
              { v: '5K+', l: 'Happy Clients' },
              { v: '100%', l: 'On-Time' },
              { v: 'Immediate', l: 'Quote Desk' }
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
   CINEMA REVEAL
   ============================================================ */
function CinemaReveal({ children, once = true }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once, margin: '-80px' });
  return (
    <div ref={ref}>
      {typeof children === 'function' ? children(inView) : children}
    </div>
  );
}

function CinemaLine({ children, inView, delay = 0, y = 22, blur = true, className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y, filter: blur ? 'blur(6px)' : 'blur(0px)' }}
      animate={
        inView
          ? { opacity: 1, y: 0, filter: 'blur(0px)' }
          : { opacity: 0, y, filter: blur ? 'blur(6px)' : 'blur(0px)' }
      }
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function Contact() {
  return (
    <>
      <SEOHead
        title={seoOverrides['/contact-us'].title}
        description={seoOverrides['/contact-us'].description}
        canonicalPath="/contact-us"
        extraSchema={[seoOverrides['/contact-us'].extraSchema, getFaqSchema(seoOverrides['/contact-us'].faqs)]}
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: 'Contact Us', path: '/contact-us' }
        ]}
        keywords="Contact Global Marketing Solutions LB Nagar Hyderabad, GMS Advertising Phone 9985330008, 9985330004, Advertising Agency Kamineni Hospital Bypass Road LB Nagar Hyderabad"
      />

      {/* Signature Typographic Billboard Hero */}
      <ContactHero />

      {/* CONTACT DETAILS + ENQUIRY FORM */}
      <section className="section-padding bg-ivory border-b border-border">
        <div className="container-luxury">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
            {/* LEFT — Contact Card */}
            <div className="lg:col-span-5 flex">
              <CinemaReveal>
                {(inView) => (
                  <CinemaLine inView={inView} delay={0.1} y={30} blur={false} className="w-full flex">
                    <div className="bg-surface rounded-xl border border-border p-5 sm:p-6 shadow-editorial flex flex-col justify-between w-full space-y-4">
                      <div className="space-y-4">
                        <CinemaLine inView={inView} delay={0.2} y={14}>
                          <div className="flex items-center justify-between gap-3 pb-3.5 border-b border-border">
                            <img
                              src={companyInfo.logo.primary}
                              alt="GMS - A New Era Logo"
                              width="115"
                              height="48"
                              className="h-10 w-auto object-contain"
                            />
                            <span className="inline-flex items-center gap-1.5 text-[11px] font-heading font-bold uppercase tracking-wider text-brand-indigo bg-ivory px-2.5 py-1 rounded-md border border-border">
                              <Building2 className="w-3.5 h-3.5 text-gold" />
                              <span>L. B. Nagar HQ</span>
                            </span>
                          </div>
                        </CinemaLine>

                        <CinemaLine inView={inView} delay={0.3} y={14}>
                          <div>
                            <h2 className="font-heading text-lg sm:text-xl font-extrabold text-ink">
                              Office contact
                            </h2>
                            <p className="text-xs font-heading font-bold text-gold mt-0.5">
                              {companyInfo.name} — {companyInfo.tagline}
                            </p>
                          </div>
                        </CinemaLine>

                        {/* Address */}
                        <CinemaLine inView={inView} delay={0.4} y={14}>
                          <div className="flex items-start gap-3 pt-3 border-t border-border">
                            <MapPin className="w-4 h-4 text-gold flex-shrink-0 mt-1" />
                            <div>
                              <span className="text-[11px] font-heading font-bold uppercase tracking-wider text-brand-indigo block">
                                Office Address
                              </span>
                              <address className="not-italic text-xs sm:text-sm text-ink mt-0.5 leading-relaxed font-medium">
                                {companyInfo.address.full}
                              </address>
                              <a
                                href={companyInfo.geo.mapsUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-xs font-heading font-bold text-gold hover:underline mt-1.5"
                              >
                                <Navigation className="w-3 h-3" />
                                <span>Open in Google Maps</span>
                              </a>
                            </div>
                          </div>
                        </CinemaLine>

                        {/* Phone */}
                        <CinemaLine inView={inView} delay={0.5} y={14}>
                          <div className="flex items-start gap-3 pt-3 border-t border-border">
                            <Phone className="w-4 h-4 text-gold flex-shrink-0 mt-1" />
                            <div>
                              <span className="text-[11px] font-heading font-bold uppercase tracking-wider text-brand-indigo block">
                                Direct Contact Numbers
                              </span>
                              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-1">
                                <a
                                  href={companyInfo.phoneHref}
                                  className="font-heading text-base sm:text-lg font-extrabold text-ink hover:text-gold transition-colors"
                                >
                                  {companyInfo.phoneInternational}
                                </a>
                                <a
                                  href={companyInfo.secondaryPhoneHref}
                                  className="font-heading text-base sm:text-lg font-extrabold text-ink hover:text-gold transition-colors"
                                >
                                  {companyInfo.secondaryPhoneInternational}
                                </a>
                              </div>
                            </div>
                          </div>
                        </CinemaLine>
                        {/* Official Social Media Links */}
                        <CinemaLine inView={inView} delay={0.55} y={14}>
                          <div className="pt-3 border-t border-border space-y-1.5">
                            <span className="text-[11px] font-heading font-bold uppercase tracking-wider text-brand-indigo block">
                              Official Social Media Channels
                            </span>
                            <SocialLinks size="sm" />
                          </div>
                        </CinemaLine>
                      </div>

                      {/* Bottom CTA + Statutory */}
                      <div className="space-y-3 pt-3 border-t border-border">
                        <CinemaLine inView={inView} delay={0.6} y={14}>
                          <a
                            href={buildWhatsAppLink()}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-xs font-heading font-bold uppercase tracking-wider bg-gms-gradient text-white hover:bg-gms-gradient-hover transition-all shadow-gold-glow"
                          >
                            <MessageCircle className="w-4 h-4 text-white" />
                            <span>WhatsApp Desk: {companyInfo.primaryPhone}</span>
                          </a>
                        </CinemaLine>

                        <CinemaLine inView={inView} delay={0.7} y={14}>
                          <div className="bg-ivory rounded-lg p-3 border border-border text-xs space-y-1">
                            <div className="flex items-center justify-between font-heading font-bold text-brand-indigo">
                              <span className="inline-flex items-center gap-1">
                                <ShieldCheck className="w-3.5 h-3.5 text-gold" />
                                10+ Years Experience
                              </span>
                              <span>CEO: {companyInfo.ceo}</span>
                            </div>
                            <p className="text-[11px] text-ink-muted">
                              Service Area: L. B. Nagar, Hyderabad, Secunderabad, Telangana &amp; AP
                            </p>
                          </div>
                        </CinemaLine>
                      </div>
                    </div>
                  </CinemaLine>
                )}
              </CinemaReveal>
            </div>

            {/* RIGHT — Enquiry Form */}
            <div id="contact-quote-form" className="lg:col-span-7 flex">
              <CinemaReveal>
                {(inView) => (
                  <CinemaLine inView={inView} delay={0.25} y={30} blur={false} className="w-full flex">
                    <div className="bg-surface rounded-xl border border-border p-5 sm:p-6 shadow-editorial w-full flex flex-col justify-between">
                      <CinemaLine inView={inView} delay={0.35} y={16}>
                        <div className="mb-4 pb-3 border-b border-border">
                          <span className="text-[11px] font-heading font-bold uppercase tracking-[0.18em] text-brand-indigo block">
                            Send Us Your Requirement
                          </span>
                          <h2 className="font-heading text-xl sm:text-2xl font-extrabold text-ink mt-0.5">
                            Request a quote
                          </h2>
                          <p className="text-xs sm:text-sm text-ink-muted mt-0.5">
                            Select any product or advertising service below for direct pricing and
                            execution timelines.
                          </p>
                        </div>
                      </CinemaLine>

                      <CinemaLine inView={inView} delay={0.5} y={20} blur={false}>
                        <EnquiryForm />
                      </CinemaLine>
                    </div>
                  </CinemaLine>
                )}
              </CinemaReveal>
            </div>
          </div>
        </div>
      </section>

      {/* MAP SECTION */}
      <section className="section-padding bg-surface">
        <div className="container-luxury space-y-4">
          <CinemaReveal>
            {(inView) => (
              <>
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                  <div>
                    <CinemaLine inView={inView} delay={0.1} y={12}>
                      <span className="text-[11px] font-heading font-bold uppercase tracking-[0.18em] text-brand-indigo block mb-1">
                        Interactive Location Map
                      </span>
                    </CinemaLine>
                    <CinemaLine inView={inView} delay={0.25} y={20}>
                      <h2 className="font-heading-h2 font-extrabold text-ink">
                        Directions
                      </h2>
                    </CinemaLine>
                    <CinemaLine inView={inView} delay={0.4} y={14}>
                      <p className="text-xs sm:text-sm text-ink-muted mt-0.5">
                        {companyInfo.address.full}
                      </p>
                    </CinemaLine>
                  </div>

                  <CinemaLine inView={inView} delay={0.5} y={14}>
                    <a
                      href={companyInfo.geo.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-heading font-bold uppercase tracking-wider bg-gms-gradient text-white hover:bg-gms-gradient-hover transition-all self-start sm:self-auto"
                    >
                      <span>Open in Google Maps</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </CinemaLine>
                </div>

                {/* Map with a subtle cinematic reveal */}
                <CinemaLine inView={inView} delay={0.6} y={30} blur={false}>
                  <div className="w-full h-[320px] sm:h-[380px] rounded-xl bg-ivory border border-border shadow-editorial overflow-hidden">
                    <iframe
                      title="Global Marketing Solutions Location Map - RTC Colony, L. B. Nagar, Hyderabad"
                      src={companyInfo.geo.embedUrl}
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      allowFullScreen=""
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                  </div>
                </CinemaLine>
              </>
            )}
          </CinemaReveal>
        </div>
      </section>

      <section className="py-10 bg-ivory border-t border-border">
        <div className="container-luxury grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-xl border border-border bg-white p-6 shadow-xs">
            <h2 className="font-heading text-lg sm:text-xl font-extrabold text-ink mb-2">
              Service areas
            </h2>
            <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
              Global Marketing Solutions serves businesses across L. B. Nagar, Hyderabad, Secunderabad,
              Telangana, and Andhra Pradesh for mobile vans, auto branding, signage, and commercial printing.
            </p>
          </div>
          <div className="rounded-xl border border-border bg-white p-6 shadow-xs">
            <h2 className="font-heading text-lg sm:text-xl font-extrabold text-ink mb-2">
              Frequently Asked Questions
            </h2>
            <h3 className="font-heading text-sm sm:text-base font-bold text-ink mb-1.5">
              How do I contact GMS for a quote?
            </h3>
            <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
              Call our sales number +91 99853 30008 or use the website enquiry form above with your
              required format, locality, quantity, and campaign dates.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}