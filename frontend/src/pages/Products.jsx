import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Link, useParams, useSearchParams, Navigate } from 'react-router-dom';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import {
  ArrowRight,
  ArrowLeft,
  Sparkles,
  CheckCircle2,
  PhoneCall,
  MessageCircle,
  ShieldCheck,
  Zap,
  Check,
  Package
} from 'lucide-react';
import SEOHead from '../components/common/SEOHead';
import { seoOverrides } from '../data/seoOverrides';
import { getFaqSchema } from '../utils/seo';
import Breadcrumbs from '../components/common/Breadcrumbs';
import ProductCard from '../components/common/ProductCard';
import EnquiryForm from '../components/common/EnquiryForm';
import { companyInfo } from '../data/company';
import { products } from '../data/products';
import { categories, superCategories } from '../data/categories';
import { buildWhatsAppLink } from '../utils/enquiry';
import { fetchDynamicServicesApi, fetchDynamicProductsApi } from '../utils/cmsApi';

/* ============================================================
   CUSTOM SERVICES DATA
   ============================================================ */
const customServices = [
  {
    id: 'atl',
    title: 'ATL (Above The Line)',
    category: 'Mass Media',
    description: 'Mass media advertising for maximum reach and brand awareness',
    items: ['Television Advertising', 'Radio Campaigns', 'Newspaper Ads', 'Billboard Advertising', 'Magazine Placements', 'Cinema Advertising'],
    image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'btl',
    title: 'BTL (Below The Line)',
    category: 'Direct Marketing',
    description: 'Targeted marketing for specific audiences and direct engagement',
    items: ['Direct Mail Campaigns', 'Email Marketing', 'Trade Shows', 'Product Sampling', 'Promotional Events', 'Guerrilla Marketing'],
    image: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'digital',
    title: 'Digital Marketing',
    category: 'Online Growth',
    description: 'Comprehensive digital solutions for online growth',
    items: ['Social Media Marketing', 'Search Engine Optimization', 'Pay-Per-Click Advertising', 'Content Marketing', 'Email Automation', 'Analytics & Reporting'],
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'web',
    title: 'Web Development',
    category: 'Web & Apps',
    description: 'Professional websites and web applications',
    items: ['Responsive Website Design', 'E-commerce Development', 'Custom Web Applications', 'Mobile App Development', 'API Integration', 'Maintenance & Support'],
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'design',
    title: 'Designing Services',
    category: 'Creative',
    description: 'Creative design solutions for brand identity',
    items: ['Logo Design', 'Brand Identity', 'Graphic Design', 'UI/UX Design', 'Package Design', 'Marketing Collaterals'],
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'printing',
    title: 'Printing Services',
    category: 'Production',
    description: 'High-quality printing with our own manufacturing facility',
    items: ['Flex Banners', 'Business Cards', 'Brochures & Flyers', 'Pole Boards', 'Vehicle Wrapping', 'Large Format Printing'],
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'auto',
    title: 'Auto Tops & Branding',
    category: 'Transit Media',
    description: 'Promote your brand across Hyderabad with auto rickshaw advertising',
    items: ['Auto Top Advertising', 'Auto Rear Panel Branding', 'Auto Side Panel Branding', 'Full Auto Branding Campaigns', 'Route-Based Auto Advertising', 'Campaign Design & Support'],
    image: 'https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=800&q=80'
  }
];

/* ============================================================
   KINETIC WORD-BY-WORD HEADLINE
   ============================================================ */
function KineticWords({ text, inView, delay = 0, wordDelay = 0.05, className = '' }) {
  const words = text.split(' ');
  return (
    <span className={className}>
      {words.map((word, i) => (
        <motion.span
          key={`${word}-${i}`}
          initial={{ opacity: 0, y: 30, rotateX: -30 }}
          animate={inView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
          transition={{
            delay: delay + i * wordDelay,
            duration: 0.6,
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
   PRODUCTS HERO — Compact Typographic Billboard (~20% Screen Height)
   ============================================================ */
function ProductsHero() {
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
        GMS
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
            { label: 'Products & Services', path: '/products' }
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
            Verified Catalogue • Complete Solutions
          </span>
        </motion.div>

        {/* Compact kinetic headline */}
        <h1 className="font-heading font-black text-white leading-tight tracking-tight max-w-4xl text-2xl sm:text-3xl lg:text-[38px]">
          <KineticWords
            text="Advertising, Signage &"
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
              Printing
            </motion.span>
          </span>{' '}
          <KineticWords
            text="Catalogue"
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
            Compare advertising formats, printing products and signage options by application.
            Select a suitable solution and request a quotation based on quantity, location and
            timing.
          </p>

          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <Link
              to="/contact-us"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-gold-gradient text-[#0B2545] text-xs font-heading font-extrabold uppercase tracking-wider shadow-sm hover:opacity-95 transition-opacity"
            >
              Request product quote
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              to="/services"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white/10 border border-white/25 text-white text-xs font-heading font-bold hover:bg-white/20 transition-colors"
            >
              Browse service categories
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 pt-1">
            {[
              { v: 'In-House', l: 'Fabrication' },
              { v: '100%', l: 'On-Time' },
              { v: 'Factory-Direct', l: 'Pricing' }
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
   SERVICE CARD (List view)
   ============================================================ */
function ServiceCard({ service, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{
        delay: Math.min(index * 0.08, 0.6),
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1]
      }}
      className="group relative bg-white rounded-2xl border border-border p-6 sm:p-8 shadow-sm hover:shadow-editorial hover:border-gold transition-all duration-300 flex flex-col justify-between overflow-hidden"
    >
      <div className="absolute -top-6 -right-6 text-gold/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
        <Sparkles className="w-48 h-48" />
      </div>

      <div className="relative z-10">
        <div className="flex items-center justify-between mb-4">
          <span className="inline-block px-2.5 py-1 rounded bg-gold-gradient text-[#0B2545] text-[10px] font-heading font-extrabold uppercase tracking-widest shadow-sm">
            {service.category}
          </span>
          <span className="text-[10px] font-heading font-black uppercase tracking-widest text-ink-muted">
            0{index + 1}
          </span>
        </div>

        <h3 className="font-heading text-xl sm:text-2xl font-extrabold text-ink mb-2 group-hover:text-brand-indigo transition-colors">
          {service.title}
        </h3>
        <p className="text-sm text-ink-muted leading-relaxed mb-6">
          {service.description}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-2 gap-x-4 mb-8">
          {service.items.map((item, i) => (
            <div key={i} className="flex items-center gap-2 text-sm text-ink-muted">
              <CheckCircle2 className="w-4 h-4 text-gold flex-shrink-0" />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>

      <Link
        to={`/products/${service.id}`}
        className="relative z-10 inline-flex items-center gap-1.5 text-xs font-heading font-extrabold uppercase tracking-wider text-brand-indigo group-hover:text-gold transition-colors mt-auto self-start"
      >
        Learn More
        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
      </Link>
    </motion.div>
  );
}

/* ============================================================
   SERVICE DETAIL VIEW
   ============================================================ */
function ServiceDetail({ service }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });

  const whatsappUrl = buildWhatsAppLink({
    productName: service.title,
    categoryName: service.category
  });

  return (
    <>
      {/* HERO */}
      <section
        ref={ref}
        className="relative bg-gms-dark-gradient text-white border-b border-white/10 overflow-hidden"
      >
        <div className="absolute -top-24 -right-24 w-[400px] h-[400px] rounded-full bg-gold/10 blur-[100px] pointer-events-none" />

        <div className="container-luxury relative z-10 py-10 sm:py-14">
          <Breadcrumbs
            light
            items={[
              { label: 'Home', path: '/' },
              { label: 'Products & Services', path: '/products' },
              { label: service.title, path: `/products/${service.id}` }
            ]}
          />

          <div className="mt-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <motion.div
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : {}}
                transition={{ delay: 0.1 }}
                className="inline-flex items-center gap-2 mb-3"
              >
                <span className="w-8 h-px bg-amber-400" />
                <span className="text-[10px] font-heading font-black uppercase tracking-[0.3em] text-amber-300">
                  {service.category}
                </span>
              </motion.div>

              <h1 className="font-heading font-black text-3xl sm:text-4xl lg:text-5xl leading-[1.05] tracking-tight">
                {service.title}
              </h1>

              <p className="mt-4 text-sm sm:text-base text-white/75 max-w-xl leading-relaxed">
                {service.description}
              </p>
            </div>

            <Link
              to="/products"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white/10 border border-white/20 text-[11px] font-heading font-black uppercase tracking-wider text-white hover:bg-white/20 transition-colors self-start lg:self-auto shrink-0"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              All Services
            </Link>
          </div>
        </div>
      </section>

      {/* DETAILS + FORM */}
      <section className="py-10 sm:py-14 bg-ivory border-b border-border">
        <div className="container-luxury">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
            {/* Left: Cover Image + WhatsApp/Call */}
            <div className="lg:col-span-5 space-y-4">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="relative rounded-2xl overflow-hidden border border-border shadow-editorial"
              >
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full aspect-[4/3] object-cover"
                />

                <div className="absolute top-4 left-4 px-3 py-1.5 rounded-full bg-gold-gradient text-[#0B2545] text-[10px] font-heading font-black uppercase tracking-wider shadow-lg flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  GMS Verified
                </div>
              </motion.div>

              {/* CTA Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 px-4 py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-green-600 text-white font-heading font-black text-xs uppercase tracking-wider shadow-lg hover:opacity-95 transition-opacity"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp Us
                </a>
                <a
                  href={companyInfo.phoneHref}
                  className="flex items-center justify-center gap-2 px-4 py-3.5 rounded-xl bg-gradient-to-r from-amber-400 to-yellow-500 text-[#0B2545] font-heading font-black text-xs uppercase tracking-wider shadow-lg hover:opacity-95 transition-opacity"
                >
                  <PhoneCall className="w-4 h-4" />
                  Call Now
                </a>
              </div>

              {/* Trust strip */}
              <div className="bg-white rounded-xl border border-border p-4 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-[10px] font-heading font-black uppercase tracking-wider text-emerald-600">
                  <ShieldCheck className="w-4 h-4" />
                  100% On-Time Delivery
                </div>
                <div className="flex items-center gap-2 text-[10px] font-heading font-black uppercase tracking-wider text-amber-600">
                  <Zap className="w-4 h-4" />
                  TrustSEAL Verified
                </div>
              </div>
            </div>

            {/* Right: Sub-services list + Enquiry Form */}
            <div className="lg:col-span-7 space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="bg-white rounded-2xl border border-border p-6 sm:p-8 shadow-editorial"
              >
                <div className="flex items-center gap-2 mb-5">
                  <Package className="w-5 h-5 text-brand-indigo" />
                  <h2 className="font-heading font-black text-ink text-lg sm:text-xl uppercase tracking-wider">
                    What We Deliver
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {service.items.map((item, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: idx * 0.05, duration: 0.4 }}
                      className="flex items-start gap-2.5 p-3 rounded-lg bg-ivory border border-border/50"
                    >
                      <span className="shrink-0 w-5 h-5 rounded-full bg-gold/20 flex items-center justify-center mt-0.5">
                        <Check className="w-3 h-3 text-gold" />
                      </span>
                      <span className="text-sm text-ink font-medium leading-snug">{item}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* Enquiry Form */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="bg-white rounded-2xl border border-border p-6 sm:p-8 shadow-editorial"
              >
                <div className="mb-4 pb-3 border-b border-border">
                  <span className="text-[10px] font-heading font-black uppercase tracking-[0.3em] text-gold block mb-1">
                    Direct Quotation Desk
                  </span>
                  <h2 className="font-heading font-black text-ink text-xl sm:text-2xl">
                    Enquire About {service.title}
                  </h2>
                </div>
                <EnquiryForm defaultCategory={service.category} compact />
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* RELATED SERVICES */}
      <section className="py-10 sm:py-14 bg-white">
        <div className="container-luxury">
          <div className="flex items-center gap-3 mb-6">
            <span className="w-8 h-0.5 bg-gold" />
            <span className="text-[10px] font-heading font-black uppercase tracking-[0.4em] text-gold">
              Other Services
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {customServices
              .filter((s) => s.id !== service.id)
              .slice(0, 3)
              .map((rel, idx) => (
                <Link
                  key={rel.id}
                  to={`/products/${rel.id}`}
                  className="group bg-white rounded-xl border border-border p-5 hover:border-gold transition-colors shadow-sm hover:shadow-editorial"
                >
                  <span className="inline-block px-2 py-0.5 rounded bg-gold-gradient text-[#0B2545] text-[9px] font-heading font-extrabold uppercase tracking-wider mb-3">
                    {rel.category}
                  </span>
                  <h3 className="font-heading font-black text-ink text-lg mb-1 group-hover:text-brand-indigo transition-colors">
                    {rel.title}
                  </h3>
                  <p className="text-xs text-ink-muted line-clamp-2 mb-3">{rel.description}</p>
                  <span className="inline-flex items-center gap-1 text-[10px] font-heading font-extrabold uppercase tracking-wider text-brand-indigo group-hover:text-gold">
                    View Service <ArrowRight className="w-3 h-3" />
                  </span>
                </Link>
              ))}
          </div>
        </div>
      </section>
    </>
  );
}

/* ============================================================
   MAIN PAGE — handles both list and detail views
   ============================================================ */
export default function Products() {
  const { serviceId } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const activeGroup = searchParams.get('group') || 'all';
  const activeCategory = searchParams.get('category') || '';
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
    return [...dynamicServices.filter((s) => !existingSlugs.has(s.slug)), ...categories];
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

  const filteredProducts = useMemo(() => {
    return allProducts.filter((p) => {
      if (activeCategory) return p.categorySlug === activeCategory;
      if (activeGroup && activeGroup !== 'all') return p.superCategory === activeGroup;
      return true;
    });
  }, [allProducts, activeGroup, activeCategory]);

  // If :serviceId exists in the URL, show detail view
  if (serviceId) {
    const service = customServices.find((s) => s.id === serviceId);
    if (!service) return <Navigate to="/products" replace />;
    return (
      <>
        <SEOHead
          title={`${service.title} in Hyderabad | Global Marketing Solutions`}
          description={`${service.title} — ${service.description} Get a free quote from Global Marketing Solutions (GMS) in Hyderabad.`}
          canonicalPath={`/products/${service.id}`}
          breadcrumbs={[
            { label: 'Home', path: '/' },
            { label: 'Products & Services', path: '/products' },
            { label: service.title, path: `/products/${service.id}` }
          ]}
          keywords={`${service.title}, ${service.category} Hyderabad, Global Marketing Solutions Hyderabad`}
        />
        <ServiceDetail service={service} />
      </>
    );
  }

  // Otherwise, show list view
  return (
    <>
      <SEOHead
        title={seoOverrides['/products'].title}
        description={seoOverrides['/products'].description}
        canonicalPath="/products"
        extraSchema={[seoOverrides['/products'].extraSchema, getFaqSchema(seoOverrides['/products'].faqs)]}
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: 'Products & Services', path: '/products' }
        ]}
        keywords="Advertising Services Hyderabad, Digital Marketing Hyderabad, Web Development Hyderabad, Printing Services Hyderabad, Auto Branding Hyderabad"
      />

      <ProductsHero />

      {/* All 59 Verified Products Catalogue (Filterable by Genre / Category) */}
      <section className="py-10 sm:py-14 bg-ivory border-b border-border">
        <div className="container-luxury">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <div>
              <span className="text-[11px] font-heading font-bold uppercase tracking-widest text-brand-indigo block">
                Verified Product Catalogue
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-ink">
                {activeCategory
                  ? allCategories.find((c) => c.slug === activeCategory)?.name || 'Category Products'
                  : activeGroup !== 'all'
                  ? superCategories.find((g) => g.id === activeGroup)?.name || 'Selected Division'
                  : 'Browse by category'}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {superCategories.map((grp) => {
                const isSelected = !activeCategory && activeGroup === grp.id;
                return (
                  <button
                    key={grp.id}
                    type="button"
                    onClick={() => {
                      if (grp.id === 'all') {
                        setSearchParams({});
                      } else {
                        setSearchParams({ group: grp.id });
                      }
                    }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-heading font-bold transition-all ${
                      isSelected
                        ? 'bg-gms-gradient text-white shadow-xs'
                        : 'bg-white text-ink border border-border hover:border-gold'
                    }`}
                  >
                    {grp.shortName}
                  </button>
                );
              })}
            </div>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="bg-white rounded-xl border border-border p-10 text-center space-y-3">
              <p className="font-heading text-base font-bold text-ink">
                No products added under this service yet.
              </p>
              <button
                type="button"
                onClick={() => setSearchParams({})}
                className="px-4 py-2 rounded-lg text-xs font-heading font-bold uppercase tracking-wider bg-gms-gradient text-white"
              >
                View All Products
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-white">
        <div className="container-luxury">
          <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-ink mb-6">
            Related services
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {dynamicServices.map((svc) => (
              <Link
                key={svc._id || svc.slug}
                to={`/products?category=${svc.slug}`}
                className="group bg-white rounded-2xl border border-border overflow-hidden shadow-editorial hover:border-gold transition-all flex flex-col justify-between"
              >
                <div>
                  {svc.image && (
                    <div className="aspect-[16/10] bg-primary/5 overflow-hidden">
                      <img
                        src={svc.image}
                        alt={svc.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  )}
                  <div className="p-5 space-y-2">
                    <span className="inline-block px-2.5 py-0.5 rounded bg-gold-gradient text-[#0B2545] text-[10px] font-heading font-extrabold uppercase tracking-wider">
                      Service
                    </span>
                    <h3 className="font-heading text-lg font-extrabold text-ink group-hover:text-brand-indigo transition-colors">
                      {svc.name}
                    </h3>
                    {svc.intro && (
                      <p className="text-xs sm:text-sm text-ink-muted line-clamp-2">{svc.intro}</p>
                    )}
                  </div>
                </div>
                <div className="px-5 pb-5">
                  <span className="inline-flex items-center gap-1.5 text-xs font-heading font-extrabold uppercase tracking-wider text-brand-indigo group-hover:text-gold">
                    Explore Service Products <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            ))}
            {customServices.map((service, idx) => (
              <ServiceCard key={service.id} service={service} index={idx} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-10 bg-white border-t border-border">
        <div className="container-luxury grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-xl border border-border bg-ivory p-6">
            <h2 className="font-heading text-lg sm:text-xl font-extrabold text-ink mb-2">
              Compare formats
            </h2>
            <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
              Review product specifications, usage applications, and campaign visibility formats across transit media, LED signage, outdoor hoardings, and commercial printing.
            </p>
          </div>
          <div className="rounded-xl border border-border bg-ivory p-6">
            <h2 className="font-heading text-lg sm:text-xl font-extrabold text-ink mb-2">
              Quote requirements
            </h2>
            <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
              Share your preferred format, dimensions, quantity, delivery location, and campaign dates so our Hyderabad team can confirm current pricing and timelines.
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
              How can I request product pricing?
            </h3>
            <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
              Select a product and share the required quantity, specification and delivery location.
              The team can confirm current quote terms.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}