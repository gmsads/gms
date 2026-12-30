import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import {
  FileText,
  ShieldCheck,
  Phone,
  Mail,
  MapPin,
  Globe,
  CheckCircle2,
  AlertTriangle,
  Scale
} from 'lucide-react';
import SEOHead from '../components/common/SEOHead';
import { seoOverrides } from '../data/seoOverrides';
import { getFaqSchema } from '../utils/seo';
import Breadcrumbs from '../components/common/Breadcrumbs';
import { companyInfo } from '../data/company';

/* ============================================================
   KINETIC HEADING — 3D Split-Word Kinetic Reveal
   ============================================================ */
function KineticHeading({ text, inView, className = '', delay = 0, wordDelay = 0.06 }) {
  const words = text.split(' ');
  return (
    <span className={className}>
      {words.map((word, i) => (
        <motion.span
          key={`${word}-${i}`}
          initial={{ opacity: 0, y: 35, rotateX: -35 }}
          animate={inView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
          transition={{
            delay: delay + i * wordDelay,
            duration: 0.65,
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

export default function Terms() {
  const heroRef = useRef(null);
  const inViewHero = useInView(heroRef, { once: true, margin: '-60px' });
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start']
  });
  const heroY = useTransform(scrollYProgress, [0, 1], ['0%', '25%']);
  const heroOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.4]);

  return (
    <>
      <SEOHead
        title={seoOverrides['/terms'].title}
        description={seoOverrides['/terms'].description}
        canonicalPath="/terms"
        extraSchema={[seoOverrides['/terms'].extraSchema, getFaqSchema(seoOverrides['/terms'].faqs)]}
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: 'Terms & Conditions', path: '/terms' }
        ]}
        keywords="Global Marketing Solutions Terms and Conditions, GMS Terms of Service Hyderabad, Advertising Service Agreement Hyderabad, Signage Contract Terms"
      />

      {/* Compact Typographic Billboard Hero (~20% Screen Height) */}
      <section
        ref={heroRef}
        className="relative bg-gms-dark-gradient text-white overflow-hidden border-b border-white/10"
      >
        {/* Sleek diagonal watermark number */}
        <motion.span
          initial={{ opacity: 0, x: 50 }}
          animate={inViewHero ? { opacity: 0.08, x: 0 } : {}}
          transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute -right-4 -top-6 font-heading font-black text-[120px] sm:text-[180px] lg:text-[220px] leading-none text-white select-none"
          style={{ letterSpacing: '-0.05em' }}
        >
          TERMS
        </motion.span>

        {/* Diagonal gold band */}
        <motion.div
          initial={{ x: '-120%', skewX: -12 }}
          animate={inViewHero ? { x: '0%', skewX: -12 } : {}}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          className="pointer-events-none absolute top-1/3 -left-20 w-[120%] h-14 sm:h-20 bg-gradient-to-r from-transparent via-amber-400/20 to-transparent"
        />

        {/* Ambient glow orbs */}
        <div className="absolute -bottom-20 -left-20 w-72 h-72 rounded-full bg-gold/15 blur-[100px] pointer-events-none" />
        <div className="absolute -top-20 right-10 w-72 h-72 rounded-full bg-sky-400/10 blur-[100px] pointer-events-none" />

        <motion.div
          style={{ y: heroY, opacity: heroOpacity }}
          className="container-luxury relative z-10 py-6 sm:py-8 lg:py-9"
        >
          <Breadcrumbs
            light
            items={[
              { label: 'Home', path: '/' },
              { label: 'Terms & Conditions', path: '/terms' }
            ]}
          />

          {/* Compact typewriter eyebrow */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={inViewHero ? { opacity: 1 } : {}}
            transition={{ delay: 0.2, duration: 0.4 }}
            className="flex items-center gap-2.5 mt-2.5 mb-2"
          >
            <span className="w-8 h-0.5 bg-amber-400" />
            <span className="text-[10px] sm:text-[11px] font-heading font-black uppercase tracking-[0.3em] text-amber-300">
              User Agreement • Terms of Engagement
            </span>
          </motion.div>

          {/* Compact kinetic headline */}
          <h1 className="font-heading font-black text-white leading-tight tracking-tight max-w-4xl text-2xl sm:text-3xl lg:text-[38px]">
            <KineticHeading
              text="Terms and"
              inView={inViewHero}
              delay={0.3}
              wordDelay={0.06}
            />{' '}
            <span className="relative inline-block mx-1">
              <motion.span
                initial={{ clipPath: 'inset(0 100% 0 0)' }}
                animate={inViewHero ? { clipPath: 'inset(0 0% 0 0)' } : {}}
                transition={{ delay: 0.7, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="bg-gradient-to-r from-amber-300 via-yellow-400 to-amber-500 bg-clip-text text-transparent italic"
                style={{ fontStyle: 'italic' }}
              >
                Conditions
              </motion.span>
            </span>
          </h1>

          {/* Body copy + inline stat pills */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={inViewHero ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 1.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="mt-3 max-w-3xl space-y-2.5"
          >
            <p className="text-xs sm:text-sm text-white/85 leading-relaxed">
              These Terms and Conditions set out the quotation, production, campaign execution,
              payment, and dispute contact terms that apply to Global Marketing Solutions customers.
            </p>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <Link
                to="/contact-us"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-gold-gradient text-[#0B2545] text-xs font-heading font-extrabold uppercase tracking-wider shadow-sm hover:opacity-95 transition-opacity"
              >
                Ask about quotation terms
              </Link>
              <Link
                to="/contact-us"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white/10 border border-white/25 text-white text-xs font-heading font-bold hover:bg-white/20 transition-colors"
              >
                Contact GMS for clarification
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 pt-1">
              {[
                { v: 'Legally Binding', l: 'Terms' },
                { v: '100% Clear', l: 'Pricing Policy' },
                { v: 'Hyderabad', l: 'Jurisdiction' },
                { v: 'Updated', l: 'Sep 2026' }
              ].map((s, i) => (
                <motion.span
                  key={s.l}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={inViewHero ? { opacity: 1, scale: 1 } : {}}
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

      {/* Main Legal Content */}
      <section className="section-padding bg-ivory border-b border-border">
        <div className="container-luxury max-w-4xl">
          <div className="bg-white rounded-2xl border border-border p-6 sm:p-10 shadow-editorial space-y-8 text-ink">
            {/* Introductory Statement */}
            <div className="pb-6 border-b border-border space-y-3">
              <span className="text-[11px] font-heading font-extrabold uppercase tracking-widest text-brand-indigo block">
                Standard Commercial Terms
              </span>
              <p className="text-sm sm:text-base text-ink leading-relaxed font-medium">
                Welcome to Global Marketing Solutions (“GMS”, “we”, “us”, or “our”).
              </p>
              <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                These Terms &amp; Conditions govern your use of our website and your engagement with our
                advertising, branding, printing, digital marketing, web development, event management, outdoor
                advertising, and related services. By accessing our website, contacting us, submitting an
                enquiry, requesting a quotation, or engaging our services, you agree to these Terms &amp; Conditions.
              </p>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-ivory border border-border text-xs text-ink-muted">
                <FileText className="w-4 h-4 text-gold shrink-0" />
                <span>Last Updated: September 5, 2026 • Valid Across India</span>
              </div>
            </div>

            {/* Section 1 */}
            <div className="space-y-3">
              <h2 className="font-heading text-lg sm:text-xl font-extrabold text-ink flex items-center gap-2">
                <span className="w-6 h-6 rounded bg-brand-indigo text-white text-xs flex items-center justify-center font-heading font-black">
                  1
                </span>
                <span>About GMS</span>
              </h2>
              <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                Global Marketing Solutions is an advertising, branding, printing, and marketing services
                company based in Hyderabad, Telangana, India. Our solutions include:
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs text-ink">
                {[
                  'ATL Advertising',
                  'BTL Marketing',
                  'Digital Marketing',
                  'Social Media Marketing',
                  'Outdoor Advertising',
                  'Mobile Van Advertising',
                  'Auto Branding & Hoods',
                  'Pole Boards',
                  'No Parking Boards',
                  'ACP Sign Boards',
                  'Glow Sign Boards',
                  '3D LED Sign Boards',
                  'Flex Printing',
                  'Commercial Printing',
                  'Event Management',
                  'Graphic & Logo Design',
                  'Web Development',
                  'Branding & Promotional Solutions'
                ].map((s, idx) => (
                  <div key={idx} className="flex items-center gap-1.5 p-2 rounded-lg bg-ivory/60 border border-border/60">
                    <span className="w-1.5 h-1.5 rounded-full bg-gold shrink-0" />
                    <span className="font-medium truncate">{s}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Section 2 */}
            <div className="space-y-3">
              <h2 className="font-heading text-lg sm:text-xl font-extrabold text-ink flex items-center gap-2">
                <span className="w-6 h-6 rounded bg-brand-indigo text-white text-xs flex items-center justify-center font-heading font-black">
                  2
                </span>
                <span>Website Use</span>
              </h2>
              <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                You may use this website for lawful purposes only. You agree not to:
              </p>
              <ul className="space-y-1.5 text-xs sm:text-sm text-ink-muted">
                {[
                  'Use the website for fraudulent, deceptive, or unlawful activities',
                  'Attempt to gain unauthorized access to the website, server, or interconnected systems',
                  'Copy, scrape, or reproduce website content, images, or code without explicit written permission',
                  'Interfere with or compromise the security and normal operation of the website',
                  'Submit false, misleading, or fraudulent contact and enquiry information',
                  'Use the website in any manner that harms GMS, its partners, or any third party'
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <AlertTriangle className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Section 3 */}
            <div className="space-y-3">
              <h2 className="font-heading text-lg sm:text-xl font-extrabold text-ink flex items-center gap-2">
                <span className="w-6 h-6 rounded bg-brand-indigo text-white text-xs flex items-center justify-center font-heading font-black">
                  3
                </span>
                <span>Enquiries and Lead Forms</span>
              </h2>
              <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                When you submit an enquiry through our website, Google Ads, Google Business Profile, social
                media, or any other form, you agree to provide accurate and truthful information. Submitting an
                enquiry does not automatically create a service contract between you and GMS. A service
                engagement will generally be confirmed through an accepted quotation, proposal, work order,
                purchase order, agreement, or other written confirmation.
              </p>
            </div>

            {/* Section 4 */}
            <div className="space-y-3">
              <h2 className="font-heading text-lg sm:text-xl font-extrabold text-ink flex items-center gap-2">
                <span className="w-6 h-6 rounded bg-brand-indigo text-white text-xs flex items-center justify-center font-heading font-black">
                  4
                </span>
                <span>Quotations and Pricing</span>
              </h2>
              <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                Prices provided by GMS may vary depending on:
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs text-ink-muted">
                {[
                  'Service requirements',
                  'Quantity & batch size',
                  'Materials & specifications',
                  'Custom design requirements',
                  'Geographic campaign location',
                  'Production requirements',
                  'Installation requirements',
                  'Advertising duration',
                  'Media costs',
                  'Third-party charges',
                  'Applicable statutory taxes'
                ].map((req, idx) => (
                  <div key={idx} className="flex items-center gap-1.5 p-2 rounded-lg bg-ivory/60 border border-border/60">
                    <CheckCircle2 className="w-3.5 h-3.5 text-brand-indigo shrink-0" />
                    <span>{req}</span>
                  </div>
                ))}
              </div>
              <p className="text-xs sm:text-sm text-ink-muted leading-relaxed pt-1">
                Unless specifically stated otherwise, quotations are subject to confirmation and may have a
                validity period.
              </p>
            </div>

            {/* Section 5 */}
            <div className="space-y-3">
              <h2 className="font-heading text-lg sm:text-xl font-extrabold text-ink flex items-center gap-2">
                <span className="w-6 h-6 rounded bg-brand-indigo text-white text-xs flex items-center justify-center font-heading font-black">
                  5
                </span>
                <span>Client Responsibilities</span>
              </h2>
              <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                Clients are responsible for providing accurate information, materials, high-resolution logos,
                brand guidelines, approvals, permissions, and other information required for execution of the
                project. The client is responsible for ensuring that materials supplied to GMS do not infringe
                the intellectual property, privacy, publicity, or other legal rights of any third party.
              </p>
            </div>

            {/* Section 6 */}
            <div className="space-y-3">
              <h2 className="font-heading text-lg sm:text-xl font-extrabold text-ink flex items-center gap-2">
                <span className="w-6 h-6 rounded bg-brand-indigo text-white text-xs flex items-center justify-center font-heading font-black">
                  6
                </span>
                <span>Advertising and Marketing Services</span>
              </h2>
              <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                Advertising results are affected by many factors, including market conditions, competition,
                budget, audience, platform policies, creative quality, location, seasonality, and customer
                behaviour. GMS does not guarantee a specific number of leads, sales, conversions, impressions,
                followers, enquiries, or revenue unless a specific written agreement expressly provides
                otherwise. Third-party advertising platforms may reject, restrict, suspend, modify, or
                discontinue advertisements or accounts according to their own policies.
              </p>
            </div>

            {/* Section 7 */}
            <div className="space-y-3">
              <h2 className="font-heading text-lg sm:text-xl font-extrabold text-ink flex items-center gap-2">
                <span className="w-6 h-6 rounded bg-brand-indigo text-white text-xs flex items-center justify-center font-heading font-black">
                  7
                </span>
                <span>Creative Materials and Approvals</span>
              </h2>
              <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                Designs, artwork, advertisements, videos, banners, printing materials, and other creative work
                may require client approval before production or publication. Once a design or artwork is
                approved by the client, subsequent changes may result in additional charges or production delays.
                The client is responsible for reviewing and approving final content, spelling, contact
                information, pricing, claims, offers, and other details before publication or production.
              </p>
            </div>

            {/* Section 8 */}
            <div className="space-y-3">
              <h2 className="font-heading text-lg sm:text-xl font-extrabold text-ink flex items-center gap-2">
                <span className="w-6 h-6 rounded bg-brand-indigo text-white text-xs flex items-center justify-center font-heading font-black">
                  8
                </span>
                <span>Intellectual Property</span>
              </h2>
              <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                Unless otherwise agreed in writing, GMS retains rights in its original creative concepts,
                templates, processes, designs, strategies, proposals, and other proprietary materials.
                Client-owned logos, photographs, trademarks, text, and other materials remain the property of
                the respective client or rights holder. The client grants GMS permission to use client-provided
                materials as reasonably necessary to provide the requested services.
              </p>
            </div>

            {/* Section 9 */}
            <div className="space-y-3">
              <h2 className="font-heading text-lg sm:text-xl font-extrabold text-ink flex items-center gap-2">
                <span className="w-6 h-6 rounded bg-brand-indigo text-white text-xs flex items-center justify-center font-heading font-black">
                  9
                </span>
                <span>Third-Party Platforms</span>
              </h2>
              <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                GMS may use third-party platforms and services, including advertising platforms, social media
                platforms, hosting providers, analytics services, payment services, printing vendors, media
                owners, and other service providers. GMS is not responsible for changes, outages, policy
                decisions, technical failures, suspensions, or service interruptions caused by third-party
                platforms.
              </p>
            </div>

            {/* Section 10 */}
            <div className="space-y-3">
              <h2 className="font-heading text-lg sm:text-xl font-extrabold text-ink flex items-center gap-2">
                <span className="w-6 h-6 rounded bg-brand-indigo text-white text-xs flex items-center justify-center font-heading font-black">
                  10
                </span>
                <span>Payments</span>
              </h2>
              <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                Payment terms will be communicated through the applicable quotation, proposal, invoice,
                purchase order, or service agreement. Clients are responsible for making payments within the
                agreed timeframe. Delays in payment may result in delays, suspension, or cancellation of
                services, subject to the applicable agreement. Applicable taxes and government charges may be
                additional unless expressly included in the quoted price.
              </p>
            </div>

            {/* Section 11 */}
            <div className="space-y-3">
              <h2 className="font-heading text-lg sm:text-xl font-extrabold text-ink flex items-center gap-2">
                <span className="w-6 h-6 rounded bg-brand-indigo text-white text-xs flex items-center justify-center font-heading font-black">
                  11
                </span>
                <span>Cancellation and Refunds</span>
              </h2>
              <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                Cancellation, refund, rescheduling, or modification of a service will be subject to the terms
                agreed for that particular project. Certain costs may become non-refundable once production,
                printing, media booking, advertising spend, travel, installation, third-party procurement, or
                other execution activities have commenced.
              </p>
            </div>

            {/* Section 12 */}
            <div className="space-y-3">
              <h2 className="font-heading text-lg sm:text-xl font-extrabold text-ink flex items-center gap-2">
                <span className="w-6 h-6 rounded bg-brand-indigo text-white text-xs flex items-center justify-center font-heading font-black">
                  12
                </span>
                <span>Outdoor Advertising and Physical Installations</span>
              </h2>
              <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                For outdoor advertising, printing, signage, branding, installations, events, mobile vans, auto
                branding, and similar services, execution may depend on permissions, weather, site conditions,
                traffic regulations, venue restrictions, local authorities, third-party media owners, and other
                external factors. Any additional costs arising from changes in site conditions, permissions,
                transportation, installation requirements, or client-requested modifications may be charged
                separately where applicable.
              </p>
            </div>

            {/* Section 13 */}
            <div className="space-y-3">
              <h2 className="font-heading text-lg sm:text-xl font-extrabold text-ink flex items-center gap-2">
                <span className="w-6 h-6 rounded bg-brand-indigo text-white text-xs flex items-center justify-center font-heading font-black">
                  13
                </span>
                <span>Limitation of Liability</span>
              </h2>
              <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                To the maximum extent permitted by applicable law, GMS shall not be liable for indirect,
                incidental, special, consequential, or business losses arising from the use of our website or
                services. Nothing in these Terms &amp; Conditions is intended to exclude any liability that cannot
                legally be excluded under applicable law.
              </p>
            </div>

            {/* Section 14 */}
            <div className="space-y-3">
              <h2 className="font-heading text-lg sm:text-xl font-extrabold text-ink flex items-center gap-2">
                <span className="w-6 h-6 rounded bg-brand-indigo text-white text-xs flex items-center justify-center font-heading font-black">
                  14
                </span>
                <span>Website Content</span>
              </h2>
              <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                We make reasonable efforts to keep website information accurate and current. However,
                information, descriptions, pricing, availability, service offerings, photographs, and other
                website content may change without prior notice. Website content should not be considered a
                binding quotation unless expressly stated otherwise.
              </p>
            </div>

            {/* Section 15 */}
            <div className="space-y-3">
              <h2 className="font-heading text-lg sm:text-xl font-extrabold text-ink flex items-center gap-2">
                <span className="w-6 h-6 rounded bg-brand-indigo text-white text-xs flex items-center justify-center font-heading font-black">
                  15
                </span>
                <span>Privacy</span>
              </h2>
              <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                Your use of our website and submission of personal information is also governed by our{' '}
                <Link to="/privacy" className="text-brand-indigo font-bold underline hover:text-gold">
                  Privacy Policy
                </Link>
                . Our Privacy Policy explains how we collect, use, store, and protect personal information.
              </p>
            </div>

            {/* Section 16 */}
            <div className="space-y-3">
              <h2 className="font-heading text-lg sm:text-xl font-extrabold text-ink flex items-center gap-2">
                <span className="w-6 h-6 rounded bg-brand-indigo text-white text-xs flex items-center justify-center font-heading font-black">
                  16
                </span>
                <span>Changes to These Terms</span>
              </h2>
              <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                GMS may update these Terms &amp; Conditions from time to time. The latest version will be
                published on this page with the revised “Last Updated” date.
              </p>
            </div>

            {/* Section 17 */}
            <div className="space-y-3">
              <h2 className="font-heading text-lg sm:text-xl font-extrabold text-ink flex items-center gap-2">
                <span className="w-6 h-6 rounded bg-brand-indigo text-white text-xs flex items-center justify-center font-heading font-black">
                  17
                </span>
                <span>Governing Law and Jurisdiction</span>
              </h2>
              <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                These Terms &amp; Conditions shall be governed by and interpreted in accordance with the
                applicable laws of India. Subject to applicable law, disputes relating to these Terms &amp;
                Conditions or our services shall be subject to the exclusive jurisdiction of the competent
                courts in Hyderabad, Telangana, India.
              </p>
            </div>

            {/* Section 18 */}
            <div className="space-y-4 pt-4 border-t border-border">
              <h2 className="font-heading text-lg sm:text-xl font-extrabold text-ink flex items-center gap-2">
                <span className="w-6 h-6 rounded bg-gold text-[#0B2545] text-xs flex items-center justify-center font-heading font-black">
                  18
                </span>
                <span>Contact Information</span>
              </h2>
              <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                For questions regarding these Terms &amp; Conditions, please contact:
              </p>

              <div className="p-5 rounded-xl bg-ivory border border-border space-y-3">
                <p className="font-heading font-extrabold text-ink text-base">
                  Global Marketing Solutions (GMS)
                </p>
                <div className="space-y-2 text-xs sm:text-sm text-ink-muted">
                  <div className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-brand-indigo shrink-0" />
                    <span>Phone: {companyInfo.phoneDisplay}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail className="w-4 h-4 text-brand-indigo shrink-0" />
                    <span>Email: globalmarketingsolutions99@gmail.com</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <MapPin className="w-4 h-4 text-brand-indigo shrink-0 mt-0.5" />
                    <span>Address: {companyInfo.address.full}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Globe className="w-4 h-4 text-brand-indigo shrink-0" />
                    <span>Website: {companyInfo.domain}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="rounded-xl border border-border bg-white p-4">
              <h2 className="font-heading text-sm font-extrabold text-ink mb-1">Quotations</h2>
              <p className="text-xs text-ink-muted">Written quotes confirm formats, quantities, inclusions, taxes, and validity periods.</p>
            </div>
            <div className="rounded-xl border border-border bg-white p-4">
              <h2 className="font-heading text-sm font-extrabold text-ink mb-1">Production and approval</h2>
              <p className="text-xs text-ink-muted">Printing, signage fabrication, and transit branding start after artwork and order approval.</p>
            </div>
            <div className="rounded-xl border border-border bg-white p-4">
              <h2 className="font-heading text-sm font-extrabold text-ink mb-1">Payments</h2>
              <p className="text-xs text-ink-muted">Payment milestones and settlement schedules are stated on each quotation and invoice.</p>
            </div>
            <div className="rounded-xl border border-border bg-white p-4">
              <h2 className="font-heading text-sm font-extrabold text-ink mb-1">Cancellations and dispute contact</h2>
              <p className="text-xs text-ink-muted">Contact our L. B. Nagar desk at +91 99853 30008 for order changes or clarification.</p>
            </div>
          </div>

          <div className="mt-6 rounded-xl border border-border bg-white p-5 sm:p-6 shadow-xs">
            <h2 className="font-heading text-lg font-extrabold text-ink mb-2">
              Frequently Asked Questions
            </h2>
            <h3 className="font-heading text-sm font-bold text-ink mb-1">
              Where can I check quotation terms?
            </h3>
            <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
              Refer to the approved terms on this page and ask Global Marketing Solutions for the
              terms applicable to your specific quotation via our{' '}
              <Link to="/contact-us" className="text-brand-indigo font-bold hover:underline">
                Contact Us
              </Link>{' '}
              page.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
