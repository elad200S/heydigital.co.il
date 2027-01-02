import { Helmet } from 'react-helmet-async';

// www is the canonical live host — heydigital.co.il (apex) 308-redirects here.
// Pointing canonical/OG/schema URLs at the redirect source instead of the final
// destination is exactly the kind of thing that makes crawlers waste a hop for no reason.
const SITE_URL = 'https://www.heydigital.co.il';
const SITE_NAME = 'HEY Digital';
const OG_IMAGE = 'https://www.heydigital.co.il/og-image-v2.png';

interface SEOProps {
  title: string;
  description: string;
  path: string;
  type?: 'website' | 'article';
  noindex?: boolean;
}

/**
 * Reusable SEO head component with canonical URL, OG tags, and structured data.
 * All pages should use this instead of raw Helmet.
 */
export const SEOHead = ({ title, description, path, type = 'website', noindex }: SEOProps) => {
  const url = `${SITE_URL}${path}`;

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      {noindex && <meta name="robots" content="noindex,nofollow" />}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:type" content={type} />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:locale" content="he_IL" />
      <meta property="og:image" content={OG_IMAGE} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={OG_IMAGE} />
      <html lang="he" dir="rtl" />
    </Helmet>
  );
};

/**
 * JSON-LD Organization schema for the homepage.
 */
export const OrganizationSchema = () => (
  <Helmet>
    <script type="application/ld+json">{JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: SITE_NAME,
      url: SITE_URL,
      description: 'סטודיו לבניית וקידום אתרים, אוטומציה עסקית ובינה מלאכותית',
      founder: {
        '@type': 'Person',
        name: 'אלעד חנינה',
        jobTitle: 'מייסד',
      },
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'חיים לסקוב 22',
        addressLocality: 'נתניה',
        addressCountry: 'IL',
      },
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: '+972-54-710-8219',
        contactType: 'sales',
        availableLanguage: ['Hebrew', 'English'],
      },
      sameAs: [
        'https://www.facebook.com/share/1BzC7fVZH5/?mibextid=wwXIfr',
        'https://www.linkedin.com/company/elad-automation',
        'https://www.instagram.com/elad.archive?igsh=czhjYWgzZDJpdXgx&utm_source=qr',
      ],
    })}</script>
  </Helmet>
);

/**
 * JSON-LD BreadcrumbList schema.
 */
export const BreadcrumbSchema = ({ items }: { items: { name: string; path: string }[] }) => (
  <Helmet>
    <script type="application/ld+json">{JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: items.map((item, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: item.name,
        item: `${SITE_URL}${item.path}`,
      })),
    })}</script>
  </Helmet>
);

/**
 * JSON-LD LocalBusiness schema for the contact page.
 */
export const LocalBusinessSchema = () => (
  <Helmet>
    <script type="application/ld+json">{JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'LocalBusiness',
      name: SITE_NAME,
      url: SITE_URL,
      telephone: '+972-54-710-8219',
      email: 'eladauto66@gmail.com',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'חיים לסקוב 22',
        addressLocality: 'נתניה',
        addressCountry: 'IL',
      },
      priceRange: '$$',
    })}</script>
  </Helmet>
);

/**
 * JSON-LD Article schema for blog posts.
 */
export const ArticleSchema = ({ title, description, path, datePublished }: { title: string; description: string; path: string; datePublished: string }) => (
  <Helmet>
    <script type="application/ld+json">{JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: title,
      description,
      url: `${SITE_URL}${path}`,
      datePublished,
      dateModified: datePublished,
      author: {
        '@type': 'Person',
        name: 'אלעד חנינה',
        url: `${SITE_URL}/about`,
      },
      publisher: {
        '@type': 'Organization',
        name: SITE_NAME,
        url: SITE_URL,
      },
      inLanguage: 'he-IL',
    })}</script>
  </Helmet>
);

/**
 * JSON-LD Service schema for service/solution pages.
 */
export const ServiceSchema = ({ name, description, path }: { name: string; description: string; path: string }) => (
  <Helmet>
    <script type="application/ld+json">{JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Service',
      serviceType: name,
      name,
      description,
      url: `${SITE_URL}${path}`,
      provider: {
        '@type': 'LocalBusiness',
        name: SITE_NAME,
        url: SITE_URL,
        telephone: '+972-54-710-8219',
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'חיים לסקוב 22',
          addressLocality: 'נתניה',
          addressCountry: 'IL',
        },
      },
      areaServed: { '@type': 'Country', name: 'Israel' },
      inLanguage: 'he',
    })}</script>
  </Helmet>
);

/**
 * JSON-LD Person schema for the founder — entity authority for E-E-A-T and AI answer engines.
 */
export const PersonSchema = () => (
  <Helmet>
    <script type="application/ld+json">{JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: 'אלעד חנינה',
      jobTitle: 'מייסד, HEY Digital',
      url: `${SITE_URL}/about`,
      worksFor: {
        '@type': 'Organization',
        name: SITE_NAME,
        url: SITE_URL,
      },
      knowsAbout: ['בניית אתרים', 'קידום אתרים', 'אוטומציה עסקית', 'בינה מלאכותית לעסקים', 'CRM', 'אוטומציית WhatsApp'],
      sameAs: [
        'https://www.linkedin.com/company/elad-automation',
        'https://www.instagram.com/elad.archive',
      ],
    })}</script>
  </Helmet>
);

/**
 * JSON-LD FAQPage schema.
 */
export const FAQSchema = ({ items }: { items: { question: string; answer: string }[] }) => (
  <Helmet>
    <script type="application/ld+json">{JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: items.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
      })),
    })}</script>
  </Helmet>
);
