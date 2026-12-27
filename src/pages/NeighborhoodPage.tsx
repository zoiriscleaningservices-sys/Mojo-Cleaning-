import React from 'react';
import { BUSINESS_INFO } from '../config/business';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { GuaranteeSection } from '../components/GuaranteeSection';
import { HeroTeamShowcase } from '../components/HeroTeamShowcase';
import {
  ArrowRightIcon,
  CheckCircleIcon,
  ClockCheckIcon,
  MapPinIcon,
  MojoSparkle,
  PhoneIcon,
  ShieldCheckIcon,
} from '../components/Icons';
import { QuoteForm } from '../components/QuoteForm';
import { CORE_SERVICE_IDS, type LocationEntity } from '../data/entities';
import { NEIGHBORHOODS_DATA, type NeighborhoodEntity } from '../data/neighborhoods-data';
import { SERVICES_BY_ID } from '../data/services-data';
import {
  getAvailableServicesForLocation,
  getLocationChecklistPath,
  getLocationHomePath,
  getLocationQuotePath,
  getLocationServiceDetailPath,
  getLocationServicesPath,
} from '../utils/location-routing';

interface NeighborhoodPageProps {
  neighborhood: NeighborhoodEntity;
  parentLocation: LocationEntity;
}

export const NeighborhoodPage: React.FC<NeighborhoodPageProps> = ({
  neighborhood,
  parentLocation,
}) => {
  const parentHomeHref = getLocationHomePath(parentLocation.id);
  const parentServicesHref = getLocationServicesPath(parentLocation.id);
  const checklistHref = getLocationChecklistPath(parentLocation.id);
  const quoteHref = getLocationQuotePath(parentLocation.id);
  const allLocationServices = getAvailableServicesForLocation(parentLocation.id).filter((s) =>
    CORE_SERVICE_IDS.includes(s.id)
  );
  const sameCityNeighborhoods = NEIGHBORHOODS_DATA.filter(
    (n) => n.parentLocationId === parentLocation.id && n.slug !== neighborhood.slug
  );
  const nearbyRegionalNeighborhoods = NEIGHBORHOODS_DATA.filter(
    (n) =>
      n.parentLocationId !== parentLocation.id &&
      parentLocation.nearbyLocationIds.includes(n.parentLocationId)
  ).slice(0, 6);
  const otherNeighborhoods = [...sameCityNeighborhoods, ...nearbyRegionalNeighborhoods];

  const breadcrumbs = [
    { label: 'Mojo Cleaning', href: '/' },
    { label: parentLocation.name, href: parentHomeHref },
    { label: neighborhood.name, href: neighborhood.urlPath },
  ];

  return (
    <>
      {/* 1. Hyper-Local Neighborhood Hero */}
      <section className="interior-hero" aria-labelledby="neighborhood-hero-heading">
        <div className="container">
          <Breadcrumbs items={breadcrumbs} />

          <div className="interior-hero-grid">
            <div className="interior-hero-copy">
              <div className="section-eyebrow">
                <MojoSparkle className="text-coral" size={14} />
                <span>{neighborhood.eyebrow}</span>
              </div>

              <h1 id="neighborhood-hero-heading" className="interior-hero-title">
                {neighborhood.h1}
              </h1>

              <p className="interior-hero-lead">{neighborhood.heroLead}</p>

              <div className="location-availability-banner">
                <CheckCircleIcon size={18} className="text-coral" />
                <div>
                  <strong>Confirmed Dispatch in {neighborhood.displayArea}</strong>
                  <span>
                    ZIP Code{neighborhood.zipCodes.length > 1 ? 's' : ''}:{' '}
                    {neighborhood.zipCodes.join(', ')} • {neighborhood.schedulingNote}
                  </span>
                </div>
              </div>

              <div className="interior-hero-actions">
                <a href="#quote" className="btn btn-primary btn-lg">
                  <span>Get Your {neighborhood.name} Quote</span>
                  <MojoSparkle size={16} />
                </a>
                <a href={BUSINESS_INFO.phoneHref} className="btn btn-outline-dark btn-lg">
                  <PhoneIcon size={17} />
                  <span>Call {BUSINESS_INFO.phoneDisplay}</span>
                </a>
              </div>

              <ul className="interior-hero-trust-strip" aria-label="Verified commitments">
                <li>
                  <ShieldCheckIcon size={16} className="text-coral" />
                  <span>Insured, Bonded &amp; Vetted Team</span>
                </li>
                <li>
                  <ClockCheckIcon size={16} className="text-coral" />
                  <span>48-Hour Happiness Guarantee</span>
                </li>
                <li>
                  <CheckCircleIcon size={16} className="text-coral" />
                  <span>56-Point Room-by-Room Standard</span>
                </li>
              </ul>
            </div>

            <div className="interior-hero-media">
              <HeroTeamShowcase
                location={parentLocation}
                variant="home"
                serviceTag={`${neighborhood.name} (${neighborhood.zipCodes.join('/')}) • Vetted Local Crew`}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Local Architecture, Home Care Challenges & Corridors */}
      <section className="editorial-section" aria-labelledby="neighborhood-architecture-heading">
        <div className="container">
          <div className="editorial-split-layout">
            <div>
              <div className="section-eyebrow">
                <MojoSparkle className="text-coral" size={14} />
                <span>Local Home-Care Expertise • {neighborhood.name}</span>
              </div>
              <h2 id="neighborhood-architecture-heading" className="section-title">
                {neighborhood.architectureHeading}
              </h2>
              {neighborhood.architectureParagraphs.map((para, idx) => (
                <p key={idx} className="editorial-body-text">
                  {para}
                </p>
              ))}
            </div>

            <aside
              className="verified-facts-card"
              aria-label={`${neighborhood.name} coverage streets and corridors`}
            >
              <h3 className="verified-facts-title">{neighborhood.name} Coverage Details</h3>
              <dl className="verified-facts-dl">
                <div>
                  <dt>Neighborhood &amp; Hub</dt>
                  <dd>
                    {neighborhood.name} ({parentLocation.fullStateName})
                  </dd>
                </div>
                <div>
                  <dt>Verified ZIP Codes</dt>
                  <dd>{neighborhood.zipCodes.join(', ')}</dd>
                </div>
                <div>
                  <dt>Streets &amp; Corridors Served</dt>
                  <dd>{neighborhood.corridors.join(' • ')}</dd>
                </div>
                <div>
                  <dt>Direct Phone</dt>
                  <dd>
                    <a href={BUSINESS_INFO.phoneHref} className="inline-editorial-link">
                      {BUSINESS_INFO.phoneDisplay}
                    </a>
                  </dd>
                </div>
              </dl>
              <div
                style={{
                  marginTop: '1.25rem',
                  display: 'flex',
                  gap: '0.75rem',
                  flexWrap: 'wrap',
                }}
              >
                <a href={checklistHref} className="btn btn-outline-dark btn-sm">
                  <span>View 56-Point Checklist</span>
                </a>
                <a
                  href={quoteHref}
                  aria-label={`Open ${parentLocation.city} quote request page`}
                  className="btn btn-primary btn-sm"
                >
                  <span>Request Quote</span>
                  <ArrowRightIcon size={14} />
                </a>
              </div>
            </aside>
          </div>

          <div className="discovery-pillars-grid" style={{ marginTop: '2.5rem' }}>
            {neighborhood.careFocusCards.map((card) => (
              <article key={card.title} className="discovery-panel">
                <div className="section-eyebrow" style={{ marginBottom: '0.5rem' }}>
                  <CheckCircleIcon size={13} className="text-coral" />
                  <span>{card.badge}</span>
                </div>
                <h3 className="discovery-panel-title">{card.title}</h3>
                <p className="discovery-panel-desc">{card.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Recommended Services in This Neighborhood */}
      <section
        className="editorial-section bg-warm-cream"
        aria-labelledby="neighborhood-services-heading"
      >
        <div className="container">
          <div className="section-header-split">
            <div>
              <div className="section-eyebrow">
                <MojoSparkle className="text-coral" size={14} />
                <span>Most Requested in {neighborhood.name}</span>
              </div>
              <h2 id="neighborhood-services-heading" className="section-title">
                Residential cleaning tiers available in {neighborhood.name}.
              </h2>
            </div>
            <p className="section-subtitle">
              All five verified Mojo Cleaning services are available in {neighborhood.name} with
              supplies included.{' '}
              <a href={parentServicesHref} className="inline-editorial-link">
                Compare all {parentLocation.city} services →
              </a>
            </p>
          </div>

          <div className="discovery-pillars-grid">
            {neighborhood.recommendedServices.map((rec) => {
              const svc = SERVICES_BY_ID[rec.serviceId];
              if (!svc) return null;
              const detailHref = getLocationServiceDetailPath(parentLocation.id, svc.slug);
              return (
                <article key={svc.id} className="discovery-panel">
                  <div className="section-eyebrow" style={{ marginBottom: '0.5rem' }}>
                    <MojoSparkle className="text-coral" size={12} />
                    <span>{svc.checklistPointsLabel}</span>
                  </div>
                  <h3 className="discovery-panel-title">
                    {svc.name} in {neighborhood.name}
                  </h3>
                  <p className="discovery-panel-desc">{rec.localAngle}</p>
                  <div
                    style={{
                      marginTop: '1rem',
                      display: 'flex',
                      gap: '0.75rem',
                      flexWrap: 'wrap',
                    }}
                  >
                    <a href={detailHref} className="btn btn-primary btn-sm">
                      <span>Explore {svc.shortName}</span>
                      <ArrowRightIcon size={13} />
                    </a>
                    <a href="#quote" className="btn btn-outline-dark btn-sm">
                      <span>Get Quote</span>
                    </a>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="discovery-panel" style={{ marginTop: '2rem' }}>
            <h3 className="discovery-panel-title">
              All Services &amp; Nearby North Alabama Communities
            </h3>
            <div className="discovery-chip-grid" style={{ marginTop: '0.75rem' }}>
              {allLocationServices.map((svc) => (
                <a
                  key={svc.id}
                  href={getLocationServiceDetailPath(parentLocation.id, svc.slug)}
                  className="discovery-location-chip"
                >
                  <span>
                    {svc.shortName} ({parentLocation.city})
                  </span>
                </a>
              ))}
              <a href={parentHomeHref} className="discovery-location-chip">
                <span>{parentLocation.name} City Hub</span>
              </a>
              {otherNeighborhoods.map((nh) => (
                <a key={nh.slug} href={nh.urlPath} className="discovery-location-chip">
                  <MapPinIcon size={12} className="text-coral" />
                  <span>{nh.name}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. 48-Hour Guarantee */}
      <GuaranteeSection />

      {/* 5. Neighborhood-Specific FAQs */}
      <section className="faq-section" aria-labelledby="neighborhood-faq-heading">
        <div className="container">
          <div className="faq-layout">
            <div className="faq-intro-col">
              <div className="section-eyebrow">
                <MojoSparkle className="text-coral" size={14} />
                <span>{neighborhood.name} FAQs</span>
              </div>
              <h2 id="neighborhood-faq-heading" className="section-title">
                Common questions from {neighborhood.name} homeowners.
              </h2>
              <p className="faq-lead">
                Clear answers on ZIP {neighborhood.zipCodes.join('/')} routing, supplies, floor
                care, and scheduling.
              </p>
              <div className="faq-direct-card">
                <strong>Need a tailored {neighborhood.name} quote?</strong>
                <p>
                  Call or text {BUSINESS_INFO.phoneDisplay} or share your room count below for a
                  transparent, no-obligation estimate.
                </p>
                <div className="faq-direct-actions">
                  <a href={parentHomeHref} className="btn btn-outline-dark btn-sm">
                    <span>{parentLocation.city} Hub</span>
                  </a>
                  <a
                    href="#quote"
                    aria-label={`Jump to ${neighborhood.name} quote form below`}
                    className="btn btn-primary btn-sm"
                  >
                    <span>Jump to Quote Form</span>
                    <ArrowRightIcon size={14} />
                  </a>
                </div>
              </div>
            </div>

            <div className="faq-accordion-col">
              {neighborhood.faqs.map((item, idx) => (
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

      {/* 6. Neighborhood Quote Form */}
      <QuoteForm
        preselectedLocationId={parentLocation.id}
        contextKicker={`${neighborhood.name} • ${parentLocation.name}`}
        contextHeadline={`Request your custom house cleaning quote in ${neighborhood.name}.`}
        contextSubheadline={`Serving ${neighborhood.displayArea} (${neighborhood.zipCodes.join(', ')}). Tell us about your home below for fast, transparent pricing backed by our 48-Hour Happiness Guarantee.`}
      />
    </>
  );
};
