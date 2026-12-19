import type { LocationEntity, LocationServiceEntity } from '../entities';

/**
 * Triana, AL (incorporated town, southwest Madison County, ZIP 35756 shared with parts of Madison).
 * Local facts verified via web search: Wikipedia (Triana, Alabama), townoftrianaal.gov,
 * huntsvilleal.gov (Triana history), HMDB historical marker, Madison City Schools references.
 */

export const TRIANA_AL_LOCATION: LocationEntity = {
  id: 'triana-al',
  slug: 'triana-al',
  urlPath: '/triana-al/',
  name: 'Triana, AL',
  fullStateName: 'Triana, Alabama',
  city: 'Triana',
  state: 'Alabama',
  stateAbbr: 'AL',
  county: 'Madison County',
  regionLabel: 'Southwest Madison County • Tennessee River & Zierdt Road Corridor (35756)',
  isPrimaryHub: false,
  verifiedServiceArea: true,
  zipCodes: ['35756'],
  neighborhoods: [
    'Historic Triana Town Core near the Tennessee River (35756)',
    'Zierdt Road Corridor (35756)',
    'Rivers Landing (35756)',
    'Bridgemill & Brookfield Manor (35756)',
  ],
  directoryCardSummary:
    'Checklist-based recurring cleaning, 47-point deep cleans, move-in/move-out turnovers, and new-construction dust removal for Triana homes along the Tennessee River and Zierdt Road (35756).',
  shortSummary:
    'House cleaning for Triana, AL (35756): recurring visits, deep cleans, move-in/move-out turnovers, and post-construction cleanup for riverside and Zierdt Road homes.',
  localIntroduction: [
    'Triana is one of the oldest towns in Madison County. It was incorporated in November 1819 on a bluff above the Tennessee River and grew into a cotton port, linked to Huntsville by the Indian Creek Canal in the 1830s. Railroads later took that trade away, and for most of the twentieth century Triana was a quiet riverside town bordered by Redstone Arsenal and the Wheeler National Wildlife Refuge.',
    'Things look very different now. Annexation and steady home building along Zierdt Road have turned Triana into a fast-growing part of the Huntsville metro, with neighborhoods such as Rivers Landing, Bridgemill, and Brookfield Manor filling in north of the old town center. Mojo Cleaning sends insured, background-checked teams from our Huntsville headquarters to homes throughout Triana with every supply on board, from HEPA vacuums to color-coded microfiber.',
  ],
  localHousingContext:
    'Triana combines modest older homes in the original town near 6th Street and the river with newly built single-family subdivisions along Zierdt Road, many of them with community pools, open-plan kitchens, and two-car garages. Lots of homes here are less than a few years old, which makes post-construction dust and first-year deep cleans common requests.',
  commuteAndLifestyleContext:
    'Triana households are often tied to Redstone Arsenal, Huntsville International Airport, or employers off I-565 and Town Madison, with Zierdt Road serving as the main way in and out. Students in town attend Madison City Schools. Weekday cleaning windows with a keypad or lockbox code mean the work gets done while families are at work and at school.',
  serviceAvailabilityNote:
    'Triana (35756) cleanings are scheduled Monday through Friday from 8:00 AM to 6:00 PM, with Saturday appointments by request and no Sunday service.',
  mapEmbedUrl: 'https://maps.google.com/maps?q=Triana,+AL&t=&z=12&ie=UTF8&iwloc=&output=embed',
  googleMapsUrl: 'https://www.google.com/maps/place/Triana,+AL/',
  latitude: 34.5878,
  longitude: -86.7486,
  availableServiceIds: [
    'recurring-residential-cleaning',
    'deep-house-cleaning',
    'move-in-cleaning',
    'move-out-cleaning',
    'post-construction-cleaning',
  ],
  nearbyLocationIds: ['madison-al', 'huntsville-al'],
  heroImage: {
    src: '/images/team-cabinet-detail.jpg',
    webp: '/images/team-cabinet-detail.webp',
    webpMobile: '/images/team-cabinet-detail-640w.webp',
    alt: 'Mojo Cleaning specialist detailing kitchen cabinetry in a newer Triana, AL home',
    width: 1280,
    height: 714,
    caption: 'Professional house cleaning for Triana homes in ZIP code 35756.',
  },
  secondaryImage: {
    src: '/images/team-living-room.jpg',
    webp: '/images/team-living-room.webp',
    webpMobile: '/images/team-living-room-640w.webp',
    alt: 'Freshly cleaned family living area in a Triana, AL house near Zierdt Road',
    width: 960,
    height: 1280,
    caption: 'Living rooms, floors, and trim kept guest-ready in Triana.',
  },
  homepageContent: {
    heroEyebrow: 'Triana, Alabama (35756) • Insured Home Cleaning Teams',
    heroHeadline: 'Residential Cleaning & Maid Service in Triana, Alabama',
    heroSubheadline:
      'Whether you live in the historic river town or a brand-new home off Zierdt Road, Mojo Cleaning delivers recurring visits, 47-point deep cleans, move-in/move-out turnovers, and post-construction dust removal across Triana. Request your quote today.',
    heroSupportingNote:
      'Huntsville-headquartered Mojo Cleaning LLC: insured, bonded, background-checked specialists, all supplies provided, and a 48-Hour Happiness Guarantee.',
    valuePropHeading: 'Why Triana Families Hand Us the Cleaning',
    valuePropLead:
      'New houses, Arsenal schedules, and Madison City Schools calendars keep Triana households busy. We bring a written standard and the equipment to meet it, every visit.',
    valuePropPillars: [
      {
        title: 'Riverside Town to Zierdt Road',
        description:
          'Our 35756 routes cover the original town near the Tennessee River as well as the subdivisions that keep expanding along Zierdt Road.',
        metricOrBadge: 'Triana 35756',
      },
      {
        title: 'Ready for New-Home Dust',
        description:
          'Recently built Triana homes shed drywall dust for months. Multi-pass HEPA vacuuming and microfiber detailing pull it from vents, trim, and cabinet interiors.',
        metricOrBadge: 'HEPA Equipped',
      },
      {
        title: 'Written, Customizable Checklists',
        description:
          'Choose the 37-point recurring list, the 47-point deep clean, or the 56-point move-in/move-out standard, then tailor it room by room.',
        metricOrBadge: '37 / 47 / 56 Tasks',
      },
    ],
    aboutPreviewHeading: 'Dependable Cleaning for a Town That Keeps Growing',
    aboutPreviewParagraphs: [
      'Mojo Cleaning operates as a service-area business out of Huntsville, without a storefront in Triana. Our teams, typically two specialists, drive to your home with their own supplies and follow the same documented checklist each time.',
      'Triana clients use us for different reasons: a bi-weekly reset for a busy household, a deep clean after the first year in a new build, or a turnover clean when an Arsenal reassignment means moving on. Each visit comes with the same guarantee.',
    ],
    aboutDistinctiveNote:
      'If any checklist item is missed in your Triana home, report it within 48 hours and we return to re-clean it free.',
    serviceSectionHeading: 'House Cleaning Services Available in Triana',
    serviceSectionIntro:
      'Triana homeowners and renters can book all five Mojo Cleaning services anywhere in the 35756 town limits.',
    checklistPreviewHeading: 'See the Checklists Our Teams Follow in Triana',
    checklistPreviewLead:
      'Every task is spelled out: 37 for recurring upkeep, 47 for deep cleaning, and 56 for move-in and move-out visits.',
    reviewsSectionHeading: 'Our Promise to Triana Homeowners',
    reviewsSectionNote:
      'The 48-Hour Happiness Guarantee applies to every Triana appointment: flag a missed checklist item and the team comes back at no cost.',
    faqSectionHeading: 'Common Questions From Triana Homeowners',
    quoteSectionHeading: 'Request House Cleaning in Triana',
    quoteSectionLead:
      'Share a few details about your Triana home and the service you need, and we will send a personalized room-by-room quote.',
  },
  aboutContent: {
    heroEyebrow: 'About Mojo Cleaning • Serving Triana, Alabama (35756)',
    heroHeadline: 'About Mojo Cleaning’s Service in Triana, Alabama',
    heroLead:
      'How Mojo Cleaning LLC serves both historic and newly built homes in Triana with insured specialists, supplied equipment, and documented checklists.',
    philosophyHeading: 'From an 1819 River Town to New Subdivisions',
    philosophyParagraphs: [
      'Few places in North Alabama have changed like Triana. The town’s historical marker near the municipal building on 6th Street recalls its 1819 founding and its days as a Tennessee River cotton port. After its charter lapsed, residents re-incorporated the town in 1964. Today it is growing quickly as new neighborhoods rise along Zierdt Road between the river, Redstone Arsenal, and Madison.',
      'Whatever the age of the house, our approach is the same. Insured, bonded, background-checked specialists arrive with professional products, HEPA vacuums, and color-coded microfiber, then follow a written checklist so the results do not depend on who happens to be on the crew that day.',
    ],
    localCommitmentHeading: 'Fitting Around Arsenal Shifts and School Schedules',
    localCommitmentParagraphs: [
      'Many Triana residents work on Redstone Arsenal or near the airport, and most send kids to Madison City Schools. We clean during the weekday while the house is empty; leave a keypad, smart-lock, or lockbox code and the team locks up when finished.',
      'Recurring service is available weekly, bi-weekly, or monthly with no long-term contract, and one-time deep, move-in, move-out, and post-construction cleans can be booked on their own. All are backed by the 48-Hour Happiness Guarantee.',
    ],
    standardsList: [
      {
        title: 'Coverage Across Triana',
        detail: 'The historic town near the river, the Zierdt Road corridor, and the newer neighborhoods in between.',
      },
      {
        title: 'Room-by-Room Standards',
        detail: '37, 47, or 56 documented tasks depending on the service, each adjustable to your home.',
      },
      {
        title: 'Insured, Bonded & Screened',
        detail: 'Every specialist is background-checked before entering a client’s home.',
      },
      {
        title: '48-Hour Happiness Guarantee',
        detail: 'Missed a checklist item? Tell us within 48 hours and we re-clean it free.',
      },
    ],
    serviceAreaClarification:
      'Mojo Cleaning LLC is headquartered in Huntsville and serves Triana as a service-area business. There is no Mojo Cleaning office or crew base in Triana; our insured teams travel to homes in ZIP code 35756 with all supplies included.',
  },
  faqs: [
    {
      id: 'faq-loc-tri-1',
      question: 'Triana shares the 35756 ZIP code with part of Madison. How do I know if my home is covered?',
      answer:
        'We serve the whole 35756 area, so whether your address falls inside Triana town limits or in the neighboring part of Madison, you can book with us. Include your street address in the quote request and we will place you on the right route.',
      category: 'location',
      locationId: 'triana-al',
      publicationStatus: 'published',
    },
    {
      id: 'faq-loc-tri-2',
      question: 'Do you clean older homes in the original part of Triana near the river, not just new builds?',
      answer:
        'Yes. Our checklists work for any home, from older houses in the historic town near 6th Street to new construction along Zierdt Road. Let us know about anything that needs special care, such as original wood floors, and we will plan for it.',
      category: 'location',
      locationId: 'triana-al',
      publicationStatus: 'published',
    },
    {
      id: 'faq-loc-tri-3',
      question: 'I work shifts on Redstone Arsenal. Can you clean my Triana home while I am on post?',
      answer:
        'Yes. Many clients are away during their appointment. Add a keypad, smart-lock, or lockbox code to your booking; it stays confidential, and the team secures your home before leaving.',
      category: 'location',
      locationId: 'triana-al',
      publicationStatus: 'published',
    },
    {
      id: 'faq-loc-tri-4',
      question: 'Which cleaning do new Triana homeowners book most often in their first year?',
      answer:
        'Owners of recently built homes often start with post-construction cleaning to clear lingering drywall dust, then move to a 47-point deep clean or recurring visits once things settle. We can help you decide based on how new the home is.',
      category: 'location',
      locationId: 'triana-al',
      publicationStatus: 'published',
    },
  ],
  seo: {
    title: 'Triana, AL Cleaning Services & Maid Service | Mojo',
    metaDescription:
      'Cleaning services in Triana, AL 35756 for river-town and Zierdt Road homes. Insured teams, supplies included, and a 48-Hour Happiness Guarantee.',
    canonicalPath: '/triana-al/',
    primaryIntent: 'Hire a professional house cleaning service in Triana, AL',
    primaryQuery: 'house cleaning triana al',
    secondaryQueries: [
      'cleaning services triana al',
      'maid service triana al',
      'house cleaners triana al',
      'deep cleaning triana al',
      'move out cleaning triana al',
      'post construction cleaning triana al',
      'home cleaning service 35756',
    ],
  },
  publicationStatus: 'published',
};

export const TRIANA_AL_SERVICE_LOCATIONS: LocationServiceEntity[] = [
  // ---------------------------------------------------------------------------
  // Recurring Residential Cleaning — Triana
  // ---------------------------------------------------------------------------
  {
    id: 'triana-al__recurring-residential-cleaning',
    serviceId: 'recurring-residential-cleaning',
    locationId: 'triana-al',
    urlPath: '/triana-al/services/recurring-residential-cleaning/',
    isAvailable: true,
    publicationStatus: 'published',
    headline: 'Recurring House Cleaning in Triana, Alabama',
    subheadline:
      'Scheduled weekly, bi-weekly, or monthly cleaning for Triana homes in 35756, following a 37-point checklist with no long-term contract.',
    introParagraphs: [
      'When the commute runs up Zierdt Road to the Arsenal or I-565 and evenings belong to homework and the neighborhood pool, housework tends to pile up for Saturday. A recurring Mojo Cleaning visit takes the bathrooms, kitchen, dusting, and floors off that list for good.',
      'A two-person team handles each visit using our 37-point maintenance checklist. Kitchen counters and appliance exteriors get wiped down, sinks, showers, tubs, and toilets are sanitized, ceiling fans and furniture are dusted, and HEPA vacuums and mops take care of every floor. Pick weekly, bi-weekly, or monthly, and change course whenever you need to: there is no contract.',
    ],
    localCustomerGuidance:
      'Triana households in newer open-plan homes often choose bi-weekly visits, while families with several pets or young children lean toward weekly. Monthly service suits smaller homes or anyone who keeps up between visits.',
    neighborhoodSpotlight: [
      'Rivers Landing households (35756)',
      'Bridgemill & Brookfield Manor along Zierdt Road (35756)',
      'Homes in the historic town near the river (35756)',
    ],
    whyLocalHomeownersChoose: [
      {
        title: 'Predictable Results',
        detail:
          'A documented 37-point list means every Triana visit covers the same ground in the same order.',
      },
      {
        title: 'Change Frequency Anytime',
        detail:
          'Move between weekly, bi-weekly, and monthly when schedules or deployments change, with no contract.',
      },
      {
        title: 'Supplies Always Included',
        detail:
          'Teams bring all products and equipment, including eco-friendly options on request.',
      },
    ],
    includedSummary: [
      '37-point upkeep across kitchen, bathrooms, bedrooms, and shared living spaces',
      'Disinfected bathroom fixtures, counters, sinks, and appliance fronts',
      'Fans, sills, and furniture dusted, with HEPA vacuuming and mopping throughout',
    ],
    localSchedulingNote:
      'Recurring Triana appointments are set on weekdays between 8:00 AM and 6:00 PM; Saturdays are by appointment only.',
    image: {
      src: '/images/team-living-room.jpg',
      webp: '/images/team-living-room.webp',
      webpMobile: '/images/team-living-room-640w.webp',
      alt: 'Mojo Cleaning team on a recurring visit to an open-plan living room in Triana, AL',
      width: 1280,
      height: 714,
      caption: 'Weekly, bi-weekly, and monthly house cleaning across Triana.',
    },
    faqs: [
      {
        id: 'faq-sl-tri-rec-1',
        question: 'Can I adjust my Triana cleaning schedule around a TDY or deployment?',
        answer:
          'Yes. Recurring service has no long-term contract, so you can pause visits while you are away, reduce to monthly, or keep the house maintained on schedule while you travel.',
        category: 'service_location',
        serviceId: 'recurring-residential-cleaning',
        locationId: 'triana-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-tri-rec-2',
        question: 'How do I tell the team which rooms matter most in my Triana home?',
        answer:
          'Add notes to your checklist when booking, for example extra attention to the kitchen island and the kids’ bathroom, or skipping a guest room. Your preferences are saved for every future visit.',
        category: 'service_location',
        serviceId: 'recurring-residential-cleaning',
        locationId: 'triana-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-tri-rec-3',
        question: 'What frequency works best for a newer home in Triana?',
        answer:
          'For most newer homes with a family living there full time, bi-weekly keeps floors and bathrooms in good shape. If you have multiple pets or heavy traffic through the garage entry, weekly visits may be a better fit.',
        category: 'service_location',
        serviceId: 'recurring-residential-cleaning',
        locationId: 'triana-al',
        publicationStatus: 'published',
      },
    ],
    seo: {
      title: 'Recurring House Cleaning in Triana, AL | Mojo Cleaning',
      metaDescription:
        'Recurring house cleaning in Triana, AL 35756. Weekly, bi-weekly, or monthly visits on a 37-point checklist with no contracts and a 48-hour guarantee.',
      canonicalPath: '/triana-al/services/recurring-residential-cleaning/',
      primaryIntent: 'Book recurring weekly or bi-weekly house cleaning in Triana, AL',
      primaryQuery: 'recurring house cleaning triana al',
      secondaryQueries: [
        'weekly house cleaning triana al',
        'biweekly cleaning service triana al',
        'monthly maid service triana al',
        'house cleaners 35756',
      ],
    },
  },
  // ---------------------------------------------------------------------------
  // Deep House Cleaning — Triana
  // ---------------------------------------------------------------------------
  {
    id: 'triana-al__deep-house-cleaning',
    serviceId: 'deep-house-cleaning',
    locationId: 'triana-al',
    urlPath: '/triana-al/services/deep-house-cleaning/',
    isAvailable: true,
    publicationStatus: 'published',
    headline: 'Deep House Cleaning in Triana, Alabama',
    subheadline:
      'A 47-point detail clean for Triana homes that layers baseboards, doors, cabinet fronts, switch plates, fans, and grout onto the full recurring checklist.',
    introParagraphs: [
      'A house can look tidy and still carry months of buildup on the baseboards, ceiling fan blades, and shower grout. That is especially true in Triana homes that are coming up on their first anniversary, when the builder’s clean is long gone and daily life has taken over.',
      'Mojo Cleaning’s 47-point Deep House Cleaning starts with all 37 recurring tasks and adds the detail work: hand-wiped baseboards and interior doors, cleaned door frames and switch plates, kitchen and bath cabinet exteriors wiped down, fan blades dusted, and grout scrubbed. Teams bring HEPA vacuums, microfiber, and all products, with non-toxic options if you prefer.',
    ],
    localCustomerGuidance:
      'Triana homeowners tend to book deep cleans before holiday visitors, after a busy summer, ahead of selling, or as a reset before starting recurring service. Clearing countertops and floors of clutter beforehand helps the team focus on detail work.',
    neighborhoodSpotlight: [
      'First-year homes in Rivers Landing (35756)',
      'Two-story plans near Bridgemill Avenue & Zierdt Road (35756)',
      'Established houses in the original Triana town (35756)',
    ],
    whyLocalHomeownersChoose: [
      {
        title: 'Ten Extra Detail Tasks',
        detail:
          'Baseboards, doors, frames, switch plates, cabinet fronts, fans, and grout go beyond the recurring list.',
      },
      {
        title: 'Equipment Included',
        detail:
          'HEPA vacuums, color-coded microfiber, and professional products come with every team.',
      },
      {
        title: 'Backed by Our Guarantee',
        detail:
          'Report any missed deep-clean task within 48 hours and the team returns to Triana free.',
      },
    ],
    includedSummary: [
      'All 37 recurring checklist tasks, room by room',
      'Baseboards, interior doors, door frames, and switch plates wiped by hand',
      'Cabinet exteriors, ceiling fans, and scrubbed kitchen and bathroom grout',
    ],
    localSchedulingNote:
      'Triana deep cleans are scheduled on weekdays; ask about Saturday availability by appointment.',
    image: {
      src: '/images/team-pendant-care.jpg',
      webp: '/images/team-pendant-care.webp',
      webpMobile: '/images/team-pendant-care-640w.webp',
      alt: 'Specialist dusting light fixtures during a 47-point deep clean in a Triana, AL kitchen',
      width: 1280,
      height: 714,
      caption: 'Top-to-bottom deep cleaning for Triana, AL homes.',
    },
    faqs: [
      {
        id: 'faq-sl-tri-deep-1',
        question: 'Our Triana home is about a year old. Is a deep clean worth booking now?',
        answer:
          'Often, yes. By the first year, baseboards, door frames, fan blades, and grout usually show buildup that routine tidying misses. A 47-point deep clean resets those surfaces and makes future upkeep easier.',
        category: 'service_location',
        serviceId: 'deep-house-cleaning',
        locationId: 'triana-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-tri-deep-2',
        question: 'Can I request non-toxic products for a deep clean in Triana?',
        answer:
          'Yes. Ask for eco-friendly, non-toxic products when you book and the team will bring them. That is a popular choice for households with pets, babies, or allergy concerns.',
        category: 'service_location',
        serviceId: 'deep-house-cleaning',
        locationId: 'triana-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-tri-deep-3',
        question: 'How should I prepare my Triana home before the deep cleaning team arrives?',
        answer:
          'Pick up toys, papers, and loose items from floors and counters, and secure pets or let us know how to work around them. The team handles everything else and brings all supplies.',
        category: 'service_location',
        serviceId: 'deep-house-cleaning',
        locationId: 'triana-al',
        publicationStatus: 'published',
      },
    ],
    seo: {
      title: 'Deep House Cleaning in Triana, AL | Mojo Cleaning',
      metaDescription:
        'Deep house cleaning in Triana, AL 35756: 47-point clean with baseboards, door frames, cabinet fronts, fans & grout. Insured teams, all supplies included.',
      canonicalPath: '/triana-al/services/deep-house-cleaning/',
      primaryIntent: 'Book a one-time deep house cleaning in Triana, AL',
      primaryQuery: 'deep house cleaning triana al',
      secondaryQueries: [
        'deep cleaning triana al',
        'deep cleaning service 35756',
        'one time deep clean triana al',
        'detailed house cleaning triana alabama',
      ],
    },
  },
  // ---------------------------------------------------------------------------
  // Move-In Cleaning — Triana
  // ---------------------------------------------------------------------------
  {
    id: 'triana-al__move-in-cleaning',
    serviceId: 'move-in-cleaning',
    locationId: 'triana-al',
    urlPath: '/triana-al/services/move-in-cleaning/',
    isAvailable: true,
    publicationStatus: 'published',
    headline: 'Move-In Cleaning in Triana, Alabama',
    subheadline:
      'Empty-home 56-point cleaning for new Triana residents in 35756, covering cabinet and drawer interiors, pantry, closets, oven, fridge, and blinds.',
    introParagraphs: [
      'Triana draws a steady stream of newcomers, from families moving for Madison City Schools to service members and contractors reporting to Redstone Arsenal. If you have just signed for a resale home in Rivers Landing or a rental off Zierdt Road, the cabinets and appliances probably still hold traces of whoever lived there before.',
      'With our 56-point Move-In Cleaning, a two-person team works through the vacant house before your belongings arrive. They clean inside every cabinet, drawer, and pantry shelf, wash out the oven and refrigerator, wipe bathroom vanities and closet shelving, wet-wipe the blinds, and finish baseboards and floors so you can put things away the day you move in.',
    ],
    localCustomerGuidance:
      'Plan your Triana move-in clean between key handoff and delivery of furniture. Have utilities on, and if you are arriving from another duty station or state, share lockbox or smart-lock access so the clean can be done before you get here.',
    neighborhoodSpotlight: [
      'Resale homes in Rivers Landing (35756)',
      'Rentals along the Zierdt Road corridor (35756)',
      'Homes in the historic town near 6th Street (35756)',
    ],
    whyLocalHomeownersChoose: [
      {
        title: 'Clean Shelves on Day One',
        detail:
          'Kitchen cabinets, drawers, pantry, vanities, and closets are wiped out before you unpack.',
      },
      {
        title: 'Oven & Fridge Interiors',
        detail:
          'Both appliances are cleaned inside and out as part of the 56-point move-in standard.',
      },
      {
        title: 'Clean Before You Arrive',
        detail:
          'Lockbox and smart-lock access let PCS and out-of-state movers have the house ready on arrival.',
      },
    ],
    includedSummary: [
      'Cabinet, drawer, and pantry interiors plus inside oven and refrigerator',
      'Bathrooms fully sanitized, including vanity interiors, showers, tubs, and toilets',
      'Closet shelves, wet-wiped blinds, baseboards, doors, and floors throughout',
    ],
    localSchedulingNote:
      'Move-in cleans in Triana are booked Monday through Friday; contact us several days before your closing or lease date.',
    image: {
      src: '/images/team-cabinet-detail.jpg',
      webp: '/images/team-cabinet-detail.webp',
      webpMobile: '/images/team-cabinet-detail-640w.webp',
      alt: 'Mojo Cleaning specialist cleaning inside cabinets of a vacant Triana, AL home before move-in',
      width: 1280,
      height: 714,
      caption: '56-point move-in cleaning for new Triana residents.',
    },
    faqs: [
      {
        id: 'faq-sl-tri-movein-1',
        question: 'We are on PCS orders to Redstone Arsenal. Can you clean our Triana home before we drive in?',
        answer:
          'Yes. Share lockbox or smart-lock instructions when booking and the team completes the 56-point move-in clean, then secures the house. We will confirm when it is finished.',
        category: 'service_location',
        serviceId: 'move-in-cleaning',
        locationId: 'triana-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-tri-movein-2',
        question: 'Does a move-in clean in Triana include the inside of the oven and refrigerator?',
        answer:
          'It does. Oven and refrigerator interiors, along with inside every cabinet, drawer, pantry shelf, and closet, are standard parts of the 56-point checklist.',
        category: 'service_location',
        serviceId: 'move-in-cleaning',
        locationId: 'triana-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-tri-movein-3',
        question: 'Can you combine a move-in clean with recurring service for our new Triana home?',
        answer:
          'Yes. Many new residents start with a move-in clean and then set up weekly, bi-weekly, or monthly visits. There is no contract, so you can adjust once you settle in.',
        category: 'service_location',
        serviceId: 'move-in-cleaning',
        locationId: 'triana-al',
        publicationStatus: 'published',
      },
    ],
    seo: {
      title: 'Move-In Cleaning in Triana, AL | Mojo Cleaning',
      metaDescription:
        'Move-in cleaning in Triana, AL 35756. 56-point empty-home clean: inside cabinets, drawers, closets, oven & fridge. Ideal for PCS and relocating families.',
      canonicalPath: '/triana-al/services/move-in-cleaning/',
      primaryIntent: 'Book a move-in cleaning for a new home in Triana, AL',
      primaryQuery: 'move in cleaning triana al',
      secondaryQueries: [
        'move in house cleaning triana al',
        'pcs move in cleaning triana al',
        'empty home cleaning 35756',
      ],
    },
  },
  // ---------------------------------------------------------------------------
  // Move-Out Cleaning — Triana
  // ---------------------------------------------------------------------------
  {
    id: 'triana-al__move-out-cleaning',
    serviceId: 'move-out-cleaning',
    locationId: 'triana-al',
    urlPath: '/triana-al/services/move-out-cleaning/',
    isAvailable: true,
    publicationStatus: 'published',
    headline: 'Move-Out Cleaning in Triana, Alabama',
    subheadline:
      'Turnover cleaning for Triana renters, sellers, and landlords in 35756: a 56-point clean of the empty home with an itemized receipt.',
    introParagraphs: [
      'Leaving Triana for a new assignment, or handing a rental back after a lease ends, comes with a long to-do list. The last item, cleaning an empty house from oven to closet shelf, is the one most people run out of time for.',
      'Our 56-point Move-Out Cleaning covers it. Specialists clean inside and out of cabinets, drawers, the pantry, bathroom vanities, the oven, and the refrigerator, wet-wipe blinds, hand-detail baseboards and doors, and mop every floor. Afterward you get an itemized receipt of the work completed to share with your landlord or property manager; deposit decisions remain the landlord’s call.',
    ],
    localCustomerGuidance:
      'Schedule after the movers leave and before your final walk-through, and keep electricity and water on until we finish. Landlords and property managers with Triana rentals can book turnovers between tenants directly.',
    neighborhoodSpotlight: [
      'Lease-end rentals off Zierdt Road (35756)',
      'Home sales in Rivers Landing, Bridgemill & Brookfield Manor (35756)',
      'Turnovers in the original Triana town (35756)',
    ],
    whyLocalHomeownersChoose: [
      {
        title: 'Receipt for Your Records',
        detail:
          'An itemized receipt confirms the 56-point turnover clean for landlords, property managers, or buyers.',
      },
      {
        title: 'Inspection Hot Spots Covered',
        detail:
          'Oven, fridge, cabinet interiors, blinds, and baseboards get full attention.',
      },
      {
        title: '48-Hour Follow-Up',
        detail:
          'If a checklist item is flagged within 48 hours, we return to the Triana property to re-clean it free.',
      },
    ],
    includedSummary: [
      'Complete 56-point checklist across kitchen, baths, closets, and living spaces',
      'Inside oven, refrigerator, cabinets, drawers, pantry shelves, and vanities',
      'Blinds wet-wiped, baseboards and doors hand-detailed, and every floor cleaned',
    ],
    localSchedulingNote:
      'Triana move-out cleans are available weekdays, with Saturday turnovers by appointment when a lease deadline is tight.',
    image: {
      src: '/images/team-cabinet-detail.jpg',
      webp: '/images/team-cabinet-detail.webp',
      webpMobile: '/images/team-cabinet-detail-640w.webp',
      alt: 'Specialist detailing empty kitchen cabinets during a move-out clean in Triana, AL',
      width: 960,
      height: 1280,
      caption: '56-point move-out and rental turnover cleaning in Triana, AL.',
    },
    faqs: [
      {
        id: 'faq-sl-tri-moveout-1',
        question: 'We are PCSing out of Huntsville. Can you do the move-out clean on our Triana rental after we leave town?',
        answer:
          'Yes. Leave lockbox or keypad access with us or your property manager, and we will complete the 56-point clean after your belongings are out and email the itemized receipt to you.',
        category: 'service_location',
        serviceId: 'move-out-cleaning',
        locationId: 'triana-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-tri-moveout-2',
        question: 'Does your move-out receipt mean my Triana landlord has to return my deposit?',
        answer:
          'No. The receipt documents the cleaning tasks we completed, but your landlord makes the final deposit decision based on the lease and the condition of the property.',
        category: 'service_location',
        serviceId: 'move-out-cleaning',
        locationId: 'triana-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-tri-moveout-3',
        question: 'Do you offer turnover cleaning for landlords with rental homes in Triana?',
        answer:
          'Yes. Owners and property managers can book turnover cleans between tenants, provide access remotely, and receive an itemized receipt for each property.',
        category: 'service_location',
        serviceId: 'move-out-cleaning',
        locationId: 'triana-al',
        publicationStatus: 'published',
      },
    ],
    seo: {
      title: 'Move-Out Cleaning in Triana, AL | Mojo Cleaning',
      metaDescription:
        'Move-out cleaning in Triana, AL 35756 for renters, sellers & landlords. 56-point turnover with inside oven, fridge & cabinets plus an itemized receipt.',
      canonicalPath: '/triana-al/services/move-out-cleaning/',
      primaryIntent: 'Book a move-out or rental turnover cleaning in Triana, AL',
      primaryQuery: 'move out cleaning triana al',
      secondaryQueries: [
        'move out house cleaning triana al',
        'rental turnover cleaning triana al',
        'end of lease cleaning 35756',
        'pcs move out cleaning triana alabama',
      ],
    },
  },
  // ---------------------------------------------------------------------------
  // Post-Construction Cleaning — Triana
  // ---------------------------------------------------------------------------
  {
    id: 'triana-al__post-construction-cleaning',
    serviceId: 'post-construction-cleaning',
    locationId: 'triana-al',
    urlPath: '/triana-al/services/post-construction-cleaning/',
    isAvailable: true,
    publicationStatus: 'published',
    headline: 'Post-Construction Cleaning in Triana, Alabama',
    subheadline:
      'Multi-pass HEPA cleanup of drywall dust and sawdust for new homes and remodels throughout Triana (35756).',
    introParagraphs: [
      'Much of Triana’s housing stock along Zierdt Road has gone up in just the last several years, and new phases keep breaking ground. Every one of those homes leaves behind the same thing after the trades pack up: a fine film of sheetrock dust inside cabinets, on window sills, in HVAC returns, and across new flooring.',
      'Mojo Cleaning’s Post-Construction Cleaning tackles that dust with several passes, HEPA vacuuming from vents and ceiling fans down to baseboards and floors, then microfiber detailing of fixtures, cabinets inside and out, glass, sills, and hard surfaces. It is just as useful after a kitchen or bath remodel in an older home in the original part of town.',
    ],
    localCustomerGuidance:
      'Book once painting, sanding, flooring, and grouting are complete and the dumpster has been hauled off. Many new-build owners schedule between the final walk-through and the moving truck.',
    neighborhoodSpotlight: [
      'New construction phases along Zierdt Road (35756)',
      'Newly built homes in Rivers Landing (35756)',
      'Renovations in the historic town near the river (35756)',
    ],
    whyLocalHomeownersChoose: [
      {
        title: 'Dust Removal in Layers',
        detail:
          'Multiple HEPA and microfiber passes clear powder from vents, hinges, drawer slides, and floor edges.',
      },
      {
        title: 'Gentle on New Surfaces',
        detail:
          'Non-abrasive methods protect new counters, glass showers, fixtures, and finishes.',
      },
      {
        title: 'Ready to Live In',
        detail:
          'Kitchens and bathrooms are sanitized along with the dust removal, so you can move furniture straight in.',
      },
    ],
    includedSummary: [
      'Top-down HEPA vacuuming of vents, fans, trim, baseboards, and floors',
      'Interior and exterior cleaning of cabinets, drawers, vanities, and closet shelves',
      'Detailing of fixtures, sills, and glass with multi-pass floor mopping',
    ],
    localSchedulingNote:
      'Post-construction cleans in Triana are booked after trades finish; homeowners, builders, and real estate agents are all welcome to request a quote.',
    image: {
      src: '/images/team-post-construction.jpg',
      webp: '/images/team-post-construction.webp',
      webpMobile: '/images/team-post-construction-640w.webp',
      alt: 'Mojo Cleaning specialists clearing construction dust in a new home in Triana, AL',
      width: 1280,
      height: 714,
      caption: 'New-build and renovation cleanup for Triana, AL homes.',
    },
    faqs: [
      {
        id: 'faq-sl-tri-post-1',
        question: 'Why is there still dust in our new Triana home weeks after closing?',
        answer:
          'Fine drywall dust settles in HVAC ducts, cabinet interiors, and ledges, then keeps drifting out as the system runs. Our multi-pass HEPA process targets those hidden spots, not just visible surfaces.',
        category: 'service_location',
        serviceId: 'post-construction-cleaning',
        locationId: 'triana-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-tri-post-2',
        question: 'Can builders or agents book post-construction cleaning for a Triana spec home?',
        answer:
          'Yes. Builders and real estate agents can request a quote for a spec or newly completed home and arrange access directly with us.',
        category: 'service_location',
        serviceId: 'post-construction-cleaning',
        locationId: 'triana-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-tri-post-3',
        question: 'Do you handle renovation cleanup in older Triana homes too?',
        answer:
          'Yes. After a kitchen, bath, or flooring project, we clean the work area and the surrounding rooms where sawdust and drywall powder spread. Describe the scope when you request a quote.',
        category: 'service_location',
        serviceId: 'post-construction-cleaning',
        locationId: 'triana-al',
        publicationStatus: 'published',
      },
    ],
    seo: {
      title: 'Post-Construction Cleaning in Triana, AL | Mojo Cleaning',
      metaDescription:
        'Post-construction cleaning in Triana, AL 35756. Multi-pass HEPA removal of drywall dust for new builds & remodels, with cabinets cleaned inside and out.',
      canonicalPath: '/triana-al/services/post-construction-cleaning/',
      primaryIntent: 'Book post-construction or new-home cleaning in Triana, AL',
      primaryQuery: 'post construction cleaning triana al',
      secondaryQueries: [
        'new construction cleaning triana al',
        'renovation cleaning triana al',
        'builder cleaning service 35756',
      ],
    },
  },
];
