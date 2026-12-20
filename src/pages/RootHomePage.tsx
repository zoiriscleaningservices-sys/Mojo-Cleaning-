import React from 'react';
import { BUSINESS_INFO } from '../config/business';
import {
  ArrowRightIcon,
  CheckCircleIcon,
  ClockCheckIcon,
  MapPinIcon,
  MojoSparkle,
  PhoneIcon,
  ShieldCheckIcon,
  UserCheckIcon,
} from '../components/Icons';
import { GuaranteeSection } from '../components/GuaranteeSection';
import { HeroTeamShowcase } from '../components/HeroTeamShowcase';
import { QuoteForm } from '../components/QuoteForm';
import { ScopeEstimatorWidget } from '../components/ScopeEstimatorWidget';
import { ROOT_REGIONAL_FAQS } from '../data/business-profile';
import type { LocationEntity } from '../data/entities';
import { CORE_SERVICE_IDS } from '../data/entities';
import { GUIDE_ARTICLES_DATA } from '../data/guides-data';
import { LOCATIONS_DATA } from '../data/locations-data';
import { NEIGHBORHOODS_DATA } from '../data/neighborhoods-data';
import { withSiteBasePath } from '../data/page-registry';
import {
  getAvailableServicesForLocation,
  getLocationChecklistPath,
  getLocationHomePath,
  getLocationQuotePath,
  getLocationServiceDetailPath,
} from '../utils/location-routing';

const NEIGHBORHOOD_CORRIDORS = [
  {
    name: 'Village of Providence & Research Park',
    zip: 'Huntsville • 35806',
    summary:
      'Biweekly recurring upkeep, pre-weekend resets, and 47-point deep cleans for townhomes, cottages, and single-family homes near Cummings Research Park.',
    primaryHref: '/huntsville-al/village-of-providence/',
    primaryLabel: 'Village of Providence Guide',
    secondaryHref: '/huntsville-al/services/recurring-residential-cleaning/',
    secondaryLabel: 'Recurring Cleaning',
  },
  {
    name: 'Jones Valley & Valley Hill',
    zip: 'Huntsville • 35802',
    summary:
      'Surface-safe hardwood, stone, and custom millwork detailing for traditional brick family homes and renovated ranches near Carl T. Jones Dr and Valley Hill.',
    primaryHref: '/huntsville-al/jones-valley/',
    primaryLabel: 'Jones Valley Guide',
    secondaryHref: '/huntsville-al/services/deep-house-cleaning/',
    secondaryLabel: '47-Point Deep Clean',
  },
  {
    name: 'Monte Sano Mountain & The Ledges',
    zip: 'Huntsville • 35801 & 35802',
    summary:
      'HEPA pollen and allergen extraction, window-sill detailing, and wood-safe floor care for mountain estates and mid-century homes along Monte Sano Blvd.',
    primaryHref: '/huntsville-al/monte-sano/',
    primaryLabel: 'Monte Sano Guide',
    secondaryHref: '/huntsville-al/services/move-out-cleaning/',
    secondaryLabel: 'Move-Out Cleaning',
  },
  {
    name: 'Mt. Carmel & Northeast Huntsville',
    zip: 'Huntsville • 35811',
    summary:
      'Recurring home care, red-clay entryway control, and HEPA post-construction dust removal for Mt. Carmel by the River, Homer Nance Rd, and Shields Rd.',
    primaryHref: '/huntsville-al/mt-carmel/',
    primaryLabel: 'Mt. Carmel Guide',
    secondaryHref: '/huntsville-al/services/post-construction-cleaning/',
    secondaryLabel: 'Post-Renovation Clean',
  },
  {
    name: 'Big Cove, Hampton Cove & Owens Cross Roads',
    zip: 'East Valley • 35763',
    summary:
      'Streak-free LVP and hardwood floor care, gated-community access, and new-build detailing across Big Cove, Hampton Cove, McMullen Cove, and Taylor Rd.',
    primaryHref: '/owens-cross-roads-al/big-cove/',
    primaryLabel: 'Big Cove Guide',
    secondaryHref: '/hampton-cove-al/',
    secondaryLabel: 'Hampton Cove Hub',
  },
  {
    name: 'Clift Farm, Town Madison & Athens',
    zip: 'Madison & Limestone • 35756–35758 / 35611–35613',
    summary:
      'Multi-level family home maintenance, Redstone PCS move-in/move-out turnovers, and HEPA post-construction dust extraction for new Madison and Athens builds.',
    primaryHref: '/madison-al/',
    primaryLabel: 'Madison Hub',
    secondaryHref: '/madison-al/services/post-construction-cleaning/',
    secondaryLabel: 'Madison Post-Construction',
  },
];

const REGIONAL_SERVICE_TIERS = [
  {
    tier: '37-Point Recurring Cleaning',
    badge: 'Weekly • Biweekly • Monthly',
    idealFor: 'Busy Huntsville, Madison, Hampton Cove & Athens households seeking dependable upkeep without contracts.',
    highlights: 'Kitchens, baths, dusting, vacuuming, damp-mopping, beds straightened & trash emptied.',
    href: '/huntsville-al/services/recurring-residential-cleaning/',
    guideHref: '/guides/deep-cleaning-vs-recurring-cleaning/',
    guideLabel: 'Deep vs. Recurring Guide',
  },
  {
    tier: '47-Point Deep House Cleaning',
    badge: 'First-Time & Seasonal Reset',
    idealFor: 'Homes ready for a top-to-bottom refresh before starting recurring visits, hosting guests, or seasonal resets.',
    highlights: 'Adds hand-wiped baseboards, cabinet exteriors, doors, window sills, light fixtures & grout scrubbing.',
    href: '/huntsville-al/services/deep-house-cleaning/',
    guideHref: '/guides/house-cleaning-pricing-guide-huntsville-al/',
    guideLabel: 'Pricing Factors Guide',
  },
  {
    tier: '56-Point Move-In & Move-Out Cleaning',
    badge: 'Empty Homes & Closings',
    idealFor: 'Renters, sellers, buyers, and Redstone relocations needing inspection-ready vacant-home sanitization.',
    highlights: 'Adds inside every cabinet, drawer, closet shelf, inside oven, inside refrigerator & wet-wiped blinds.',
    href: '/huntsville-al/services/move-out-cleaning/',
    guideHref: '/guides/move-out-cleaning-inspection-guide/',
    guideLabel: 'Walkthrough Prep Guide',
  },
  {
    tier: 'HEPA Post-Construction & Renovation',
    badge: 'New Builds & Remodels',
    idealFor: 'Freshly built or remodeled homes across Madison, Huntsville, Owens Cross Roads, and Athens.',
    highlights: 'Multi-pass HEPA drywall dust removal, adhesive/paint-speck care, cabinet interiors & scratch-safe floor detailing.',
    href: '/madison-al/services/post-construction-cleaning/',
    guideHref: '/guides/post-construction-dust-removal-guide/',
    guideLabel: 'Drywall Dust Guide',
  },
];

interface RootHomePageProps {
  primaryLocation: LocationEntity;
}

export const RootHomePage: React.FC<RootHomePageProps> = ({ primaryLocation }) => {
  return (
    <>
      {/* 1. Regional Flagship Hero */}
      <section id="top" className="hero-section" aria-labelledby="root-hero-heading">
        <div className="hero-ambient-glow hero-glow-1" aria-hidden="true" />
        <div className="hero-ambient-glow hero-glow-2" aria-hidden="true" />

        <div className="container hero-grid">
          <div className="hero-content">
            <div className="hero-eyebrow-pill">
              <MojoSparkle className="text-coral" size={14} />
              <span>Huntsville &amp; North Alabama • Insured Residential Cleaning</span>
            </div>

            <h1 id="root-hero-heading" className="hero-headline">
              House Cleaning &amp; Maid Services in Huntsville &amp; North Alabama
            </h1>

            <p className="hero-lead">
              Mojo Cleaning LLC provides trusted residential home cleaning and maid services across
              Huntsville, Madison, Hampton Cove, Owens Cross Roads, and Athens. Whether you need a
              one-time deep clean, recurring upkeep, move-in/move-out, or post-construction home
              cleaning, our vetted crews bring all supplies and our 48-Hour Happiness Guarantee.
            </p>

            <div className="hero-cta-row">
              <a
                href="#quote"
                className="btn btn-primary btn-lg hero-primary-btn"
              >
                <span>Request a Free Quote</span>
                <MojoSparkle size={16} />
              </a>

              <a href="#estimate-calculator" className="btn btn-secondary btn-lg">
                <span>Build Your Cleaning Plan</span>
                <ArrowRightIcon size={17} />
              </a>
            </div>

            <div className="hero-direct-assist">
              <span>Call or text our local North Alabama office:</span>
              <a href={BUSINESS_INFO.phoneHref} className="hero-phone-inline">
                <PhoneIcon size={14} />
                <span>{BUSINESS_INFO.phoneDisplay}</span>
              </a>
            </div>

            <ul className="hero-trust-list" aria-label="Verified Mojo Cleaning commitments">
              <li className="hero-trust-item">
                <span className="hero-trust-icon">
                  <ShieldCheckIcon size={16} />
                </span>
                <div>
                  <strong>Insured &amp; Bonded</strong>
                  <span>Madison, Limestone &amp; Morgan Counties</span>
                </div>
              </li>
              <li className="hero-trust-item">
                <span className="hero-trust-icon">
                  <ClockCheckIcon size={16} />
                </span>
                <div>
                  <strong>48-Hour Guarantee</strong>
                  <span>Complimentary re-clean promise</span>
                </div>
              </li>
              <li className="hero-trust-item">
                <span className="hero-trust-icon">
                  <UserCheckIcon size={16} />
                </span>
                <div>
                  <strong>56-Point Standard</strong>
                  <span>All supplies &amp; HEPA vacuums</span>
                </div>
              </li>
            </ul>
          </div>

          <div className="hero-visual">
            <HeroTeamShowcase location={primaryLocation} variant="home" />
          </div>
        </div>

        <div className="hero-transition-strip" aria-hidden="true">
          <div className="container hero-transition-inner">
            <span>HUNTSVILLE</span>
            <MojoSparkle size={12} />
            <span>MADISON</span>
            <MojoSparkle size={12} />
            <span>HAMPTON COVE</span>
            <MojoSparkle size={12} />
            <span>OWENS CROSS ROADS</span>
            <MojoSparkle size={12} />
            <span>ATHENS, AL</span>
          </div>
        </div>
      </section>

      {/* 1B. Interactive Scope & Estimate Calculator */}
      <ScopeEstimatorWidget location={primaryLocation} isRegionalRoot />

      {/* 2. Direct 5-City Service Area Hub Directory (Passes Root Equity to Every City) */}
      <section
        id="service-areas"
        className="editorial-section bg-warm-cream"
        aria-labelledby="regional-cities-heading"
      >
        <div className="container">
          <div className="section-header-split">
            <div>
              <div className="section-eyebrow">
                <MojoSparkle className="text-coral" size={14} />
                <span>{LOCATIONS_DATA.length} Verified North Alabama Service Areas</span>
              </div>
              <h2 id="regional-cities-heading" className="section-title">
                Choose your North Alabama community to explore local cleaning services.
              </h2>
            </div>
            <p className="section-subtitle">
              We operate as an on-site residential Service-Area Business headquartered in
              Huntsville, dispatching fully equipped teams straight to your doorstep across{' '}
              {LOCATIONS_DATA.length} verified communities.{' '}
              <a href="/locations/" className="inline-editorial-link">
                Check your ZIP code →
              </a>
            </p>
          </div>

          <div className="locations-directory-grid">
            {LOCATIONS_DATA.slice(0, 5).map((loc) => {
              const locServices = getAvailableServicesForLocation(loc.id).filter((s) =>
                CORE_SERVICE_IDS.includes(s.id)
              );
              const homeHref = getLocationHomePath(loc.id);
              const quoteHref = getLocationQuotePath(loc.id);

              return (
                <article
                  key={loc.id}
                  className={`location-hub-card location-directory-visual-card ${loc.isPrimaryHub ? 'is-primary' : ''}`}
                >
                  <div className="location-card-media-wrap">
                    <a href={homeHref} tabIndex={-1} aria-hidden="true">
                      <picture>
                        {loc.heroImage.webpMobile ? (
                          <source
                            media="(max-width: 640px)"
                            srcSet={withSiteBasePath(loc.heroImage.webpMobile)}
                            type="image/webp"
                          />
                        ) : null}
                        <source srcSet={withSiteBasePath(loc.heroImage.webp)} type="image/webp" />
                        <img
                          src={withSiteBasePath(loc.heroImage.src)}
                          alt={loc.heroImage.alt}
                          width={loc.heroImage.width}
                          height={loc.heroImage.height}
                          loading="lazy"
                          className="location-card-photo"
                        />
                      </picture>
                    </a>
                    <div className="location-card-badges">
                      <span className="community-region-pill">
                        {loc.county} • ZIPs {loc.zipCodes.join(', ')}
                      </span>
                      <span className="location-sab-pill">
                        {loc.isPrimaryHub ? 'Primary Dispatch Hub' : 'Verified Service Area'}
                      </span>
                    </div>
                  </div>

                  <div className="location-hub-body">
                    <div className="location-hub-header">
                      <h3 className="location-hub-title">
                        <a href={homeHref}>
                          <MapPinIcon size={18} className="text-coral" />
                          <span>{loc.fullStateName}</span>
                        </a>
                      </h3>
                    </div>

                    <p className="location-hub-desc">{loc.directoryCardSummary}</p>

                    <div className="location-hub-sublinks">
                      <span className="sublinks-label">
                        Available Services in {loc.city}:
                      </span>
                      <div className="discovery-chip-grid">
                        {locServices.map((svc) => (
                          <a
                            key={svc.id}
                            href={getLocationServiceDetailPath(loc.id, svc.slug)}
                            className="discovery-location-chip"
                          >
                            <span>{svc.shortName}</span>
                          </a>
                        ))}
                      </div>
                    </div>

                    <div className="location-hub-footer">
                      <a href={homeHref} className="btn btn-primary">
                        <span>Explore {loc.city}</span>
                        <ArrowRightIcon size={16} />
                      </a>
                      <a href={quoteHref} className="btn btn-outline-dark">
                        <span>Get {loc.city} Quote</span>
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="discovery-panel" style={{ marginTop: '2rem' }}>
            <h3 className="discovery-panel-title" style={{ marginBottom: '0.5rem' }}>
              More North Alabama Communities We Serve
            </h3>
            <p className="discovery-panel-desc" style={{ marginBottom: '1rem' }}>
              Our Huntsville-based teams also travel to these nearby towns. Each one has its own
              local page with all five residential cleaning services.
            </p>
            <div className="discovery-chip-grid">
              {LOCATIONS_DATA.slice(5).map((loc) => (
                <a
                  key={loc.id}
                  href={getLocationHomePath(loc.id)}
                  className="discovery-location-chip"
                >
                  <MapPinIcon size={12} className="text-coral" />
                  <span>House Cleaning in {loc.name}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Featured High-Demand Neighborhood Corridors */}
      <section className="editorial-section" aria-labelledby="corridors-heading">
        <div className="container">
          <div className="section-header-split">
            <div>
              <div className="section-eyebrow">
                <MojoSparkle className="text-coral" size={14} />
                <span>Local Neighborhood Coverage</span>
              </div>
              <h2 id="corridors-heading" className="section-title">
                Dedicated routes across North Alabama’s premier neighborhoods.
              </h2>
            </div>
            <p className="section-subtitle">
              From historic brick estates in Twickenham and Monte Sano to modern homes in Village of
              Providence, Jones Valley, Mt. Carmel, Big Cove, and Clift Farm—our crews clean on
              reliable weekday schedules.
            </p>
          </div>

          <div className="discovery-pillars-grid">
            {NEIGHBORHOOD_CORRIDORS.map((corridor) => (
              <article key={corridor.name} className="discovery-panel">
                <div className="section-eyebrow" style={{ marginBottom: '0.5rem' }}>
                  <MapPinIcon size={13} className="text-coral" />
                  <span>{corridor.zip}</span>
                </div>
                <h3 className="discovery-panel-title">{corridor.name}</h3>
                <p className="discovery-panel-desc">{corridor.summary}</p>
                <div
                  style={{
                    marginTop: '1rem',
                    display: 'flex',
                    gap: '0.75rem',
                    flexWrap: 'wrap',
                  }}
                >
                  <a href={corridor.primaryHref} className="btn btn-primary btn-sm">
                    <span>{corridor.primaryLabel}</span>
                    <ArrowRightIcon size={13} />
                  </a>
                  <a href={corridor.secondaryHref} className="btn btn-outline-dark btn-sm">
                    <span>{corridor.secondaryLabel}</span>
                  </a>
                </div>
              </article>
            ))}
          </div>

          <div className="discovery-panel" style={{ marginTop: '2rem' }}>
            <h3 className="discovery-panel-title" style={{ marginBottom: '0.5rem' }}>
              Explore All {NEIGHBORHOODS_DATA.length} Dedicated North Alabama Neighborhood Cleaning
              Pages
            </h3>
            <p className="discovery-panel-desc" style={{ marginBottom: '1rem' }}>
              Select your specific community for tailored home-architecture care notes, local ZIP
              dispatch schedules, and neighborhood FAQs.
            </p>
            <div className="discovery-chip-grid">
              {NEIGHBORHOODS_DATA.map((nh) => (
                <a key={nh.slug} href={nh.urlPath} className="discovery-location-chip">
                  <MapPinIcon size={12} className="text-coral" />
                  <span>
                    {nh.name} ({nh.zipCodes.join('/')})
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Residential Service Tiers & Homeowner Guides */}
      <section
        id="regional-services"
        className="editorial-section bg-warm-cream"
        aria-labelledby="regional-tiers-heading"
      >
        <div className="container">
          <div className="section-header-split">
            <div>
              <div className="section-eyebrow">
                <MojoSparkle className="text-coral" size={14} />
                <span>Documented Checklist Tiers</span>
              </div>
              <h2 id="regional-tiers-heading" className="section-title">
                Transparent scope from 37-point maintenance to 56-point turnovers.
              </h2>
            </div>
            <p className="section-subtitle">
              Every cleaning package follows a written room-by-room checklist so you know exactly
              what gets cleaned before our team arrives.{' '}
              <a
                href={getLocationChecklistPath('huntsville-al')}
                className="inline-editorial-link"
              >
                Inspect the full 56-point checklist →
              </a>
            </p>
          </div>

          <div className="discovery-pillars-grid">
            {REGIONAL_SERVICE_TIERS.map((item) => (
              <article key={item.tier} className="discovery-panel">
                <div className="section-eyebrow" style={{ marginBottom: '0.5rem' }}>
                  <CheckCircleIcon size={13} className="text-coral" />
                  <span>{item.badge}</span>
                </div>
                <h3 className="discovery-panel-title">{item.tier}</h3>
                <p className="discovery-panel-desc">{item.idealFor}</p>
                <p
                  className="discovery-panel-desc"
                  style={{ marginTop: '0.5rem', fontWeight: 500 }}
                >
                  {item.highlights}
                </p>
                <div
                  style={{
                    marginTop: '1rem',
                    display: 'flex',
                    gap: '0.75rem',
                    flexWrap: 'wrap',
                  }}
                >
                  <a href={item.href} className="btn btn-primary btn-sm">
                    <span>Explore Service</span>
                    <ArrowRightIcon size={13} />
                  </a>
                  <a href={item.guideHref} className="btn btn-outline-dark btn-sm">
                    <span>{item.guideLabel}</span>
                  </a>
                </div>
              </article>
            ))}
          </div>

          <div className="discovery-panel" style={{ marginTop: '2rem' }}>
            <div className="section-header-split" style={{ marginBottom: '1rem' }}>
              <div>
                <h3 className="discovery-panel-title" style={{ marginBottom: '0.25rem' }}>
                  Homeowner Cleaning Guides &amp; Pricing Resources
                </h3>
                <p className="discovery-panel-desc">
                  Research pricing factors, scope comparisons, move-out walkthrough standards, and
                  post-renovation dust removal across North Alabama.
                </p>
              </div>
              <a href="/guides/" className="btn btn-outline-dark btn-sm">
                <span>View All Guides</span>
                <ArrowRightIcon size={14} />
              </a>
            </div>
            <div className="discovery-chip-grid">
              {GUIDE_ARTICLES_DATA.map((guide) => (
                <a key={guide.slug} href={guide.urlPath} className="discovery-location-chip">
                  <span>{guide.categoryLabel}: {guide.h1.split(':')[0]}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. 48-Hour Guarantee */}
      <GuaranteeSection />

      {/* 6. Regional FAQs */}
      <section id="faqs" className="faq-section" aria-labelledby="root-faq-heading">
        <div className="container">
          <div className="faq-layout">
            <div className="faq-intro-col">
              <div className="section-eyebrow">
                <MojoSparkle className="text-coral" size={14} />
                <span>North Alabama Homeowner FAQs</span>
              </div>
              <h2 id="root-faq-heading" className="section-title">
                Quick answers before you book your cleaning.
              </h2>
              <p className="faq-lead">
                Straightforward answers on service coverage, pricing factors, checklists, and our
                48-Hour Happiness Guarantee.
              </p>
              <div className="faq-direct-card">
                <strong>Ready for exact pricing on your home?</strong>
                <p>
                  Call or text {BUSINESS_INFO.phoneDisplay}, or complete the 60-second quote form
                  below for a personalized estimate.
                </p>
                <div className="faq-direct-actions">
                  <a href="/locations/" className="btn btn-outline-dark btn-sm">
                    <span>Check Your ZIP Code</span>
                  </a>
                  <a href="/huntsville-al/request-a-quote/" className="btn btn-primary btn-sm">
                    <span>Request a Quote</span>
                    <ArrowRightIcon size={14} />
                  </a>
                </div>
              </div>
            </div>

            <div className="faq-accordion-col">
              {ROOT_REGIONAL_FAQS.map((item, idx) => (
                <details key={item.id} className="faq-details-item" open={idx === 0}>
                  <summary className="faq-summary">
                    <span className="faq-question-text">{item.question}</span>
                    <span className="faq-toggle-indicator" aria-hidden="true">
                      <span className="faq-plus-horizontal" />
                      <span className="faq-plus-vertical" />
                    </span>
                  </summary>
                  <div className="faq-answer-body">
                    <p>{item.answer}</p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. Regional Quote Request Form */}
      <QuoteForm
        preselectedLocationId="huntsville-al"
        contextKicker="North Alabama Custom Cleaning Quote"
        contextHeadline="Request a personalized quote for your Huntsville or North Alabama home."
        contextSubheadline="Serving Huntsville, Madison, Hampton Cove, Owens Cross Roads, and Athens. Share your room count and cleaning goals below for a transparent, no-obligation estimate."
      />
    </>
  );
};
