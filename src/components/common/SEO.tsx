import React from 'react';
import { Helmet } from 'react-helmet-async';
import { BUSINESS_CONFIG } from '../../config/business';
import { ACTIVE_SOCIAL_LINKS } from '../../config/socialLinks';

export interface BreadcrumbItem {
  name: string;
  path: string;
}

interface SEOProps {
  title: string;
  description: string;
  keywords?: string[];
  path?: string;
  ogImage?: string;
  breadcrumbs?: BreadcrumbItem[];
  type?: 'website' | 'article';
  noIndex?: boolean;
}

export const SEO: React.FC<SEOProps> = ({
  title,
  description,
  keywords = [],
  path = '/',
  ogImage = '/images/travel/dubai-skyline.webp',
  breadcrumbs,
  type = 'website',
  noIndex = false,
}) => {
  const baseUrl = BUSINESS_CONFIG.siteUrl.replace(/\/+$/, '');
  const canonicalUrl = baseUrl ? `${baseUrl}${path}` : undefined;
  const resolvedOgImage = baseUrl && ogImage.startsWith('/') ? `${baseUrl}${ogImage}` : ogImage;

  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: BUSINESS_CONFIG.name,
    slogan: BUSINESS_CONFIG.tagline,
    description: BUSINESS_CONFIG.description,
    email: BUSINESS_CONFIG.emails.general,
    telephone: [BUSINESS_CONFIG.phones.primary.display, BUSINESS_CONFIG.phones.secondary.display],
    ...(ACTIVE_SOCIAL_LINKS.length > 0
      ? { sameAs: ACTIVE_SOCIAL_LINKS.map((s) => s.url) }
      : {}),
    ...(baseUrl ? { url: baseUrl } : {}),
  };

  const travelAgencySchema = {
    '@context': 'https://schema.org',
    '@type': 'TravelAgency',
    name: BUSINESS_CONFIG.name,
    description: BUSINESS_CONFIG.description,
    email: BUSINESS_CONFIG.emails.general,
    telephone: BUSINESS_CONFIG.phones.primary.display,
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: BUSINESS_CONFIG.phones.primary.display,
        contactType: 'customer service',
        email: BUSINESS_CONFIG.emails.general,
      },
      {
        '@type': 'ContactPoint',
        telephone: BUSINESS_CONFIG.phones.secondary.display,
        contactType: 'visa assistance',
        email: BUSINESS_CONFIG.emails.visa,
      },
    ],
    ...(baseUrl ? { url: baseUrl } : {}),
  };

  const breadcrumbSchema =
    breadcrumbs && breadcrumbs.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: breadcrumbs.map((crumb, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: crumb.name,
            ...(baseUrl ? { item: `${baseUrl}${crumb.path}` } : {}),
          })),
        }
      : null;

  return (
    <Helmet>
      <html lang="en" />
      <title>{title}</title>
      <meta name="description" content={description} />
      {keywords.length > 0 && <meta name="keywords" content={keywords.join(', ')} />}
      {noIndex && <meta name="robots" content="noindex, nofollow" />}
      {canonicalUrl && <link rel="canonical" href={canonicalUrl} />}

      <meta property="og:site_name" content={BUSINESS_CONFIG.name} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={type} />
      {canonicalUrl && <meta property="og:url" content={canonicalUrl} />}
      {resolvedOgImage && <meta property="og:image" content={resolvedOgImage} />}

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      {resolvedOgImage && <meta name="twitter:image" content={resolvedOgImage} />}

      <script type="application/ld+json">{JSON.stringify(organizationSchema)}</script>
      <script type="application/ld+json">{JSON.stringify(travelAgencySchema)}</script>
      {breadcrumbSchema && (
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
      )}
    </Helmet>
  );
};
