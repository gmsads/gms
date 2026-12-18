import React, { useEffect } from 'react';
import { X, ShieldCheck } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useEnquiryModal } from '../../hooks/useEnquiryModal';
import EnquiryForm from './EnquiryForm';
import { companyInfo } from '../../data/company';

export default function EnquiryModal() {
  const { modalState, closeEnquiryModal } = useEnquiryModal();

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') closeEnquiryModal();
    };
    if (modalState.isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [modalState.isOpen, closeEnquiryModal]);

  return (
    <AnimatePresence>
      {modalState.isOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-4 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="enquiry-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-primary/80 backdrop-blur-sm"
            onClick={closeEnquiryModal}
          />

          {/* Modal Content */}
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-xl bg-surface rounded-2xl border border-border shadow-editorial-lg overflow-hidden my-auto max-h-[92vh] flex flex-col"
          >
            {/* Header in Authentic GMS Logo Gradient */}
            <div className="bg-gms-gradient px-5 py-4 sm:px-6 sm:py-5 flex items-start justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-1.5 text-sky-200 text-[10px] font-heading font-bold uppercase tracking-[0.18em] mb-0.5">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Direct Manufacturer & Agency Quote</span>
                </div>
                <h2
                  id="enquiry-modal-title"
                  className="font-heading text-lg sm:text-xl font-extrabold text-white"
                >
                  {modalState.defaultProduct
                    ? `Enquire: ${modalState.defaultProduct}`
                    : 'Request a Custom Campaign Quote'}
                </h2>
                <p className="text-xs text-white/85 mt-0.5">
                  L. B. Nagar, Hyderabad Desk • Call:{' '}
                  <a href={companyInfo.phoneHref} className="text-sky-200 font-bold hover:underline">
                    {companyInfo.phoneInternational}
                  </a>
                </p>
              </div>
              <button
                type="button"
                onClick={closeEnquiryModal}
                aria-label="Close quote modal"
                className="p-1.5 rounded-lg text-white/80 hover:text-white hover:bg-white/15 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <div className="p-5 sm:p-6 overflow-y-auto">
              <EnquiryForm
                defaultProduct={modalState.defaultProduct}
                defaultCategory={modalState.defaultCategory}
                compact
              />
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
