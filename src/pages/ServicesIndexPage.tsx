import React from 'react';
import { BUSINESS_INFO } from '../config/business';
import { ArrowRightIcon, ChevronDownIcon, PhoneIcon } from '../components/Icons';
import {
  MojoHeroSearchBar,
  MojoQuoteAndCtaBand,
  MojoReviewsSection,
  MojoStandardRoomsSection,
  MojoTrustBar,
  MojoWhyTrustGrid,
  getServiceIcon,
} from '../components/MojoModernChrome';
import { MojoMascotFigure } from '../components/MojoMascot';
import type { LocationEntity } from '../data/entities';
import { withSiteBasePath } from '../data/page-registry';
import {
  getAvailableServicesForLocation,
  getLocationFaqsPath,
  getLocationHomePath,
  getLocationReviewsPath,
  getLocationServiceDetailPath,
} from '../utils/location-routing';

interface ServicesIndexPageProps {
  location: LocationEntity;
}

export const ServicesIndexPage: React.FC<ServicesIndexPageProps> = ({ location }) => {
  const availableServices = getAvailableServicesForLocation(location.id);
  const homeHref = getLocationHomePath(location.id);
  const reviewsHref = getLocationReviewsPath(location.id);
  const faqsHref = getLocationFaqsPath(location.id);

  const heroWebpDesktop = location.heroImage.webp.replace(/\.webp$/, '-900w.webp');
  const heroWebpMobile =
    location.heroImage.webpMobile || location.heroImage.webp.replace(/\.webp$/, '-640w.webp');

  return (
    <>
      {/* 1. FULL-BLEED SERVICES HERO */}
      <section id="top" className="gg-hero" aria-labelledby="services-hero-heading">
        <picture className="gg-hero-bg-picture">
          <source
            media="(max-width: 640px)"
            srcSet={withSiteBasePath(heroWebpMobile)}
            type="image/webp"
          />
          <source srcSet={withSiteBasePath(heroWebpDesktop)} type="image/webp" />
          <img
            src={withSiteBasePath(location.heroImage.src)}
            alt={`Mojo Cleaning residential specialists serving ${location.fullStateName}`}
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
              pose="action"
              animation="step-bounce"
              size={42}
              eager
              alt={`Mojo Cleaning Mascot introducing ${location.city} residential services`}
            />
            <span>{location.name} • Complete Residential Cleaning Suite</span>
          </div>

          <h1 id="services-hero-heading" className="gg-hero-title">
            Cleaning Services in {location.fullStateName}
          </h1>

          <p className="gg-hero-subtitle">
            Recurring Maintenance • Deep Cleaning • Move-In/Move-Out • Post-Construction &amp;
            Specialty Care
          </p>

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
            placeholder={`Search ${location.city} cleaning services or North Alabama towns...`}
          />
        </div>
      </section>

      {/* 2. TRUST BAR */}
      <MojoTrustBar cityLabel={location.city} />

      {/* 3. COMPLETE 13-SERVICE CLEAN 3-COLUMN CARD GRID */}
      <section
        id="services"
        className="gg-section gg-bg-white"
        aria-labelledby="all-city-services-heading"
      >
        <div className="gg-container">
          <div className="gg-section-header">
            <h2 id="all-city-services-heading" className="gg-h2">
              All Residential Cleaning Services in {location.name}
            </h2>
            <p className="gg-section-sub">
              Every service in {location.fullStateName} is performed by insured, background-checked
              Mojo specialists bringing all supplies, HEPA vacuums, and our 48-Hour Happiness
              Guarantee.
            </p>
          </div>

          <div className="gg-grid-3">
            {availableServices.map((svc) => (
              <a
                key={svc.id}
                href={getLocationServiceDetailPath(location.id, svc.slug)}
                aria-label={`Explore ${svc.name} in ${location.name}`}
                className="gg-service-card"
              >
                <div className="gg-card-icon-box">{getServiceIcon(svc.id, 24)}</div>
                <h3 className="gg-card-title">{svc.name}</h3>
                <p className="gg-card-desc">{svc.shortDescription}</p>
                <span className="gg-card-link">
                  <span>Explore {svc.shortName}</span>
                  <ArrowRightIcon size={14} />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 4. WHY THIS CITY TRUSTS MOJO */}
      <MojoWhyTrustGrid cityLabel={location.city} subtitle={location.commuteAndLifestyleContext} />

      {/* 5. THE MOJO CLEANING STANDARD */}
      <MojoStandardRoomsSection
        cityLabel={location.city}
        subtitle={location.localHousingContext}
        quoteHref="#quote"
      />

      {/* 6. VERIFIED REVIEWS */}
      <MojoReviewsSection cityLabel={location.city} reviewsHref={reviewsHref} />

      {/* 7. LOCAL EDITORIAL SERVICE OVERVIEW */}
      <section className="gg-section gg-bg-white" aria-labelledby="services-local-guide-heading">
        <div className="gg-container gg-article-wrap">
          <article>
            <h2 id="services-local-guide-heading" className="gg-h2 gg-h2-left">
              How Our {location.city} Cleaning Plans Work
            </h2>
            <div className="gg-prose">
              {location.localIntroduction.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
              <p>{location.localHousingContext}</p>
              <p>{location.serviceAvailabilityNote}</p>
              <p>
                Return to our{' '}
                <a href={homeHref} className="gg-inline-coral-link">
                  {location.name} local homepage
                </a>{' '}
                or call{' '}
                <a href={BUSINESS_INFO.phoneHref} className="gg-inline-coral-link">
                  {BUSINESS_INFO.phoneDisplay}
                </a>{' '}
                for custom room-by-room pricing.
              </p>
            </div>
          </article>
        </div>
      </section>

      {/* 8. VISIBLE FAQ ACCORDION */}
      <section
        id="faq"
        className="gg-section gg-bg-white gg-border-t"
        aria-labelledby="services-faq-heading"
      >
        <div className="gg-container gg-faq-wrap">
          <div className="gg-section-header">
            <h2 id="services-faq-heading" className="gg-h2">
              {location.city} Cleaning Service FAQs
            </h2>
            <p className="gg-section-sub">
              Answers on supplies, scheduling, and what is included in every visit.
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
              View all {location.city} FAQs →
            </a>
          </div>
        </div>
      </section>

      {/* 9. TWO-COLUMN QUOTE FORM + CTA BANNER */}
      <MojoQuoteAndCtaBand location={location} />
    </>
  );
};
