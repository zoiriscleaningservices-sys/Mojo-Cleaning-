import React from 'react';
import { BUSINESS_INFO } from '../config/business';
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
  MojoWhyTrustGrid,
  getServiceIcon,
} from '../components/MojoModernChrome';
import { MojoMascotFigure } from '../components/MojoMascot';
import { ROOT_REGIONAL_FAQS } from '../data/business-profile';
import type { LocationEntity } from '../data/entities';
import { withSiteBasePath } from '../data/page-registry';
import { getLocationServiceDetailPath } from '../utils/location-routing';

const REGIONAL_MARKET_CARDS = [
  {
    title: 'Huntsville, AL Metro',
    areas:
      'Twickenham, Five Points, Blossomwood, Monte Sano, Jones Valley, South Huntsville, The Ledges & Village of Providence.',
    href: '/huntsville-al/',
    cta: 'Explore Huntsville',
  },
  {
    title: 'Madison & Triana, AL',
    areas:
      'Clift Farm, Town Madison, Rainbow Mountain, Heritage Plantation, Mill Creek, Edgewater & Triana neighborhoods.',
    href: '/madison-al/',
    cta: 'Explore Madison',
  },
  {
    title: 'Hampton Cove & Big Cove',
    areas:
      "Hampton Cove, McMullen Cove, Cove Estates, Owens Cross Roads, Big Cove & Nature's Cove over Monte Sano.",
    href: '/hampton-cove-al/',
    cta: 'Explore Hampton Cove',
  },
  {
    title: 'Athens & Limestone County',
    areas:
      'Downtown Athens, Canebrake, East Athens, Harvest & Toney family neighborhoods and new construction homes.',
    href: '/athens-al/',
    cta: 'Explore Athens',
  },
  {
    title: 'North Madison & Decatur',
    areas:
      'Meridianville, Hazel Green, Moores Mill, New Market, Brownsboro, Gurley & Decatur residential communities.',
    href: '/locations/',
    cta: 'View All Service Areas',
  },
];

interface RootHomePageProps {
  primaryLocation: LocationEntity;
}

export const RootHomePage: React.FC<RootHomePageProps> = ({ primaryLocation }) => {
  return (
    <>
      {/* 1. FULL-BLEED CINEMATIC HERO WITH CENTERED SEARCH BAR */}
      <section id="top" className="gg-hero" aria-labelledby="root-hero-heading">
        <picture className="gg-hero-bg-picture">
          <source
            media="(max-width: 640px)"
            srcSet={withSiteBasePath('/images/team-living-room-640w.webp')}
            type="image/webp"
          />
          <source
            srcSet={withSiteBasePath('/images/team-living-room-900w.webp')}
            type="image/webp"
          />
          <img
            src={withSiteBasePath('/images/team-living-room.jpg')}
            alt="Mojo Cleaning specialists caring for a sunlit living room and kitchen in Huntsville, Alabama"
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
              alt="Mojo Cleaning Sparkle Mascot welcoming Huntsville homeowners"
            />
            <span>Huntsville &amp; North Alabama’s Trusted House Cleaning Team</span>
          </div>

          <h1 id="root-hero-heading" className="gg-hero-title">
            House Cleaning &amp; Maid Services
            <br className="gg-br-desktop" />{' '}
            <span className="gg-hero-accent">in Huntsville &amp; North Alabama</span>
          </h1>

          <p className="gg-hero-subtitle">
            Vetted Local Pros • Insured &amp; Bonded • 48-Hour Happiness Guarantee
            <br />
            Recurring, Deep Clean, Move-In/Out &amp; Post-Construction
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

          <MojoHeroSearchBar placeholder="Search Huntsville, Madison, Hampton Cove or city..." />

          <div className="gg-hero-quick-icons">
            <a
              href={BUSINESS_INFO.phoneHref}
              aria-label={`Call Mojo Cleaning at ${BUSINESS_INFO.phoneDisplay}`}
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
              href={BUSINESS_INFO.googleMaps.externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View Mojo Cleaning Huntsville, AL service area on Google Maps"
              className="gg-hero-icon-btn"
            >
              <MapPinIcon size={24} />
            </a>
          </div>
        </div>
      </section>

      {/* 2. DEEP BURGUNDY TRUST BAR */}
      <MojoTrustBar cityLabel="Huntsville" />

      {/* 3. CLEAN 3x3 PROFESSIONAL SERVICES GRID (NO CLUTTERED PILL STRIP) */}
      <section id="services" className="gg-section gg-bg-white" aria-labelledby="gg-services-heading">
        <div className="gg-container">
          <div className="gg-section-header">
            <h2 id="gg-services-heading" className="gg-h2">
              Professional House Cleaning Services in Huntsville
            </h2>
            <p className="gg-section-sub">
              Thoughtful residential cleaning solutions customized for your Huntsville and North
              Alabama home. Insured, background-checked pros with every supply provided.
            </p>
          </div>

          <div className="gg-grid-3">
            {CORE_MODERN_SERVICE_TILES.map((svc) => (
              <a
                key={svc.id}
                href={getLocationServiceDetailPath('huntsville-al', svc.id)}
                aria-label={`Explore ${svc.name} in Huntsville, AL`}
                className="gg-service-card"
              >
                <div className="gg-card-icon-box">{getServiceIcon(svc.id, 24)}</div>
                <h3 className="gg-card-title">{svc.name}</h3>
                <p className="gg-card-desc">{svc.description}</p>
                <span className="gg-card-link">
                  <span>Explore {svc.name}</span>
                  <ArrowRightIcon size={14} />
                </span>
              </a>
            ))}
          </div>

          <div className="gg-section-cta-center">
            <a href="/huntsville-al/services/" className="gg-btn-burgundy gg-btn-lg">
              <span>View All Residential Cleaning Services</span>
              <ArrowRightIcon size={16} />
            </a>
          </div>
        </div>
      </section>

      {/* 4. SERVING MARKETS ACROSS NORTH ALABAMA (CLEAN 3x2 GRID — ZERO ZIP/PILL WALL) */}
      <section id="markets" className="gg-section gg-bg-cream" aria-labelledby="gg-markets-heading">
        <div className="gg-container">
          <div className="gg-section-header">
            <h2 id="gg-markets-heading" className="gg-h2">
              Serving Markets <span className="gg-coral-text">Across North Alabama</span>
            </h2>
            <p className="gg-section-sub">
              Headquartered in Huntsville, Mojo Cleaning dispatches vetted residential cleaning
              teams directly to your doorstep across our North Alabama service areas.
            </p>
          </div>

          <div className="gg-grid-3">
            {REGIONAL_MARKET_CARDS.map((card) => (
              <div key={card.title} className="gg-market-card">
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
                <h3 className="gg-market-title-light">Find Your Local Area</h3>
                <p className="gg-market-desc-light">
                  Looking for a specific Huntsville neighborhood or nearby North Alabama community?
                  Browse our full service area directory.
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

      {/* 5. WHY HUNTSVILLE TRUSTS MOJO CLEANING (4-COLUMN TRUST CARDS) */}
      <MojoWhyTrustGrid cityLabel="Huntsville" />

      {/* 6. THE MOJO CLEANING STANDARD (3 ROOM CARDS + GUARANTEE BANNER) */}
      <MojoStandardRoomsSection cityLabel="Huntsville" quoteHref="#quote" />

      {/* 7. VERIFIED CLIENT REVIEWS */}
      <MojoReviewsSection cityLabel="Huntsville" reviewsHref="/huntsville-al/reviews/" />

      {/* 8. CLEAN EDITORIAL SEO GUIDE ARTICLE (ZERO 28-GUIDE PILL WALL) */}
      <section className="gg-section gg-bg-white" aria-labelledby="gg-article-heading">
        <div className="gg-container gg-article-wrap">
          <article itemScope itemType="https://schema.org/Article">
            <meta itemProp="author" content="Mojo Cleaning LLC" />
            <meta itemProp="datePublished" content="2026-10-25" />
            <meta itemProp="dateModified" content="2026-12-27" />

            <h2 id="gg-article-heading" className="gg-h2 gg-h2-left" itemProp="headline">
              Professional House, Deep &amp; Move-Out Cleaning Across Huntsville &amp; North Alabama
            </h2>

            <div className="gg-prose" itemProp="articleBody">
              <p>
                Maintaining a clean, healthy home across Huntsville and Madison County takes
                dependable residential cleaning professionals who respect your space and follow a
                consistent standard. Whether you commute to Cummings Research Park, Redstone
                Arsenal, or the Huntsville Hospital Medical District,{' '}
                <strong>Mojo Cleaning LLC</strong> helps you come home to a calm, spotless space
                every week.
              </p>

              <h3>Comprehensive Residential Solutions Tailored for North Alabama Homes</h3>
              <p>
                Every Huntsville, Madison, Hampton Cove, Owens Cross Roads, and Athens home has its
                own flooring, finishes, and routine. Our vetted specialists arrive fully equipped
                with HEPA vacuums, color-coded microfiber, and a clear room-by-room plan:
              </p>

              <ul>
                <li>
                  <strong>Recurring House Cleaning:</strong> Weekly, bi-weekly, or monthly
                  maintenance keeping kitchens, baths, bedrooms, and living areas consistently fresh
                  with zero contracts.
                </li>
                <li>
                  <strong>Deep House Cleaning:</strong> Top-to-bottom hand detailing for baseboards,
                  kitchen cabinet fronts, interior doors, window sills, ceiling fans, and bathroom
                  tile grout.
                </li>
                <li>
                  <strong>Move-In &amp; Move-Out Cleaning:</strong> Full empty-home detailing inside
                  ovens, refrigerators, cabinets, drawers, closets, and blinds for closings,
                  Redstone relocations, and lease turnovers.
                </li>
                <li>
                  <strong>Post-Construction &amp; Renovation Cleaning:</strong> Multi-pass HEPA
                  drywall dust extraction for new builds and custom remodels across Madison and
                  Limestone Counties.
                </li>
                <li>
                  <strong>Specialty Residential Care:</strong> One-time refreshes, apartment &amp;
                  condo cleaning, Airbnb turnovers, inside oven &amp; fridge detailing, and interior
                  window care.
                </li>
              </ul>

              <h3>Why Choose Locally Operated, Insured Huntsville Professionals?</h3>
              <p>
                When you welcome a cleaning team into your home, trust and accountability matter
                most. Mojo Cleaning LLC is locally based in Huntsville, fully insured and bonded,
                and every specialist completes background screening and hands-on training before
                serving client homes. Every visit is backed by our written 48-Hour Happiness
                Guarantee.
              </p>

              <p>
                Ready for a home that feels like a deep breath? Call or text{' '}
                <a href={BUSINESS_INFO.phoneHref} className="gg-inline-coral-link">
                  {BUSINESS_INFO.phoneDisplay}
                </a>
                , browse our{' '}
                <a href="/guides/" className="gg-inline-coral-link">
                  North Alabama Homeowner Cleaning Guides
                </a>
                , or request your free quote below.
              </p>
            </div>
          </article>
        </div>
      </section>

      {/* 9. VISIBLE FAQ ACCORDION */}
      <section
        id="faq"
        className="gg-section gg-bg-white gg-border-t"
        aria-labelledby="gg-faq-heading"
      >
        <div className="gg-container gg-faq-wrap">
          <div className="gg-section-header">
            <h2 id="gg-faq-heading" className="gg-h2">
              Frequently Asked Questions About Mojo Cleaning
            </h2>
            <p className="gg-section-sub">
              Clear answers about our residential cleaning services across Huntsville, Madison,
              Hampton Cove, Owens Cross Roads, and Athens.
            </p>
          </div>

          <div className="gg-faq-list">
            {ROOT_REGIONAL_FAQS.map((item, idx) => (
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
            <a href="/huntsville-al/faqs/" className="gg-inline-coral-link">
              Browse all Huntsville house cleaning FAQs →
            </a>
          </div>
        </div>
      </section>

      {/* 10 & 11. TWO-COLUMN QUOTE FORM + BOLD GRADIENT CTA BANNER */}
      <MojoQuoteAndCtaBand
        location={primaryLocation}
        ctaTitle="Ready to Come Home to a Good Mood?"
        ctaSubtitle="Experience spotless, stress-free residential cleaning across Huntsville, Madison, Hampton Cove, Owens Cross Roads, and Athens. Request your custom quote in under 60 seconds."
      />
    </>
  );
};
