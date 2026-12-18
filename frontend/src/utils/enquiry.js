import { companyInfo } from '../data/company';

// Connected Google Apps Script Web App URL for "GMS Website Leads" Google Sheet
export const GOOGLE_SHEET_WEB_APP_URL =
  'https://script.google.com/macros/s/AKfycbyWNxBCE1z3qpKDrqQKjhyYtBbdm8grUo3iPRsDHvb9luOAU5YZC88I0Q83J5epmzBi7A/exec';

/**
 * Generates a pre-populated WhatsApp Business click-to-chat URL
 */
export function buildWhatsAppLink({
  productName = '',
  categoryName = '',
  customMessage = ''
} = {}) {
  const phone = companyInfo.whatsappNumber;
  let text = customMessage;

  if (!text) {
    if (productName) {
      text = `Hello Global Marketing Solutions (GMS), I am interested in "${productName}"${categoryName ? ` (${categoryName})` : ''} listed on globalmarketingsolutions.in. Please share the latest quotation and campaign details.`;
    } else if (categoryName) {
      text = `Hello Global Marketing Solutions (GMS), I am enquiring about your "${categoryName}" solutions on globalmarketingsolutions.in. Please share quotation details.`;
    } else {
      text = `Hello Global Marketing Solutions (GMS), I visited globalmarketingsolutions.in and would like to request a quote for our brand advertising requirements in Hyderabad.`;
    }
  }

  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
}

/**
 * Submits an enquiry directly to the connected "GMS Website Leads" Google Sheet
 * via Google Apps Script Web App, with local backup storage and WhatsApp follow-up link.
 */
export async function submitEnquiryLead(formData) {
  const {
    fullName,
    mobile,
    email,
    productService,
    companyName,
    description
  } = formData;

  const referenceId = `GMS-${Date.now().toString().slice(-6)}`;

  const sheetPayload = {
    referenceId,
    fullName: fullName.trim(),
    mobile: mobile.replace(/\D/g, '').slice(-10),
    email: email ? email.trim() : '',
    companyName: companyName ? companyName.trim() : '',
    productService: productService || 'General Advertising Enquiry',
    description: description.trim()
  };

  let backendSubmitted = false;

  // Save enquiry to MongoDB backend for Admin Dashboard tracking
  try {
    const rawApiBase =
      (typeof import.meta !== 'undefined' && import.meta.env?.VITE_API_URL) || '';
    const apiBase = String(rawApiBase).trim().replace(/\/+$/, '');
    const sourcePage = typeof window !== 'undefined' ? window.location.pathname : '/';
    const dbRes = await fetch(`${apiBase}/api/enquiries`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        ...sheetPayload,
        sourcePage
      })
    });
    if (dbRes.ok) {
      backendSubmitted = true;
    }
  } catch {
    // non-blocking — Google Sheet submission continues below
  }

  try {
    // Use text/plain so browsers send a simple POST without CORS preflight while Apps Script still receives JSON in e.postData.contents
    const response = await fetch(GOOGLE_SHEET_WEB_APP_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'text/plain;charset=utf-8'
      },
      body: JSON.stringify(sheetPayload)
    });

    if (response.ok) {
      backendSubmitted = true;
    }
  } catch {
    // keep backendSubmitted true if MongoDB succeeded
  }

  // Persist locally in browser storage as a backup log
  try {
    const existing = JSON.parse(localStorage.getItem('gms_enquiries') || '[]');
    existing.unshift({
      id: referenceId,
      timestamp: new Date().toISOString(),
      ...sheetPayload,
      backendSubmitted
    });
    localStorage.setItem('gms_enquiries', JSON.stringify(existing.slice(0, 25)));
  } catch {
    // ignore storage errors
  }

  const whatsappFollowupUrl = buildWhatsAppLink({
    productName: productService,
    customMessage:
      `Hello GMS Team,\n\nI have submitted an enquiry on globalmarketingsolutions.in:\n` +
      `• *Name:* ${fullName}\n` +
      `• *Mobile:* +91 ${mobile}\n` +
      (companyName ? `• *Company:* ${companyName}\n` : '') +
      (email ? `• *Email:* ${email}\n` : '') +
      `• *Service:* ${productService || 'Advertising & Branding'}\n` +
      `• *Requirement:* ${description}\n\nPlease share the quotation and next steps.`
  });

  return {
    success: true,
    referenceId,
    backendSubmitted,
    whatsappFollowupUrl
  };
}
