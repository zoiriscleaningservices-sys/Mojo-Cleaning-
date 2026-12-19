import type { LocationEntity, LocationServiceEntity } from '../entities';

/**
 * DECATUR, AL — Morgan County service area (35601, 35603).
 * Reached from Mojo Cleaning's Huntsville base via I-565 / I-65 and the
 * Tennessee River crossings. No office, storefront, or crew is based in Decatur.
 */

export const DECATUR_AL_LOCATION: LocationEntity = {
  id: 'decatur-al',
  slug: 'decatur-al',
  urlPath: '/decatur-al/',
  name: 'Decatur, AL',
  fullStateName: 'Decatur, Alabama',
  city: 'Decatur',
  state: 'Alabama',
  stateAbbr: 'AL',
  county: 'Morgan County',
  regionLabel: 'River City Service Area • Old Decatur, Albany & Southwest Decatur (35601, 35603)',
  isPrimaryHub: false,
  verifiedServiceArea: true,
  zipCodes: ['35601', '35603'],
  neighborhoods: [
    'Old Decatur Historic District & Bank Street (35601)',
    'Albany Historic District & Delano Park Area (35601)',
    'Burningtree & Southwest Decatur (35603)',
    'Beltline Road (AL-67) & 6th Avenue (US-31) Corridors',
  ],
  directoryCardSummary:
    'Scheduled home cleaning, 47-point deep cleans, 56-point move-in/move-out turnovers, and post-renovation dust removal for Decatur households in 35601 and 35603, with teams traveling in from Huntsville.',
  shortSummary:
    'Recurring, deep, move-in/move-out, and post-construction house cleaning for Decatur homes in 35601 and 35603, reached from our Huntsville base.',
  localIntroduction: [
    'Decatur sits on the south bank of the Tennessee River where Wheeler Lake widens past the city, and its housing tells a long story: Queen Anne Victorians and Craftsman bungalows in the Old Decatur and Albany historic districts, brick ranches along the Beltline, and golf-course and hillside homes around Burningtree in 35603.',
    'Mojo Cleaning is a Huntsville-based residential cleaning company, and Decatur is one of the communities our teams drive out to across the river. We do not keep an office in Decatur; instead, insured two-specialist crews arrive at your door with HEPA vacuums, color-coded microfiber, and every product needed for recurring visits, one-time deep cleans, move-in or move-out turnovers, and post-renovation dust removal.',
  ],
  localHousingContext:
    'Older Decatur homes in 35601 often feature tall ceilings, original trim, transom windows, and heart-pine or hardwood floors that reward careful hand detailing, while 35603 leans toward 1970s-to-present brick homes, Burningtree golf-course properties, and newer builder subdivisions south of the Beltline.',
  commuteAndLifestyleContext:
    'Plenty of Decatur residents cross the Steamboat Bill Hudson Memorial Bridge or take I-565 every weekday toward Madison, Research Park, and Redstone Arsenal, so lockbox, keypad, or smart-lock entry during work hours is the most common way our teams get in.',
  serviceAvailabilityNote:
    'Decatur (35601, 35603) appointments are scheduled Monday through Friday, 8:00 AM – 6:00 PM, with Saturdays by appointment. Teams travel from our Huntsville headquarters; there is no Decatur storefront.',
  mapEmbedUrl:
    'https://maps.google.com/maps?q=Decatur,+AL&t=&z=12&ie=UTF8&iwloc=&output=embed',
  googleMapsUrl: 'https://www.google.com/maps/place/Decatur,+AL/',
  latitude: 34.6059,
  longitude: -86.9833,
  availableServiceIds: [
    'recurring-residential-cleaning',
    'deep-house-cleaning',
    'move-in-cleaning',
    'move-out-cleaning',
    'post-construction-cleaning',
  ],
  nearbyLocationIds: ['athens-al', 'madison-al', 'triana-al'],
  heroImage: {
    src: '/images/team-living-room.jpg',
    webp: '/images/team-living-room.webp',
    webpMobile: '/images/team-living-room-640w.webp',
    alt: 'Mojo Cleaning specialists refreshing a bright living room in a Decatur, AL home',
    width: 1280,
    height: 714,
    caption: 'Residential cleaning for Decatur households in 35601 and 35603, from historic districts to Burningtree.',
  },
  secondaryImage: {
    src: '/images/team-pendant-care.jpg',
    webp: '/images/team-pendant-care.webp',
    webpMobile: '/images/team-pendant-care-640w.webp',
    alt: 'Specialist hand-dusting a pendant light fixture during a cleaning visit in Decatur, AL',
    width: 960,
    height: 1280,
    caption: 'Careful fixture and trim detailing suited to older Decatur homes.',
  },
  homepageContent: {
    heroEyebrow: 'Decatur, Alabama (35601 & 35603) • Morgan County Home Cleaning',
    heroHeadline: 'Home Cleaning & Maid Services in Decatur, Alabama',
    heroSubheadline:
      'From Victorian cottages near Bank Street to brick homes off the Beltline and Burningtree, we bring checklist-driven house cleaning to Decatur. Compare recurring visits, deep cleans, and move-in/move-out turnovers, then request a free quote.',
    heroSupportingNote:
      'Huntsville-based Mojo Cleaning LLC • Insured, bonded & background-checked specialists • Supplies included • 48-Hour Happiness Guarantee.',
    valuePropHeading: 'What Decatur Households Get from Mojo Cleaning',
    valuePropLead:
      'Decatur homes range from century-old plaster walls to brand-new builder-grade finishes. Our crews adjust their methods to the house in front of them while holding to the same written checklist.',
    valuePropPillars: [
      {
        title: 'Gentle on Historic Finishes',
        description:
          'Original millwork, older hardwood, and vintage tile in Old Decatur and Albany get pH-appropriate products and soft microfiber rather than harsh scrubbing.',
        metricOrBadge: 'Historic-Home Friendly',
      },
      {
        title: 'Written Checklists, Not Guesswork',
        description:
          'Recurring visits follow a 37-point list, deep cleans 47 points, and empty-home turnovers 56 points, and you can customize the room order and priorities.',
        metricOrBadge: '37 / 47 / 56 Points',
      },
      {
        title: 'Crews That Arrive Fully Stocked',
        description:
          'Because our teams drive in from Huntsville, every van carries HEPA vacuums, color-coded cloths, and eco-friendly products on request, so you never need to set out supplies.',
        metricOrBadge: 'All Supplies Included',
      },
    ],
    aboutPreviewHeading: 'A Huntsville Cleaning Team That Crosses the River for You',
    aboutPreviewParagraphs: [
      'Mojo Cleaning started in Huntsville with one goal: leave every home feeling calmer than we found it. Each specialist is background-checked, insured, and trained on room-by-room checklists before stepping into a client’s house.',
      'For Decatur households, that means a predictable two-person team, a clear scope agreed before the first visit, and an easy way to flag anything we missed. Whether you need help keeping a busy family home under control or a one-time reset before guests arrive for the holidays, we shape the visit around your priorities.',
    ],
    aboutDistinctiveNote:
      'Spot something we missed in your Decatur home? Report it within 48 hours and we return to re-clean that item at no charge.',
    serviceSectionHeading: 'Cleaning Services Offered in Decatur',
    serviceSectionIntro:
      'All five Mojo Cleaning services are available to Decatur homeowners and renters in 35601 and 35603.',
    checklistPreviewHeading: 'See the Checklist Behind Every Decatur Visit',
    checklistPreviewLead:
      'Review the 37 recurring tasks, the 47 deep-clean tasks, and the full 56-point empty-home list before you book.',
    reviewsSectionHeading: 'Our Promise to Decatur Clients',
    reviewsSectionNote:
      'Every Decatur appointment is covered by the 48-Hour Happiness Guarantee: tell us about a missed checklist item and we come back to fix it.',
    faqSectionHeading: 'Decatur House Cleaning FAQs',
    quoteSectionHeading: 'Get a Free Cleaning Quote for Your Decatur Home',
    quoteSectionLead:
      'Tell us your ZIP code, square footage, and the service you need, and we will reply with a room-by-room quote for your Decatur address.',
  },
  aboutContent: {
    heroEyebrow: 'About Mojo Cleaning • Serving Decatur, Alabama',
    heroHeadline: 'About Mojo Cleaning’s Service in Decatur, Alabama',
    heroLead:
      'Mojo Cleaning LLC is headquartered in Huntsville and sends insured, background-checked teams across the Tennessee River to homes throughout Decatur’s 35601 and 35603 ZIP codes.',
    philosophyHeading: 'Respect for Old Houses and New Ones',
    philosophyParagraphs: [
      'Few cities in North Alabama mix eras the way Decatur does. A single afternoon can take a crew from a Victorian on a tree-lined Old Decatur street to a split-level near Point Mallard Park or a newer home south of the Beltline. Each house calls for different care, and our specialists are trained to read the surfaces before they start.',
      'What stays constant is the process: a documented checklist, two-person teams that split rooms efficiently, and supplies we bring ourselves. Clients know what will be cleaned, in what order, and what to do if something falls short.',
    ],
    localCommitmentHeading: 'Built Around Decatur Routines',
    localCommitmentParagraphs: [
      'Many Decatur households run on early commutes over the river toward Madison, Huntsville, or the Arsenal. Weekday arrival windows plus secure keypad or lockbox access let your home get cleaned while you are at work.',
      'Families who prefer to be home can choose a Saturday by appointment. Either way, recurring, deep, move-in, move-out, and post-construction visits all carry the same 48-Hour Happiness Guarantee.',
    ],
    standardsList: [
      {
        title: 'Coverage Across 35601 & 35603',
        detail: 'Historic districts, Burningtree, the Beltline corridor, and neighborhoods near Point Mallard.',
      },
      {
        title: 'Room-by-Room Written Scope',
        detail: 'Checklists of 37, 47, or 56 points depending on the service you choose.',
      },
      {
        title: 'Insured, Bonded & Screened',
        detail: 'Every specialist passes a background check before working in a client’s home.',
      },
      {
        title: '48-Hour Happiness Guarantee',
        detail: 'Missed item reported within 48 hours? We return and re-clean it free.',
      },
    ],
    serviceAreaClarification:
      'Mojo Cleaning LLC is a service-area business based in Huntsville, Alabama. We have no office, storefront, or crew base in Decatur; our teams travel to homes in ZIP codes 35601 and 35603 with all supplies on board.',
  },
  faqs: [
    {
      id: 'faq-loc-dec-1',
      question: 'Do your teams really travel from Huntsville to Decatur?',
      answer:
        'Yes. Mojo Cleaning is headquartered in Huntsville and does not have a Decatur office. Our crews drive over by way of I-565 and the Tennessee River crossings, and they bring every supply and tool needed for the visit.',
      category: 'location',
      locationId: 'decatur-al',
      publicationStatus: 'published',
    },
    {
      id: 'faq-loc-dec-2',
      question: 'Can you clean an older home in the Old Decatur or Albany historic districts?',
      answer:
        'Absolutely. Our specialists adjust products and pressure for original hardwood, painted trim, and vintage tile. Let us know about any delicate surfaces or finishes you want us to avoid, and we will note them on your checklist.',
      category: 'location',
      locationId: 'decatur-al',
      publicationStatus: 'published',
    },
    {
      id: 'faq-loc-dec-3',
      question: 'Which Decatur ZIP codes do you cover?',
      answer:
        'We schedule residential cleaning across 35601, which includes downtown, Old Decatur, and Albany, and 35603, which takes in Burningtree and much of southwest and southeast Decatur. If your address uses a different ZIP, call (256) 418-8199 and we will confirm availability.',
      category: 'location',
      locationId: 'decatur-al',
      publicationStatus: 'published',
    },
    {
      id: 'faq-loc-dec-4',
      question: 'Do I need to be home while my Decatur house is cleaned?',
      answer:
        'No. Most commuting clients share a garage keypad, smart-lock, or lockbox code when booking. Access details are stored privately, and the team locks up and lets you know when the visit is finished.',
      category: 'location',
      locationId: 'decatur-al',
      publicationStatus: 'published',
    },
  ],
  seo: {
    title: 'House Cleaning Services in Decatur, AL | Mojo Cleaning',
    metaDescription:
      'Insured house cleaning in Decatur, AL (35601, 35603): recurring visits, 47-point deep cleans & move-out turnovers, backed by a 48-hour re-clean guarantee.',
    canonicalPath: '/decatur-al/',
    primaryIntent: 'Hire a residential house cleaning service in Decatur, AL',
    primaryQuery: 'house cleaning decatur al',
    secondaryQueries: [
      'cleaning services decatur al',
      'maid service decatur al',
      'house cleaners decatur al',
      'deep cleaning decatur al',
      'move out cleaning decatur al',
      'home cleaning service decatur alabama',
      'residential cleaning 35603',
    ],
  },
  publicationStatus: 'published',
};

export const DECATUR_AL_SERVICE_LOCATIONS: LocationServiceEntity[] = [
  // ---------------------------------------------------------------------------
  // Recurring Residential Cleaning — Decatur
  // ---------------------------------------------------------------------------
  {
    id: 'decatur-al__recurring-residential-cleaning',
    serviceId: 'recurring-residential-cleaning',
    locationId: 'decatur-al',
    urlPath: '/decatur-al/services/recurring-residential-cleaning/',
    isAvailable: true,
    publicationStatus: 'published',
    headline: 'Recurring House Cleaning in Decatur, Alabama',
    subheadline:
      'Weekly, every-other-week, or monthly upkeep for Decatur homes in 35601 and 35603, with no long-term contract.',
    introParagraphs: [
      'Between river-crossing commutes, ball practices, and weekends at Point Mallard, the last thing most Decatur families want is a Saturday spent mopping. A standing cleaning appointment hands that chore to a consistent two-person team that already knows your house.',
      'Each recurring visit follows our 37-point checklist: kitchen counters, sinks, and appliance fronts wiped and sanitized; showers, tubs, toilets, and mirrors cleaned; furniture, sills, and ceiling fans dusted; and every floor vacuumed with HEPA filtration and mopped. You pick the frequency and can pause or adjust it whenever life changes.',
    ],
    localCustomerGuidance:
      'A good fit for households where both adults drive toward Madison or Redstone Arsenal during the week, and for owners of larger historic homes who want dust and pet hair kept in check between seasonal deep cleans.',
    neighborhoodSpotlight: [
      'Old Decatur & Bank Street Area Homes (35601)',
      'Albany Historic District Residences (35601)',
      'Burningtree & Southwest Decatur Subdivisions (35603)',
    ],
    whyLocalHomeownersChoose: [
      {
        title: 'Cancel or Change Anytime',
        detail:
          'Recurring plans carry no long-term contract, so you can shift from weekly to monthly or pause for summer travel.',
      },
      {
        title: 'A Familiar Team Each Visit',
        detail:
          'We aim to keep the same specialists on your Decatur home so preferences and room priorities carry forward.',
      },
      {
        title: 'Guaranteed Follow-Through',
        detail:
          'Flag a missed checklist item within 48 hours and the crew comes back to re-clean it without charge.',
      },
    ],
    includedSummary: [
      '37 recurring tasks spread across kitchen, bathrooms, bedrooms, and living spaces',
      'Sanitized counters, sinks, appliance exteriors, tubs, showers, and toilets',
      'Dusting of sills, fans, and furniture plus HEPA vacuuming and mopping of all floors',
    ],
    localSchedulingNote:
      'Recurring weekday slots for Decatur (35601, 35603); Saturday appointments available on request.',
    image: {
      src: '/images/team-pendant-care.jpg',
      webp: '/images/team-pendant-care.webp',
      webpMobile: '/images/team-pendant-care-640w.webp',
      alt: 'Mojo Cleaning specialist dusting a light fixture during a recurring visit in Decatur, AL',
      width: 1280,
      height: 714,
      caption: 'Standing weekly, bi-weekly, or monthly house cleaning for Decatur families.',
    },
    faqs: [
      {
        id: 'faq-sl-dec-rec-1',
        question: 'Is there a contract for recurring cleaning in Decatur?',
        answer:
          'No. Decatur recurring plans are month-to-month in spirit: choose weekly, bi-weekly, or monthly, and change or pause the schedule by calling or texting (256) 418-8199.',
        category: 'service_location',
        serviceId: 'recurring-residential-cleaning',
        locationId: 'decatur-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-dec-rec-2',
        question: 'How do you handle tall ceilings and transoms in older Decatur homes on routine visits?',
        answer:
          'Reachable fans, sills, and fixtures are dusted on every recurring visit. For very high transoms or ceiling details, we suggest adding them to an occasional deep clean so they get proper time and equipment.',
        category: 'service_location',
        serviceId: 'recurring-residential-cleaning',
        locationId: 'decatur-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-dec-rec-3',
        question: 'Should my first recurring visit in Decatur be a deep clean?',
        answer:
          'If the house has not been professionally cleaned in a while, starting with a 47-point deep clean brings baseboards, doors, and grout to a baseline that recurring visits can then maintain.',
        category: 'service_location',
        serviceId: 'recurring-residential-cleaning',
        locationId: 'decatur-al',
        publicationStatus: 'published',
      },
    ],
    seo: {
      title: 'Recurring House Cleaning in Decatur, AL | Mojo Cleaning',
      metaDescription:
        'Weekly, bi-weekly or monthly house cleaning in Decatur, AL (35601, 35603). 37-point checklist, supplies included, no contracts & a 48-hour guarantee.',
      canonicalPath: '/decatur-al/services/recurring-residential-cleaning/',
      primaryIntent: 'Book weekly or bi-weekly recurring house cleaning in Decatur, AL',
      primaryQuery: 'recurring house cleaning decatur al',
      secondaryQueries: [
        'weekly maid service decatur al',
        'biweekly house cleaning decatur al',
        'monthly cleaning service decatur al',
        'regular house cleaners decatur alabama',
      ],
    },
  },

  // ---------------------------------------------------------------------------
  // Deep House Cleaning — Decatur
  // ---------------------------------------------------------------------------
  {
    id: 'decatur-al__deep-house-cleaning',
    serviceId: 'deep-house-cleaning',
    locationId: 'decatur-al',
    urlPath: '/decatur-al/services/deep-house-cleaning/',
    isAvailable: true,
    publicationStatus: 'published',
    headline: 'Deep House Cleaning in Decatur, Alabama',
    subheadline:
      'A 47-point top-to-bottom reset for Victorian, Craftsman, and modern homes across Decatur’s 35601 and 35603 ZIP codes.',
    introParagraphs: [
      'Older Decatur houses collect dust in places a quick weekly wipe never reaches: tall door casings, deep baseboards, the tops of picture rails, and decades-old grout lines. Newer homes near Burningtree and south of the Beltline have their own trouble spots, like builder-grade cabinet fronts that show fingerprints and fan blades that gather a fuzzy coat.',
      'Our 47-point Deep House Cleaning covers every task on the 37-point recurring list, then adds hand-wiped baseboards, interior doors and frames, cabinet exteriors, switch plates and outlet covers, ceiling fans, and scrubbed tile grout. A two-person team works room by room with HEPA vacuums and color-coded microfiber so bathroom cloths never touch kitchen surfaces.',
    ],
    localCustomerGuidance:
      'Decatur homeowners often book a deep clean before hosting family for the holidays, ahead of the Historic Decatur Christmas Tour season, after a long summer of lake and pool traffic, or as the first visit before recurring service begins.',
    neighborhoodSpotlight: [
      'Victorian & Craftsman Homes in Old Decatur (35601)',
      'Albany Bungalows Near Delano Park (35601)',
      'Burningtree Golf-Course & Hillside Homes (35603)',
    ],
    whyLocalHomeownersChoose: [
      {
        title: 'Detail Work Weekly Visits Skip',
        detail:
          'Baseboards, door frames, switch plates, cabinet fronts, and grout all get dedicated hand attention.',
      },
      {
        title: 'Care for Original Woodwork',
        detail:
          'Specialists test products on a small area first and use soft microfiber on aged trim and hardwood.',
      },
      {
        title: '48-Hour Re-Clean Promise',
        detail:
          'If any of the 47 points falls short, report it within 48 hours and we return to make it right.',
      },
    ],
    includedSummary: [
      'Everything on the 37-point recurring checklist, room by room',
      'Hand-wiped baseboards, interior doors and frames, cabinet exteriors, and switch plates',
      'Ceiling fan blades detailed and bathroom and kitchen tile grout scrubbed',
    ],
    localSchedulingNote:
      'Deep cleans for Decatur (35601, 35603) are booked Monday – Friday, with Saturday appointments when available.',
    image: {
      src: '/images/team-cabinet-detail.jpg',
      webp: '/images/team-cabinet-detail.webp',
      webpMobile: '/images/team-cabinet-detail-640w.webp',
      alt: 'Mojo Cleaning specialist hand-wiping kitchen cabinet fronts during a deep clean in Decatur, AL',
      width: 1280,
      height: 714,
      caption: '47-point deep house cleaning for Decatur homes old and new.',
    },
    faqs: [
      {
        id: 'faq-sl-dec-deep-1',
        question: 'How long does a deep clean take in a large historic Decatur home?',
        answer:
          'Time depends on square footage, ceiling height, and how much detail work the trim needs. We estimate it from your home details when quoting, and two specialists split the rooms to keep the visit efficient.',
        category: 'service_location',
        serviceId: 'deep-house-cleaning',
        locationId: 'decatur-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-dec-deep-2',
        question: 'Will you scrub the grout in an older Decatur bathroom with vintage tile?',
        answer:
          'Yes. Grout scrubbing is part of the 47-point list. On vintage or cracked tile we use gentler brushes and products and will point out any spots where grout is failing rather than forcing it.',
        category: 'service_location',
        serviceId: 'deep-house-cleaning',
        locationId: 'decatur-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-dec-deep-3',
        question: 'Can I request eco-friendly products for a deep clean in Decatur?',
        answer:
          'Yes. Mention it when you book and the team will bring non-toxic, eco-friendly products for your visit, which many families with young children or pets prefer.',
        category: 'service_location',
        serviceId: 'deep-house-cleaning',
        locationId: 'decatur-al',
        publicationStatus: 'published',
      },
    ],
    seo: {
      title: 'Deep House Cleaning in Decatur, AL | Mojo Cleaning',
      metaDescription:
        'Book a 47-point deep house cleaning in Decatur, AL (35601, 35603): baseboards, doors, cabinet fronts, fans & grout, plus a 48-hour re-clean guarantee.',
      canonicalPath: '/decatur-al/services/deep-house-cleaning/',
      primaryIntent: 'Book a one-time or seasonal deep house cleaning in Decatur, AL',
      primaryQuery: 'deep house cleaning decatur al',
      secondaryQueries: [
        'deep cleaning decatur al',
        'deep cleaning service decatur alabama',
        'one time deep clean decatur al',
        'spring cleaning service decatur al',
        'top to bottom house cleaning decatur al',
      ],
    },
  },

  // ---------------------------------------------------------------------------
  // Move-In Cleaning — Decatur
  // ---------------------------------------------------------------------------
  {
    id: 'decatur-al__move-in-cleaning',
    serviceId: 'move-in-cleaning',
    locationId: 'decatur-al',
    urlPath: '/decatur-al/services/move-in-cleaning/',
    isAvailable: true,
    publicationStatus: 'published',
    headline: 'Move-In Cleaning in Decatur, Alabama',
    subheadline:
      'A 56-point empty-home clean, inside cabinets, drawers, closets, oven, and fridge, before you unpack in Decatur (35601 & 35603).',
    introParagraphs: [
      'Buying a house in Decatur or signing a lease near the river? Before the first box comes off the truck, it helps to know every shelf and drawer has been wiped by someone other than the previous owner. That matters even more in older homes, where pantries and built-ins can hold years of dust.',
      'Our 56-point Move-In Cleaning is designed for vacant properties. The team vacuums and wet-wipes the inside of every kitchen cabinet, drawer, and pantry shelf, cleans the oven and refrigerator inside and out, wipes closet shelving and bathroom vanities, details window blinds, and finishes with baseboards and floors throughout.',
    ],
    localCustomerGuidance:
      'Schedule the clean between closing or key handoff and moving day, and confirm the water and power are on. If you are relocating from out of state, a lockbox code lets us finish before you even arrive in Decatur.',
    neighborhoodSpotlight: [
      'Historic Home Purchases in Old Decatur & Albany (35601)',
      'Southwest Decatur & Burningtree Closings (35603)',
      'Rentals Along the Beltline & 6th Avenue Corridors',
    ],
    whyLocalHomeownersChoose: [
      {
        title: 'Shelves Clean Before Dishes Go In',
        detail:
          'Inside every cabinet, drawer, pantry shelf, and closet is wiped so you can unpack straight away.',
      },
      {
        title: 'Appliances Cleaned Inside',
        detail:
          'Oven and refrigerator interiors are part of the standard 56-point move-in scope, not an add-on.',
      },
      {
        title: 'Built for Long-Distance Moves',
        detail:
          'Remote access instructions and an end-of-visit update help buyers who are still on the road.',
      },
    ],
    includedSummary: [
      'Inside all kitchen cabinets, drawers, and pantry shelving, plus oven and refrigerator interiors',
      'Bathroom vanities, showers, tubs, toilets, and mirrors cleaned and sanitized',
      'Closet shelves, window blinds, baseboards, doors, and every floor detailed',
    ],
    localSchedulingNote:
      'Move-in cleans for Decatur (35601, 35603) are scheduled Monday – Friday, with Saturdays by appointment around closing dates.',
    image: {
      src: '/images/team-living-room.jpg',
      webp: '/images/team-living-room.webp',
      webpMobile: '/images/team-living-room-640w.webp',
      alt: 'Freshly cleaned, move-in-ready living area in a Decatur, AL home',
      width: 1280,
      height: 714,
      caption: '56-point move-in cleaning so new Decatur homeowners can unpack right away.',
    },
    faqs: [
      {
        id: 'faq-sl-dec-movein-1',
        question: 'Can you clean inside old built-in cabinets and pantries in a historic Decatur house?',
        answer:
          'Yes. Built-ins, pantries, and original cabinetry are vacuumed and wet-wiped inside as part of the 56-point move-in checklist. Let us know about fragile shelf paper or finishes and we will work around them.',
        category: 'service_location',
        serviceId: 'move-in-cleaning',
        locationId: 'decatur-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-dec-movein-2',
        question: 'We are moving to Decatur for a job in Huntsville. Can you clean before we arrive?',
        answer:
          'Yes. Share the lockbox or smart-lock instructions from your agent or landlord, and the team will complete the move-in clean, secure the house, and send you a note when it is finished.',
        category: 'service_location',
        serviceId: 'move-in-cleaning',
        locationId: 'decatur-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-dec-movein-3',
        question: 'Do utilities need to be on for a Decatur move-in clean?',
        answer:
          'Yes. Running water and electricity are needed for the vacuums, lighting, and appliance cleaning, so please confirm utilities are active in your name before the scheduled date.',
        category: 'service_location',
        serviceId: 'move-in-cleaning',
        locationId: 'decatur-al',
        publicationStatus: 'published',
      },
    ],
    seo: {
      title: 'Move-In Cleaning in Decatur, AL | Mojo Cleaning',
      metaDescription:
        '56-point move-in cleaning in Decatur, AL (35601, 35603). Cabinets, drawers, closets, oven & fridge cleaned inside before you unpack. 48-hour guarantee.',
      canonicalPath: '/decatur-al/services/move-in-cleaning/',
      primaryIntent: 'Book a move-in house cleaning for a vacant home in Decatur, AL',
      primaryQuery: 'move in cleaning decatur al',
      secondaryQueries: [
        'move in house cleaning decatur alabama',
        'new home cleaning decatur al',
        'empty house cleaning decatur al',
      ],
    },
  },

  // ---------------------------------------------------------------------------
  // Move-Out Cleaning — Decatur
  // ---------------------------------------------------------------------------
  {
    id: 'decatur-al__move-out-cleaning',
    serviceId: 'move-out-cleaning',
    locationId: 'decatur-al',
    urlPath: '/decatur-al/services/move-out-cleaning/',
    isAvailable: true,
    publicationStatus: 'published',
    headline: 'Move-Out Cleaning in Decatur, Alabama',
    subheadline:
      'Empty-home turnover cleaning on a 56-point checklist, with an itemized receipt for Decatur landlords and property managers.',
    introParagraphs: [
      'When the moving truck pulls away from a Decatur rental or a house you just sold, what remains is usually the hardest cleaning: crumbs in drawer tracks, a greasy range hood, dusty blinds, and scuffed baseboards that were hidden behind furniture for years.',
      'Mojo Cleaning’s 56-point Move-Out Cleaning tackles that empty-house list in one visit. We clean inside and outside all cabinets and drawers, the oven, and the refrigerator; wipe closet shelving and vanities; wet-wipe blinds; hand-detail baseboards and doors; and mop every floor. You receive an itemized receipt to share with your landlord or property manager.',
    ],
    localCustomerGuidance:
      'Book after the last box is out and keep utilities connected through the appointment. The receipt documents the work performed, but final security deposit decisions always rest with your landlord.',
    neighborhoodSpotlight: [
      'Lease-End Move-Outs Across 35601',
      'Home Sales in Burningtree & Southwest Decatur (35603)',
      'Rental Turnovers Near the Beltline (AL-67)',
    ],
    whyLocalHomeownersChoose: [
      {
        title: 'Walk-Through Focus Areas Covered',
        detail:
          'Oven, fridge, cabinet interiors, blinds, and baseboards are the spots landlords tend to check first.',
      },
      {
        title: 'Itemized Receipt Included',
        detail:
          'A written record of the 56-point turnover helps tenants and owners document the move-out.',
      },
      {
        title: 'Return Visit if Needed',
        detail:
          'Report a missed checklist item within 48 hours and the team comes back to re-clean it free.',
      },
    ],
    includedSummary: [
      'Inside and outside of every cabinet, drawer, and closet shelf',
      'Oven, refrigerator, and freezer interiors cleaned; range hood degreased',
      'Wet-wiped blinds, hand-detailed baseboards and doors, and all floors vacuumed and mopped',
    ],
    localSchedulingNote:
      'Move-out cleans across Decatur (35601, 35603) run Monday – Friday, with Saturday slots by appointment for tight lease deadlines.',
    image: {
      src: '/images/team-cabinet-detail.jpg',
      webp: '/images/team-cabinet-detail.webp',
      webpMobile: '/images/team-cabinet-detail-640w.webp',
      alt: 'Specialist cleaning inside empty kitchen cabinets during a move-out clean in Decatur, AL',
      width: 960,
      height: 1280,
      caption: 'Turnover-ready move-out cleaning with itemized receipts in Decatur.',
    },
    faqs: [
      {
        id: 'faq-sl-dec-moveout-1',
        question: 'Will a move-out clean guarantee I get my Decatur deposit back?',
        answer:
          'No cleaning company can promise that, because deposit decisions belong to your landlord. What we provide is a thorough 56-point turnover and an itemized receipt that shows exactly what was cleaned.',
        category: 'service_location',
        serviceId: 'move-out-cleaning',
        locationId: 'decatur-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-dec-moveout-2',
        question: 'Do you work with Decatur property managers on rental turnovers?',
        answer:
          'Yes. Property managers and landlords can book turnovers directly, share lockbox access, and receive the itemized receipt for their records once the unit is finished.',
        category: 'service_location',
        serviceId: 'move-out-cleaning',
        locationId: 'decatur-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-dec-moveout-3',
        question: 'I already moved away from Decatur. Can you still handle the move-out clean?',
        answer:
          'Yes. Leave a key in a lockbox or arrange access with your landlord or agent, and we will complete the clean, lock up, and email you the receipt.',
        category: 'service_location',
        serviceId: 'move-out-cleaning',
        locationId: 'decatur-al',
        publicationStatus: 'published',
      },
    ],
    seo: {
      title: 'Move-Out Cleaning in Decatur, AL | Mojo Cleaning',
      metaDescription:
        'Move-out cleaning in Decatur, AL (35601, 35603) on a 56-point list: inside oven, fridge & cabinets, blinds and baseboards, with an itemized receipt.',
      canonicalPath: '/decatur-al/services/move-out-cleaning/',
      primaryIntent: 'Book a move-out or rental turnover cleaning in Decatur, AL',
      primaryQuery: 'move out cleaning decatur al',
      secondaryQueries: [
        'move out cleaning service decatur alabama',
        'rental turnover cleaning decatur al',
        'end of lease cleaning decatur al',
        'apartment move out cleaning decatur al',
      ],
    },
  },

  // ---------------------------------------------------------------------------
  // Post-Construction Cleaning — Decatur
  // ---------------------------------------------------------------------------
  {
    id: 'decatur-al__post-construction-cleaning',
    serviceId: 'post-construction-cleaning',
    locationId: 'decatur-al',
    urlPath: '/decatur-al/services/post-construction-cleaning/',
    isAvailable: true,
    publicationStatus: 'published',
    headline: 'Post-Construction Cleaning in Decatur, Alabama',
    subheadline:
      'Multi-pass HEPA removal of drywall and sawdust after historic restorations, remodels, and new builds in Decatur.',
    introParagraphs: [
      'Restoring a Victorian in Old Decatur, gutting a 1970s kitchen off the Beltline, or closing on new construction in 35603 all end the same way: a fine film of drywall dust and sawdust settles on every ledge, inside every drawer, and deep in floor seams and vent covers.',
      'Our Post-Construction Cleaning uses multiple passes to pull that dust out instead of smearing it around. Specialists HEPA-vacuum from ceilings and fixtures down to baseboards, follow with damp microfiber on cabinets, trim, sills, and doors, clean inside drawers and closets, and finish with careful floor care that protects new finishes.',
    ],
    localCustomerGuidance:
      'Book once the contractor has finished sanding, painting, and grouting and has hauled away the heavy debris. In older homes with plaster walls, mention any restored surfaces so we can plan the gentlest approach.',
    neighborhoodSpotlight: [
      'Historic Restorations in Old Decatur & Albany (35601)',
      'Kitchen & Bath Remodels Along the Beltline Corridor',
      'New Construction in Southwest Decatur (35603)',
    ],
    whyLocalHomeownersChoose: [
      {
        title: 'Dust Removed, Not Moved',
        detail:
          'HEPA vacuuming before any wet work keeps fine drywall powder from turning into streaks.',
      },
      {
        title: 'Gentle on Fresh Finishes',
        detail:
          'Soft microfiber and suitable products protect new counters, fixtures, glass, and refinished floors.',
      },
      {
        title: 'Ready to Live In',
        detail:
          'Kitchens and baths are sanitized after dust removal so you can move furniture back right away.',
      },
    ],
    includedSummary: [
      'Top-to-bottom HEPA vacuuming of fixtures, vents, ledges, trim, and baseboards',
      'Inside and outside of cabinets, drawers, vanities, and closet shelves wiped clean',
      'Kitchen and bath sanitizing followed by multi-pass floor cleaning',
    ],
    localSchedulingNote:
      'Post-construction visits for Decatur homeowners and builders are scheduled Monday – Friday, with Saturdays by appointment.',
    image: {
      src: '/images/team-post-construction.jpg',
      webp: '/images/team-post-construction.webp',
      webpMobile: '/images/team-post-construction-640w.webp',
      alt: 'Mojo Cleaning team removing construction dust from a renovated room in Decatur, AL',
      width: 1280,
      height: 714,
      caption: 'After-remodel and new-build dust removal for Decatur homes.',
    },
    faqs: [
      {
        id: 'faq-sl-dec-post-1',
        question: 'Can you clean up after a historic restoration in Old Decatur or Albany?',
        answer:
          'Yes. We plan restoration cleanups around delicate plaster, refinished hardwood, and original trim, using HEPA vacuuming first and light damp wiping after so restored surfaces are not scratched.',
        category: 'service_location',
        serviceId: 'post-construction-cleaning',
        locationId: 'decatur-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-dec-post-2',
        question: 'Why does post-construction dust keep coming back after one wipe?',
        answer:
          'Drywall particles are extremely fine and resettle from vents, fixtures, and high ledges. That is why our process uses several top-down passes with HEPA filtration before damp microfiber finishing.',
        category: 'service_location',
        serviceId: 'post-construction-cleaning',
        locationId: 'decatur-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-dec-post-3',
        question: 'Can builders or contractors book post-construction cleaning in Decatur?',
        answer:
          'Yes. Builders, remodelers, and homeowners can all schedule a visit. Share the scope, square footage, and access details, and we will prepare a quote for the project.',
        category: 'service_location',
        serviceId: 'post-construction-cleaning',
        locationId: 'decatur-al',
        publicationStatus: 'published',
      },
    ],
    seo: {
      title: 'Post-Construction Cleaning in Decatur, AL | Mojo Cleaning',
      metaDescription:
        'Post-construction cleaning in Decatur, AL (35601, 35603): multi-pass HEPA drywall and sawdust removal after remodels, restorations and new builds.',
      canonicalPath: '/decatur-al/services/post-construction-cleaning/',
      primaryIntent: 'Book post-construction or renovation cleaning in Decatur, AL',
      primaryQuery: 'post construction cleaning decatur al',
      secondaryQueries: [
        'construction cleanup decatur al',
        'renovation cleaning decatur alabama',
        'after remodel cleaning decatur al',
      ],
    },
  },
];
