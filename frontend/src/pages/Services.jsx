import React, { useRef, useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import SEOHead from '../components/common/SEOHead';
import { seoOverrides } from '../data/seoOverrides';
import { getFaqSchema } from '../utils/seo';
import Breadcrumbs from '../components/common/Breadcrumbs';
import SectionHeading from '../components/common/SectionHeading';
import ServiceCard from '../components/common/ServiceCard';
import Button from '../components/common/Button';
import { superCategories, categories } from '../data/categories';
import { products } from '../data/products';
import { useEnquiryModal } from '../hooks/useEnquiryModal';
import { fetchDynamicServicesApi, fetchDynamicProductsApi } from '../utils/cmsApi';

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
   SERVICES HERO — Compact Typographic Billboard (~20% Screen Height)
   ============================================================ */
function ServicesHero() {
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
        02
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
            { label: 'Services & Categories', path: '/services' }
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
            The Capabilities • 26 Specialized Categories
          </span>
        </motion.div>

        {/* Compact kinetic headline */}
        <h1 className="font-heading font-black text-white leading-tight tracking-tight max-w-4xl text-2xl sm:text-3xl lg:text-[38px]">
          <KineticHeading
            text="Advertising, Branding,"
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
              Signage &amp; Printing
            </motion.span>
          </span>{' '}
          <KineticHeading
            text="Services"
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
            Explore GMS advertising, branding, printing and digital solutions by campaign goal.
            Compare outdoor, transit, print and signage formats before requesting a proposal.
          </p>

          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <Link
              to="/contact-us"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-gold-gradient text-[#0B2545] text-xs font-heading font-extrabold uppercase tracking-wider shadow-sm hover:opacity-95 transition-opacity"
            >
              Plan my campaign
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              to="/products/mobile-van-branding-service"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white/10 border border-white/25 text-white text-xs font-heading font-bold hover:bg-white/20 transition-colors"
            >
              Mobile van advertising
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 pt-1">
            {[
              { v: '10+', l: 'Years' },
              { v: '100%', l: 'On-Time' },
              { v: '1-Stop', l: 'Facility' }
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

export default function Services() {
  const { openEnquiryModal } = useEnquiryModal();
  const divisions = superCategories.filter((c) => c.id !== 'all');
  const [dynamicServices, setDynamicServices] = useState([]);
  const [dynamicProducts, setDynamicProducts] = useState([]);

  useEffect(() => {
    let mounted = true;
    Promise.all([fetchDynamicServicesApi(), fetchDynamicProductsApi()]).then(([svcs, prods]) => {
      if (!mounted) return;
      setDynamicServices(svcs);
      setDynamicProducts(prods);
    });
    return () => {
      mounted = false;
    };
  }, []);

  const allCategories = useMemo(() => {
    const existingSlugs = new Set(categories.map((c) => c.slug));
    const extras = dynamicServices.filter((s) => !existingSlugs.has(s.slug));
    return [...extras, ...categories];
  }, [dynamicServices]);

  const allProducts = useMemo(() => {
    if (dynamicProducts.length > 0) {
      return dynamicProducts.map((p, idx) => ({
        ...p,
        id: p._id || p.slug,
        index: idx + 1
      }));
    }
    return products;
  }, [dynamicProducts]);

  return (
    <>
      <SEOHead
        title={seoOverrides['/services'].title}
        description={seoOverrides['/services'].description}
        canonicalPath="/services"
        extraSchema={[seoOverrides['/services'].extraSchema, getFaqSchema(seoOverrides['/services'].faqs)]}
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: 'Services', path: '/services' }
        ]}
        keywords="Advertising Services in Hyderabad, Mobile Van Advertising Service, Auto Rickshaw Advertising Service, Printing Service Hyderabad, LED Sign Board Service, Outdoor Advertising Service"
      />

      {/* Signature Typographic Billboard Hero */}
      <ServicesHero />

      {/* 7 Strategic Divisions (Balanced 3x2 + Horizontal Banner) */}
      <section className="section-padding bg-ivory border-b border-border">
        <div className="container-luxury">
          <SectionHeading
            eyebrow="7 Core Business Divisions"
            title="Outdoor and transit media"
            subtitle="Each division is backed by in-house design, fabrication, printing, and field installation teams in Hyderabad."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {divisions.slice(0, 6).map((service, idx) => (
              <ServiceCard key={service.id} service={service} index={idx} />
            ))}
          </div>

          {divisions[6] && (
            <div className="mt-5 bg-gms-dark-gradient text-white rounded-xl border border-white/15 p-5 flex flex-col lg:flex-row items-center justify-between gap-5 shadow-editorial">
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <img
                  src={divisions[6].image}
                  alt={divisions[6].name}
                  width="140"
                  height="90"
                  loading="lazy"
                  className="w-full sm:w-32 h-24 rounded-lg object-cover border border-white/15 flex-shrink-0"
                />
                <div>
                  <span className="text-[10px] font-heading font-bold uppercase tracking-widest text-sky-300 block">
                    07 • {divisions[6].shortName}
                  </span>
                  <h3 className="font-heading text-lg font-extrabold text-white mt-0.5">
                    {divisions[6].name}
                  </h3>
                  <p className="text-xs sm:text-sm text-white/80 mt-1 max-w-2xl">
                    {divisions[6].description}
                  </p>
                </div>
              </div>
              <Button
                to={`/products?group=${divisions[6].id}`}
                variant="gold"
                icon={ArrowUpRight}
                className="flex-shrink-0"
              >
                Explore Division
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* Complete Directory of All 26 Categories (Compact 3-Col Grid with Pill Links - Zero Empty Space) */}
      <section className="section-padding bg-surface">
        <div className="container-luxury">
          <SectionHeading
            eyebrow="Complete Category Directory"
            title="Print and signage"
            subtitle="Click any category or individual solution below to view specifications or request a direct quotation."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {allCategories.map((cat, idx) => {
              const catProducts = allProducts.filter((p) => p.categorySlug === cat.slug);
              return (
                <div
                  key={cat.slug}
                  className="bg-ivory rounded-xl border border-border p-4 sm:p-5 flex flex-col justify-between hover:border-gold transition-all shadow-sm"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-border">
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="text-[11px] font-heading font-extrabold text-white bg-gms-gradient px-2 py-0.5 rounded flex-shrink-0">
                          #{String(idx + 1).padStart(2, '0')}
                        </span>
                        <h3 className="font-heading text-sm sm:text-base font-bold text-ink truncate">
                          <Link
                            to={`/products?category=${cat.slug}`}
                            className="hover:text-brand-indigo transition-colors"
                          >
                            {cat.name}
                          </Link>
                        </h3>
                      </div>
                      <span className="text-[11px] font-heading font-bold text-brand-indigo bg-white px-2 py-0.5 rounded border border-border flex-shrink-0">
                        {catProducts.length}
                      </span>
                    </div>

                    <p className="text-xs text-ink-muted mb-3 leading-relaxed line-clamp-2">
                      {cat.intro}
                    </p>

                    {/* Compact Interactive Product Pills (Eliminates Tall Vertical Whitespace) */}
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {catProducts.map((prod) => (
                        <Link
                          key={prod.id}
                          to={`/products/${prod.slug}`}
                          className="inline-flex items-center gap-1 text-[11px] font-heading font-semibold py-1 px-2.5 rounded-md bg-surface text-ink border border-border hover:border-brand-indigo hover:text-brand-indigo transition-colors"
                        >
                          <span className="truncate max-w-[180px]">{prod.name}</span>
                          <ArrowUpRight className="w-3 h-3 text-gold flex-shrink-0" />
                        </Link>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-2.5 border-t border-border/80">
                    <Link
                      to={`/products?category=${cat.slug}`}
                      className="text-[11px] font-heading font-bold uppercase tracking-wider text-brand-indigo hover:text-gold inline-flex items-center gap-1"
                    >
                      <span>View Category</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                    <button
                      type="button"
                      onClick={() => openEnquiryModal('', cat.name)}
                      className="text-[11px] font-heading font-bold uppercase tracking-wider text-gold hover:underline"
                    >
                      Get Quote
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-10 bg-white border-t border-border">
        <div className="container-luxury grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-xl border border-border bg-ivory p-6">
            <h2 className="font-heading text-lg sm:text-xl font-extrabold text-ink mb-2">
              Digital solutions
            </h2>
            <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
              Website design, digital marketing, and integrated online visibility solutions built to complement your outdoor and transit advertising campaigns.
            </p>
          </div>
          <div className="rounded-xl border border-border bg-ivory p-6">
            <h2 className="font-heading text-lg sm:text-xl font-extrabold text-ink mb-2">
              Planning and execution
            </h2>
            <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
              End-to-end campaign planning, route selection, in-house fabrication, printing, and on-ground deployment managed from our L. B. Nagar, Hyderabad facility.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 bg-ivory border-t border-border">
        <div className="container-luxury max-w-4xl">
          <h2 className="font-heading text-xl sm:text-2xl font-extrabold text-ink mb-4">
            Frequently Asked Questions
          </h2>
          <div className="rounded-xl border border-border bg-white p-5 sm:p-6 shadow-xs">
            <h3 className="font-heading text-sm sm:text-base font-bold text-ink mb-2">
              How do I choose an advertising format?
            </h3>
            <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
              Start with your target area, campaign duration and budget. Compare options based on
              visibility, audience and execution requirements.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
