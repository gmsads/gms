import React, { useState, useEffect, useMemo, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Clock, ArrowRight, Search } from 'lucide-react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import SEOHead from '../components/common/SEOHead';
import { seoOverrides } from '../data/seoOverrides';
import { getFaqSchema } from '../utils/seo';
import Breadcrumbs from '../components/common/Breadcrumbs';
import { blogCategories, fetchBlogsFromApi } from '../data/blogs';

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
   CINEMA REVEAL — section wrapper that detects viewport entry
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

/* ============================================================
   CINEMA LINE — single animated block with blur-to-sharp reveal
   Same choreography used across the site.
   ============================================================ */
function CinemaLine({
  children,
  inView,
  delay = 0,
  y = 22,
  blur = true,
  className = ''
}) {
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

/* ============================================================
   BLOG CARD — reveals individually with stagger
   ============================================================ */
function BlogCard({ post, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.7,
        delay: Math.min(index * 0.08, 0.6),
        ease: [0.22, 1, 0.36, 1]
      }}
      className="bg-surface rounded-xl border border-border overflow-hidden shadow-editorial card-hover-lift flex flex-col justify-between group"
    >
      <div>
        <Link
          to={`/blog/${post.slug}`}
          className="block relative aspect-[16/10] bg-primary overflow-hidden"
        >
          <img
            src={post.image}
            alt={post.title}
            width="600"
            height="375"
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <span className="absolute top-3 left-3 px-2.5 py-1 rounded bg-gold-gradient text-[#0B2545] text-[10px] font-heading font-extrabold uppercase tracking-wider shadow-sm">
            {post.category}
          </span>
        </Link>

        <div className="p-5 space-y-2.5">
          <div className="flex items-center justify-between text-[11px] text-ink-muted font-medium">
            <span className="inline-flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-gold" />
              {post.date}
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-brand-indigo" />
              {post.readTime}
            </span>
          </div>

          <Link to={`/blog/${post.slug}`} className="block">
            <h2 className="font-heading text-base sm:text-lg font-extrabold text-ink group-hover:text-brand-indigo transition-colors line-clamp-2">
              {post.title}
            </h2>
          </Link>

          <p className="text-xs sm:text-sm text-ink-muted leading-relaxed line-clamp-3">
            {post.excerpt}
          </p>
        </div>
      </div>

      <div className="px-5 pb-4 pt-3 border-t border-border flex items-center justify-between gap-2">
        <Link
          to={`/blog/${post.slug}`}
          className="inline-flex items-center gap-1.5 text-xs font-heading font-extrabold uppercase tracking-wider text-brand-indigo hover:text-gold transition-colors"
        >
          <span>Read Full Article</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </motion.article>
  );
}

export default function Blog() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('All Posts');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    let isMounted = true;
    setLoading(true);
    fetchBlogsFromApi()
      .then((data) => {
        if (isMounted) {
          setBlogs(Array.isArray(data) ? data : []);
          setLoading(false);
        }
      })
      .catch(() => {
        if (isMounted) {
          setBlogs([]);
          setLoading(false);
        }
      });

    return () => {
      isMounted = false;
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

  const filteredBlogs = useMemo(() => {
    return blogs.filter((post) => {
      const matchesCategory =
        activeCategory === 'All Posts' || post.category === activeCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        (post.tags && post.tags.some((t) => t.toLowerCase().includes(q)));
      return matchesCategory && matchesSearch;
    });
  }, [blogs, activeCategory, searchQuery]);

  return (
    <>
      <SEOHead
        title={seoOverrides['/blog'].title}
        description={seoOverrides['/blog'].description}
        canonicalPath="/blog"
        extraSchema={[seoOverrides['/blog'].extraSchema, getFaqSchema(seoOverrides['/blog'].faqs)]}
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: 'Blog', path: '/blog' }
        ]}
        keywords="Advertising Blog Hyderabad, Outdoor Advertising Tips, LED Sign Board Guide Hyderabad, Mobile Van Campaign Ideas, Global Marketing Solutions Blog"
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
          06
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
              { label: 'Blog', path: '/blog' }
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
              Insights &amp; Strategy • Advertising Agency Hyderabad
            </span>
          </motion.div>

          {/* Compact kinetic headline */}
          <h1 className="font-heading font-black text-white leading-tight tracking-tight max-w-4xl text-2xl sm:text-3xl lg:text-[38px]">
            <KineticHeading
              text="Advertising, Branding &"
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
                Printing
              </motion.span>
            </span>{' '}
            <KineticHeading
              text="Guides"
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
              Use our practical guides to compare advertising formats, prepare artwork and plan
              neighbourhood campaigns across Hyderabad.
            </p>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <a
                href="#blog-articles"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-gold-gradient text-[#0B2545] text-xs font-heading font-extrabold uppercase tracking-wider shadow-sm hover:opacity-95 transition-opacity"
              >
                Explore campaign guides
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
              <Link
                to="/products/mobile-van-branding-service"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white/10 border border-white/25 text-white text-xs font-heading font-bold hover:bg-white/20 transition-colors"
              >
                Mobile van advertising guide destination
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 pt-1">
              {[
                { v: 'Expert', l: 'Campaign Guides' },
                { v: 'Transit', l: 'Route Strategies' },
                { v: '3D Signage', l: 'Durability Tips' },
                { v: '100%', l: 'On-Time Insights' }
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

      {/* ============================================================
          MAIN — filter bar then card grid, each revealing in sequence
          ============================================================ */}
      <section className="section-padding bg-ivory">
        <div className="container-luxury">
          {/* FILTER BAR */}
          <CinemaReveal>
            {(inView) => (
              <CinemaLine inView={inView} delay={0.1} y={24} className="mb-7">
                <div className="bg-surface rounded-xl border border-border p-4 shadow-sm flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {blogCategories.map((cat) => {
                      const active = activeCategory === cat;
                      return (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => setActiveCategory(cat)}
                          className={`px-3.5 py-2 rounded-lg text-xs font-heading font-bold transition-all ${
                            active
                              ? 'bg-gms-gradient text-white shadow-sm'
                              : 'bg-ivory text-ink hover:border-gold border border-border'
                          }`}
                        >
                          {cat}
                        </button>
                      );
                    })}
                  </div>

                  <div className="relative w-full lg:w-72">
                    <Search className="w-4 h-4 text-ink-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="search"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search blog articles..."
                      className="w-full pl-9 pr-3.5 py-2 rounded-lg text-xs sm:text-sm bg-ivory border border-border text-ink placeholder-ink-muted focus:outline-none focus:border-brand-indigo"
                    />
                  </div>
                </div>
              </CinemaLine>
            )}
          </CinemaReveal>

          {/* BLOG CARDS GRID */}
          {loading ? (
            <div className="bg-surface rounded-xl border border-border p-12 flex flex-col items-center justify-center gap-3">
              <div className="w-8 h-8 border-2 border-gold border-t-transparent rounded-full animate-spin" />
              <p className="text-xs sm:text-sm text-ink-muted font-heading font-semibold">
                Loading blog articles...
              </p>
            </div>
          ) : blogs.length === 0 ? (
            <div className="bg-surface rounded-xl border border-border p-10 text-center space-y-2">
              <p className="font-heading text-base font-bold text-ink">
                No blog articles published yet.
              </p>
              <p className="text-xs sm:text-sm text-ink-muted max-w-md mx-auto">
                New insights, campaign guides, and updates from Global Marketing Solutions will appear here once published.
              </p>
            </div>
          ) : filteredBlogs.length === 0 ? (
            <div className="bg-surface rounded-xl border border-border p-10 text-center space-y-3">
              <p className="font-heading text-base font-bold text-ink">
                No blog articles matched your filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveCategory('All Posts');
                  setSearchQuery('');
                }}
                className="px-4 py-2 rounded-lg text-xs font-heading font-bold uppercase tracking-wider bg-gms-gradient text-white"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div id="blog-articles" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
              {filteredBlogs.map((post, idx) => (
                <BlogCard key={post._id || post.slug} post={post} index={idx} />
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="py-10 bg-white border-t border-border">
        <div className="container-luxury grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="rounded-xl border border-border bg-ivory p-5">
            <h2 className="font-heading text-base sm:text-lg font-extrabold text-ink mb-1.5">
              Campaign planning guides
            </h2>
            <p className="text-xs text-ink-muted leading-relaxed">
              Step-by-step planning insights for ATL, BTL, mobile van roadshows, and hyperlocal Hyderabad promotions.
            </p>
          </div>
          <div className="rounded-xl border border-border bg-ivory p-5">
            <h2 className="font-heading text-base sm:text-lg font-extrabold text-ink mb-1.5">
              Format comparisons
            </h2>
            <p className="text-xs text-ink-muted leading-relaxed">
              Compare outdoor hoardings, transit branding, LED sign boards, and canopy activations to choose the right mix.
            </p>
          </div>
          <div className="rounded-xl border border-border bg-ivory p-5">
            <h2 className="font-heading text-base sm:text-lg font-extrabold text-ink mb-1.5">
              Printing guides
            </h2>
            <p className="text-xs text-ink-muted leading-relaxed">
              Practical tips on artwork preparation, paper weights, and finishes for flyers, brochures, and pamphlets.
            </p>
          </div>
          <div className="rounded-xl border border-border bg-ivory p-5">
            <h2 className="font-heading text-base sm:text-lg font-extrabold text-ink mb-1.5">
              Case studies
            </h2>
            <p className="text-xs text-ink-muted leading-relaxed">
              Real examples and campaign takeaways from Global Marketing Solutions executions across Hyderabad.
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
              What will I learn from GMS guides?
            </h3>
            <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
              Learn how to choose a format, specify a brief and evaluate campaign execution for
              local advertising projects.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}