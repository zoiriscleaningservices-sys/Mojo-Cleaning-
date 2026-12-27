import React from 'react';
import { BUSINESS_INFO } from '../config/business';
import {
  ArrowRightIcon,
  CheckCircleIcon,
  ChevronDownIcon,
  MapPinIcon,
  PhoneIcon,
  ShieldCheckIcon,
} from '../components/Icons';
import {
  MojoQuoteAndCtaBand,
  MojoReviewsSection,
  MojoTrustBar,
  MojoWhyTrustGrid,
  getServiceHeroPhoto,
  getServiceIcon,
} from '../components/MojoModernChrome';
import { MojoMascotFigure } from '../components/MojoMascot';
import type { LocationEntity, ServiceEntity, ServiceLocationEntity } from '../data/entities';
import { LOCATIONS_BY_ID } from '../data/locations-data';
import { withSiteBasePath } from '../data/page-registry';
import {
  getAvailableServicesForLocation,
  getLocationHomePath,
  getLocationReviewsPath,
  getLocationServiceDetailPath,
  getLocationServicesPath,
} from '../utils/location-routing';

interface ServiceLocationPageProps {
  combo: ServiceLocationEntity;
  service: ServiceEntity;
  location: LocationEntity;
}

export const ServiceLocationPage: React.FC<ServiceLocationPageProps> = ({
  combo,
  service,
  location,
}) => {
  const homeHref = getLocationHomePath(location.id);
  const servicesHref = getLocationServicesPath(location.id);
  const reviewsHref = getLocationReviewsPath(location.id);

  const heroPhoto = getServiceHeroPhoto(service.id);

  // Pick 3 most relevant companion services in the same city for a clean 3-column grid
  const allLocServices = getAvailableServicesForLocation(location.id);
  const relatedSet = new Set(service.relatedServiceIds);
  const relatedServices = [
    ...allLocServices.filter((s) => s.id !== service.id && relatedSet.has(s.id)),
    ...allLocServices.filter((s) => s.id !== service.id && !relatedSet.has(s.id)),
  ].slice(0, 3);

  // Combine unique service-location FAQs + service FAQs cleanly
  const combinedFaqs = [...combo.faqs, ...service.faqs].slice(0, 6);

  // Nearby cities offering this exact service (clean 4-link row)
  const nearbyLocations = location.nearbyLocationIds
    .slice(0, 4)
    .map((id) => LOCATIONS_BY_ID[id])
    .filter((l): l is LocationEntity => Boolean(l));

  return (
    <>
      {/* 1. FULL-BLEED SERVICE HERO (MATCHING MAIN INDEX DESIGN) */}
      <section id="top" className="gg-hero" aria-labelledby="service-detail-heading">
        <picture className="gg-hero-bg-picture">
          <source
            media="(max-width: 640px)"
            srcSet={withSiteBasePath(heroPhoto.webpMobile)}
            type="image/webp"
          />
          <source srcSet={withSiteBasePath(heroPhoto.webpDesktop)} type="image/webp" />
          <img
            src={withSiteBasePath(heroPhoto.jpg)}
            alt={`${heroPhoto.alt} in ${location.name}`}
            width={900}
            height={1200}
            className="gg-hero-bg-img"
            fetchPriority="high"
            decoding="async"
          />
        </picture>
        <div className="gg-hero-overlay" aria-hidden="true" />

        <div className="gg-container gg-hero-content">
          <nav className="gg-hero-breadcrumb" aria-label="Breadcrumb">
            <a href={homeHref}>{location.name}</a>
            <span aria-hidden="true">/</span>
            <a href={servicesHref}>Services</a>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{service.shortName}</span>
          </nav>

          <div className="gg-hero-mascot-pill">
            <MojoMascotFigure
              pose="action"
              animation="step-bounce"
              size={40}
              eager
              alt={`Mojo Cleaning Mascot for ${service.name} in ${location.city}`}
            />
            <span>
              {location.name} • {service.badge}
            </span>
          </div>

          <h1 id="service-detail-heading" className="gg-hero-title">
            {combo.headline}
          </h1>

          <p className="gg-hero-subtitle">{combo.subheadline}</p>

          <div className="gg-hero-buttons">
            <a href="#quote" className="gg-hero-btn-primary">
              <span>Get Free {service.shortName} Quote</span>
            </a>
            <a href={BUSINESS_INFO.phoneHref} className="gg-hero-btn-glass">
              <PhoneIcon size={20} />
              <span>Call {BUSINESS_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </section>

      {/* 2. TRUST BAR */}
      <MojoTrustBar cityLabel={location.city} />

      {/* 3. WHAT'S INCLUDED — CLEAN ROOM-BY-ROOM CARDS + GUARANTEE BANNER */}
      <section
        id="whats-included"
        className="gg-section gg-bg-cream gg-border-y"
        aria-labelledby="service-scope-heading"
      >
        <div className="gg-container">
          <div className="gg-section-header">
            <span className="gg-eyebrow">{service.checklistPointsLabel}</span>
            <h2 id="service-scope-heading" className="gg-h2">
              What’s Included in {service.name} in {location.city}
            </h2>
            <p className="gg-section-sub">{service.shortDescription}</p>
          </div>

          <div className="gg-grid-3">
            {service.scopeByRoom.map((roomBlock) => (
              <div key={roomBlock.roomName} className="gg-checklist-card">
                <div className="gg-market-icon">{getServiceIcon(service.id, 22)}</div>
                <h3 className="gg-market-title">{roomBlock.roomName}</h3>
                <ul className="gg-check-list">
                  {roomBlock.includedItems.map((task) => (
                    <li key={task}>
                      <CheckCircleIcon size={16} className="text-coral" />
                      <span>{task}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Deep Burgundy 48-Hour Guarantee Banner */}
          <div className="gg-guarantee-banner">
            <div className="gg-guarantee-left">
              <div className="gg-guarantee-mascot-box">
                <MojoMascotFigure
                  pose="checklist"
                  animation="checklist-nod"
                  size={58}
                  alt={`Mojo Cleaning 48-Hour Guarantee for ${service.name}`}
                />
              </div>
              <div>
                <h3 className="gg-guarantee-title">
                  Backed by Our 48-Hour {location.city} Happiness Guarantee
                </h3>
                <p className="gg-guarantee-desc">
                  Every {service.name.toLowerCase()} appointment in {location.fullStateName} is
                  insured, bonded, and backed by our free 48-hour re-clean promise.
                </p>
              </div>
            </div>
            <a href="#quote" className="gg-btn-coral gg-btn-lg-nowrap">
              <span>Request Free Quote</span>
              <ArrowRightIcon size={15} />
            </a>
          </div>
        </div>
      </section>

      {/* 4. WHY CHOOSE MOJO FOR THIS SERVICE IN THIS CITY */}
      {combo.whyLocalHomeownersChoose.length > 0 ? (
        <section className="gg-section gg-bg-white" aria-labelledby="service-why-heading">
          <div className="gg-container">
            <div className="gg-section-header">
              <h2 id="service-why-heading" className="gg-h2">
                Why {location.city} Chooses Mojo for {service.shortName}
              </h2>
              <p className="gg-section-sub">{combo.localCustomerGuidance}</p>
            </div>

            <div className="gg-grid-4">
              {combo.whyLocalHomeownersChoose.slice(0, 3).map((item) => (
                <div key={item.title} className="gg-pillar-card">
                  <div className="gg-pillar-icon">{getServiceIcon(service.id, 26)}</div>
                  <h3 className="gg-pillar-title">{item.title}</h3>
                  <p className="gg-pillar-desc">{item.detail}</p>
                </div>
              ))}
              <div className="gg-pillar-card">
                <div className="gg-pillar-icon">
                  <ShieldCheckIcon size={26} />
                </div>
                <h3 className="gg-pillar-title">48-Hour Guarantee</h3>
                <p className="gg-pillar-desc">
                  Insured, bonded, and backed by our free 48-hour re-clean promise on every{' '}
                  {location.city} visit.
                </p>
              </div>
            </div>
          </div>
        </section>
      ) : (
        <MojoWhyTrustGrid
          cityLabel={location.city}
          subtitle={`Locally tailored ${service.name.toLowerCase()} across ${location.fullStateName} with insured pros, all equipment provided, and transparent written quotes.`}
        />
      )}

      {/* 5. UNIQUE LOCAL SERVICE EDITORIAL ARTICLE (PRESERVES FULL SEO DEPTH) */}
      <section className="gg-section gg-bg-cream gg-border-y" aria-labelledby="service-guide-heading">
        <div className="gg-container gg-article-wrap">
          <article itemScope itemType="https://schema.org/Article">
            <meta itemProp="author" content="Mojo Cleaning LLC" />
            <meta itemProp="datePublished" content="2026-10-25" />
            <meta itemProp="dateModified" content="2026-12-27" />

            <h2 id="service-guide-heading" className="gg-h2 gg-h2-left" itemProp="headline">
              {service.name} Tailored for {location.fullStateName} Homes
            </h2>

            <div className="gg-prose" itemProp="articleBody">
              {combo.introParagraphs.map((para, idx) => (
                <p key={`loc-${idx}`}>{para}</p>
              ))}

              {service.longDescription.map((para, idx) => (
                <p key={`desc-${idx}`}>{para}</p>
              ))}

              <h3>Key Highlights for {location.city} Homeowners</h3>
              <ul>
                {combo.includedSummary.map((hl) => (
                  <li key={hl}>{hl}</li>
                ))}
              </ul>

              <h3>Ideal For</h3>
              <ul>
                {service.idealFor.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              <h3>Scheduling &amp; Preparation in {location.city}</h3>
              <p>{combo.localSchedulingNote}</p>
              <ul>
                {service.preparationTips.map((tip) => (
                  <li key={tip}>{tip}</li>
                ))}
              </ul>

              {service.excludedOrConfirmationItems.length > 0 ? (
                <>
                  <h3>Scope Notes &amp; Exclusions</h3>
                  <ul>
                    {service.excludedOrConfirmationItems.map((ex) => (
                      <li key={ex}>{ex}</li>
                    ))}
                  </ul>
                </>
              ) : null}

              <p>
                Have questions about your specific {location.city} home? Call or text{' '}
                <a href={BUSINESS_INFO.phoneHref} className="gg-inline-coral-link">
                  {BUSINESS_INFO.phoneDisplay}
                </a>{' '}
                or request your custom estimate below.
              </p>
            </div>
          </article>
        </div>
      </section>

      {/* 6. RELATED SERVICES IN THIS LOCATION (CLEAN 3-CARD GRID) */}
      <section className="gg-section gg-bg-white" aria-labelledby="related-services-heading">
        <div className="gg-container">
          <div className="gg-section-header">
            <h2 id="related-services-heading" className="gg-h2">
              More Cleaning Services in {location.name}
            </h2>
            <p className="gg-section-sub">
              Explore complementary residential cleaning options available across{' '}
              {location.fullStateName}.
            </p>
          </div>

          <div className="gg-grid-3">
            {relatedServices.map((rel) => (
              <a
                key={rel.id}
                href={getLocationServiceDetailPath(location.id, rel.slug)}
                aria-label={`Explore ${rel.name} in ${location.name}`}
                className="gg-service-card"
              >
                <div className="gg-card-icon-box">{getServiceIcon(rel.id, 24)}</div>
                <h3 className="gg-card-title">{rel.name}</h3>
                <p className="gg-card-desc">{rel.shortDescription}</p>
                <span className="gg-card-link">
                  <span>Explore {rel.shortName}</span>
                  <ArrowRightIcon size={14} />
                </span>
              </a>
            ))}
          </div>

          {nearbyLocations.length > 0 ? (
            <div className="gg-nearby-bar">
              <span className="gg-nearby-label">
                <ShieldCheckIcon size={16} className="text-coral" />
                <span>Also Offering {service.shortName} In:</span>
              </span>
              <div className="gg-nearby-links">
                {nearbyLocations.map((nLoc) => (
                  <a
                    key={nLoc.id}
                    href={getLocationServiceDetailPath(nLoc.id, service.slug)}
                    className="gg-inline-coral-link"
                  >
                    <MapPinIcon size={13} /> {nLoc.name}
                  </a>
                ))}
              </div>
            </div>
          ) : null}
        </div>
      </section>

      {/* 7. VERIFIED CLIENT REVIEWS */}
      <MojoReviewsSection cityLabel={location.city} reviewsHref={reviewsHref} />

      {/* 8. VISIBLE SERVICE FAQ ACCORDION */}
      <section
        id="faq"
        className="gg-section gg-bg-white gg-border-t"
        aria-labelledby="service-faq-heading"
      >
        <div className="gg-container gg-faq-wrap">
          <div className="gg-section-header">
            <h2 id="service-faq-heading" className="gg-h2">
              {service.shortName} FAQs in {location.name}
            </h2>
            <p className="gg-section-sub">
              Straightforward answers about booking {service.name.toLowerCase()} in{' '}
              {location.fullStateName}.
            </p>
          </div>

          <div className="gg-faq-list">
            {combinedFaqs.map((item, idx) => (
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
        </div>
      </section>

      {/* 9. TWO-COLUMN QUOTE FORM + CTA BANNER */}
      <MojoQuoteAndCtaBand
        location={location}
        quoteSubtitle={`Request your custom ${service.name.toLowerCase()} quote in ${location.name} • No obligation • Quick response`}
        ctaTitle={`Ready to Book ${service.shortName} in ${location.city}?`}
      />
    </>
  );
};
