import React, { useRef, useState, useEffect } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { motion, useInView, useScroll, useTransform, useSpring } from 'framer-motion';
import {
  Calendar,
  Clock,
  User,
  ArrowLeft,
  ArrowUpRight,
  PhoneCall,
  Tag,
  MessageCircle,
  BookOpen,
  Share2,
  Sparkles
} from 'lucide-react';
import SEOHead from '../components/common/SEOHead';
import Breadcrumbs from '../components/common/Breadcrumbs';
import Button from '../components/common/Button';
import { fetchBlogBySlugFromApi, fetchBlogsFromApi } from '../data/blogs';
import { companyInfo } from '../data/company';
import { useEnquiryModal } from '../hooks/useEnquiryModal';
import { buildWhatsAppLink } from '../utils/enquiry';

/* ============================================================
   READING PROGRESS BAR
   ============================================================ */
function ReadingProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[3px] bg-gms-gradient origin-left z-[60] shadow-sm"
    />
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

/* ============================================================
   ARTICLE PARAGRAPH
   ============================================================ */
function ArticleParagraph({ paragraph, index, isFirst }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const hasNewlines = paragraph.includes('\n');

  if (hasNewlines) {
    return (
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 20, filter: 'blur(4px)' }}
        animate={inView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
        transition={{ duration: 0.8, delay: Math.min(index * 0.08, 0.5), ease: [0.22, 1, 0.36, 1] }}
        className="space-y-3 mb-5"
      >
        {paragraph.split('\n').map((line, lineIdx) => {
          const isBullet = line.trim().startsWith('•');
          const trimmed = line.replace(/^•\s*/, '').trim();
          if (!trimmed) return null;
          if (isBullet) {
            return (
              <div key={lineIdx} className="flex items-start gap-3 pl-1">
                <span className="w-1.5 h-1.5 rounded-full bg-gold mt-2.5 flex-shrink-0" />
                <span className="whitespace-pre-line">{trimmed}</span>
              </div>
            );
          }
          return (
            <p key={lineIdx} className="whitespace-pre-line">
              {line}
            </p>
          );
        })}
      </motion.div>
    );
  }

  return (
    <motion.p
      ref={ref}
      initial={{ opacity: 0, y: 20, filter: 'blur(4px)' }}
      animate={inView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
      transition={{ duration: 0.8, delay: Math.min(index * 0.08, 0.5), ease: [0.22, 1, 0.36, 1] }}
      className={`whitespace-pre-line mb-5 ${isFirst ? 'first-letter:font-heading first-letter:font-extrabold first-letter:text-[56px] first-letter:leading-[0.85] first-letter:text-brand-indigo first-letter:float-left first-letter:mr-2 first-letter:mt-1' : ''}`}
    >
      {paragraph}
    </motion.p>
  );
}

/* ============================================================
   MAIN COMPONENT
   ============================================================ */
export default function BlogPost() {
  const { slug } = useParams();
  const { openEnquiryModal } = useEnquiryModal();
  const [post, setPost] = useState(null);
  const [relatedPosts, setRelatedPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    let isMounted = true;
    setLoading(true);
    setNotFound(false);

    Promise.all([fetchBlogBySlugFromApi(slug), fetchBlogsFromApi()])
      .then(([data, allBlogs]) => {
        if (!isMounted) return;
        if (data) {
          setPost(data);
          const others = (Array.isArray(allBlogs) ? allBlogs : [])
            .filter((b) => b.slug !== data.slug)
            .slice(0, 3);
          setRelatedPosts(others);
        } else {
          setPost(null);
          setNotFound(true);
        }
        setLoading(false);
      })
      .catch(() => {
        if (!isMounted) return;
        setPost(null);
        setNotFound(true);
        setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [slug]);

  if (notFound || (!loading && !post)) {
    return <Navigate to="/blog" replace />;
  }

  if (loading || !post) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center bg-ivory">
        <div className="w-8 h-8 border-2 border-gold border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const breadcrumbs = [
    { label: 'Home', path: '/' },
    { label: 'Blog', path: '/blog' },
    { label: post.title, path: `/blog/${post.slug}` }
  ];

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    image: post.image,
    author: {
      '@type': 'Organization',
      name: post.author || companyInfo.name
    },
    publisher: {
      '@type': 'Organization',
      name: companyInfo.name,
      logo: {
        '@type': 'ImageObject',
        url: `${companyInfo.canonicalBase}${companyInfo.logo.primary}`
      }
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${companyInfo.canonicalBase}/blog/${post.slug}`
    }
  };

  const contentArray = Array.isArray(post.content) ? post.content : [post.content];

  return (
    <>
      <SEOHead
        title={`${post.title} | GMS Blog`}
        description={post.excerpt}
        canonicalPath={`/blog/${post.slug}`}
        ogImage={post.image}
        ogType="article"
        breadcrumbs={breadcrumbs}
        extraSchema={articleSchema}
        keywords={(post.tags || []).join(', ')}
      />

      <ReadingProgress />

      {/* HEADER SECTION */}
      <section className="bg-gms-dark-gradient text-white py-7 sm:py-10 border-b border-white/10">
        <div className="container-luxury">
          <Breadcrumbs light items={breadcrumbs} />

          <div className="mt-4 flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-3xl space-y-2.5">
              <span className="inline-block px-2.5 py-1 rounded bg-gold-gradient text-[#0B2545] text-[10px] font-heading font-extrabold uppercase tracking-wider">
                {post.category}
              </span>
              <h1 className="font-heading-h1 font-extrabold text-white">{post.title}</h1>
              <div className="flex flex-wrap items-center gap-4 text-xs text-white/80 pt-1">
                <span className="inline-flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-sky-300" />
                  {post.author}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-sky-300" />
                  {post.date}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-sky-300" />
                  {post.readTime}
                </span>
              </div>
            </div>

            <Link
              to="/blog"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white/10 border border-white/15 text-xs font-heading font-bold uppercase tracking-wider text-white hover:bg-white/20 transition-colors self-start md:self-auto flex-shrink-0"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>All Blog Posts</span>
            </Link>
          </div>
        </div>
      </section>

      {/* MAIN CONTENT SECTION */}
      <section className="section-padding bg-ivory border-b border-border">
        <div className="container-luxury">
          {/* FIX: Using standard flex/grid with explicit width to prevent collapse */}
          <div className="flex flex-col lg:flex-row gap-7 items-start">
            
            {/* ARTICLE COLUMN */}
            <article className="w-full lg:w-[65%] bg-surface rounded-xl border border-border overflow-hidden shadow-editorial">
              <div className="aspect-[16/9] w-full bg-primary overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-5 sm:p-8">
                <p className="text-sm sm:text-base font-heading font-bold text-brand-indigo bg-ivory p-4 rounded-xl border-l-4 border-gold leading-relaxed mb-6">
                  {post.excerpt}
                </p>

                <div className="text-sm sm:text-base text-ink leading-relaxed">
                  {contentArray.map((paragraph, idx) => (
                    <ArticleParagraph
                      key={idx}
                      paragraph={paragraph}
                      index={idx}
                      isFirst={idx === 0}
                    />
                  ))}
                </div>

                {/* TAGS */}
                {post.tags && post.tags.length > 0 && (
                  <div className="pt-4 mt-8 border-t border-border flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1 text-xs font-heading font-bold text-brand-indigo">
                      <Tag className="w-3.5 h-3.5 text-gold" />
                      Tags:
                    </span>
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-md bg-ivory border border-border text-xs font-medium text-ink-muted hover:border-gold hover:text-gold transition-colors cursor-default"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </article>

            {/* SIDEBAR COLUMN */}
            <aside className="w-full lg:w-[35%] space-y-5">
              
              {/* CAMPAIGN BOX */}
              <div className="bg-gms-dark-gradient text-white rounded-xl p-5 sm:p-6 border border-amber-300/35 shadow-editorial space-y-4">
                <span className="text-[11px] font-heading font-bold uppercase tracking-[0.18em] text-sky-300 block">
                  Plan Your Campaign
                </span>
                <h2 className="font-heading text-lg sm:text-xl font-extrabold text-white">
                  Need Branding, Signage or Printing in Hyderabad?
                </h2>
                <p className="text-xs sm:text-sm text-white/85 leading-relaxed">
                  Talk directly with our L. B. Nagar fabrication and campaign desk for custom
                  quotations and 100% on-time delivery.
                </p>

                <div className="space-y-2.5 pt-1">
                  <Button
                    onClick={() => openEnquiryModal({ productService: post.category })}
                    variant="yellowGold"
                    icon={ArrowUpRight}
                    className="w-full"
                  >
                    Get a Free Quote
                  </Button>
                  <a
                    href={buildWhatsAppLink({
                      customMessage: `Hello GMS, I read your blog "${post.title}" on globalmarketingsolutions.in and would like a quote.`
                    })}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-xs font-heading font-bold uppercase tracking-wider bg-white/10 text-white border border-white/20 hover:bg-white/20 transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 text-sky-300" />
                    <span>WhatsApp: {companyInfo.primaryPhone}</span>
                  </a>
                  <a
                    href={companyInfo.phoneHref}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-xs font-heading font-bold uppercase tracking-wider bg-white/10 text-white border border-white/20 hover:bg-white/20 transition-colors"
                  >
                    <PhoneCall className="w-4 h-4 text-sky-300" />
                    <span>Call {companyInfo.phoneInternational}</span>
                  </a>
                </div>
              </div>

              {/* RELATED POSTS */}
              {relatedPosts.length > 0 && (
                <div className="bg-surface rounded-xl border border-border p-5 shadow-editorial space-y-3.5">
                  <h3 className="text-xs font-heading font-extrabold uppercase tracking-[0.16em] text-brand-indigo border-b border-border pb-2.5">
                    More Blog Articles
                  </h3>
                  <div className="space-y-3">
                    {relatedPosts.map((rel) => (
                      <Link
                        key={rel._id || rel.slug}
                        to={`/blog/${rel.slug}`}
                        className="flex items-start gap-3 group"
                      >
                        <img
                          src={rel.image}
                          alt={rel.title}
                          width="80"
                          height="60"
                          loading="lazy"
                          className="w-20 h-14 rounded-lg object-cover flex-shrink-0 border border-border"
                        />
                        <div>
                          <span className="text-[10px] font-heading font-bold uppercase tracking-wider text-gold block">
                            {rel.category}
                          </span>
                          <h4 className="font-heading text-xs font-bold text-ink group-hover:text-brand-indigo line-clamp-2">
                            {rel.title}
                          </h4>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
              
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}