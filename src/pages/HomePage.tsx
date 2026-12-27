import React from 'react';
import { BUSINESS_INFO, type ServiceItem } from '../config/business';
import {
  ArrowRightIcon,
  ChevronDownIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  SearchIcon,
} from '../components/Icons';
import {
  CORE_MODERN_SERVICE_TILES,
  MojoHeroSearchBar,
  MojoQuoteAndCtaBand,
  MojoReviewsSection,
  MojoStandardRoomsSection,
  MojoTrustBar,
  getServiceIcon,
} from '../components/MojoModernChrome';
import { MojoMascotFigure } from '../components/MojoMascot';
import type { LocationEntity, ServiceId } from '../data/entities';
import { LOCATIONS_BY_ID } from '../data/locations-data';
import { getNeighborhoodsForLocation } from '../data/neighborhoods-data';
import { withSiteBasePath } from '../data/page-registry';
import {
  getLocationAboutPath,
  getLocationFaqsPath,
  getLocationHomePath,
  getLocationReviewsPath,
  getLocationServiceDetailPath,
  getLocationServicesPath,
} from '../utils/location-routing';

interface HomePageProps {
  location: LocationEntity;
  selectedServiceId: ServiceItem['id'] | ServiceId | string;
  onSelectServiceId: (id: ServiceItem['id']) => void;
  customH1?: string;
}

export const HomePage: React.FC<HomePageProps> = ({ location, customH1 }) => {
  const servicesHref = getLocationServicesPath(location.id);
  const aboutHref = getLocationAboutPath(location.id);
  const reviewsHref = getLocationReviewsPath(location.id);
  const faqsHref = getLocationFaqsPath(location.id);

  // Build up to 5 clean local area/nearby market cards (exact 3x2 grid symmetry with dark 6th card)
  const localNeighborhoods = getNeighborhoodsForLocation(location.id);
  const marketCards: Array<{ title: string; areas: string; href: string; cta: string }> = [];

  for (const nh of localNeighborhoods.slice(0, 3)) {
    marketCards.push({
      title: nh.name,
      areas: nh.heroLead,
      href: nh.urlPath,
      cta: `Explore ${nh.name}`,
    });
  }

  for (const nearbyId of location.nearbyLocationIds) {
    if (marketCards.length >= 5) break;
    const nearby = LOCATIONS_BY_ID[nearbyId];
    if (!nearby) continue;
    marketCards.push({
      title: nearby.fullStateName,
      areas: nearby.shortSummary,
      href: getLocationHomePath(nearby.id),
      cta: `Explore ${nearby.city}`,
    });
  }

  // Hero visual matches city's configured image at optimal 900w / 640w WebP
  const heroWebpDesktop = location.heroImage.webp.replace(/\.webp$/, '-900w.webp');
  const heroWebpMobile = location.heroImage.webpMobile || location.heroImage.webp.replace(/\.webp$/, '-640w.webp');

  return (
    <>
      {/* 1. FULL-BLEED CINEMATIC HERO (100% MATCH TO MAIN INDEX LAYOUT) */}
      <section id="top" className="gg-hero" aria-labelledby="city-hero-heading">
        <picture className="gg-hero-bg-picture">
          <source
            media="(max-width: 640px)"
            srcSet={withSiteBasePath(heroWebpMobile)}
            type="image/webp"
          />
          <source srcSet={withSiteBasePath(heroWebpDesktop)} type="image/webp" />
          <img
            src={withSiteBasePath(location.heroImage.src)}
            alt={location.heroImage.alt}
            width={900}
            height={1200}
            className="gg-hero-bg-img"
            fetchPriority="high"
            decoding="async"
          />
        </picture>
        <div className="gg-hero-overlay" aria-hidden="true" />

        <div className="gg-container gg-hero-content">
          <div className="gg-hero-mascot-pill">
            <MojoMascotFigure
              pose="wave"
              animation="wave-float"
              size={42}
              eager
              alt={`Mojo Cleaning Sparkle Mascot welcoming ${location.city} homeowners`}
            />
            <span>{location.homepageContent.heroEyebrow}</span>
          </div>

          <h1 id="city-hero-heading" className="gg-hero-title">
            {customH1 || location.homepageContent.heroHeadline}
          </h1>

          <p className="gg-hero-subtitle">{location.homepageContent.heroSubheadline}</p>

          <div className="gg-hero-buttons">
            <a href="#quote" className="gg-hero-btn-primary">
              <span>Get Free Quote</span>
            </a>
            <a href={BUSINESS_INFO.phoneHref} className="gg-hero-btn-glass">
              <PhoneIcon size={20} />
              <span>Call {BUSINESS_INFO.phoneDisplay}</span>
            </a>
          </div>

          <MojoHeroSearchBar
            placeholder={`Search ${location.city} neighborhoods, nearby towns, or services...`}
          />

          <div className="gg-hero-quick-icons">
            <a
              href={BUSINESS_INFO.phoneHref}
              aria-label={`Call Mojo Cleaning in ${location.city} at ${BUSINESS_INFO.phoneDisplay}`}
              className="gg-hero-icon-btn"
            >
              <PhoneIcon size={24} />
            </a>
            <a
              href={BUSINESS_INFO.emailHref}
              aria-label={`Email Mojo Cleaning at ${BUSINESS_INFO.email}`}
              className="gg-hero-icon-btn"
            >
              <MailIcon size={24} />
            </a>
            <a
              href={location.googleMapsUrl || BUSINESS_INFO.googleMaps.externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View Mojo Cleaning ${location.name} service area on Google Maps`}
              className="gg-hero-icon-btn"
            >
              <MapPinIcon size={24} />
            </a>
          </div>
        </div>
      </section>

      {/* 2. DEEP BURGUNDY TRUST BAR */}
      <MojoTrustBar cityLabel={location.city} />

      {/* 3. CLEAN 3x3 SERVICES GRID SCOPED TO THIS LOCATION */}
      <section id="services" className="gg-section gg-bg-white" aria-labelledby="city-services-heading">
        <div className="gg-container">
          <div className="gg-section-header">
            <h2 id="city-services-heading" className="gg-h2">
              Professional House Cleaning Services in {location.name}
            </h2>
            <p className="gg-section-sub">
              Tailored residential cleaning solutions designed for {location.fullStateName} homes.
              Vetted local specialists bringing every supply and HEPA equipment to your doorstep.
            </p>
          </div>

          <div className="gg-grid-3">
            {CORE_MODERN_SERVICE_TILES.map((svc) => (
              <a
                key={svc.id}
                href={getLocationServiceDetailPath(location.id, svc.id)}
                aria-label={`Explore ${svc.name} in ${location.name}`}
                className="gg-service-card"
              >
                <div className="gg-card-icon-box">{getServiceIcon(svc.id, 24)}</div>
                <h3 className="gg-card-title">{svc.name}</h3>
                <p className="gg-card-desc">{svc.description}</p>
                <span className="gg-card-link">
                  <span>
                    Explore {svc.name} in {location.city}
                  </span>
                  <ArrowRightIcon size={14} />
                </span>
              </a>
            ))}
          </div>

          <div className="gg-section-cta-center">
            <a href={servicesHref} className="gg-btn-burgundy gg-btn-lg">
              <span>View All {location.city} Cleaning Services</span>
              <ArrowRightIcon size={16} />
            </a>
          </div>
        </div>
      </section>

      {/* 4. LOCAL NEIGHBORHOODS & NEARBY COMMUNITIES (CLEAN 3x2 GRID — ZERO ZIP/PILL WALL) */}
      <section id="markets" className="gg-section gg-bg-cream" aria-labelledby="city-areas-heading">
        <div className="gg-container">
          <div className="gg-section-header">
            <h2 id="city-areas-heading" className="gg-h2">
              Serving Neighborhoods Around{' '}
              <span className="gg-coral-text">{location.name}</span>
            </h2>
            <p className="gg-section-sub">{location.directoryCardSummary}</p>
          </div>

          <div className="gg-grid-3">
            {marketCards.map((card) => (
              <div key={card.href} className="gg-market-card">
                <div className="gg-market-icon">
                  <MapPinIcon size={22} />
                </div>
                <h3 className="gg-market-title">{card.title}</h3>
                <p className="gg-market-desc">{card.areas}</p>
                <a href={card.href} className="gg-card-link">
                  <span>{card.cta}</span>
                  <ArrowRightIcon size={14} />
                </a>
              </div>
            ))}

            <div className="gg-market-card-dark">
              <div>
                <div className="gg-market-icon-dark">
                  <SearchIcon size={22} />
                </div>
                <h3 className="gg-market-title-light">Explore All Service Areas</h3>
                <p className="gg-market-desc-light">
                  Serving {location.county} and neighboring North Alabama communities from our
                  Huntsville home base.
                </p>
              </div>
              <a href="/locations/" className="gg-btn-coral gg-btn-block">
                <span>Browse All Locations</span>
                <ArrowRightIcon size={15} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 5. WHY THIS CITY TRUSTS MOJO CLEANING (LOCALIZED 4-COLUMN TRUST CARDS) */}
      <section className="gg-section gg-bg-white" aria-labelledby="city-trust-heading">
        <div className="gg-container">
          <div className="gg-section-header">
            <h2 id="city-trust-heading" className="gg-h2">
              Why {location.city} Homeowners Trust Mojo Cleaning
            </h2>
            <p className="gg-section-sub">{location.commuteAndLifestyleContext}</p>
          </div>

          <div className="gg-grid-4">
            {location.homepageContent.valuePropPillars.slice(0, 3).map((pillar) => (
              <div key={pillar.title} className="gg-pillar-card">
                <div className="gg-pillar-icon">
                  <MapPinIcon size={26} />
                </div>
                <h3 className="gg-pillar-title">{pillar.title}</h3>
                <p className="gg-pillar-desc">{pillar.description}</p>
              </div>
            ))}

            <div className="gg-pillar-card">
              <div className="gg-pillar-icon">
                <PhoneIcon size={26} />
              </div>
              <h3 className="gg-pillar-title">48-Hour Guarantee</h3>
              <p className="gg-pillar-desc">
                Every {location.city} visit is backed by our written 48-hour happiness promise — if
                anything is missed, we return and re-clean it free.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. THE MOJO CLEANING STANDARD (3 ROOM CARDS + GUARANTEE BANNER) */}
      <MojoStandardRoomsSection
        cityLabel={location.city}
        subtitle={location.localHousingContext}
        quoteHref="#quote"
      />

      {/* 7. VERIFIED CLIENT REVIEWS */}
      <MojoReviewsSection cityLabel={location.city} reviewsHref={reviewsHref} />

      {/* 8. UNIQUE LOCAL CITY EDITORIAL GUIDE ARTICLE */}
      <section className="gg-section gg-bg-white" aria-labelledby="city-article-heading">
        <div className="gg-container gg-article-wrap">
          <article itemScope itemType="https://schema.org/Article">
            <meta itemProp="author" content="Mojo Cleaning LLC" />
            <meta itemProp="datePublished" content="2026-10-25" />
            <meta itemProp="dateModified" content="2026-12-27" />

            <h2 id="city-article-heading" className="gg-h2 gg-h2-left" itemProp="headline">
              {location.homepageContent.aboutPreviewHeading}
            </h2>

            <div className="gg-prose" itemProp="articleBody">
              {location.localIntroduction.map((para, idx) => (
                <p key={`intro-${idx}`}>{para}</p>
              ))}

              <h3>Home Architecture &amp; Local Care in {location.fullStateName}</h3>
              <p>{location.localHousingContext}</p>
              <p>{location.commuteAndLifestyleContext}</p>

              <h3>Reliable Local Scheduling in {location.city}</h3>
              {location.homepageContent.aboutPreviewParagraphs.map((para, idx) => (
                <p key={`about-${idx}`}>{para}</p>
              ))}
              <p>{location.serviceAvailabilityNote}</p>

              <p>
                Learn more{' '}
                <a href={aboutHref} className="gg-inline-coral-link">
                  about our {location.city} cleaning team
                </a>
                , call or text{' '}
                <a href={BUSINESS_INFO.phoneHref} className="gg-inline-coral-link">
                  {BUSINESS_INFO.phoneDisplay}
                </a>
                , or request your free quote below.
              </p>
            </div>
          </article>
        </div>
      </section>

      {/* 9. VISIBLE LOCAL CITY FAQ ACCORDION */}
      <section
        id="faq"
        className="gg-section gg-bg-white gg-border-t"
        aria-labelledby="city-faq-heading"
      >
        <div className="gg-container gg-faq-wrap">
          <div className="gg-section-header">
            <h2 id="city-faq-heading" className="gg-h2">
              Frequently Asked Questions in {location.name}
            </h2>
            <p className="gg-section-sub">
              Clear answers on scheduling, supplies, and residential cleaning care in{' '}
              {location.fullStateName}.
            </p>
          </div>

          <div className="gg-faq-list">
            {location.faqs.map((item, idx) => (
              <details key={item.id} className="gg-faq-item" open={idx === 0}>
                <summary className="gg-faq-summary">
                  <span>{item.question}</span>
                  <ChevronDownIcon size={18} className="gg-faq-chevron" />
                </summary>
                <div className="gg-faq-answer">
                  <p>{item.answer}</p>
                </div>
              </details>
            ))}
          </div>

          <div className="gg-faq-more-row">
            <a href={faqsHref} className="gg-inline-coral-link">
              View all {location.city} house cleaning FAQs →
            </a>
          </div>
        </div>
      </section>

      {/* 10 & 11. TWO-COLUMN QUOTE FORM + BOLD GRADIENT CTA BANNER */}
      <MojoQuoteAndCtaBand location={location} />
    </>
  );
};
