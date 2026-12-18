import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MessageSquareQuote } from 'lucide-react';
import { useEnquiryModal } from '../../hooks/useEnquiryModal';

export default function ProductCard({ product }) {
  const { openEnquiryModal } = useEnquiryModal();

  return (
    <article className="group bg-surface rounded-xl border border-border flex flex-col justify-between overflow-hidden card-hover-lift hover:border-gold hover:shadow-editorial-lg">
      {/* Product Image */}
      <div>
        <Link
          to={`/products/${product.slug}`}
          className="relative block aspect-[16/11] w-full overflow-hidden bg-ivory-dark"
        >
          <img
            src={product.primaryImage}
            alt={product.altText}
            width="500"
            height="344"
            loading="lazy"
            className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/65 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

          {/* Category Badge in Quotation Blue */}
          <span className="absolute top-2.5 left-2.5 rounded-md bg-gms-gradient text-white text-[10px] font-heading font-bold uppercase tracking-wider px-2.5 py-1 border border-amber-300/40 shadow-sm">
            {product.categoryName}
          </span>

          {/* Verified Price / Custom Quote Pill in Rich Yellow-Gold */}
          {product.hasVerifiedPrice ? (
            <span className="absolute bottom-2.5 right-2.5 rounded-md bg-gold-gradient text-[#0B2545] text-xs font-heading font-extrabold px-2.5 py-1 border border-amber-300 shadow-sm">
              {product.price}
            </span>
          ) : (
            <span className="absolute bottom-2.5 right-2.5 rounded-md bg-gold-gradient text-[#0B2545] text-[10px] font-heading font-extrabold uppercase tracking-wider px-2.5 py-1 border border-amber-300 shadow-sm">
              Custom Quote
            </span>
          )}
        </Link>

        {/* Product Info & Media Ant-Style Rate / Spec Breakdown */}
        <div className="p-4 pb-2.5 space-y-2.5">
          <div>
            <h3 className="font-heading text-base font-bold text-ink leading-snug group-hover:text-brand-indigo transition-colors line-clamp-1">
              <Link to={`/products/${product.slug}`}>{product.name}</Link>
            </h3>

            <p className="mt-1 text-xs text-ink-muted leading-relaxed line-clamp-2">
              {product.description}
            </p>
          </div>

          <div className="pt-2 border-t border-border grid grid-cols-2 gap-2 text-[11px]">
            <div className="bg-ivory rounded-lg p-2 border border-border">
              <span className="text-[9px] font-heading font-bold uppercase tracking-wider text-ink-muted block">
                Base Media Rate
              </span>
              <span className="font-heading font-extrabold text-brand-indigo truncate block">
                {product.hasVerifiedPrice ? product.price : 'Custom Quote'}
              </span>
            </div>
            <div className="bg-ivory rounded-lg p-2 border border-border">
              <span className="text-[9px] font-heading font-bold uppercase tracking-wider text-ink-muted block">
                {Object.keys(product.specs || {})[0] || 'Coverage'}
              </span>
              <span className="font-heading font-bold text-ink truncate block">
                {Object.values(product.specs || {})[0] || 'Hyderabad & TS'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Card Footer Actions */}
      <div className="px-4 pb-4 pt-2 flex items-center gap-2">
        <Link
          to={`/products/${product.slug}`}
          className="flex-1 inline-flex items-center justify-center gap-1 px-3 py-2 rounded-lg text-xs font-heading font-bold uppercase tracking-wider text-brand-indigo bg-ivory border border-border hover:border-brand-indigo hover:bg-brand-indigo hover:text-white transition-all"
        >
          <span>Details</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
        <button
          type="button"
          onClick={() => openEnquiryModal(product.name, product.categoryName)}
          className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-heading font-bold uppercase tracking-wider bg-gms-gradient text-white hover:bg-gms-gradient-hover border border-amber-300/40 transition-all shadow-sm"
        >
          <MessageSquareQuote className="w-3.5 h-3.5 text-amber-300" />
          <span>Get Quote</span>
        </button>
      </div>
    </article>
  );
}
