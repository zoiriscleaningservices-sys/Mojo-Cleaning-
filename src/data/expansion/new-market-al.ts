import type { LocationEntity, LocationServiceEntity } from '../entities';

/**
 * NEW MARKET, AL (ZIP 35761) — Expansion location + 5 service-location pages.
 * Local facts verified via web search (see writer report): ZIP 35761, Madison County CDP,
 * early settlement (Criner brothers, 1804) along the Mountain Fork of the Flint River,
 * New Market Historic District (NRHP 2004, ~450 acres, Mountain Fork Creek / College Street /
 * Winchester Road / Cochran Street), Winchester Road as the historic Huntsville–Winchester route,
 * Buckhorn High School and Buckhorn Middle School on Winchester Road, New Market Elementary on
 * College Street, Buckhorn Tavern history, rural roads (Maysville Road, Hurricane Road,
 * Old Winchester Road) with acreage tracts, Alabama record low of -27°F (Jan 30, 1966).
 */

export const NEW_MARKET_AL_LOCATION: LocationEntity = {
  id: 'new-market-al',
  slug: 'new-market-al',
  urlPath: '/new-market-al/',
  name: 'New Market, AL',
  fullStateName: 'New Market, Alabama',
  city: 'New Market',
  state: 'Alabama',
  stateAbbr: 'AL',
  county: 'Madison County',
  regionLabel: 'Northeast Madison County • Winchester Road, Historic District & Mountain Fork (35761)',
  isPrimaryHub: false,
  verifiedServiceArea: true,
  zipCodes: ['35761'],
  neighborhoods: [
    'New Market Historic District & College Street (35761)',
    'Winchester Road & the Buckhorn Schools Corridor (35761)',
    'Maysville Road Farms & Acreage (35761)',
    'Hurricane Road & Upper Hurricane Creek (35761)',
    'Mountain Fork Creek & Old Winchester Road (35761)',
  ],
  directoryCardSummary:
    'House cleaning for New Market (35761): historic homes near College Street, farmhouses on Maysville and Hurricane Roads, and newer custom builds along Winchester Road.',
  shortSummary:
    'Recurring cleaning, 47-point deep cleans, move-in/move-out turnovers, and post-construction cleanup for homes throughout New Market, AL 35761.',
  localIntroduction: [
    'New Market is one of the oldest settlements in Madison County. Pioneers from Tennessee put down roots along the Mountain Fork of the Flint River in 1804, and by the 1820s the village had become a trading stop on the road between Huntsville and Winchester, Tennessee. That same route, Winchester Road, is still the main way in and out of town, and the roughly 450-acre New Market Historic District keeps the 19th-century streets around College Street and Mountain Fork Creek recognizable.',
    'Beyond the old village, 35761 opens into rolling farmland, wooded hollows, and multi-acre homesites off Maysville Road, Hurricane Road, and Old Winchester Road. Mojo Cleaning sends insured two-person teams out from Huntsville to all of it, whether the job is a careful clean of a house with original wood trim or a dust-heavy reset of a new custom home on five acres.',
  ],
  localHousingContext:
    'New Market homes range from antebellum, Gothic Revival, and Queen Anne-era houses inside the Historic District to mid-century farmhouses on working land, plus newer brick and custom-built homes (including land-and-home packages with no HOA) on larger tracts along Winchester Road, Maysville Road, and Hurricane Road.',
  commuteAndLifestyleContext:
    'Winchester Road carries most New Market commuters southwest toward Huntsville, Cummings Research Park, and Redstone Arsenal. With a longer drive each way, many households prefer cleaning visits during the workday, using a keypad or lockbox so nobody has to rush home.',
  serviceAvailabilityNote:
    'New Market (35761) is served on weekday routes Monday through Friday, 8:00 AM to 6:00 PM, with Saturday visits by appointment. Mojo Cleaning has no office in New Market; our teams travel to your home with all supplies.',
  mapEmbedUrl: 'https://maps.google.com/maps?q=New+Market,+AL&t=&z=12&ie=UTF8&iwloc=&output=embed',
  googleMapsUrl: 'https://www.google.com/maps/place/New+Market,+AL/',
  latitude: 34.9061,
  longitude: -86.4261,
  availableServiceIds: [
    'recurring-residential-cleaning',
    'deep-house-cleaning',
    'move-in-cleaning',
    'move-out-cleaning',
    'post-construction-cleaning',
  ],
  nearbyLocationIds: ['hazel-green-al', 'meridianville-al', 'brownsboro-al', 'huntsville-al'],
  heroImage: {
    src: '/images/team-pendant-care.jpg',
    webp: '/images/team-pendant-care.webp',
    webpMobile: '/images/team-pendant-care-640w.webp',
    alt: 'Mojo Cleaning specialist carefully dusting a light fixture in a New Market, AL home',
    width: 1280,
    height: 714,
    caption: 'Thoughtful house cleaning for historic, rural, and newer homes across New Market (35761).',
  },
  secondaryImage: {
    src: '/images/team-living-room.jpg',
    webp: '/images/team-living-room.webp',
    webpMobile: '/images/team-living-room-640w.webp',
    alt: 'Two Mojo Cleaning specialists refreshing a family living room in New Market, Alabama',
    width: 960,
    height: 1280,
    caption: 'Living-area care for New Market households in ZIP 35761.',
  },
  homepageContent: {
    heroEyebrow: 'New Market, Alabama (35761) • Residential Cleaning',
    heroHeadline: 'Home Cleaning & Maid Services for New Market, Alabama',
    heroSubheadline:
      'Historic houses near College Street, farmhouses out Maysville Road, and new custom builds along Winchester Road all get the same careful, checklist-driven clean. Book recurring visits, a deep clean, a move-in or move-out turnover, or post-construction cleanup.',
    heroSupportingNote:
      'Mojo Cleaning LLC: insured, bonded, background-checked specialists, all supplies included, eco-friendly products on request, and our 48-Hour Happiness Guarantee.',
    valuePropHeading: 'Why New Market Families Book Mojo Cleaning',
    valuePropLead:
      'Out here, a house might be 150 years old or brand new, and it might sit at the end of a long gravel drive. We plan for that before we arrive.',
    valuePropPillars: [
      {
        title: 'Gentle With Older Homes',
        description:
          'Original trim, older wood floors, and vintage fixtures in Historic District homes are cleaned with soft microfiber and mild products rather than harsh abrasives.',
        metricOrBadge: 'Historic-Home Care',
      },
      {
        title: 'Ready for Rural Properties',
        description:
          'We confirm gate codes, parking, driveway access, and outdoor animals ahead of time so the team can work efficiently on acreage homes.',
        metricOrBadge: 'All of 35761',
      },
      {
        title: 'Everything Brought With Us',
        description:
          'HEPA vacuums, color-coded microfiber, and professional supplies come on every visit. You never need to leave anything out.',
        metricOrBadge: 'Supplies Included',
      },
    ],
    aboutPreviewHeading: 'Dependable Cleaning for a Historic Corner of Madison County',
    aboutPreviewParagraphs: [
      'Mojo Cleaning is headquartered in Huntsville and travels up Winchester Road to serve New Market. Each specialist is background-checked, insured, and bonded, and works from a written checklist for every room.',
      'Some New Market clients want a monthly visit to keep a big farmhouse manageable; others need a one-time deep clean before family arrives for a Buckhorn graduation or the holidays. We shape the checklist around the house and the household.',
    ],
    aboutDistinctiveNote:
      'Every New Market cleaning is covered by our 48-Hour Happiness Guarantee: report a missed checklist item within 48 hours and we return to re-clean it free.',
    serviceSectionHeading: 'Residential Cleaning Services in New Market',
    serviceSectionIntro:
      'All five Mojo Cleaning services are available throughout the 35761 ZIP, from the Historic District out to the farms along Maysville and Hurricane Roads.',
    checklistPreviewHeading: 'What Our New Market Checklists Cover',
    checklistPreviewLead:
      'Review the 37-point recurring list, the 47-point deep clean, and the 56-point move-in/move-out standard room by room.',
    reviewsSectionHeading: 'Client Feedback and Our New Market Guarantee',
    reviewsSectionNote:
      'See feedback from verified clients and how the 48-Hour Happiness Guarantee applies to every New Market appointment.',
    faqSectionHeading: 'New Market House Cleaning FAQs',
    quoteSectionHeading: 'Request a New Market Cleaning Quote',
    quoteSectionLead:
      'Share your New Market home details, including age of the home, square footage, pets, and driveway or gate notes, for a personalized quote.',
  },
  aboutContent: {
    heroEyebrow: 'About Mojo Cleaning • Serving New Market, Alabama (35761)',
    heroHeadline: 'About Our House Cleaning Service in New Market, Alabama',
    heroLead:
      'Mojo Cleaning LLC brings insured, background-checked cleaning teams from Huntsville to New Market homes, from the Historic District to farmland along the Mountain Fork.',
    philosophyHeading: 'Cleaning That Respects Old Houses and Open Land',
    philosophyParagraphs: [
      'New Market has deep roots: a Historic District listed on the National Register, churches dating to the 1800s, and families who have farmed the surrounding valleys for generations. Many homes here carry history, and their owners expect care rather than speed.',
      'We meet that with consistent two-specialist teams, documented checklists, HEPA vacuums that trap fine dust, and eco-friendly, non-toxic products whenever you ask. If something needs special handling, such as old plaster, delicate fixtures, or unsealed wood, tell us and we will plan around it.',
    ],
    localCommitmentHeading: 'Working Around Long Drives and Busy Schedules',
    localCommitmentParagraphs: [
      'For many New Market residents, the workday starts with a drive down Winchester Road. Daytime appointments with keypad, smart-lock, or lockbox entry let the house get cleaned while you are at work, and your access details stay private.',
      'For properties out on Maysville Road, Hurricane Road, or other county roads, we note gates, long driveways, and outdoor animals in advance so your appointment starts on time.',
    ],
    standardsList: [
      {
        title: 'Coverage Across 35761',
        detail: 'Weekday routes include the Historic District, Winchester Road, Maysville Road, Hurricane Road, and Old Winchester Road.',
      },
      {
        title: 'Written Room Checklists',
        detail: '37, 47, or 56 points depending on the service, customized to your rooms and priorities.',
      },
      {
        title: 'Insured, Bonded, Background-Checked',
        detail: 'Every specialist is screened and trained before visiting a New Market home.',
      },
      {
        title: '48-Hour Happiness Guarantee',
        detail: 'Tell us about a missed checklist item within 48 hours and the team returns to re-clean it free.',
      },
    ],
    serviceAreaClarification:
      'Mojo Cleaning LLC is a service-area business based in Huntsville, Alabama. We do not operate an office or storefront in New Market; our insured teams travel to homes throughout ZIP 35761 with all supplies and equipment.',
  },
  faqs: [
    {
      id: 'faq-loc-nmk-1',
      question: 'Do you clean older homes inside the New Market Historic District?',
      answer:
        'Yes. For older homes near College Street, Cochran Street, and Mountain Fork Creek, we use soft microfiber and mild products, and we ask you to point out any original finishes, fragile fixtures, or surfaces you would like handled a particular way.',
      category: 'location',
      locationId: 'new-market-al',
      publicationStatus: 'published',
    },
    {
      id: 'faq-loc-nmk-2',
      question: 'Our New Market place is several miles out on Maysville Road. Is it still in your service area?',
      answer:
        'Yes. We serve the whole 35761 ZIP, including farms and acreage along Maysville Road, Hurricane Road, and Old Winchester Road. Let us know about gates, long drives, or where to park when you book.',
      category: 'location',
      locationId: 'new-market-al',
      publicationStatus: 'published',
    },
    {
      id: 'faq-loc-nmk-3',
      question: 'Can you schedule around school drop-off and pick-up traffic near the Buckhorn schools on Winchester Road?',
      answer:
        'When your schedule allows, we can set an arrival window that avoids the busiest school-traffic times along Winchester Road. Mention your preference in the quote request and we will do our best to match it.',
      category: 'location',
      locationId: 'new-market-al',
      publicationStatus: 'published',
    },
    {
      id: 'faq-loc-nmk-4',
      question: 'Our farmhouse has a mudroom that takes a beating from boots and dogs. Can it get extra attention?',
      answer:
        'Yes. Checklists are customizable, so you can ask the team to spend more time on a mudroom, back entry, or laundry area and less on rooms you rarely use.',
      category: 'location',
      locationId: 'new-market-al',
      publicationStatus: 'published',
    },
  ],
  seo: {
    title: 'House Cleaning & Maid Service in New Market, AL | Mojo',
    metaDescription:
      'House cleaning in New Market, AL 35761 for historic, farm and new homes. Insured teams follow a written checklist, backed by a 48-hour re-clean guarantee.',
    canonicalPath: '/new-market-al/',
    primaryIntent: 'Hire a residential house cleaning service in New Market, AL',
    primaryQuery: 'house cleaning new market al',
    secondaryQueries: [
      'cleaning services new market al',
      'maid service new market al',
      'house cleaners new market al',
      'deep cleaning new market al',
      'move out cleaning new market al',
      'home cleaning 35761',
    ],
  },
  publicationStatus: 'published',
};

export const NEW_MARKET_AL_SERVICE_LOCATIONS: LocationServiceEntity[] = [
  // ---------------------------------------------------------------------------
  // 1. Recurring Residential Cleaning — New Market
  // ---------------------------------------------------------------------------
  {
    id: 'new-market-al__recurring-residential-cleaning',
    serviceId: 'recurring-residential-cleaning',
    locationId: 'new-market-al',
    urlPath: '/new-market-al/services/recurring-residential-cleaning/',
    isAvailable: true,
    publicationStatus: 'published',
    headline: 'Recurring House Cleaning in New Market, Alabama',
    subheadline:
      'Scheduled maid service every week, every other week, or once a month for New Market homes in 35761, without a long-term contract.',
    introParagraphs: [
      'A large farmhouse or a two-story home on acreage can take a full weekend to clean properly. Recurring service hands that job to a trained team, so evenings after the drive home on Winchester Road and Saturdays on the land are yours again.',
      'Every visit runs through our 37-point maintenance checklist. Kitchens get sanitized counters, sinks, and appliance fronts; bathrooms are scrubbed from mirrors to floors; bedrooms and living areas are dusted, including fans and sills; and floors are HEPA-vacuumed and mopped. You pick the frequency and can change it whenever you need to.',
    ],
    localCustomerGuidance:
      'Monthly visits work well for smaller New Market households, while families with kids at Buckhorn or New Market Elementary, or with dogs that come in from the field, often choose weekly or bi-weekly care.',
    neighborhoodSpotlight: [
      'Historic District Homes Near College Street (35761)',
      'Winchester Road Family Homes (35761)',
      'Maysville Road & Hurricane Road Farmhouses (35761)',
    ],
    whyLocalHomeownersChoose: [
      {
        title: 'Your Schedule, Your Terms',
        detail:
          'Weekly, bi-weekly, or monthly, with no long-term contract. Pause for harvest season or a trip and pick back up later.',
      },
      {
        title: 'Room Lists You Control',
        detail:
          'Emphasize the mudroom, skip the formal parlor, or rotate guest rooms. The checklist adapts to how your New Market home is used.',
      },
      {
        title: 'Free Re-Clean Within 48 Hours',
        detail:
          'If a checklist item is overlooked, let us know within 48 hours and we return to take care of it at no charge.',
      },
    ],
    includedSummary: [
      '37 maintenance tasks spanning kitchen, bathrooms, bedrooms, and shared living areas',
      'Counters, sinks, showers, tubs, and toilets sanitized; appliance exteriors wiped down',
      'Fans, sills, and furniture dusted, with HEPA vacuuming and mopping throughout',
    ],
    localSchedulingNote:
      'Recurring appointments in New Market (35761) run Monday through Friday, with Saturday visits by appointment.',
    image: {
      src: '/images/team-cabinet-detail.jpg',
      webp: '/images/team-cabinet-detail.webp',
      webpMobile: '/images/team-cabinet-detail-640w.webp',
      alt: 'Specialist wiping kitchen cabinetry during a recurring cleaning visit in New Market, AL',
      width: 1280,
      height: 714,
      caption: 'Recurring weekly, bi-weekly, and monthly cleaning in New Market, AL (35761).',
    },
    faqs: [
      {
        id: 'faq-sl-nmk-rec-1',
        question: 'Our New Market farmhouse is large but we only use part of it. Can recurring visits focus on the rooms we live in?',
        answer:
          'Yes. You can limit the recurring checklist to the kitchen, bathrooms, and rooms you use daily, then add closed-off rooms only when guests are coming.',
        category: 'service_location',
        serviceId: 'recurring-residential-cleaning',
        locationId: 'new-market-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-nmk-rec-2',
        question: 'Can we switch from bi-weekly to monthly cleaning in New Market during slower seasons?',
        answer:
          'Of course. There is no long-term contract, so you can change frequency, pause, or resume service whenever your household needs shift.',
        category: 'service_location',
        serviceId: 'recurring-residential-cleaning',
        locationId: 'new-market-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-nmk-rec-3',
        question: 'Do we need to be home for our recurring cleaning in New Market?',
        answer:
          'No. Most clients share a keypad, smart-lock, or lockbox code so the team can clean during the workday. Access details are kept confidential.',
        category: 'service_location',
        serviceId: 'recurring-residential-cleaning',
        locationId: 'new-market-al',
        publicationStatus: 'published',
      },
    ],
    seo: {
      title: 'Recurring House Cleaning in New Market, AL | Mojo Cleaning',
      metaDescription:
        'Recurring house cleaning in New Market, AL 35761: weekly, bi-weekly or monthly visits on a 37-point checklist. No contracts, supplies included, guaranteed.',
      canonicalPath: '/new-market-al/services/recurring-residential-cleaning/',
      primaryIntent: 'Book recurring weekly or bi-weekly house cleaning in New Market, AL',
      primaryQuery: 'recurring house cleaning new market al',
      secondaryQueries: [
        'weekly house cleaning new market al',
        'biweekly maid service new market al',
        'monthly house cleaning new market alabama',
        'regular cleaning service 35761',
      ],
    },
  },
  // ---------------------------------------------------------------------------
  // 2. Deep House Cleaning — New Market
  // ---------------------------------------------------------------------------
  {
    id: 'new-market-al__deep-house-cleaning',
    serviceId: 'deep-house-cleaning',
    locationId: 'new-market-al',
    urlPath: '/new-market-al/services/deep-house-cleaning/',
    isAvailable: true,
    publicationStatus: 'published',
    headline: 'Deep House Cleaning in New Market, Alabama',
    subheadline:
      'A 47-point detailed clean for New Market homes: baseboards, doors and frames, cabinet exteriors, switch plates, ceiling fans, and grout.',
    introParagraphs: [
      'Older houses collect dust in places newer ones do not: tall baseboards, deep window casings, paneled doors, and decades-old tile. Rural homes off Hurricane Road or Maysville Road add tracked-in dirt and pollen drifting from open fields. A deep clean catches up on all of it in one visit.',
      'Our 47-point deep clean starts with every task on the recurring checklist and adds the detail work: baseboards and interior doors wiped by hand, door frames and switch plates cleaned, kitchen and bath cabinet fronts wiped down, ceiling fans cleared, and grout scrubbed in showers and on tile floors.',
    ],
    localCustomerGuidance:
      'New Market homeowners book deep cleans before hosting holidays or family events, at the change of seasons, before putting a home on the market, or as the starting point for a recurring plan.',
    neighborhoodSpotlight: [
      'Historic District Homes Along Cochran & College Streets (35761)',
      'Farmhouses Off Hurricane Road (35761)',
      'Acreage Homes Along Old Winchester Road (35761)',
    ],
    whyLocalHomeownersChoose: [
      {
        title: 'Detail Work Older Homes Need',
        detail:
          'Tall baseboards, paneled doors, and trim are wiped by hand instead of being skipped.',
      },
      {
        title: 'Fine-Dust Capture',
        detail:
          'HEPA vacuums and color-coded microfiber trap dust and pollen so it does not resettle on clean surfaces.',
      },
      {
        title: '48-Hour Happiness Guarantee',
        detail:
          'Spot something missed? Report it within 48 hours for a free return re-clean.',
      },
    ],
    includedSummary: [
      'All 37 recurring tasks plus 10 deep-detail additions',
      'Baseboards, interior doors, door frames, switch plates, and cabinet exteriors hand-wiped',
      'Ceiling fans cleared and tile grout scrubbed in showers and on floors',
    ],
    localSchedulingNote:
      'Deep cleans in New Market (35761) are booked weekdays, with Saturday appointments available on request.',
    image: {
      src: '/images/team-living-room.jpg',
      webp: '/images/team-living-room.webp',
      webpMobile: '/images/team-living-room-640w.webp',
      alt: 'Specialists deep cleaning a living room with baseboard and fan detailing in New Market, AL',
      width: 1280,
      height: 714,
      caption: '47-point deep house cleaning across New Market, AL.',
    },
    faqs: [
      {
        id: 'faq-sl-nmk-deep-1',
        question: 'Our New Market home has tall original baseboards and paneled doors. Are those part of the deep clean?',
        answer:
          'Yes. Hand-wiping baseboards, interior doors, and door frames is part of the 47-point deep clean, and we use gentle microfiber on older painted or stained wood.',
        category: 'service_location',
        serviceId: 'deep-house-cleaning',
        locationId: 'new-market-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-nmk-deep-2',
        question: 'Is a deep clean worth it before listing a New Market farmhouse for sale?',
        answer:
          'It is a sensible step before listing photos and showings, since it covers the baseboards, cabinet fronts, grout, and fixtures that buyers notice. It can be scheduled as a one-time visit.',
        category: 'service_location',
        serviceId: 'deep-house-cleaning',
        locationId: 'new-market-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-nmk-deep-3',
        question: 'Can I request eco-friendly products for a deep clean at my New Market home?',
        answer:
          'Yes. Eco-friendly, non-toxic products are available on request. Just mention it when you book so the team brings the right supplies.',
        category: 'service_location',
        serviceId: 'deep-house-cleaning',
        locationId: 'new-market-al',
        publicationStatus: 'published',
      },
    ],
    seo: {
      title: 'Deep House Cleaning in New Market, AL | Mojo Cleaning',
      metaDescription:
        '47-point deep house cleaning in New Market, AL 35761: baseboards, doors, cabinet fronts, fans and grout detailed by insured teams. 48-hour guarantee.',
      canonicalPath: '/new-market-al/services/deep-house-cleaning/',
      primaryIntent: 'Book a one-time or seasonal deep house cleaning in New Market, AL',
      primaryQuery: 'deep house cleaning new market al',
      secondaryQueries: [
        'deep cleaning new market al',
        'deep cleaning service new market alabama',
        'one-time deep clean 35761',
        'detailed house cleaning new market al',
      ],
    },
  },
  // ---------------------------------------------------------------------------
  // 3. Move-In Cleaning — New Market
  // ---------------------------------------------------------------------------
  {
    id: 'new-market-al__move-in-cleaning',
    serviceId: 'move-in-cleaning',
    locationId: 'new-market-al',
    urlPath: '/new-market-al/services/move-in-cleaning/',
    isAvailable: true,
    publicationStatus: 'published',
    headline: 'Move-In Cleaning in New Market, Alabama',
    subheadline:
      '56-point empty-house cleaning before you move into New Market: inside cabinets, drawers, pantry, closets, oven, fridge, and blinds.',
    introParagraphs: [
      'Buying in New Market often means taking on a home with history, whether that is a farmhouse that has sat empty during a sale or an older house near the Historic District with deep closets and built-in cabinets. Before you fill those shelves, they deserve a real cleaning.',
      'The 56-point move-in clean happens while the house is still empty. We vacuum and wipe inside every kitchen cabinet, drawer, and pantry shelf, clean the oven and refrigerator inside and out, detail closets and bathroom vanities, wet-wipe window blinds, and finish with baseboards, doors, and floors.',
    ],
    localCustomerGuidance:
      'Book the clean for the gap between closing and moving day, and confirm that electricity and water are connected. If you are on a well or a new utility account in 35761, double-check that water is running before the appointment.',
    neighborhoodSpotlight: [
      'Older Homes Near New Market Elementary & College Street (35761)',
      'Farm Properties Along Maysville Road (35761)',
      'Winchester Road Homes Near the Buckhorn Schools (35761)',
    ],
    whyLocalHomeownersChoose: [
      {
        title: 'Built-Ins and Deep Closets Cleaned',
        detail:
          'Interior shelves, cabinets, drawers, pantries, and closets are wiped before a single box is unpacked.',
      },
      {
        title: 'Appliances Cleaned Inside',
        detail:
          'Oven and refrigerator interiors are part of the standard 56-point checklist.',
      },
      {
        title: 'Guaranteed Results',
        detail:
          'Report a missed checklist item within 48 hours and the team returns to re-clean it free.',
      },
    ],
    includedSummary: [
      'Inside every kitchen cabinet, drawer, and pantry shelf, plus oven and refrigerator interiors',
      'Bathroom vanities inside and out, showers, tubs, toilets, and mirrors sanitized',
      'Closet shelving, wet-wiped blinds, baseboards, doors, and all floors detailed',
    ],
    localSchedulingNote:
      'Move-in cleans throughout New Market (35761) are available Monday through Friday, with Saturday appointments on request.',
    image: {
      src: '/images/team-pendant-care.jpg',
      webp: '/images/team-pendant-care.webp',
      webpMobile: '/images/team-pendant-care-640w.webp',
      alt: 'Specialist detailing a light fixture in an empty New Market, AL home before move-in',
      width: 1280,
      height: 714,
      caption: '56-point move-in cleaning for New Market, AL homes (35761).',
    },
    faqs: [
      {
        id: 'faq-sl-nmk-movein-1',
        question: 'The New Market farmhouse we bought sat vacant for months. Will a move-in clean handle the dust?',
        answer:
          'Yes. The 56-point move-in clean is designed for empty homes, covering cabinet and closet interiors, appliances, blinds, baseboards, and floors, with HEPA vacuums to capture settled dust.',
        category: 'service_location',
        serviceId: 'move-in-cleaning',
        locationId: 'new-market-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-nmk-movein-2',
        question: 'Our property in 35761 is on well water. Does that change anything for a move-in clean?',
        answer:
          'Only that running water needs to be available. Please confirm the well pump and electricity are working before the appointment so the team can clean sinks, tubs, and appliances.',
        category: 'service_location',
        serviceId: 'move-in-cleaning',
        locationId: 'new-market-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-nmk-movein-3',
        question: 'How soon should we book a move-in cleaning in New Market?',
        answer:
          'Contacting us about a week before closing gives the best chance of securing a time between key handoff and moving day. Call or text (256) 418-8199 to check availability.',
        category: 'service_location',
        serviceId: 'move-in-cleaning',
        locationId: 'new-market-al',
        publicationStatus: 'published',
      },
    ],
    seo: {
      title: 'Move-In Cleaning in New Market, AL | Mojo Cleaning',
      metaDescription:
        'Move-in cleaning in New Market, AL 35761 on our 56-point checklist: cabinets, drawers, closets, oven and fridge cleaned inside before you unpack.',
      canonicalPath: '/new-market-al/services/move-in-cleaning/',
      primaryIntent: 'Book a move-in house cleaning before unpacking in New Market, AL',
      primaryQuery: 'move in cleaning new market al',
      secondaryQueries: [
        'move-in house cleaning new market al',
        'empty home cleaning new market alabama',
        'new home cleaning 35761',
      ],
    },
  },
  // ---------------------------------------------------------------------------
  // 4. Move-Out Cleaning — New Market
  // ---------------------------------------------------------------------------
  {
    id: 'new-market-al__move-out-cleaning',
    serviceId: 'move-out-cleaning',
    locationId: 'new-market-al',
    urlPath: '/new-market-al/services/move-out-cleaning/',
    isAvailable: true,
    publicationStatus: 'published',
    headline: 'Move-Out Cleaning in New Market, Alabama',
    subheadline:
      'A 56-point turnover clean for New Market tenants, sellers, and landlords, finished with an itemized receipt.',
    introParagraphs: [
      'Leaving a rental in New Market, handing a family farmhouse to new owners, or turning over a property between tenants all end the same way: an empty house that needs a top-to-bottom clean before anyone walks through it.',
      'Move-out service follows our 56-point empty-home checklist. The team cleans inside the oven, refrigerator, every cabinet, drawer, and pantry shelf, and all closets; wet-wipes blinds; hand-details baseboards and doors; and cleans floors wall to wall. When the job is done, you get an itemized receipt to share with your landlord or property manager.',
    ],
    localCustomerGuidance:
      'Schedule after everything has been moved out and leave utilities on through the appointment. The receipt documents the cleaning performed; the landlord makes the final call on any deposit.',
    neighborhoodSpotlight: [
      'Rental Turnovers Along Winchester Road (35761)',
      'Farmhouse & Acreage Sales Off Hurricane Road (35761)',
      'Historic District Home Sales (35761)',
    ],
    whyLocalHomeownersChoose: [
      {
        title: 'Receipt Ready for Your Landlord',
        detail:
          'An itemized record of the 56-point turnover makes the hand-off to a landlord or property manager straightforward.',
      },
      {
        title: 'Every Interior Surface',
        detail:
          'Appliance interiors, cabinets, drawers, closets, blinds, and baseboards are all part of the checklist.',
      },
      {
        title: 'Re-Clean Within 48 Hours',
        detail:
          'If a walk-through turns up a missed checklist item within 48 hours, we come back and re-clean it free.',
      },
    ],
    includedSummary: [
      'All 56 checklist points across kitchen, bathrooms, closets, bedrooms, and living spaces',
      'Inside oven, refrigerator, cabinets, drawers, and pantry',
      'Blinds wet-wiped, baseboards and doors hand-detailed, and floors cleaned throughout',
    ],
    localSchedulingNote:
      'Move-out cleans across New Market (35761) are scheduled Monday through Friday, with Saturday appointments available by request.',
    image: {
      src: '/images/team-cabinet-detail.jpg',
      webp: '/images/team-cabinet-detail.webp',
      webpMobile: '/images/team-cabinet-detail-640w.webp',
      alt: 'Specialist cleaning inside empty kitchen cabinets during a New Market, AL move-out clean',
      width: 960,
      height: 1280,
      caption: '56-point move-out and turnover cleaning in New Market, AL.',
    },
    faqs: [
      {
        id: 'faq-sl-nmk-moveout-1',
        question: 'We are selling a family farmhouse in New Market. Can you clean it after the estate is cleared out?',
        answer:
          'Yes. Once furniture and belongings are removed, our 56-point move-out clean covers cabinets, closets, appliances, blinds, baseboards, and floors so the home is ready for the buyer’s walk-through.',
        category: 'service_location',
        serviceId: 'move-out-cleaning',
        locationId: 'new-market-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-nmk-moveout-2',
        question: 'What does the itemized receipt from a New Market move-out clean include?',
        answer:
          'It confirms the 56-point turnover was completed, including inside the oven, fridge, cabinets, and closets. Deposit decisions remain with your landlord, but the receipt documents the work.',
        category: 'service_location',
        serviceId: 'move-out-cleaning',
        locationId: 'new-market-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-nmk-moveout-3',
        question: 'Can a landlord with several rentals around New Market book move-out cleans for each vacancy?',
        answer:
          'Yes. Landlords and property managers can schedule turnovers for each vacancy in 35761 and receive an itemized receipt after every job.',
        category: 'service_location',
        serviceId: 'move-out-cleaning',
        locationId: 'new-market-al',
        publicationStatus: 'published',
      },
    ],
    seo: {
      title: 'Move-Out Cleaning in New Market, AL | Mojo Cleaning',
      metaDescription:
        'Move-out cleaning in New Market, AL 35761: a 56-point turnover for tenants, sellers and landlords, an itemized receipt, and a 48-hour re-clean guarantee.',
      canonicalPath: '/new-market-al/services/move-out-cleaning/',
      primaryIntent: 'Book a move-out or rental turnover cleaning in New Market, AL',
      primaryQuery: 'move out cleaning new market al',
      secondaryQueries: [
        'move-out house cleaning new market al',
        'rental turnover cleaning new market alabama',
        'end of lease cleaning 35761',
      ],
    },
  },
  // ---------------------------------------------------------------------------
  // 5. Post-Construction Cleaning — New Market
  // ---------------------------------------------------------------------------
  {
    id: 'new-market-al__post-construction-cleaning',
    serviceId: 'post-construction-cleaning',
    locationId: 'new-market-al',
    urlPath: '/new-market-al/services/post-construction-cleaning/',
    isAvailable: true,
    publicationStatus: 'published',
    headline: 'Post-Construction Cleaning in New Market, Alabama',
    subheadline:
      'Multi-pass HEPA cleanup of drywall dust and sawdust after custom builds, additions, and restorations in New Market (35761).',
    introParagraphs: [
      'Land in New Market is often bought to build on, whether that is a custom brick home on a few acres off Maysville Road or a land-and-home package with no HOA. Others restore older houses near the Historic District, opening walls and refinishing floors. Both leave a fine layer of construction dust everywhere.',
      'Post-construction cleaning tackles that dust in passes. HEPA vacuums pull it from vents, ledges, trim, and floor seams first; microfiber detailing follows on fixtures, windowsills, doors, and the inside of new cabinets and drawers; then kitchens and bathrooms are cleaned and floors are mopped until the residue is gone.',
    ],
    localCustomerGuidance:
      'Book after painting, sanding, and grouting are finished and the builder has removed large debris. It suits new construction, additions, kitchen or bath remodels, and restoration work on older New Market homes.',
    neighborhoodSpotlight: [
      'Custom Builds on Maysville Road Acreage (35761)',
      'New Homes Along Winchester Road (35761)',
      'Restorations Near Mountain Fork Creek & the Historic District (35761)',
    ],
    whyLocalHomeownersChoose: [
      {
        title: 'Multiple HEPA Passes',
        detail:
          'Fine sheetrock and sawdust are captured in stages so they do not settle back onto clean surfaces.',
      },
      {
        title: 'New and Old Finishes Protected',
        detail:
          'Soft microfiber and non-abrasive methods are used on new counters and glass as well as restored wood and trim.',
      },
      {
        title: 'Move-In Ready Interiors',
        detail:
          'Cabinets, drawers, closets, and bathrooms are cleaned inside so the house is ready for furniture.',
      },
    ],
    includedSummary: [
      'HEPA vacuuming from ceiling to floor: vents, fans, light fixtures, trim, doors, and sills',
      'New cabinets, drawers, vanities, and closet shelving cleaned inside and out',
      'Kitchen and bathroom surfaces sanitized and floors mopped in repeated passes',
    ],
    localSchedulingNote:
      'Post-construction cleaning is available to New Market homeowners, builders, and agents on weekdays, with Saturday appointments by request.',
    image: {
      src: '/images/team-post-construction.jpg',
      webp: '/images/team-post-construction.webp',
      webpMobile: '/images/team-post-construction-640w.webp',
      alt: 'Specialist clearing construction dust from a newly finished room in New Market, AL',
      width: 1280,
      height: 714,
      caption: 'Post-construction and renovation cleaning in New Market, AL (35761).',
    },
    faqs: [
      {
        id: 'faq-sl-nmk-post-1',
        question: 'We are building a custom home on acreage outside New Market. When should the post-construction clean happen?',
        answer:
          'Plan it after the final paint, sanding, and grout work, once large debris is hauled off, and a few days before your move. That way furniture goes into a house that is free of drywall dust.',
        category: 'service_location',
        serviceId: 'post-construction-cleaning',
        locationId: 'new-market-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-nmk-post-2',
        question: 'Can you clean up after a restoration project on an older New Market home?',
        answer:
          'Yes. After restoration or remodeling, we remove fine dust from trim, floors, fixtures, and cabinets using HEPA vacuums and gentle microfiber suited to older finishes.',
        category: 'service_location',
        serviceId: 'post-construction-cleaning',
        locationId: 'new-market-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-nmk-post-3',
        question: 'Is a post-construction clean in New Market covered by the 48-Hour Happiness Guarantee?',
        answer:
          'Yes. If you find a checklist item that was missed, report it within 48 hours and the team will return to re-clean it at no charge.',
        category: 'service_location',
        serviceId: 'post-construction-cleaning',
        locationId: 'new-market-al',
        publicationStatus: 'published',
      },
    ],
    seo: {
      title: 'Post-Construction Cleaning in New Market, AL | Mojo Cleaning',
      metaDescription:
        'Post-construction cleaning in New Market, AL 35761 for custom builds, additions and restorations. Multi-pass HEPA dust removal and cabinet interiors.',
      canonicalPath: '/new-market-al/services/post-construction-cleaning/',
      primaryIntent: 'Book post-construction or renovation cleaning in New Market, AL',
      primaryQuery: 'post construction cleaning new market al',
      secondaryQueries: [
        'new construction cleaning new market al',
        'renovation cleaning new market alabama',
        'builder cleanup 35761',
      ],
    },
  },
];
