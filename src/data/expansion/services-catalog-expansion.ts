/**
 * EXPANSION SERVICE ENTITIES (8 CLIENT-CONFIRMED RESIDENTIAL SERVICES — 2026-12-19)
 * 1. One-Time House Cleaning (one-time-house-cleaning)
 * 2. Apartment & Condo Cleaning (apartment-and-condo-cleaning)
 * 3. Airbnb & Vacation Rental Turnover Cleaning (airbnb-and-vacation-rental-cleaning)
 * 4. Inside Oven & Refrigerator Cleaning (oven-and-refrigerator-cleaning)
 * 5. Interior Window & Blind Cleaning (interior-window-and-blind-cleaning)
 * 6. Laundry & Linen Change Service (laundry-and-linen-cleaning)
 * 7. Home Organizing & Decluttering (home-organizing-and-decluttering)
 * 8. Holiday & Party Cleaning (holiday-and-event-cleaning)
 */

import type { LocationId, ServiceEntity } from '../entities';

const ALL_LOCATIONS: LocationId[] = [
  'huntsville-al',
  'madison-al',
  'hampton-cove-al',
  'owens-cross-roads-al',
  'athens-al',
  'harvest-al',
  'hazel-green-al',
  'meridianville-al',
  'toney-al',
  'new-market-al',
  'brownsboro-al',
  'gurley-al',
  'triana-al',
  'decatur-al',
  'moores-mill-al',
];

export const EXPANSION_SERVICES_DATA: ServiceEntity[] = [
  {
    id: 'one-time-house-cleaning',
    slug: 'one-time-house-cleaning',
    urlPath: '/huntsville-al/services/one-time-house-cleaning/',
    name: 'One-Time House Cleaning',
    shortName: 'One-Time Cleaning',
    checklistPointsLabel: '37- to 47-Point Single-Visit Reset',
    categoryLabel: 'Single-Visit Residential Care',
    badge: 'Zero Recurring Commitment',
    tagline: 'A thorough single-visit reset whenever life gets busy.',
    shortDescription:
      'Standalone one-time house cleaning with zero ongoing contract—ideal before houseguests arrive, after busy work sprints, or whenever your home needs a fresh baseline.',
    longDescription: [
      'You do not need an ongoing subscription to enjoy a professionally cleaned home. Mojo Cleaning’s One-Time House Cleaning delivers our complete room-by-room residential standard in a single appointment with zero recurring obligation.',
      'Depending on how recently your home was last detailed, you can book a 37-point Standard Reset for well-maintained homes or step up to our 47-point Deep Detail Reset that adds hand-wiped baseboards, cabinet exteriors, doors, and deeper bathroom descaling.',
      'Our insured, background-checked two-specialist teams arrive fully equipped with commercial HEPA vacuums, clean color-coded microfiber cloths, and surface-safe cleaners—with non-toxic eco-friendly solutions available on request.',
    ],
    idealFor: [
      'Homeowners wanting a single thorough reset without signing up for recurring visits',
      'Busy households catching up after travel, work deadlines, or family recovery',
      'Hosts welcoming out-of-town visitors or preparing for a weekend gathering',
      'Families testing our quality and checklist discipline before choosing a recurring cadence',
    ],
    scopeByRoom: [
      {
        roomName: 'Kitchen Single-Visit Reset',
        includedItems: [
          'Sanitize countertops, backsplash, kitchen island, table, and chairs',
          'Clean inside and outside of microwave, degrease stovetop and burners',
          'Polish exterior of refrigerator, oven, dishwasher, and range hood',
          'Scrub kitchen sink and faucet, empty trash, vacuum and damp-mop floors',
        ],
      },
      {
        roomName: 'Bathrooms Sanitization',
        includedItems: [
          'Scrub and disinfect showers, tubs, tile surrounds, glass doors, and toilets',
          'Sanitize vanity countertops, sinks, chrome/brass fixtures, and mirrors',
          'Dust vents, towel bars, light fixtures, and scrub/mop bathroom floors',
        ],
      },
      {
        roomName: 'Bedrooms & Living Spaces',
        includedItems: [
          'Remove cobwebs, dust furniture, ceiling fan blades, window sills, and ledges',
          'Make beds neatly (and change linens if fresh sheets are left out)',
          'HEPA-vacuum carpets, rugs, and stairs; damp-mop hardwood, LVP, and tile',
        ],
      },
    ],
    includedHighlights: [
      'No long-term contract or recurring subscription required',
      'Choice of 37-point Standard Reset or 47-point Deep Detail Reset',
      'All commercial HEPA vacuums, microfiber cloths, and supplies included',
      'Backed by our 48-Hour Happiness Guarantee',
    ],
    excludedOrConfirmationItems: [
      'Inside oven, inside refrigerator, interior window blinds, and laundry/linen folding are available as customizable add-ons',
      'Heavy post-construction drywall dust or vacant lease-end turnovers are scoped under our Post-Construction or Move-Out tiers',
      'Exterior high windows, biohazard cleanup, or carpet steam extraction are excluded',
    ],
    benefits: [
      {
        title: 'Total Flexibility',
        description: 'Book once whenever you need help—zero cancellation fees or recurring commitments.',
      },
      {
        title: 'Custom Room Focus',
        description: 'Prioritize kitchens, master baths, or living areas and skip unused guest rooms.',
      },
      {
        title: '48-Hour Guarantee',
        description: 'Spot a missed checklist detail within 48 hours and we return to re-clean it free.',
      },
    ],
    preparationTips: [
      'Pick up loose clothing, mail, and toys from floors and counters so our team maximizes active sanitizing time.',
      'Tell us in your quote request if you want to pair your visit with inside-oven, inside-fridge, or baseboard detailing.',
      'Share smart-lock, keypad, or pet notes ahead of arrival.',
    ],
    howItWorks: [
      {
        stepNumber: '01',
        title: 'Tell Us Your Home Size & Goals',
        description: 'Share your bedroom/bathroom count and whether you want a 37-point or 47-point single visit.',
      },
      {
        stepNumber: '02',
        title: 'Confirm Your Written Estimate',
        description: 'Receive a clear upfront quote with zero hidden supply charges and pick your date.',
      },
      {
        stepNumber: '03',
        title: 'Walk Into a Freshly Reset Home',
        description: 'Enjoy spotless rooms backed by our 48-Hour Happiness Guarantee.',
      },
    ],
    cadenceOptions: ['Single One-Time Visit', 'Occasional As-Needed Resets'],
    relatedServiceIds: [
      'deep-house-cleaning',
      'recurring-residential-cleaning',
      'holiday-and-event-cleaning',
      'oven-and-refrigerator-cleaning',
    ],
    availableLocationIds: ALL_LOCATIONS,
    heroImage: {
      src: '/images/team-living-room.jpg',
      webp: '/images/team-living-room.webp',
      webpMobile: '/images/team-living-room-640w.webp',
      alt: 'Two Mojo Cleaning specialists completing a one-time residential living room and kitchen clean',
      width: 1280,
      height: 714,
      caption: 'Thorough single-visit house cleaning with zero recurring obligation.',
    },
    secondaryImage: {
      src: '/images/team-pendant-care.jpg',
      webp: '/images/team-pendant-care.webp',
      webpMobile: '/images/team-pendant-care-640w.webp',
      alt: 'Mojo Cleaning specialist polishing kitchen lighting during a one-time home refresh',
      width: 960,
      height: 1280,
      caption: 'Every surface detailed carefully on a single scheduled visit.',
    },
    quoteFormValue: 'One-Time Cleaning',
    ghlMetaValue: 'One-Time House Cleaning',
    faqs: [
      {
        id: 'faq-onetime-1',
        question: 'Can I book a one-time house cleaning without signing up for recurring visits?',
        answer:
          'Yes! Mojo Cleaning gladly handles standalone one-time appointments with zero obligation to schedule ongoing visits.',
        category: 'service',
        serviceId: 'one-time-house-cleaning',
        publicationStatus: 'published',
      },
      {
        id: 'faq-onetime-2',
        question: 'Should my one-time visit be a Standard 37-Point Clean or a 47-Point Deep Clean?',
        answer:
          'If your home has been professionally cleaned within the last 30 days, a 37-point Standard Reset works great. If baseboards, cabinet fronts, or shower tracks need extra attention, choose the 47-point Deep Clean.',
        category: 'service',
        serviceId: 'one-time-house-cleaning',
        publicationStatus: 'published',
      },
      {
        id: 'faq-onetime-3',
        question: 'Can I add inside-oven, inside-refrigerator, or blind cleaning to a one-time appointment?',
        answer:
          'Yes—just note any specialty add-ons in your quote request so we allocate the proper time and bring dedicated tools.',
        category: 'service',
        serviceId: 'one-time-house-cleaning',
        publicationStatus: 'published',
      },
    ],
    seo: {
      title: 'One-Time House Cleaning Service | Mojo Cleaning',
      metaDescription:
        'Book a thorough one-time house cleaning with zero contracts. 37- or 47-point checklist, insured teams, supplies included & 48-hr guarantee.',
      canonicalPath: '/huntsville-al/services/one-time-house-cleaning/',
      primaryIntent: 'Book a standalone one-time house cleaning without a recurring contract',
      primaryQuery: 'one time house cleaning service',
      secondaryQueries: ['single house cleaning visit', 'one off maid service'],
    },
    publicationStatus: 'published',
  },
  {
    id: 'apartment-and-condo-cleaning',
    slug: 'apartment-and-condo-cleaning',
    urlPath: '/huntsville-al/services/apartment-and-condo-cleaning/',
    name: 'Apartment & Condo Cleaning',
    shortName: 'Apartment & Condo',
    checklistPointsLabel: 'Custom Unit & Multi-Level Scope',
    categoryLabel: 'Apartment, Condo & Townhome Care',
    badge: '1–3+ Bedroom Floor Plans',
    tagline: 'Quiet, thorough care sized right for apartment and condo living.',
    shortDescription:
      'Tailored residential cleaning for apartments, condominiums, urban lofts, and townhomes—available as recurring upkeep, one-time deep resets, or lease-end turnovers.',
    longDescription: [
      'Compact floor plans show dust, kitchen cooking film, and bathroom water spots far faster than sprawling houses—and shared-entry apartment and condo buildings require punctual, quiet, respectful crews.',
      'Mojo Cleaning’s Apartment & Condo Cleaning scales our documented 37-point Recurring, 47-point Deep, and 56-point Move-Out checklists directly to 1-bedroom, 2-bedroom, and 3-bedroom apartments, lofts, and multi-story townhomes.',
      'We bring compact commercial HEPA vacuums, clean color-coded microfiber cloths, and residue-free floor cleaners suited for LVP, engineered hardwood, sealed concrete, and tile—coordinating seamlessly with building fobs, elevator access, or smart locks.',
    ],
    idealFor: [
      'Busy professionals living in apartments, lofts, condos, or multi-level townhomes',
      'Renters preparing for lease-end apartment walkthroughs with itemized cleaning receipts',
      'Pet owners in compact units needing reliable HEPA fur and dander control',
      'Residents who want contract-free biweekly or monthly condo maintenance',
    ],
    scopeByRoom: [
      {
        roomName: 'Compact & Open-Concept Kitchens',
        includedItems: [
          'Sanitize quartz/granite counters, island bars, backsplashes, and sinks',
          'Clean inside and outside of microwave, stovetop, hood, and stainless exteriors',
          'Wipe cabinet fronts and kitchen baseboards during Deep or Move-Out visits',
        ],
      },
      {
        roomName: 'Bathrooms & Laundry Alcoves',
        includedItems: [
          'Scrub glass showers, tubs, tile surrounds, vanities, mirrors, and toilets',
          'Wipe stacked washer/dryer exteriors and closet/laundry shelving',
          'Sanitize switches, door hardware, and damp-mop tile floors',
        ],
      },
      {
        roomName: 'Bedrooms, Living & Balcony Doors',
        includedItems: [
          'Dust furniture, ceiling fans, window ledges, and interior patio-door glass',
          'Make beds (change linens when fresh sheets are left out)',
          'HEPA-vacuum carpets, rugs, and townhome staircases; damp-mop LVP/hardwood',
        ],
      },
    ],
    includedHighlights: [
      'Right-sized written quotes for studios, 1–3+ bed apartments, condos, and townhomes',
      'Smooth coordination for building parking, concierge desks, and smart locks',
      'Quiet commercial HEPA vacuums and optional non-toxic, pet-safe solutions',
      'Itemized digital receipts available for apartment lease-end turnovers',
    ],
    excludedOrConfirmationItems: [
      'Exterior high-rise balcony glass or exterior building hallways are excluded',
      'Occupied apartment cleans require personal items cleared from counters and floors; lease-end Move-Out cleans require vacant units with active utilities',
      'Final security deposit decisions remain solely with the landlord or property manager',
    ],
    benefits: [
      {
        title: 'Right-Sized Pricing',
        description: 'Custom written estimates scaled to your unit’s actual bedrooms, baths, and square footage.',
      },
      {
        title: 'Building-Friendly Teams',
        description: 'Insured, uniformed specialists respectful of elevators, neighbors, and parking rules.',
      },
      {
        title: 'Lease-End Ready',
        description: '56-point empty-unit cleanings cover inside ovens, fridges, cabinets, and blinds.',
      },
    ],
    preparationTips: [
      'Share visitor-parking instructions, gate codes, or key-fob pickup notes when requesting your quote.',
      'For lease-end Move-Out apartment cleans, make sure all furniture is removed and power/water remain active.',
      'Let us know if you work remotely in your unit so we can clean around your meeting schedule.',
    ],
    howItWorks: [
      {
        stepNumber: '01',
        title: 'Share Your Unit Size & Access',
        description: 'Let us know bedroom/bathroom count, service tier, and building entry notes.',
      },
      {
        stepNumber: '02',
        title: 'Approve Your Transparent Quote',
        description: 'Pick a weekday or Saturday-by-appointment window with zero long-term contracts.',
      },
      {
        stepNumber: '03',
        title: 'Enjoy a Spotless Unit',
        description: 'Return to crisp floors, gleaming baths, and our 48-Hour Happiness Guarantee.',
      },
    ],
    cadenceOptions: ['Bi-Weekly / Monthly Unit Care', 'One-Time Deep Reset', 'Lease-End 56-Point Move-Out'],
    relatedServiceIds: [
      'move-out-cleaning',
      'one-time-house-cleaning',
      'recurring-residential-cleaning',
      'oven-and-refrigerator-cleaning',
    ],
    availableLocationIds: ALL_LOCATIONS,
    heroImage: {
      src: '/images/team-living-room.jpg',
      webp: '/images/team-living-room.webp',
      webpMobile: '/images/team-living-room-640w.webp',
      alt: 'Mojo Cleaning specialists vacuuming and sanitizing a modern open-concept apartment living room',
      width: 1280,
      height: 714,
      caption: 'Right-sized residential care for apartments, condos, lofts, and townhomes.',
    },
    secondaryImage: {
      src: '/images/team-cabinet-detail.jpg',
      webp: '/images/team-cabinet-detail.webp',
      webpMobile: '/images/team-cabinet-detail-640w.webp',
      alt: 'Mojo Cleaning specialist detailing inside kitchen cabinetry for a condo turnover',
      width: 960,
      height: 1280,
      caption: 'Inspection-ready cabinet and appliance care for apartment and condo residents.',
    },
    quoteFormValue: 'Apartment & Condo Cleaning',
    ghlMetaValue: 'Apartment & Condo Cleaning',
    faqs: [
      {
        id: 'faq-apt-1',
        question: 'How do you handle building access, elevators, or parking for apartment cleanings?',
        answer:
          'Just note visitor-parking areas, call-box codes, or leasing-office key pickup when booking—we store access notes confidentially for smooth arrivals.',
        category: 'service',
        serviceId: 'apartment-and-condo-cleaning',
        publicationStatus: 'published',
      },
      {
        id: 'faq-apt-2',
        question: 'Do you provide receipts for apartment complex move-out checklists?',
        answer:
          'Yes. Every 56-point Move-Out apartment cleaning includes an itemized digital receipt detailing interior oven, refrigerator, cabinet, closet, and blind cleaning.',
        category: 'service',
        serviceId: 'apartment-and-condo-cleaning',
        publicationStatus: 'published',
      },
      {
        id: 'faq-apt-3',
        question: 'Can you clean my apartment while I work from home?',
        answer:
          'Absolutely. Tell our specialists which room you are using for calls and we will clean the kitchen, bath, and other spaces first before quietly finishing your workspace.',
        category: 'service',
        serviceId: 'apartment-and-condo-cleaning',
        publicationStatus: 'published',
      },
    ],
    seo: {
      title: 'Apartment & Condo Cleaning Service | Mojo Cleaning',
      metaDescription:
        'Insured apartment, condo & townhome cleaning for recurring upkeep, deep resets & lease-end move-outs. Supplies included & 48-hr guarantee.',
      canonicalPath: '/huntsville-al/services/apartment-and-condo-cleaning/',
      primaryIntent: 'Hire an apartment, condo, or townhome residential cleaning service',
      primaryQuery: 'apartment and condo cleaning service',
      secondaryQueries: ['apartment move out cleaning', 'condo maid service'],
    },
    publicationStatus: 'published',
  },
  {
    id: 'airbnb-and-vacation-rental-cleaning',
    slug: 'airbnb-and-vacation-rental-cleaning',
    urlPath: '/huntsville-al/services/airbnb-and-vacation-rental-cleaning/',
    name: 'Airbnb & Vacation Rental Cleaning',
    shortName: 'Airbnb Turnover',
    checklistPointsLabel: 'Hospitality Turnover & Linen Reset',
    categoryLabel: 'Short-Term Rental Turnovers',
    badge: 'Guest-Ready Turnover Standard',
    tagline: 'Five-star cleanliness between every guest checkout and check-in.',
    shortDescription:
      'Reliable short-term rental, Airbnb, Vrbo, and furnished corporate-housing turnover cleaning—including sanitization, linen changes, staging checks, and damage/supply alerts.',
    longDescription: [
      'For short-term rental and furnished corporate-housing hosts, a single stray hair in a shower, coffee ring on a nightstand, or smudged microwave can cost a review. Mojo Cleaning’s Airbnb & Vacation Rental Cleaning is engineered for repeatable, hospitality-grade guest readiness.',
      'Between guest checkouts and incoming arrivals, our insured two-specialist teams execute our full kitchen, bathroom, bedroom, and living-area sanitization checklist—stripping and remaking beds with host-provided fresh linens, resetting towels, emptying all bins, and checking under beds and inside refrigerators for forgotten items.',
      'We coordinate turnover windows Monday through Friday and Saturdays by appointment, send quick photo or text alerts if we notice low guest consumables or property damage, and protect every scheduled clean with our 48-Hour Happiness Guarantee.',
    ],
    idealFor: [
      'Airbnb and Vrbo hosts managing single-family cottages, downtown lofts, or lake/mountain retreats',
      'Furnished corporate-housing and mid-term rental owners serving relocating engineers or medical travelers',
      'Out-of-area hosts needing a dependable, insured local turnover partner with smart-lock access',
      'Hosts scheduling quarterly 47-point Deep Cleans between peak booking seasons',
    ],
    scopeByRoom: [
      {
        roomName: 'Guest Kitchen & Coffee Bar Reset',
        includedItems: [
          'Sanitize countertops, dining table, coffee bar, microwave inside/out, and stovetop',
          'Check inside refrigerator, freezer, cabinets, and dishwasher for leftover food or unwashed items',
          'Polish stainless appliances, replace trash liners, and damp-mop kitchen flooring',
        ],
      },
      {
        roomName: 'Hospitality Bathroom Detailing',
        includedItems: [
          'Disinfect showers, tubs, glass doors, toilets, vanities, mirrors, and chrome/brass hardware',
          'Strict hair-check across drains, tiles, mats, and floor corners',
          'Fold and stage host-provided clean bath towels and check paper/soap restock levels',
        ],
      },
      {
        roomName: 'Bedrooms, Linens & Guest Staging',
        includedItems: [
          'Strip used sheets and remake beds crisply with host-provided fresh linen sets',
          'Check closets, drawers, and under beds for forgotten guest belongings',
          'Dust decor, fans, and sills; HEPA-vacuum rugs/stairs and damp-mop all hard floors',
        ],
      },
    ],
    includedHighlights: [
      'Hospitality-level sanitization across kitchen, baths, bedrooms, and living areas',
      'Bed stripping & fresh linen staging using host-provided backup sets (on-site laundry add-on available)',
      'Forgotten-item check and prompt text notification of visible damage or low supplies',
      'Insured, background-checked local teams comfortable with smart locks and host lockboxes',
    ],
    excludedOrConfirmationItems: [
      'Host must supply clean backup linens, towels, and guest consumables (soap, paper goods, coffee) on-site unless laundry cycle add-on is pre-arranged',
      'Same-day Sunday checkouts or emergency after-hours calls require advance confirmation outside regular Mon–Fri (Sat by appt) hours',
      'Heavy trash haul-away, outdoor lawn care, or hot-tub chemical servicing are excluded',
    ],
    benefits: [
      {
        title: 'Guest-Ready Presentation',
        description: 'Crisp beds, hair-free baths, spotless coffee bars, and streak-free mirrors every turnover.',
      },
      {
        title: 'Eyes on Your Property',
        description: 'We promptly flag leftover guest items, low paper stock, or noticeable wear after checkout.',
      },
      {
        title: 'Seasonal Deep Reset Pairing',
        description: 'Easily schedule quarterly 47-point Deep Cleans to keep blinds, baseboards, and grout fresh.',
      },
    ],
    preparationTips: [
      'Keep at least two full backup sets of clean bed linens and bath towels in an owner’s closet so turnovers stay fast.',
      'Share checkout/check-in timing, smart-lock codes, and any staging photo preferences when requesting a quote.',
      'Let us know if you want on-site washer/dryer cycling included for linens during the visit.',
    ],
    howItWorks: [
      {
        stepNumber: '01',
        title: 'Share Property Layout & Turnover Cadence',
        description: 'Tell us bed/bath count, linen setup, and typical checkout-to-check-in windows.',
      },
      {
        stepNumber: '02',
        title: 'Build Your Host Turnover Checklist',
        description: 'We confirm your custom per-turnover quote and staging details.',
      },
      {
        stepNumber: '03',
        title: 'Repeatable Guest-Ready Turnovers',
        description: 'Our vetted crew sanitizes, stages linens, and alerts you as soon as the property is ready.',
      },
    ],
    cadenceOptions: ['Recurring Per-Checkout Turnovers', 'Mid-Term Furnished Reset', 'Seasonal Deep Refresh'],
    relatedServiceIds: [
      'laundry-and-linen-cleaning',
      'deep-house-cleaning',
      'apartment-and-condo-cleaning',
      'oven-and-refrigerator-cleaning',
    ],
    availableLocationIds: ALL_LOCATIONS,
    heroImage: {
      src: '/images/team-living-room.jpg',
      webp: '/images/team-living-room.webp',
      webpMobile: '/images/team-living-room-640w.webp',
      alt: 'Freshly staged short-term rental living room and kitchen after a Mojo Cleaning turnover',
      width: 1280,
      height: 714,
      caption: 'Hospitality-standard Airbnb, Vrbo, and corporate-housing turnovers.',
    },
    secondaryImage: {
      src: '/images/team-pendant-care.jpg',
      webp: '/images/team-pendant-care.webp',
      webpMobile: '/images/team-pendant-care-640w.webp',
      alt: 'Mojo Cleaning specialist polishing kitchen lighting fixtures for guest check-in readiness',
      width: 960,
      height: 1280,
      caption: 'Attention to lighting, glass, and bath details that earn strong guest reviews.',
    },
    quoteFormValue: 'Airbnb & Vacation Rental Cleaning',
    ghlMetaValue: 'Airbnb / Vacation Rental Turnover Cleaning',
    faqs: [
      {
        id: 'faq-airbnb-1',
        question: 'Do you change bed linens and stage towels during an Airbnb turnover?',
        answer:
          'Yes! When clean backup sheet and towel sets are stocked in an owner’s closet, we strip used linens, remake every bed crisply, stage fresh towels, and can start an on-site laundry cycle if arranged.',
        category: 'service',
        serviceId: 'airbnb-and-vacation-rental-cleaning',
        publicationStatus: 'published',
      },
      {
        id: 'faq-airbnb-2',
        question: 'Will you let me know if guests leave items behind or damage something?',
        answer:
          'Yes. Our team inspects drawers, closets, refrigerators, and under beds during every turnover and sends you a prompt alert if we spot forgotten items, visible damage, or low supplies.',
        category: 'service',
        serviceId: 'airbnb-and-vacation-rental-cleaning',
        publicationStatus: 'published',
      },
      {
        id: 'faq-airbnb-3',
        question: 'Can you schedule Saturday turnovers for weekend checkouts?',
        answer:
          'Yes—we operate Monday through Friday (8:00 AM – 6:00 PM) and schedule Saturdays by advance appointment. Share your booking calendar needs when requesting your host quote.',
        category: 'service',
        serviceId: 'airbnb-and-vacation-rental-cleaning',
        publicationStatus: 'published',
      },
    ],
    seo: {
      title: 'Airbnb & Vacation Rental Cleaning | Mojo Cleaning',
      metaDescription:
        'Reliable Airbnb, Vrbo & corporate-rental turnover cleaning. Guest-ready sanitization, linen changes, restock alerts & 48-hr guarantee.',
      canonicalPath: '/huntsville-al/services/airbnb-and-vacation-rental-cleaning/',
      primaryIntent: 'Hire a reliable Airbnb or short-term vacation rental turnover cleaning team',
      primaryQuery: 'airbnb cleaning service',
      secondaryQueries: ['vacation rental turnover cleaning', 'short term rental cleaners'],
    },
    publicationStatus: 'published',
  },
  {
    id: 'oven-and-refrigerator-cleaning',
    slug: 'oven-and-refrigerator-cleaning',
    urlPath: '/huntsville-al/services/oven-and-refrigerator-cleaning/',
    name: 'Inside Oven & Refrigerator Cleaning',
    shortName: 'Oven & Fridge Cleaning',
    checklistPointsLabel: 'Deep Interior Appliance Detailing',
    categoryLabel: 'Specialty Kitchen Appliance Care',
    badge: 'Add-On or Kitchen Detail Focus',
    tagline: 'Baked-on grease and sticky fridge shelves—handled cleanly for you.',
    shortDescription:
      'Thorough interior oven degreasing and interior refrigerator/freezer sanitization—racks, glass doors, crisper bins, shelving, and door gaskets—booked alongside any residential visit.',
    longDescription: [
      'Cleaning baked-on oven spills and sticky refrigerator produce bins is the kitchen chore almost every homeowner puts off. Harsh aerosol oven fumes and abrasive steel wool can also damage enamel interiors, glass doors, and stainless finishes.',
      'Mojo Cleaning’s Inside Oven & Refrigerator Cleaning targets the toughest interior kitchen zones methodically: soaking and scrubbing oven racks, degreasing oven walls, bottom pans, and inner glass windows, and wiping down every refrigerator shelf, door bin, crisper drawer, and rubber gasket.',
      'While interior oven and refrigerator detailing are built automatically into our 56-point Move-In and Move-Out cleans, homeowners can book this specialty service as an add-on to any Recurring, One-Time, or Deep House Cleaning—especially ahead of Thanksgiving, holiday baking, or seasonal kitchen resets.',
    ],
    idealFor: [
      'Homeowners prepping kitchens before Thanksgiving, holiday cooking, or dinner parties',
      'Busy families whose refrigerator shelves, crisper drawers, and door seals need a hygienic reset',
      'Recurring cleaning clients adding periodic interior appliance detailing every few months',
      'Renters or sellers needing spotless oven and fridge interiors for walkthroughs',
    ],
    scopeByRoom: [
      {
        roomName: 'Interior Oven Detailing',
        includedItems: [
          'Remove and hand-scrub removable oven racks to lift baked-on residue',
          'Degrease interior oven cavity walls, floor, broiler drawer (where accessible), and interior glass window',
          'Wipe door gasket edge, control knobs, and polish exterior stainless or enamel door',
        ],
      },
      {
        roomName: 'Interior Refrigerator & Freezer Sanitization',
        includedItems: [
          'Remove and wash removable glass shelves, door bins, and crisper drawers',
          'Sanitize interior walls, ceiling, ice/water dispenser trays, and rubber door seals',
          'Wipe down accessible freezer shelves and polish exterior doors and handles',
        ],
      },
    ],
    includedHighlights: [
      'Non-scratch degreasing safe for enamel ovens, glass doors, and stainless finishes',
      'Removable fridge shelves, crisper drawers, and rubber door gaskets hand-washed and dried',
      'Easily paired with any Recurring, One-Time, Deep, or Holiday cleaning visit',
      'Automatically included inside our 56-point Move-In and Move-Out cleans',
    ],
    excludedOrConfirmationItems: [
      'For occupied refrigerators, please clear expired items or let us know if shelves are stocked so we can work neatly section by section',
      'For safety, ovens must be turned off and fully cooled before arrival (avoid running self-clean right before our visit)',
      'Heavy appliance pulling/disconnecting gas or water lines and mechanical repairs are excluded',
    ],
    benefits: [
      {
        title: 'Smoke-Free Baking',
        description: 'Removing carbonized spills prevents burnt odors every time you preheat the oven.',
      },
      {
        title: 'Hygienic Food Storage',
        description: 'Eliminating spills in crisper drawers and door seals keeps produce and groceries fresher.',
      },
      {
        title: 'Zero Harsh Aerosol Fumes',
        description: 'Surface-safe degreasers and warm microfiber care protect kitchen air quality and finishes.',
      },
    ],
    preparationTips: [
      'Ensure the oven is completely cool before our crew arrives; do not run the self-clean cycle the same morning.',
      'For the most thorough refrigerator clean, discard expired food beforehand and leave space on a counter while we wash shelves.',
      'Let us know if you have a double wall oven, beverage fridge, or garage freezer to include in your quote.',
    ],
    howItWorks: [
      {
        stepNumber: '01',
        title: 'Select Appliances & Service Pairing',
        description: 'Tell us whether you need single/double oven, fridge/freezer, or both alongside your home clean.',
      },
      {
        stepNumber: '02',
        title: 'Confirm Your Written Estimate',
        description: 'We include exact appliance detailing time in your quote—no surprise day-of fees.',
      },
      {
        stepNumber: '03',
        title: 'Cook & Store With Confidence',
        description: 'Enjoy grease-free oven glass and sanitized fridge shelves backed by our 48-Hour Guarantee.',
      },
    ],
    cadenceOptions: ['Add-On to Recurring or Deep Clean', 'Pre-Holiday Kitchen Detail', 'Included in 56-Point Move-In/Out'],
    relatedServiceIds: [
      'deep-house-cleaning',
      'holiday-and-event-cleaning',
      'move-out-cleaning',
      'one-time-house-cleaning',
    ],
    availableLocationIds: ALL_LOCATIONS,
    heroImage: {
      src: '/images/team-cabinet-detail.jpg',
      webp: '/images/team-cabinet-detail.webp',
      webpMobile: '/images/team-cabinet-detail-640w.webp',
      alt: 'Mojo Cleaning specialist detailing interior kitchen cabinetry and appliance zones with gloves',
      width: 1280,
      height: 714,
      caption: 'Deep interior degreasing for ovens and hygienic sanitization for refrigerators.',
    },
    secondaryImage: {
      src: '/images/team-post-construction.jpg',
      webp: '/images/team-post-construction.webp',
      webpMobile: '/images/team-post-construction-640w.webp',
      alt: 'Polishing stainless steel kitchen refrigerator and cabinetry during a Mojo Cleaning visit',
      width: 960,
      height: 1280,
      caption: 'Clean shelves, gaskets, racks, and streak-free exterior stainless finishes.',
    },
    quoteFormValue: 'Inside Oven & Refrigerator Cleaning',
    ghlMetaValue: 'Inside Oven & Refrigerator Cleaning Add-On',
    faqs: [
      {
        id: 'faq-ovenfridge-1',
        question: 'Should I run my oven’s self-clean cycle before Mojo Cleaning arrives?',
        answer:
          'No—please leave the oven off and completely cool. Self-clean cycles reach extreme heat, create heavy fumes, and can lock doors or stay too hot for safe manual detailing.',
        category: 'service',
        serviceId: 'oven-and-refrigerator-cleaning',
        publicationStatus: 'published',
      },
      {
        id: 'faq-ovenfridge-2',
        question: 'Do I have to empty my entire refrigerator before you clean inside it?',
        answer:
          'An empty fridge is fastest, but for occupied homes we happily clean shelf-by-shelf—moving chilled items briefly to your counter, washing shelves and drawers, and placing everything back neatly.',
        category: 'service',
        serviceId: 'oven-and-refrigerator-cleaning',
        publicationStatus: 'published',
      },
      {
        id: 'faq-ovenfridge-3',
        question: 'Can you clean double wall ovens or a second beverage/garage refrigerator?',
        answer:
          'Yes! Just mention double ovens or extra refrigerators in your quote request so we include the right time in your written estimate.',
        category: 'service',
        serviceId: 'oven-and-refrigerator-cleaning',
        publicationStatus: 'published',
      },
    ],
    seo: {
      title: 'Inside Oven & Refrigerator Cleaning | Mojo Cleaning',
      metaDescription:
        'Deep interior oven degreasing & refrigerator sanitization: racks, glass doors, crisper bins & seals. Pair with any house clean. 48-hr guarantee.',
      canonicalPath: '/huntsville-al/services/oven-and-refrigerator-cleaning/',
      primaryIntent: 'Book interior oven and refrigerator cleaning as part of a residential house clean',
      primaryQuery: 'inside oven and refrigerator cleaning service',
      secondaryQueries: ['oven cleaning add on', 'refrigerator deep cleaning service'],
    },
    publicationStatus: 'published',
  },
  {
    id: 'interior-window-and-blind-cleaning',
    slug: 'interior-window-and-blind-cleaning',
    urlPath: '/huntsville-al/services/interior-window-and-blind-cleaning/',
    name: 'Interior Window & Blind Cleaning',
    shortName: 'Interior Windows & Blinds',
    checklistPointsLabel: 'Streak-Free Glass, Sills & Slats',
    categoryLabel: 'Interior Glass & Window Treatment Care',
    badge: 'Pollen, Dust & Smudge Removal',
    tagline: 'Brighter natural light through crystal-clear glass and dust-free blinds.',
    shortDescription:
      'Detailed cleaning of accessible interior window glass, sliding glass doors, window sills, tracks, faux-wood/vinyl blinds, and plantation shutters—ideal after North Alabama pollen seasons.',
    longDescription: [
      'Nothing brightens a home faster than clean glass and dust-free blinds. Across North Alabama, spring oak and pine pollen, pet nose prints on patio sliders, and fine household dust settle heavily onto window sills, plantation shutters, and blind slats.',
      'Mojo Cleaning’s Interior Window & Blind Cleaning carefully details accessible interior window panes, glass patio doors, window frames, sills, and tracks, along with dry dusting or damp microfiber wiping of faux-wood blinds, vinyl slats, and plantation shutters.',
      'Whether paired with a seasonal 47-point Deep Clean, pre-listing home prep, or an ongoing residential plan, our streak-free microfiber methods let maximum daylight back into your rooms without leaving soapy film behind.',
    ],
    idealFor: [
      'Homeowners clearing heavy spring or autumn pollen from sills, tracks, and shutters',
      'Households with dogs or kids leaving smudges on sliding patio doors and sunroom glass',
      'Home sellers brightening living spaces ahead of real estate listing photos and showings',
      'Families with allergies looking to eliminate trapped dust on bedroom and living-room blinds',
    ],
    scopeByRoom: [
      {
        roomName: 'Interior Window Glass & Patio Sliders',
        includedItems: [
          'Streak-free microfiber cleaning of accessible interior window panes and French/patio glass doors',
          'HEPA vacuuming and damp-wiping of window sills, ledges, and reachable sliding-door tracks',
          'Wiping down interior window casings, sash edges, and door handles',
        ],
      },
      {
        roomName: 'Blinds & Plantation Shutters',
        includedItems: [
          'Slat-by-slat microfiber dusting or damp-wiping of faux-wood, vinyl, and aluminum blinds',
          'Hand-wiping plantation shutter louvers, tilt rods, and frames with wood-safe damp cloths',
          'Clearing cobwebs from upper window cornices and valances within safe step-stool reach',
        ],
      },
    ],
    includedHighlights: [
      'Streak-free interior glass, sliding doors, sills, and accessible tracks',
      'Detailed slat-by-slat care for faux-wood blinds and plantation shutters',
      'HEPA allergen extraction ideal after North Alabama spring pollen peaks',
      'All microfiber cloths and glass-safe solutions provided by our insured team',
    ],
    excludedOrConfirmationItems: [
      'Covers accessible interior window panes and reachable ground-level glass/doors; second-story exterior ladder work, roof skylights, and window-screen removal/repair are excluded',
      'Very delicate fabric shades, paper cellular shades, or brittle aging mini-blinds are gently dry-dusted only to prevent damage',
      'Permanent hard-water mineral etching or seal failure between double-pane glass cannot be removed by cleaning',
    ],
    benefits: [
      {
        title: 'Instant Daylight Boost',
        description: 'Clean interior glass and white shutters immediately make rooms look larger and brighter.',
      },
      {
        title: 'Allergen Relief',
        description: 'Lifting pollen and fine dust from sills and blind slats keeps indoor air noticeably fresher.',
      },
      {
        title: 'Safe Finish Care',
        description: 'Low-moisture microfiber protects real wood shutters and painted historic window sashes.',
      },
    ],
    preparationTips: [
      'Move fragile keepsakes, plants, or electronics off window sills before our crew arrives.',
      'Let us know approximate window/blind count and whether you have plantation shutters or fragile specialty shades.',
      'Pair with a 47-point Deep Clean for complete trim, baseboard, and window-frame brightness.',
    ],
    howItWorks: [
      {
        stepNumber: '01',
        title: 'Share Window & Blind Details',
        description: 'Tell us how many accessible interior windows, patio doors, or blind sets need detailing.',
      },
      {
        stepNumber: '02',
        title: 'Receive a Custom Written Quote',
        description: 'Book alongside a house cleaning visit or as a targeted interior glass & blind detail.',
      },
      {
        stepNumber: '03',
        title: 'Enjoy Streak-Free Natural Light',
        description: 'Every accessible pane, sill, and slat is finished cleanly with our 48-Hour Guarantee.',
      },
    ],
    cadenceOptions: ['Spring & Fall Seasonal Reset', 'Add-On to Deep or Recurring Clean', 'Pre-Listing Prep'],
    relatedServiceIds: [
      'deep-house-cleaning',
      'post-construction-cleaning',
      'move-out-cleaning',
      'holiday-and-event-cleaning',
    ],
    availableLocationIds: ALL_LOCATIONS,
    heroImage: {
      src: '/images/team-pendant-care.jpg',
      webp: '/images/team-pendant-care.webp',
      webpMobile: '/images/team-pendant-care-640w.webp',
      alt: 'Mojo Cleaning specialist polishing bright interior glass fixtures and window-lit kitchen finishes',
      width: 1280,
      height: 714,
      caption: 'Streak-free interior glass, sills, tracks, blinds, and plantation shutters.',
    },
    secondaryImage: {
      src: '/images/team-living-room.jpg',
      webp: '/images/team-living-room.webp',
      webpMobile: '/images/team-living-room-640w.webp',
      alt: 'Sunlit living room with clean interior windows and hardwood floors after Mojo Cleaning',
      width: 960,
      height: 1280,
      caption: 'Brightening living spaces across North Alabama without harsh chemical haze.',
    },
    quoteFormValue: 'Interior Window & Blind Cleaning',
    ghlMetaValue: 'Interior Window & Blind Cleaning',
    faqs: [
      {
        id: 'faq-winblind-1',
        question: 'Do you clean exterior second-story windows or remove storm windows?',
        answer:
          'No—our residential crews specialize in accessible interior window glass, interior patio/French doors, sills, tracks, blinds, and plantation shutters within safe interior reach.',
        category: 'service',
        serviceId: 'interior-window-and-blind-cleaning',
        publicationStatus: 'published',
      },
      {
        id: 'faq-winblind-2',
        question: 'Can you wet-wipe real wood plantation shutters without damaging the paint or stain?',
        answer:
          'Yes. On painted or stained wood shutters we use barely damp microfiber cloths and gentle wood-safe care—never soaking wet rags that can warp wood.',
        category: 'service',
        serviceId: 'interior-window-and-blind-cleaning',
        publicationStatus: 'published',
      },
      {
        id: 'faq-winblind-3',
        question: 'Are window blinds included in Move-In and Move-Out cleans already?',
        answer:
          'Yes! Wet-wiping accessible window blinds and shutters is already built into our 56-point Move-In and Move-Out cleans, and can be added to any Standard, One-Time, or Deep Clean.',
        category: 'service',
        serviceId: 'interior-window-and-blind-cleaning',
        publicationStatus: 'published',
      },
    ],
    seo: {
      title: 'Interior Window & Blind Cleaning | Mojo Cleaning',
      metaDescription:
        'Streak-free interior window glass, patio doors, sills, tracks, blinds & plantation shutter cleaning. Great for pollen relief & pre-listing prep.',
      canonicalPath: '/huntsville-al/services/interior-window-and-blind-cleaning/',
      primaryIntent: 'Book interior residential window, sill, blind, and plantation shutter cleaning',
      primaryQuery: 'interior window and blind cleaning service',
      secondaryQueries: ['window blind cleaning service', 'plantation shutter cleaning'],
    },
    publicationStatus: 'published',
  },
  {
    id: 'laundry-and-linen-cleaning',
    slug: 'laundry-and-linen-cleaning',
    urlPath: '/huntsville-al/services/laundry-and-linen-cleaning/',
    name: 'Laundry & Linen Change Service',
    shortName: 'Laundry & Linens',
    checklistPointsLabel: 'On-Site Wash, Fold & Crisp Bed Reset',
    categoryLabel: 'Household Laundry & Bedroom Care',
    badge: 'Bed Stripping, Wash & Fold Add-On',
    tagline: 'Freshly changed sheets and neatly folded laundry without weekend piles.',
    shortDescription:
      'In-home bed stripping, crisp fresh linen changes, towel staging, and on-site washer/dryer cycling and folding paired seamlessly with your residential house cleaning visit.',
    longDescription: [
      'Even after your floors and bathrooms are spotless, an overflowing laundry basket or unmade beds can keep your home from feeling truly finished. Mojo Cleaning’s Laundry & Linen Change Service takes that time-consuming routine off your shoulders during your home cleaning appointment.',
      'Using your home’s washer, dryer, and your preferred detergent (so sensitive skin and fabric preferences stay 100% yours), our vetted specialists strip used sheets, remake beds with fresh crisp linens, cycle loads of towels or everyday household laundry during our visit, and fold dry items neatly for easy put-away.',
      'It is a favorite add-on for busy multi-child households, new parents, seniors aging in place, and Airbnb hosts looking for hotel-crisp bedrooms on every scheduled visit.',
    ],
    idealFor: [
      'Busy families and working parents buried under weekly sheet, towel, and clothing loads',
      'New parents and postpartum households needing effortless bed and laundry support',
      'Senior homeowners who want help stripping heavy fitted sheets and carrying baskets',
      'Airbnb and furnished-rental hosts pairing turnover cleaning with on-site linen cycling',
    ],
    scopeByRoom: [
      {
        roomName: 'Bed Stripping & Crisp Linen Change',
        includedItems: [
          'Strip used fitted sheets, flat sheets, and pillowcases from designated beds',
          'Remake beds smoothly with fresh clean sheet sets, duvet covers, and pillows',
          'Refresh bathroom hand and bath towels neatly when clean sets are staged',
        ],
      },
      {
        roomName: 'On-Site Laundry Washing, Drying & Folding',
        includedItems: [
          'Load and start washer/dryer cycles using your home machines and preferred detergent',
          'Fold dried household laundry, towels, and linens neatly into sorted stacks',
          'Wipe washer/dryer exteriors, lint-trap area, and laundry room folding counter',
        ],
      },
    ],
    includedHighlights: [
      'Uses your own detergent and fabric-care settings—ideal for sensitive skin and babies',
      'Crisp bed making and sheet changes across master, kids’, and guest bedrooms',
      'Neatly folded stacks ready for drawers or closets at the end of your cleaning visit',
      'Easily bundled with Weekly, Bi-Weekly, One-Time, or Airbnb Turnover cleanings',
    ],
    excludedOrConfirmationItems: [
      'Performed on-site using the homeowner’s functional washer, dryer, and preferred detergent/dryer sheets—off-site dry cleaning, stain chemistry restoration, and formal pressing/ironing are excluded',
      'Delicate hand-wash, dry-clean-only, or specialty garments should be set aside beforehand',
      'Number of completed wash/dry loads depends on your machines’ cycle duration within the scheduled appointment window',
    ],
    benefits: [
      {
        title: 'Hotel-Fresh Bedrooms',
        description: 'Slip into freshly changed, smooth linens on cleaning day without wrestling fitted corners.',
      },
      {
        title: 'Your Own Products',
        description: 'We use the exact hypoallergenic or fragrance-free detergent your family trusts.',
      },
      {
        title: 'Reclaimed Weekends',
        description: 'Eliminate Sunday folding marathons by pairing laundry help with your regular clean.',
      },
    ],
    preparationTips: [
      'Leave fresh sheet sets stacked on top of each bed you want stripped and remade.',
      'Pre-sort any delicates or cold-wash loads and leave simple cycle notes next to your washer.',
      'Mention how many beds and approximate laundry loads you want included when requesting your quote.',
    ],
    howItWorks: [
      {
        stepNumber: '01',
        title: 'Tell Us Bed Count & Laundry Loads',
        description: 'Share how many beds need sheet changes and how many loads you want cycled or folded.',
      },
      {
        stepNumber: '02',
        title: 'Pair With Your Home Clean',
        description: 'We run cycles right when we arrive so laundry dries while we detail your rooms.',
      },
      {
        stepNumber: '03',
        title: 'Return to Fresh Beds & Folded Stacks',
        description: 'Walk into crisp bedrooms and neatly folded towels and clothing.',
      },
    ],
    cadenceOptions: ['Weekly / Bi-Weekly Laundry Add-On', 'One-Time Catch-Up & Linen Change', 'Guest-Ready Turnover'],
    relatedServiceIds: [
      'recurring-residential-cleaning',
      'airbnb-and-vacation-rental-cleaning',
      'home-organizing-and-decluttering',
      'one-time-house-cleaning',
    ],
    availableLocationIds: ALL_LOCATIONS,
    heroImage: {
      src: '/images/team-living-room.jpg',
      webp: '/images/team-living-room.webp',
      webpMobile: '/images/team-living-room-640w.webp',
      alt: 'Clean, calm North Alabama residence maintained with Mojo Cleaning recurring and linen care',
      width: 1280,
      height: 714,
      caption: 'Crisp bed changes and on-site wash-and-fold support paired with house cleaning.',
    },
    secondaryImage: {
      src: '/images/team-cabinet-detail.jpg',
      webp: '/images/team-cabinet-detail.webp',
      webpMobile: '/images/team-cabinet-detail-640w.webp',
      alt: 'Mojo Cleaning specialist organizing and wiping clean interior shelving',
      width: 960,
      height: 1280,
      caption: 'Clean laundry surfaces, folded linens, and tidy bedroom spaces.',
    },
    quoteFormValue: 'Laundry & Linen Change',
    ghlMetaValue: 'Laundry & Linen Change Add-On',
    faqs: [
      {
        id: 'faq-laundry-1',
        question: 'Do I provide my own laundry detergent for on-site laundry service?',
        answer:
          'Yes—we use your washer, dryer, and preferred detergent/fabric softener so your family’s skin-sensitivity and scent preferences are always respected.',
        category: 'service',
        serviceId: 'laundry-and-linen-cleaning',
        publicationStatus: 'published',
      },
      {
        id: 'faq-laundry-2',
        question: 'Is simple bed making included in regular cleaning, or when do I need Laundry & Linen service?',
        answer:
          'Basic bed making (and remaking one bed with fresh sheets left out) is part of recurring cleaning; Laundry & Linen Change service adds multi-bed stripping, on-site washing/drying cycles, and folding stacks of towels or clothes.',
        category: 'service',
        serviceId: 'laundry-and-linen-cleaning',
        publicationStatus: 'published',
      },
      {
        id: 'faq-laundry-3',
        question: 'Do you do dry cleaning or formal shirt ironing?',
        answer:
          'No—we focus strictly on in-home residential bed stripping, fresh sheet changes, on-site machine washing/drying, and neat folding.',
        category: 'service',
        serviceId: 'laundry-and-linen-cleaning',
        publicationStatus: 'published',
      },
    ],
    seo: {
      title: 'Laundry & Linen Change Service | Mojo Cleaning',
      metaDescription:
        'In-home bed stripping, fresh linen changes & on-site wash-and-fold laundry paired with your house cleaning. Insured teams & 48-hr guarantee.',
      canonicalPath: '/huntsville-al/services/laundry-and-linen-cleaning/',
      primaryIntent: 'Add in-home laundry wash/fold and fresh bed linen changes to a house cleaning visit',
      primaryQuery: 'house cleaning with laundry and linen service',
      secondaryQueries: ['in home laundry folding service', 'maid service bed sheet change'],
    },
    publicationStatus: 'published',
  },
  {
    id: 'home-organizing-and-decluttering',
    slug: 'home-organizing-and-decluttering',
    urlPath: '/huntsville-al/services/home-organizing-and-decluttering/',
    name: 'Home Organizing & Decluttering',
    shortName: 'Home Organizing',
    checklistPointsLabel: 'Zone-by-Zone Tidy, Sort & Reset',
    categoryLabel: 'Functional Home Organization',
    badge: 'Pantries, Closets, Playrooms & Kitchens',
    tagline: 'Orderly shelves and calmer spaces that stay easier to clean.',
    shortDescription:
      'Judgment-free, practical home organizing and decluttering for kitchens, pantries, closets, playrooms, mudrooms, and unpacking—paired smoothly with deep surface cleaning.',
    longDescription: [
      'It is hard for a house to feel restful when pantry shelves are overflowing, closets are jammed, or playroom toys spill into every walkway—and clutter also prevents thorough cleaning of cabinets and floors.',
      'Mojo Cleaning’s Home Organizing & Decluttering pairs compassionate, judgment-free sorting with our signature clean-as-we-go detailing. As we clear a kitchen pantry, linen closet, mudroom, bedroom wardrobe, or toy area, we wipe down every empty shelf and drawer before arranging items cleanly into logical zones.',
      'Whether you just moved into a new North Alabama home and need unpacking help, want a calmer kitchen before the holidays, or are preparing rooms for real estate photography, our insured local specialists help create simple systems your household can actually maintain.',
    ],
    idealFor: [
      'Busy families taming overflowing kitchen pantries, mudrooms, playrooms, and linen closets',
      'New homeowners wanting hands-on unpacking and cabinet setup right after Move-In Cleaning',
      'Home sellers decluttering countertops, closets, and living spaces ahead of listing photos',
      'Homeowners refreshing bedrooms, craft areas, or home offices without judgment',
    ],
    scopeByRoom: [
      {
        roomName: 'Kitchen, Pantry & Mudroom Zones',
        includedItems: [
          'Empty, wipe clean, and logically group pantry shelves, dry goods, snacks, and cookware cabinets',
          'Clear visual counter clutter and organize drop-zone mudrooms, shoe racks, and coat hooks',
          'Set aside expired pantry goods and group donation items clearly for homeowner review',
        ],
      },
      {
        roomName: 'Closets, Bedrooms, Playrooms & Home Offices',
        includedItems: [
          'Wipe closet shelving, sort folded clothing/linens by category, and tidy hanger lines',
          'Sort kids’ toys, books, and games into labeled bins or existing storage cubbies',
          'Organize bathroom vanities, under-sink cabinets, and home-office surface supplies',
        ],
      },
    ],
    includedHighlights: [
      'Clean-as-we-go protocol: every cleared shelf, drawer, and bin is wiped before items go back',
      'Judgment-free, respectful sorting with homeowner approval before anything is discarded or donated',
      'Works with your existing bins and baskets—no requirement to buy expensive containers',
      'Easily combined with a 47-point Deep Clean or 56-point Move-In Clean',
    ],
    excludedOrConfirmationItems: [
      'We never discard or donate personal belongings without direct homeowner decision; we group keep/donate/discard piles clearly for your final say',
      'Covers practical everyday home organizing and decluttering; extreme hoarding remediation, biohazard cleanup, or dump-truck junk hauling are excluded',
      'Storage bins, shelving installation, or carpentry are homeowner-provided if desired',
    ],
    benefits: [
      {
        title: 'Clean & Organized Together',
        description: 'Unlike standalone organizers, we sanitize every empty shelf and floor corner as we go.',
      },
      {
        title: 'Faster Future Cleanings',
        description: 'Decluttered counters, closets, and floors make weekly or biweekly cleaning even smoother.',
      },
      {
        title: 'Practical Everyday Systems',
        description: 'Simple, logical zones tailored to how your family actually cooks, dresses, and unpacks.',
      },
    ],
    preparationTips: [
      'Pick 1 to 3 priority spaces (for example, pantry + master closet, or playroom + mudroom) to start.',
      'Have a few trash bags and donation boxes ready if you plan to purge outgrown clothes or expired pantry items.',
      'Plan to be available briefly at the start or end of the session for quick keep-vs-donate decisions.',
    ],
    howItWorks: [
      {
        stepNumber: '01',
        title: 'Choose Your Priority Zones',
        description: 'Tell us which pantries, closets, playrooms, or unpacking rooms need attention.',
      },
      {
        stepNumber: '02',
        title: 'Approve Your Custom Time Block',
        description: 'Receive a clear written estimate tailored to your spaces—with or without a full home clean.',
      },
      {
        stepNumber: '03',
        title: 'Sort, Wipe & Reset Together',
        description: 'We empty, sanitize, and arrange each zone into calm, maintainable order.',
      },
    ],
    cadenceOptions: ['Single Room / Pantry Reset', 'Post-Move Unpacking & Setup', 'Pre-Listing Declutter + Deep Clean'],
    relatedServiceIds: [
      'move-in-cleaning',
      'deep-house-cleaning',
      'laundry-and-linen-cleaning',
      'one-time-house-cleaning',
    ],
    availableLocationIds: ALL_LOCATIONS,
    heroImage: {
      src: '/images/team-cabinet-detail.jpg',
      webp: '/images/team-cabinet-detail.webp',
      webpMobile: '/images/team-cabinet-detail-640w.webp',
      alt: 'Mojo Cleaning specialist wiping and resetting kitchen cabinet shelving during home organizing',
      width: 1280,
      height: 714,
      caption: 'Clean-as-we-go organizing for pantries, kitchens, closets, playrooms, and mudrooms.',
    },
    secondaryImage: {
      src: '/images/team-living-room.jpg',
      webp: '/images/team-living-room.webp',
      webpMobile: '/images/team-living-room-640w.webp',
      alt: 'Tidy, clutter-free living room and open kitchen after organizing and cleaning',
      width: 960,
      height: 1280,
      caption: 'Orderly living spaces designed for real everyday North Alabama family routines.',
    },
    quoteFormValue: 'Home Organizing & Decluttering',
    ghlMetaValue: 'Home Organizing & Decluttering',
    faqs: [
      {
        id: 'faq-org-1',
        question: 'Will your team throw anything away without asking me first?',
        answer:
          'Never. Apart from obvious empty packaging or trash you designate, we group questionable items neatly for your quick review so you stay 100% in control of what stays or goes to donation.',
        category: 'service',
        serviceId: 'home-organizing-and-decluttering',
        publicationStatus: 'published',
      },
      {
        id: 'faq-org-2',
        question: 'Do I need to buy matching bins or baskets before booking Home Organizing?',
        answer:
          'Not at all. We work smoothly with the shelves, drawers, and bins you already own—and if you have already bought organizers, we are glad to unpack and set them up cleanly.',
        category: 'service',
        serviceId: 'home-organizing-and-decluttering',
        publicationStatus: 'published',
      },
      {
        id: 'faq-org-3',
        question: 'Can you help unpack boxes and organize kitchen cabinets right after a move?',
        answer:
          'Yes! Pairing our 56-point Move-In Cleaning with an organizing/unpacking session gets your kitchen, pantry, and closets settled in a fraction of the usual time.',
        category: 'service',
        serviceId: 'home-organizing-and-decluttering',
        publicationStatus: 'published',
      },
    ],
    seo: {
      title: 'Home Organizing & Decluttering | Mojo Cleaning',
      metaDescription:
        'Judgment-free home organizing & decluttering for pantries, kitchens, closets & playrooms—with clean-as-we-go shelf sanitizing. Insured local teams.',
      canonicalPath: '/huntsville-al/services/home-organizing-and-decluttering/',
      primaryIntent: 'Hire residential home organizing and decluttering help paired with cleaning',
      primaryQuery: 'home organizing and decluttering service',
      secondaryQueries: ['pantry and closet organizing service', 'decluttering and house cleaning'],
    },
    publicationStatus: 'published',
  },
  {
    id: 'holiday-and-event-cleaning',
    slug: 'holiday-and-event-cleaning',
    urlPath: '/huntsville-al/services/holiday-and-event-cleaning/',
    name: 'Holiday & Party Cleaning',
    shortName: 'Holiday & Party Clean',
    checklistPointsLabel: 'Pre-Event & Post-Party Home Reset',
    categoryLabel: 'Hosting & Seasonal Entertaining Care',
    badge: 'Before & After Gathering Resets',
    tagline: 'Enjoy your guests—leave the pre-party prep and next-day cleanup to us.',
    shortDescription:
      'Focused pre-holiday, pre-party, and after-event residential cleaning for Thanksgiving, Christmas, graduations, showers, and family gatherings—zero recurring contract required.',
    longDescription: [
      'Hosting Thanksgiving dinner, Christmas open houses, graduation parties, baby showers, or game-day cookouts should feel joyful—not like scrubbing powder rooms at midnight before guests arrive and mopping sticky floors alone the next morning.',
      'Mojo Cleaning’s Holiday & Party Cleaning gives hosts flexible before-event showcase detailing, after-event recovery cleaning, or a seamless two-visit bundle. Before guests arrive, we polish entryways, guest bathrooms, dining areas, kitchen islands, glass pendants, and floors; afterward, we reset kitchens, guest baths, living spaces, and trash.',
      'All professional supplies, HEPA vacuums, and microfiber systems are provided by our insured local team, backed on every appointment by our 48-Hour Happiness Guarantee.',
    ],
    idealFor: [
      'Hosts preparing for Thanksgiving, Christmas, Easter, or New Year’s entertaining',
      'Families celebrating graduations, bridal/baby showers, milestone birthdays, or reunions',
      'Homeowners wanting a stress-free next-day kitchen, bath, and floor recovery after a party',
      'Busy hosts pairing pre-holiday cleaning with inside-oven and inside-refrigerator detailing',
    ],
    scopeByRoom: [
      {
        roomName: 'Pre-Event Guest-Facing Showcase',
        includedItems: [
          'Polish entryway glass, foyer floors, baseboards, dining table, and overhead pendant lights',
          'Sanitize kitchen prep counters, island, stove, microwave, stainless appliances, and sinks',
          'Detail powder rooms and guest bathrooms—gleaming mirrors, fixtures, tubs/showers, and toilets',
          'Dust living/guest rooms, freshen guest beds when clean linens are staged, and vacuum/mop wall-to-wall',
        ],
      },
      {
        roomName: 'Post-Party & After-Holiday Recovery',
        includedItems: [
          'Clear bagged party trash/recycling, wipe spills from counters, tables, and cabinet fronts',
          'Degrease stovetop and cooking surfaces; load or rinse kitchen sink zone cleanly',
          'Re-sanitize heavily used powder rooms and guest baths; strip guest beds if requested',
          'HEPA-vacuum crumbs/confetti and damp-mop sticky beverage spots across hard floors',
        ],
      },
    ],
    includedHighlights: [
      'Book pre-event showcase cleaning, post-party recovery, or both in one plan',
      'Zero recurring contract required—standalone hosting support whenever needed',
      'Optional add-ons for inside oven, inside refrigerator, and guest-bed linen changes',
      'Insured, background-checked two-specialist teams with our 48-Hour Guarantee',
    ],
    excludedOrConfirmationItems: [
      'Covers residential interior pre- and post-gathering cleaning; catering service, waitstaff, outdoor tent/yard breakdown, and carpet steam stain extraction are excluded',
      'Holiday-week slots (Thanksgiving, Christmas, May graduations) fill fast—advance booking 1–3 weeks ahead is recommended',
      'Heavy fragile holiday decor or ornaments should be moved or noted so we dust safely around delicate keepsakes',
    ],
    benefits: [
      {
        title: 'Stress-Free Hosting',
        description: 'Focus on cooking, decorating, and greeting loved ones instead of scrubbing showers.',
      },
      {
        title: 'Guest-Ready Sparkle',
        description: 'High-visibility foyers, pendant lights, mirrors, and powder rooms shine effortlessly.',
      },
      {
        title: 'Fast Next-Day Recovery',
        description: 'Wake up after the celebration knowing our team will restore your kitchen and floors.',
      },
    ],
    preparationTips: [
      'Schedule pre-holiday cleaning 1 to 3 days before guests arrive so meal prep and table settings start fresh.',
      'Add inside-oven and inside-refrigerator detailing ahead of Thanksgiving or Christmas cooking.',
      'Point out delicate seasonal decor or heirloom dining pieces we should dust around carefully.',
    ],
    howItWorks: [
      {
        stepNumber: '01',
        title: 'Share Your Event Date & Scope',
        description: 'Tell us if you need pre-event, post-event, or both—plus any kitchen or guest-room priorities.',
      },
      {
        stepNumber: '02',
        title: 'Lock In Your Hosting Window',
        description: 'Confirm your transparent written quote and preferred weekday or Saturday-by-appointment slot.',
      },
      {
        stepNumber: '03',
        title: 'Host & Relax',
        description: 'Enjoy a spotless home before the doorbell rings and effortless cleanup after everyone heads home.',
      },
    ],
    cadenceOptions: ['Pre-Event Showcase Clean', 'Post-Party Recovery Clean', 'Before & After Hosting Bundle'],
    relatedServiceIds: [
      'deep-house-cleaning',
      'oven-and-refrigerator-cleaning',
      'one-time-house-cleaning',
      'laundry-and-linen-cleaning',
    ],
    availableLocationIds: ALL_LOCATIONS,
    heroImage: {
      src: '/images/team-pendant-care.jpg',
      webp: '/images/team-pendant-care.webp',
      webpMobile: '/images/team-pendant-care-640w.webp',
      alt: 'Mojo Cleaning specialist polishing glass kitchen island pendant lights before holiday hosting',
      width: 1280,
      height: 714,
      caption: 'Pre-holiday showcase detailing and stress-free after-party recovery cleaning.',
    },
    secondaryImage: {
      src: '/images/team-living-room.jpg',
      webp: '/images/team-living-room.webp',
      webpMobile: '/images/team-living-room-640w.webp',
      alt: 'Spotless sunlit living room and open kitchen ready to welcome holiday guests',
      width: 960,
      height: 1280,
      caption: 'Guest-ready living rooms, dining tables, kitchens, and powder rooms.',
    },
    quoteFormValue: 'Holiday & Party Cleaning',
    ghlMetaValue: 'Holiday & Party Cleaning (Before / After)',
    faqs: [
      {
        id: 'faq-holiday-1',
        question: 'Can I book both a pre-party clean and a post-party cleanup together?',
        answer:
          'Yes! Many North Alabama hosts book a 47-point Deep Clean 2 days before their event and a lighter kitchen, bath, and floor reset the weekday afterward.',
        category: 'service',
        serviceId: 'holiday-and-event-cleaning',
        publicationStatus: 'published',
      },
      {
        id: 'faq-holiday-2',
        question: 'Will your cleaners carefully clean around Christmas trees and holiday decorations?',
        answer:
          'Yes—we dust carefully around seasonal displays, nativities, and trees, and skip moving fragile ornaments unless you direct otherwise.',
        category: 'service',
        serviceId: 'holiday-and-event-cleaning',
        publicationStatus: 'published',
      },
      {
        id: 'faq-holiday-3',
        question: 'How early should I reserve a Thanksgiving or Christmas cleaning slot?',
        answer:
          'Peak holiday weeks fill quickly across Huntsville, Madison, and Decatur—reaching out 2 to 3 weeks ahead gives you the best choice of days.',
        category: 'service',
        serviceId: 'holiday-and-event-cleaning',
        publicationStatus: 'published',
      },
    ],
    seo: {
      title: 'Holiday & Party House Cleaning Service | Mojo Cleaning',
      metaDescription:
        'Pre-holiday, pre-party & after-event house cleaning for Thanksgiving, Christmas & gatherings. Insured local teams, zero contracts & 48-hr guarantee.',
      canonicalPath: '/huntsville-al/services/holiday-and-event-cleaning/',
      primaryIntent: 'Book pre-holiday, pre-party, or post-event residential house cleaning',
      primaryQuery: 'holiday and party house cleaning service',
      secondaryQueries: ['pre party house cleaning', 'after party home cleanup service'],
    },
    publicationStatus: 'published',
  },
];
