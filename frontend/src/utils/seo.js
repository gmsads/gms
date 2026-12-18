import { companyInfo } from '../data/company.js';

/**
 * Generates Organization + LocalBusiness + WebSite JSON-LD schemas using verified company data.
 */
export function getGlobalSchemas() {
  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${companyInfo.canonicalBase}/#organization`,
    name: companyInfo.name,
    alternateName: `${companyInfo.shortName} - ${companyInfo.brandMotto}`,
    slogan: companyInfo.tagline,
    url: `${companyInfo.canonicalBase}/`,
    logo: `${companyInfo.canonicalBase}${companyInfo.logo.primary}`,
    founder: {
      '@type': 'Person',
      name: companyInfo.ceo
    },
    description: `${companyInfo.tagline} Backed by 10+ years of experience and 5K+ happy customers in Hyderabad, Telangana, Global Marketing Solutions (GMS) is a 1-stop solution for Mobile Van Advertising, Auto Rickshaw Branding, Outdoor Hoardings, LED & Acrylic Sign Boards, Sky Balloons, Canopies, and Commercial Printing Services with 100% on-time delivery.`,
    address: {
      '@type': 'PostalAddress',
      streetAddress: companyInfo.address.streetAddress,
      addressLocality: companyInfo.address.locality,
      addressRegion: companyInfo.address.region,
      postalCode: companyInfo.address.postalCode,
      addressCountry: companyInfo.address.country
    },
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: `+91-${companyInfo.primaryPhone}`,
        contactType: 'sales',
        areaServed: ['Hyderabad', 'Telangana', 'Andhra Pradesh', 'IN'],
        availableLanguage: ['English', 'Hindi', 'Telugu']
      },
      {
        '@type': 'ContactPoint',
        telephone: `+91-${companyInfo.secondaryPhone}`,
        contactType: 'customer service',
        areaServed: ['Hyderabad', 'Telangana', 'Andhra Pradesh', 'IN'],
        availableLanguage: ['English', 'Hindi', 'Telugu']
      }
    ],
    sameAs: [
      companyInfo.socialLinks?.facebook,
      companyInfo.socialLinks?.instagram,
      companyInfo.socialLinks?.linkedin,
      companyInfo.socialLinks?.youtube,
      companyInfo.socialLinks?.pinterest
    ].filter(Boolean)
  };

  const localBusinessSchema = {
    '@context': 'https://schema.org',
    '@type': 'AdvertisingAgency',
    '@id': `${companyInfo.canonicalBase}/#localbusiness`,
    name: companyInfo.name,
    description: companyInfo.tagline,
    image: companyInfo.infrastructurePhotos.map((p) => p.image),
    logo: `${companyInfo.canonicalBase}${companyInfo.logo.primary}`,
    url: `${companyInfo.canonicalBase}/`,
    telephone: `+91-${companyInfo.primaryPhone}`,
    address: {
      '@type': 'PostalAddress',
      streetAddress: companyInfo.address.streetAddress,
      addressLocality: companyInfo.address.locality,
      addressRegion: companyInfo.address.region,
      postalCode: companyInfo.address.postalCode,
      addressCountry: companyInfo.address.country
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: companyInfo.geo.latitude,
      longitude: companyInfo.geo.longitude
    },
    hasMap: companyInfo.geo.mapsUrl,
    areaServed: [
      { '@type': 'City', name: 'Hyderabad' },
      { '@type': 'State', name: 'Telangana' },
      { '@type': 'Country', name: 'India' }
    ]
  };

  const webSiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${companyInfo.canonicalBase}/#website`,
    url: `${companyInfo.canonicalBase}/`,
    name: `${companyInfo.name} (GMS)`,
    publisher: {
      '@id': `${companyInfo.canonicalBase}/#organization`
    },
    potentialAction: {
      '@type': 'SearchAction',
      target: `${companyInfo.canonicalBase}/products?q={search_term_string}`,
      'query-input': 'required name=search_term_string'
    }
  };

  return [organizationSchema, localBusinessSchema, webSiteSchema];
}

export function getBreadcrumbSchema(breadcrumbs = []) {
  if (!breadcrumbs || breadcrumbs.length === 0) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumbs.map((crumb, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: crumb.label,
      item: `${companyInfo.canonicalBase}${crumb.path === '/' ? '/' : crumb.path}`
    }))
  };
}

export function getServiceSchema(product) {
  if (!product) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: product.name,
    serviceType: product.categoryName,
    description: product.description,
    image: product.images,
    url: `${companyInfo.canonicalBase}/products/${product.slug}`,
    provider: {
      '@type': 'AdvertisingAgency',
      name: companyInfo.name,
      description: companyInfo.tagline,
      url: `${companyInfo.canonicalBase}/`,
      telephone: `+91-${companyInfo.primaryPhone}`,
      address: {
        '@type': 'PostalAddress',
        streetAddress: companyInfo.address.streetAddress,
        addressLocality: companyInfo.address.locality,
        addressRegion: companyInfo.address.region,
        postalCode: companyInfo.address.postalCode,
        addressCountry: companyInfo.address.country
      }
    },
    areaServed: {
      '@type': 'Place',
      name: 'L. B. Nagar, Hyderabad, Telangana, India'
    }
  };
}
