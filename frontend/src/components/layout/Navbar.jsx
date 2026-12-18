import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  Menu,
  X,
  Phone,
  ArrowUpRight,
  ChevronDown,
  MessageCircle
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { companyInfo } from '../../data/company';
import { useEnquiryModal } from '../../hooks/useEnquiryModal';
import { buildWhatsAppLink } from '../../utils/enquiry';
import { fetchDynamicServicesApi } from '../../utils/cmsApi';

const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'About Us', path: '/about-us' },
  { label: 'Products & Services', path: '/products', hasDropdown: true },
  { label: 'Our Work', path: '/portfolio' },
  { label: 'Testimonials', path: '/testimonials' },
  { label: 'Blog', path: '/blog' },
  { label: 'Contact Us', path: '/contact-us' }
];

const customServices = [
  { id: 'atl', shortName: 'ATL', name: 'Above The Line (ATL)' },
  { id: 'btl', shortName: 'BTL', name: 'Below The Line (BTL)' },
  { id: 'digital', shortName: 'Digital Marketing', name: 'Digital Marketing' },
  { id: 'web', shortName: 'Web Development', name: 'Web Development' },
  { id: 'design', shortName: 'Design', name: 'Designing Services' },
  { id: 'printing', shortName: 'Printing', name: 'Printing Services' },
  { id: 'auto', shortName: 'Auto Branding', name: 'Auto Tops & Branding' }
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [dynamicServices, setDynamicServices] = useState([]);
  const { openEnquiryModal } = useEnquiryModal();
  const location = useLocation();

  useEffect(() => {
    let mounted = true;
    fetchDynamicServicesApi().then((list) => {
      if (mounted) setDynamicServices(list);
    });
    return () => {
      mounted = false;
    };
  }, [location.pathname]);

  useEffect(() => {
    setMobileMenuOpen(false);
    setDropdownOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 16);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 w-full bg-white">
        <div
          className={`w-full bg-white transition-all duration-300 border-b border-border ${
            isScrolled ? 'shadow-editorial py-2.5' : 'py-3'
          }`}
        >
        <div className="container-luxury flex items-center justify-between gap-4">
          <Link
            to="/"
            className="inline-flex items-center focus:outline-none flex-shrink-0"
            aria-label="Global Marketing Solutions Home"
          >
            <img
              src={companyInfo.logo.primary}
              alt="GMS - Global Marketing Solutions Logo"
              width="132"
              height="56"
              className="h-11 sm:h-12 w-auto object-contain"
            />
          </Link>

          <nav className="hidden lg:flex items-center gap-1.5" aria-label="Main Navigation">
            {navLinks.map((item) =>
              item.hasDropdown ? (
                <div
                  key={item.path}
                  className="relative"
                  onMouseEnter={() => setDropdownOpen(true)}
                  onMouseLeave={() => setDropdownOpen(false)}
                >
                  <NavLink
                    to={item.path}
                    className={({ isActive }) =>
                      `inline-flex items-center gap-1 px-3.5 py-2 rounded-lg text-[13px] font-heading font-bold tracking-wide transition-all ${
                        isActive
                          ? 'text-brand-indigo bg-ivory'
                          : 'text-ink hover:text-gold hover:bg-ivory'
                      }`
                    }
                  >
                    <span>{item.label}</span>
                    <ChevronDown className="w-3.5 h-3.5 opacity-75" />
                  </NavLink>

                  <AnimatePresence>
                    {dropdownOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 6 }}
                        transition={{ duration: 0.16 }}
                        className="absolute left-0 top-full pt-2 w-[320px] z-50"
                      >
                        <div className="bg-white rounded-xl border border-border shadow-editorial-lg p-4 flex flex-col gap-1.5">
                          <div className="pb-2.5 mb-1 border-b border-border flex items-center justify-between">
                            <span className="text-[11px] font-heading font-bold uppercase tracking-[0.16em] text-brand-indigo">
                              Our Services
                            </span>
                            <Link
                              to="/products"
                              className="text-xs font-heading font-bold text-gold hover:text-brand-indigo inline-flex items-center gap-1"
                            >
                              View All <ArrowUpRight className="w-3.5 h-3.5" />
                            </Link>
                          </div>
                          {customServices.map((service) => (
                            <Link
                              key={service.id}
                              to={`/products/${service.id}`}
                              className="p-2.5 rounded-lg hover:bg-ivory border border-transparent hover:border-border transition-all group/item flex items-center justify-between"
                            >
                              <span className="text-xs font-heading font-bold text-ink group-hover/item:text-gold">
                                {service.name}
                              </span>
                              <ArrowUpRight className="w-3 h-3 text-ink-muted group-hover/item:text-gold opacity-0 group-hover/item:opacity-100 transition-opacity" />
                            </Link>
                          ))}
                          {dynamicServices.map((service) => (
                            <Link
                              key={service._id || service.slug}
                              to={`/products?category=${service.slug}`}
                              className="p-2.5 rounded-lg hover:bg-ivory border border-transparent hover:border-border transition-all group/item flex items-center justify-between"
                            >
                              <span className="text-xs font-heading font-bold text-ink group-hover/item:text-gold">
                                {service.name}
                              </span>
                              <ArrowUpRight className="w-3 h-3 text-ink-muted group-hover/item:text-gold opacity-0 group-hover/item:opacity-100 transition-opacity" />
                            </Link>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                    `px-3.5 py-2 rounded-lg text-[13px] font-heading font-bold tracking-wide transition-all ${
                      isActive
                        ? 'text-brand-indigo bg-ivory'
                        : 'text-ink hover:text-gold hover:bg-ivory'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              )
            )}
          </nav>

          <div className="hidden lg:flex items-center gap-2.5">
            <a
              href={companyInfo.phoneHref}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-lg text-xs font-heading font-bold text-brand-indigo bg-ivory border border-border hover:border-gold transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-gold" />
              <span>{companyInfo.primaryPhone}</span>
            </a>
            <button
              type="button"
              onClick={() => openEnquiryModal()}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg text-xs font-heading font-bold uppercase tracking-wider bg-gms-gradient text-white hover:bg-gms-gradient-hover transition-all shadow-gold-glow"
            >
              <span>Get a Quote</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <a
              href={companyInfo.phoneHref}
              aria-label="Call Global Marketing Solutions"
              className="p-2 rounded-lg text-brand-indigo bg-ivory border border-border"
            >
              <Phone className="w-4 h-4" />
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="p-2 rounded-lg text-ink border border-border hover:border-gold hover:text-gold transition-colors"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'calc(100dvh - 65px)' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden bg-white border-b border-border overflow-y-auto flex flex-col justify-between"
          >
            <div className="container-luxury py-4 space-y-4">
              <nav className="flex flex-col divide-y divide-border" aria-label="Mobile Navigation">
                {navLinks.map((item) => (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className={({ isActive }) =>
                      `py-3 text-base font-heading font-bold flex items-center justify-between transition-colors ${
                        isActive ? 'text-gold' : 'text-ink hover:text-gold'
                      }`
                    }
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="w-4 h-4 text-gold" />
                  </NavLink>
                ))}
              </nav>

              <div className="pt-1">
                <p className="text-[11px] font-heading font-bold uppercase tracking-[0.16em] text-brand-indigo mb-2">
                  Our Services
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {customServices.map((service) => (
                    <Link
                      key={service.id}
                      to={`/products/${service.id}`}
                      onClick={() => setMobileMenuOpen(false)}
                      className="text-xs rounded-md bg-ivory text-ink font-medium px-2.5 py-1.5 border border-border hover:border-gold"
                    >
                      {service.shortName}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <div className="container-luxury py-4 bg-ivory border-t border-border space-y-2.5">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  openEnquiryModal();
                }}
                className="w-full py-3 px-5 rounded-lg bg-gms-gradient text-white font-heading font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2"
              >
                <span>Get a Quote</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
              <div className="grid grid-cols-2 gap-2">
                <a
                  href={companyInfo.phoneHref}
                  className="py-2.5 px-3 rounded-lg bg-white text-ink font-heading font-bold text-xs flex items-center justify-center gap-1.5 border border-border"
                >
                  <Phone className="w-3.5 h-3.5 text-gold" />
                  <span>{companyInfo.primaryPhone}</span>
                </a>
                <a
                  href={buildWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2.5 px-3 rounded-lg bg-white text-ink font-heading font-bold text-xs flex items-center justify-center gap-1.5 border border-emerald-500/40"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-emerald-600" />
                  <span>WhatsApp Us</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      </header>
      <div className="h-[68px] sm:h-[74px] w-full flex-shrink-0" aria-hidden="true" />
    </>
  );
}