import React from 'react';
import { Phone, MessageCircle, MessageSquareQuote } from 'lucide-react';
import { companyInfo } from '../../data/company';
import { buildWhatsAppLink } from '../../utils/enquiry';
import { useEnquiryModal } from '../../hooks/useEnquiryModal';
import { GMS_SOCIAL_ITEMS } from '../common/SocialLinks';

export default function FloatingActions() {
  const { openEnquiryModal } = useEnquiryModal();

  return (
    <>
      {/* Sticky Right-Center Floating Social Media Bar on All Pages */}
      <div
        aria-label="Global Marketing Solutions Official Social Media Links"
        className="fixed right-2 sm:right-3 top-1/2 -translate-y-1/2 z-40 flex flex-col gap-2 sm:gap-1.5 p-1.5 rounded-xl bg-white/90 backdrop-blur-md border border-border shadow-editorial"
      >
        {GMS_SOCIAL_ITEMS.map((item) => (
          <a
            key={item.id}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Global Marketing Solutions on ${item.label}`}
            title={item.label}
            style={item.style}
            className="w-8 h-8 rounded-lg text-white flex items-center justify-center shadow-sm hover:scale-110 transition-transform"
          >
            {item.svg}
          </a>
        ))}
      </div>

      {/* Desktop Floating WhatsApp Button */}
      <div className="hidden md:flex fixed bottom-5 right-5 z-40 flex-col gap-3 items-end">
        <a
          href={buildWhatsAppLink()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with Global Marketing Solutions on WhatsApp"
          className="group flex items-center gap-2 rounded-full bg-gms-gradient text-white pl-4 pr-5 py-3 border border-amber-300/60 shadow-editorial-lg hover:bg-gms-gradient-hover transition-all"
        >
          <span className="w-2 h-2 rounded-full bg-amber-300 animate-pulse" />
          <MessageCircle className="w-4 h-4 text-amber-300" />
          <span className="text-xs font-heading font-bold uppercase tracking-wider">
            WhatsApp: {companyInfo.primaryPhone}
          </span>
        </a>
      </div>

      {/* Mobile Sticky Bottom Action Bar in Quotation Blue + Rich Yellow-Gold */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-gms-gradient border-t border-amber-300/40 grid grid-cols-3 divide-x divide-white/15 shadow-editorial-lg">
        <a
          href={companyInfo.phoneHref}
          className="min-h-[48px] py-2.5 px-2 flex flex-col items-center justify-center gap-0.5 text-white active:bg-secondary"
        >
          <Phone className="w-4 h-4 text-amber-300" />
          <span className="text-[10px] font-heading font-bold uppercase tracking-wider">
            Call {companyInfo.primaryPhone}
          </span>
        </a>
        <a
          href={buildWhatsAppLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="min-h-[48px] py-2.5 px-2 flex flex-col items-center justify-center gap-0.5 text-white active:bg-secondary"
        >
          <MessageCircle className="w-4 h-4 text-amber-300" />
          <span className="text-[10px] font-heading font-bold uppercase tracking-wider">
            WhatsApp
          </span>
        </a>
        <button
          type="button"
          onClick={() => openEnquiryModal()}
          className="min-h-[48px] py-2.5 px-2 flex flex-col items-center justify-center gap-0.5 bg-gold-gradient text-[#0B2545] active:opacity-90"
        >
          <MessageSquareQuote className="w-4 h-4" />
          <span className="text-[10px] font-heading font-extrabold uppercase tracking-wider">
            Get Quote
          </span>
        </button>
      </div>
    </>
  );
}
