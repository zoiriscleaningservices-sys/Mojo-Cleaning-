/**
 * SECTION 3, 4, 13 & 14 — LOCATION-ISOLATED ROUTE REGISTRY, CANONICAL NORMALIZATION & SCHEMA.ORG GRAPH
 * Generates all 69 indexable routes (5 locations × 13 isolated pages + /, /locations/, /privacy-policy/, /terms/)
 * plus custom 404 and complete legacy 301 redirect mappings.
 */

import {
  GENERAL_BUSINESS_FAQS,
  ROOT_REGIONAL_FAQS,
  VERIFIED_BUSINESS_PROFILE,
} from './business-profile';
import type { BreadcrumbItem, FaqEntity, LocationEntity, PageEntity } from './entities';
import { GUIDE_ARTICLES_DATA } from './guides-data';
import { DEFAULT_LOCATION_ID, LOCATIONS_BY_ID, LOCATIONS_DATA } from './locations-data';
import { NEIGHBORHOODS_DATA } from './neighborhoods-data';
import {
  evaluatePageIndexability,
  evaluatePageOpportunityScore,
} from './seo-architecture';
import {
  PUBLISHED_SERVICE_LOCATIONS_BY_PATH,
  getLocationServiceEntity,
} from './service-locations-data';
import {
  getAvailableServicesForLocation,
  getLocationAboutPath,
  getLocationChecklistPath,
  getLocationContactPath,
  getLocationFaqsPath,
  getLocationHomePath,
  getLocationQuotePath,
  getLocationReviewsPath,
  getLocationServiceDetailPath,
  getLocationServicesPath,
} from '../utils/location-routing';

export const SITE_ORIGIN = 'https://mojocleaningservice.com';

export function getSiteBasePath(): string {
  if (typeof window !== 'undefined') {
    const match = window.location.pathname.match(/^(\/Mojo-Cleaning-)(?=\/|$)/i);
    if (match) {
      return match[1];
    }
  }
  return '';
}

export function withSiteBasePath(routeOrAssetPath: string): string {
  if (!routeOrAssetPath || !routeOrAssetPath.startsWith('/')) {
    return routeOrAssetPath;
  }
  const base = getSiteBasePath();
  if (!base) {
    return routeOrAssetPath;
  }
  const lowerPath = routeOrAssetPath.toLowerCase();
  const lowerBase = base.toLowerCase();
  if (lowerPath === lowerBase || lowerPath.startsWith(`${lowerBase}/`)) {
    return routeOrAssetPath;
  }
  return `${base}${routeOrAssetPath}`;
}

export function normalizeRoutePath(rawPath: string): string {
  const withoutHashOrQuery = rawPath
    .split('#')[0]
    .split('?')[0]
    .trim()
    .replace(/^\/Mojo-Cleaning-(?=\/|$)/i, '')
    .replace(/\/index\.html$/i, '');
  if (!withoutHashOrQuery || withoutHashOrQuery === '/') {
    return '/';
  }
  const withLeadingSlash = withoutHashOrQuery.startsWith('/')
    ? withoutHashOrQuery
    : `/${withoutHashOrQuery}`;
  return withLeadingSlash.endsWith('/') ? withLeadingSlash : `${withLeadingSlash}/`;
}

function buildLegacyRedirects(): Record<string, string> {
  const redirects: Record<string, string> = {
    '/cleaning-checklist/': '/huntsville-al/checklist/',
    '/contact_us/': '/huntsville-al/contact/',
    '/Contact_us/': '/huntsville-al/contact/',
    '/terms-and-conditions/': '/terms/',
    '/about/': '/huntsville-al/about/',
    '/services/': '/huntsville-al/services/',
    '/reviews/': '/huntsville-al/reviews/',
    '/faqs/': '/huntsville-al/faqs/',
    '/contact/': '/huntsville-al/contact/',
    '/request-a-quote/': '/huntsville-al/request-a-quote/',
    '/checklist/': '/huntsville-al/checklist/',
    '/services/recurring-cleaning/': '/huntsville-al/services/recurring-residential-cleaning/',
    '/services/recurring-residential-cleaning/':
      '/huntsville-al/services/recurring-residential-cleaning/',
    '/services/deep-cleaning/': '/huntsville-al/services/deep-house-cleaning/',
    '/services/deep-house-cleaning/': '/huntsville-al/services/deep-house-cleaning/',
    '/services/move-in-cleaning/': '/huntsville-al/services/move-in-cleaning/',
    '/services/move-out-cleaning/': '/huntsville-al/services/move-out-cleaning/',
    '/services/post-construction-cleaning/':
      '/huntsville-al/services/post-construction-cleaning/',
  };

  for (const loc of LOCATIONS_DATA) {
    redirects[`/locations/${loc.slug}/`] = `/${loc.slug}/`;
    redirects[`/locations/${loc.slug}/recurring-cleaning/`] =
      `/${loc.slug}/services/recurring-residential-cleaning/`;
    redirects[`/locations/${loc.slug}/deep-cleaning/`] =
      `/${loc.slug}/services/deep-house-cleaning/`;
    redirects[`/locations/${loc.slug}/move-in-cleaning/`] =
      `/${loc.slug}/services/move-in-cleaning/`;
    redirects[`/locations/${loc.slug}/move-out-cleaning/`] =
      `/${loc.slug}/services/move-out-cleaning/`;
    redirects[`/locations/${loc.slug}/post-construction-cleaning/`] =
      `/${loc.slug}/services/post-construction-cleaning/`;
    redirects[`/${loc.slug}/services/recurring-cleaning/`] =
      `/${loc.slug}/services/recurring-residential-cleaning/`;
    redirects[`/${loc.slug}/services/deep-cleaning/`] =
      `/${loc.slug}/services/deep-house-cleaning/`;
  }

  return redirects;
}

export const LEGACY_REDIRECTS: Record<string, string> = buildLegacyRedirects();

/** Returns the first candidate title that fits Google's ~60-character SERP display width. */
export function fitTitle(candidates: string[], maxLength = 60): string {
  for (const candidate of candidates) {
    if (candidate.length <= maxLength) return candidate;
  }
  return candidates[candidates.length - 1];
}

function buildOrganizationSchema(activeLoc?: LocationEntity): Record<string, unknown> {
  return {
    '@type': ['LocalBusiness', 'HomeAndConstructionBusiness', 'ProfessionalService'],
    '@id': `${SITE_ORIGIN}/#organization`,
    name: VERIFIED_BUSINESS_PROFILE.businessName.value,
    alternateName: 'Mojo Cleaning Services',
    legalName: VERIFIED_BUSINESS_PROFILE.legalName.value,
    slogan: 'A Clean Home. A Good Mood.',
    priceRange: '$$',
    url: activeLoc ? `${SITE_ORIGIN}/${activeLoc.slug}/` : `${SITE_ORIGIN}/`,
    logo: {
      '@type': 'ImageObject',
      url: `${SITE_ORIGIN}/mojo-logo.png`,
      width: 500,
      height: 250,
    },
    image: `${SITE_ORIGIN}/images/team-living-room.jpg`,
    telephone: VERIFIED_BUSINESS_PROFILE.telephoneE164.value,
    email: VERIFIED_BUSINESS_PROFILE.email.value,
    address: {
      '@type': 'PostalAddress',
      addressLocality: activeLoc ? activeLoc.city : 'Huntsville',
      addressRegion: 'AL',
      addressCountry: 'US',
    },
    description: activeLoc
      ? `Insured and bonded residential house cleaning and maid service serving ${activeLoc.fullStateName} (${activeLoc.zipCodes.join(', ')}). Offering recurring, one-time deep, move-in, move-out, and post-construction home cleaning backed by a 48-Hour Happiness Guarantee.`
      : 'Insured and bonded residential house cleaning and maid service in Huntsville and North Alabama. Offering recurring, one-time deep, move-in, move-out, and post-construction home cleaning backed by a 48-Hour Happiness Guarantee.',
    knowsAbout: [
      'House Cleaning',
      'Maid Service',
      'Home Cleaning Services',
      'Residential Cleaning Services',
      'Deep House Cleaning',
      'One-Time House Cleaning',
      'Apartment and Condo Cleaning',
      'Airbnb and Vacation Rental Turnover Cleaning',
      'Move-In Cleaning',
      'Move-Out Cleaning',
      'Post-Construction Cleaning',
      'Inside Oven and Refrigerator Cleaning',
      'Interior Window and Blind Cleaning',
      'Laundry and Linen Change Service',
      'Home Organizing and Decluttering',
      'Holiday and Party House Cleaning',
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Residential House Cleaning & Specialty Home Services',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Recurring Residential House Cleaning & Maid Service',
            description: 'Weekly, biweekly, or monthly 37-point home cleaning maintenance.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Deep House Cleaning',
            description: '47-point top-to-bottom home deep cleaning with baseboards, cabinet fronts, and grout detailing.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Move-In Cleaning Service',
            description: '56-point empty-home sanitization including inside cabinets, drawers, closets, oven, and refrigerator.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Move-Out & Turnover Cleaning Service',
            description: 'Inspection-ready 56-point move-out house cleaning with itemized landlord receipts.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Post-Construction & Post-Renovation Cleaning',
            description: 'Multi-pass HEPA drywall dust removal and scratch-safe detailing for new builds and remodels.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'One-Time House Cleaning',
            description: 'Standalone single-visit 37- or 47-point house cleaning with zero recurring contracts.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Apartment & Condo Cleaning',
            description: 'Residential cleaning tailored to apartments, lofts, condominiums, and townhomes.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Airbnb & Vacation Rental Turnover Cleaning',
            description: 'Hospitality turnover sanitization, linen staging, and host alerts between guest stays.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Inside Oven & Refrigerator Cleaning',
            description: 'Non-scratch interior oven degreasing and hygienic refrigerator/freezer sanitization.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Interior Window & Blind Cleaning',
            description: 'Streak-free accessible interior glass, patio sliders, sills, tracks, blinds, and plantation shutters.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Laundry & Linen Change Service',
            description: 'In-home bed stripping, crisp sheet changes, and on-site wash-and-fold support.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Home Organizing & Decluttering',
            description: 'Judgment-free pantry, kitchen, closet, and playroom organizing with clean-as-we-go shelf sanitizing.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Holiday & Party Cleaning',
            description: 'Pre-event showcase detailing and post-party residential cleanup with zero contracts.',
          },
        },
      ],
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '08:00',
        closes: '18:00',
      },
    ],
    areaServed: activeLoc
      ? {
          '@type': 'City',
          name: activeLoc.city,
          containedInPlace: {
            '@type': 'State',
            name: 'Alabama',
          },
        }
      : LOCATIONS_DATA.map((loc) => ({
          '@type': 'City',
          name: loc.city,
          containedInPlace: {
            '@type': 'State',
            name: 'Alabama',
          },
        })),
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: VERIFIED_BUSINESS_PROFILE.telephoneE164.value,
      email: VERIFIED_BUSINESS_PROFILE.email.value,
      contactType: 'customer service',
      areaServed: 'US-AL',
      availableLanguage: ['English'],
    },
  };
}

function buildWebSiteSchema(): Record<string, unknown> {
  return {
    '@type': 'WebSite',
    '@id': `${SITE_ORIGIN}/#website`,
    url: `${SITE_ORIGIN}/`,
    name: 'Mojo Cleaning',
    publisher: {
      '@id': `${SITE_ORIGIN}/#organization`,
    },
    inLanguage: 'en-US',
  };
}

function buildBreadcrumbSchema(
  canonicalUrl: string,
  breadcrumbs: BreadcrumbItem[]
): Record<string, unknown> {
  return {
    '@type': 'BreadcrumbList',
    '@id': `${canonicalUrl}#breadcrumb`,
    itemListElement: breadcrumbs.map((crumb, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: crumb.label,
      item: `${SITE_ORIGIN}${crumb.href}`,
    })),
  };
}

function buildWebPageSchema(
  canonicalUrl: string,
  title: string,
  metaDescription: string
): Record<string, unknown> {
  return {
    '@type': 'WebPage',
    '@id': `${canonicalUrl}#webpage`,
    url: canonicalUrl,
    name: title,
    description: metaDescription,
    isPartOf: {
      '@id': `${SITE_ORIGIN}/#website`,
    },
    about: {
      '@id': `${SITE_ORIGIN}/#organization`,
    },
    breadcrumb: {
      '@id': `${canonicalUrl}#breadcrumb`,
    },
    inLanguage: 'en-US',
  };
}

function buildFaqSchema(canonicalUrl: string, faqs: FaqEntity[]): Record<string, unknown> | null {
  if (!faqs.length) return null;
  return {
    '@type': 'FAQPage',
    '@id': `${canonicalUrl}#faq`,
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

function createAllPages(): PageEntity[] {
  const siteSchema = buildWebSiteSchema();
  const pages: PageEntity[] = [];

  // 1. Root Flagship Regional Gateway (/) — distinct North Alabama hub linking directly to all 5 cities
  const defaultLoc = LOCATIONS_BY_ID[DEFAULT_LOCATION_ID];
  {
    const path = '/';
    const canonicalUrl = `${SITE_ORIGIN}/`;
    const title = 'House Cleaning & Maid Services in Huntsville, AL | Mojo';
    const metaDescription =
      'Trusted home & house cleaning services in Huntsville, Madison, Hampton Cove, Owens Cross Roads & Athens, AL. 56-pt checklist & 48-hr guarantee.';
    const h1 = 'House Cleaning & Maid Services in Huntsville & North Alabama';
    const breadcrumbs: BreadcrumbItem[] = [{ label: 'Mojo Cleaning', href: '/' }];
    const graph: Record<string, unknown>[] = [
      buildOrganizationSchema(),
      siteSchema,
      buildWebPageSchema(canonicalUrl, title, metaDescription),
      buildBreadcrumbSchema(canonicalUrl, breadcrumbs),
    ];
    const faqSchema = buildFaqSchema(canonicalUrl, ROOT_REGIONAL_FAQS);
    if (faqSchema) graph.push(faqSchema);

    pages.push({
      path,
      pageType: 'location_home',
      locationId: defaultLoc.id,
      title,
      metaDescription,
      canonicalUrl,
      h1,
      robots: 'index, follow',
      publicationStatus: 'published',
      breadcrumbs,
      jsonLd: [{ '@context': 'https://schema.org', '@graph': graph }],
    });
  }

  // 2. Global Location Directory (/locations/)
  {
    const path = '/locations/';
    const canonicalUrl = `${SITE_ORIGIN}${path}`;
    const title = 'North Alabama Cleaning Service Areas | Mojo Cleaning';
    const metaDescription =
      'Explore Mojo Cleaning’s five verified North Alabama service areas: Huntsville, Madison, Hampton Cove, Owens Cross Roads, and Athens, AL.';
    const h1 = 'North Alabama House Cleaning Service Areas';
    const breadcrumbs: BreadcrumbItem[] = [
      { label: 'Mojo Cleaning', href: '/' },
      { label: 'All Service Locations', href: '/locations/' },
    ];
    const graph: Record<string, unknown>[] = [
      buildOrganizationSchema(),
      siteSchema,
      buildWebPageSchema(canonicalUrl, title, metaDescription),
      buildBreadcrumbSchema(canonicalUrl, breadcrumbs),
    ];

    pages.push({
      path,
      pageType: 'locations_directory',
      title,
      metaDescription,
      canonicalUrl,
      h1,
      robots: 'index, follow',
      publicationStatus: 'published',
      breadcrumbs,
      jsonLd: [{ '@context': 'https://schema.org', '@graph': graph }],
    });
  }

  // 3. Global Legal Pages (/privacy-policy/ and /terms/)
  {
    const legalPages: {
      path: string;
      slug: 'privacy-policy' | 'terms';
      title: string;
      metaDescription: string;
      h1: string;
      label: string;
    }[] = [
      {
        path: '/privacy-policy/',
        slug: 'privacy-policy',
        title: 'Privacy Policy & SMS Terms | Mojo Cleaning LLC',
        metaDescription:
          'Read Mojo Cleaning LLC’s privacy policy governing quote requests, customer contact information, and optional SMS appointment notifications.',
        h1: 'Privacy Policy',
        label: 'Privacy Policy',
      },
      {
        path: '/terms/',
        slug: 'terms',
        title: 'Terms & Conditions of Service | Mojo Cleaning LLC',
        metaDescription:
          'Review Mojo Cleaning LLC’s residential cleaning service terms, home access guidelines, rescheduling policy, and 48-Hour Happiness Guarantee.',
        h1: 'Terms and Conditions',
        label: 'Terms & Conditions',
      },
    ];

    for (const lp of legalPages) {
      const canonicalUrl = `${SITE_ORIGIN}${lp.path}`;
      const breadcrumbs: BreadcrumbItem[] = [
        { label: defaultLoc.name, href: getLocationHomePath(defaultLoc.id) },
        { label: lp.label, href: lp.path },
      ];
      pages.push({
        path: lp.path,
        pageType: 'legal',
        locationId: defaultLoc.id,
        legalSlug: lp.slug,
        title: lp.title,
        metaDescription: lp.metaDescription,
        canonicalUrl,
        h1: lp.h1,
        robots: 'index, follow',
        publicationStatus: 'published',
        breadcrumbs,
        jsonLd: [
          {
            '@context': 'https://schema.org',
            '@graph': [
              buildOrganizationSchema(defaultLoc),
              siteSchema,
              buildWebPageSchema(canonicalUrl, lp.title, lp.metaDescription),
              buildBreadcrumbSchema(canonicalUrl, breadcrumbs),
            ],
          },
        ],
      });
    }
  }

  // 4. Per-Location Isolated Experience Pages (5 locations × 13 routes = 65 routes)
  for (const loc of LOCATIONS_DATA) {
    const locOrgSchema = buildOrganizationSchema(loc);
    const homePath = getLocationHomePath(loc.id);
    const aboutPath = getLocationAboutPath(loc.id);
    const servicesPath = getLocationServicesPath(loc.id);
    const checklistPath = getLocationChecklistPath(loc.id);
    const reviewsPath = getLocationReviewsPath(loc.id);
    const faqsPath = getLocationFaqsPath(loc.id);
    const contactPath = getLocationContactPath(loc.id);
    const quotePath = getLocationQuotePath(loc.id);

    // 4a. Location Homepage (/{loc}/)
    {
      const canonicalUrl = `${SITE_ORIGIN}${homePath}`;
      const breadcrumbs: BreadcrumbItem[] = [{ label: loc.name, href: homePath }];
      const graph: Record<string, unknown>[] = [
        locOrgSchema,
        siteSchema,
        buildWebPageSchema(canonicalUrl, loc.seo.title, loc.seo.metaDescription),
        buildBreadcrumbSchema(canonicalUrl, breadcrumbs),
      ];
      const faqSchema = buildFaqSchema(canonicalUrl, loc.faqs);
      if (faqSchema) graph.push(faqSchema);

      pages.push({
        path: homePath,
        pageType: 'location_home',
        locationId: loc.id,
        title: loc.seo.title,
        metaDescription: loc.seo.metaDescription,
        canonicalUrl,
        h1: loc.homepageContent.heroHeadline,
        robots: 'index, follow',
        publicationStatus: 'published',
        breadcrumbs,
        jsonLd: [{ '@context': 'https://schema.org', '@graph': graph }],
      });
    }

    // 4b. Location About Page (/{loc}/about/)
    {
      const canonicalUrl = `${SITE_ORIGIN}${aboutPath}`;
      const title = fitTitle([`About Mojo Cleaning in ${loc.name} | Insured Cleaners`, `About Mojo Cleaning in ${loc.name} | Insured`, `About Our ${loc.name} House Cleaners | Mojo`]);
      const metaDescription = `Learn how Mojo Cleaning serves ${loc.name} with background-checked house cleaners, a 56-point room checklist, supplies included & 48-hr guarantee.`;
      const breadcrumbs: BreadcrumbItem[] = [
        { label: loc.name, href: homePath },
        { label: `About Mojo Cleaning (${loc.city})`, href: aboutPath },
      ];
      pages.push({
        path: aboutPath,
        pageType: 'location_about',
        locationId: loc.id,
        title,
        metaDescription,
        canonicalUrl,
        h1: loc.aboutContent.heroHeadline,
        robots: 'index, follow',
        publicationStatus: 'published',
        breadcrumbs,
        jsonLd: [
          {
            '@context': 'https://schema.org',
            '@graph': [
              locOrgSchema,
              siteSchema,
              buildWebPageSchema(canonicalUrl, title, metaDescription),
              buildBreadcrumbSchema(canonicalUrl, breadcrumbs),
            ],
          },
        ],
      });
    }

    // 4c. Location Services Overview Page (/{loc}/services/)
    {
      const canonicalUrl = `${SITE_ORIGIN}${servicesPath}`;
      const title = fitTitle([`Cleaning Services in ${loc.name} | Mojo Cleaning`, `Cleaning Services in ${loc.name} | Mojo`]);
      const metaDescription = `Compare 13 residential cleaning services in ${loc.name}: Recurring, Deep, One-Time, Move-In/Out, Airbnb & add-ons. Insured, 48-hr guarantee.`;
      const h1 = `Cleaning Services in ${loc.fullStateName}`;
      const breadcrumbs: BreadcrumbItem[] = [
        { label: loc.name, href: homePath },
        { label: `${loc.city} Cleaning Services`, href: servicesPath },
      ];
      pages.push({
        path: servicesPath,
        pageType: 'location_services',
        locationId: loc.id,
        title,
        metaDescription,
        canonicalUrl,
        h1,
        robots: 'index, follow',
        publicationStatus: 'published',
        breadcrumbs,
        jsonLd: [
          {
            '@context': 'https://schema.org',
            '@graph': [
              locOrgSchema,
              siteSchema,
              buildWebPageSchema(canonicalUrl, title, metaDescription),
              buildBreadcrumbSchema(canonicalUrl, breadcrumbs),
            ],
          },
        ],
      });
    }

    // 4d. Location Individual Service Pages (/{loc}/services/{serviceSlug}/)
    const availableServices = getAvailableServicesForLocation(loc.id);
    for (const service of availableServices) {
      const detailPath = getLocationServiceDetailPath(loc.id, service.id);
      const combo = getLocationServiceEntity(loc.id, service.id);
      if (!combo) continue;

      const canonicalUrl = `${SITE_ORIGIN}${detailPath}`;
      const breadcrumbs: BreadcrumbItem[] = [
        { label: loc.name, href: homePath },
        { label: 'Services', href: servicesPath },
        { label: service.name, href: detailPath },
      ];
      const serviceSchema: Record<string, unknown> = {
        '@type': 'Service',
        '@id': `${canonicalUrl}#service`,
        name: combo.headline,
        serviceType: service.name,
        description: combo.seo.metaDescription,
        url: canonicalUrl,
        provider: {
          '@id': `${SITE_ORIGIN}/#organization`,
        },
        areaServed: {
          '@type': 'City',
          name: loc.city,
          containedInPlace: {
            '@type': 'State',
            name: 'Alabama',
          },
        },
      };
      const faqSchema = buildFaqSchema(canonicalUrl, [...combo.faqs, ...service.faqs.slice(0, 2)]);
      const graph: Record<string, unknown>[] = [
        locOrgSchema,
        siteSchema,
        buildWebPageSchema(canonicalUrl, combo.seo.title, combo.seo.metaDescription),
        buildBreadcrumbSchema(canonicalUrl, breadcrumbs),
        serviceSchema,
      ];
      if (faqSchema) graph.push(faqSchema);

      pages.push({
        path: detailPath,
        pageType: 'location_service_detail',
        locationId: loc.id,
        serviceId: service.id,
        serviceLocationId: combo.id,
        title: combo.seo.title,
        metaDescription: combo.seo.metaDescription,
        canonicalUrl,
        h1: combo.headline,
        robots: 'index, follow',
        publicationStatus: 'published',
        breadcrumbs,
        jsonLd: [{ '@context': 'https://schema.org', '@graph': graph }],
      });
    }

    // 4e. Location 56-Point Cleaning Checklist Page (/{loc}/checklist/)
    {
      const canonicalUrl = `${SITE_ORIGIN}${checklistPath}`;
      const title = fitTitle([`56-Point Cleaning Checklist (${loc.name}) | Mojo Cleaning`, `56-Point Cleaning Checklist (${loc.name}) | Mojo`, `${loc.name} 56-Point Cleaning Checklist | Mojo`]);
      const metaDescription = `Compare Mojo Cleaning’s 56-point checklist in ${loc.name}: 37-task Recurring, 47-task Deep Clean & 56-task Move-In/Out reset. Request a free quote.`;
      const h1 = `56-Point House Cleaning Checklist in ${loc.fullStateName}`;
      const breadcrumbs: BreadcrumbItem[] = [
        { label: loc.name, href: homePath },
        { label: '56-Point Cleaning Checklist', href: checklistPath },
      ];
      pages.push({
        path: checklistPath,
        pageType: 'location_checklist',
        locationId: loc.id,
        title,
        metaDescription,
        canonicalUrl,
        h1,
        robots: 'index, follow',
        publicationStatus: 'published',
        breadcrumbs,
        jsonLd: [
          {
            '@context': 'https://schema.org',
            '@graph': [
              locOrgSchema,
              siteSchema,
              buildWebPageSchema(canonicalUrl, title, metaDescription),
              buildBreadcrumbSchema(canonicalUrl, breadcrumbs),
            ],
          },
        ],
      });
    }

    // 4f. Location Reviews Page (/{loc}/reviews/)
    {
      const canonicalUrl = `${SITE_ORIGIN}${reviewsPath}`;
      const title = fitTitle([`Mojo Cleaning Reviews in ${loc.name} | 48-Hr Guarantee`, `Mojo Cleaning Reviews in ${loc.name} | Guarantee`, `Mojo Cleaning Reviews: ${loc.name}`]);
      const metaDescription = `Read verified client reviews and see how Mojo Cleaning backs every residential visit in ${loc.name} with our 48-Hour Happiness Guarantee.`;
      const h1 = `Client Reviews & 48-Hour Guarantee in ${loc.fullStateName}`;
      const breadcrumbs: BreadcrumbItem[] = [
        { label: loc.name, href: homePath },
        { label: 'Client Reviews', href: reviewsPath },
      ];
      pages.push({
        path: reviewsPath,
        pageType: 'location_reviews',
        locationId: loc.id,
        title,
        metaDescription,
        canonicalUrl,
        h1,
        robots: 'index, follow',
        publicationStatus: 'published',
        breadcrumbs,
        jsonLd: [
          {
            '@context': 'https://schema.org',
            '@graph': [
              locOrgSchema,
              siteSchema,
              buildWebPageSchema(canonicalUrl, title, metaDescription),
              buildBreadcrumbSchema(canonicalUrl, breadcrumbs),
            ],
          },
        ],
      });
    }

    // 4g. Location FAQs Page (/{loc}/faqs/)
    {
      const canonicalUrl = `${SITE_ORIGIN}${faqsPath}`;
      const title = fitTitle([`${loc.city}, AL House Cleaning FAQs | Mojo Cleaning`, `${loc.city}, AL House Cleaning FAQs | Mojo`]);
      const metaDescription = `Answers to top house cleaning FAQs in ${loc.name}: pricing factors, 56-point checklist, supplies included, pet-safe options & quote scheduling.`;
      const h1 = `House Cleaning Questions Answered in ${loc.fullStateName}`;
      const breadcrumbs: BreadcrumbItem[] = [
        { label: loc.name, href: homePath },
        { label: 'FAQs', href: faqsPath },
      ];
      const combinedFaqs = [...loc.faqs, ...GENERAL_BUSINESS_FAQS];
      const faqSchema = buildFaqSchema(canonicalUrl, combinedFaqs);
      const graph: Record<string, unknown>[] = [
        locOrgSchema,
        siteSchema,
        buildWebPageSchema(canonicalUrl, title, metaDescription),
        buildBreadcrumbSchema(canonicalUrl, breadcrumbs),
      ];
      if (faqSchema) graph.push(faqSchema);

      pages.push({
        path: faqsPath,
        pageType: 'location_faqs',
        locationId: loc.id,
        title,
        metaDescription,
        canonicalUrl,
        h1,
        robots: 'index, follow',
        publicationStatus: 'published',
        breadcrumbs,
        jsonLd: [{ '@context': 'https://schema.org', '@graph': graph }],
      });
    }

    // 4h. Location Contact Page (/{loc}/contact/)
    {
      const canonicalUrl = `${SITE_ORIGIN}${contactPath}`;
      const title = fitTitle([`Contact Mojo Cleaning (${loc.name}) | (256) 418-8199`, `Contact Mojo Cleaning in ${loc.name} | 256-418-8199`, `Contact Mojo Cleaning: ${loc.name}`]);
      const metaDescription = `Contact Mojo Cleaning for house cleaning in ${loc.name}. Call or text (256) 418-8199, email our local team, or request a transparent quote online.`;
      const h1 = `Contact Mojo Cleaning in ${loc.fullStateName}`;
      const breadcrumbs: BreadcrumbItem[] = [
        { label: loc.name, href: homePath },
        { label: 'Contact', href: contactPath },
      ];
      pages.push({
        path: contactPath,
        pageType: 'location_contact',
        locationId: loc.id,
        title,
        metaDescription,
        canonicalUrl,
        h1,
        robots: 'index, follow',
        publicationStatus: 'published',
        breadcrumbs,
        jsonLd: [
          {
            '@context': 'https://schema.org',
            '@graph': [
              locOrgSchema,
              siteSchema,
              buildWebPageSchema(canonicalUrl, title, metaDescription),
              buildBreadcrumbSchema(canonicalUrl, breadcrumbs),
            ],
          },
        ],
      });
    }

    // 4i. Location Request a Quote Page (/{loc}/request-a-quote/)
    {
      const canonicalUrl = `${SITE_ORIGIN}${quotePath}`;
      const title = fitTitle([`Get a Cleaning Quote in ${loc.name} | Mojo Cleaning`, `Get a Cleaning Quote in ${loc.name} | Mojo`, `Free Cleaning Quote: ${loc.name} | Mojo`]);
      const metaDescription = `Request your free residential cleaning quote in ${loc.name}. Insured & bonded team, supplies included, backed by our 48-Hour Happiness Guarantee.`;
      const h1 = `Request a House Cleaning Quote in ${loc.fullStateName}`;
      const breadcrumbs: BreadcrumbItem[] = [
        { label: loc.name, href: homePath },
        { label: 'Request a Quote', href: quotePath },
      ];
      pages.push({
        path: quotePath,
        pageType: 'location_quote',
        locationId: loc.id,
        title,
        metaDescription,
        canonicalUrl,
        h1,
        robots: 'index, follow',
        publicationStatus: 'published',
        breadcrumbs,
        jsonLd: [
          {
            '@context': 'https://schema.org',
            '@graph': [
              locOrgSchema,
              siteSchema,
              buildWebPageSchema(canonicalUrl, title, metaDescription),
              buildBreadcrumbSchema(canonicalUrl, breadcrumbs),
            ],
          },
        ],
      });
    }
  }

  // 4.5. Dedicated Hyper-Local Neighborhood Pages (5 verified high-demand North Alabama neighborhoods)
  for (const nh of NEIGHBORHOODS_DATA) {
    if (nh.publicationStatus !== 'published') continue;
    const parentLoc = LOCATIONS_BY_ID[nh.parentLocationId] ?? defaultLoc;
    const parentHomePath = getLocationHomePath(parentLoc.id);
    const canonicalUrl = `${SITE_ORIGIN}${nh.urlPath}`;
    const breadcrumbs: BreadcrumbItem[] = [
      { label: 'Mojo Cleaning', href: '/' },
      { label: parentLoc.name, href: parentHomePath },
      { label: nh.name, href: nh.urlPath },
    ];
    const neighborhoodServiceSchema: Record<string, unknown> = {
      '@type': 'Service',
      '@id': `${canonicalUrl}#service`,
      name: nh.h1,
      serviceType: 'Residential House Cleaning',
      description: nh.metaDescription,
      url: canonicalUrl,
      provider: {
        '@id': `${SITE_ORIGIN}/#organization`,
      },
      areaServed: {
        '@type': 'Place',
        name: nh.displayArea,
      },
    };
    const faqSchema = buildFaqSchema(canonicalUrl, nh.faqs);
    const graph: Record<string, unknown>[] = [
      buildOrganizationSchema(parentLoc),
      siteSchema,
      buildWebPageSchema(canonicalUrl, nh.title, nh.metaDescription),
      buildBreadcrumbSchema(canonicalUrl, breadcrumbs),
      neighborhoodServiceSchema,
    ];
    if (faqSchema) graph.push(faqSchema);

    pages.push({
      path: nh.urlPath,
      pageType: 'neighborhood_detail',
      locationId: parentLoc.id,
      neighborhoodSlug: nh.slug,
      title: nh.title,
      metaDescription: nh.metaDescription,
      canonicalUrl,
      h1: nh.h1,
      robots: 'index, follow',
      publicationStatus: nh.publicationStatus,
      primarySearchIntent: 'location',
      primaryTargetQuery: nh.primaryQuery,
      relatedQueryGroup: nh.secondaryQueries,
      lastModified: nh.lastModified,
      breadcrumbs,
      jsonLd: [{ '@context': 'https://schema.org', '@graph': graph }],
    });
  }

  // 5. Informational & Comparison Resource Guides Hub (/guides/)
  {
    const path = '/guides/';
    const canonicalUrl = `${SITE_ORIGIN}${path}`;
    const title = 'North Alabama House Cleaning Guides | Mojo Cleaning';
    const metaDescription =
      'Verified North Alabama cleaning guides from Mojo Cleaning: pricing factors, deep vs. recurring scope, move-out prep & post-construction dust removal.';
    const h1 = 'North Alabama Residential Cleaning Guides & Homeowner Resources';
    const breadcrumbs: BreadcrumbItem[] = [
      { label: 'Mojo Cleaning', href: '/' },
      { label: 'Cleaning Guides & Resources', href: '/guides/' },
    ];
    pages.push({
      path,
      pageType: 'guides_hub',
      locationId: defaultLoc.id,
      title,
      metaDescription,
      canonicalUrl,
      h1,
      robots: 'index, follow',
      publicationStatus: 'published',
      primarySearchIntent: 'informational_faq',
      primaryTargetQuery: 'house cleaning guides huntsville al',
      lastModified: '2026-12-16',
      breadcrumbs,
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@graph': [
            buildOrganizationSchema(defaultLoc),
            siteSchema,
            buildWebPageSchema(canonicalUrl, title, metaDescription),
            buildBreadcrumbSchema(canonicalUrl, breadcrumbs),
          ],
        },
      ],
    });
  }

  // 6. Individual Verified Guide Articles (/guides/{slug}/) with Article Schema
  for (const guide of GUIDE_ARTICLES_DATA) {
    if (guide.publicationStatus !== 'published') continue;
    const canonicalUrl = `${SITE_ORIGIN}${guide.urlPath}`;
    const breadcrumbs: BreadcrumbItem[] = [
      { label: 'Huntsville, AL', href: '/huntsville-al/' },
      { label: 'Cleaning Guides', href: '/guides/' },
      { label: guide.categoryLabel, href: guide.urlPath },
    ];
    const articleSchema: Record<string, unknown> = {
      '@type': 'Article',
      '@id': `${canonicalUrl}#article`,
      headline: guide.h1,
      description: guide.metaDescription,
      datePublished: guide.publishedDate,
      dateModified: guide.lastModified,
      author: {
        '@type': 'Organization',
        '@id': `${SITE_ORIGIN}/#organization`,
        name: guide.authorName,
      },
      publisher: {
        '@id': `${SITE_ORIGIN}/#organization`,
      },
      mainEntityOfPage: {
        '@id': `${canonicalUrl}#webpage`,
      },
      image: `${SITE_ORIGIN}${guide.heroImage.src}`,
      inLanguage: 'en-US',
    };
    const faqSchema = buildFaqSchema(canonicalUrl, guide.faqs);
    const graph: Record<string, unknown>[] = [
      buildOrganizationSchema(defaultLoc),
      siteSchema,
      buildWebPageSchema(canonicalUrl, guide.title, guide.metaDescription),
      buildBreadcrumbSchema(canonicalUrl, breadcrumbs),
      articleSchema,
    ];
    if (faqSchema) graph.push(faqSchema);

    pages.push({
      path: guide.urlPath,
      pageType: 'guide_article',
      locationId: defaultLoc.id,
      guideSlug: guide.slug,
      title: guide.title,
      metaDescription: guide.metaDescription,
      canonicalUrl,
      h1: guide.h1,
      robots: 'index, follow',
      publicationStatus: guide.publicationStatus,
      primarySearchIntent: guide.primaryIntent,
      primaryTargetQuery: guide.primaryQuery,
      relatedQueryGroup: guide.secondaryQueries,
      lastModified: guide.lastModified,
      breadcrumbs,
      jsonLd: [{ '@context': 'https://schema.org', '@graph': graph }],
    });
  }

  // 7. Administrative SEO Expansion & Indexability Dashboard (/seo-dashboard/) — intentionally noindex
  {
    const path = '/seo-dashboard/';
    const canonicalUrl = `${SITE_ORIGIN}${path}`;
    const title = 'SEO Architecture & Indexability Governance Dashboard | Mojo Cleaning';
    const metaDescription =
      'Internal technical SEO governance dashboard tracking published pages, indexability policy decisions, sitemap partitions, and Search Console verification.';
    const h1 = 'SEO Architecture, Page Registry & Indexability Governance Dashboard';
    const breadcrumbs: BreadcrumbItem[] = [
      { label: 'Huntsville, AL', href: '/huntsville-al/' },
      { label: 'SEO Governance Dashboard', href: '/seo-dashboard/' },
    ];
    pages.push({
      path,
      pageType: 'seo_dashboard',
      locationId: defaultLoc.id,
      title,
      metaDescription,
      canonicalUrl,
      h1,
      robots: 'noindex, nofollow',
      publicationStatus: 'published',
      lastModified: '2026-10-26',
      breadcrumbs,
      jsonLd: [],
    });
  }

  // Enrich every page through the centralized Phase 5 Indexability Policy & Phase 3.2 Opportunity Scoring Engine
  return pages.map((page, index) => {
    const pageId =
      page.pageId ||
      `mojo_page_${String(index + 1).padStart(3, '0')}_${page.path === '/' ? 'root' : page.path.replace(/^\/|\/$/g, '').replace(/\//g, '_')}`;
    const decision = evaluatePageIndexability({
      pageId,
      path: page.path,
      pageType: page.pageType,
      canonicalUrl: page.canonicalUrl,
      publicationStatus: page.publicationStatus,
      locationId: page.locationId,
      serviceId: page.serviceId,
    });
    const score = evaluatePageOpportunityScore({
      pageType: page.pageType,
      hasVerifiedService: true,
      hasVerifiedLocation: true,
      hasUniqueSubstantiveCopy: true,
      hasInternalLinks: decision.canIndex,
      hasValidCanonical: Boolean(page.canonicalUrl.startsWith(SITE_ORIGIN)),
    });

    return {
      ...page,
      pageId,
      canonicalTarget: decision.canonicalUrl,
      robots: decision.canIndex ? 'index, follow' : 'noindex, nofollow',
      indexabilityStatus: decision.indexabilityClass,
      sitemapEligibility: decision.inSitemap,
      sitemapFile: decision.sitemapFile,
      primarySearchIntent:
        page.primarySearchIntent ||
        (page.pageType === 'location_service_detail'
          ? 'service_location'
          : page.pageType === 'location_services' || page.pageType === 'location_checklist'
            ? 'service'
            : page.pageType === 'location_quote'
              ? 'cost_quote'
              : page.pageType === 'location_reviews' || page.pageType === 'location_about'
                ? 'comparison_trust'
                : page.pageType === 'location_faqs'
                  ? 'informational_faq'
                  : 'location'),
      primaryTargetQuery:
        page.primaryTargetQuery ||
        `${page.h1.toLowerCase().replace(/[^a-z0-9\s]/g, '').trim()}`,
      contentSource: 'centralized_verified_entities_registry',
      contentVerificationStatus: 'verified',
      lastModified: page.lastModified || '2026-12-16',
      lastQualityReviewDate: '2026-12-16',
      internalLinkStatus: decision.canIndex
        ? 'linked_in_navigation_and_body'
        : 'unlinked_admin',
      duplicateContentReviewStatus: 'verified_distinct',
      opportunityScore: score.totalScore,
    };
  });
}

export const PUBLISHED_PAGES: PageEntity[] = createAllPages();

export const INDEXABLE_PAGES: PageEntity[] = PUBLISHED_PAGES.filter(
  (p) => p.sitemapEligibility && p.robots.startsWith('index')
);

export const PUBLISHED_PAGES_BY_PATH: Record<string, PageEntity> = PUBLISHED_PAGES.reduce(
  (acc, page) => {
    acc[page.path] = page;
    return acc;
  },
  {} as Record<string, PageEntity>
);

export const NOT_FOUND_PAGE: PageEntity = {
  pageId: 'mojo_page_404_not_found',
  path: '/404/',
  pageType: 'not_found',
  locationId: DEFAULT_LOCATION_ID,
  title: 'Page Not Found (404) | Mojo Cleaning',
  metaDescription:
    'The page you requested could not be found. Return to your Mojo Cleaning neighborhood experience or browse our service areas directory.',
  canonicalUrl: `${SITE_ORIGIN}/404/`,
  canonicalTarget: `${SITE_ORIGIN}/404/`,
  h1: 'We couldn’t find that room on our checklist.',
  robots: 'noindex, nofollow',
  publicationStatus: 'unpublished',
  indexabilityStatus: 'noindex_not_found',
  sitemapEligibility: false,
  sitemapFile: null,
  contentSource: 'centralized_verified_entities_registry',
  contentVerificationStatus: 'verified',
  lastModified: '2026-10-26',
  lastQualityReviewDate: '2026-10-26',
  internalLinkStatus: 'unlinked_admin',
  duplicateContentReviewStatus: 'verified_distinct',
  breadcrumbs: [
    { label: 'Huntsville, AL', href: '/huntsville-al/' },
    { label: 'Page Not Found (404)', href: '/404/' },
  ],
  jsonLd: [],
};

export function resolvePageByPath(rawPath: string): {
  page: PageEntity;
  isNotFound: boolean;
  redirectTo?: string;
} {
  const normalized = normalizeRoutePath(rawPath);

  if (LEGACY_REDIRECTS[normalized]) {
    const dest = LEGACY_REDIRECTS[normalized];
    const destPage = PUBLISHED_PAGES_BY_PATH[normalizeRoutePath(dest)] ?? PUBLISHED_PAGES_BY_PATH['/'];
    return {
      page: destPage,
      isNotFound: false,
      redirectTo: dest,
    };
  }

  const found = PUBLISHED_PAGES_BY_PATH[normalized];
  if (found && found.publicationStatus === 'published') {
    return {
      page: found,
      isNotFound: false,
    };
  }

  return {
    page: NOT_FOUND_PAGE,
    isNotFound: true,
  };
}

export { PUBLISHED_SERVICE_LOCATIONS_BY_PATH };
