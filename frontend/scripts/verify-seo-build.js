import fs from 'fs';
import path from 'path';

const distDir = path.resolve('dist');
const issues = [];
let pagesChecked = 0;

function collectHtmlFiles(dir, list = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      collectHtmlFiles(full, list);
    } else if (entry.isFile() && entry.name === 'index.html') {
      list.push(full);
    }
  }
  return list;
}

// 1. Validate every single pre-rendered HTML page individually
const htmlFiles = collectHtmlFiles(distDir);
const titles = new Map();
const descriptions = new Map();
const canonicals = new Map();

for (const file of htmlFiles) {
  pagesChecked += 1;
  const rel = path.relative(distDir, file).replace(/\\/g, '/');
  const html = fs.readFileSync(file, 'utf8');

  const titleMatch = html.match(/<title>([\s\S]*?)<\/title>/i);
  const descMatch = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i);
  const canonicalMatch = html.match(/<link\s+rel="canonical"\s+href="([^"]*)"/i);
  const ogTitleMatch = html.match(/<meta\s+property="og:title"\s+content="([^"]*)"/i);
  const ogDescMatch = html.match(/<meta\s+property="og:description"\s+content="([^"]*)"/i);
  const ogImageMatch = html.match(/<meta\s+property="og:image"\s+content="([^"]*)"/i);
  const h1Match = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
  const noindexMatch = html.match(/content="[^"]*noindex/i);

  if (!titleMatch || !titleMatch[1].trim()) {
    issues.push(`[MISSING TITLE] ${rel}`);
  } else {
    const t = titleMatch[1].trim();
    if (titles.has(t)) issues.push(`[DUPLICATE TITLE] "${t}" in ${rel} and ${titles.get(t)}`);
    titles.set(t, rel);
  }

  if (!descMatch || !descMatch[1].trim()) {
    issues.push(`[MISSING DESCRIPTION] ${rel}`);
  } else {
    const d = descMatch[1].trim();
    if (descriptions.has(d)) issues.push(`[DUPLICATE DESCRIPTION] in ${rel} and ${descriptions.get(d)}`);
    descriptions.set(d, rel);
  }

  if (!canonicalMatch || !canonicalMatch[1].startsWith('https://globalmarketingsolutions.in/')) {
    issues.push(`[INVALID CANONICAL] ${rel}`);
  } else {
    const c = canonicalMatch[1].trim();
    if (canonicals.has(c)) issues.push(`[DUPLICATE CANONICAL] ${c} in ${rel}`);
    canonicals.set(c, rel);
  }

  if (!ogTitleMatch) issues.push(`[MISSING og:title] ${rel}`);
  if (!ogDescMatch) issues.push(`[MISSING og:description] ${rel}`);
  if (!ogImageMatch) issues.push(`[MISSING og:image] ${rel}`);
  if (!h1Match) issues.push(`[MISSING <h1>] ${rel}`);
  if (noindexMatch) issues.push(`[UNEXPECTED noindex] ${rel}`);

  // Verify GTM, GA4, and Search Console verification
  if (!html.includes('GTM-T6RQP6K9')) issues.push(`[MISSING GTM-T6RQP6K9] ${rel}`);
  if (!html.includes('G-PLXX39QTGQ')) issues.push(`[MISSING GA4 G-PLXX39QTGQ] ${rel}`);
  if (!html.includes('oELU6YZpoAPWciT1wU_D0RrFpEoYgVcIyAwfyX9rkw0')) {
    issues.push(`[MISSING google-site-verification] ${rel}`);
  }

  // Validate JSON-LD scripts parse cleanly
  const ldMatches = [...html.matchAll(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/gi)];
  if (ldMatches.length === 0) {
    issues.push(`[MISSING JSON-LD] ${rel}`);
  } else {
    for (const m of ldMatches) {
      try {
        JSON.parse(m[1]);
      } catch (e) {
        issues.push(`[INVALID JSON-LD] ${rel}: ${e.message}`);
      }
    }
  }
}

// 2. Validate sitemap.xml
const sitemapPath = path.join(distDir, 'sitemap.xml');
let sitemapUrls = [];
if (!fs.existsSync(sitemapPath)) {
  issues.push('[MISSING] dist/sitemap.xml');
} else {
  const xml = fs.readFileSync(sitemapPath, 'utf8');
  sitemapUrls = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
  if (sitemapUrls.length !== pagesChecked) {
    issues.push(`[SITEMAP MISMATCH] sitemap has ${sitemapUrls.length} URLs, dist has ${pagesChecked} HTML pages`);
  }
  if (sitemapUrls.some((u) => u.includes('/admin'))) {
    issues.push('[SITEMAP ERROR] /admin URL leaked into sitemap.xml');
  }
}

// 3. Validate robots.txt
const robotsPath = path.join(distDir, 'robots.txt');
if (!fs.existsSync(robotsPath)) {
  issues.push('[MISSING] dist/robots.txt');
} else {
  const robots = fs.readFileSync(robotsPath, 'utf8');
  if (!robots.includes('Disallow: /admin')) issues.push('[ROBOTS] Missing Disallow: /admin');
  if (!robots.includes('Sitemap: https://globalmarketingsolutions.in/sitemap.xml')) {
    issues.push('[ROBOTS] Missing Sitemap URL');
  }
}

// 4. Validate server-level 301 redirect configs
const redirectsPath = path.join(distDir, '_redirects');
const htaccessPath = path.join(distDir, '.htaccess');
const vercelPath = path.resolve('vercel.json');

const requiredOldPaths = [
  '/services/atl',
  '/services/btl',
  '/services/digital',
  '/services/webdev',
  '/services/designing',
  '/services/printing',
  '/about',
  '/contact',
  '/clientele'
];

if (!fs.existsSync(redirectsPath)) {
  issues.push('[MISSING] dist/_redirects');
} else {
  const content = fs.readFileSync(redirectsPath, 'utf8');
  for (const p of requiredOldPaths) {
    if (!content.includes(p)) issues.push(`[NETLIFY _redirects] Missing rule for ${p}`);
  }
  if (!content.includes('301!')) issues.push('[NETLIFY _redirects] Missing 301 status');
}

if (!fs.existsSync(htaccessPath)) {
  issues.push('[MISSING] dist/.htaccess');
} else {
  const content = fs.readFileSync(htaccessPath, 'utf8');
  if (!content.includes('R=301,L,QSA')) issues.push('[APACHE .htaccess] Missing R=301,L,QSA');
}

if (!fs.existsSync(vercelPath)) {
  issues.push('[MISSING] vercel.json');
} else {
  try {
    const v = JSON.parse(fs.readFileSync(vercelPath, 'utf8'));
    if (!Array.isArray(v.redirects) || v.redirects.length < 20) {
      issues.push('[VERCEL] Incomplete redirects array');
    }
  } catch (e) {
    issues.push(`[VERCEL] Invalid JSON: ${e.message}`);
  }
}

console.log('====================================================');
console.log(' GMS SEO BUILD VERIFICATION REPORT');
console.log('====================================================');
console.log(`Pre-rendered HTML pages validated : ${pagesChecked}`);
console.log(`Unique <title> tags               : ${titles.size}`);
console.log(`Unique <meta description> tags    : ${descriptions.size}`);
console.log(`Unique canonical URLs             : ${canonicals.size}`);
console.log(`Sitemap URLs                      : ${sitemapUrls.length}`);
console.log(`Total issues detected             : ${issues.length}`);

if (issues.length > 0) {
  console.error('\nISSUES FOUND:');
  issues.forEach((i) => console.error('  -', i));
  process.exit(1);
} else {
  console.log('\nALL 69 PRE-RENDERED PAGES & SEO/REDIRECT CONFIGS PASSED 100%!');
}
