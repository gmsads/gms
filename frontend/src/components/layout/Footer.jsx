import React from 'react';
import { Link } from 'react-router-dom';
import {
  MapPin,
  Phone,
  ShieldCheck,
  ArrowUpRight,
  Building2,
  MessageCircle,
  ExternalLink
} from 'lucide-react';
import { companyInfo } from '../../data/company';
import { categories } from '../../data/categories';
import { useEnquiryModal } from '../../hooks/useEnquiryModal';
import { buildWhatsAppLink } from '../../utils/enquiry';
import SocialLinks from '../common/SocialLinks';

export default function Footer() {
  const { openEnquiryModal } = useEnquiryModal();
  const topCategories = categories.slice(0, 9);

  return (
    <footer className="relative text-white border-t border-amber-400/30 overflow-hidden">
      {/* LAYERED GRADIENT BACKGROUND — Deep Purple → Royal Blue → Ocean Blue */}
      <div className="absolute inset-0 bg-[#303080]" />
      <div className="absolute inset-0 bg-gradient-to-br from-[#303080] via-[#2050A0] to-[#1070B0]" />

      {/* Ocean Blue glow — bottom right */}
      <div
        className="absolute -bottom-32 -right-32 w-[600px] h-[600px] rounded-full opacity-50 blur-[130px] pointer-events-none"
        style={{ background: 'radial-gradient(circle, #1070B0 0%, #2050A0 50%, transparent 80%)' }}
      />

      {/* Royal Blue glow — top left */}
      <div
        className="absolute -top-32 -left-32 w-[550px] h-[550px] rounded-full opacity-40 blur-[120px] pointer-events-none"
        style={{ background: 'radial-gradient(circle, #2050A0 0%, #303080 50%, transparent 80%)' }}
      />

      {/* Deep Purple accent — center */}
      <div
        className="absolute top-1/2 left-1/2 w-[500px] h-[500px] rounded-full opacity-25 blur-[110px] pointer-events-none -translate-x-1/2 -translate-y-1/2"
        style={{ background: 'radial-gradient(circle, #303080 0%, transparent 70%)' }}
      />

      {/* Subtle gold grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(rgba(251, 191, 36, 0.6) 1px, transparent 1px),
            linear-gradient(90deg, rgba(251, 191, 36, 0.6) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px'
        }}
      />

      {/* Top gold accent line */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-amber-400 to-transparent" />

      {/* Main Footer Grid */}
      <div className="relative z-10 container-luxury py-12 sm:py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-8">
          {/* Column 1: Brand Identity & Factsheet */}
          <div className="lg:col-span-4 space-y-4">
            <Link
              to="/"
              className="inline-flex items-center px-3.5 py-2 rounded-xl bg-white shadow-lg"
              aria-label="Global Marketing Solutions Home"
            >
              <img
                src={companyInfo.logo.primary}
                alt="GMS - A New Era | Global Marketing Solutions Logo"
                width="126"
                height="54"
                loading="lazy"
                className="h-10 w-auto object-contain"
              />
            </Link>

            {/* Tagline in Dark Grey on light badge — Tagline Dark Grey #202020 */}
            <div className="inline-block px-3 py-1.5 rounded-lg bg-white/95 border border-amber-300/40 shadow-sm">
              <p
                className="text-[11px] font-heading font-black uppercase tracking-[0.15em]"
                style={{ color: '#202020' }}
              >
                {companyInfo.tagline}
              </p>
            </div>

            <p className="text-xs sm:text-sm text-white/85 leading-relaxed">
              10+ years of experience &amp; 5K+ happy customers. Your 1-stop solution for Mobile
              Vans, Transit Branding, 3D LED Signage, and Printing in Hyderabad with 100% on-time
              delivery.
            </p>

            {/* Verified Credentials card — glass effect with gold accents */}
            <div className="p-3.5 rounded-xl bg-white/[0.08] backdrop-blur-sm border border-amber-400/30 space-y-1 text-xs">
              <div className="flex items-center gap-1.5 text-amber-300 font-heading font-black uppercase tracking-wider">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Verified Corporate Credentials</span>
              </div>
              <p className="text-white/85">
                <strong className="text-white">Experience:</strong> 10+ Years •{' '}
                <strong className="text-white">Customers:</strong> 5K+ Happy Clients
              </p>
              <p className="text-white/85">
                <strong className="text-white">CEO / Partner:</strong> {companyInfo.ceo}
              </p>
            </div>

            {/* Official Social Media Brand Logos */}
            <div className="pt-1 space-y-1.5">
              <span className="text-[10px] font-heading font-black uppercase tracking-[0.18em] text-amber-300 block">
                Follow Us On Social Media
              </span>
              <SocialLinks size="sm" />
            </div>
          </div>

          {/* Column 2: Quick Navigation */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-heading font-black uppercase tracking-[0.2em] text-amber-300 flex items-center gap-2">
              <span className="w-4 h-px bg-amber-400" />
              Quick Links
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>
                <Link to="/" className="text-white/80 hover:text-amber-300 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about-us" className="text-white/80 hover:text-amber-300 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/products" className="text-white/80 hover:text-amber-300 transition-colors">
                  Products &amp; Services
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-white/80 hover:text-amber-300 transition-colors">
                  All 26 Categories
                </Link>
              </li>
              <li>
                <Link to="/portfolio" className="text-white/80 hover:text-amber-300 transition-colors">
                  Our Work / Portfolio
                </Link>
              </li>
              <li>
                <Link to="/testimonials" className="text-white/80 hover:text-amber-300 transition-colors">
                  Client Testimonials
                </Link>
              </li>
              <li>
                <Link to="/blog" className="text-white/80 hover:text-amber-300 transition-colors">
                  Advertising Blog
                </Link>
              </li>
              <li>
                <Link to="/contact-us" className="text-white/80 hover:text-amber-300 transition-colors">
                  Contact & Location
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="text-white/80 hover:text-amber-300 transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="text-white/80 hover:text-amber-300 transition-colors">
                  Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => openEnquiryModal()}
                  className="text-amber-300 font-heading font-bold hover:underline inline-flex items-center gap-1"
                >
                  Request a Quote <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Core Advertising Services */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-heading font-black uppercase tracking-[0.2em] text-amber-300 flex items-center gap-2">
              <span className="w-4 h-px bg-amber-400" />
              Core Advertising Solutions
            </h3>
            <ul className="space-y-1.5 text-xs sm:text-sm">
              {topCategories.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    to={`/products?category=${cat.slug}`}
                    className="text-white/80 hover:text-amber-300 transition-colors line-clamp-1"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
              <li className="pt-1">
                <Link
                  to="/products"
                  className="text-xs font-heading font-bold uppercase tracking-wider text-amber-300 hover:underline inline-flex items-center gap-1"
                >
                  Explore All Solutions <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Verified Contact & Location */}
          <div className="lg:col-span-3 space-y-3.5">
            <h3 className="text-xs font-heading font-black uppercase tracking-[0.2em] text-amber-300 flex items-center gap-2">
              <span className="w-4 h-px bg-amber-400" />
              L. B. Nagar, Hyderabad Office
            </h3>

            <div className="space-y-2.5 text-xs sm:text-sm text-white/85">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-amber-300 flex-shrink-0 mt-0.5" />
                <address className="not-italic leading-relaxed">
                  {companyInfo.address.full}
                </address>
              </div>

              <div className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-amber-300 flex-shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  <a
                    href={companyInfo.phoneHref}
                    className="font-heading font-bold text-white hover:text-amber-300 transition-colors block"
                  >
                    {companyInfo.phoneInternational}
                  </a>
                  <a
                    href={companyInfo.secondaryPhoneHref}
                    className="font-heading font-bold text-white hover:text-amber-300 transition-colors block"
                  >
                    {companyInfo.secondaryPhoneInternational}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <Building2 className="w-4 h-4 text-amber-300 flex-shrink-0" />
                <span>Service Coverage: Hyderabad, Telangana &amp; AP</span>
              </div>
            </div>

            <div className="pt-1 flex flex-col sm:flex-row lg:flex-col gap-2">
              <a
                href={buildWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-xs font-heading font-bold uppercase tracking-wider bg-gradient-to-r from-[#1070B0] to-[#2050A0] text-white border border-amber-400/40 hover:from-[#2050A0] hover:to-[#303080] transition-all shadow-lg"
              >
                <MessageCircle className="w-3.5 h-3.5 text-amber-300" />
                <span>WhatsApp: {companyInfo.primaryPhone}</span>
              </a>
              <a
                href={companyInfo.geo.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-xs font-heading font-semibold text-white/90 border border-white/20 hover:border-amber-300 hover:text-amber-300 transition-colors"
              >
                <span>Open in Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar — deeper purple/blue tint */}
      <div className="relative z-10 border-t border-white/15 bg-[#202040]/60 backdrop-blur-sm py-4">
        <div className="container-luxury flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/65">
          <p>
            © {new Date().getFullYear()} <strong className="text-white">{companyInfo.name}</strong>{' '}
            ({companyInfo.brandMotto}). All Rights Reserved.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <SocialLinks size="sm" />
            <span>•</span>
            <Link to="/privacy" className="hover:text-amber-300 transition-colors">
              Privacy Policy
            </Link>
            <span>•</span>
            <Link to="/terms" className="hover:text-amber-300 transition-colors">
              Terms &amp; Conditions
            </Link>
            <span>•</span>
            <a
              href={companyInfo.trustSealUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-amber-300 hover:underline"
            >
              TrustSEAL Verified
            </a>
            <span>•</span>
            <a
              href="/sitemap.xml"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-amber-300 transition-colors"
            >
              XML Sitemap
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}