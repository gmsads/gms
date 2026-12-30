import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  Star,
  MapPin,
  ShieldCheck,
  ThumbsUp,
  ArrowUpRight,
  Quote
} from 'lucide-react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import SEOHead from '../components/common/SEOHead';
import { seoOverrides } from '../data/seoOverrides';
import { getFaqSchema } from '../utils/seo';
import Breadcrumbs from '../components/common/Breadcrumbs';
import Button from '../components/common/Button';
import { ratingSummary, testimonials } from '../data/testimonials';
import { useEnquiryModal } from '../hooks/useEnquiryModal';

/* ============================================================
   STAR ROW
   ============================================================ */
function StarRow({ rating, size = 'sm' }) {
  const dim = size === 'lg' ? 'w-4 h-4' : size === 'md' ? 'w-3.5 h-3.5' : 'w-3 h-3';
  return (
    <span className="inline-flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          className={`${dim} ${i <= rating ? 'fill-gold text-gold' : 'text-border'}`}
        />
      ))}
    </span>
  );
}

/* ============================================================
   FILM STRIP REVIEW — one review per "frame" with sprocket holes
   ============================================================ */
function FilmFrame({ review, index, side = 'left' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="relative"
    >
      {/* Left or right frame */}
      <div className={`grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-16 items-center ${side === 'right' ? 'lg:flex-row-reverse' : ''}`}>
        {/* Frame content */}
        <div className={`${side === 'right' ? 'lg:order-2' : 'lg:order-1'}`}>
          <div className="relative bg-surface border-2 border-border rounded-lg overflow-hidden shadow-editorial">
            {/* Top sprocket row */}
            <div className="flex items-center justify-between gap-1 px-3 py-1.5 bg-ink/5 border-b border-border">
              {[...Array(8)].map((_, i) => (
                <span key={i} className="w-2 h-2 rounded-sm bg-ink/20" />
              ))}
            </div>

            {/* Frame content */}
            <div className="p-5 sm:p-7 relative">
              {/* Frame number watermark */}
              <span className="absolute -top-2 -right-2 font-heading font-black text-[100px] leading-none text-ink/[0.04] select-none pointer-events-none">
                {String(index + 1).padStart(2, '0')}
              </span>

              {/* Rating + date */}
              <div className="flex items-center justify-between gap-2 mb-3 relative">
                <StarRow rating={review.rating_stars} size="md" />
                <span className="text-[10px] font-heading font-bold text-ink-muted uppercase tracking-wider">
                  {review.date}
                </span>
              </div>

              {/* Product chip */}
              {review.product && (
                <div className="mb-3">
                  <span className="inline-flex items-center px-2 py-0.5 rounded bg-ivory border border-border text-[9px] font-heading font-black uppercase tracking-wider text-brand-indigo">
                    {review.product}
                  </span>
                </div>
              )}

              {/* Comment */}
              <p className="relative text-sm sm:text-base text-ink leading-relaxed">
                {review.comment
                  ? `"${review.comment}"`
                  : `Verified ${review.rating_stars}-star experience with ${review.product || 'our services'}.`}
              </p>

              {/* Thumbs up */}
              {review.thumbs_up && review.thumbs_up.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mt-3">
                  {review.thumbs_up.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center gap-1 text-[9px] font-heading font-black uppercase tracking-wider text-gold"
                    >
                      <ThumbsUp className="w-2.5 h-2.5" />
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              {/* Footer — author */}
              <div className="mt-4 pt-3 border-t border-border flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <div className="w-8 h-8 rounded-full bg-gms-gradient text-white flex items-center justify-center font-heading font-black text-[10px] shrink-0">
                    {review.name.charAt(0).toUpperCase()}
                  </div>
                  <div className="min-w-0">
                    <p className="font-heading font-black text-ink text-xs truncate">
                      {review.name}
                    </p>
                    <p className="text-[9px] text-ink-muted flex items-center gap-0.5 truncate">
                      <MapPin className="w-2.5 h-2.5 text-gold shrink-0" />
                      {review.location}
                    </p>
                  </div>
                </div>
                <span className="shrink-0 inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-emerald-50 border border-emerald-200 text-[8px] font-heading font-black uppercase tracking-wider text-emerald-700">
                  <ShieldCheck className="w-2 h-2" />
                  Verified
                </span>
              </div>
            </div>

            {/* Bottom sprocket row */}
            <div className="flex items-center justify-between gap-1 px-3 py-1.5 bg-ink/5 border-t border-border">
              {[...Array(8)].map((_, i) => (
                <span key={i} className="w-2 h-2 rounded-sm bg-ink/20" />
              ))}
            </div>
          </div>
        </div>

        {/* Companion side — either decorative metadata or empty */}
        <div className={`${side === 'right' ? 'lg:order-1' : 'lg:order-2'} lg:py-6`}>
          {side === 'left' ? (
            <div className="text-left lg:text-right lg:pr-6 space-y-2">
              <div className="flex items-center gap-2 lg:justify-end">
                <span className="text-[9px] font-heading font-black uppercase tracking-[0.35em] text-gold">
                  Frame {String(index + 1).padStart(2, '0')}
                </span>
                <span className="w-6 h-px bg-gold" />
              </div>
              <p className="font-heading font-black text-2xl sm:text-3xl text-ink leading-tight max-w-xs lg:ml-auto">
                "{review.name.split(' ')[0]}'s Story"
              </p>
              <p className="text-[10px] font-heading font-bold uppercase tracking-wider text-ink-muted">
                {review.product || 'General Client'}
              </p>
            </div>
          ) : (
            <div className="text-left lg:pl-6 space-y-2">
              <div className="flex items-center gap-2">
                <span className="w-6 h-px bg-gold" />
                <span className="text-[9px] font-heading font-black uppercase tracking-[0.35em] text-gold">
                  Frame {String(index + 1).padStart(2, '0')}
                </span>
              </div>
              <p className="font-heading font-black text-2xl sm:text-3xl text-ink leading-tight max-w-xs">
                "{review.name.split(' ')[0]}'s Story"
              </p>
              <p className="text-[10px] font-heading font-bold uppercase tracking-wider text-ink-muted">
                {review.product || 'General Client'}
              </p>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}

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
   MAIN PAGE
   ============================================================ */
export default function Testimonials() {
  const { openEnquiryModal } = useEnquiryModal();

  // Only positive reviews
  const positiveReviews = testimonials.filter((r) => r.rating_stars >= 4);

  const heroRef = useRef(null);
  const inViewHero = useInView(heroRef, { once: true, margin: '-60px' });
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start']
  });
  const heroY = useTransform(heroScroll, [0, 1], ['0%', '35%']);
  const heroOpacity = useTransform(heroScroll, [0, 1], [1, 0.25]);

  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end']
  });
  const progressHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <>
      <SEOHead
        title={seoOverrides['/testimonials'].title}
        description={seoOverrides['/testimonials'].description}
        canonicalPath="/testimonials"
        extraSchema={[seoOverrides['/testimonials'].extraSchema, getFaqSchema(seoOverrides['/testimonials'].faqs)]}
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: 'Testimonials', path: '/testimonials' }
        ]}
        keywords="Global Marketing Solutions Reviews, GMS Hyderabad Testimonials, Mobile Van Advertising Reviews Hyderabad, Printing Services Reviews Hyderabad"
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
          04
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
              { label: 'Testimonials', path: '/testimonials' }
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
              IndiaMART TrustSEAL Verified • Client Track Record
            </span>
          </motion.div>

          {/* Compact kinetic headline */}
          <h1 className="font-heading font-black text-white leading-tight tracking-tight max-w-4xl text-2xl sm:text-3xl lg:text-[38px]">
            <KineticHeading
              text="Client Reviews &"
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
                Testimonials
              </motion.span>
            </span>
          </h1>

          {/* Body copy + inline stat pills + TrustSEAL badge */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={inViewHero ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 1.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="mt-3 max-w-3xl space-y-2.5"
          >
            <p className="text-xs sm:text-sm text-white/85 leading-relaxed">
              Read customer feedback on advertising, signage, and printing projects executed by
              Global Marketing Solutions in Hyderabad, with verified review dates and service
              context.
            </p>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => openEnquiryModal()}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-gold-gradient text-[#0B2545] text-xs font-heading font-extrabold uppercase tracking-wider shadow-sm hover:opacity-95 transition-opacity"
              >
                Request a project consultation
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
              <Link
                to="/portfolio"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white/10 border border-white/25 text-white text-xs font-heading font-bold hover:bg-white/20 transition-colors"
              >
                See actual campaign work
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold-gradient text-[#0B2545] font-heading font-black text-xs shadow-gold-glow">
                <span>★ {ratingSummary.overallRating} / {ratingSummary.maxRating}</span>
                <span className="text-[9px] font-bold uppercase tracking-wider opacity-85">({ratingSummary.totalReviews} Reviews)</span>
              </div>

              {[
                { v: '100%', l: 'Satisfaction' },
                { v: '10+', l: 'Years' },
                { v: '100%', l: 'On-Time' }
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

      {/* FILM STRIP — reviews as scenes on a vertical timeline */}
      <section className="bg-ivory py-12 sm:py-16 relative" ref={containerRef}>
        <div className="container-luxury relative">
          {/* Central timeline line */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px bg-border -translate-x-1/2">
            <motion.div
              style={{ height: progressHeight }}
              className="w-full bg-gradient-to-b from-gold via-amber-400 to-transparent"
            />
          </div>

          {/* Reviews as film frames */}
          <div className="space-y-12 sm:space-y-16 lg:space-y-24">
            {positiveReviews.map((review, idx) => (
              <FilmFrame
                key={review.id}
                review={review}
                index={idx}
                side={idx % 2 === 0 ? 'left' : 'right'}
              />
            ))}
          </div>

          {/* End frame */}
          <div className="relative mt-16 flex items-center justify-center">
            <div className="relative px-6 py-3 rounded-full bg-surface border border-border shadow-sm">
              <span className="text-[10px] font-heading font-black uppercase tracking-[0.4em] text-ink-muted">
                End of Reel · {positiveReviews.length} Frames
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* H2 Overview & FAQ */}
      <section className="py-10 bg-white border-t border-border">
        <div className="container-luxury grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="rounded-xl border border-border bg-ivory p-5">
            <h2 className="font-heading text-base sm:text-lg font-extrabold text-ink mb-1.5">
              Verified feedback
            </h2>
            <p className="text-xs text-ink-muted leading-relaxed">
              Authentic written reviews across mobile van advertising, 3D LED signage, auto branding, and commercial printing.
            </p>
          </div>
          <div className="rounded-xl border border-border bg-ivory p-5">
            <h2 className="font-heading text-base sm:text-lg font-extrabold text-ink mb-1.5">
              Review sources
            </h2>
            <p className="text-xs text-ink-muted leading-relaxed">
              Each published review displays the client name, city, service category, and date from IndiaMART TrustSEAL and direct client feedback.
            </p>
          </div>
          <div className="rounded-xl border border-border bg-ivory p-5">
            <h2 className="font-heading text-base sm:text-lg font-extrabold text-ink mb-1.5">
              Case studies
            </h2>
            <p className="text-xs text-ink-muted leading-relaxed">
              <Link to="/portfolio" className="text-brand-indigo font-bold hover:underline">
                See actual campaign work
              </Link>{' '}
              executed across Hyderabad and Telangana.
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
              Where are the reviews sourced?
            </h3>
            <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
              Published customer reviews are sourced from verified IndiaMART TrustSEAL profiles and
              direct client feedback, showing the review date and service context.
            </p>
          </div>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="bg-gms-dark-gradient text-white py-10 sm:py-14 border-t border-white/10">
        <div className="container-luxury flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="max-w-xl">
            <div className="flex items-center gap-2 mb-2">
              <span className="w-8 h-px bg-amber-400" />
              <span className="text-[10px] font-heading font-black uppercase tracking-[0.4em] text-amber-400">
                Add Your Frame
              </span>
            </div>
            <h3 className="font-heading font-black text-white text-xl sm:text-2xl leading-tight">
              Ready to be in the next reel?
            </h3>
            <p className="text-xs sm:text-sm text-white/60 mt-1.5 max-w-md leading-relaxed">
              Reach out to Global Marketing Solutions in L. B. Nagar, Hyderabad to start your
              campaign.
            </p>
          </div>
          <Button onClick={() => openEnquiryModal()} variant="gold" icon={ArrowUpRight}>
            Request a project consultation
          </Button>
        </div>
      </section>
    </>
  );
}