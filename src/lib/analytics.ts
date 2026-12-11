/**
 * GA4 & GTM Event Tracking + Security Input Sanitization Utilities
 * Preparado para integração via variáveis de ambiente VITE_GTM_ID / VITE_GA4_ID
 */

export type AnalyticsEventName =
  | 'click_whatsapp'
  | 'click_phone'
  | 'click_email'
  | 'submit_contact_form'
  | 'navigate_specialty'
  | 'interact_unit';

interface DataLayerEvent {
  event: string;
  [key: string]: unknown;
}

declare global {
  interface Window {
    dataLayer?: DataLayerEvent[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function trackEvent(
  eventName: AnalyticsEventName,
  params: Record<string, string | boolean | number> = {}
): void {
  if (typeof window === 'undefined') return;

  // Consent check (LGPD)
  const consent = window.localStorage.getItem('ct_cookie_consent');
  const analyticsAllowed = consent === 'accepted';

  const payload: DataLayerEvent = {
    event: eventName,
    timestamp: new Date().toISOString(),
    ...params,
  };

  if (analyticsAllowed) {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push(payload);

    if (typeof window.gtag === 'function') {
      window.gtag('event', eventName, params);
    }
  }
}

/**
 * Sanitiza entradas de texto do usuário no cliente removendo tags HTML,
 * caracteres de controle e espaços excedentes (LGPD / Segurança).
 */
export function sanitizeInput(raw: string, maxLength = 600): string {
  return raw
    .replace(/<[^>]*>/g, '')
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .replace(/[<>]/g, '')
    .trim()
    .slice(0, maxLength);
}

export function isValidEmail(email: string): boolean {
  const clean = email.trim();
  if (clean.length > 160) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(clean);
}

export function isValidBrazilPhone(phone: string): boolean {
  const digits = phone.replace(/\D/g, '');
  return digits.length >= 10 && digits.length <= 13;
}
