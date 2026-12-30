import React, { useState, useEffect, useMemo, useRef, lazy, Suspense } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { motion, useInView, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import {
  CheckCircle2,
  FileText,
  MessageCircle,
  PhoneCall,
  ArrowLeft,
  ArrowRight,
  ShieldCheck,
  MapPin,
  Layers,
  ArrowUpRight,
  Sparkles,
  Zap,
  Star,
  Award,
  Package,
  ChevronRight,
  X,
  ZoomIn,
  Box,
  Image as ImageIcon
} from 'lucide-react';
import SEOHead from '../components/common/SEOHead';
import { seoOverrides } from '../data/seoOverrides';
import { getFaqSchema } from '../utils/seo';
import Breadcrumbs from '../components/common/Breadcrumbs';
import ProductCard from '../components/common/ProductCard';
import EnquiryForm from '../components/common/EnquiryForm';
import { products } from '../data/products';
import { companyInfo } from '../data/company';
import { buildWhatsAppLink } from '../utils/enquiry';
import { getServiceSchema } from '../utils/seo';
import { supports3DPreview } from '../utils/product3DConfig';
import { fetchDynamicProductBySlugApi, fetchDynamicProductsApi } from '../utils/cmsApi';

const Product3DPreview = lazy(() => import('../components/common/Product3DPreview'));

/* ============================================================
   CUSTOM SERVICES DATA — 7 main services with rich details
   ============================================================ */
const customServicesData = {
  atl: {
    id: 'atl',
    index: 1,
    name: 'ATL (Above The Line)',
    categoryName: 'Mass Media Advertising',
    categorySlug: 'atl',
    primaryImage: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=1200&q=80',
    altText: 'ATL Above The Line Mass Media Advertising by GMS',
    images: [
      'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1598550476439-6847785fcea6?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1585829365295-ab7cd400c167?auto=format&fit=crop&w=800&q=80',
    ],
    description:
      'Above The Line (ATL) advertising uses mass media to reach a wide audience and build brand awareness at scale. From television commercials and radio jingles to full-page newspaper ads, cinema ads, and premium outdoor hoardings, ATL is the fastest way to build brand equity and market presence. Ideal for product launches, brand building, and mass-market campaigns where reach and recall matter more than direct action.',
    price: 'Custom Quotation',
    hasVerifiedPrice: false,
    hasVerifiedSpecs: true,
    specs: {
      'Media Formats': 'TV, Radio, Print, Outdoor, Cinema',
      'Target Reach': 'State / National Level',
      'Campaign Duration': '4-12 Weeks',
      'Best For': 'Brand Awareness & Recall',
      'Design Lead Time': '3-5 Days',
      'Execution': 'In-House + Partner Networks',
    },
    features: [
      'High-reach mass media placements',
      'Premium primetime TV & radio slots',
      'Full-page and classified newspaper ads',
      'Premium outdoor hoardings & unipoles',
      'Cinema hall pre-roll advertising',
      'End-to-end campaign planning & buying',
      'Dedicated media buying team',
      'Monthly reach & recall reporting',
    ],
    brochureUrl: null,
  },
  btl: {
    id: 'btl',
    index: 2,
    name: 'BTL (Below The Line)',
    categoryName: 'Direct & Targeted Marketing',
    categorySlug: 'btl',
    primaryImage: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1200&q=80',
    altText: 'BTL Below The Line Direct Marketing by GMS',
    images: [
      'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=800&q=80',
    ],
    description:
      'Below The Line (BTL) marketing focuses on highly targeted, direct engagement tactics that drive immediate action. Unlike ATL, BTL creates personal, one-to-one connections with your audience. From direct mail and email campaigns to trade shows, product sampling, and guerrilla marketing, BTL is perfect for lead generation, localized promotions, and measurable conversions in specific neighborhoods or audience segments.',
    price: 'Custom Quotation',
    hasVerifiedPrice: false,
    hasVerifiedSpecs: true,
    specs: {
      'Media Formats': 'Direct Mail, Email, Events, Sampling',
      'Target Reach': 'Hyperlocal / Segment Level',
      'Campaign Duration': '2-8 Weeks',
      'Best For': 'Lead Generation & Conversions',
      'Design Lead Time': '2-4 Days',
      'Execution': 'In-House Field Team',
    },
    features: [
      'Personalized direct mail campaigns',
      'Automated email drip sequences',
      'Trade show stall fabrication',
      'On-ground product sampling teams',
      'Mall & pop-up activation events',
      'Guerrilla marketing campaigns',
      'Real-time lead capture & CRM sync',
      'Detailed conversion tracking',
    ],
    brochureUrl: null,
  },
  digital: {
    id: 'digital',
    index: 3,
    name: 'Digital Marketing',
    categoryName: 'Online Growth Services',
    categorySlug: 'digital',
    primaryImage: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
    altText: 'Digital Marketing Services by GMS',
    images: [
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?auto=format&fit=crop&w=800&q=80',
    ],
    description:
      'Our digital marketing services combine data-driven strategy with creative execution to grow your business online. We handle everything from social media management and search engine optimization to paid advertising and content marketing. Every campaign is measured against real KPIs — traffic, leads, sales — so you know exactly what your budget is delivering. Perfect for brands that want predictable, scalable online growth.',
    price: 'Starting ₹15,000/month',
    hasVerifiedPrice: true,
    hasVerifiedSpecs: true,
    specs: {
      'Channels': 'SEO, Social, PPC, Content, Email',
      'Reporting': 'Weekly + Monthly Dashboards',
      'Setup Time': '5-7 Days',
      'Minimum Engagement': '3 Months',
      'Team': 'Dedicated Account Manager',
      'Analytics': 'GA4 + Custom Reporting',
    },
    features: [
      'Social media content & community management',
      'Search engine optimization (SEO)',
      'Google & Meta paid ad campaigns',
      'Content marketing & blog strategy',
      'Email automation & nurture sequences',
      'Landing page design & A/B testing',
      'Conversion rate optimization (CRO)',
      'Monthly analytics & ROI reporting',
    ],
    brochureUrl: null,
  },
  web: {
    id: 'web',
    index: 4,
    name: 'Web Development',
    categoryName: 'Websites & Web Applications',
    categorySlug: 'web',
    primaryImage: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80',
    altText: 'Web Development Services by GMS',
    images: [
      'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
    ],
    description:
      'We build fast, secure, and responsive websites and web applications tailored to your business. Whether you need a simple business website, an e-commerce store, or a complex custom web application, our team delivers pixel-perfect, mobile-first designs with clean code. Every project includes SEO-friendly architecture, performance optimization, and post-launch maintenance support.',
    price: 'Starting ₹35,000',
    hasVerifiedPrice: true,
    hasVerifiedSpecs: true,
    specs: {
      'Tech Stack': 'React, Next.js, Node, PHP',
      'CMS': 'Custom / WordPress / Strapi',
      'Responsive': 'Mobile-first, all devices',
      'Delivery Time': '2-6 Weeks',
      'Hosting': 'AWS / Vercel / Client',
      'Post-Launch': '3-6 Months Free Support',
    },
    features: [
      'Custom responsive website design',
      'E-commerce with payment gateway',
      'Custom web applications & dashboards',
      'REST & GraphQL API integration',
      'Speed & Core Web Vitals optimization',
      'SSL, security hardening & backups',
      'SEO-friendly architecture',
      'Content management system (CMS)',
    ],
    brochureUrl: null,
  },
  design: {
    id: 'design',
    index: 5,
    name: 'Designing Services',
    categoryName: 'Creative & Brand Identity',
    categorySlug: 'design',
    primaryImage: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=1200&q=80',
    altText: 'Brand & Graphic Design Services by GMS',
    images: [
      'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?auto=format&fit=crop&w=800&q=80',
    ],
    description:
      'Great design makes your brand memorable. Our creative team delivers logo design, complete brand identity systems, marketing collateral, packaging design, and UI/UX design for web and mobile apps. We combine aesthetic excellence with strategic thinking — every design decision is made to help your business grow.',
    price: 'Starting ₹8,000',
    hasVerifiedPrice: true,
    hasVerifiedSpecs: true,
    specs: {
      'Deliverables': 'Logo, Brand Kit, Collateral',
      'File Formats': 'AI, EPS, PDF, PNG, SVG',
      'Delivery Time': '3-10 Days',
      'Revisions': '3 Free Revisions',
      'Brand Guidelines': 'Included',
      'Source Files': 'Ownership Transferred',
    },
    features: [
      'Custom logo design & brand identity',
      'Complete brand guidelines & style guide',
      'Business cards, letterheads, envelopes',
      'Brochures, flyers, catalogues',
      'Product packaging & label design',
      'UI/UX design for web & mobile apps',
      'Social media creative templates',
      'Marketing & event collateral',
    ],
    brochureUrl: null,
  },
  printing: {
    id: 'printing',
    index: 6,
    name: 'Printing Services',
    categoryName: 'Manufacturing & Production',
    categorySlug: 'printing',
    primaryImage: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1200&q=80',
    altText: 'Printing Services by GMS',
    images: [
      'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1612197527762-8cfb6d5e8b6e?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1503694978374-8a2fa686963a?auto=format&fit=crop&w=800&q=80',
    ],
    description:
      'With our own in-house manufacturing facility, we control the entire printing process — from design and material selection to fabrication and delivery. We produce high-quality flex banners, business cards, brochures, pole boards, vehicle wraps, and large-format prints. This vertical integration means lower costs, faster turnaround, and consistent quality on every order.',
    price: 'Bulk Pricing Available',
    hasVerifiedPrice: true,
    hasVerifiedSpecs: true,
    specs: {
      'Print Types': 'Offset, Digital, Flex, UV',
      'Materials': 'Vinyl, Flex, ACP, Paper, Acrylic',
      'Min Order': '10 Units',
      'Delivery Time': '2-7 Days',
      'Coverage': 'Hyderabad & Telangana',
      'Finishing': 'Gloss, Matte, Lamination',
    },
    features: [
      'High-volume offset printing',
      'Digital short-run printing',
      'Flex banners & hoardings',
      'Business cards & stationery',
      'Brochures, flyers & catalogues',
      'Pole boards & backlit signage',
      'Vehicle wraps & graphics',
      'Large-format & wall murals',
    ],
    brochureUrl: null,
  },
  auto: {
    id: 'auto',
    index: 7,
    name: 'Auto Tops & Branding',
    categoryName: 'Transit Media',
    categorySlug: 'auto',
    primaryImage: 'https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=1200&q=80',
    altText: 'Auto Rickshaw Advertising by GMS',
    images: [
      'https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1552084004-5f6bde43b79a?auto=format&fit=crop&w=800&q=80',
    ],
    description:
      'Auto rickshaw advertising is one of the most cost-effective ways to reach every corner of Hyderabad. Our branded auto tops and side panels travel through high-traffic markets, IT corridors, residential colonies, and commercial areas — giving your brand hyperlocal visibility and daily impressions. Perfect for local businesses, retail, FMCG, and event promotions.',
    price: 'Starting ₹1,500/auto/month',
    hasVerifiedPrice: true,
    hasVerifiedSpecs: true,
    specs: {
      'Formats': 'Auto Top, Side & Rear Panels',
      'Coverage': 'Hyderabad & Secunderabad',
      'Min Fleet': '10 Auto Rickshaws',
      'Duration': '1-12 Months',
      'Material': 'Weatherproof Rexine',
      'Route Planning': 'Included',
    },
    features: [
      'Weatherproof Rexine auto tops',
      'High-visibility rear & side panels',
      'Full-fleet branding campaigns',
      'Hyperlocal route targeting',
      'Daily impressions tracking',
      'Full creative design included',
      'Installation & removal service',
      'Real-time fleet GPS tracking',
    ],
    brochureUrl: null,
  },
};

/* ============================================================
   KINETIC WORD-BY-WORD HEADLINE
   ============================================================ */
function KineticWords({ text, inView, delay = 0, wordDelay = 0.06, className = '' }) {
  const words = text.split(' ');
  return (
    <span className={className}>
      {words.map((word, i) => (
        <motion.span
          key={`${word}-${i}`}
          initial={{ opacity: 0, y: 28, rotateX: -25 }}
          animate={inView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
          transition={{ delay: delay + i * wordDelay, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="inline-block mr-[0.2em] origin-bottom"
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
   IMAGE LIGHTBOX
   ============================================================ */
function Lightbox({ image, alt, onClose }) {
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    const esc = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', esc);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', esc);
    };
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-md flex items-center justify-center p-4"
    >
      <button
        type="button"
        onClick={onClose}
        className="absolute top-4 right-4 p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
        aria-label="Close"
      >
        <X className="w-5 h-5" />
      </button>
      <motion.img
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.3 }}
        src={image}
        alt={alt}
        className="max-w-full max-h-[90vh] object-contain rounded-lg"
        onClick={(e) => e.stopPropagation()}
      />
    </motion.div>
  );
}

/* ============================================================
   HERO
   ============================================================ */
function ProductHero({ product, breadcrumbs, seo }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0.3]);

  return (
    <section
      ref={ref}
      className="relative bg-gms-dark-gradient text-white overflow-hidden border-b border-white/10"
    >
      <motion.span
        initial={{ opacity: 0, x: 100 }}
        animate={inView ? { opacity: 0.06, x: 0 } : {}}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute -right-8 -top-10 font-heading font-black text-[220px] sm:text-[300px] lg:text-[380px] leading-none select-none"
        style={{ letterSpacing: '-0.05em' }}
      >
        {String(product.index).padStart(2, '0')}
      </motion.span>

      <motion.div
        initial={{ x: '-120%' }}
        animate={inView ? { x: '0%' } : {}}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
        className="pointer-events-none absolute top-[55%] -left-20 w-[130%] h-20 bg-gradient-to-r from-transparent via-amber-400/15 to-transparent -skew-y-2"
      />

      <div className="absolute -bottom-24 -left-24 w-[420px] h-[420px] rounded-full bg-gold/15 blur-[140px] pointer-events-none" />

      <motion.div style={{ y, opacity }} className="container-luxury relative z-10 py-8 sm:py-12">
        <Breadcrumbs light items={breadcrumbs} />

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.2 }}
          className="flex items-center gap-3 mt-4 mb-4"
        >
          <span className="w-10 h-0.5 bg-amber-400" />
          <Link
            to="/products"
            className="inline-flex items-center gap-1.5 text-[10px] font-heading font-black uppercase tracking-[0.4em] text-amber-300 hover:text-white transition-colors"
          >
            <Layers className="w-3 h-3" />
            {product.categoryName}
          </Link>
        </motion.div>

        <h1 className="font-heading font-black text-white leading-[0.95] tracking-tight max-w-5xl">
          <span className="block text-[2.2rem] sm:text-5xl lg:text-6xl xl:text-7xl">
            <KineticWords text={(seo?.h1 || product.name).toUpperCase()} inView={inView} delay={0.4} wordDelay={0.08} />
          </span>
          <span className="block text-sm sm:text-base mt-3 font-heading font-bold uppercase tracking-[0.3em] text-amber-300/80">
            GMS Verified #{String(product.index).padStart(2, '0')} • Hyderabad
          </span>
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="mt-6 flex flex-wrap items-center gap-2"
        >
          {product.hasVerifiedPrice && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-400/15 border border-amber-400/40 text-amber-300">
              <Sparkles className="w-3.5 h-3.5" />
              <span className="text-[11px] font-heading font-black uppercase tracking-wider">
                {product.price}
              </span>
            </span>
          )}
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/15 text-white/80">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span className="text-[11px] font-heading font-bold uppercase tracking-wider">
              Verified Supplier
            </span>
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/15 text-white/80">
            <Zap className="w-3.5 h-3.5 text-amber-400" />
            <span className="text-[11px] font-heading font-bold uppercase tracking-wider">
              100% On-Time
            </span>
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 1.5, duration: 0.5 }}
          className="mt-6 flex flex-wrap items-center gap-2"
        >
          <Link
            to="/products"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/10 border border-white/15 text-[11px] font-heading font-black uppercase tracking-wider text-white hover:bg-white/20 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to All Services
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
}

/* ============================================================
   GALLERY
   ============================================================ */
function ProductGallery({ product, activeImage, setActiveImage }) {
  const [lightbox, setLightbox] = useState(false);
  const [viewMode, setViewMode] = useState('photos');
  const has3D = useMemo(() => supports3DPreview(product), [product]);

  useEffect(() => {
    setViewMode('photos');
  }, [product?.slug, product?.id]);

  return (
    <>
      <div className="space-y-3">
        {/* Photos vs Interactive 3D Preview & Upload Switcher (only for physical/printable products) */}
        {has3D && (
          <div className="bg-white rounded-xl border border-border p-1.5 grid grid-cols-2 gap-1.5 shadow-sm">
            <button
              type="button"
              onClick={() => setViewMode('photos')}
              className={`inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-xs font-heading font-extrabold uppercase tracking-wider transition-all ${
                viewMode === 'photos'
                  ? 'bg-gms-gradient text-white shadow-sm'
                  : 'text-ink-muted hover:text-ink hover:bg-ivory'
              }`}
            >
              <ImageIcon className="w-3.5 h-3.5" />
              <span>Photos</span>
            </button>

            <button
              type="button"
              onClick={() => setViewMode('3d')}
              className={`inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-xs font-heading font-extrabold uppercase tracking-wider transition-all ${
                viewMode === '3d'
                  ? 'bg-gradient-to-r from-amber-400 to-yellow-500 text-[#0B2545] shadow-sm'
                  : 'text-brand-indigo bg-brand-indigo/5 hover:bg-brand-indigo/10'
              }`}
            >
              <Box className="w-3.5 h-3.5" />
              <span>3D View &amp; Upload</span>
            </button>
          </div>
        )}

        {has3D && viewMode === '3d' ? (
          <Suspense
            fallback={
              <div className="aspect-[4/3] rounded-2xl bg-slate-100 border border-border flex flex-col items-center justify-center gap-2.5">
                <div className="w-8 h-8 border-2 border-gold border-t-transparent rounded-full animate-spin" />
                <p className="text-xs font-heading font-bold text-ink-muted">
                  Loading Interactive 3D Studio...
                </p>
              </div>
            }
          >
            <Product3DPreview product={product} />
          </Suspense>
        ) : (
          <>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative group rounded-2xl overflow-hidden bg-white border border-border shadow-editorial-lg"
            >
          <div className="aspect-[4/3] relative">
            <AnimatePresence mode="wait">
              <motion.img
                key={activeImage}
                src={activeImage || product.primaryImage}
                alt={product.altText}
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0 w-full h-full object-cover"
              />
            </AnimatePresence>
          </div>

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="absolute top-4 left-4 flex items-center gap-2 px-3 py-1.5 rounded-full bg-gradient-to-r from-amber-400 to-yellow-500 text-[#0B2545] shadow-lg"
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span className="text-[10px] font-heading font-black uppercase tracking-wider">
              Verified #{String(product.index).padStart(2, '0')}
            </span>
          </motion.div>

          <button
            type="button"
            onClick={() => setLightbox(true)}
            className="absolute top-4 right-4 p-2.5 rounded-full bg-black/40 backdrop-blur-sm text-white hover:bg-black/60 transition-colors opacity-0 group-hover:opacity-100"
            aria-label="Zoom image"
          >
            <ZoomIn className="w-4 h-4" />
          </button>

          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent p-4">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-heading font-black uppercase tracking-wider text-amber-300">
                {product.categoryName}
              </span>
              <span className="text-[10px] font-heading font-bold text-white/70">
                {product.images?.length || 1} images
              </span>
            </div>
          </div>
        </motion.div>

        {product.images && product.images.length > 1 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="grid grid-cols-5 gap-2"
          >
            {product.images.map((imgUrl, idx) => {
              const isSelected = activeImage === imgUrl;
              return (
                <motion.button
                  key={imgUrl}
                  type="button"
                  onClick={() => setActiveImage(imgUrl)}
                  whileHover={{ y: -3 }}
                  className={`relative aspect-square rounded-xl bg-white border-2 overflow-hidden p-1 transition-all duration-300 ${
                    isSelected
                      ? 'border-amber-400 ring-2 ring-amber-300/40 scale-105'
                      : 'border-border opacity-60 hover:opacity-100'
                  }`}
                  aria-label={`View image ${idx + 1}`}
                >
                  <img
                    src={imgUrl}
                    alt={`${product.name} angle ${idx + 1}`}
                    loading="lazy"
                    className="w-full h-full object-cover rounded-lg"
                  />
                </motion.button>
              );
            })}
          </motion.div>
        )}
          </>
        )}
      </div>

      <AnimatePresence>
        {lightbox && (
          <Lightbox
            image={activeImage || product.primaryImage}
            alt={product.altText}
            onClose={() => setLightbox(false)}
          />
        )}
      </AnimatePresence>
    </>
  );
}

/* ============================================================
   SPECS DASHBOARD
   ============================================================ */
function SpecsDashboard({ product }) {
  const specEntries = Object.entries(product.specs || {});
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });

  if (!product.hasVerifiedSpecs || specEntries.length === 0) return null;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-[#0B2545] via-[#0F5298] to-[#0B2545] p-5 sm:p-6"
    >
      <div className="absolute -top-16 -right-16 w-48 h-48 rounded-full bg-amber-400/20 blur-3xl" />

      <div className="relative">
        <div className="flex items-center gap-2 mb-4">
          <Award className="w-5 h-5 text-amber-400" />
          <h3 className="font-heading font-black text-white text-base sm:text-lg uppercase tracking-wider">
            Verified Specifications
          </h3>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
          {specEntries.map(([key, value], idx) => (
            <motion.div
              key={key}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: idx * 0.06, duration: 0.4 }}
              className="bg-white/5 backdrop-blur-sm rounded-xl p-3 border border-white/10"
            >
              <p className="text-[9px] font-heading font-black uppercase tracking-wider text-sky-300 mb-1">
                {key}
              </p>
              <p className="text-xs sm:text-sm font-heading font-bold text-white leading-tight">
                {value}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

/* ============================================================
   FEATURES
   ============================================================ */
function FeaturesGrid({ product }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });

  if (!product.features || product.features.length === 0) return null;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="bg-white rounded-2xl border border-border p-5 sm:p-6 shadow-editorial"
    >
      <div className="flex items-center gap-2 mb-4">
        <Star className="w-5 h-5 text-gold fill-gold" />
        <h3 className="font-heading font-black text-ink text-base sm:text-lg uppercase tracking-wider">
          Key Highlights
        </h3>
      </div>

      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {product.features.map((feat, idx) => (
          <motion.li
            key={idx}
            initial={{ opacity: 0, x: -10 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: idx * 0.05, duration: 0.4 }}
            className="flex items-start gap-2.5 p-2.5 rounded-lg bg-ivory/60 border border-border/50"
          >
            <span className="shrink-0 w-5 h-5 rounded-full bg-gold/20 flex items-center justify-center mt-0.5">
              <CheckCircle2 className="w-3 h-3 text-gold" />
            </span>
            <span className="text-xs sm:text-sm text-ink font-medium leading-snug">{feat}</span>
          </motion.li>
        ))}
      </ul>
    </motion.div>
  );
}

/* ============================================================
   ACTION ROW
   ============================================================ */
function ActionRow({ product, whatsappUrl }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="grid grid-cols-1 sm:grid-cols-2 gap-3"
    >
      <motion.a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="group relative overflow-hidden flex items-center justify-center gap-2 px-4 py-4 rounded-xl bg-gms-gradient text-white font-heading font-black text-xs uppercase tracking-wider shadow-lg hover:bg-gms-gradient-hover transition-all"
      >
        <MessageCircle className="w-4 h-4 text-amber-300" />
        <span>WhatsApp Enquiry</span>
      </motion.a>

      <motion.a
        href={companyInfo.phoneHref}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="flex items-center justify-center gap-2 px-4 py-4 rounded-xl bg-gradient-to-r from-amber-400 to-yellow-500 text-[#0B2545] font-heading font-black text-xs uppercase tracking-wider shadow-lg hover:shadow-amber-400/40 transition-shadow"
      >
        <PhoneCall className="w-4 h-4" />
        <span>Call {companyInfo.primaryPhone}</span>
      </motion.a>
    </motion.div>
  );
}

/* ============================================================
   DESCRIPTION PANEL
   ============================================================ */
function DescriptionPanel({ product, seo }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="relative bg-white rounded-2xl border border-border p-5 sm:p-6 shadow-editorial"
    >
      <div className="flex items-center gap-2 mb-3">
        <Package className="w-5 h-5 text-brand-indigo" />
        <span className="text-[10px] font-heading font-black uppercase tracking-[0.3em] text-brand-indigo">
          Overview
        </span>
      </div>

      <h2 className="font-heading font-black text-ink text-xl sm:text-2xl leading-tight mb-3">
        {seo?.h2Sections?.[0]?.heading || 'What This Service Delivers'}
      </h2>

      <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
        {seo?.body || product.description}
      </p>

      {product.hasVerifiedPrice && (
        <div className="mt-5 pt-4 border-t border-border flex items-center justify-between">
          <div>
            <span className="text-[10px] font-heading font-black uppercase tracking-wider text-ink-muted block">
              Reference Price
            </span>
            <span className="font-heading font-black text-2xl text-ink">{product.price}</span>
          </div>
        </div>
      )}
    </motion.div>
  );
}

/* ============================================================
   MAIN COMPONENT
   ============================================================ */
export default function ProductDetails() {
  const { slug } = useParams();

  const staticProduct = useMemo(() => {
    // Check custom services first (atl, btl, digital, web, design, printing, auto)
    if (customServicesData[slug]) return customServicesData[slug];
    // Fallback to old products data
    return products.find((p) => p.slug === slug || p.anchor === slug);
  }, [slug]);

  const [dynamicProduct, setDynamicProduct] = useState(null);
  const [dynamicProducts, setDynamicProducts] = useState([]);
  const [loadingDynamic, setLoadingDynamic] = useState(!staticProduct);

  useEffect(() => {
    let mounted = true;
    fetchDynamicProductsApi().then((list) => {
      if (mounted) setDynamicProducts(list);
    });

    if (customServicesData[slug]) {
      setDynamicProduct(null);
      setLoadingDynamic(false);
    } else {
      if (!staticProduct) setLoadingDynamic(true);
      fetchDynamicProductBySlugApi(slug).then((found) => {
        if (!mounted) return;
        setDynamicProduct(
          found ? { ...found, id: found._id || found.slug, index: staticProduct?.index || 1 } : null
        );
        setLoadingDynamic(false);
      });
    }

    return () => {
      mounted = false;
    };
  }, [slug, staticProduct]);

  const product = customServicesData[slug] || dynamicProduct || staticProduct;
  const [activeImage, setActiveImage] = useState('');

  useEffect(() => {
    if (product) {
      setActiveImage(product.primaryImage);
    }
  }, [product]);

  // Related products from same category / superCategory (plus customServices fallback)
  const relatedServices = useMemo(() => {
    if (!product) return [];
    const existingSlugs = new Set(products.map((p) => p.slug));
    const merged = [
      ...products,
      ...dynamicProducts
        .filter((p) => !existingSlugs.has(p.slug))
        .map((p, idx) => ({ ...p, id: p._id || p.slug, index: products.length + idx + 1 }))
    ];
    const sameCat = merged.filter(
      (p) =>
        p.slug !== slug &&
        (p.categorySlug === product.categorySlug || p.superCategory === product.superCategory)
    );
    if (sameCat.length > 0) return sameCat.slice(0, 6);
    return merged.filter((p) => p.slug !== slug).slice(0, 6);
  }, [slug, product, dynamicProducts]);

  if (loadingDynamic) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center bg-ivory">
        <div className="w-8 h-8 border-2 border-gold border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!product) {
    return <Navigate to="/products" replace />;
  }

  const breadcrumbs = [
    { label: 'Home', path: '/' },
    { label: 'Products & Services', path: '/products' },
    { label: product.name, path: `/products/${product.id || product.slug}` }
  ];

  const whatsappUrl = buildWhatsAppLink({
    productName: product.name,
    categoryName: product.categoryName
  });

  const isCustomService = !!customServicesData[slug];
  const seo = seoOverrides[`/products/${product.slug || slug}`] || null;
  const pageSchemas = [];
  if (seo?.extraSchema) {
    pageSchemas.push(seo.extraSchema);
  } else if (!isCustomService) {
    pageSchemas.push(getServiceSchema(product));
  }
  if (seo?.faqs?.length) {
    pageSchemas.push(getFaqSchema(seo.faqs));
  }

  return (
    <>
      <SEOHead
        title={seo?.title || `${product.name} in Hyderabad | ${product.categoryName} | GMS`}
        description={
          seo?.description ||
          `${product.name} in Hyderabad by Global Marketing Solutions (GMS). ${product.description.slice(0, 135)}`
        }
        canonicalPath={`/products/${product.slug || product.id}`}
        ogImage={product.primaryImage}
        breadcrumbs={breadcrumbs}
        extraSchema={pageSchemas.length > 0 ? pageSchemas : undefined}
        keywords={`${product.name}, ${product.categoryName} in Hyderabad, Global Marketing Solutions Hyderabad`}
      />

      <ProductHero product={product} breadcrumbs={breadcrumbs} seo={seo} />

      <section className="py-8 sm:py-12 bg-ivory border-b border-border">
        <div className="container-luxury">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
            {/* LEFT: Gallery */}
            <div className="lg:col-span-5 lg:sticky lg:top-20">
              <ProductGallery
                product={product}
                activeImage={activeImage}
                setActiveImage={setActiveImage}
              />

              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="mt-4 bg-white rounded-xl border border-border p-3 flex items-center justify-between gap-2"
              >
                <div className="flex items-center gap-2 text-[10px] font-heading font-black uppercase tracking-wider text-emerald-600">
                  <ShieldCheck className="w-4 h-4" />
                  IndiaMART TrustSEAL
                </div>
                <div className="text-[10px] font-heading font-bold uppercase tracking-wider text-ink-muted">
                  100% On-Time
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="mt-2 bg-white rounded-xl border border-border p-3 flex items-center gap-2 text-[11px] text-ink-muted"
              >
                <MapPin className="w-3.5 h-3.5 text-gold shrink-0" />
                <span className="truncate">{companyInfo.address.full}</span>
              </motion.div>
            </div>

            {/* RIGHT: Content stack */}
            <div className="lg:col-span-7 space-y-4">
              <DescriptionPanel product={product} seo={seo} />
              <FeaturesGrid product={product} />
              <SpecsDashboard product={product} />
              <ActionRow product={product} whatsappUrl={whatsappUrl} />

              {seo?.h2Sections?.length > 1 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {seo.h2Sections.slice(1).map((sec) => (
                    <div
                      key={sec.heading}
                      className="bg-white rounded-2xl border border-border p-5 shadow-xs"
                    >
                      <h2 className="font-heading font-extrabold text-ink text-base sm:text-lg mb-1.5">
                        {sec.heading}
                      </h2>
                      <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                        {sec.text}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {seo?.faqs?.length > 0 && (
                <div className="bg-white rounded-2xl border border-border p-5 sm:p-6 shadow-xs space-y-3">
                  <h2 className="font-heading font-extrabold text-ink text-lg sm:text-xl">
                    Frequently asked questions
                  </h2>
                  {seo.faqs.map((faq) => (
                    <div key={faq.question} className="pt-2 border-t border-border/60 first:pt-0 first:border-t-0">
                      <h3 className="font-heading text-sm sm:text-base font-bold text-ink mb-1">
                        {faq.question}
                      </h3>
                      <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  ))}
                  {seo.internalLink && (
                    <div className="pt-2">
                      <Link
                        to={seo.internalLink.path}
                        className="inline-flex items-center gap-1.5 text-xs font-heading font-bold text-brand-indigo hover:text-gold transition-colors"
                      >
                        <span>Related: {seo.internalLink.label}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* FULL-WIDTH ENQUIRY */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mt-8 relative bg-white rounded-2xl border border-border p-5 sm:p-8 shadow-editorial overflow-hidden"
          >
            <span className="pointer-events-none absolute -top-6 right-0 font-heading font-black text-[12vw] leading-none text-[#0B2545]/[0.03] select-none whitespace-nowrap">
              ENQUIRE
            </span>

            <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-4 space-y-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-gold/15 text-[10px] font-heading font-black uppercase tracking-wider text-gold">
                  <Sparkles className="w-3 h-3" />
                  Direct Quotation Desk
                </span>
                <h2 className="font-heading font-black text-ink text-xl sm:text-2xl leading-tight">
                  {seo?.ctaLabel || `Enquire About ${product.name}`}
                </h2>
                <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                  Share your quantity, custom dimensions, or Hyderabad campaign duration for
                  immediate factory-direct pricing.
                </p>
              </div>
              <div className="lg:col-span-8">
                <EnquiryForm
                  defaultProduct={product.name}
                  defaultCategory={product.categoryName}
                  compact
                />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* RELATED SERVICES */}
      {relatedServices.length > 0 && (
        <section className="py-10 sm:py-14 bg-white">
          <div className="container-luxury">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
              <div>
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  className="flex items-center gap-3 mb-2"
                >
                  <span className="w-8 h-0.5 bg-gold" />
                  <span className="text-[10px] font-heading font-black uppercase tracking-[0.4em] text-gold">
                    Keep Exploring
                  </span>
                </motion.div>
                <h2 className="font-heading font-black text-ink text-2xl sm:text-3xl leading-tight">
                  Other Services
                </h2>
              </div>
              <Link
                to="/products"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-gms-gradient text-white text-[11px] font-heading font-black uppercase tracking-wider hover:opacity-95 transition-opacity self-start sm:self-auto"
              >
                All Services
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {relatedServices.map((rel, idx) => (
                <motion.div
                  key={rel.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.08, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Link
                    to={`/products/${rel.slug || rel.id}`}
                    className="group block bg-white rounded-xl border border-border overflow-hidden hover:border-gold transition-all shadow-sm hover:shadow-editorial"
                  >
                    <div className="aspect-[16/9] overflow-hidden bg-primary">
                      <img
                        src={rel.primaryImage}
                        alt={rel.name}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-4">
                      <span className="text-[9px] font-heading font-black uppercase tracking-wider text-gold block mb-1">
                        {rel.categoryName}
                      </span>
                      <h3 className="font-heading font-black text-ink text-base group-hover:text-brand-indigo transition-colors">
                        {rel.name}
                      </h3>
                      <p className="text-xs text-ink-muted line-clamp-2 mt-1">
                        {rel.description.slice(0, 80)}...
                      </p>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}