import { companyInfo } from '../data/company';

// Connected Website Leads Webhook URL
export const GOOGLE_SHEET_WEB_APP_URL =
  'https://api.globalmarketingsolutions.in/api/webhooks/leads/website/dccb86a26edc3054c5bef7990f347615e12a9ed5';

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
  let webhookForwarded = false;

  const sourcePage = typeof window !== 'undefined' ? window.location.pathname : '/';

  // Save enquiry to MongoDB backend (which also forwards server-to-server to the Leads Webhook without CORS issues)
  try {
    const rawApiBase =
      (typeof import.meta !== 'undefined' && import.meta.env?.VITE_API_URL) || '';
    const apiBase = String(rawApiBase).trim().replace(/\/+$/, '');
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
      try {
        const dbData = await dbRes.json();
        webhookForwarded = Boolean(dbData?.webhookForwarded);
      } catch {
        // ignore JSON parse errors
      }
    }
  } catch {
    // non-blocking — fallback below if backend is unreachable
  }

  // Only call webhook directly from browser if backend did not already handle it (e.g. local frontend-only dev)
  if (!backendSubmitted && !webhookForwarded) {
    try {
      const response = await fetch(GOOGLE_SHEET_WEB_APP_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          ...sheetPayload,
          name: sheetPayload.fullName,
          phone: sheetPayload.mobile,
          company: sheetPayload.companyName,
          service: sheetPayload.productService,
          message: sheetPayload.description,
          sourcePage
        })
      });

      if (response.ok) {
        backendSubmitted = true;
      }
    } catch {
      // keep backendSubmitted state as-is
    }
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
