import fs from 'fs';
import path from 'path';
import { products } from '../src/data/products.js';
import { categories } from '../src/data/categories.js';
import { defaultBlogs } from '../src/data/blogs.js';
import { companyInfo } from '../src/data/company.js';
import { seoOverrides } from '../src/data/seoOverrides.js';
import { getGlobalSchemas, getBreadcrumbSchema, getServiceSchema, getFaqSchema } from '../src/utils/seo.js';

const DOMAIN = 'https://globalmarketingsolutions.in';
const TODAY = new Date().toISOString().split('T')[0];

const homeFaqs = [
  {
    question: 'What advertising and branding services does Global Marketing Solutions (GMS) offer in Hyderabad?',
    answer: `Global Marketing Solutions (GMS) provides outdoor advertising, mobile van advertising, auto rickshaw branding, 3D LED and acrylic sign boards, No Parking sign boards, sky balloons, promotional canopy tents, and commercial printing services across Hyderabad and Telangana.`
  },
  {
    question: 'Where is Global Marketing Solutions (GMS) located in Hyderabad?',
    answer: `Our headquarters is located at ${companyInfo.address.full}. You can reach our sales team at ${companyInfo.phoneInternational} or ${companyInfo.secondaryPhoneInternational}.`
  },
  {
    question: 'How can I request a quotation for outdoor advertising or printing services?',
    answer: `You can request a custom quotation online through our Contact Us page at ${DOMAIN}/contact-us or call us directly at ${companyInfo.phoneInternational} with your dimensions, quantity, and campaign location.`
  }
];

function buildProductFaqs(product) {
  return [
    {
      question: `Where is ${product.name} available?`,
      answer: `Global Marketing Solutions (GMS) delivers ${product.name} across Hyderabad, Telangana, and Andhra Pradesh from our L. B. Nagar, Hyderabad office (${companyInfo.address.full}).`
    },
    {
      question: `Can ${product.name} be customized with our brand artwork and dimensions?`,
      answer: `Yes. Every ${product.name} order under our ${product.categoryName} division is custom-produced to match your brand guidelines, dimensions, quantity, and campaign timeline.`
    },
    {
      question: `How do I get an exact quote for ${product.name} in Hyderabad?`,
      answer: `Final pricing depends on size, material specifications, quantity, and installation or campaign duration. Call ${companyInfo.phoneInternational} or submit your requirements at ${DOMAIN}/contact-us for a confirmed written quotation.`
    }
  ];
}

const corePages = [
  {
    path: '/',
    priority: '1.0',
    changefreq: 'weekly',
    title: 'Global Marketing Solutions (GMS) | Advertising Agency & Outdoor Branding in Hyderabad',
    description:
      'Backed by 10+ years of experience and 5K+ happy customers in Hyderabad, Global Marketing Solutions (GMS) is a premier Advertising Agency & Manufacturer offering Mobile Van Advertising, Auto Rickshaw Branding, LED Sign Boards, Outdoor Hoardings, Sky Balloons & Printing Services.',
    ogImage: companyInfo.infrastructurePhotos[0].image,
    breadcrumbs: [{ label: 'Home', path: '/' }],
    faqs: homeFaqs,
    seoHeading: 'MAKE YOUR BRAND IMPOSSIBLE TO IGNORE.',
    seoBody: `Global Marketing Solutions (GMS) is a premier Advertising Agency and Manufacturer in Hyderabad, Telangana. Led by CEO ${companyInfo.ceo}, we offer verified advertising, signage, transit media, and printing solutions including Mobile Van Advertising, Auto Rickshaw Branding, Outdoor Hoardings, 3D LED & Acrylic Sign Boards, No Parking Sign Boards, Sky Balloons, Promotional Canopy Tents, and Commercial Printing Services.`
  },
  {
    path: '/about-us',
    priority: '0.9',
    changefreq: 'monthly',
    title: 'About Global Marketing Solutions (GMS) | Advertising Agency & Manufacturer in Hyderabad',
    description:
      'Backed by 10+ years of experience in Hyderabad under CEO Mr. Rudraram Bala Brahma Chary, Global Marketing Solutions (GMS) is a trusted Manufacturer and Service Provider of Advertising, Signage & Printing Solutions.',
    ogImage: companyInfo.infrastructurePhotos[0].image,
    breadcrumbs: [
      { label: 'Home', path: '/' },
      { label: 'About Us', path: '/about-us' }
    ],
    seoHeading: 'About Global Marketing Solutions (GMS) — 10+ Years Experience in Hyderabad',
    seoBody: `Global Marketing Solutions is a Partnership firm headquartered at ${companyInfo.address.full}. Managed by CEO ${companyInfo.ceo}, our dedicated in-house team delivers high-impact outdoor advertising, transit media, sign boards, and printing services across Telangana and Andhra Pradesh.`
  },
  {
    path: '/products',
    priority: '0.95',
    changefreq: 'weekly',
    title: 'All 59 Advertising Products & Services in Hyderabad | Global Marketing Solutions (GMS)',
    description:
      'Explore the complete catalogue of 59 verified advertising, mobile van branding, auto rickshaw ads, LED & acrylic sign boards, sky balloons, canopies, and printing services in Hyderabad.',
    ogImage: companyInfo.infrastructurePhotos[0].image,
    breadcrumbs: [
      { label: 'Home', path: '/' },
      { label: 'Products & Services', path: '/products' }
    ],
    seoHeading: 'Complete Catalogue of 59 Advertising, Signage & Printing Products in Hyderabad',
    seoBody: `Browse all 59 products across 26 categories by Global Marketing Solutions: ${products
      .map((p) => `${p.name} (${p.price})`)
      .join(', ')}.`
  },
  {
    path: '/services',
    priority: '0.9',
    changefreq: 'weekly',
    title: 'Advertising, Branding, Signage & Printing Services in Hyderabad | GMS',
    description:
      'Explore all 26 advertising and printing service categories by Global Marketing Solutions (GMS) in Hyderabad: Mobile Van Advertising, Auto Rickshaw Ads, LED Sign Boards, No Parking Boards, Sky Balloons & Offset Printing.',
    ogImage: companyInfo.infrastructurePhotos[0].image,
    breadcrumbs: [
      { label: 'Home', path: '/' },
      { label: 'Services', path: '/services' }
    ],
    seoHeading: 'All 26 Advertising, Branding, Signage & Printing Service Categories in Hyderabad',
    seoBody: `Our 26 specialized categories include: ${categories.map((c) => c.name).join(', ')}.`
  },
  {
    path: '/portfolio',
    priority: '0.85',
    changefreq: 'monthly',
    title: 'Advertising & Signage Portfolio in Hyderabad | Our Work | Global Marketing Solutions',
    description:
      'Explore authentic project visuals of Mobile Van Advertising, Outdoor Hoardings, Auto Rickshaw & Bus Branding, 3D LED & Acrylic Sign Boards, Commercial Printing & Sky Balloons executed by GMS in Hyderabad.',
    ogImage: companyInfo.infrastructurePhotos[0].image,
    breadcrumbs: [
      { label: 'Home', path: '/' },
      { label: 'Our Work', path: '/portfolio' }
    ],
    seoHeading: 'Our Advertising, Branding, Signage & Printing Portfolio in Hyderabad',
    seoBody:
      'Real project photography of LED video vans, night-visibility mobile vans, auto rickshaw hood branding, city bus wraps, 3D LED acrylic sign boards, No Parking sign boards, and promotional canopy tents.'
  },
  {
    path: '/testimonials',
    priority: '0.8',
    changefreq: 'monthly',
    title: 'Verified Customer Reviews & Testimonials | Global Marketing Solutions (GMS) Hyderabad',
    description:
      'Read genuine, verified customer ratings and testimonials for Global Marketing Solutions (GMS) in Hyderabad. Rated 4.1/5 across 37 reviews with 100% Quality Satisfaction on IndiaMART TrustSEAL.',
    ogImage: companyInfo.infrastructurePhotos[0].image,
    breadcrumbs: [
      { label: 'Home', path: '/' },
      { label: 'Testimonials', path: '/testimonials' }
    ],
    seoHeading: 'Verified Client Testimonials & 4.1/5 TrustSEAL Rating',
    seoBody:
      'Reviewed by 37 verified clients across Hyderabad, Telangana, and Andhra Pradesh with 100% Quality Satisfaction, 83% Delivery Satisfaction, and 77% Response Satisfaction.'
  },
  {
    path: '/blog',
    priority: '0.85',
    changefreq: 'weekly',
    title: 'Advertising, Branding, Signage & Printing Blog | Global Marketing Solutions (GMS) Hyderabad',
    description:
      'Read expert insights, guides, and case studies on Mobile Van Advertising, 3D LED Sign Boards, Auto Rickshaw Branding, Outdoor Hoardings, and Commercial Printing in Hyderabad.',
    ogImage: companyInfo.infrastructurePhotos[0].image,
    breadcrumbs: [
      { label: 'Home', path: '/' },
      { label: 'Blog', path: '/blog' }
    ],
    seoHeading: 'GMS Advertising, Signage & Printing Blog — Hyderabad',
    seoBody:
      'Practical strategies and campaign insights on mobile van advertising, 3D LED sign boards, auto rickshaw branding, outdoor hoardings, and commercial printing in Hyderabad.'
  },
  {
    path: '/contact-us',
    priority: '0.9',
    changefreq: 'monthly',
    title: 'Contact Global Marketing Solutions (GMS) | Advertising Agency in L. B. Nagar, Hyderabad',
    description:
      'Contact Global Marketing Solutions (GMS) at 2nd floor, Plot no 204, RTC colony, Kamineni Hospital Bypass Rd, opposite suryodhaya colony, khaman, L. B. Nagar, Hyderabad, Telangana 500074. Call 99853 30008 / 99853 30004.',
    ogImage: companyInfo.infrastructurePhotos[0].image,
    breadcrumbs: [
      { label: 'Home', path: '/' },
      { label: 'Contact Us', path: '/contact-us' }
    ],
    seoHeading: 'Contact Global Marketing Solutions (GMS) — L. B. Nagar, Hyderabad Headquarters',
    seoBody: `${companyInfo.tagline} Address: ${companyInfo.address.full}. Phone: ${companyInfo.phoneInternational} / ${companyInfo.secondaryPhoneInternational}.`
  },
  {
    path: '/privacy',
    priority: '0.5',
    changefreq: 'monthly',
    title: 'Privacy Policy | Global Marketing Solutions (GMS) Hyderabad',
    description:
      'Official Privacy Policy for Global Marketing Solutions (GMS). Learn how we collect, handle, safeguard, and use your personal information and enquiry data.',
    ogImage: companyInfo.infrastructurePhotos[0].image,
    breadcrumbs: [
      { label: 'Home', path: '/' },
      { label: 'Privacy Policy', path: '/privacy' }
    ],
    seoHeading: 'Privacy Policy — Global Marketing Solutions (GMS)',
    seoBody:
      'Global Marketing Solutions values your trust and is dedicated to safeguarding your personal information. Read our official privacy terms and data protection policies.'
  },
  {
    path: '/terms',
    priority: '0.5',
    changefreq: 'monthly',
    title: 'Terms & Conditions | Global Marketing Solutions (GMS) Hyderabad',
    description:
      'Official Terms and Conditions for Global Marketing Solutions (GMS). Rules, guidelines, and legal agreements governing the use of our services and website.',
    ogImage: companyInfo.infrastructurePhotos[0].image,
    breadcrumbs: [
      { label: 'Home', path: '/' },
      { label: 'Terms & Conditions', path: '/terms' }
    ],
    seoHeading: 'Terms and Conditions — Global Marketing Solutions (GMS)',
    seoBody:
      'Official Terms and Conditions governing advertising campaigns, mobile van branding, signage production, physical installations, payments, and quotations by Global Marketing Solutions.'
  }
];

const productPages = products.map((product) => ({
  path: `/products/${product.slug}`,
  priority: '0.85',
  changefreq: 'weekly',
  title: `${product.name} in Hyderabad | ${product.categoryName} | GMS`,
  description: `${product.name} in Hyderabad by Global Marketing Solutions (GMS). ${product.description.slice(
    0,
    135
  )}`,
  ogImage: product.primaryImage,
  breadcrumbs: [
    { label: 'Home', path: '/' },
    { label: 'Products & Services', path: '/products' },
    { label: product.categoryName, path: `/products?category=${product.categorySlug}` },
    { label: product.name, path: `/products/${product.slug}` }
  ],
  extraSchema: getServiceSchema(product),
  faqs: buildProductFaqs(product),
  product,
  seoHeading: `${product.name} — ${product.categoryName} in Hyderabad`,
  seoBody: `${product.description} Provided by Global Marketing Solutions (GMS), ${companyInfo.address.full}.`
}));

const blogPages = defaultBlogs.map((post) => ({
  path: `/blog/${post.slug}`,
  priority: '0.8',
  changefreq: 'monthly',
  title: `${post.title} | GMS Blog`,
  description: post.excerpt,
  ogImage: post.image,
  breadcrumbs: [
    { label: 'Home', path: '/' },
    { label: 'Blog', path: '/blog' },
    { label: post.title, path: `/blog/${post.slug}` }
  ],
  seoHeading: post.title,
  seoBody: `${post.excerpt} ${Array.isArray(post.content) ? post.content.join(' ') : post.content}`
}));

const allPages = [...corePages, ...productPages, ...blogPages].map((page) => {
  const ov = seoOverrides[page.path];
  if (!ov) return page;
  return {
    ...page,
    title: ov.title || page.title,
    description: ov.description || page.description,
    seoHeading: ov.h1 || page.seoHeading,
    seoBody: ov.body || page.seoBody,
    h2Sections: ov.h2Sections || page.h2Sections,
    faqs: ov.faqs || page.faqs,
    extraSchema: ov.extraSchema || page.extraSchema,
    ctaLabel: ov.ctaLabel || page.ctaLabel
  };
});

// 1. Generate XML Sitemap
const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allPages
  .map(
    (page) => `  <url>
    <loc>${DOMAIN}${page.path === '/' ? '/' : page.path}</loc>
    <lastmod>${TODAY}</lastmod>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;

fs.mkdirSync('public', { recursive: true });
fs.writeFileSync('public/sitemap.xml', sitemapXml, 'utf8');
console.log(`Generated public/sitemap.xml with ${allPages.length} URLs.`);

// 2. If dist/index.html exists (post vite build), pre-render static HTML snapshots for all 66 routes
const distDir = path.resolve('dist');
const templatePath = path.join(distDir, 'index.html');

if (fs.existsSync(templatePath)) {
  fs.copyFileSync('public/sitemap.xml', path.join(distDir, 'sitemap.xml'));
  const baseHtml = fs.readFileSync(templatePath, 'utf8');

  const escapeHtml = (str) =>
    String(str)
      .replace(/&/g, '&amp;')
      .replace(/"/g, '&quot;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'About Us', path: '/about-us' },
    { label: 'Products & Services', path: '/products' },
    { label: 'Services', path: '/services' },
    { label: 'Our Work', path: '/portfolio' },
    { label: 'Testimonials', path: '/testimonials' },
    { label: 'Blog', path: '/blog' },
    { label: 'Contact Us', path: '/contact-us' }
  ];

  const renderHeaderNav = () =>
    `<header><nav aria-label="Primary Navigation"><a href="/">Global Marketing Solutions (GMS)</a><ul>${navLinks
      .map((l) => `<li><a href="${l.path}">${escapeHtml(l.label)}</a></li>`)
      .join('')}<li><a href="tel:+91${companyInfo.primaryPhone}">${escapeHtml(companyInfo.phoneInternational)}</a></li></ul></nav></header>`;

  const renderBreadcrumbsHtml = (crumbs = []) => {
    if (!crumbs || crumbs.length === 0) return '';
    return `<nav aria-label="Breadcrumb"><ol>${crumbs
      .map((c, idx) =>
        idx === crumbs.length - 1
          ? `<li aria-current="page">${escapeHtml(c.label)}</li>`
          : `<li><a href="${escapeHtml(c.path)}">${escapeHtml(c.label)}</a></li>`
      )
      .join('')}</ol></nav>`;
  };

  const renderFaqsHtml = (faqs = [], heading = 'Frequently Asked Questions') => {
    if (!faqs || faqs.length === 0) return '';
    return `<section><h2>${escapeHtml(heading)}</h2>${faqs
      .map((f) => `<article><h3>${escapeHtml(f.question)}</h3><p>${escapeHtml(f.answer)}</p></article>`)
      .join('')}</section>`;
  };

  const renderCustomSectionsHtml = (page) => {
    if (!Array.isArray(page.h2Sections) || page.h2Sections.length === 0) return '';
    return page.h2Sections
      .map(
        (sec) =>
          `<section><h2>${escapeHtml(sec.heading)}</h2><p>${escapeHtml(sec.text)}</p></section>`
      )
      .join('');
  };

  const renderPageMainSections = (page) => {
    const customSections = renderCustomSectionsHtml(page);
    const customCta = page.ctaLabel
      ? `<p><a href="/contact-us">${escapeHtml(page.ctaLabel)}</a></p>`
      : '';

    if (page.product) {
      const p = page.product;
      const featuresHtml =
        Array.isArray(p.features) && p.features.length > 0
          ? `<section><h2>Key Highlights &amp; Features</h2><ul>${p.features
              .map((f) => `<li>${escapeHtml(f)}</li>`)
              .join('')}</ul></section>`
          : '';

      const specEntries = p.specs && typeof p.specs === 'object' ? Object.entries(p.specs) : [];
      const specsHtml = `<section><h2>Service Specifications</h2><dl><dt>Category</dt><dd><a href="/products?category=${escapeHtml(
        p.categorySlug
      )}">${escapeHtml(p.categoryName)}</a></dd><dt>Service Area</dt><dd>Hyderabad, Telangana &amp; Andhra Pradesh</dd><dt>Provider</dt><dd>Global Marketing Solutions (GMS), L. B. Nagar, Hyderabad</dd>${specEntries
        .map(([k, v]) => `<dt>${escapeHtml(k)}</dt><dd>${escapeHtml(v)}</dd>`)
        .join('')}</dl></section>`;

      const sameCategory = products.filter((other) => other.categorySlug === p.categorySlug && other.slug !== p.slug);
      const fallbackRelated = products.filter((other) => other.categorySlug !== p.categorySlug && other.slug !== p.slug);
      const related = [...sameCategory, ...fallbackRelated].slice(0, 6);
      const relatedHtml = `<section><h2>Related ${escapeHtml(p.categoryName)} &amp; Advertising Services</h2><ul>${related
        .map((r) => `<li><a href="/products/${escapeHtml(r.slug)}">${escapeHtml(r.name)}</a></li>`)
        .join('')}</ul></section>`;

      const ctaHtml = `<section><h2>Request a Quotation for ${escapeHtml(p.name)}</h2><p>Contact Global Marketing Solutions (GMS) at <a href="tel:+91${
        companyInfo.primaryPhone
      }">${escapeHtml(companyInfo.phoneInternational)}</a> or <a href="/contact-us">${escapeHtml(
        page.ctaLabel || 'request a custom quote online'
      )}</a>.</p></section>`;

      return `${customSections}${featuresHtml}${specsHtml}${renderFaqsHtml(
        page.faqs,
        `Frequently Asked Questions about ${p.name}`
      )}${relatedHtml}${ctaHtml}`;
    }

    if (page.path === '/') {
      const catHtml = `<section><h2>Advertising, Signage &amp; Printing Categories</h2><ul>${categories
        .map((c) => `<li><a href="/products?category=${escapeHtml(c.slug)}">${escapeHtml(c.name)}</a></li>`)
        .join('')}</ul></section>`;
      const topProductsHtml = `<section><h2>Featured Advertising &amp; Printing Solutions</h2><ul>${products
        .slice(0, 18)
        .map((p) => `<li><a href="/products/${escapeHtml(p.slug)}">${escapeHtml(p.name)}</a></li>`)
        .join('')}</ul><p><a href="/products">Explore all products and services</a></p></section>`;
      return `${customSections}${customCta}${catHtml}${topProductsHtml}${renderFaqsHtml(page.faqs)}`;
    }

    if (page.path === '/products' || page.path === '/services') {
      const catHtml = `<section><h2>Service Categories</h2><ul>${categories
        .map((c) => `<li><a href="/products?category=${escapeHtml(c.slug)}">${escapeHtml(c.name)}</a></li>`)
        .join('')}</ul></section>`;
      const prodListHtml = `<section><h2>Complete Advertising &amp; Printing Directory</h2><ul>${products
        .map((p) => `<li><a href="/products/${escapeHtml(p.slug)}">${escapeHtml(p.name)} — ${escapeHtml(p.categoryName)}</a></li>`)
        .join('')}</ul></section>`;
      return `${customSections}${customCta}${catHtml}${prodListHtml}${renderFaqsHtml(page.faqs)}`;
    }

    if (page.path === '/blog') {
      const blogLinks =
        defaultBlogs.length > 0
          ? `<section><h2>Latest Advertising &amp; Branding Articles</h2><ul>${defaultBlogs
              .map((b) => `<li><a href="/blog/${escapeHtml(b.slug)}">${escapeHtml(b.title)}</a></li>`)
              .join('')}</ul></section>`
          : '';
      return `${customSections}${customCta}${blogLinks}${renderFaqsHtml(page.faqs)}<section><h2>Explore Our Services</h2><p>Browse our <a href="/products">advertising and printing services</a> or <a href="/contact-us">contact GMS Hyderabad</a>.</p></section>`;
    }

    return `${customSections}${customCta}${renderFaqsHtml(page.faqs)}<section><h2>Explore Global Marketing Solutions (GMS)</h2><ul><li><a href="/products">View All Advertising &amp; Printing Services</a></li><li><a href="/portfolio">View Our Work Portfolio</a></li><li><a href="/testimonials">Read Client Testimonials</a></li><li><a href="/contact-us">Contact Our Hyderabad Office</a></li></ul></section>`;
  };

  const renderFooter = () =>
    `<footer><p><strong>${escapeHtml(companyInfo.name)} (GMS)</strong> — ${escapeHtml(
      companyInfo.address.full
    )}</p><p>Phone: <a href="tel:+91${companyInfo.primaryPhone}">${escapeHtml(
      companyInfo.phoneInternational
    )}</a> | <a href="tel:+91${companyInfo.secondaryPhone}">${escapeHtml(
      companyInfo.secondaryPhoneInternational
    )}</a></p><nav aria-label="Footer Navigation"><a href="/about-us">About Us</a> | <a href="/products">Products &amp; Services</a> | <a href="/portfolio">Our Work</a> | <a href="/contact-us">Contact Us</a> | <a href="/privacy">Privacy Policy</a> | <a href="/terms">Terms &amp; Conditions</a></nav></footer>`;

  allPages.forEach((page) => {
    const canonicalUrl = `${DOMAIN}${page.path === '/' ? '/' : page.path}`;
    const schemas = [...getGlobalSchemas()];
    const bc = getBreadcrumbSchema(page.breadcrumbs);
    if (bc) schemas.push(bc);
    if (page.extraSchema) schemas.push(page.extraSchema);
    const faqSchema = getFaqSchema(page.faqs);
    if (faqSchema) schemas.push(faqSchema);

    const schemaScripts = schemas
      .map((s) => `<script type="application/ld+json">${JSON.stringify(s)}</script>`)
      .join('\n    ');

    const headInjection = `
    <title>${escapeHtml(page.title)}</title>
    <meta name="description" content="${escapeHtml(page.description)}" />
    <link rel="canonical" href="${canonicalUrl}" />
    <meta property="og:site_name" content="Global Marketing Solutions (GMS)" />
    <meta property="og:title" content="${escapeHtml(page.title)}" />
    <meta property="og:description" content="${escapeHtml(page.description)}" />
    <meta property="og:url" content="${canonicalUrl}" />
    <meta property="og:type" content="website" />
    <meta property="og:image" content="${escapeHtml(page.ogImage)}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeHtml(page.title)}" />
    <meta name="twitter:description" content="${escapeHtml(page.description)}" />
    <meta name="twitter:image" content="${escapeHtml(page.ogImage)}" />
    ${schemaScripts}`;

    // Replace default title/description/canonical in template
    let pageHtml = baseHtml
      .replace(/<title>[\s\S]*?<\/title>/, '')
      .replace(/<meta\s+name="description"[\s\S]*?\/>/, '')
      .replace(/<link\s+rel="canonical"[\s\S]*?\/>/, '')
      .replace('</head>', `${headInjection}\n  </head>`);

    // Pre-render semantic visible HTML with native <a> links, breadcrumbs, specs, and FAQs inside #root.
    // React's createRoot(root).render(<App />) replaces this cleanly on mount with zero visual UI change.
    const seoFallback = `<div id="root">${renderHeaderNav()}${renderBreadcrumbsHtml(
      page.breadcrumbs
    )}<main><article><h1>${escapeHtml(page.seoHeading)}</h1><p>${escapeHtml(
      page.seoBody
    )}</p>${renderPageMainSections(page)}</article></main>${renderFooter()}</div>`;
    pageHtml = pageHtml.replace('<div id="root"></div>', seoFallback);

    const targetFile =
      page.path === '/'
        ? path.join(distDir, 'index.html')
        : path.join(distDir, page.path.slice(1), 'index.html');

    fs.mkdirSync(path.dirname(targetFile), { recursive: true });
    fs.writeFileSync(targetFile, pageHtml, 'utf8');
  });

  console.log(`Pre-rendered ${allPages.length} static HTML routes inside dist/ for search engine crawlers.`);
}
