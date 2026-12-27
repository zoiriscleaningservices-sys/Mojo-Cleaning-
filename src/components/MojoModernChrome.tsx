import React from 'react';
import { BUSINESS_INFO } from '../config/business';
import type { LocationEntity, ServiceId } from '../data/entities';
import { VERIFIED_REVIEWS } from '../data/business-profile';
import { withSiteBasePath } from '../data/page-registry';
import {
  getLocationAboutPath,
  getLocationContactPath,
  getLocationFaqsPath,
  getLocationHomePath,
  getLocationQuotePath,
  getLocationReviewsPath,
  getLocationServiceDetailPath,
  getLocationServicesPath,
} from '../utils/location-routing';
import {
  ArrowRightIcon,
  AwardIcon,
  BathIcon,
  BoxOpenIcon,
  BuildingIcon,
  CalendarIcon,
  CheckCircleIcon,
  ChevronDownIcon,
  ClipboardStepIcon,
  ClockCheckIcon,
  FlameOvenIcon,
  HardHatIcon,
  HomeStepIcon,
  KeyIcon,
  LeafIcon,
  MailIcon,
  MapPinIcon,
  MenuHamburgerIcon,
  MojoSparkle,
  PhoneIcon,
  RotateBackIcon,
  SearchIcon,
  ShieldCheckIcon,
  SlidersIcon,
  SofaIcon,
  SparklesCleanIcon,
  StarIcon,
  UserCheckIcon,
  WindowIcon,
} from './Icons';
import { MojoMascotFigure } from './MojoMascot';

const GHL_FORM_ID = 'LMshydq3SzEFJgOrXehA';
const GHL_IFRAME_ID = 'inline-LMshydq3SzEFJgOrXehA';
const GHL_FORM_NAME = 'Mojo WebSite Form Template';
const GHL_WIDGET_URL = 'https://api.leadconnectorhq.com/widget/form/LMshydq3SzEFJgOrXehA';
const GHL_EMBED_SCRIPT_URL = 'https://link.msgsndr.com/js/form_embed.js';

export interface ModernServiceTile {
  id: ServiceId;
  name: string;
  subtitle: string;
  description: string;
}

export const CORE_MODERN_SERVICE_TILES: ModernServiceTile[] = [
  {
    id: 'recurring-residential-cleaning',
    name: 'House Cleaning',
    subtitle: 'Recurring weekly, bi-weekly or monthly',
    description:
      'Consistent maid service for your home — weekly, bi-weekly, or monthly with zero long-term contracts.',
  },
  {
    id: 'deep-house-cleaning',
    name: 'Deep Cleaning',
    subtitle: 'Intensive top-to-bottom home reset',
    description:
      'Thorough hand-detailing for baseboards, cabinet exteriors, door frames, window sills, ceiling fans, and tile grout.',
  },
  {
    id: 'move-out-cleaning',
    name: 'Move-In / Move-Out',
    subtitle: 'Complete empty-home turnover',
    description:
      'Full vacant-home sanitization including inside ovens, refrigerators, cabinets, drawers, pantries, closets, and blinds.',
  },
  {
    id: 'post-construction-cleaning',
    name: 'Post-Construction',
    subtitle: 'HEPA drywall dust removal',
    description:
      'Multi-pass HEPA dust and construction residue removal for newly built and remodeled residential spaces.',
  },
  {
    id: 'one-time-house-cleaning',
    name: 'One-Time Cleaning',
    subtitle: 'Flexible single-visit refresh',
    description:
      'Detailed single-visit house cleaning whenever you need a spotless home before guests, events, or busy weeks.',
  },
  {
    id: 'apartment-and-condo-cleaning',
    name: 'Apartment & Condo',
    subtitle: 'Tailored townhome & loft care',
    description:
      'Quiet, meticulous residential cleaning built around apartments, townhomes, lofts, and condominium floor plans.',
  },
  {
    id: 'airbnb-and-vacation-rental-cleaning',
    name: 'Airbnb Turnover',
    subtitle: 'Guest-ready 5-star resets',
    description:
      'Dependable between-guest turnovers with fresh linens, sanitized kitchens and baths, and photo-ready staging.',
  },
  {
    id: 'oven-and-refrigerator-cleaning',
    name: 'Oven & Refrigerator',
    subtitle: 'Deep interior appliance care',
    description:
      'Safe, thorough interior degreasing for ovens, racks, stovetops, refrigerators, and crisper drawers.',
  },
  {
    id: 'interior-window-and-blind-cleaning',
    name: 'Windows & Blinds',
    subtitle: 'Streak-free glass & shutters',
    description:
      'Hand-wiped interior glass, patio sliders, tracks, window sills, blinds, and plantation shutters.',
  },
];

export const DROPDOWN_PRIMARY_LOCATIONS = [
  {
    name: 'Huntsville, AL Metro',
    sub: 'Twickenham, Jones Valley, Monte Sano, Providence',
    href: '/huntsville-al/',
  },
  {
    name: 'Madison, AL',
    sub: 'Clift Farm, Town Madison, Rainbow Mountain',
    href: '/madison-al/',
  },
  {
    name: 'Hampton Cove, AL',
    sub: 'Hampton Cove, McMullen Cove & Cove Estates',
    href: '/hampton-cove-al/',
  },
  {
    name: 'Owens Cross Roads, AL',
    sub: "Big Cove & Nature's Cove Corridor",
    href: '/owens-cross-roads-al/',
  },
  {
    name: 'Athens, AL',
    sub: 'Canebrake, Downtown & East Athens',
    href: '/athens-al/',
  },
];

export function getServiceIcon(serviceId: ServiceId, size = 24): React.ReactNode {
  switch (serviceId) {
    case 'recurring-residential-cleaning':
      return <HomeStepIcon size={size} />;
    case 'deep-house-cleaning':
      return <SparklesCleanIcon size={size} />;
    case 'move-in-cleaning':
    case 'move-out-cleaning':
      return <BoxOpenIcon size={size} />;
    case 'post-construction-cleaning':
      return <HardHatIcon size={size} />;
    case 'one-time-house-cleaning':
      return <CalendarIcon size={size} />;
    case 'apartment-and-condo-cleaning':
      return <BuildingIcon size={size} />;
    case 'airbnb-and-vacation-rental-cleaning':
      return <KeyIcon size={size} />;
    case 'oven-and-refrigerator-cleaning':
      return <FlameOvenIcon size={size} />;
    case 'interior-window-and-blind-cleaning':
      return <WindowIcon size={size} />;
    case 'laundry-and-linen-cleaning':
      return <SofaIcon size={size} />;
    case 'home-organizing-and-decluttering':
      return <SlidersIcon size={size} />;
    case 'holiday-and-event-cleaning':
    default:
      return <AwardIcon size={size} />;
  }
}

export function getServiceHeroPhoto(serviceId?: ServiceId): {
  webpDesktop: string;
  webpMobile: string;
  jpg: string;
  alt: string;
} {
  switch (serviceId) {
    case 'deep-house-cleaning':
    case 'interior-window-and-blind-cleaning':
    case 'holiday-and-event-cleaning':
      return {
        webpDesktop: '/images/team-pendant-care-900w.webp',
        webpMobile: '/images/team-pendant-care-640w.webp',
        jpg: '/images/team-pendant-care.jpg',
        alt: 'Mojo Cleaning specialist polishing kitchen glass pendant lighting and fixtures',
      };
    case 'move-in-cleaning':
    case 'move-out-cleaning':
    case 'oven-and-refrigerator-cleaning':
    case 'home-organizing-and-decluttering':
      return {
        webpDesktop: '/images/team-cabinet-detail-900w.webp',
        webpMobile: '/images/team-cabinet-detail-640w.webp',
        jpg: '/images/team-cabinet-detail.jpg',
        alt: 'Mojo Cleaning specialist detailing interior kitchen cabinetry and shelving',
      };
    case 'post-construction-cleaning':
      return {
        webpDesktop: '/images/team-post-construction-900w.webp',
        webpMobile: '/images/team-post-construction-640w.webp',
        jpg: '/images/team-post-construction.jpg',
        alt: 'Mojo Cleaning specialist removing fine post-construction dust in a newly built home',
      };
    default:
      return {
        webpDesktop: '/images/team-living-room-900w.webp',
        webpMobile: '/images/team-living-room-640w.webp',
        jpg: '/images/team-living-room.jpg',
        alt: 'Mojo Cleaning specialists caring for a sunlit living room and open kitchen',
      };
  }
}

/* ==========================================================================
   1. UNIFIED STICKY MODERN HEADER (NO CHECKLIST LINK — CLEAN & MODERN)
   ========================================================================== */
interface MojoModernHeaderProps {
  currentPath: string;
  activeLocation: LocationEntity;
}

export const MojoModernHeader: React.FC<MojoModernHeaderProps> = ({
  currentPath,
  activeLocation,
}) => {
  const isRoot = currentPath === '/';
  const homeHref = isRoot ? '/' : getLocationHomePath(activeLocation.id);
  const servicesHref = getLocationServicesPath(activeLocation.id);
  const aboutHref = getLocationAboutPath(activeLocation.id);
  const contactHref = getLocationContactPath(activeLocation.id);
  const quoteHref = getLocationQuotePath(activeLocation.id);

  const isHomeActive = currentPath === '/' || currentPath === getLocationHomePath(activeLocation.id);
  const isServicesActive = currentPath.includes('/services/');
  const isLocationsActive = currentPath === '/locations/';
  const isAboutActive = currentPath === aboutHref;
  const isGuidesActive = currentPath.startsWith('/guides/');
  const isContactActive = currentPath === contactHref;

  const hasQuoteOnPage =
    currentPath === '/' ||
    currentPath === getLocationHomePath(activeLocation.id) ||
    currentPath.includes('/services/') ||
    currentPath === aboutHref ||
    currentPath === contactHref ||
    currentPath === quoteHref;

  return (
    <>
      <a href="#main-content" className="skip-to-content">
        Skip to main content
      </a>

      <header className="gg-header">
        <div className="gg-container gg-header-inner">
          <a
            href="/"
            className="gg-brand-link"
            aria-label="Mojo Cleaning — Huntsville & North Alabama House Cleaning Homepage"
          >
            <picture>
              <source srcSet={withSiteBasePath('/images/mojo-logo-300w.webp')} type="image/webp" />
              <img
                src={withSiteBasePath('/mojo-logo.png')}
                alt="Mojo Cleaning — House Cleaning in Huntsville, AL"
                width={144}
                height={72}
                className="gg-logo-img"
                decoding="async"
              />
            </picture>
          </a>

          <nav
            className="gg-desktop-nav"
            aria-label={`${activeLocation.name} Primary Navigation`}
          >
            <a
              href={homeHref}
              className={`gg-nav-link ${isHomeActive ? 'is-active' : ''}`}
              aria-current={isHomeActive ? 'page' : undefined}
            >
              Home
            </a>

            {/* Services Dropdown */}
            <div className="gg-dropdown" data-gg-dropdown="services">
              <button
                type="button"
                className={`gg-nav-link gg-dropdown-btn ${isServicesActive ? 'is-active' : ''}`}
                data-gg-dropdown-btn="services"
                aria-expanded="false"
                aria-haspopup="true"
                aria-controls="gg-services-menu"
              >
                <span>Services</span>
                <ChevronDownIcon size={14} className="gg-dropdown-chevron" />
              </button>

              <div
                id="gg-services-menu"
                className="gg-dropdown-panel"
                role="region"
                aria-label={`${activeLocation.city} Cleaning Services Menu`}
              >
                <div className="gg-dropdown-card">
                  {CORE_MODERN_SERVICE_TILES.map((svc) => (
                    <a
                      key={svc.id}
                      href={getLocationServiceDetailPath(activeLocation.id, svc.id)}
                      className="gg-dropdown-item"
                    >
                      <span className="gg-dropdown-icon">{getServiceIcon(svc.id, 18)}</span>
                      <span className="gg-dropdown-copy">
                        <strong>{svc.name}</strong>
                        <span>{svc.subtitle}</span>
                      </span>
                    </a>
                  ))}
                  <div className="gg-dropdown-footer">
                    <a href={servicesHref} className="gg-dropdown-all-link">
                      <span>View All {activeLocation.city} Services</span>
                      <ArrowRightIcon size={13} />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Locations Dropdown */}
            <div className="gg-dropdown" data-gg-dropdown="locations">
              <button
                type="button"
                className={`gg-nav-link gg-dropdown-btn ${isLocationsActive ? 'is-active' : ''}`}
                data-gg-dropdown-btn="locations"
                aria-expanded="false"
                aria-haspopup="true"
                aria-controls="gg-locations-menu"
              >
                <span>Locations</span>
                <ChevronDownIcon size={14} className="gg-dropdown-chevron" />
              </button>

              <div
                id="gg-locations-menu"
                className="gg-dropdown-panel gg-dropdown-panel-wide"
                role="region"
                aria-label="North Alabama Service Locations Menu"
              >
                <div className="gg-dropdown-card">
                  {DROPDOWN_PRIMARY_LOCATIONS.map((loc) => (
                    <a key={loc.href} href={loc.href} className="gg-dropdown-item">
                      <span className="gg-dropdown-icon">
                        <MapPinIcon size={18} />
                      </span>
                      <span className="gg-dropdown-copy">
                        <strong>{loc.name}</strong>
                        <span>{loc.sub}</span>
                      </span>
                    </a>
                  ))}
                  <div className="gg-dropdown-footer">
                    <a href="/locations/" className="gg-dropdown-all-link">
                      <span>View All North Alabama Locations</span>
                      <ArrowRightIcon size={13} />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <a
              href={aboutHref}
              className={`gg-nav-link ${isAboutActive ? 'is-active' : ''}`}
              aria-current={isAboutActive ? 'page' : undefined}
            >
              About
            </a>
            <a
              href="/guides/"
              className={`gg-nav-link ${isGuidesActive ? 'is-active' : ''}`}
              aria-current={isGuidesActive ? 'page' : undefined}
            >
              Guides
            </a>
            <a
              href={contactHref}
              className={`gg-nav-link ${isContactActive ? 'is-active' : ''}`}
              aria-current={isContactActive ? 'page' : undefined}
            >
              Contact
            </a>

            <div className="gg-header-ctas">
              <a href={hasQuoteOnPage ? '#quote' : quoteHref} className="gg-btn-coral">
                Get Quote
              </a>
              <a href={quoteHref} className="gg-btn-burgundy">
                <CalendarIcon size={16} />
                <span>Book Estimate</span>
              </a>
            </div>
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            id="ggMobileMenuBtn"
            type="button"
            className="gg-mobile-toggle"
            aria-label="Toggle navigation menu"
            aria-expanded="false"
            aria-controls="ggMobileMenu"
          >
            <MenuHamburgerIcon size={26} />
          </button>
        </div>

        {/* Mobile Menu Drawer */}
        <div id="ggMobileMenu" className="gg-mobile-menu" hidden>
          <div className="gg-container gg-mobile-menu-inner">
            <a href={homeHref} className="gg-mobile-link">
              Home
            </a>

            <div className="gg-mobile-accordion" data-gg-accordion="services">
              <button
                type="button"
                className="gg-mobile-accordion-btn"
                aria-expanded="false"
                aria-controls="gg-mobile-services-panel"
              >
                <span>Services</span>
                <ChevronDownIcon size={18} className="gg-mobile-acc-icon" />
              </button>
              <div id="gg-mobile-services-panel" className="gg-mobile-panel" hidden>
                {CORE_MODERN_SERVICE_TILES.map((svc) => (
                  <a
                    key={svc.id}
                    href={getLocationServiceDetailPath(activeLocation.id, svc.id)}
                    className="gg-mobile-sublink"
                  >
                    <span className="gg-mobile-subicon">{getServiceIcon(svc.id, 16)}</span>
                    <span>{svc.name}</span>
                  </a>
                ))}
                <a href={servicesHref} className="gg-mobile-all-link">
                  View All {activeLocation.city} Services →
                </a>
              </div>
            </div>

            <div className="gg-mobile-accordion" data-gg-accordion="locations">
              <button
                type="button"
                className="gg-mobile-accordion-btn"
                aria-expanded="false"
                aria-controls="gg-mobile-locations-panel"
              >
                <span>Locations</span>
                <ChevronDownIcon size={18} className="gg-mobile-acc-icon" />
              </button>
              <div id="gg-mobile-locations-panel" className="gg-mobile-panel" hidden>
                {DROPDOWN_PRIMARY_LOCATIONS.map((loc) => (
                  <a key={loc.href} href={loc.href} className="gg-mobile-sublink">
                    <span className="gg-mobile-subicon">
                      <MapPinIcon size={16} />
                    </span>
                    <span>{loc.name}</span>
                  </a>
                ))}
                <a href="/locations/" className="gg-mobile-all-link">
                  View All North Alabama Locations →
                </a>
              </div>
            </div>

            <a href={aboutHref} className="gg-mobile-link">
              About
            </a>
            <a href="/guides/" className="gg-mobile-link">
              Cleaning Guides
            </a>
            <a href={contactHref} className="gg-mobile-link">
              Contact
            </a>

            <div className="gg-mobile-cta-stack">
              <a href={hasQuoteOnPage ? '#quote' : quoteHref} className="gg-btn-coral gg-btn-block">
                Get Free Quote
              </a>
              <a href={quoteHref} className="gg-btn-burgundy gg-btn-block">
                <CalendarIcon size={17} />
                <span>Request Custom Estimate</span>
              </a>
            </div>
          </div>
        </div>
      </header>
    </>
  );
};

/* ==========================================================================
   2. REUSABLE HERO SEARCH BAR
   ========================================================================== */
export const MojoHeroSearchBar: React.FC<{ placeholder?: string }> = ({
  placeholder = 'Search Huntsville, Madison, Hampton Cove or city...',
}) => (
  <div className="gg-hero-search-wrap">
    <form
      id="heroSearchForm"
      className="gg-hero-search-form"
      role="search"
      aria-label="Search North Alabama cities, neighborhoods, or cleaning services"
    >
      <label htmlFor="heroCitySearch" className="sr-only">
        Search Huntsville neighborhoods, North Alabama cities, or cleaning services
      </label>
      <span className="gg-search-icon" aria-hidden="true">
        <SearchIcon size={22} />
      </span>
      <input
        type="text"
        id="heroCitySearch"
        className="gg-search-input"
        placeholder={placeholder}
        autoComplete="off"
      />
      <button type="submit" className="gg-search-submit">
        <span>Find</span>
        <ArrowRightIcon size={15} />
      </button>
    </form>
    <div
      id="heroSearchSuggestions"
      className="gg-search-suggestions"
      role="region"
      aria-label="Matching service areas and services"
      hidden
    />
  </div>
);

/* ==========================================================================
   3. REUSABLE DEEP BURGUNDY TRUST BAR
   ========================================================================== */
export const MojoTrustBar: React.FC<{ cityLabel: string }> = ({ cityLabel }) => (
  <section className="gg-trust-bar" aria-label="Mojo Cleaning Verified Standards">
    <div className="gg-container gg-trust-bar-inner">
      <span className="gg-trust-chip">
        <UserCheckIcon size={17} className="gg-trust-icon" />
        <span>Vetted Local {cityLabel} Pros</span>
      </span>
      <span className="gg-trust-chip">
        <ShieldCheckIcon size={17} className="gg-trust-icon" />
        <span>Insured &amp; Bonded</span>
      </span>
      <span className="gg-trust-chip">
        <MojoSparkle size={14} className="gg-trust-icon" />
        <span>Detailed Room-by-Room Care</span>
      </span>
      <span className="gg-trust-chip">
        <RotateBackIcon size={17} className="gg-trust-icon" />
        <span>48-Hour Happiness Guarantee</span>
      </span>
      <span className="gg-trust-chip">
        <CalendarIcon size={17} className="gg-trust-icon" />
        <span>All Supplies &amp; HEPA Included</span>
      </span>
    </div>
  </section>
);

/* ==========================================================================
   4. REUSABLE 4-COLUMN WHY TRUST MOJO SECTION
   ========================================================================== */
export const MojoWhyTrustGrid: React.FC<{
  cityLabel: string;
  subtitle?: string;
}> = ({ cityLabel, subtitle }) => (
  <section className="gg-section gg-bg-white" aria-labelledby="gg-trust-heading">
    <div className="gg-container">
      <div className="gg-section-header">
        <h2 id="gg-trust-heading" className="gg-h2">
          Why {cityLabel} Trusts Mojo Cleaning
        </h2>
        <p className="gg-section-sub">
          {subtitle ||
            `Dependable, detail-driven residential cleaning across ${cityLabel} backed by vetted local teams, thorough room standards, and our written 48-hour guarantee.`}
        </p>
      </div>

      <div className="gg-grid-4">
        <div className="gg-pillar-card">
          <div className="gg-pillar-icon">
            <UserCheckIcon size={28} />
          </div>
          <h3 className="gg-pillar-title">Vetted Local Pros</h3>
          <p className="gg-pillar-desc">
            Every cleaning specialist is background-checked, trained on Mojo’s residential
            standards, and treats your home with care.
          </p>
        </div>

        <div className="gg-pillar-card">
          <div className="gg-pillar-icon">
            <ShieldCheckIcon size={28} />
          </div>
          <h3 className="gg-pillar-title">Insured &amp; Bonded</h3>
          <p className="gg-pillar-desc">
            Full liability insurance and bonding on every residential appointment for complete
            protection of your home and belongings.
          </p>
        </div>

        <div className="gg-pillar-card">
          <div className="gg-pillar-icon">
            <LeafIcon size={28} />
          </div>
          <h3 className="gg-pillar-title">Eco-Friendly Options</h3>
          <p className="gg-pillar-desc">
            We bring all top-tier supplies and HEPA vacuums, with non-toxic, pet-safe products
            available upon request.
          </p>
        </div>

        <div className="gg-pillar-card">
          <div className="gg-pillar-icon">
            <RotateBackIcon size={28} />
          </div>
          <h3 className="gg-pillar-title">48-Hour Guarantee</h3>
          <p className="gg-pillar-desc">
            If any area is overlooked, let our team know within 48 hours and we return promptly to
            re-clean it free of charge.
          </p>
        </div>
      </div>
    </div>
  </section>
);

/* ==========================================================================
   5. REUSABLE 3-ROOM CLEANING STANDARD + GUARANTEE BANNER
   ========================================================================== */
export const MojoStandardRoomsSection: React.FC<{
  cityLabel: string;
  subtitle?: string;
  quoteHref?: string;
}> = ({ cityLabel, subtitle, quoteHref = '#quote' }) => (
  <section className="gg-section gg-bg-cream gg-border-y" aria-labelledby="gg-standard-heading">
    <div className="gg-container">
      <div className="gg-section-header">
        <span className="gg-eyebrow">Excellence In Every Detail</span>
        <h2 id="gg-standard-heading" className="gg-h2">
          The Mojo Cleaning Standard
        </h2>
        <p className="gg-section-sub">
          {subtitle ||
            `Our systematic room-by-room cleaning standard ensures nothing is missed across your ${cityLabel} home, using color-coded microfiber and HEPA-filtered equipment.`}
        </p>
      </div>

      <div className="gg-grid-3">
        <div className="gg-checklist-card">
          <div className="gg-market-icon">
            <FlameOvenIcon size={22} />
          </div>
          <h3 className="gg-market-title">Kitchen Sanitation</h3>
          <ul className="gg-check-list">
            <li>
              <CheckCircleIcon size={16} className="text-coral" />
              <span>Sanitize and polish all countertops &amp; full backsplashes</span>
            </li>
            <li>
              <CheckCircleIcon size={16} className="text-coral" />
              <span>Scrub &amp; shine sink, faucet, soap dish &amp; stovetop burners</span>
            </li>
            <li>
              <CheckCircleIcon size={16} className="text-coral" />
              <span>Clean inside &amp; outside microwave plus exterior appliances</span>
            </li>
            <li>
              <CheckCircleIcon size={16} className="text-coral" />
              <span>Degrease hood vent &amp; hand-wipe cabinet exteriors (Deep Clean)</span>
            </li>
            <li>
              <CheckCircleIcon size={16} className="text-coral" />
              <span>Inside fridge, inside oven &amp; pantry shelves (Move-In/Out)</span>
            </li>
            <li>
              <CheckCircleIcon size={16} className="text-coral" />
              <span>Sweep, HEPA vacuum &amp; damp-mop kitchen floors</span>
            </li>
          </ul>
        </div>

        <div className="gg-checklist-card">
          <div className="gg-market-icon">
            <BathIcon size={22} />
          </div>
          <h3 className="gg-market-title">Bathroom Disinfection</h3>
          <ul className="gg-check-list">
            <li>
              <CheckCircleIcon size={16} className="text-coral" />
              <span>Scrub &amp; sanitize shower enclosures, glass doors &amp; tubs</span>
            </li>
            <li>
              <CheckCircleIcon size={16} className="text-coral" />
              <span>Disinfect toilets thoroughly inside, outside &amp; around base</span>
            </li>
            <li>
              <CheckCircleIcon size={16} className="text-coral" />
              <span>Clean vanity countertops, sinks &amp; streak-free mirrors</span>
            </li>
            <li>
              <CheckCircleIcon size={16} className="text-coral" />
              <span>Scrub tile grout, baseboards &amp; door frames (Deep Clean)</span>
            </li>
            <li>
              <CheckCircleIcon size={16} className="text-coral" />
              <span>Inside vanities, drawers &amp; medicine cabinets (Move-In/Out)</span>
            </li>
            <li>
              <CheckCircleIcon size={16} className="text-coral" />
              <span>Empty wastebaskets &amp; sanitize mop bathroom tile floors</span>
            </li>
          </ul>
        </div>

        <div className="gg-checklist-card">
          <div className="gg-market-icon">
            <SofaIcon size={22} />
          </div>
          <h3 className="gg-market-title">Living &amp; Bedrooms</h3>
          <ul className="gg-check-list">
            <li>
              <CheckCircleIcon size={16} className="text-coral" />
              <span>Dust ceiling fans, light fixtures, lamps &amp; open shelving</span>
            </li>
            <li>
              <CheckCircleIcon size={16} className="text-coral" />
              <span>Sanitize light switches, door knobs &amp; window sills</span>
            </li>
            <li>
              <CheckCircleIcon size={16} className="text-coral" />
              <span>HEPA vacuuming of carpets, area rugs &amp; upholstery edges</span>
            </li>
            <li>
              <CheckCircleIcon size={16} className="text-coral" />
              <span>Make beds, straighten pillows &amp; fold living room throws</span>
            </li>
            <li>
              <CheckCircleIcon size={16} className="text-coral" />
              <span>Wet-wipe baseboards, closet shelves &amp; blinds (Deep/Move)</span>
            </li>
            <li>
              <CheckCircleIcon size={16} className="text-coral" />
              <span>Hardwood &amp; LVP floor sweeping and streak-free damp mopping</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Deep Burgundy Guarantee Banner */}
      <div className="gg-guarantee-banner">
        <div className="gg-guarantee-left">
          <div className="gg-guarantee-mascot-box">
            <MojoMascotFigure
              pose="checklist"
              animation="checklist-nod"
              size={58}
              alt="Mojo Cleaning Sparkle Mascot quality assurance seal"
            />
          </div>
          <div>
            <h3 className="gg-guarantee-title">
              Backed by the 48-Hour Mojo Happiness Guarantee
            </h3>
            <p className="gg-guarantee-desc">
              Every {cityLabel} clean is backed by our written 48-hour satisfaction promise. If
              anything is missed, contact us and we return to re-clean it free of charge.
            </p>
          </div>
        </div>
        <a href={quoteHref} className="gg-btn-coral gg-btn-lg-nowrap">
          <span>Request Free Quote</span>
          <ArrowRightIcon size={15} />
        </a>
      </div>
    </div>
  </section>
);

/* ==========================================================================
   6. REUSABLE 3-COLUMN VERIFIED REVIEWS SECTION
   ========================================================================== */
export const MojoReviewsSection: React.FC<{
  cityLabel: string;
  reviewsHref: string;
}> = ({ cityLabel, reviewsHref }) => (
  <section className="gg-section gg-bg-cream" aria-labelledby="gg-reviews-heading">
    <div className="gg-container">
      <div className="gg-section-header">
        <h2 id="gg-reviews-heading" className="gg-h2">
          What {cityLabel} &amp; Local Clients Say
        </h2>
        <div className="gg-stars gg-stars-center" role="img" aria-label="5 out of 5 stars">
          {[0, 1, 2, 3, 4].map((i) => (
            <StarIcon key={i} size={22} className="text-coral" />
          ))}
        </div>
        <p className="gg-reviews-meta">
          Published Verified Homeowner Testimonials •{' '}
          <a href={reviewsHref} className="gg-inline-coral-link">
            Read Client Reviews →
          </a>
        </p>
      </div>

      <div className="gg-grid-3">
        {VERIFIED_REVIEWS.map((rev) => (
          <article key={rev.id} className="gg-review-card">
            <div className="gg-stars" role="img" aria-label="5 out of 5 stars">
              {[0, 1, 2, 3, 4].map((i) => (
                <StarIcon key={i} size={16} className="text-coral" />
              ))}
            </div>
            <p className="gg-review-quote">“{rev.quote}”</p>
            <div className="gg-review-author">
              <strong>{rev.author}</strong>{' '}
              <span>
                · {rev.locationLabel} ({rev.serviceLabel})
              </span>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

/* ==========================================================================
   7. REUSABLE 2-COLUMN QUOTE FORM + BOLD GRADIENT CTA BANNER
   ========================================================================== */
interface MojoQuoteAndCtaBandProps {
  location: LocationEntity;
  quoteSubtitle?: string;
  ctaTitle?: string;
  ctaSubtitle?: string;
}

export const MojoQuoteAndCtaBand: React.FC<MojoQuoteAndCtaBandProps> = ({
  location,
  quoteSubtitle,
  ctaTitle,
  ctaSubtitle,
}) => {
  const quoteHref = getLocationQuotePath(location.id);

  return (
    <>
      <section id="quote" className="gg-quote-section" aria-labelledby="gg-quote-heading">
        <div className="gg-container gg-quote-wrap">
          <div className="gg-section-header">
            <h2 id="gg-quote-heading" className="gg-h2">
              Get Your <span className="gg-coral-text">Free Quote</span>
            </h2>
            <p className="gg-section-sub">
              {quoteSubtitle ||
                `Fast & professional house cleaning in ${location.name} • No obligation • Quick local response`}
            </p>
          </div>

          <div className="gg-quote-grid">
            {/* LEFT: Official Mojo GoHighLevel Lazy-Mount Form */}
            <div className="gg-quote-card">
              <div className="gg-quote-card-head">
                <h3 className="gg-quote-card-title">
                  <ClipboardStepIcon size={22} className="text-coral" />
                  <span>Request a Free Quote</span>
                </h3>
                <span className="gg-status-pill">Fast Local Response</span>
              </div>

              <div
                className="ghl-embed-container"
                data-ghl-lazy-mount="true"
                data-ghl-src={GHL_WIDGET_URL}
                data-ghl-script={GHL_EMBED_SCRIPT_URL}
                data-ghl-iframe-id={GHL_IFRAME_ID}
                data-ghl-form-id={GHL_FORM_ID}
                data-ghl-form-name={GHL_FORM_NAME}
                data-ghl-title={`Mojo Cleaning ${location.name} Quote Request Form`}
                style={{ minHeight: '640px', width: '100%', position: 'relative' }}
              >
                <div className="gg-ghl-placeholder">
                  <MojoMascotFigure
                    pose="welcome-open"
                    animation="celebrate-hop"
                    size={74}
                    alt={`Mojo Cleaning Mascot welcoming your ${location.city} quote request`}
                  />
                  <p className="gg-ghl-title">
                    Get Your Custom {location.city} Cleaning Estimate in Under 60 Seconds
                  </p>
                  <p className="gg-ghl-desc">
                    Share your bedroom/bathroom count and preferred cleaning service. No obligation
                    — our local team follows up promptly with transparent written pricing.
                  </p>
                  <button
                    type="button"
                    data-load-ghl-form="true"
                    className="gg-btn-coral gg-btn-lg"
                  >
                    <span>Open Interactive Quote Form</span>
                  </button>
                  <p className="gg-ghl-note">
                    Prefer to call or text now?{' '}
                    <a href={BUSINESS_INFO.phoneHref} className="gg-inline-coral-link">
                      {BUSINESS_INFO.phoneDisplay}
                    </a>
                  </p>
                </div>
              </div>
            </div>

            {/* RIGHT: Clean Contact Information Card + Mojo Guarantee Box */}
            <div className="gg-contact-stack">
              <div className="gg-contact-card">
                <h3 className="gg-contact-heading">Contact Information</h3>

                <div className="gg-contact-rows">
                  <div className="gg-contact-row">
                    <span className="gg-contact-circle gg-circle-sage">
                      <PhoneIcon size={20} />
                    </span>
                    <div>
                      <p className="gg-contact-label">Phone (Call or Text)</p>
                      <a href={BUSINESS_INFO.phoneHref} className="gg-contact-val">
                        {BUSINESS_INFO.phoneDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="gg-contact-row">
                    <span className="gg-contact-circle gg-circle-blush">
                      <MailIcon size={20} />
                    </span>
                    <div>
                      <p className="gg-contact-label">Email</p>
                      <a href={BUSINESS_INFO.emailHref} className="gg-contact-val gg-break-all">
                        {BUSINESS_INFO.email}
                      </a>
                    </div>
                  </div>

                  <div className="gg-contact-row">
                    <span className="gg-contact-circle gg-circle-lav">
                      <ClockCheckIcon size={20} />
                    </span>
                    <div>
                      <p className="gg-contact-label">Hours</p>
                      <p className="gg-contact-val">{BUSINESS_INFO.officeHours.weekdays}</p>
                      <p className="gg-contact-sub">{BUSINESS_INFO.officeHours.saturday}</p>
                    </div>
                  </div>

                  <div className="gg-contact-row">
                    <span className="gg-contact-circle gg-circle-cream">
                      <MapPinIcon size={20} />
                    </span>
                    <div>
                      <p className="gg-contact-label">Service Area</p>
                      <p className="gg-contact-val">{location.fullStateName} &amp; Surrounding Areas</p>
                      <p className="gg-contact-sub">
                        Mobile residential teams traveling straight to your home
                      </p>
                    </div>
                  </div>
                </div>

                <div className="gg-contact-card-footer">
                  <a href={quoteHref} className="gg-btn-burgundy gg-btn-block gg-btn-lg">
                    <CalendarIcon size={18} />
                    <span>Open {location.city} Quote Page</span>
                  </a>
                </div>
              </div>

              <div className="gg-guarantee-box">
                <div className="gg-guarantee-box-head">
                  <AwardIcon size={22} className="text-coral" />
                  <h3>48-Hour Mojo Guarantee</h3>
                </div>
                <p>
                  Fully insured, bonded, and background-checked local specialists serving{' '}
                  {location.name} and North Alabama with our written 48-hour re-clean promise.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bold Full-Width Gradient CTA Banner */}
      <section className="gg-cta-banner" aria-labelledby="gg-cta-heading">
        <div className="gg-container gg-cta-inner">
          <div className="gg-live-badge">
            <span className="gg-live-dot" aria-hidden="true" />
            <span>Serving {location.name} &amp; North Alabama Homes</span>
          </div>

          <h2 id="gg-cta-heading" className="gg-cta-title">
            {ctaTitle || `Ready for a Spotless ${location.city} Home?`}
          </h2>

          <p className="gg-cta-sub">
            {ctaSubtitle ||
              `Experience dependable, detail-driven house cleaning in ${location.fullStateName}. Request your custom estimate in under 60 seconds — no waiting, no contracts.`}
          </p>

          <div className="gg-cta-pills">
            <span className="gg-cta-pill">✓ Insured &amp; Bonded</span>
            <span className="gg-cta-pill">✓ Background-Checked Pros</span>
            <span className="gg-cta-pill">✓ 48-Hour Happiness Guarantee</span>
            <span className="gg-cta-pill">✓ Free Custom Quote</span>
          </div>

          <div className="gg-cta-buttons">
            <a href={quoteHref} className="gg-cta-btn-white">
              <CalendarIcon size={20} />
              <span>Book Free Estimate</span>
            </a>
            <a href={BUSINESS_INFO.phoneHref} className="gg-cta-btn-outline">
              <PhoneIcon size={20} />
              <span>Call {BUSINESS_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
};

/* ==========================================================================
   8. UNIFIED MODERN 4-COLUMN DARK FOOTER (NO CHECKLIST LINK)
   ========================================================================== */
export const MojoModernFooter: React.FC<{ activeLocation: LocationEntity }> = ({
  activeLocation,
}) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="gg-footer" aria-labelledby="gg-footer-heading">
      <div className="gg-container">
        <h2 id="gg-footer-heading" className="sr-only">
          Mojo Cleaning — {activeLocation.fullStateName} Footer Navigation
        </h2>

        <div className="gg-footer-grid">
          {/* Col 1: Brand */}
          <div className="gg-footer-brand">
            <a href="/" className="gg-footer-logo-plaque" aria-label="Mojo Cleaning Homepage">
              <picture>
                <source
                  srcSet={withSiteBasePath('/images/mojo-logo-300w.webp')}
                  type="image/webp"
                />
                <img
                  src={withSiteBasePath('/mojo-logo.png')}
                  alt="Mojo Cleaning Logo"
                  width={144}
                  height={72}
                  loading="lazy"
                  decoding="async"
                />
              </picture>
            </a>
            <p className="gg-footer-desc">
              Thoughtful, detail-driven residential cleaning across{' '}
              {activeLocation.fullStateName} and North Alabama. Vetted local pros, 100% insured
              &amp; bonded.
            </p>
            <div className="gg-footer-icon-row">
              <a
                href={BUSINESS_INFO.phoneHref}
                aria-label={`Call Mojo Cleaning at ${BUSINESS_INFO.phoneDisplay}`}
                className="gg-footer-icon-tile"
              >
                <PhoneIcon size={18} />
              </a>
              <a
                href={BUSINESS_INFO.emailHref}
                aria-label={`Email Mojo Cleaning at ${BUSINESS_INFO.email}`}
                className="gg-footer-icon-tile"
              >
                <MailIcon size={18} />
              </a>
              <a
                href={BUSINESS_INFO.googleMaps.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="View Huntsville Service Area on Google Maps"
                className="gg-footer-icon-tile"
              >
                <MapPinIcon size={18} />
              </a>
            </div>
          </div>

          {/* Col 2: Services */}
          <div>
            <h3 className="gg-footer-col-title">
              <span className="gg-footer-accent-bar" aria-hidden="true" />
              <span>Services</span>
            </h3>
            <ul className="gg-footer-list">
              {CORE_MODERN_SERVICE_TILES.slice(0, 7).map((svc) => (
                <li key={svc.id}>
                  <a
                    href={getLocationServiceDetailPath(activeLocation.id, svc.id)}
                    className="gg-footer-link"
                  >
                    <span className="gg-footer-dot" aria-hidden="true" />
                    <span>{svc.name}</span>
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={getLocationServicesPath(activeLocation.id)}
                  className="gg-footer-link gg-footer-link-accent"
                >
                  <span className="gg-footer-dot" aria-hidden="true" />
                  <span>All {activeLocation.city} Services →</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: North Alabama Markets */}
          <div>
            <h3 className="gg-footer-col-title">
              <span className="gg-footer-accent-bar" aria-hidden="true" />
              <span>North Alabama</span>
            </h3>
            <ul className="gg-footer-list">
              {DROPDOWN_PRIMARY_LOCATIONS.map((loc) => (
                <li key={loc.href}>
                  <a href={loc.href} className="gg-footer-link">
                    <span className="gg-footer-dot" aria-hidden="true" />
                    <span>{loc.name}</span>
                  </a>
                </li>
              ))}
              <li>
                <a href="/locations/" className="gg-footer-link gg-footer-link-accent">
                  <span className="gg-footer-dot" aria-hidden="true" />
                  <span>All Service Areas →</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Contact & Quick Links */}
          <div>
            <h3 className="gg-footer-col-title">
              <span className="gg-footer-accent-bar" aria-hidden="true" />
              <span>Contact</span>
            </h3>

            <a href={BUSINESS_INFO.phoneHref} className="gg-footer-phone-box">
              <span className="gg-footer-icon-tile">
                <PhoneIcon size={18} />
              </span>
              <div>
                <span className="gg-footer-mini-label">Call or Text</span>
                <strong>{BUSINESS_INFO.phoneDisplay}</strong>
              </div>
            </a>

            <p className="gg-footer-mini-label" style={{ marginTop: '1.25rem' }}>
              Quick Links
            </p>
            <ul className="gg-footer-quick-list">
              <li>
                <a href={getLocationAboutPath(activeLocation.id)}>About Us</a>
              </li>
              <li>
                <a href={getLocationReviewsPath(activeLocation.id)}>Client Reviews</a>
              </li>
              <li>
                <a href={getLocationFaqsPath(activeLocation.id)}>FAQs</a>
              </li>
              <li>
                <a href="/guides/">Cleaning Guides</a>
              </li>
              <li>
                <a href={getLocationContactPath(activeLocation.id)}>Contact Us</a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="gg-footer-bottom">
          <p>
            &copy; {currentYear} {BUSINESS_INFO.legalName}. All rights reserved.
          </p>
          <div className="gg-footer-legal">
            <a href="/privacy-policy/">Privacy Policy</a>
            <span aria-hidden="true">·</span>
            <a href="/terms/">Terms and Conditions</a>
            <span aria-hidden="true">·</span>
            <a href="#top">Back to Top ↑</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
