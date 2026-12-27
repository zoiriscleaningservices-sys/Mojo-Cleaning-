import React, { useMemo, useState } from 'react';
import { BUSINESS_INFO } from '../config/business';
import type { LocationEntity, ServiceId } from '../data/entities';
import { getLocationChecklistPath, getLocationServiceDetailPath } from '../utils/location-routing';
import {
  ArrowRightIcon,
  CheckCircleIcon,
  ClockCheckIcon,
  MojoSparkle,
  PhoneIcon,
  ShieldCheckIcon,
} from './Icons';

type HomeSizeId = 'compact' | 'standard' | 'large' | 'estate';
type FrequencyId = 'one-time' | 'weekly' | 'biweekly' | 'monthly';

interface HomeSizeOption {
  id: HomeSizeId;
  label: string;
  detail: string;
  baseHours: number;
}

const HOME_SIZES: HomeSizeOption[] = [
  { id: 'compact', label: '1–2 Bed / 1–2 Bath', detail: 'Under 1,400 sq ft • Apt, Condo or Cottage', baseHours: 1.75 },
  { id: 'standard', label: '3 Bed / 2 Bath', detail: '1,400–2,200 sq ft • Family Ranch or Townhome', baseHours: 2.5 },
  { id: 'large', label: '4 Bed / 2.5–3 Bath', detail: '2,200–3,200 sq ft • Multi-Level Home', baseHours: 3.25 },
  { id: 'estate', label: '5+ Bed / 3.5+ Bath', detail: '3,200+ sq ft • Custom Estate', baseHours: 4.25 },
];

interface TierOption {
  id: ServiceId;
  label: string;
  checkpoints: string;
  multiplier: number;
  summary: string;
  highlights: string[];
}

const SERVICE_TIERS: TierOption[] = [
  {
    id: 'recurring-residential-cleaning',
    label: 'Recurring Home & Maid Service',
    checkpoints: '37-Point Standard',
    multiplier: 1.0,
    summary: 'Routine kitchen, bathroom, bedroom & living area upkeep with zero contracts.',
    highlights: [
      'Sanitized countertops, sinks, toilets, tubs & glass showers',
      'HEPA vacuuming & streak-free damp microfiber floor mopping',
      'High/low dusting, mirrors, stovetop & microwave inside/out',
    ],
  },
  {
    id: 'deep-house-cleaning',
    label: 'One-Time / Deep House Cleaning',
    checkpoints: '47-Point Deep Reset',
    multiplier: 1.45,
    summary: 'Intensive top-to-bottom refresh ideal for first-time visits, guests, or spring cleaning.',
    highlights: [
      'All 37 routine tasks plus hand-wiped baseboards & interior doors',
      'Exterior kitchen & bathroom cabinet fronts, handles & hood vent',
      'Window sills, ceiling fan blades & detailed bathroom grout scrubbing',
    ],
  },
  {
    id: 'move-out-cleaning',
    label: 'Move-In / Move-Out Cleaning',
    checkpoints: '56-Point Vacant Home',
    multiplier: 1.85,
    summary: 'Complete empty-home sanitization for closings, rentals & Redstone PCS turnovers.',
    highlights: [
      'Inside all kitchen cabinets, drawers, pantries & bedroom closets',
      'Inside oven & inside refrigerator/freezer included automatically',
      'Wet-wiped window blinds, baseboards & itemized landlord receipt',
    ],
  },
  {
    id: 'post-construction-cleaning',
    label: 'Post-Construction / Renovation',
    checkpoints: 'HEPA Multi-Pass Detail',
    multiplier: 1.95,
    summary: 'Specialized dry-to-wet HEPA drywall dust removal for new builds and remodels.',
    highlights: [
      'Multi-pass HEPA extraction from cabinet hinges, vents & floor seams',
      'Scratch-safe glass, stone, fixture & stainless detailing',
      'Removes chalky sheetrock & sawdust haze before unpacking',
    ],
  },
];

const FREQUENCIES: { id: FrequencyId; label: string; note: string }[] = [
  { id: 'biweekly', label: 'Biweekly (Most Popular)', note: 'Best value & lowest buildup between visits' },
  { id: 'weekly', label: 'Weekly', note: 'Ideal for active families, pets & entertaining' },
  { id: 'monthly', label: 'Monthly', note: 'Thorough monthly professional home reset' },
  { id: 'one-time', label: 'One-Time Visit', note: 'No recurring commitment required' },
];

interface ScopeEstimatorWidgetProps {
  location: LocationEntity;
  isRegionalRoot?: boolean;
}

export const ScopeEstimatorWidget: React.FC<ScopeEstimatorWidgetProps> = ({
  location,
  isRegionalRoot = false,
}) => {
  const [sizeId, setSizeId] = useState<HomeSizeId>('standard');
  const [tierId, setTierId] = useState<ServiceId>('deep-house-cleaning');
  const [freqId, setFreqId] = useState<FrequencyId>('biweekly');

  const estimate = useMemo(() => {
    const size = HOME_SIZES.find((s) => s.id === sizeId) || HOME_SIZES[1];
    const tier = SERVICE_TIERS.find((t) => t.id === tierId) || SERVICE_TIERS[1];
    const freq = FREQUENCIES.find((f) => f.id === freqId) || FREQUENCIES[0];

    const rawHours = size.baseHours * tier.multiplier;
    const minHours = Math.max(1.5, Math.round(rawHours * 2) / 2);
    const maxHours = Math.round((minHours + (tier.multiplier > 1.4 ? 1.5 : 1.0)) * 2) / 2;
    const crewLabel =
      size.id === 'estate' || tier.multiplier >= 1.8
        ? '2–3 Insured Specialists'
        : '2 Insured Specialists';

    return { size, tier, freq, minHours, maxHours, crewLabel };
  }, [sizeId, tierId, freqId]);

  const detailHref = getLocationServiceDetailPath(location.id, estimate.tier.id);
  const checklistHref = getLocationChecklistPath(location.id);
  const areaLabel = isRegionalRoot ? 'Huntsville & North Alabama' : location.name;

  return (
    <section
      id="estimate-calculator"
      data-scope-estimator="true"
      data-location-slug={location.slug}
      className="editorial-section scope-estimator-section"
      aria-labelledby="scope-estimator-heading"
    >
      <div className="container">
        <div className="section-header-split">
          <div>
            <div className="section-eyebrow">
              <MojoSparkle className="text-coral" size={14} />
              <span>Interactive Cleaning Scope &amp; Estimate Planner</span>
            </div>
            <h2 id="scope-estimator-heading" className="section-title">
              Build your custom {areaLabel} house cleaning plan in 15 seconds.
            </h2>
          </div>
          <p className="section-subtitle">
            Select your home size, service type, and preferred frequency to preview your checklist
            scope and estimated crew window—then grab your exact custom quote below.
          </p>
        </div>

        <div className="scope-estimator-grid">
          <div className="scope-estimator-controls">
            <div className="estimator-step-block">
              <h3 className="estimator-step-label">1. Select Your Home Size</h3>
              <div className="estimator-options-grid">
                {HOME_SIZES.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    data-est-size={item.id}
                    className={`estimator-option-btn ${sizeId === item.id ? 'is-selected' : ''}`}
                    aria-pressed={sizeId === item.id}
                    onClick={() => setSizeId(item.id)}
                  >
                    <strong>{item.label}</strong>
                    <span>{item.detail}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="estimator-step-block">
              <h3 className="estimator-step-label">2. Choose Cleaning Service Type</h3>
              <div className="estimator-options-grid">
                {SERVICE_TIERS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    data-est-tier={item.id}
                    className={`estimator-option-btn ${tierId === item.id ? 'is-selected' : ''}`}
                    aria-pressed={tierId === item.id}
                    onClick={() => setTierId(item.id)}
                  >
                    <strong>{item.label}</strong>
                    <span>{item.checkpoints}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="estimator-step-block">
              <h3 className="estimator-step-label">3. Preferred Frequency</h3>
              <div className="estimator-freq-row">
                {FREQUENCIES.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    data-est-freq={item.id}
                    className={`estimator-freq-pill ${freqId === item.id ? 'is-selected' : ''}`}
                    aria-pressed={freqId === item.id}
                    onClick={() => setFreqId(item.id)}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <aside className="scope-estimator-summary" aria-live="polite">
            <div className="estimator-summary-badge">
              <MojoSparkle size={13} className="text-coral" />
              <span>Recommended {areaLabel} Scope</span>
            </div>

            <h3 className="estimator-summary-title" data-est-out="title">{estimate.tier.label}</h3>
            <p className="estimator-summary-desc" data-est-out="desc">{estimate.tier.summary}</p>

            <dl className="estimator-summary-metrics">
              <div>
                <dt>Checklist Standard</dt>
                <dd data-est-out="checkpoints">{estimate.tier.checkpoints}</dd>
              </div>
              <div>
                <dt>Estimated Crew &amp; Time</dt>
                <dd data-est-out="crew">
                  {estimate.crewLabel} • ~{estimate.minHours}–{estimate.maxHours} hrs
                </dd>
              </div>
              <div>
                <dt>Home Profile</dt>
                <dd data-est-out="size">{estimate.size.label}</dd>
              </div>
              <div>
                <dt>Cadence</dt>
                <dd data-est-out="freq">
                  {estimate.freq.label} ({estimate.freq.note})
                </dd>
              </div>
            </dl>

            <ul className="estimator-summary-list" data-est-out="highlights">
              {estimate.tier.highlights.map((hl) => (
                <li key={hl}>
                  <CheckCircleIcon size={15} className="text-coral" />
                  <span>{hl}</span>
                </li>
              ))}
            </ul>

            <div className="estimator-summary-assurances">
              <span>
                <ShieldCheckIcon size={14} className="text-coral" /> All Supplies &amp; HEPA Included
              </span>
              <span>
                <ClockCheckIcon size={14} className="text-coral" /> 48-Hour Guarantee
              </span>
            </div>

            <div className="estimator-summary-actions">
              <a href="#quote" className="btn btn-primary btn-lg btn-full">
                <span>Get Exact Quote for This Plan</span>
                <ArrowRightIcon size={16} />
              </a>
              <div className="estimator-summary-secondary-links">
                <a href={detailHref} data-est-out="detail-link" className="inline-editorial-link">
                  View full service scope →
                </a>
                <a href={checklistHref} className="inline-editorial-link">
                  56-point checklist →
                </a>
                <a href={BUSINESS_INFO.phoneHref} className="inline-editorial-link">
                  <PhoneIcon size={13} /> {BUSINESS_INFO.phoneDisplay}
                </a>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};
