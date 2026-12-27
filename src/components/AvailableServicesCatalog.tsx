import React from 'react';
import type { ServiceItem } from '../config/business';
import type { LocationEntity, ServiceId } from '../data/entities';
import { withSiteBasePath } from '../data/page-registry';
import {
  getLocationQuotePath,
  getLocationServiceDetailPath,
} from '../utils/location-routing';
import { ArrowRightIcon, CheckCircleIcon, MojoSparkle } from './Icons';
import { SectionMascotBanner } from './MojoMascot';
import { mapServiceIdToLegacyId } from './QuoteForm';

export interface ShowcaseResidentialService {
  id: string;
  number: string;
  name: string;
  shortName: string;
  badge: string;
  checklistLabel: string;
  summary: string;
  highlights: string[];
  linkedServiceId: ServiceId;
  image: {
    src: string;
    webp: string;
    webpMobile?: string;
    alt: string;
    objectPosition: string;
  };
}

export const AVAILABLE_RESIDENTIAL_SERVICES: ShowcaseResidentialService[] = [
  {
    id: 'recurring-residential-cleaning',
    number: '01',
    name: 'Recurring Residential Cleaning',
    shortName: 'Recurring Cleaning',
    badge: 'Most Popular • Weekly, Bi-Weekly & Monthly',
    checklistLabel: '37-Point Maintenance',
    summary:
      'Consistent weekly, bi-weekly, or monthly home cleaning that keeps kitchens, bathrooms, bedrooms, and floors spotless year-round.',
    highlights: [
      '37-point kitchen, bathroom, bedroom & living area checklist',
      'All supplies, microfiber cloths & HEPA vacuums provided',
      'Flexible scheduling with zero long-term contracts',
    ],
    linkedServiceId: 'recurring-residential-cleaning',
    image: {
      src: '/images/team-living-room.jpg',
      webp: '/images/team-living-room.webp',
      webpMobile: '/images/team-living-room-640w.webp',
      alt: 'Two Mojo Cleaning specialists vacuuming the living room and sanitizing the kitchen island',
      objectPosition: 'center 58%',
    },
  },
  {
    id: 'deep-house-cleaning',
    number: '02',
    name: 'Deep House Cleaning',
    shortName: 'Deep Cleaning',
    badge: '47-Point Intensive Reset',
    checklistLabel: '47-Point Deep Detail',
    summary:
      'Top-to-bottom hand detailing for homes needing extra care on baseboards, doors, cabinet exteriors, light fixtures, and tile grout.',
    highlights: [
      'Hand-wiped baseboards, doors, frames, sills & switch plates',
      'Kitchen & bath cabinet exteriors and range hood degreasing',
      'Intensive shower glass, track & bathroom tile grout scrubbing',
    ],
    linkedServiceId: 'deep-house-cleaning',
    image: {
      src: '/images/team-pendant-care.jpg',
      webp: '/images/team-pendant-care.webp',
      webpMobile: '/images/team-pendant-care-640w.webp',
      alt: 'Mojo Cleaning specialist hand-polishing glass kitchen pendant light fixtures',
      objectPosition: 'center 42%',
    },
  },
  {
    id: 'move-in-cleaning',
    number: '03',
    name: 'Move-In House Cleaning',
    shortName: 'Move-In Cleaning',
    badge: 'New Home Sanitization',
    checklistLabel: '56-Point Empty Home',
    summary:
      'Complete vacant-home sanitization before your moving truck unloads so you unpack dishes and linens straight onto spotless shelves.',
    highlights: [
      'Inside all kitchen cabinets, drawers, pantry & vanity shelves',
      'Full interior cleaning of the oven, refrigerator & freezer',
      'Closet shelving, wet-wiped window blinds, baseboards & floors',
    ],
    linkedServiceId: 'move-in-cleaning',
    image: {
      src: '/images/team-cabinet-detail.jpg',
      webp: '/images/team-cabinet-detail.webp',
      webpMobile: '/images/team-cabinet-detail-640w.webp',
      alt: 'Mojo Cleaning specialist detailing inside lower kitchen cabinets with protective gloves',
      objectPosition: 'center 72%',
    },
  },
  {
    id: 'move-out-cleaning',
    number: '04',
    name: 'Move-Out & Turnover Cleaning',
    shortName: 'Move-Out Cleaning',
    badge: 'Lease-End & Closing Ready',
    checklistLabel: '56-Point Turnover',
    summary:
      'Inspection-ready empty-home turnover cleaning for tenants, home sellers, landlords, and property managers.',
    highlights: [
      'All 56 checklist points including inside oven, fridge & cabinets',
      'Itemized completion receipt for landlords & closing walk-throughs',
      'Protected by our 48-Hour Happiness Guarantee',
    ],
    linkedServiceId: 'move-out-cleaning',
    image: {
      src: '/images/team-living-room.jpg',
      webp: '/images/team-living-room.webp',
      webpMobile: '/images/team-living-room-640w.webp',
      alt: 'Mojo Cleaning specialists sanitizing kitchen surfaces and floors for a move-out turnover',
      objectPosition: 'center 34%',
    },
  },
  {
    id: 'post-construction-cleaning',
    number: '05',
    name: 'Post-Construction Cleaning',
    shortName: 'Post-Construction',
    badge: 'After-Build & Remodel Care',
    checklistLabel: 'HEPA Dust Protocol',
    summary:
      'Multi-pass HEPA dust extraction and surface detailing after kitchen/bath renovations, room additions, or new home builds.',
    highlights: [
      'High-reach dusting of overhead panels, fans, vents & lighting',
      'Removes fine drywall and sawdust haze from trim & cabinetry',
      'Scratch-free glass, stone countertop & multi-pass floor care',
    ],
    linkedServiceId: 'post-construction-cleaning',
    image: {
      src: '/images/team-post-construction.jpg',
      webp: '/images/team-post-construction.webp',
      webpMobile: '/images/team-post-construction-640w.webp',
      alt: 'Mojo Cleaning specialist using a high-reach duster to remove post-construction dust',
      objectPosition: 'center 45%',
    },
  },
  {
    id: 'one-time-house-cleaning',
    number: '06',
    name: 'One-Time House Cleaning',
    shortName: 'One-Time Cleaning',
    badge: 'Single-Visit Home Refresh',
    checklistLabel: '37- to 47-Point Reset',
    summary:
      'A thorough single-visit house cleaning with zero recurring commitment—ideal before guests arrive, after travel, or whenever life gets busy.',
    highlights: [
      'Choice of 37-point Standard or 47-point Deep single-visit reset',
      'Sanitized kitchens, baths, bedrooms & whole-home HEPA floor care',
      'Zero long-term contracts, backed by our 48-Hour Guarantee',
    ],
    linkedServiceId: 'one-time-house-cleaning',
    image: {
      src: '/images/team-pendant-care.jpg',
      webp: '/images/team-pendant-care.webp',
      webpMobile: '/images/team-pendant-care-640w.webp',
      alt: 'Mojo Cleaning specialist hand-polishing kitchen fixtures during a one-time home clean',
      objectPosition: 'center 52%',
    },
  },
  {
    id: 'apartment-and-condo-cleaning',
    number: '07',
    name: 'Apartment & Condo Cleaning',
    shortName: 'Apartment & Condo',
    badge: 'Single & Multi-Level Units',
    checklistLabel: 'Custom Unit Scope',
    summary:
      'Professional residential cleaning sized for apartments, condominiums, lofts, and townhomes—from routine upkeep to lease-end turnovers.',
    highlights: [
      'Tailored to studio, 1-bed, 2-bed, and 3+ bedroom floor plans',
      'Quiet, respectful HEPA equipment for shared-entry buildings',
      'Available for recurring care, deep cleans, or 56-point move-outs',
    ],
    linkedServiceId: 'apartment-and-condo-cleaning',
    image: {
      src: '/images/team-living-room.jpg',
      webp: '/images/team-living-room.webp',
      webpMobile: '/images/team-living-room-640w.webp',
      alt: 'Mojo Cleaning specialists vacuuming and detailing an open-concept residence',
      objectPosition: 'center 68%',
    },
  },
  {
    id: 'airbnb-and-vacation-rental-cleaning',
    number: '08',
    name: 'Airbnb & Vacation Rental Cleaning',
    shortName: 'Airbnb Turnover',
    badge: 'Short-Term & Corporate Rentals',
    checklistLabel: 'Hospitality Turnover',
    summary:
      'Guest-ready turnover cleaning for Airbnb, Vrbo, and furnished corporate rentals—combining sanitization, fresh linen staging, and restock alerts.',
    highlights: [
      'Full kitchen, bath & bedroom sanitization between checkouts',
      'Fresh bed-linen remaking, towel staging & forgotten-item sweeps',
      'Prompt host alerts for visible wear or low guest consumables',
    ],
    linkedServiceId: 'airbnb-and-vacation-rental-cleaning',
    image: {
      src: '/images/team-living-room.jpg',
      webp: '/images/team-living-room.webp',
      webpMobile: '/images/team-living-room-640w.webp',
      alt: 'Guest-ready living room and open kitchen staged after a short-term rental turnover',
      objectPosition: 'center 42%',
    },
  },
  {
    id: 'oven-and-refrigerator-cleaning',
    number: '09',
    name: 'Inside Oven & Refrigerator Cleaning',
    shortName: 'Oven & Fridge',
    badge: 'Deep Interior Appliance Add-On',
    checklistLabel: 'Interior Kitchen Care',
    summary:
      'Targeted interior oven degreasing and hygienic refrigerator/freezer sanitization—racks, glass doors, crisper bins, shelves, and rubber gaskets.',
    highlights: [
      'Non-scratch oven rack, wall & interior glass degreasing',
      'Removable fridge shelves, drawers & door seals washed cleanly',
      'Easily paired with any Recurring, One-Time, Deep, or Holiday visit',
    ],
    linkedServiceId: 'oven-and-refrigerator-cleaning',
    image: {
      src: '/images/team-cabinet-detail.jpg',
      webp: '/images/team-cabinet-detail.webp',
      webpMobile: '/images/team-cabinet-detail-640w.webp',
      alt: 'Mojo Cleaning specialist sanitizing interior kitchen cabinetry and appliance zones',
      objectPosition: 'center 68%',
    },
  },
  {
    id: 'interior-window-and-blind-cleaning',
    number: '10',
    name: 'Interior Window & Blind Cleaning',
    shortName: 'Windows & Blinds',
    badge: 'Glass, Sills, Tracks & Shutters',
    checklistLabel: 'Streak-Free Light',
    summary:
      'Crystal-clear accessible interior window glass, sliding patio doors, sills, tracks, faux-wood blinds, and wood plantation shutters.',
    highlights: [
      'Streak-free interior panes, patio sliders, sills & tracks',
      'Slat-by-slat dusting or damp microfiber care for blinds & shutters',
      'Ideal after North Alabama spring pollen peaks & before photos',
    ],
    linkedServiceId: 'interior-window-and-blind-cleaning',
    image: {
      src: '/images/team-pendant-care.jpg',
      webp: '/images/team-pendant-care.webp',
      webpMobile: '/images/team-pendant-care-640w.webp',
      alt: 'Mojo Cleaning specialist polishing bright interior glass and window-lit kitchen finishes',
      objectPosition: 'center 35%',
    },
  },
  {
    id: 'laundry-and-linen-cleaning',
    number: '11',
    name: 'Laundry & Linen Change Service',
    shortName: 'Laundry & Linens',
    badge: 'In-Home Wash, Fold & Bed Reset',
    checklistLabel: 'Fresh Beds & Fold',
    summary:
      'In-home bed stripping, crisp fresh linen changes, towel staging, and on-site washer/dryer cycling and folding using your preferred detergent.',
    highlights: [
      'Stripping used sheets and remaking beds crisply with clean linens',
      'On-site machine cycling & neat folding during your home clean',
      'Uses your family’s own detergent for sensitive skin & babies',
    ],
    linkedServiceId: 'laundry-and-linen-cleaning',
    image: {
      src: '/images/team-living-room.jpg',
      webp: '/images/team-living-room.webp',
      webpMobile: '/images/team-living-room-640w.webp',
      alt: 'Fresh, serene home interior maintained with Mojo Cleaning laundry and linen care',
      objectPosition: 'center 50%',
    },
  },
  {
    id: 'home-organizing-and-decluttering',
    number: '12',
    name: 'Home Organizing & Decluttering',
    shortName: 'Home Organizing',
    badge: 'Pantries, Closets & Playrooms',
    checklistLabel: 'Clean & Sort Zones',
    summary:
      'Judgment-free sorting and clean-as-we-go shelf sanitizing for pantries, kitchens, closets, playrooms, mudrooms, and post-move unpacking.',
    highlights: [
      'Every cleared shelf & drawer is wiped before items are arranged',
      'Homeowner-approved keep/donate piles—zero surprise tossing',
      'Works cleanly with your existing bins, baskets & closets',
    ],
    linkedServiceId: 'home-organizing-and-decluttering',
    image: {
      src: '/images/team-cabinet-detail.jpg',
      webp: '/images/team-cabinet-detail.webp',
      webpMobile: '/images/team-cabinet-detail-640w.webp',
      alt: 'Mojo Cleaning specialist wiping and resetting kitchen cabinet shelving during organizing',
      objectPosition: 'center 52%',
    },
  },
  {
    id: 'holiday-and-event-cleaning',
    number: '13',
    name: 'Holiday & Party Cleaning',
    shortName: 'Holiday & Party',
    badge: 'Before & After Gathering Resets',
    checklistLabel: 'Guest-Ready Care',
    summary:
      'Focused pre-holiday, pre-party, and after-event residential cleaning for Thanksgiving, Christmas, graduations, showers, and family gatherings.',
    highlights: [
      'Guest-facing foyers, dining rooms, kitchen islands & powder rooms',
      'Optional next-weekday post-party kitchen, bath & floor recovery',
      'Zero recurring contract required; pair with oven/fridge add-ons',
    ],
    linkedServiceId: 'holiday-and-event-cleaning',
    image: {
      src: '/images/team-post-construction.jpg',
      webp: '/images/team-post-construction.webp',
      webpMobile: '/images/team-post-construction-640w.webp',
      alt: 'Mojo Cleaning specialist detailing overhead vents and bright surfaces for holiday hosting',
      objectPosition: 'center 38%',
    },
  },
];

interface AvailableServicesCatalogProps {
  location: LocationEntity;
  onSelectServiceId?: (id: ServiceItem['id']) => void;
}

export const AvailableServicesCatalog: React.FC<AvailableServicesCatalogProps> = ({
  location,
  onSelectServiceId,
}) => {
  const quoteHref = getLocationQuotePath(location.id);

  return (
    <>
      <SectionMascotBanner
        pose="action"
        animation="step-bounce"
        kicker={`Mojo Sparkle Mascot • ${location.name} Service Guide`}
        headline={`Welcome! Choose the residential cleaning tier that fits your ${location.city} home.`}
        description={`Our insured ${location.city} specialists arrive with every spray, microfiber system, and HEPA vacuum needed—whether you want recurring maintenance, a 47-point deep clean, or a 56-point move-in/move-out turnover.`}
        ctaLabel={`Request ${location.city} Quote`}
        ctaHref={quoteHref}
      />

      <div className="available-services-modern-grid">
        {AVAILABLE_RESIDENTIAL_SERVICES.map((service) => {
          const serviceDetailHref = getLocationServiceDetailPath(
            location.id,
            service.linkedServiceId
          );
          const serviceQuoteHref = quoteHref;

          return (
            <article key={service.id} className="modern-service-card">
              <a
                href={serviceDetailHref}
                className="modern-service-media"
                tabIndex={-1}
                aria-hidden="true"
              >
                <picture>
                  <source
                    srcSet={withSiteBasePath(service.image.webpMobile || service.image.webp)}
                    type="image/webp"
                  />
                  <img
                    src={withSiteBasePath(service.image.src)}
                    alt={`${service.name} in ${location.name} — ${service.image.alt}`}
                    width={640}
                    height={853}
                    loading="lazy"
                    decoding="async"
                    className="modern-service-img"
                    style={{ objectPosition: service.image.objectPosition }}
                  />
                </picture>
                <div className="modern-service-badges">
                  <span className="modern-service-num">{service.number}</span>
                  <span className="modern-service-scope-pill">{service.checklistLabel}</span>
                </div>
              </a>

              <div className="modern-service-body">
                <div className="modern-service-eyebrow">
                  <MojoSparkle className="text-coral" size={12} />
                  <span>{service.badge}</span>
                </div>

                <h3 className="modern-service-title">
                  <a href={serviceDetailHref}>
                    {service.name} in {location.city}
                  </a>
                </h3>

                <p className="modern-service-summary">{service.summary}</p>

                <ul className="modern-service-list">
                  {service.highlights.map((item) => (
                    <li key={item}>
                      <CheckCircleIcon size={15} className="text-coral" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="modern-service-footer">
                  <a
                    href={serviceDetailHref}
                    aria-label={`View details for ${service.name} in ${location.city}`}
                    className="btn btn-primary btn-sm"
                  >
                    <span>View Details</span>
                    <ArrowRightIcon size={14} />
                  </a>
                  <a
                    href={serviceQuoteHref}
                    aria-label={`Request quote for ${service.name} in ${location.city}`}
                    className="btn btn-outline-dark btn-sm"
                    onClick={() =>
                      onSelectServiceId?.(mapServiceIdToLegacyId(service.linkedServiceId))
                    }
                  >
                    <span>Request Quote</span>
                  </a>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </>
  );
};
