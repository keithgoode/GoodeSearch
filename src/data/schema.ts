export const SITE_ORIGIN = 'https://goodesearch.com';
export const CALENDLY_URL = 'https://calendly.com/keithlgoode/30min';

export function buildBaseGraph(origin = SITE_ORIGIN) {
  const base = origin.replace(/\/$/, '');
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${base}/#organization`,
        name: 'GoodeSearch',
        url: base,
        logo: `${base}/favicon.png`,
        description:
          'Independent advisory for executive teams navigating search architecture, AI discoverability, and capital allocation decisions.',
        email: 'keith@goodesearch.com',
        founder: { '@id': `${base}/#person` },
        sameAs: ['https://www.linkedin.com/in/keithlgoode/'],
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Advisory Services',
          itemListElement: [
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                '@id': `${base}/#service-retainer`,
                name: 'Executive Advisory Retainer',
                description:
                  'Ongoing strategic counsel for founders and executive teams navigating search, AI visibility, and vendor decisions.',
                provider: { '@id': `${base}/#organization` },
                serviceType: 'Executive Advisory',
              },
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                '@id': `${base}/#service-audit`,
                name: 'AI & Search Visibility Audit',
                description:
                  "Independent assessment of your organization's search architecture and AI discoverability exposure.",
                provider: { '@id': `${base}/#organization` },
                serviceType: 'Strategic Audit',
              },
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                '@id': `${base}/#service-oversight`,
                name: 'Agency Oversight & Strategic Reset',
                description:
                  'Objective evaluation of agency performance, spend allocation, and strategic alignment.',
                provider: { '@id': `${base}/#organization` },
                serviceType: 'Agency Oversight',
              },
            },
          ],
        },
      },
      {
        '@type': 'Person',
        '@id': `${base}/#person`,
        name: 'Keith Goode',
        jobTitle: 'Executive Advisor',
        url: `${base}/about`,
        description:
          'Over two decades of enterprise experience in search architecture, digital product strategy, and executive decision-making at Dell, IBM, and Cox Automotive.',
        worksFor: { '@id': `${base}/#organization` },
        knowsAbout: [
          'Search Architecture',
          'AI Discoverability',
          'Digital Product Strategy',
          'Enterprise SEO',
          'Capital Allocation',
        ],
        sameAs: [
          'https://www.linkedin.com/in/keithlgoode/',
          'https://bsky.app/profile/keithgoode.bsky.social',
          'https://x.com/keithgoode',
        ],
      },
      {
        '@type': 'WebSite',
        '@id': `${base}/#website`,
        name: 'GoodeSearch',
        url: base,
        publisher: { '@id': `${base}/#organization` },
        inLanguage: 'en-US',
      },
    ],
  };
}

export function buildBlogPostingSchema(params: {
  origin?: string;
  headline: string;
  description: string;
  url: string;
  image: string;
  datePublished: string;
  dateModified?: string;
  author?: string;
}) {
  const base = (params.origin ?? SITE_ORIGIN).replace(/\/$/, '');
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: params.headline,
    description: params.description,
    url: params.url,
    image: params.image,
    datePublished: params.datePublished,
    ...(params.dateModified ? { dateModified: params.dateModified } : {}),
    author: {
      '@type': 'Person',
      '@id': `${base}/#person`,
      name: params.author ?? 'Keith Goode',
    },
    publisher: {
      '@type': 'Organization',
      '@id': `${base}/#organization`,
      name: 'GoodeSearch',
      logo: `${base}/favicon.png`,
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': params.url,
    },
  };
}

export function buildBreadcrumbSchema(items: Array<{ name: string; item: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((entry, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: entry.name,
      item: entry.item,
    })),
  };
}
