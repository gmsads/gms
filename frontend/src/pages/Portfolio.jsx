import React, { useState, useEffect, useMemo, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, MapPin, Eye, X, MessageSquareQuote, ChevronLeft, ChevronRight } from 'lucide-react';
import { AnimatePresence, motion, useInView, useScroll, useTransform } from 'framer-motion';
import SEOHead from '../components/common/SEOHead';
import { seoOverrides } from '../data/seoOverrides';
import { getFaqSchema } from '../utils/seo';
import Breadcrumbs from '../components/common/Breadcrumbs';
import Button from '../components/common/Button';
import { portfolioCategories, portfolioItems } from '../data/portfolio';
import { useEnquiryModal } from '../hooks/useEnquiryModal';
import { fetchDynamicPortfolioApi } from '../utils/cmsApi';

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

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedItem, setSelectedItem] = useState(null);
  const [slideIndex, setSlideIndex] = useState(0);
  const touchStartXRef = useRef(null);
  const [dynamicItems, setDynamicItems] = useState([]);
  const { openEnquiryModal } = useEnquiryModal();

  const activeSlides = useMemo(() => {
    if (!selectedItem) return [];
    if (Array.isArray(selectedItem.gallery) && selectedItem.gallery.length > 0) {
      return selectedItem.gallery;
    }
    return [{ image: selectedItem.image, caption: selectedItem.title }];
  }, [selectedItem]);

  useEffect(() => {
    setSlideIndex(0);
  }, [selectedItem]);

  useEffect(() => {
    if (!selectedItem) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') setSelectedItem(null);
      if (e.key === 'ArrowRight' && activeSlides.length > 1) {
        setSlideIndex((prev) => (prev + 1) % activeSlides.length);
      }
      if (e.key === 'ArrowLeft' && activeSlides.length > 1) {
        setSlideIndex((prev) => (prev - 1 + activeSlides.length) % activeSlides.length);
      }
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [selectedItem, activeSlides.length]);

  useEffect(() => {
    let mounted = true;
    fetchDynamicPortfolioApi().then((list) => {
      if (mounted) {
        setDynamicItems(list.map((item) => ({ ...item, id: item._id || item.id })));
      }
    });
    return () => {
      mounted = false;
    };
  }, []);

  const heroRef = useRef(null);
  const inViewHero = useInView(heroRef, { once: true, margin: '-60px' });
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start']
  });
  const heroY = useTransform(scrollYProgress, [0, 1], ['0%', '35%']);
  const heroOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.25]);

  const allPortfolioItems = useMemo(() => {
    return [...dynamicItems, ...portfolioItems];
  }, [dynamicItems]);

  const filteredItems = useMemo(() => {
    if (activeCategory === 'all') return allPortfolioItems;
    return allPortfolioItems.filter((item) => item.category === activeCategory);
  }, [activeCategory, allPortfolioItems]);

  return (
    <>
      <SEOHead
        title={seoOverrides['/portfolio'].title}
        description={seoOverrides['/portfolio'].description}
        canonicalPath="/portfolio"
        extraSchema={[seoOverrides['/portfolio'].extraSchema, getFaqSchema(seoOverrides['/portfolio'].faqs)]}
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: 'Our Work', path: '/portfolio' }
        ]}
        keywords="Outdoor Advertising Portfolio Hyderabad, Mobile Van Branding Photos, Auto Rickshaw Advertising Gallery Hyderabad, LED Sign Board Installations Hyderabad"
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
          03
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
              { label: 'Our Work / Portfolio', path: '/portfolio' }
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
              Verified Project Showcase • Hyderabad &amp; Telangana
            </span>
          </motion.div>

          {/* Compact kinetic headline */}
          <h1 className="font-heading font-black text-white leading-tight tracking-tight max-w-4xl text-2xl sm:text-3xl lg:text-[38px]">
            <KineticHeading
              text="Advertising &"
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
                Branding
              </motion.span>
            </span>{' '}
            <KineticHeading
              text="Portfolio"
              inView={inViewHero}
              delay={0.9}
              wordDelay={0.06}
            />
          </h1>

          {/* Body copy + inline stat pills */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={inViewHero ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 1.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="mt-3 max-w-3xl space-y-2.5"
          >
            <p className="text-xs sm:text-sm text-white/85 leading-relaxed">
              Explore completed advertising and branding projects executed by Global Marketing
              Solutions across Hyderabad — covering outdoor campaigns, vehicle branding, signage,
              commercial printing, and web development.
            </p>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => openEnquiryModal('Similar Campaign Enquiry', 'Portfolio')}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-gold-gradient text-[#0B2545] text-xs font-heading font-extrabold uppercase tracking-wider shadow-sm hover:opacity-95 transition-opacity"
              >
                Discuss a similar project
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
              <Link
                to="/services"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white/10 border border-white/25 text-white text-xs font-heading font-bold hover:bg-white/20 transition-colors"
              >
                Services behind the projects
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 pt-1">
              {[
                { v: '5K+', l: 'Executed Campaigns' },
                { v: '10+', l: 'Years' },
                { v: 'Fleet', l: 'Van Media' },
                { v: 'In-House', l: 'Signage Works' },
                { v: '100%', l: 'On-Time Delivery' }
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

          {/* Category Filter Tabs */}
          <div className="mt-5 pt-3.5 border-t border-white/15 flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
            {portfolioCategories.map((cat) => {
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-heading font-bold uppercase tracking-wider whitespace-nowrap border transition-all ${
                    active
                      ? 'bg-gms-gradient text-white border-sky-300/40 shadow-sm scale-105'
                      : 'bg-white/8 text-white/85 border-white/15 hover:border-sky-300/40 hover:text-white'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </motion.div>
      </section>

      {/* Portfolio Grid */}
      <section className="section-padding bg-ivory">
        <div className="container-luxury">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {filteredItems.map((item) => (
              <motion.article
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                key={item.id}
                className="group bg-surface rounded-xl border border-border flex flex-col justify-between overflow-hidden hover:border-gold transition-all shadow-editorial"
              >
                <div>
                  <div
                    className="relative aspect-[16/10] bg-primary overflow-hidden cursor-pointer"
                    onClick={() => setSelectedItem(item)}
                  >
                    <img
                      src={item.image}
                      alt={`${item.title} by Global Marketing Solutions in ${item.location}`}
                      width="600"
                      height="375"
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-primary/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-gms-gradient text-white text-xs font-heading font-bold uppercase tracking-wider shadow-md">
                        <Eye className="w-3.5 h-3.5" />
                        <span>Inspect Visual</span>
                      </span>
                    </div>
                    <span className="absolute top-2.5 left-2.5 rounded-md bg-primary/90 backdrop-blur-sm text-white text-[10px] font-heading font-bold uppercase tracking-wider px-2.5 py-1 border border-white/15">
                      {item.categoryLabel}
                    </span>
                  </div>

                  <div className="p-4 sm:p-5">
                    <div className="flex items-center gap-1 text-xs text-ink-muted mb-1">
                      <MapPin className="w-3.5 h-3.5 text-gold flex-shrink-0" />
                      <span>{item.location}</span>
                    </div>
                    <h2 className="font-heading text-base sm:text-lg font-bold text-ink group-hover:text-brand-indigo transition-colors">
                      {item.title}
                    </h2>
                    <p className="mt-1.5 text-xs sm:text-sm text-ink-muted leading-relaxed line-clamp-2">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="px-4 sm:px-5 pb-4 pt-2.5 border-t border-border/80 flex items-center justify-between gap-3">
                  <Link
                    to={`/products/${item.productSlug}`}
                    className="text-xs font-heading font-bold uppercase tracking-wider text-brand-indigo hover:text-gold inline-flex items-center gap-1"
                  >
                    <span>View Service Specs</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => openEnquiryModal(item.format, item.categoryLabel)}
                    className="text-xs font-heading font-bold uppercase tracking-wider text-gold hover:underline inline-flex items-center gap-1"
                  >
                    <MessageSquareQuote className="w-3.5 h-3.5" />
                    <span>Book Similar</span>
                  </button>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-10 bg-white border-t border-border">
        <div className="container-luxury grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="rounded-xl border border-border bg-ivory p-5">
            <h2 className="font-heading text-base sm:text-lg font-extrabold text-ink mb-1.5">
              Outdoor campaigns
            </h2>
            <p className="text-xs text-ink-muted leading-relaxed">
              Hoardings, sky balloons, canopy tents, and on-ground activations across key Hyderabad localities.
            </p>
          </div>
          <div className="rounded-xl border border-border bg-ivory p-5">
            <h2 className="font-heading text-base sm:text-lg font-extrabold text-ink mb-1.5">
              Vehicle branding
            </h2>
            <p className="text-xs text-ink-muted leading-relaxed">
              Mobile display vans, LED video vans, auto rickshaw hoods, and bus wraps across high-traffic corridors.
            </p>
          </div>
          <div className="rounded-xl border border-border bg-ivory p-5">
            <h2 className="font-heading text-base sm:text-lg font-extrabold text-ink mb-1.5">
              Printing and signage
            </h2>
            <p className="text-xs text-ink-muted leading-relaxed">
              In-house 3D LED acrylic sign boards, No Parking boards, commercial pamphlets, and flyers.
            </p>
          </div>
          <div className="rounded-xl border border-border bg-ivory p-5">
            <h2 className="font-heading text-base sm:text-lg font-extrabold text-ink mb-1.5">
              Project case studies
            </h2>
            <p className="text-xs text-ink-muted leading-relaxed">
              Click any project card above to inspect multi-photo execution galleries by format and locality.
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
              Can I see examples of similar projects?
            </h3>
            <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
              Browse relevant work by industry and advertising format, then ask the team to discuss
              a comparable brief.
            </p>
          </div>
        </div>
      </section>

      {/* Responsive Lightbox Modal for Portfolio Item (Fits Laptop & Mobile Screens Cleanly) */}
      <AnimatePresence>
        {selectedItem && (
          <div
            className="fixed inset-0 z-[100] bg-primary/85 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto"
            onClick={() => setSelectedItem(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.22 }}
              className="relative w-full max-w-xl sm:max-w-2xl max-h-[88dvh] sm:max-h-[86vh] flex flex-col bg-surface rounded-xl sm:rounded-2xl border border-border overflow-hidden shadow-editorial-lg my-auto"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Compact Header */}
              <div className="bg-gms-gradient px-4 py-2.5 sm:px-5 sm:py-3 flex items-center justify-between gap-3 text-white shrink-0">
                <div className="min-w-0">
                  <span className="text-[10px] font-heading font-bold uppercase tracking-widest text-sky-200 block truncate">
                    {selectedItem.categoryLabel} • {selectedItem.location}
                  </span>
                  <h3 className="font-heading text-sm sm:text-base font-extrabold text-white truncate">
                    {selectedItem.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedItem(null)}
                  className="p-1.5 rounded-lg text-white/90 hover:text-white bg-white/10 hover:bg-white/20 transition-colors shrink-0"
                  aria-label="Close preview"
                >
                  <X className="w-4 h-4 sm:w-5 sm:h-5" />
                </button>
              </div>

              {/* Adaptive Multi-Photo Slider Container (Responsive on Mobile, Tablet, Laptop & Desktop) */}
              <div
                className="relative flex-1 min-h-0 bg-neutral-950 p-2 sm:p-3 flex items-center justify-center overflow-hidden select-none"
                onTouchStart={(e) => {
                  touchStartXRef.current = e.touches[0]?.clientX ?? null;
                }}
                onTouchEnd={(e) => {
                  if (touchStartXRef.current === null || activeSlides.length <= 1) return;
                  const delta = (e.changedTouches[0]?.clientX ?? 0) - touchStartXRef.current;
                  if (delta < -40) {
                    setSlideIndex((prev) => (prev + 1) % activeSlides.length);
                  } else if (delta > 40) {
                    setSlideIndex((prev) => (prev - 1 + activeSlides.length) % activeSlides.length);
                  }
                  touchStartXRef.current = null;
                }}
              >
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeSlides[slideIndex]?.image || selectedItem.image}
                    src={activeSlides[slideIndex]?.image || selectedItem.image}
                    alt={activeSlides[slideIndex]?.caption || selectedItem.title}
                    initial={{ opacity: 0, x: 18 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -18 }}
                    transition={{ duration: 0.22 }}
                    className="max-h-[42dvh] sm:max-h-[48vh] w-auto max-w-full object-contain rounded-lg"
                  />
                </AnimatePresence>

                {activeSlides.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setSlideIndex((prev) => (prev - 1 + activeSlides.length) % activeSlides.length)
                      }
                      aria-label="Previous photo"
                      className="absolute left-2 sm:left-3 top-1/2 -translate-y-1/2 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-black/65 hover:bg-amber-400 text-white hover:text-[#0B2545] border border-white/20 flex items-center justify-center transition-colors shadow-lg"
                    >
                      <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setSlideIndex((prev) => (prev + 1) % activeSlides.length)}
                      aria-label="Next photo"
                      className="absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-black/65 hover:bg-amber-400 text-white hover:text-[#0B2545] border border-white/20 flex items-center justify-center transition-colors shadow-lg"
                    >
                      <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
                    </button>

                    <span className="absolute top-2.5 right-2.5 px-2.5 py-1 rounded-full bg-black/70 text-amber-300 text-[10px] font-heading font-black border border-white/15">
                      {slideIndex + 1} / {activeSlides.length}
                    </span>
                  </>
                )}

                {activeSlides[slideIndex]?.caption && (
                  <div className="absolute inset-x-0 bottom-0 px-3 py-2 bg-gradient-to-t from-black/90 via-black/60 to-transparent text-center">
                    <p className="text-[11px] sm:text-xs font-heading font-bold text-white truncate">
                      {activeSlides[slideIndex].caption}
                    </p>
                  </div>
                )}
              </div>

              {/* Scrollable Thumbnail Strip for Multi-Photo Projects */}
              {activeSlides.length > 1 && (
                <div className="bg-neutral-900 px-3 py-2 border-t border-white/10 flex items-center gap-2 overflow-x-auto no-scrollbar shrink-0">
                  {activeSlides.map((slide, idx) => (
                    <button
                      key={`${slide.image}-${idx}`}
                      type="button"
                      onClick={() => setSlideIndex(idx)}
                      className={`relative shrink-0 w-12 h-9 sm:w-14 sm:h-10 rounded-md overflow-hidden border-2 transition-all ${
                        idx === slideIndex
                          ? 'border-amber-400 scale-105 opacity-100'
                          : 'border-transparent opacity-55 hover:opacity-90'
                      }`}
                      aria-label={`View photo ${idx + 1}`}
                    >
                      <img
                        src={slide.image}
                        alt={slide.caption || `Slide ${idx + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}

              {/* Compact Responsive Footer */}
              <div className="px-4 py-3 sm:px-5 sm:py-3.5 bg-surface border-t border-border flex flex-col sm:flex-row sm:items-center justify-between gap-3 shrink-0">
                <p className="text-xs text-ink-muted leading-snug line-clamp-2 sm:max-w-md">
                  {selectedItem.description}
                </p>
                <div className="grid grid-cols-2 sm:flex items-center gap-2 w-full sm:w-auto shrink-0">
                  <Button
                    to={`/products/${selectedItem.productSlug}`}
                    variant="outlineDark"
                    size="sm"
                    className="w-full sm:w-auto justify-center"
                  >
                    Service Details
                  </Button>
                  <Button
                    onClick={() => {
                      const fmt = selectedItem.format;
                      const cat = selectedItem.categoryLabel;
                      setSelectedItem(null);
                      openEnquiryModal(fmt, cat);
                    }}
                    variant="gold"
                    size="sm"
                    className="w-full sm:w-auto justify-center"
                  >
                    Enquire Now
                  </Button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
