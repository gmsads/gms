import React from 'react';
import { Helmet } from 'react-helmet-async';
import { companyInfo } from '../../data/company';
import { getGlobalSchemas, getBreadcrumbSchema } from '../../utils/seo';

export default function SEOHead({
  title,
  description,
  canonicalPath = '/',
  ogImage = companyInfo.infrastructurePhotos[0].image,
  ogType = 'website',
  breadcrumbs = [],
  extraSchema = null,
  keywords = '',
  noindex = false
}) {
  const fullCanonical = `${companyInfo.canonicalBase}${canonicalPath === '/' ? '/' : canonicalPath}`;
  const fullTitle = title.includes('Global Marketing Solutions') || title.includes('GMS')
    ? title
    : `${title} | Global Marketing Solutions (GMS) Hyderabad`;

  const schemas = [...getGlobalSchemas()];
  const breadcrumbSchema = getBreadcrumbSchema(breadcrumbs);
  if (breadcrumbSchema) schemas.push(breadcrumbSchema);
  if (Array.isArray(extraSchema)) {
    schemas.push(...extraSchema.filter(Boolean));
  } else if (extraSchema) {
    schemas.push(extraSchema);
  }

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      {noindex && <meta name="robots" content="noindex, nofollow" />}
      {keywords && <meta name="keywords" content={keywords} />}
      <link rel="canonical" href={fullCanonical} />

      {/* Geo & Local SEO tags for Hyderabad */}
      <meta name="geo.region" content="IN-TG" />
      <meta name="geo.placename" content="Hyderabad, Telangana" />
      <meta name="geo.position" content={`${companyInfo.geo.latitude};${companyInfo.geo.longitude}`} />
      <meta name="ICBM" content={`${companyInfo.geo.latitude}, ${companyInfo.geo.longitude}`} />

      {/* Open Graph */}
      <meta property="og:site_name" content="Global Marketing Solutions (GMS)" />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={fullCanonical} />
      <meta property="og:type" content={ogType} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:locale" content="en_IN" />

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />

      {/* JSON-LD Structured Data */}
      {schemas.map((schemaObj, idx) => (
        <script key={idx} type="application/ld+json">
          {JSON.stringify(schemaObj)}
        </script>
      ))}
    </Helmet>
  );
}
