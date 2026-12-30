import React, { useState, useEffect, useMemo, useRef } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useInView } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Sparkles,
  Truck,
  Megaphone,
  Layers,
  Building2,
  ShieldCheck,
  Printer,
  FileText,
  Tv,
  ArrowRight,
  ArrowUpRight,
  Quote,
  Star,
  X,
  CheckCircle2
} from 'lucide-react';
import SEOHead from '../components/common/SEOHead';
import { seoOverrides } from '../data/seoOverrides';
import { getFaqSchema } from '../utils/seo';
import { companyInfo } from '../data/company';
import { products } from '../data/products';
import { categories } from '../data/categories';
import { testimonials } from '../data/testimonials';
import { getAllBlogs } from '../data/blogs';
import { useEnquiryModal } from '../hooks/useEnquiryModal';

// Hero subtitle slides — 100% related to Global Marketing Solutions (GMS)
const heroSubtitles = [
  'Mobile Van Advertising, LED Video Vans & Transit Branding in Hyderabad',
  '3D LED Acrylic Sign Boards, Backlit Signage & Weatherproof No Parking Boards',
  'Outdoor Hoardings, Sky Balloons, Canopy Tents & Commercial Printing Services'
];

/* ============================================================
   CINEMATIC MOTION HELPERS (Scroll-Triggered Blur-to-Crisp Reveal)
   ============================================================ */
const EASE_CINEMA = [0.22, 1, 0.36, 1];

function CinemaReveal({ children, once = true, margin = '-70px', className = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once, margin });
  return (
    <div ref={ref} className={className}>
      {typeof children === 'function' ? children(inView) : children}
    </div>
  );
}

function CinemaLine({ children, inView, delay = 0, y = 24, blur = true, className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y, filter: blur ? 'blur(6px)' : 'blur(0px)' }}
      animate={
        inView
          ? { opacity: 1, y: 0, filter: 'blur(0px)' }
          : { opacity: 0, y, filter: blur ? 'blur(6px)' : 'blur(0px)' }
      }
      transition={{ duration: 0.72, delay, ease: EASE_CINEMA }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// "Browse Media by Genre" — Exact Media Ant 7-Column Flat Tile Grid
// Shows our exact GMS product names and opens their dedicated Product Details page (/products/:slug) when clicked!
const gmsProductGenres = [
  {
    label: 'Flyers Printing',
    icon: Printer,
    path: '/products/flyers-printing-service'
  },
  {
    label: 'Brochure Printing',
    icon: FileText,
    path: '/products/brochure-printing-service'
  },
  {
    label: 'Pamphlet Printing',
    icon: Printer,
    path: '/products/pamphlet-printing-service'
  },
  {
    label: 'Mobile Van Branding',
    icon: Truck,
    path: '/products/mobile-van-branding-service'
  },
  {
    label: 'LED Video Vans',
    icon: Tv,
    path: '/products/led-video-vans-rental-service'
  },
  {
    label: 'Auto Rickshaw Ads',
    icon: Megaphone,
    path: '/products/targeted-auto-rickshaw-advertising-service'
  },
  {
    label: 'Auto Hood Branding',
    icon: Megaphone,
    path: '/products/auto-hood-advertising'
  },
  {
    label: 'Bus Advertising',
    icon: Truck,
    path: '/products/bus-advertising-service'
  },
  {
    label: '3D Acrylic Sign Board',
    icon: Layers,
    path: '/products/led-letter-acrylic-sign-board'
  },
  {
    label: 'LED Sign Board',
    icon: Sparkles,
    path: '/products/led-sign-board'
  },
  {
    label: 'No Parking Board',
    icon: ShieldCheck,
    path: '/products/durable-no-parking-sign-board'
  },
  {
    label: 'Outdoor Hoardings',
    icon: Building2,
    path: '/products/outdoor-advertising-service'
  },
  {
    label: 'Sky Balloons',
    icon: Sparkles,
    path: '/products/promotional-sky-balloon'
  },
  {
    label: 'Canopy Tents',
    icon: Building2,
    path: '/products/promotional-canopy-tent'
  }
];

// Top GMS Products & Services (verified slugs from src/data/products.js)
const topProductSlugs = [
  'led-video-vans-rental-service',
  'night-visibility-mobile-van-advertisement-service',
  'led-letter-acrylic-sign-board',
  'targeted-auto-rickshaw-advertising-service',
  'outdoor-advertising-service',
  'promotional-sky-balloon',
  'promotional-canopy-tent',
  'flyers-printing-service',
  'durable-no-parking-sign-board'
];

// Featured Signage, Transit & Print Solutions (verified slugs from src/data/products.js)
const featuredProductSlugsList = [
  'led-sign-board',
  'led-backlit-signs',
  'bus-advertising-service',
  'auto-hood-advertising',
  'brochure-printing-service',
  'pamphlet-printing-service',
  'roll-up-standee',
  'national-news-paper-advertising-service',
  'fm-advertisements-service'
];

// Case Studies linked directly to GMS product details pages
const caseStudiesList = [
  {
    id: 'cs-1',
    title: 'How LED Video Vans & Night-Visibility Mobile Vans Drove 3X Showroom Walk-Ins in Hyderabad',
    image:
      'https://5.imimg.com/data5/SELLER/Default/2025/7/527755794/AY/HF/HF/49690461/led-video-van-rental-1000x1000.jpg',
    link: '/products/led-video-vans-rental-service'
  },
  {
    id: 'cs-2',
    title: 'Transforming Storefront Visibility Day & Night with 3D LED Letter Acrylic Sign Boards',
    image:
      'https://5.imimg.com/data5/SELLER/Default/2023/4/298458561/IG/RO/TI/49690461/led-acrylic-letter-sign-board-1000x1000.jpeg',
    link: '/products/led-letter-acrylic-sign-board'
  },
  {
    id: 'cs-3',
    title: 'Executing High-Impact Outdoor Hoardings, Sky Balloons & Canopy Tents for Brand Launches',
    image:
      'https://5.imimg.com/data5/SELLER/Default/2025/7/528562432/FE/RT/AY/49690461/outdoor-advertising-service-1000x1000.jpg',
    link: '/products/outdoor-advertising-service'
  },
  {
    id: 'cs-4',
    title: 'City-Wide Auto Rickshaw & Bus Branding Campaigns Across Busy Hyderabad Junctions',
    image:
      'https://5.imimg.com/data5/SELLER/Default/2025/7/528567385/II/XF/IC/49690461/auto-rickshaw-advertising-service-1000x1000.jpg',
    link: '/products/targeted-auto-rickshaw-advertising-service'
  },
  {
    id: 'cs-5',
    title: 'High-Volume Brochure, Flyer & Weatherproof No Parking Board Production for Local Brands',
    image:
      'https://5.imimg.com/data5/SELLER/Default/2025/7/528525173/IH/HG/GD/49690461/brochure-printing-service-1000x1000.jpg',
    link: '/products/brochure-printing-service'
  },
  {
    id: 'cs-6',
    title: 'Promotional Sky Balloon & Canopy Tent Activations for Grand Openings in Telangana',
    image:
      'https://5.imimg.com/data5/SELLER/Default/2023/3/296566475/OX/QC/OV/49690461/sky-balloon-advertising-service-1000x1000.jpg',
    link: '/products/promotional-sky-balloon'
  }
];

const clientBrands = [
  {
    id: 'swiggy',
    name: 'Swiggy',
    sector: 'Food Delivery',
    logoText: 'Swiggy',
    image: '/images/clients/Swiggy/slogo.jpeg',
    gallery: [
      { image: '/images/clients/Swiggy/smobilevan.jpeg', caption: 'Swiggy Mobile Van Advertising Campaign' },
      { image: '/images/clients/Swiggy/scanopytent.jpeg', caption: 'Swiggy Promotional Canopy Tent' },
      { image: '/images/clients/Swiggy/shoding.jpeg', caption: 'Swiggy Outdoor Hoarding' },
      { image: '/images/clients/Swiggy/sletterboard.jpeg', caption: 'Swiggy 3D LED Letter Board' },
      { image: '/images/clients/Swiggy/snpb.jpeg', caption: 'Swiggy No Parking Sign Boards' },
      { image: '/images/clients/Swiggy/spromotion.jpeg', caption: 'Swiggy On-Ground Activation' },
      { image: '/images/clients/Swiggy/strycycle.jpeg', caption: 'Swiggy Tricycle Advertising' },
      { image: '/images/clients/Swiggy/stshirt.jpeg', caption: 'Swiggy Branded Promotional T-Shirts' }
    ]
  },
  {
    id: 'bigbasket',
    name: 'BigBasket',
    sector: 'Quick Commerce',
    logoText: 'BB',
    image: '/images/clients/Bigbasket/blogo.jpeg',
    gallery: [
      { image: '/images/clients/Bigbasket/bautotop.jpeg', caption: 'BigBasket Auto Top Branding' },
      { image: '/images/clients/Bigbasket/bnewspaper.jpeg', caption: 'BigBasket Newspaper Print Campaign' },
      { image: '/images/clients/Bigbasket/bnpb.jpeg', caption: 'BigBasket No Parking Sign Boards' },
      { image: '/images/clients/Bigbasket/bpamphlet.jpeg', caption: 'BigBasket Pamphlet Distribution' }
    ]
  },
  {
    id: 'indriya',
    name: 'Indriya Jewellery',
    sector: 'Jewellery',
    logoText: 'Indriya',
    image: '/images/clients/Indriya/ilogo.jpeg',
    gallery: [
      { image: '/images/clients/Indriya/imobilevan.jpeg', caption: 'Indriya Mobile Van Roadshow Campaign' },
      { image: '/images/clients/Indriya/ipamphlet.jpeg', caption: 'Indriya Pamphlet & Print Campaign' }
    ]
  },
  {
    id: 'jiva',
    name: 'Jiva',
    sector: 'Healthcare & Wellness',
    logoText: 'Jiva',
    image: '/images/clients/Jiva/jlogo.jpeg',
    gallery: [
      { image: '/images/clients/Jiva/jmobilevan.jpeg', caption: 'Jiva Mobile Van Campaign' }
    ]
  },
  {
    id: 'awasa',
    name: 'Awasa',
    sector: 'Real Estate & Living',
    logoText: 'Awasa',
    image: '/images/clients/Awasa/alogo.jpg',
    gallery: [
      { image: '/images/clients/Awasa/a1.png', caption: 'Awasa Branding Execution 1' },
      { image: '/images/clients/Awasa/a2.png', caption: 'Awasa Branding Execution 2' },
      { image: '/images/clients/Awasa/a3.png', caption: 'Awasa Branding Execution 3' },
      { image: '/images/clients/Awasa/a4.png', caption: 'Awasa Branding Execution 4' },
      { image: '/images/clients/Awasa/a5.png', caption: 'Awasa Branding Execution 5' }
    ]
  },
  {
    id: 'laadly',
    name: 'Laadly',
    sector: 'Education & Lifestyle',
    logoText: 'Laadly',
    image: '/images/clients/Laadly/llogo.jpg',
    gallery: [
      { image: '/images/clients/Laadly/l1.png', caption: 'Laadly Campaign Showcase 1' },
      { image: '/images/clients/Laadly/l2.png', caption: 'Laadly Campaign Showcase 2' },
      { image: '/images/clients/Laadly/l3.png', caption: 'Laadly Campaign Showcase 3' },
      { image: '/images/clients/Laadly/l4.png', caption: 'Laadly Campaign Showcase 4' },
      { image: '/images/clients/Laadly/l5.png', caption: 'Laadly Campaign Showcase 5' }
    ]
  },
  {
    id: 'sri-sitara',
    name: 'Sri Sitara Collections',
    sector: 'Retail & Fashion',
    logoText: 'SSC',
    image: '/images/clients/SriSitaraCollections/ssclogo.jpeg',
    gallery: [
      { image: '/images/clients/SriSitaraCollections/Ledsignboard.jpeg', caption: 'Sri Sitara LED Sign Board' },
      { image: '/images/clients/SriSitaraCollections/pamphlet.jpeg', caption: 'Sri Sitara Pamphlet Printing' },
      { image: '/images/clients/SriSitaraCollections/photobhoot.jpeg', caption: 'Sri Sitara Event Photo Booth' },
      { image: '/images/clients/SriSitaraCollections/Trycycle.jpeg', caption: 'Sri Sitara Tricycle Branding' }
    ]
  },
  {
    id: 'teakit',
    name: 'Teakit',
    sector: 'Food & Beverages',
    logoText: 'Teakit',
    image: '/images/clients/Teakit/teakitlogo.jpg',
    gallery: [
      { image: '/images/clients/Teakit/1.png', caption: 'Teakit Branding Execution 1' },
      { image: '/images/clients/Teakit/2.png', caption: 'Teakit Branding Execution 2' },
      { image: '/images/clients/Teakit/3.png', caption: 'Teakit Branding Execution 3' },
      { image: '/images/clients/Teakit/4.png', caption: 'Teakit Branding Execution 4' }
    ]
  },
  {
    id: 'kubera',
    name: 'Kubera',
    sector: 'Real Estate & Retail',
    logoText: 'Kubera',
    image: '/images/clients/Kubera/MobileVan.jpeg',
    gallery: [
      { image: '/images/clients/Kubera/MobileVan.jpeg', caption: 'Kubera Mobile Van Advertising' },
      { image: '/images/clients/Kubera/AutoTop.jpeg', caption: 'Kubera Auto Top Branding' },
      { image: '/images/clients/Kubera/FlexBanner.jpeg', caption: 'Kubera Outdoor Flex Banner' },
      { image: '/images/clients/Kubera/RollUpStand.jpeg', caption: 'Kubera Roll-Up Standee' },
      { image: '/images/clients/Kubera/SkyBalloon.jpeg', caption: 'Kubera Promotional Sky Balloon' },
      { image: '/images/clients/Kubera/TryCycle.jpeg', caption: 'Kubera Tricycle Advertising' }
    ]
  },
  {
    id: 'roop-sagar',
    name: 'Roop Sagar',
    sector: 'Retail',
    logoText: 'Roop',
    image: '/images/clients/RoopSagar/rmobile.jpeg',
    gallery: [
      { image: '/images/clients/RoopSagar/rmobile.jpeg', caption: 'Roop Sagar Mobile Van Campaign' },
      { image: '/images/clients/RoopSagar/rpoleboards.jpeg', caption: 'Roop Sagar Pole Boards' },
      { image: '/images/clients/RoopSagar/rnpb.jpeg', caption: 'Roop Sagar No Parking Sign Boards' },
      { image: '/images/clients/RoopSagar/rpamphlet.jpeg', caption: 'Roop Sagar Pamphlet Printing' },
      { image: '/images/clients/RoopSagar/rtrycycle.jpeg', caption: 'Roop Sagar Tricycle Branding' },
      { image: '/images/clients/RoopSagar/rtshirt.jpeg', caption: 'Roop Sagar Promotional T-Shirts' }
    ]
  },
  {
    id: 'vayago',
    name: 'Vayago',
    sector: 'Mobility & Retail',
    logoText: 'Vayago',
    image: '/images/clients/Vayago/vmobilevan.jpg',
    gallery: [
      { image: '/images/clients/Vayago/vmobilevan.jpg', caption: 'Vayago Mobile Van Advertising' },
      { image: '/images/clients/Vayago/vpamphletd.jpg', caption: 'Vayago Pamphlet Distribution' },
      { image: '/images/clients/Vayago/vtshirt.jpg', caption: 'Vayago Branded T-Shirts' }
    ]
  },
  {
    id: 'eurokids',
    name: 'Euro Kids',
    sector: 'Education',
    logoText: 'Euro',
    image: '/images/clients/Educational/eurokids.jpeg',
    gallery: [
      { image: '/images/clients/Educational/eurokids.jpeg', caption: 'Euro Kids Pre-School Branding' }
    ]
  },
  {
    id: 'hellokids',
    name: 'Hello Kids',
    sector: 'Education',
    logoText: 'HK',
    image: '/images/clients/Educational/hellokids.jpeg',
    gallery: [
      { image: '/images/clients/Educational/hellokids.jpeg', caption: 'Hello Kids Admission Campaign' }
    ]
  },
  {
    id: 'iris-florets',
    name: 'Iris Florets',
    sector: 'Education',
    logoText: 'Iris',
    image: '/images/clients/Educational/iris.jpeg',
    gallery: [
      { image: '/images/clients/Educational/iris.jpeg', caption: 'Iris Florets School Branding' }
    ]
  },
  {
    id: 'kangaroo-kids',
    name: 'Kangaroo Kids',
    sector: 'Education',
    logoText: 'KK',
    image: '/images/clients/Educational/kangaroo.jpeg',
    gallery: [
      { image: '/images/clients/Educational/kangaroo.jpeg', caption: 'Kangaroo Kids Branding' }
    ]
  },
  {
    id: 'maple-bear',
    name: 'Maple Bear',
    sector: 'Education',
    logoText: 'MB',
    image: '/images/clients/Educational/maplebear.jpeg',
    gallery: [
      { image: '/images/clients/Educational/maplebear.jpeg', caption: 'Maple Bear Canadian Pre-School' }
    ]
  },
  {
    id: 'global-art',
    name: 'Global Art',
    sector: 'Education',
    logoText: 'GA',
    image: '/images/clients/Educational/globalart.jpeg',
    gallery: [
      { image: '/images/clients/Educational/globalart.jpeg', caption: 'Global Art Branding' }
    ]
  },
  {
    id: 'london-kids',
    name: 'London Kids',
    sector: 'Education',
    logoText: 'LK',
    image: '/images/clients/Educational/london.jpeg',
    gallery: [
      { image: '/images/clients/Educational/london.jpeg', caption: 'London Kids Pre-School' }
    ]
  },
  {
    id: 'ankuram',
    name: 'Ankuram',
    sector: 'Education',
    logoText: 'ANK',
    image: '/images/clients/Educational/ankuram.jpeg',
    gallery: [
      { image: '/images/clients/Educational/ankuram.jpeg', caption: 'Ankuram School Branding' }
    ]
  },
  {
    id: 'little-orchid',
    name: 'Little Orchid',
    sector: 'Education',
    logoText: 'LO',
    image: '/images/clients/Educational/littleorchaid.jpeg',
    gallery: [
      { image: '/images/clients/Educational/littleorchaid.jpeg', caption: 'Little Orchid Pre-School' }
    ]
  },
  {
    id: 'bjp',
    name: 'BJP Campaigns',
    sector: 'Political Campaigns',
    logoText: 'BJP',
    image: '/images/clients/Politics/bjplogo.png',
    gallery: [
      { image: '/images/clients/Politics/bjp.jpeg', caption: 'BJP Political Election Campaign' }
    ]
  },
  {
    id: 'congress',
    name: 'INC Campaigns',
    sector: 'Political Campaigns',
    logoText: 'INC',
    image: '/images/clients/Politics/congresslogo.png',
    gallery: [
      { image: '/images/clients/Politics/congress.jpeg', caption: 'INC Political Campaign 1' },
      { image: '/images/clients/Politics/congrss1.jpeg', caption: 'INC Political Campaign 2' }
    ]
  },
  {
    id: 'brs',
    name: 'BRS Campaigns',
    sector: 'Political Campaigns',
    logoText: 'BRS',
    image: '/images/clients/Politics/brslogo.jpeg',
    gallery: [
      { image: '/images/clients/Politics/trs.jpeg', caption: 'BRS Political Election Campaign' }
    ]
  },
  {
    id: 'tdp',
    name: 'TDP Campaigns',
    sector: 'Political Campaigns',
    logoText: 'TDP',
    image: '/images/clients/Politics/tdplogo.jpeg',
    gallery: [
      { image: '/images/clients/Politics/tdp.jpeg', caption: 'TDP Political Campaign 1' },
      { image: '/images/clients/Politics/tdp1.jpeg', caption: 'TDP Political Campaign 2' },
      { image: '/images/clients/Politics/tdp2.jpeg', caption: 'TDP Political Campaign 3' }
    ]
  }
];

const gmsFaqs = [
  {
    question: 'What services does GMS offer?',
    answer:
      'GMS offers outdoor and transit advertising, signage and printing solutions. Contact our team to discuss an integrated campaign.'
  },
  {
    question: 'Why should brands choose Global Marketing Solutions?',
    answer:
      'With 10+ years of experience and 5K+ happy customers, GMS is your 1-stop advertising and manufacturing partner in Hyderabad. We operate our own in-house signage and print fabrication unit in L. B. Nagar, ensuring factory-direct pricing and 100% on-time delivery.'
  },
  {
    question: 'How can I view product details and specifications?',
    answer:
      'Click on any product tile under "Browse Media by Genre" or "Top Booked Products & Services" above to open its dedicated Product Details page with photos, specifications, pricing, and instant quotation.'
  },
  {
    question: 'How do I book a campaign or order sign boards from GMS?',
    answer:
      'Click "Get a Quote" on any product page or call our L. B. Nagar headquarters directly at +91 99853 30008 / +91 99853 30004. Our team will share customized route plans, artwork proofs, and immediate quotations.'
  }
];

function GalleryModal({ client, onClose }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const touchStartX = useRef(null);
  const gallery = client?.gallery || [];

  useEffect(() => {
    if (!client) return;
    setActiveIndex(0);
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && gallery.length > 1) {
        setActiveIndex((prev) => (prev + 1) % gallery.length);
      }
      if (e.key === 'ArrowLeft' && gallery.length > 1) {
        setActiveIndex((prev) => (prev - 1 + gallery.length) % gallery.length);
      }
    };
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [client, onClose, gallery.length]);

  if (!client) return null;
  const active = gallery[activeIndex] || gallery[0];

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] bg-black/85 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.98 }}
          className="relative w-full max-w-xl sm:max-w-2xl max-h-[90dvh] sm:max-h-[86vh] flex flex-col bg-[#0B2545] rounded-xl sm:rounded-2xl border border-amber-300/40 shadow-2xl overflow-hidden my-auto"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center justify-between px-4 py-2.5 sm:py-3 border-b border-white/10 shrink-0">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="inline-flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-gold-gradient text-[#0B2545] font-heading font-extrabold text-xs shrink-0">
                {client.logoText}
              </span>
              <div className="min-w-0">
                <span className="text-[10px] font-heading font-extrabold uppercase tracking-widest text-amber-300 block truncate">
                  {client.sector}
                </span>
                <h3 className="font-heading text-sm sm:text-base font-extrabold text-white truncate">
                  {client.name} — GMS Execution
                </h3>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white shrink-0"
              aria-label="Close gallery"
            >
              <X className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
          </div>

          <div
            className="relative flex-1 min-h-0 bg-black p-2 sm:p-3 flex items-center justify-center overflow-hidden select-none"
            onTouchStart={(e) => {
              touchStartX.current = e.touches[0]?.clientX ?? null;
            }}
            onTouchEnd={(e) => {
              if (touchStartX.current === null || gallery.length <= 1) return;
              const delta = (e.changedTouches[0]?.clientX ?? 0) - touchStartX.current;
              if (delta < -40) {
                setActiveIndex((prev) => (prev + 1) % gallery.length);
              } else if (delta > 40) {
                setActiveIndex((prev) => (prev - 1 + gallery.length) % gallery.length);
              }
              touchStartX.current = null;
            }}
          >
            <AnimatePresence mode="wait">
              <motion.img
                key={active.image}
                src={active.image}
                alt={active.caption}
                initial={{ opacity: 0, x: 18 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -18 }}
                transition={{ duration: 0.22 }}
                className="max-h-[46dvh] sm:max-h-[54vh] w-auto max-w-full object-contain rounded-lg"
              />
            </AnimatePresence>

            {gallery.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((prev) => (prev - 1 + gallery.length) % gallery.length)
                  }
                  aria-label="Previous photo"
                  className="absolute left-2 sm:left-3 top-1/2 -translate-y-1/2 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-black/65 hover:bg-amber-400 text-white hover:text-[#0B2545] border border-white/20 flex items-center justify-center transition-colors shadow-lg"
                >
                  <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveIndex((prev) => (prev + 1) % gallery.length)}
                  aria-label="Next photo"
                  className="absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-black/65 hover:bg-amber-400 text-white hover:text-[#0B2545] border border-white/20 flex items-center justify-center transition-colors shadow-lg"
                >
                  <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
                </button>

                <span className="absolute top-2.5 right-2.5 px-2.5 py-1 rounded-full bg-black/70 text-amber-300 text-[10px] font-heading font-black border border-white/15">
                  {activeIndex + 1} / {gallery.length}
                </span>
              </>
            )}

            <div className="absolute inset-x-0 bottom-0 p-2.5 sm:p-3.5 bg-gradient-to-t from-black/90 via-black/60 to-transparent text-center">
              <p className="text-xs sm:text-sm font-heading font-bold text-white truncate">
                {active.caption}
              </p>
            </div>
          </div>

          {gallery.length > 1 && (
            <div className="bg-[#081b34] px-3 py-2 border-t border-white/10 flex items-center gap-2 overflow-x-auto no-scrollbar shrink-0">
              {gallery.map((item, idx) => (
                <button
                  key={`${item.image}-${idx}`}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`View photo ${idx + 1}`}
                  className={`relative shrink-0 w-12 h-9 sm:w-14 sm:h-10 rounded-md overflow-hidden border-2 transition-all ${
                    idx === activeIndex
                      ? 'border-amber-400 scale-105 opacity-100'
                      : 'border-transparent opacity-55 hover:opacity-90'
                  }`}
                >
                  <img
                    src={item.image}
                    alt={item.caption}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

export default function Home() {
  const { openEnquiryModal } = useEnquiryModal();

  const [heroSlide, setHeroSlide] = useState(0);
  const [topSpendOffset, setTopSpendOffset] = useState(0);
  const [latestOffset, setLatestOffset] = useState(0);
  const [testimonialOffset, setTestimonialOffset] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);
  const [activeClient, setActiveClient] = useState(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setHeroSlide((s) => (s + 1) % heroSubtitles.length);
    }, 3500);
    return () => clearInterval(timer);
  }, []);

  const topMediaSpends = useMemo(
    () => topProductSlugs.map((slug) => products.find((p) => p.slug === slug)).filter(Boolean),
    []
  );

  const featuredAdditions = useMemo(
    () =>
      featuredProductSlugsList
        .map((slug) => products.find((p) => p.slug === slug))
        .filter(Boolean),
    []
  );

  const clientReviews = testimonials.filter((r) => r.rating_stars >= 4);

  return (
    <div className="bg-white">
      <SEOHead
        title={seoOverrides['/'].title}
        description={seoOverrides['/'].description}
        canonicalPath="/"
        extraSchema={[seoOverrides['/'].extraSchema, getFaqSchema(seoOverrides['/'].faqs)]}
        keywords="Advertising Agency in Hyderabad, Branding Printing and Signage Services Hyderabad, Mobile Van Advertising Hyderabad, Auto Rickshaw Advertising Hyderabad, LED Sign Boards Hyderabad, Global Marketing Solutions"
      />

      {/* =====================================================================
          1. HERO BANNER WITH DIAGONAL CLIP-PATH & 3 GMS CORE SERVICE CARDS
          Clicking Branding / Signage / Printing opens dedicated product pages!
          ===================================================================== */}
      <div className="relative flex w-full flex-row flex-wrap items-center bg-gms-dark-gradient [clip-path:polygon(0_0,100%_0,100%_90%,0_100%)] py-10 sm:py-14 lg:py-16 max-[961px]:py-8 overflow-hidden">
        {/* Diagonal Gold Stripe Pattern */}
        <div
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage:
              'repeating-linear-gradient(135deg, rgba(251,191,36,0.5) 0px, rgba(251,191,36,0.5) 1px, transparent 1px, transparent 48px)'
          }}
        />

        {/* Ambient Cinematic Floating Spotlights */}
        <motion.div
          animate={{ x: [0, 35, 0], y: [0, -20, 0], scale: [1, 1.12, 1] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute -top-24 -left-24 w-80 h-80 rounded-full bg-amber-400/15 blur-3xl"
        />
        <motion.div
          animate={{ x: [0, -30, 0], y: [0, 25, 0], scale: [1, 1.15, 1] }}
          transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute -bottom-24 right-10 w-96 h-96 rounded-full bg-sky-400/15 blur-3xl"
        />

        <div className="container-luxury relative z-10 flex flex-row flex-wrap items-center justify-between">
          {/* Left Column (5/12 on desktop): GMS Headline + Rotating Service Subtitles */}
          <div className="w-full text-white lg:w-5/12 pr-0 lg:pr-6 mb-6 lg:mb-0">
            <motion.span
              initial={{ opacity: 0, y: 16, filter: 'blur(6px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.65, delay: 0.05, ease: EASE_CINEMA }}
              className="inline-block px-3 py-1 rounded-full bg-white/10 border border-amber-300/40 text-amber-300 text-[11px] font-heading font-extrabold uppercase tracking-widest mb-2.5"
            >
              10+ Years • 5K+ Happy Customers • 100% On-Time
            </motion.span>

            <motion.h1
              initial={{ opacity: 1, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EASE_CINEMA }}
              className="mb-2 font-heading font-extrabold text-white text-[26px] leading-[32px] sm:text-[36px] sm:leading-[42px] lg:text-[40px] lg:leading-[48px]"
            >
              Advertising, Branding, Printing &amp; Events in Hyderabad
            </motion.h1>

            <p className="mb-2 font-heading text-xs sm:text-sm font-bold uppercase tracking-wider text-amber-300">
              Make Your Brand Impossible to Ignore
            </p>

            <p className="mb-3 text-xs sm:text-sm text-white/90 leading-relaxed">
              GMS brings outdoor advertising, branding, signage and printing into one Hyderabad-based enquiry. Tell us your business goal, location, campaign dates and budget so our team can recommend a suitable mix.
            </p>

            <div className="flex flex-wrap items-center gap-2.5 mb-3">
              <button
                type="button"
                onClick={() => openEnquiryModal({ productName: 'Integrated Advertising Campaign' })}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-gold-gradient text-[#0B2545] text-xs font-heading font-extrabold uppercase tracking-wider shadow-sm hover:opacity-95 transition-opacity"
              >
                Get campaign proposal
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
              <Link
                to="/services"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white/10 border border-white/25 text-white text-xs font-heading font-bold hover:bg-white/20 transition-colors"
              >
                Explore advertising services
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.32, ease: EASE_CINEMA }}
              className="overflow-hidden"
            >
              <div className="min-h-[48px] sm:min-h-[54px] flex items-center">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={heroSlide}
                    initial={{ opacity: 0, y: 14, filter: 'blur(4px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    exit={{ opacity: 0, y: -14, filter: 'blur(4px)' }}
                    transition={{ duration: 0.45, ease: EASE_CINEMA }}
                    className="text-[15px] sm:text-[18px] font-medium text-white/95 leading-snug"
                  >
                    {heroSubtitles[heroSlide]}
                  </motion.p>
                </AnimatePresence>
              </div>

              {/* Slider Arrows + Dots */}
              <div className="flex items-center mt-2">
                <button
                  type="button"
                  onClick={() =>
                    setHeroSlide((s) => (s - 1 + heroSubtitles.length) % heroSubtitles.length)
                  }
                  aria-label="Previous slide"
                  className="pr-4 text-white hover:text-amber-300 transition-colors hidden sm:inline-flex"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>

                {heroSubtitles.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setHeroSlide(idx)}
                    aria-label={`Slide ${idx + 1}`}
                    className="inline-flex items-center justify-center min-w-[32px] min-h-[36px] px-1"
                  >
                    <span
                      className={`block h-[11px] rounded-full transition-all duration-300 ${
                        heroSlide === idx
                          ? 'w-6 bg-amber-300 border border-amber-300'
                          : 'w-[11px] border border-white bg-transparent'
                      }`}
                    />
                  </button>
                ))}

                <button
                  type="button"
                  onClick={() => setHeroSlide((s) => (s + 1) % heroSubtitles.length)}
                  aria-label="Next slide"
                  className="pl-4 text-white hover:text-amber-300 transition-colors hidden sm:inline-flex"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </motion.div>
          </div>

          {/* Right Column (7/12 on desktop): 3 White Rounded-24px Cards opening dedicated product details pages */}
          <div className="w-full lg:w-7/12">
            <div className="flex flex-row -mx-1 sm:-mx-1.5">
              {/* Card 1: Branding -> Opens Mobile Van Branding Service page */}
              <motion.div
                initial={{ opacity: 0, y: 32, scale: 0.94, filter: 'blur(6px)' }}
                animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
                transition={{ duration: 0.7, delay: 0.22, ease: EASE_CINEMA }}
                whileHover={{ y: -8, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-1/3 px-1 sm:px-1.5"
              >
                <Link
                  to="/products/mobile-van-branding-service"
                  className="block no-underline group"
                >
                  <div className="relative overflow-hidden rounded-[12px] sm:rounded-[24px] bg-white pb-3 sm:pb-5 shadow-[0_8px_24px_rgba(0,0,0,0.38)] border border-transparent group-hover:border-amber-300 transition-all duration-300">
                    <div className="absolute right-0 top-0 rounded-bl-[40px] sm:rounded-bl-[50px] bg-ivory p-3 sm:p-5 text-brand-indigo/15 group-hover:text-gold/30 transition-colors">
                      <Megaphone className="w-5 h-5 sm:w-7 sm:h-7" />
                    </div>
                    <div className="mt-4 sm:mt-5 ml-2.5 sm:ml-4 w-10 h-10 sm:w-16 sm:h-16 rounded-2xl bg-ivory group-hover:bg-gms-gradient flex items-center justify-center text-brand-indigo group-hover:text-white shadow-sm transition-all duration-300">
                      <Truck className="w-6 h-6 sm:w-10 sm:h-10 text-brand-indigo group-hover:text-amber-300 transition-colors" />
                    </div>
                    <p className="mt-2.5 ml-2.5 sm:ml-4 text-[16px] sm:text-[26px] font-heading font-extrabold leading-tight text-brand-indigo">
                      Branding
                    </p>
                    <p className="ml-2.5 sm:ml-4 text-[11px] sm:text-[15px] font-medium text-brand-indigo flex items-center gap-1">
                      <span>Vans &amp; Transit</span>
                      <span className="inline-flex items-center justify-center w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-gold-gradient text-[#0B2545] group-hover:translate-x-1 transition-transform">
                        <ChevronRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                      </span>
                    </p>
                  </div>
                </Link>
              </motion.div>

              {/* Card 2: Signage -> Opens 3D LED Letter Acrylic Sign Board page */}
              <motion.div
                initial={{ opacity: 0, y: 32, scale: 0.94, filter: 'blur(6px)' }}
                animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
                transition={{ duration: 0.7, delay: 0.34, ease: EASE_CINEMA }}
                whileHover={{ y: -8, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-1/3 px-1 sm:px-1.5"
              >
                <Link
                  to="/products/led-letter-acrylic-sign-board"
                  className="block no-underline group"
                >
                  <div className="relative overflow-hidden rounded-[12px] sm:rounded-[24px] bg-white pb-3 sm:pb-5 shadow-[0_8px_24px_rgba(0,0,0,0.38)] border border-transparent group-hover:border-amber-300 transition-all duration-300">
                    <div className="absolute right-0 top-0 rounded-bl-[40px] sm:rounded-bl-[50px] bg-ivory p-3 sm:p-5 text-brand-indigo/15 group-hover:text-gold/30 transition-colors">
                      <Sparkles className="w-5 h-5 sm:w-7 sm:h-7" />
                    </div>
                    <div className="mt-4 sm:mt-5 ml-2.5 sm:ml-4 w-10 h-10 sm:w-16 sm:h-16 rounded-2xl bg-ivory group-hover:bg-gms-gradient flex items-center justify-center text-brand-indigo group-hover:text-white shadow-sm transition-all duration-300">
                      <Layers className="w-6 h-6 sm:w-10 sm:h-10 text-brand-indigo group-hover:text-amber-300 transition-colors" />
                    </div>
                    <p className="mt-2.5 ml-2.5 sm:ml-4 text-[16px] sm:text-[26px] font-heading font-extrabold leading-tight text-brand-indigo">
                      Signage
                    </p>
                    <p className="ml-2.5 sm:ml-4 text-[11px] sm:text-[15px] font-medium text-brand-indigo flex items-center gap-1">
                      <span>3D LED Boards</span>
                      <span className="inline-flex items-center justify-center w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-gold-gradient text-[#0B2545] group-hover:translate-x-1 transition-transform">
                        <ChevronRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                      </span>
                    </p>
                  </div>
                </Link>
              </motion.div>

              {/* Card 3: Printing -> Opens Flyers Printing Service page */}
              <motion.div
                initial={{ opacity: 0, y: 32, scale: 0.94, filter: 'blur(6px)' }}
                animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
                transition={{ duration: 0.7, delay: 0.46, ease: EASE_CINEMA }}
                whileHover={{ y: -8, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-1/3 px-1 sm:px-1.5"
              >
                <Link to="/products/flyers-printing-service" className="block no-underline group">
                  <div className="relative overflow-hidden rounded-[12px] sm:rounded-[24px] bg-white pb-3 sm:pb-5 shadow-[0_8px_24px_rgba(0,0,0,0.38)] border border-transparent group-hover:border-amber-300 transition-all duration-300">
                    <div className="absolute right-0 top-0 rounded-bl-[40px] sm:rounded-bl-[50px] bg-ivory p-3 sm:p-5 text-brand-indigo/15 group-hover:text-gold/30 transition-colors">
                      <ShieldCheck className="w-5 h-5 sm:w-7 sm:h-7" />
                    </div>
                    <div className="mt-4 sm:mt-5 ml-2.5 sm:ml-4 w-10 h-10 sm:w-16 sm:h-16 rounded-2xl bg-ivory group-hover:bg-gms-gradient flex items-center justify-center text-brand-indigo group-hover:text-white shadow-sm transition-all duration-300">
                      <Printer className="w-6 h-6 sm:w-10 sm:h-10 text-brand-indigo group-hover:text-amber-300 transition-colors" />
                    </div>
                    <p className="mt-2.5 ml-2.5 sm:ml-4 text-[16px] sm:text-[26px] font-heading font-extrabold leading-tight text-brand-indigo">
                      Printing
                    </p>
                    <p className="ml-2.5 sm:ml-4 text-[11px] sm:text-[15px] font-medium text-brand-indigo flex items-center gap-1">
                      <span>Flyers &amp; Flex</span>
                      <span className="inline-flex items-center justify-center w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-gold-gradient text-[#0B2545] group-hover:translate-x-1 transition-transform">
                        <ChevronRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                      </span>
                    </p>
                  </div>
                </Link>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* =====================================================================
          2. BROWSE MEDIA BY GENRE (EXACT MEDIA ANT 7-COL FLAT TILE GRID)
          Shows our product names and opens /products/:slug directly when clicked!
          ===================================================================== */}
      <div className="container-luxury">
        <CinemaReveal>
          {(inView) => (
            <>
              <CinemaLine inView={inView} delay={0.05} y={18}>
                <div className="flex items-center justify-between mt-8 mb-3">
                  <h2 className="font-heading text-[22px] sm:text-[26px] font-bold text-ink">
                    Advertising services
                  </h2>
                  <Link
                    to="/products"
                    className="text-brand-indigo font-heading font-bold text-sm hover:text-gold inline-flex items-center gap-1 group"
                  >
                    <span>View All Products</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </CinemaLine>

              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-1.5">
                {gmsProductGenres.map((genre, idx) => {
                  const Icon = genre.icon;
                  return (
                    <motion.div
                      key={genre.label}
                      initial={{ opacity: 0, y: 20, scale: 0.95, filter: 'blur(4px)' }}
                      animate={
                        inView
                          ? { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }
                          : { opacity: 0, y: 20, scale: 0.95, filter: 'blur(4px)' }
                      }
                      transition={{
                        duration: 0.55,
                        delay: 0.08 + idx * 0.035,
                        ease: EASE_CINEMA
                      }}
                      whileHover={{ y: -4, scale: 1.04 }}
                      whileTap={{ scale: 0.97 }}
                      className="rounded-[4px] p-[2px] text-center hover:z-[1]"
                    >
                      <Link to={genre.path} className="block no-underline">
                        <div className="rounded-[4px] bg-ivory hover:bg-gms-gradient border border-border/70 hover:border-gold group transition-all duration-300 shadow-2xs hover:shadow-editorial">
                          <div className="flex min-h-[108px] flex-col items-center justify-center px-2 py-5">
                            <div className="mb-2 text-brand-indigo group-hover:text-amber-300 group-hover:scale-110 transition-all duration-300">
                              <Icon className="w-8 h-8 sm:w-9 sm:h-9" />
                            </div>
                            <p className="m-0 text-[11px] sm:text-[13px] font-heading font-bold uppercase leading-[18px] text-brand-indigo group-hover:text-white transition-colors">
                              {genre.label}
                            </p>
                          </div>
                        </div>
                      </Link>
                    </motion.div>
                  );
                })}
              </div>
            </>
          )}
        </CinemaReveal>

        {/* ===================================================================
            3. HORIZONTAL PROMO BANNER (WITH CONCENTRIC CIRCLE RINGS)
            =================================================================== */}
        <CinemaReveal>
          {(inView) => (
            <CinemaLine inView={inView} delay={0.1} y={26}>
              <div className="mt-10 flex flex-wrap items-center rounded-[16px] px-6 sm:px-10 py-8 bg-gms-dark-gradient relative overflow-hidden min-h-[210px] shadow-editorial-lg">
                <div className="w-full md:w-9/12 text-white relative z-10">
                  <h2 className="mb-2 font-heading font-bold text-white text-[22px] sm:text-[30px] leading-tight">
                    How GMS plans campaigns
                  </h2>
                  <p className="text-sm sm:text-base text-white/90 max-w-2xl leading-relaxed">
                    Backed by 10+ years of experience and 5K+ happy customers in L. B. Nagar,
                    Hyderabad — get factory-direct pricing and 100% on-time delivery across all our
                    solutions.
                  </p>
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.04, y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => openEnquiryModal()}
                    className="mt-5 cursor-pointer rounded-[4px] border-0 bg-gold-gradient px-8 py-2.5 text-[14px] sm:text-[15px] font-heading font-extrabold uppercase leading-[1.75] text-[#0B2545] shadow-gold-glow hover:bg-gold-gradient-hover transition-all"
                  >
                    REQUEST A FREE QUOTE
                  </motion.button>
                </div>

                <div className="hidden md:block relative w-3/12">
                  <motion.div
                    animate={{ scale: [1, 1.12, 1], opacity: [0.85, 1, 0.85] }}
                    transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                    className="mx-auto h-4 w-4 rounded-full bg-amber-300/80 p-8 shadow-[0px_0px_0px_14px_rgba(255,255,255,0.25),0px_0px_0px_50px_rgba(255,255,255,0.15),0px_0px_0px_90px_rgba(255,255,255,0.08)]"
                  />
                </div>
              </div>
            </CinemaLine>
          )}
        </CinemaReveal>

        {/* ===================================================================
            4. TOP BOOKED PRODUCTS & SERVICES — INTERACTIVE SPOTLIGHT STAGE + RANKED DECK
            =================================================================== */}
        <CinemaReveal>
          {(inView) => {
            const activeTopIdx = Math.min(topSpendOffset, Math.max(0, topMediaSpends.length - 1));
            const activeTopItem = topMediaSpends[activeTopIdx];

            return (
              <>
                <CinemaLine inView={inView} delay={0.05} y={18}>
                  <div className="flex flex-wrap items-end justify-between gap-3 mt-12 mb-5">
                    <div>
                      <span className="inline-flex items-center gap-2 text-[11px] font-heading font-black uppercase tracking-[0.22em] text-amber-600 mb-1">
                        <span className="w-6 h-0.5 bg-amber-500" />
                        Most Requested in Hyderabad
                      </span>
                      <h2 className="font-heading text-[22px] sm:text-[28px] font-extrabold text-ink leading-tight">
                        Top Booked Products &amp; Services
                      </h2>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          setTopSpendOffset((prev) =>
                            prev > 0 ? prev - 1 : topMediaSpends.length - 1
                          )
                        }
                        aria-label="Previous Top Product"
                        className="h-9 w-9 inline-flex items-center justify-center rounded-full border border-border bg-white text-brand-indigo hover:bg-gms-gradient hover:text-white hover:border-transparent transition-all shadow-xs"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setTopSpendOffset((prev) => (prev + 1) % topMediaSpends.length)
                        }
                        aria-label="Next Top Product"
                        className="h-9 w-9 inline-flex items-center justify-center rounded-full border border-border bg-white text-brand-indigo hover:bg-gms-gradient hover:text-white hover:border-transparent transition-all shadow-xs"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                      <Link
                        to="/products"
                        className="ml-1 text-brand-indigo font-heading font-bold text-xs sm:text-sm hover:text-gold inline-flex items-center gap-1 group"
                      >
                        <span>View All Products</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </Link>
                    </div>
                  </div>
                </CinemaLine>

                {activeTopItem && (
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
                    {/* LEFT: CINEMATIC SPOTLIGHT STAGE */}
                    <div className="lg:col-span-7 relative rounded-2xl overflow-hidden bg-[#0B2545] border border-border shadow-editorial-lg min-h-[360px] sm:min-h-[430px] flex flex-col justify-end group">
                      <AnimatePresence mode="wait">
                        <motion.img
                          key={activeTopItem.id}
                          src={activeTopItem.primaryImage}
                          alt={activeTopItem.name}
                          initial={{ opacity: 0, scale: 1.08 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.98 }}
                          transition={{ duration: 0.55, ease: EASE_CINEMA }}
                          className="absolute inset-0 w-full h-full object-cover"
                        />
                      </AnimatePresence>

                      {/* Cinematic Dark Gradient Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0B2545] via-[#0B2545]/55 to-[#0B2545]/10" />

                      {/* Giant Translucent Rank Watermark */}
                      <span className="pointer-events-none select-none absolute top-3 right-5 font-heading font-black text-[90px] sm:text-[120px] leading-none text-white/15">
                        {String(activeTopIdx + 1).padStart(2, '0')}
                      </span>

                      {/* Top Left Verified Rank Badge */}
                      <div className="absolute top-4 left-4 z-10 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gold-gradient text-[#0B2545] shadow-md">
                        <span className="text-[11px] font-heading font-black uppercase tracking-wider">
                          Rank #{activeTopIdx + 1} Top Booked
                        </span>
                      </div>

                      {/* Bottom Content Stage */}
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={activeTopItem.id}
                          initial={{ opacity: 0, y: 18 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -12 }}
                          transition={{ duration: 0.4, ease: EASE_CINEMA }}
                          className="relative z-10 p-5 sm:p-7 space-y-3"
                        >
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="px-2.5 py-1 rounded-md bg-white/15 backdrop-blur-md border border-white/20 text-[11px] font-heading font-bold uppercase tracking-wider text-amber-300">
                              {activeTopItem.categoryName}
                            </span>
                            <span className="px-2.5 py-1 rounded-md bg-emerald-500/20 backdrop-blur-md border border-emerald-300/30 text-[11px] font-heading font-extrabold text-emerald-200">
                              {activeTopItem.hasVerifiedPrice
                                ? activeTopItem.price
                                : 'Factory-Direct Quote'}
                            </span>
                          </div>

                          <h3 className="font-heading text-xl sm:text-2xl lg:text-[28px] font-black text-white leading-tight">
                            {activeTopItem.name}
                          </h3>

                          <p className="text-xs sm:text-sm text-white/80 line-clamp-2 max-w-xl leading-relaxed">
                            {activeTopItem.description}
                          </p>

                          <div className="flex flex-wrap items-center gap-2.5 pt-2">
                            <Link
                              to={`/products/${activeTopItem.slug}`}
                              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gold-gradient text-[#0B2545] font-heading font-black text-xs uppercase tracking-wider shadow-lg hover:brightness-105 transition-all"
                            >
                              <span>View Details &amp; 3D Preview</span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </Link>
                            <button
                              type="button"
                              onClick={() =>
                                openEnquiryModal({
                                  productService: activeTopItem.name
                                })
                              }
                              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 backdrop-blur-md text-white border border-white/25 font-heading font-bold text-xs uppercase tracking-wider transition-colors"
                            >
                              <span>Get Instant Quote</span>
                            </button>
                          </div>
                        </motion.div>
                      </AnimatePresence>
                    </div>

                    {/* RIGHT: INTERACTIVE RANKED LEADERBOARD RAIL */}
                    <div className="lg:col-span-5 bg-ivory rounded-2xl border border-border p-3 flex flex-col justify-between gap-1.5 max-h-[430px] overflow-y-auto">
                      {topMediaSpends.map((item, idx) => {
                        const isSelected = idx === activeTopIdx;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onMouseEnter={() => setTopSpendOffset(idx)}
                            onClick={() => setTopSpendOffset(idx)}
                            className={`relative w-full text-left p-2.5 rounded-xl border transition-all duration-200 flex items-center gap-3 ${
                              isSelected
                                ? 'bg-white border-amber-400 shadow-editorial'
                                : 'bg-transparent border-transparent hover:bg-white/75 hover:border-border'
                            }`}
                          >
                            {isSelected && (
                              <span className="absolute left-0 top-2 bottom-2 w-1 rounded-r-full bg-gold-gradient" />
                            )}

                            <span
                              className={`w-7 h-7 rounded-lg font-heading font-black text-xs flex items-center justify-center shrink-0 transition-colors ${
                                isSelected
                                  ? 'bg-gms-gradient text-white'
                                  : 'bg-white border border-border text-ink-muted'
                              }`}
                            >
                              {String(idx + 1).padStart(2, '0')}
                            </span>

                            <img
                              src={item.primaryImage}
                              alt={item.name}
                              width="48"
                              height="40"
                              loading="lazy"
                              decoding="async"
                              className="w-12 h-10 rounded-lg object-cover border border-border/70 shrink-0 bg-white"
                            />

                            <div className="min-w-0 flex-1">
                              <p
                                className={`font-heading text-xs sm:text-[13px] font-extrabold truncate transition-colors ${
                                  isSelected ? 'text-brand-indigo' : 'text-ink'
                                }`}
                              >
                                {item.name}
                              </p>
                              <div className="flex items-center justify-between gap-2 mt-0.5">
                                <span className="text-[11px] text-ink-muted truncate">
                                  {item.categoryName}
                                </span>
                                <span className="text-[11px] font-heading font-extrabold text-amber-700 shrink-0">
                                  {item.hasVerifiedPrice ? item.price : 'Quote'}
                                </span>
                              </div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </>
            );
          }}
        </CinemaReveal>

        {/* ===================================================================
            5. FEATURED SIGNAGE, TRANSIT & PRINTING SOLUTIONS — EXPANDING CINEMATIC ACCORDION
            =================================================================== */}
        <CinemaReveal>
          {(inView) => {
            const visibleFeatured = featuredAdditions.slice(0, 6);
            const activeFeatIdx = Math.min(latestOffset, Math.max(0, visibleFeatured.length - 1));

            return (
              <>
                <CinemaLine inView={inView} delay={0.05} y={18}>
                  <div className="flex flex-wrap items-end justify-between gap-3 mt-14 mb-5">
                    <div>
                      <span className="inline-flex items-center gap-2 text-[11px] font-heading font-black uppercase tracking-[0.22em] text-brand-indigo mb-1">
                        <span className="w-6 h-0.5 bg-brand-indigo" />
                        Hover or Tap Any Panel to Expand
                      </span>
                      <h2 className="font-heading text-[22px] sm:text-[28px] font-extrabold text-ink leading-tight">
                        Selected project examples
                      </h2>
                    </div>

                    <Link
                      to="/services"
                      className="text-brand-indigo font-heading font-bold text-xs sm:text-sm hover:text-gold inline-flex items-center gap-1 group"
                    >
                      <span>All 26 Categories</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </CinemaLine>

                {/* Desktop: Interactive Expanding Horizontal Accordion Panels */}
                <div className="hidden lg:flex gap-3 h-[370px] w-full">
                  {visibleFeatured.map((item, idx) => {
                    const isExpanded = idx === activeFeatIdx;
                    return (
                      <div
                        key={item.id}
                        onMouseEnter={() => setLatestOffset(idx)}
                        onClick={() => setLatestOffset(idx)}
                        className={`relative rounded-2xl overflow-hidden border cursor-pointer transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          isExpanded
                            ? 'flex-[3.4] border-amber-400 shadow-editorial-lg'
                            : 'flex-[0.85] border-border hover:border-brand-indigo/60'
                        }`}
                      >
                        <img
                          src={item.primaryImage}
                          alt={item.name}
                          width="600"
                          height="450"
                          loading="lazy"
                          decoding="async"
                          className={`absolute inset-0 w-full h-full object-cover transition-transform duration-700 ${
                            isExpanded ? 'scale-105' : 'scale-110 brightness-75'
                          }`}
                        />

                        <div
                          className={`absolute inset-0 transition-opacity duration-500 ${
                            isExpanded
                              ? 'bg-gradient-to-t from-[#0B2545] via-[#0B2545]/45 to-transparent'
                              : 'bg-gradient-to-t from-[#0B2545]/95 via-[#0B2545]/55 to-[#0B2545]/30'
                          }`}
                        />

                        {/* Index Pill */}
                        <div className="absolute top-3.5 left-3.5 z-10">
                          <span
                            className={`inline-flex items-center justify-center w-8 h-8 rounded-lg font-heading font-black text-xs transition-all ${
                              isExpanded
                                ? 'bg-gold-gradient text-[#0B2545] shadow-md'
                                : 'bg-white/15 backdrop-blur-md text-white border border-white/20'
                            }`}
                          >
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                        </div>

                        {/* Collapsed Vertical Spine Title */}
                        {!isExpanded && (
                          <div className="absolute inset-x-0 bottom-5 px-3 z-10 flex flex-col items-center text-center">
                            <p className="font-heading text-xs font-extrabold text-white line-clamp-2 leading-snug">
                              {item.name}
                            </p>
                            <span className="mt-1.5 text-[10px] font-heading font-bold uppercase tracking-wider text-amber-300">
                              Explore
                            </span>
                          </div>
                        )}

                        {/* Expanded Full Cinematic Content */}
                        {isExpanded && (
                          <motion.div
                            initial={{ opacity: 0, y: 14 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.35 }}
                            className="absolute inset-x-0 bottom-0 p-6 z-10 space-y-2.5"
                          >
                            <div className="flex items-center gap-2">
                              <span className="px-2.5 py-1 rounded-md bg-amber-400/20 border border-amber-300/40 text-amber-300 text-[10px] font-heading font-black uppercase tracking-wider backdrop-blur-sm">
                                {item.categoryName}
                              </span>
                              <span className="text-xs font-heading font-bold text-white/90">
                                {item.hasVerifiedPrice ? item.price : 'Custom Quote'}
                              </span>
                            </div>

                            <h3 className="font-heading text-xl font-black text-white leading-snug">
                              {item.name}
                            </h3>

                            <p className="text-xs text-white/80 line-clamp-2 max-w-md leading-relaxed">
                              {item.description}
                            </p>

                            <div className="pt-1.5">
                              <Link
                                to={`/products/${item.slug}`}
                                onClick={(e) => e.stopPropagation()}
                                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white text-[#0B2545] hover:bg-gold-gradient font-heading font-black text-xs uppercase tracking-wider transition-all shadow-md"
                              >
                                <span>Explore Solution</span>
                                <ArrowRight className="w-3.5 h-3.5" />
                              </Link>
                            </div>
                          </motion.div>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Mobile & Tablet: Smooth Horizontal Snap-Scroll Filmstrip */}
                <div className="flex lg:hidden gap-3.5 overflow-x-auto snap-x snap-mandatory pb-2 -mx-1 px-1">
                  {visibleFeatured.map((item, idx) => (
                    <Link
                      key={item.id}
                      to={`/products/${item.slug}`}
                      className="snap-start shrink-0 w-[82vw] sm:w-[320px] relative h-[250px] rounded-2xl overflow-hidden border border-border shadow-editorial group"
                    >
                      <img
                        src={item.primaryImage}
                        alt={item.name}
                        width="400"
                        height="300"
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0B2545] via-[#0B2545]/45 to-transparent" />
                      <span className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-gold-gradient text-[#0B2545] font-heading font-black text-[11px]">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <div className="absolute inset-x-0 bottom-0 p-4 text-white space-y-1">
                        <span className="text-[10px] font-heading font-bold uppercase tracking-wider text-amber-300">
                          {item.categoryName}
                        </span>
                        <h3 className="font-heading text-base font-extrabold leading-snug line-clamp-1">
                          {item.name}
                        </h3>
                        <p className="text-xs font-heading font-bold text-white/85">
                          {item.hasVerifiedPrice ? item.price : 'Explore Details →'}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              </>
            );
          }}
        </CinemaReveal>
      </div>

      {/* =====================================================================
          6. CAMPAIGN CONSULTATION BANNER
          ===================================================================== */}
      <CinemaReveal>
        {(inView) => (
          <div className="mt-12 bg-gms-dark-gradient py-10 sm:py-12 relative overflow-hidden">
            <div className="container-luxury relative z-10">
              <div className="flex flex-row flex-wrap items-center justify-between gap-6">
                <CinemaLine inView={inView} delay={0.1} y={24} className="w-full lg:w-7/12 space-y-2">
                  <h2 className="text-white text-[22px] sm:text-[32px] font-heading font-bold leading-tight">
                    Request a quote
                  </h2>
                  <p className="text-white/90 text-sm sm:text-base">
                    Connect directly with our L. B. Nagar fabrication and campaign execution team for
                    custom routes, sign board dimensions, and bulk print pricing.
                  </p>

                  <div className="pt-4 flex flex-wrap items-center gap-3">
                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.04, y: -2 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => openEnquiryModal()}
                      className="cursor-pointer rounded-[4px] bg-gold-gradient px-6 py-3 text-[14px] sm:text-[16px] font-heading font-extrabold uppercase text-[#0B2545] shadow-gold-glow hover:bg-gold-gradient-hover transition-all"
                    >
                      GET A FREE QUOTATION
                    </motion.button>
                    <div className="rounded-[20px] bg-[#0B2545] border border-amber-300/40 px-4 py-2">
                      <p className="text-xs font-heading font-extrabold uppercase tracking-wider text-amber-300">
                        100% ON-TIME DELIVERY
                      </p>
                    </div>
                  </div>
                </CinemaLine>

                <CinemaLine
                  inView={inView}
                  delay={0.25}
                  y={28}
                  className="w-full lg:w-4/12 bg-white/10 backdrop-blur-sm rounded-2xl p-5 border border-amber-300/35 text-white space-y-2.5"
                >
                  <span className="text-[11px] font-heading font-extrabold uppercase tracking-widest text-amber-300 block">
                    Direct L. B. Nagar Desk
                  </span>
                  <p className="font-heading text-lg font-extrabold text-white">
                    {companyInfo.phoneInternational} / {companyInfo.secondaryPhoneInternational}
                  </p>
                  <p className="text-xs text-white/85 leading-relaxed">{companyInfo.address.full}</p>
                  <div className="pt-1 flex items-center gap-2 text-xs font-heading font-bold text-amber-300">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>In-House Manufacturing &amp; Execution</span>
                  </div>
                </CinemaLine>
              </div>
            </div>
          </div>
        )}
      </CinemaReveal>

      <div className="container-luxury">
        {/* ===================================================================
            7. WHAT OUR CLIENTS SAY (2-CARD TESTIMONIAL SLIDER)
            =================================================================== */}
        <CinemaReveal>
          {(inView) => (
            <>
              <CinemaLine inView={inView} delay={0.05} y={18}>
                <div className="flex items-center justify-between mt-12 mb-4">
                  <h2 className="font-heading text-[22px] sm:text-[26px] font-bold text-ink">
                    What Our Clients Say
                  </h2>
                  <Link
                    to="/testimonials"
                    className="text-brand-indigo font-heading font-bold text-sm hover:text-gold inline-flex items-center gap-1 group"
                  >
                    <span>View All</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </CinemaLine>

              <div className="relative">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={testimonialOffset}
                    initial={{ opacity: 0, x: 24, filter: 'blur(4px)' }}
                    animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                    exit={{ opacity: 0, x: -24, filter: 'blur(4px)' }}
                    transition={{ duration: 0.45, ease: EASE_CINEMA }}
                    className="grid grid-cols-1 md:grid-cols-2 gap-4"
                  >
                    {clientReviews
                      .slice(testimonialOffset, testimonialOffset + 2)
                      .map((review, idx) => (
                        <motion.div
                          key={review.id}
                          initial={{ opacity: 0, y: 20 }}
                          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                          transition={{ duration: 0.55, delay: 0.1 + idx * 0.12, ease: EASE_CINEMA }}
                          whileHover={{ y: -4 }}
                          className="relative overflow-hidden rounded-[6px] bg-white p-6 text-left shadow-[0px_1px_4px_rgba(0,0,0,0.16)] hover:shadow-editorial border border-border hover:border-gold/60 transition-all"
                        >
                          <div
                            className={`absolute left-[9px] top-[-10px] z-0 h-[114px] w-[114px] rounded-[0%_50%_50%_36%] opacity-[0.08] ${
                              idx % 2 === 0 ? 'bg-brand-indigo' : 'bg-gold'
                            }`}
                          />

                          <div className="relative z-10">
                            <Quote
                              className={`w-11 h-11 mb-3 ${
                                idx % 2 === 0 ? 'text-brand-indigo' : 'text-gold'
                              }`}
                            />

                            <p className="text-[15px] leading-[24px] text-ink min-h-[96px]">
                              {review.comment ||
                                `Global Marketing Solutions has been our one-point solution for ${
                                  review.product || 'advertising and signage'
                                } in Hyderabad. Very professional team with 100% on-time delivery.`}
                            </p>

                            <div className="my-3 border-t border-border" />

                            <div className="flex items-center justify-between pt-1">
                              <div className="flex items-center gap-1 text-gold">
                                {[...Array(review.rating_stars)].map((_, s) => (
                                  <Star key={s} className="w-4 h-4 fill-gold text-gold" />
                                ))}
                                <span className="ml-1.5 text-xs font-heading font-bold text-brand-indigo">
                                  {review.product || 'Verified Campaign'}
                                </span>
                              </div>

                              <div className="text-right">
                                <p className="font-heading text-[16px] font-bold text-ink">
                                  {review.name}
                                </p>
                                <p className="text-xs text-ink-muted">{review.location}</p>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                  </motion.div>
                </AnimatePresence>

                <button
                  type="button"
                  onClick={() =>
                    setTestimonialOffset((prev) =>
                      prev + 2 < clientReviews.length ? prev + 2 : 0
                    )
                  }
                  aria-label="Next Testimonials"
                  className="absolute right-[-16px] top-1/2 z-10 hidden md:inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-white text-brand-indigo shadow-md hover:bg-gold-gradient hover:text-[#0B2545] transition-all"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </>
          )}
        </CinemaReveal>

        {/* ===================================================================
            9. OUR CLIENTS
            =================================================================== */}
        <CinemaReveal>
          {(inView) => (
            <>
              <CinemaLine inView={inView} delay={0.05} y={18}>
                <div className="flex items-center justify-between mt-12 mb-4">
                  <h2 className="font-heading text-[22px] sm:text-[26px] font-bold text-ink">
                    Our Clients
                  </h2>
                  <Link
                    to="/portfolio"
                    className="text-brand-indigo font-heading font-bold text-sm hover:text-gold inline-flex items-center gap-1 group"
                  >
                    <span>View All</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </CinemaLine>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
                {clientBrands.map((client, idx) => (
                  <motion.button
                    key={client.id}
                    type="button"
                    initial={{ opacity: 0, y: 20, scale: 0.96, filter: 'blur(4px)' }}
                    animate={
                      inView
                        ? { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }
                        : { opacity: 0, y: 20, scale: 0.96, filter: 'blur(4px)' }
                    }
                    transition={{
                      duration: 0.55,
                      delay: 0.06 + idx * 0.04,
                      ease: EASE_CINEMA
                    }}
                    whileHover={{ y: -5, scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setActiveClient(client)}
                    className="group bg-ivory hover:bg-white rounded-[6px] border border-border hover:border-gold p-3 text-left transition-all shadow-xs hover:shadow-editorial"
                  >
                    <div className="aspect-[16/10] rounded-[4px] overflow-hidden bg-white border border-border/60 p-2 mb-2 relative flex items-center justify-center">
                      <img
                        src={client.image}
                        alt={client.name}
                        width="160"
                        height="80"
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
                      />
                      <span className="absolute top-1.5 right-1.5 w-6 h-6 rounded bg-[#0B2545]/80 text-amber-300 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                    <p className="font-heading text-xs sm:text-sm font-bold text-ink truncate group-hover:text-brand-indigo">
                      {client.name}
                    </p>
                    <p className="text-[11px] text-gold font-semibold truncate">{client.sector}</p>
                  </motion.button>
                ))}
              </div>
            </>
          )}
        </CinemaReveal>

        <GalleryModal client={activeClient} onClose={() => setActiveClient(null)} />

        {/* ===================================================================
            10. FAQ'S
            =================================================================== */}
        <CinemaReveal>
          {(inView) => (
            <CinemaLine inView={inView} delay={0.1} y={22}>
              <div className="mt-12 mb-10">
                <h2 className="font-heading text-[22px] sm:text-[26px] font-bold text-ink mb-4">
                  FAQ&apos;s
                </h2>
                <div className="divide-y divide-border rounded-[8px] border border-border bg-white shadow-xs">
                  {gmsFaqs.map((faq, idx) => {
                    const isOpen = openFaq === idx;
                    return (
                      <div key={faq.question}>
                        <button
                          type="button"
                          onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                          className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 hover:bg-ivory/60 transition-colors"
                          aria-expanded={isOpen}
                        >
                          <span className="font-heading text-sm sm:text-[16px] font-bold text-ink">
                            {faq.question}
                          </span>
                          <ChevronDown
                            className={`w-5 h-5 text-brand-indigo flex-shrink-0 transition-transform duration-200 ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.3, ease: EASE_CINEMA }}
                              className="overflow-hidden"
                            >
                              <div className="px-5 pb-4 pt-1 text-xs sm:text-sm text-ink-muted leading-relaxed">
                                {faq.answer}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </div>
            </CinemaLine>
          )}
        </CinemaReveal>

        {/* ===================================================================
            11. ALL 59 GMS PRODUCTS & 26 CATEGORIES QUICK LINKS (OPEN DETAILS DIRECTLY)
            =================================================================== */}
        <div className="mb-12 rounded-[8px] bg-ivory border border-border p-5 space-y-5">
          <div>
            <h3 className="font-heading text-sm font-extrabold uppercase tracking-wider text-brand-indigo mb-2.5">
              Popular in Mobile Van, Auto &amp; Outdoor Advertising
            </h3>
            <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs sm:text-sm">
              {products.slice(0, 20).map((prod) => (
                <Link
                  key={prod.id}
                  to={`/products/${prod.slug}`}
                  className="text-ink-muted hover:text-brand-indigo hover:underline"
                >
                  {prod.name}
                </Link>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-border">
            <h3 className="font-heading text-sm font-extrabold uppercase tracking-wider text-brand-indigo mb-2.5">
              Popular in 3D LED Signage, No Parking Boards &amp; Commercial Printing
            </h3>
            <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs sm:text-sm">
              {products.slice(20, 45).map((prod) => (
                <Link
                  key={prod.id}
                  to={`/products/${prod.slug}`}
                  className="text-ink-muted hover:text-brand-indigo hover:underline"
                >
                  {prod.name}
                </Link>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-border">
            <h3 className="font-heading text-sm font-extrabold uppercase tracking-wider text-brand-indigo mb-2.5">
              All 26 GMS Advertising Categories
            </h3>
            <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs sm:text-sm">
              {categories.map((cat) => (
                <Link
                  key={cat.slug}
                  to={`/products?category=${cat.slug}`}
                  className="text-ink-muted hover:text-brand-indigo hover:underline"
                >
                  {cat.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
