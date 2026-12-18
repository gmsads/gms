import React, { useState, useEffect, useMemo } from 'react';
import {
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
  PhoneCall,
  MessageCircle,
  ShieldCheck
} from 'lucide-react';
import { products } from '../../data/products';
import { categories } from '../../data/categories';
import { companyInfo } from '../../data/company';
import { submitEnquiryLead, buildWhatsAppLink } from '../../utils/enquiry';
import SocialLinks from './SocialLinks';

export default function EnquiryForm({
  defaultProduct = '',
  defaultCategory = '',
  compact = false,
  darkTheme = false,
  onSuccessCallback = null
}) {
  const spamChallenge = useMemo(() => {
    const a = 4;
    const b = 5;
    return { question: `${a} + ${b}`, answer: String(a + b) };
  }, []);

  const [formData, setFormData] = useState({
    fullName: '',
    mobile: '',
    email: '',
    productService: defaultProduct || defaultCategory || '',
    companyName: '',
    description: '',
    honeypot: '',
    captchaAnswer: ''
  });

  useEffect(() => {
    if (defaultProduct || defaultCategory) {
      setFormData((prev) => ({
        ...prev,
        productService: defaultProduct || defaultCategory
      }));
    }
  }, [defaultProduct, defaultCategory]);

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionResult, setSubmissionResult] = useState(null);

  const validate = () => {
    const newErrors = {};
    if (!formData.fullName.trim() || formData.fullName.trim().length < 2) {
      newErrors.fullName = 'Please enter your full name.';
    }

    const cleanedMobile = formData.mobile.replace(/\D/g, '');
    const indianMobileRegex = /^[6-9]\d{9}$/;
    if (!cleanedMobile) {
      newErrors.mobile = 'Mobile number is required.';
    } else if (!indianMobileRegex.test(cleanedMobile.slice(-10))) {
      newErrors.mobile = 'Enter a valid 10-digit mobile number.';
    }

    if (formData.email.trim()) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email.trim())) {
        newErrors.email = 'Enter a valid email address.';
      }
    }

    if (!formData.productService) {
      newErrors.productService = 'Please select a product or service.';
    }

    if (!formData.description.trim() || formData.description.trim().length < 8) {
      newErrors.description = 'Please briefly describe your requirement.';
    }

    if (formData.captchaAnswer.trim() !== spamChallenge.answer) {
      newErrors.captchaAnswer = `Please enter ${spamChallenge.answer}.`;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.honeypot) return;
    if (!validate()) return;

    setIsSubmitting(true);
    try {
      const result = await submitEnquiryLead(formData);
      setSubmissionResult(result);
      if (onSuccessCallback) onSuccessCallback(result);
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputBase = darkTheme
    ? 'w-full px-3.5 py-2.5 rounded-lg text-xs sm:text-sm bg-primary border border-white/15 text-white placeholder-white/40 focus:outline-none focus:border-sky-400 transition-colors'
    : 'w-full px-3.5 py-2.5 rounded-lg text-xs sm:text-sm bg-ivory/75 border border-border text-ink placeholder-ink-muted/60 focus:outline-none focus:border-brand-indigo focus:bg-white transition-colors';

  const labelBase = darkTheme
    ? 'block text-[11px] font-heading font-bold uppercase tracking-wider text-white/85 mb-1'
    : 'block text-[11px] font-heading font-bold uppercase tracking-wider text-brand-indigo mb-1';

  if (submissionResult) {
    return (
      <div
        className={`p-5 sm:p-6 rounded-xl border ${
          darkTheme
            ? 'bg-secondary border-sky-400/40 text-white'
            : 'bg-ivory border-brand-indigo/30 text-ink'
        }`}
      >
        <div className="flex items-center gap-3 text-gold mb-3">
          <CheckCircle2 className="w-7 h-7 flex-shrink-0" />
          <div>
            <span className="text-[11px] font-heading font-bold uppercase tracking-widest block">
              Enquiry Logged • Ref #{submissionResult.referenceId}
            </span>
            <h3
              className={`font-heading text-lg font-bold ${
                darkTheme ? 'text-white' : 'text-ink'
              }`}
            >
              Thank You, {formData.fullName}!
            </h3>
          </div>
        </div>

        <p
          className={`text-xs sm:text-sm leading-relaxed mb-4 ${
            darkTheme ? 'text-white/80' : 'text-ink-muted'
          }`}
        >
          Your requirement for{' '}
          <strong className={darkTheme ? 'text-sky-300' : 'text-brand-indigo'}>
            {formData.productService}
          </strong>{' '}
          has been recorded for our L. B. Nagar, Hyderabad desk. You can also connect immediately
          via WhatsApp or phone below:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <a
            href={submissionResult.whatsappFollowupUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-xs font-heading font-bold uppercase tracking-wider bg-gms-gradient text-white hover:bg-gms-gradient-hover transition-all"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Send via WhatsApp</span>
          </a>
          <a
            href={companyInfo.phoneHref}
            className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-xs font-heading font-bold uppercase tracking-wider border transition-colors ${
              darkTheme
                ? 'border-white/25 text-white hover:border-sky-300'
                : 'border-brand-indigo text-brand-indigo hover:bg-brand-indigo hover:text-white'
            }`}
          >
            <PhoneCall className="w-4 h-4" />
            <span>Call {companyInfo.primaryPhone}</span>
          </a>
        </div>

        <button
          type="button"
          onClick={() => {
            setSubmissionResult(null);
            setFormData((prev) => ({
              ...prev,
              description: '',
              captchaAnswer: ''
            }));
          }}
          className={`mt-3 text-xs underline underline-offset-4 ${
            darkTheme ? 'text-white/60 hover:text-white' : 'text-ink-muted hover:text-brand-indigo'
          }`}
        >
          Submit another requirement
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-3">
      {/* Honeypot */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website_url_hp">Do not fill this field</label>
        <input
          id="website_url_hp"
          type="text"
          name="honeypot"
          tabIndex="-1"
          autoComplete="off"
          value={formData.honeypot}
          onChange={handleChange}
        />
      </div>

      {/* Row 1: Full Name & Mobile Number */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label htmlFor="enquiry-fullName" className={labelBase}>
            Full Name <span className="text-gold">*</span>
          </label>
          <input
            id="enquiry-fullName"
            type="text"
            name="fullName"
            autoComplete="name"
            placeholder="Your full name"
            value={formData.fullName}
            onChange={handleChange}
            className={`${inputBase} ${errors.fullName ? 'border-red-500' : ''}`}
          />
          {errors.fullName && (
            <p className="mt-1 text-[11px] text-red-500 flex items-center gap-1">
              <AlertCircle className="w-3 h-3 flex-shrink-0" />
              <span>{errors.fullName}</span>
            </p>
          )}
        </div>

        <div>
          <label htmlFor="enquiry-mobile" className={labelBase}>
            Mobile Number (+91) <span className="text-gold">*</span>
          </label>
          <input
            id="enquiry-mobile"
            type="tel"
            inputMode="tel"
            name="mobile"
            autoComplete="tel"
            placeholder="10-digit mobile number"
            maxLength={14}
            value={formData.mobile}
            onChange={handleChange}
            className={`${inputBase} ${errors.mobile ? 'border-red-500' : ''}`}
          />
          {errors.mobile && (
            <p className="mt-1 text-[11px] text-red-500 flex items-center gap-1">
              <AlertCircle className="w-3 h-3 flex-shrink-0" />
              <span>{errors.mobile}</span>
            </p>
          )}
        </div>
      </div>

      {/* Row 2: Email & Company Name */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label htmlFor="enquiry-email" className={labelBase}>
            Email Address <span className="opacity-60 font-normal">(Optional)</span>
          </label>
          <input
            id="enquiry-email"
            type="email"
            inputMode="email"
            name="email"
            autoComplete="email"
            placeholder="name@company.com"
            value={formData.email}
            onChange={handleChange}
            className={`${inputBase} ${errors.email ? 'border-red-500' : ''}`}
          />
          {errors.email && (
            <p className="mt-1 text-[11px] text-red-500 flex items-center gap-1">
              <AlertCircle className="w-3 h-3 flex-shrink-0" />
              <span>{errors.email}</span>
            </p>
          )}
        </div>

        <div>
          <label htmlFor="enquiry-companyName" className={labelBase}>
            Company / Brand <span className="opacity-60 font-normal">(Optional)</span>
          </label>
          <input
            id="enquiry-companyName"
            type="text"
            name="companyName"
            autoComplete="organization"
            placeholder="Your business or brand"
            value={formData.companyName}
            onChange={handleChange}
            className={inputBase}
          />
        </div>
      </div>

      {/* Row 3: Select Product / Service + Spam Check side-by-side (Zero wasted space) */}
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
        <div className="sm:col-span-8">
          <label htmlFor="enquiry-productService" className={labelBase}>
            Select Product / Service <span className="text-gold">*</span>
          </label>
          <select
            id="enquiry-productService"
            name="productService"
            value={formData.productService}
            onChange={handleChange}
            className={`${inputBase} ${errors.productService ? 'border-red-500' : ''}`}
          >
            <option value="" className="text-ink bg-white">
              -- Choose Product or Advertising Service --
            </option>
            <optgroup label="Service Categories" className="text-ink bg-white font-semibold">
              {categories.map((cat) => (
                <option key={cat.slug} value={cat.name} className="text-ink bg-white">
                  {cat.name} ({cat.productCount} options)
                </option>
              ))}
            </optgroup>
            <optgroup label="All Specific Products & Services" className="text-ink bg-white">
              {products.map((prod) => (
                <option key={prod.id} value={prod.name} className="text-ink bg-white">
                  {prod.name} {prod.hasVerifiedPrice ? `— ${prod.price}` : ''}
                </option>
              ))}
            </optgroup>
          </select>
          {errors.productService && (
            <p className="mt-1 text-[11px] text-red-500 flex items-center gap-1">
              <AlertCircle className="w-3 h-3 flex-shrink-0" />
              <span>{errors.productService}</span>
            </p>
          )}
        </div>

        <div className="sm:col-span-4">
          <label htmlFor="enquiry-captcha" className={labelBase}>
            Verify: {spamChallenge.question} = ? <span className="text-gold">*</span>
          </label>
          <input
            id="enquiry-captcha"
            type="text"
            inputMode="numeric"
            name="captchaAnswer"
            placeholder="Sum"
            value={formData.captchaAnswer}
            onChange={handleChange}
            className={`${inputBase} ${errors.captchaAnswer ? 'border-red-500' : ''}`}
          />
          {errors.captchaAnswer && (
            <p className="mt-1 text-[11px] text-red-500 flex items-center gap-1">
              <AlertCircle className="w-3 h-3 flex-shrink-0" />
              <span>{errors.captchaAnswer}</span>
            </p>
          )}
        </div>
      </div>

      {/* Row 4: Compact Requirement Description */}
      <div>
        <label htmlFor="enquiry-description" className={labelBase}>
          Requirement Details <span className="text-gold">*</span>
        </label>
        <textarea
          id="enquiry-description"
          name="description"
          rows={compact ? 2 : 3}
          placeholder="Quantity, campaign duration, target locations in Hyderabad, or custom board size..."
          value={formData.description}
          onChange={handleChange}
          className={`${inputBase} resize-y ${errors.description ? 'border-red-500' : ''}`}
        />
        {errors.description && (
          <p className="mt-1 text-[11px] text-red-500 flex items-center gap-1">
            <AlertCircle className="w-3 h-3 flex-shrink-0" />
            <span>{errors.description}</span>
          </p>
        )}
      </div>

      {/* Row 5: Submit Action + Instant WhatsApp Bar */}
      <div className="pt-1 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5">
        <button
          type="submit"
          disabled={isSubmitting}
          className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg text-xs font-heading font-bold uppercase tracking-wider bg-gms-gradient text-white hover:bg-gms-gradient-hover transition-all shadow-gold-glow disabled:opacity-60"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Submitting...</span>
            </>
          ) : (
            <>
              <Send className="w-3.5 h-3.5" />
              <span>Request Official Quote</span>
            </>
          )}
        </button>

        <a
          href={buildWhatsAppLink({
            productName: formData.productService,
            customMessage: formData.description
              ? `Hello GMS, I am interested in ${formData.productService || 'your services'}. Requirement: ${formData.description}`
              : ''
          })}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-lg text-xs font-heading font-bold text-brand-indigo bg-ivory border border-border hover:border-gold transition-colors"
        >
          <MessageCircle className="w-4 h-4 text-emerald-600" />
          <span>WhatsApp Desk</span>
        </a>
      </div>

      <div
        className={`pt-2 border-t flex flex-wrap items-center justify-between gap-2 text-[11px] ${
          darkTheme ? 'border-white/10 text-white/60' : 'border-border text-ink-muted'
        }`}
      >
        <span className="inline-flex items-center gap-1">
          <ShieldCheck className="w-3.5 h-3.5 text-gold" />
          10+ Years Experience • 100% On-Time Delivery
        </span>
        <div className="flex items-center gap-2.5 flex-wrap">
          <SocialLinks size="sm" />
          <span className="font-heading font-bold text-brand-indigo">
            Direct: {companyInfo.primaryPhone}
          </span>
        </div>
      </div>
    </form>
  );
}
