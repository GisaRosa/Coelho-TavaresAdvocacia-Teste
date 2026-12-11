import React, { useEffect } from 'react';
import { siteConfig } from '@/data/siteConfig';
import type { BreadcrumbItem } from '@/components/ui/Breadcrumbs';

interface SEOHeadProps {
  title: string;
  description: string;
  canonicalPath: string;
  ogType?: 'website' | 'article';
  ogImage?: string;
  breadcrumbs?: BreadcrumbItem[];
  customJsonLd?: Record<string, unknown>[];
}

export const SEOHead: React.FC<SEOHeadProps> = ({
  title,
  description,
  canonicalPath,
  ogType = 'website',
  ogImage = '/images/hero-escritorio.webp',
  breadcrumbs,
  customJsonLd = [],
}) => {
  const baseUrl = siteConfig.siteUrl.replace(/\/$/, '');
  const canonicalUrl = `${baseUrl}${canonicalPath === '/' ? '' : canonicalPath}`;
  const fullImageUrl = ogImage.startsWith('http') ? ogImage : `${baseUrl}${ogImage}`;

  useEffect(() => {
    document.title = title;

    const upsertMeta = (selector: string, attrName: 'name' | 'property', attrVal: string, content: string) => {
      let el = document.head.querySelector<HTMLMetaElement>(selector);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attrName, attrVal);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    upsertMeta('meta[name="description"]', 'name', 'description', description);
    upsertMeta('meta[property="og:title"]', 'property', 'og:title', title);
    upsertMeta('meta[property="og:description"]', 'property', 'og:description', description);
    upsertMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    upsertMeta('meta[property="og:type"]', 'property', 'og:type', ogType);
    upsertMeta('meta[property="og:image"]', 'property', 'og:image', fullImageUrl);
    upsertMeta('meta[property="og:locale"]', 'property', 'og:locale', 'pt_BR');
    upsertMeta('meta[property="og:site_name"]', 'property', 'og:site_name', siteConfig.firmName);
    upsertMeta('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary_large_image');
    upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', title);
    upsertMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);

    let linkCanonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!linkCanonical) {
      linkCanonical = document.createElement('link');
      linkCanonical.setAttribute('rel', 'canonical');
      document.head.appendChild(linkCanonical);
    }
    linkCanonical.setAttribute('href', canonicalUrl);
  }, [title, description, canonicalUrl, ogType, fullImageUrl]);

  // Build verified Schema.org @graph (only verified facts, never inventing ratings, phones or unconfirmed street addresses)
  const hqUnit = siteConfig.units[0];
  const organizationNode: Record<string, unknown> = {
    '@type': 'Organization',
    '@id': `${baseUrl}/#organization`,
    name: siteConfig.firmName,
    url: baseUrl,
    telephone: '+55-81-99627-8105',
    contactPoint: siteConfig.generalContact.phones.map((p) => ({
      '@type': 'ContactPoint',
      telephone: p.rawDigits,
      contactType: 'customer service',
      areaServed: 'BR',
      availableLanguage: ['Portuguese'],
    })),
    logo: {
      '@type': 'ImageObject',
      url: `${baseUrl}${siteConfig.brandAssets.logoStackedLight}`,
    },
    sameAs: [siteConfig.social.instagramUrl],
  };

  const headquartersLegalServiceNode: Record<string, unknown> = {
    '@type': 'LegalService',
    '@id': `${baseUrl}/escritorio-santa-cruz-do-capibaribe#legalservice`,
    name: `${siteConfig.firmName} • Santa Cruz do Capibaribe`,
    parentOrganization: { '@id': `${baseUrl}/#organization` },
    url: `${baseUrl}/escritorio-santa-cruz-do-capibaribe`,
    telephone: '+55-81-99627-8105',
    image: `${baseUrl}/images/santa-cruz-panorama.webp`,
    address: {
      '@type': 'PostalAddress',
      streetAddress: `${hqUnit.address.street}, ${hqUnit.address.number}, ${hqUnit.address.complement}`,
      addressLocality: hqUnit.city,
      addressRegion: hqUnit.stateCode,
      postalCode: hqUnit.address.postalCode,
      addressCountry: 'BR',
    },
    areaServed: [
      { '@type': 'City', name: 'Santa Cruz do Capibaribe' },
      { '@type': 'City', name: 'Caruaru' },
      { '@type': 'AdministrativeArea', name: 'Pernambuco' },
    ],
  };

  const caruaruUnit = siteConfig.units[1];
  const caruaruLegalServiceNode: Record<string, unknown> = {
    '@type': 'LegalService',
    '@id': `${baseUrl}/escritorio-caruaru#legalservice`,
    name: `${siteConfig.firmName} • Caruaru`,
    parentOrganization: { '@id': `${baseUrl}/#organization` },
    url: `${baseUrl}/escritorio-caruaru`,
    telephone: '+55-81-99627-8105',
    image: `${baseUrl}/images/caruaru-panorama.webp`,
    address: {
      '@type': 'PostalAddress',
      streetAddress: `${caruaruUnit.address.street}, ${caruaruUnit.address.number}, ${caruaruUnit.address.complement}`,
      addressLocality: caruaruUnit.city,
      addressRegion: caruaruUnit.stateCode,
      postalCode: caruaruUnit.address.postalCode,
      addressCountry: 'BR',
    },
    areaServed: [
      { '@type': 'City', name: 'Caruaru' },
      { '@type': 'AdministrativeArea', name: 'Pernambuco' },
    ],
  };

  const graph: Record<string, unknown>[] = [
    organizationNode,
    headquartersLegalServiceNode,
    caruaruLegalServiceNode,
  ];

  if (breadcrumbs && breadcrumbs.length > 0) {
    const fullTrail = [{ label: 'Início', to: '/' }, ...breadcrumbs];
    graph.push({
      '@type': 'BreadcrumbList',
      '@id': `${canonicalUrl}#breadcrumb`,
      itemListElement: fullTrail.map((item, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: item.label,
        item: item.to ? `${baseUrl}${item.to === '/' ? '' : item.to}` : canonicalUrl,
      })),
    });
  }

  for (const node of customJsonLd) {
    graph.push(node);
  }

  const jsonLdPayload = {
    '@context': 'https://schema.org',
    '@graph': graph,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdPayload) }}
    />
  );
};
