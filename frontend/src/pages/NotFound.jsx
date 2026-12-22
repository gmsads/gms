import React from 'react';
import { Link } from 'react-router-dom';
import { Home, ArrowRight, PhoneCall } from 'lucide-react';
import SEOHead from '../components/common/SEOHead';
import { companyInfo } from '../data/company';

export default function NotFound() {
  return (
    <>
      <SEOHead
        title="404 — Page Not Found | Global Marketing Solutions (GMS)"
        description="The page you are looking for could not be found. Explore Global Marketing Solutions (GMS) advertising, signage, transit branding, and printing services in Hyderabad."
        canonicalPath="/404"
        noindex
      />

      <section className="min-h-[65vh] flex items-center justify-center bg-ivory py-16 px-4">
        <div className="max-w-xl w-full bg-surface rounded-2xl border border-border shadow-editorial p-8 sm:p-10 text-center space-y-5">
          <span className="inline-block px-3 py-1 rounded-full bg-amber-100 border border-amber-300 text-amber-900 text-xs font-heading font-black uppercase tracking-widest">
            Error 404
          </span>

          <h1 className="font-heading text-3xl sm:text-4xl font-black text-ink">
            Page Not Found
          </h1>

          <p className="text-sm text-ink-muted leading-relaxed">
            The page you requested does not exist or may have moved. Use the links below to browse
            our advertising, signage, transit branding, and printing services in Hyderabad.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gms-gradient text-white font-heading font-bold text-xs uppercase tracking-wider shadow-sm hover:opacity-95 transition-opacity"
            >
              <Home className="w-4 h-4" />
              <span>Go to Homepage</span>
            </Link>

            <Link
              to="/products"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-ivory border border-border text-ink hover:border-brand-indigo hover:text-brand-indigo font-heading font-bold text-xs uppercase tracking-wider transition-colors"
            >
              <span>Browse Services</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <a
              href={companyInfo.phoneHref}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-50 border border-amber-300 text-amber-900 font-heading font-bold text-xs uppercase tracking-wider hover:bg-amber-100 transition-colors"
            >
              <PhoneCall className="w-4 h-4" />
              <span>Call {companyInfo.primaryPhone}</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
