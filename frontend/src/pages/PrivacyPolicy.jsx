import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import {
  ShieldCheck,
  Lock,
  Mail,
  Phone,
  MapPin,
  Globe,
  FileText,
  CheckCircle2,
  AlertCircle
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

export default function PrivacyPolicy() {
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
        title={seoOverrides['/privacy'].title}
        description={seoOverrides['/privacy'].description}
        canonicalPath="/privacy"
        extraSchema={[seoOverrides['/privacy'].extraSchema, getFaqSchema(seoOverrides['/privacy'].faqs)]}
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: 'Privacy Policy', path: '/privacy' }
        ]}
        keywords="Global Marketing Solutions Privacy Policy, GMS Advertising Privacy, Customer Data Protection Hyderabad, Advertising Agency Privacy Policy"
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
          PRIVACY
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
              { label: 'Privacy Policy', path: '/privacy' }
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
              Legal Information • Trust &amp; Transparency
            </span>
          </motion.div>

          {/* Compact kinetic headline */}
          <h1 className="font-heading font-black text-white leading-tight tracking-tight max-w-4xl text-2xl sm:text-3xl lg:text-[38px]">
            <KineticHeading
              text="Privacy"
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
                Policy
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
              Global Marketing Solutions (“GMS”, “we”, “us”, or “our”) explains what information we
              collect with enquiries, why it is collected, and how visitors can request help with
              privacy.
            </p>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <Link
                to="/contact-us"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-gold-gradient text-[#0B2545] text-xs font-heading font-extrabold uppercase tracking-wider shadow-sm hover:opacity-95 transition-opacity"
              >
                Contact privacy owner
              </Link>
              <Link
                to="/contact-us"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white/10 border border-white/25 text-white text-xs font-heading font-bold hover:bg-white/20 transition-colors"
              >
                Contact GMS
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 pt-1">
              {[
                { v: 'TrustSEAL', l: 'Verified' },
                { v: '100%', l: 'Zero Data Selling' },
                { v: 'Secure', l: 'Encryption' },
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
                Official Privacy Notice
              </span>
              <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
                This Privacy Policy explains how we collect, use, store, and protect your information when
                you visit our website, contact us, submit an enquiry, request a quotation, or use our
                advertising, branding, printing, digital marketing, web development, and related services.
              </p>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-ivory border border-border text-xs text-ink-muted">
                <FileText className="w-4 h-4 text-gold shrink-0" />
                <span>Last Updated: September 5, 2026 • Effective Immediately</span>
              </div>
            </div>

            {/* Section 1 */}
            <div className="space-y-3">
              <h2 className="font-heading text-lg sm:text-xl font-extrabold text-ink flex items-center gap-2">
                <span className="w-6 h-6 rounded bg-brand-indigo text-white text-xs flex items-center justify-center font-heading font-black">
                  1
                </span>
                <span>About Global Marketing Solutions</span>
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm text-ink-muted bg-ivory p-4 rounded-xl border border-border">
                <p>
                  <strong className="text-ink">Business Name:</strong> Global Marketing Solutions
                </p>
                <p>
                  <strong className="text-ink">Phone:</strong> {companyInfo.phoneDisplay}
                </p>
                <p>
                  <strong className="text-ink">Email:</strong> globalmarketingsolutions99@gmail.com
                </p>
                <p>
                  <strong className="text-ink">Website:</strong> {companyInfo.domain}
                </p>
                <p className="sm:col-span-2">
                  <strong className="text-ink">Headquarters Address:</strong> {companyInfo.address.full}
                </p>
              </div>
              <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                Our services include advertising, branding, printing, ATL and BTL marketing, digital
                marketing, web development, graphic design, outdoor advertising, event management, and
                related marketing solutions across Hyderabad, Telangana, and Andhra Pradesh.
              </p>
            </div>

            {/* Section 2 */}
            <div className="space-y-3">
              <h2 className="font-heading text-lg sm:text-xl font-extrabold text-ink flex items-center gap-2">
                <span className="w-6 h-6 rounded bg-brand-indigo text-white text-xs flex items-center justify-center font-heading font-black">
                  2
                </span>
                <span>Information We Collect</span>
              </h2>
              <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                We may collect information that you voluntarily provide when you contact us or submit a
                form, including:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm text-ink">
                {[
                  'Full name',
                  'Company or business name',
                  'Phone number',
                  'Email address',
                  'Address or location',
                  'Services you are interested in',
                  'Project requirements',
                  'Budget or campaign information',
                  'Any other information you choose to provide'
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2 p-2 rounded-lg bg-ivory/60 border border-border/60">
                    <CheckCircle2 className="w-3.5 h-3.5 text-gold shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
              <p className="text-xs sm:text-sm text-ink-muted leading-relaxed pt-2">
                We may also automatically receive limited technical information when you visit our website,
                such as IP address, browser type, device information, pages visited, website usage
                information, and cookies/similar tracking technologies.
              </p>
            </div>

            {/* Section 3 */}
            <div className="space-y-3">
              <h2 className="font-heading text-lg sm:text-xl font-extrabold text-ink flex items-center gap-2">
                <span className="w-6 h-6 rounded bg-brand-indigo text-white text-xs flex items-center justify-center font-heading font-black">
                  3
                </span>
                <span>How We Collect Information</span>
              </h2>
              <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                We may collect information through:
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm text-ink">
                {[
                  'Our website enquiry and contact forms',
                  'Google Ads and other advertising campaigns',
                  'Google Business Profile interactions',
                  'Social media platforms (Facebook, Instagram, LinkedIn, YouTube, Pinterest)',
                  'Direct phone calls & SMS',
                  'WhatsApp and other messaging platforms',
                  'Email communications',
                  'Direct business enquiries, meetings & consultations'
                ].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-2 p-2 rounded-lg bg-ivory/60 border border-border/60">
                    <span className="w-1.5 h-1.5 rounded-full bg-gold shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Section 4 */}
            <div className="space-y-3">
              <h2 className="font-heading text-lg sm:text-xl font-extrabold text-ink flex items-center gap-2">
                <span className="w-6 h-6 rounded bg-brand-indigo text-white text-xs flex items-center justify-center font-heading font-black">
                  4
                </span>
                <span>How We Use Your Information</span>
              </h2>
              <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                We may use the information collected to:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm text-ink">
                {[
                  'Respond to your enquiries and requirements',
                  'Contact you regarding quotations and proposals',
                  'Deliver requested advertising, signage, or printing services',
                  'Schedule on-site meetings or route consultations',
                  'Improve our services and website user experience',
                  'Manage ongoing customer and campaign relationships',
                  'Process service-related communications and invoices',
                  'Send relevant business communications where permitted',
                  'Measure and improve marketing and advertising campaigns',
                  'Prevent fraud, misuse, or unauthorized activity',
                  'Comply with applicable legal and statutory requirements'
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2 p-2 rounded-lg bg-ivory/60 border border-border/60">
                    <CheckCircle2 className="w-3.5 h-3.5 text-brand-indigo shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Section 5 */}
            <div className="space-y-3">
              <h2 className="font-heading text-lg sm:text-xl font-extrabold text-ink flex items-center gap-2">
                <span className="w-6 h-6 rounded bg-brand-indigo text-white text-xs flex items-center justify-center font-heading font-black">
                  5
                </span>
                <span>Phone Calls, WhatsApp and Communications</span>
              </h2>
              <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                When you voluntarily provide your phone number, email address, or other contact details
                through our website, advertising forms, enquiry forms, or other communication channels, you
                agree that GMS may contact you regarding your enquiry, requested services, quotation,
                project, or related business communication. Where applicable, you may request that
                promotional communications be stopped at any time.
              </p>
            </div>

            {/* Section 6 */}
            <div className="space-y-3">
              <h2 className="font-heading text-lg sm:text-xl font-extrabold text-ink flex items-center gap-2">
                <span className="w-6 h-6 rounded bg-brand-indigo text-white text-xs flex items-center justify-center font-heading font-black">
                  6
                </span>
                <span>Google Ads and Advertising Platforms</span>
              </h2>
              <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                GMS may use advertising and analytics platforms such as Google Ads, Google Analytics, Meta,
                and similar services to promote our services, understand website usage, measure advertising
                performance, and improve marketing campaigns. These platforms may collect information through
                cookies, tracking technologies, or similar mechanisms according to their own privacy
                policies.
              </p>
            </div>

            {/* Section 7 */}
            <div className="space-y-3">
              <h2 className="font-heading text-lg sm:text-xl font-extrabold text-ink flex items-center gap-2">
                <span className="w-6 h-6 rounded bg-brand-indigo text-white text-xs flex items-center justify-center font-heading font-black">
                  7
                </span>
                <span>Cookies and Web Tracking</span>
              </h2>
              <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                Our website may use cookies and similar technologies to improve website functionality,
                understand website traffic, measure advertising performance, and provide a better user
                experience. You may be able to control or disable cookies through your browser settings.
                Disabling certain cookies may affect some website functionality.
              </p>
            </div>

            {/* Section 8 */}
            <div className="space-y-3">
              <h2 className="font-heading text-lg sm:text-xl font-extrabold text-ink flex items-center gap-2">
                <span className="w-6 h-6 rounded bg-brand-indigo text-white text-xs flex items-center justify-center font-heading font-black">
                  8
                </span>
                <span>Sharing of Information</span>
              </h2>
              <p className="text-xs sm:text-sm text-ink-muted leading-relaxed font-semibold text-brand-indigo">
                We do not sell your personal information to third parties.
              </p>
              <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                We may share information with trusted service providers, technology providers, advertising
                platforms, hosting providers, analytics providers, or other third parties when reasonably
                necessary to operate our business, provide requested services, process enquiries, maintain our
                website, or conduct marketing activities. We may also disclose information when required by
                law, legal process, government authority, or when necessary to protect our legal rights,
                users, employees, or business.
              </p>
            </div>

            {/* Section 9 */}
            <div className="space-y-3">
              <h2 className="font-heading text-lg sm:text-xl font-extrabold text-ink flex items-center gap-2">
                <span className="w-6 h-6 rounded bg-brand-indigo text-white text-xs flex items-center justify-center font-heading font-black">
                  9
                </span>
                <span>Data Security</span>
              </h2>
              <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                We take reasonable administrative, technical, and organizational measures to protect personal
                information against unauthorized access, misuse, alteration, disclosure, or destruction.
                However, no internet-based transmission or electronic storage system can be guaranteed to be
                100% secure.
              </p>
            </div>

            {/* Section 10 */}
            <div className="space-y-3">
              <h2 className="font-heading text-lg sm:text-xl font-extrabold text-ink flex items-center gap-2">
                <span className="w-6 h-6 rounded bg-brand-indigo text-white text-xs flex items-center justify-center font-heading font-black">
                  10
                </span>
                <span>Data Retention</span>
              </h2>
              <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                We retain personal information only for as long as reasonably necessary for the purposes
                described in this Privacy Policy, including responding to enquiries, providing services,
                maintaining business records, resolving disputes, complying with legal obligations, and
                protecting our legitimate business interests.
              </p>
            </div>

            {/* Section 11 */}
            <div className="space-y-3">
              <h2 className="font-heading text-lg sm:text-xl font-extrabold text-ink flex items-center gap-2">
                <span className="w-6 h-6 rounded bg-brand-indigo text-white text-xs flex items-center justify-center font-heading font-black">
                  11
                </span>
                <span>Third-Party Websites</span>
              </h2>
              <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                Our website or communications may contain links to third-party websites, platforms, or
                services. GMS is not responsible for the privacy practices, content, or security of
                third-party websites. We recommend reviewing the privacy policies of those websites before
                providing personal information.
              </p>
            </div>

            {/* Section 12 */}
            <div className="space-y-3">
              <h2 className="font-heading text-lg sm:text-xl font-extrabold text-ink flex items-center gap-2">
                <span className="w-6 h-6 rounded bg-brand-indigo text-white text-xs flex items-center justify-center font-heading font-black">
                  12
                </span>
                <span>Children&apos;s Privacy</span>
              </h2>
              <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                Our services are intended for commercial businesses, organizations, and general audiences. We
                do not knowingly collect personal information from children for the purpose of providing our
                services.
              </p>
            </div>

            {/* Section 13 */}
            <div className="space-y-3">
              <h2 className="font-heading text-lg sm:text-xl font-extrabold text-ink flex items-center gap-2">
                <span className="w-6 h-6 rounded bg-brand-indigo text-white text-xs flex items-center justify-center font-heading font-black">
                  13
                </span>
                <span>Your Privacy Rights</span>
              </h2>
              <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                Depending on applicable law, you may have rights regarding your personal information,
                including requesting access, correction, updating, or deletion of information, subject to
                applicable legal and business requirements. To make a privacy-related request, contact us
                using the details below.
              </p>
            </div>

            {/* Section 14 */}
            <div className="space-y-3">
              <h2 className="font-heading text-lg sm:text-xl font-extrabold text-ink flex items-center gap-2">
                <span className="w-6 h-6 rounded bg-brand-indigo text-white text-xs flex items-center justify-center font-heading font-black">
                  14
                </span>
                <span>Changes to This Privacy Policy</span>
              </h2>
              <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                We may update this Privacy Policy from time to time to reflect changes in our services,
                technology, business practices, or applicable laws. The updated version will be published on
                this page with the revised “Last Updated” date.
              </p>
            </div>

            {/* Section 15 */}
            <div className="space-y-4 pt-4 border-t border-border">
              <h2 className="font-heading text-lg sm:text-xl font-extrabold text-ink flex items-center gap-2">
                <span className="w-6 h-6 rounded bg-gold text-[#0B2545] text-xs flex items-center justify-center font-heading font-black">
                  15
                </span>
                <span>Contact Us for Privacy Inquiries</span>
              </h2>
              <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                If you have questions, concerns, or requests regarding this Privacy Policy, please contact our
                corporate desk:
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

              <p className="text-xs text-ink-muted italic pt-2">
                By using our website or submitting your information through our enquiry forms, you
                acknowledge that you have read and understood this Privacy Policy.
              </p>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="rounded-xl border border-border bg-white p-4">
              <h2 className="font-heading text-sm font-extrabold text-ink mb-1">Data collected</h2>
              <p className="text-xs text-ink-muted">Name, phone, email, company, and project brief submitted via enquiry forms or direct contact.</p>
            </div>
            <div className="rounded-xl border border-border bg-white p-4">
              <h2 className="font-heading text-sm font-extrabold text-ink mb-1">Purpose</h2>
              <p className="text-xs text-ink-muted">Used to respond to enquiries, issue quotations, deliver campaigns, and meet legal duties.</p>
            </div>
            <div className="rounded-xl border border-border bg-white p-4">
              <h2 className="font-heading text-sm font-extrabold text-ink mb-1">Retention</h2>
              <p className="text-xs text-ink-muted">Kept only as needed for customer communication, project execution, and compliance.</p>
            </div>
            <div className="rounded-xl border border-border bg-white p-4">
              <h2 className="font-heading text-sm font-extrabold text-ink mb-1">Contact and rights</h2>
              <p className="text-xs text-ink-muted">Reach our L. B. Nagar desk at +91 99853 30008 for privacy help or data updates.</p>
            </div>
          </div>

          <div className="mt-6 rounded-xl border border-border bg-white p-5 sm:p-6 shadow-xs">
            <h2 className="font-heading text-lg font-extrabold text-ink mb-2">
              Frequently Asked Questions
            </h2>
            <h3 className="font-heading text-sm font-bold text-ink mb-1">
              How can I contact GMS about privacy?
            </h3>
            <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
              Use the contact details on this privacy notice — call +91 99853 30008, email
              globalmarketingsolutions99@gmail.com, or visit our{' '}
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
