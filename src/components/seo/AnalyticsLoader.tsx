import React, { useEffect } from 'react';
import { siteConfig } from '@/data/siteConfig';

export const AnalyticsLoader: React.FC = () => {
  useEffect(() => {
    const initAnalyticsIfConsented = () => {
      const consent = window.localStorage.getItem('ct_cookie_consent');
      if (consent !== 'accepted') return;

      const { ga4Id, gtmId } = siteConfig.analytics;

      if (ga4Id && !document.getElementById('ct-ga4-script')) {
        const s = document.createElement('script');
        s.id = 'ct-ga4-script';
        s.async = true;
        s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(ga4Id)}`;
        document.head.appendChild(s);

        window.dataLayer = window.dataLayer || [];
        window.gtag = function gtag(...args: unknown[]) {
          window.dataLayer?.push({ event: 'gtag_call', args });
        };
        window.gtag('js', new Date());
        window.gtag('config', ga4Id, { anonymize_ip: true });
      }

      if (gtmId && !document.getElementById('ct-gtm-script')) {
        const s = document.createElement('script');
        s.id = 'ct-gtm-script';
        s.async = true;
        s.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(gtmId)}`;
        document.head.appendChild(s);
      }
    };

    initAnalyticsIfConsented();
    window.addEventListener('ct:consent-updated', initAnalyticsIfConsented);
    return () => {
      window.removeEventListener('ct:consent-updated', initAnalyticsIfConsented);
    };
  }, []);

  return null;
};
