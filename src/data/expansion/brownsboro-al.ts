import type { LocationEntity, LocationServiceEntity } from '../entities';

/**
 * Brownsboro, AL (unincorporated, Madison County, ZIP 35741).
 * Local facts verified via web search: ZIP 35741, Madison County, Flint River,
 * US-72 East over Chapman Mountain (I-565 feeds into US-72 East), Ryland Pike,
 * Dug Hill Road, Moontown Airport (3M5), post office established 1824.
 */

export const BROWNSBORO_AL_LOCATION: LocationEntity = {
  id: 'brownsboro-al',
  slug: 'brownsboro-al',
  urlPath: '/brownsboro-al/',
  name: 'Brownsboro, AL',
  fullStateName: 'Brownsboro, Alabama',
  city: 'Brownsboro',
  state: 'Alabama',
  stateAbbr: 'AL',
  county: 'Madison County',
  regionLabel: 'East Madison County • Flint River Valley, US-72 East & Ryland Pike (35741)',
  isPrimaryHub: false,
  verifiedServiceArea: true,
  zipCodes: ['35741'],
  neighborhoods: [
    'US-72 East & Flint River Crossing (35741)',
    'Ryland Pike Acreage Corridor (35741)',
    'Dug Hill Road Rural Estates (35741)',
    'Moontown Airport Area & Brownsboro Back Roads (35741)',
  ],
  directoryCardSummary:
    'Recurring upkeep, 47-point deep cleans, 56-point move-in/move-out resets, and post-build dust removal for Brownsboro homes along US-72 East, Ryland Pike, and Dug Hill Road (35741).',
  shortSummary:
    'Residential cleaning for Brownsboro’s country homes, acreage properties, and newer builds across the 35741 ZIP, from the Flint River crossing out to Ryland Pike.',
  localIntroduction: [
    'Brownsboro sits just over Chapman Mountain from Huntsville, where US-72 East drops down and crosses the Flint River into open, rolling country. The community has had a post office since 1824, and its 35741 ZIP still reads like old Madison County: brick homes facing the highway, farmhouses at the end of long drives, and acreage properties tucked along Ryland Pike and Dug Hill Road.',
    'Mojo Cleaning sends insured, background-checked teams, usually two specialists, from our Huntsville headquarters out to Brownsboro homes with every supply already loaded: HEPA vacuums, color-coded microfiber, and eco-friendly products on request. Choose a recurring schedule, a 47-point deep clean, a 56-point move-in or move-out clean, or post-construction dust removal for a new build or remodel.',
  ],
  localHousingContext:
    'Housing around Brownsboro is mostly single-family and spread out: established ranch and brick homes along the US-72 East corridor, country properties with detached workshops and outbuildings off Ryland Pike, larger rural and equestrian-style estates along Dug Hill Road, and pockets of newer construction in between. Bigger lots usually mean longer driveways, busy back doors, and more dirt carried in from the yard, which we plan for on every checklist.',
  commuteAndLifestyleContext:
    'Most Brownsboro residents drive west on US-72 over Chapman Mountain, where the highway meets I-565 for the run toward downtown Huntsville, Research Park, and Redstone Arsenal. With that daily commute, plenty of households hand us a garage code or lockbox location and have the house cleaned on a weekday while they are at work.',
  serviceAvailabilityNote:
    'Serving Brownsboro (35741) and nearby east Madison County roads Monday–Friday, 8:00 AM–6:00 PM, with Saturday visits by appointment.',
  mapEmbedUrl:
    'https://maps.google.com/maps?q=Brownsboro,+AL&t=&z=12&ie=UTF8&iwloc=&output=embed',
  googleMapsUrl: 'https://www.google.com/maps/place/Brownsboro,+AL/',
  latitude: 34.7492,
  longitude: -86.4431,
  availableServiceIds: [
    'recurring-residential-cleaning',
    'deep-house-cleaning',
    'move-in-cleaning',
    'move-out-cleaning',
    'post-construction-cleaning',
  ],
  nearbyLocationIds: ['huntsville-al', 'gurley-al', 'new-market-al', 'hampton-cove-al'],
  heroImage: {
    src: '/images/team-living-room.jpg',
    webp: '/images/team-living-room.webp',
    webpMobile: '/images/team-living-room-640w.webp',
    alt: 'Mojo Cleaning specialists refreshing a family living room in a Brownsboro, AL home',
    width: 1280,
    height: 714,
    caption: 'In-home cleaning for country houses and acreage properties across Brownsboro (35741).',
  },
  secondaryImage: {
    src: '/images/team-pendant-care.jpg',
    webp: '/images/team-pendant-care.webp',
    webpMobile: '/images/team-pendant-care-640w.webp',
    alt: 'Mojo Cleaning specialist dusting a pendant light fixture in a Brownsboro, AL kitchen',
    width: 960,
    height: 1280,
    caption: 'Fixture, trim, and floor detailing for Brownsboro homes east of Chapman Mountain.',
  },
  homepageContent: {
    heroEyebrow: 'Brownsboro, Alabama (35741) • In-Home Cleaning Teams',
    heroHeadline: 'Home Cleaning & Maid Services Serving Brownsboro, Alabama',
    heroSubheadline:
      'Guaranteed residential cleaning for Brownsboro homes from the Flint River bridge on US-72 East to the acreage along Ryland Pike and Dug Hill Road. Book recurring upkeep, a 47-point deep clean, move-in/move-out turnovers, or post-construction detailing.',
    heroSupportingNote:
      'Mojo Cleaning LLC is based in Huntsville and travels to your Brownsboro home: insured, bonded, background-checked specialists, all supplies included, and the 48-Hour Happiness Guarantee.',
    valuePropHeading: 'What Brownsboro Households Get With Mojo Cleaning',
    valuePropLead:
      'Country homes call for a different kind of cleaning than a downtown condo. Our crews plan for wide floor plans, entryways that see farm and yard traffic, and guest rooms you may only open for the holidays.',
    valuePropPillars: [
      {
        title: 'Routes That Reach 35741',
        description:
          'We group Brownsboro visits along the US-72 East corridor so your appointment gets a dependable weekday arrival window, even at the far end of a gravel drive.',
        metricOrBadge: 'Brownsboro 35741',
      },
      {
        title: 'Checklists Built for Big Floor Plans',
        description:
          'Recurring visits follow a 37-point list, deep cleans 47 points, and move turnovers 56 points. Tailor each room so the team spends its time where your household actually lives.',
        metricOrBadge: '37 / 47 / 56-Point Lists',
      },
      {
        title: 'Self-Equipped Two-Person Teams',
        description:
          'Specialists usually arrive in pairs with HEPA vacuums, color-coded microfiber, and non-toxic products on request, so you never have to set out supplies.',
        metricOrBadge: 'Supplies Included',
      },
    ],
    aboutPreviewHeading: 'Careful, Accountable Cleaning for Rural Madison County',
    aboutPreviewParagraphs: [
      'Every Mojo Cleaning specialist who walks into a Brownsboro home is insured, bonded, background-checked, and trained on the same documented room-by-room checklist. You know what will be cleaned before the team pulls in, and you can review it when they leave.',
      'Some Brownsboro clients want a standing bi-weekly visit that keeps a busy farmhouse kitchen under control; others need a one-time 47-point deep clean before family comes in for Thanksgiving. We build the plan around your house rather than forcing it into a package.',
    ],
    aboutDistinctiveNote:
      'If anything on your Brownsboro checklist is missed, tell us within 48 hours and the team comes back to re-clean it free.',
    serviceSectionHeading: 'Cleaning Services Available in Brownsboro',
    serviceSectionIntro:
      'All five Mojo Cleaning residential services are open to homes across the 35741 ZIP code.',
    checklistPreviewHeading: 'See Exactly What Each Brownsboro Visit Covers',
    checklistPreviewLead:
      'Compare the 37-task recurring list, the 47-task deep clean, and the 56-task move-in/move-out standard room by room.',
    reviewsSectionHeading: 'Our 48-Hour Happiness Guarantee in Brownsboro',
    reviewsSectionNote:
      'Every Brownsboro appointment is covered: report a missed checklist item within 48 hours and we return to re-clean it at no charge.',
    faqSectionHeading: 'Brownsboro House Cleaning FAQs',
    quoteSectionHeading: 'Get a Cleaning Quote for Your Brownsboro Home',
    quoteSectionLead:
      'Tell us your square footage, bedrooms, pets, and access instructions, and we will send a room-by-room quote for your 35741 address.',
  },
  aboutContent: {
    heroEyebrow: 'About Mojo Cleaning • Brownsboro, Alabama (35741)',
    heroHeadline: 'About Mojo Cleaning’s Service in Brownsboro, Alabama',
    heroLead:
      'How a Huntsville-headquartered cleaning company serves Brownsboro’s country homes and acreage properties with insured teams and written checklists.',
    philosophyHeading: 'Respect for Old Country Homes and New Builds Alike',
    philosophyParagraphs: [
      'Brownsboro grew up around the Flint River and an early-1800s post office, and much of the 35741 area still feels rural, with pastures, wooded ridges, and houses set well back from the road. Many of those homes are lived in hard, with boots coming in from the barn and dogs coming in from the field.',
      'Our approach is simple: arrive when promised, follow the written checklist, and leave the house the way you asked for it. Specialists are insured, bonded, and background-checked, and they bring every product and tool, so nothing of yours gets used up.',
    ],
    localCommitmentHeading: 'Scheduled Around the US-72 Commute',
    localCommitmentParagraphs: [
      'Because so many Brownsboro residents work in Huntsville, at Research Park, or on Redstone Arsenal, weekday cleaning with secure keypad or lockbox entry is the easiest setup. Saturday appointments are available on request.',
      'Whether it is a monthly visit for a quiet house on Dug Hill Road or a 56-point move-out clean before you hand over the keys, every appointment carries the same 48-Hour Happiness Guarantee.',
    ],
    standardsList: [
      {
        title: 'Coverage Across 35741',
        detail:
          'Weekday routing along US-72 East, Ryland Pike, Dug Hill Road, and the roads around Moontown Airport.',
      },
      {
        title: 'Written Room-by-Room Checklists',
        detail: 'Clear 37, 47, and 56-point standards you can customize before the first visit.',
      },
      {
        title: 'Insured, Bonded & Background-Checked',
        detail: 'Every specialist is screened and trained before working in a client’s home.',
      },
      {
        title: '48-Hour Happiness Guarantee',
        detail: 'Flag a missed item within 48 hours and the team returns to re-clean it free.',
      },
    ],
    serviceAreaClarification:
      'Mojo Cleaning LLC is headquartered in Huntsville and has no office or storefront in Brownsboro. Brownsboro (ZIP 35741) is a verified service area: our teams travel to your home with all supplies and equipment.',
  },
  faqs: [
    {
      id: 'faq-loc-brb-1',
      question:
        'Do you clean homes on the rural roads outside central Brownsboro, like Dug Hill Road or Ryland Pike?',
      answer:
        'Yes. Our service area covers the 35741 ZIP, including acreage properties off Ryland Pike and Dug Hill Road as well as homes along US-72 East. Share any gate codes or long-driveway directions when you book so the team can find you easily.',
      category: 'location',
      locationId: 'brownsboro-al',
      publicationStatus: 'published',
    },
    {
      id: 'faq-loc-brb-2',
      question: 'How do you handle mud and dirt tracked into a Brownsboro country home?',
      answer:
        'Tell us which entries get the heaviest traffic, whether that is a mudroom, a back porch door, or the garage entry, and we will add extra floor and baseboard attention there on your customized checklist. HEPA vacuums capture fine dust and pet hair before floors are mopped.',
      category: 'location',
      locationId: 'brownsboro-al',
      publicationStatus: 'published',
    },
    {
      id: 'faq-loc-brb-3',
      question: 'Is Mojo Cleaning located in Brownsboro?',
      answer:
        'No. Mojo Cleaning LLC is headquartered in Huntsville and does not keep an office in Brownsboro. Our insured teams drive out to Brownsboro homes and bring all of their own supplies and equipment.',
      category: 'location',
      locationId: 'brownsboro-al',
      publicationStatus: 'published',
    },
    {
      id: 'faq-loc-brb-4',
      question:
        'Can my Brownsboro home be cleaned while I am at work in Huntsville or on Redstone Arsenal?',
      answer:
        'Yes. You can give us a garage keypad code, smart-lock code, or lockbox location when you book. Access details are kept confidential, and the team locks up when finished. Weekday visits run Monday through Friday, 8:00 AM to 6:00 PM.',
      category: 'location',
      locationId: 'brownsboro-al',
      publicationStatus: 'published',
    },
  ],
  seo: {
    title: 'House Cleaning Services in Brownsboro, AL | Mojo Cleaning',
    metaDescription:
      'House cleaning in Brownsboro, AL 35741: insured teams bring all supplies to homes off US-72 & Ryland Pike. 47-point deep cleans and a 48-hour guarantee.',
    canonicalPath: '/brownsboro-al/',
    primaryIntent: 'Hire a residential house cleaning service in Brownsboro, AL',
    primaryQuery: 'house cleaning brownsboro al',
    secondaryQueries: [
      'cleaning services brownsboro al',
      'maid service brownsboro al',
      'house cleaners brownsboro al',
      'deep cleaning brownsboro al',
      'move out cleaning brownsboro al',
      'home cleaning service 35741',
    ],
  },
  publicationStatus: 'published',
};

export const BROWNSBORO_AL_SERVICE_LOCATIONS: LocationServiceEntity[] = [
  // ---------------------------------------------------------------------------
  // 1. Recurring Residential Cleaning — Brownsboro
  // ---------------------------------------------------------------------------
  {
    id: 'brownsboro-al__recurring-residential-cleaning',
    serviceId: 'recurring-residential-cleaning',
    locationId: 'brownsboro-al',
    urlPath: '/brownsboro-al/services/recurring-residential-cleaning/',
    isAvailable: true,
    publicationStatus: 'published',
    headline: 'Recurring House Cleaning in Brownsboro, Alabama',
    subheadline:
      'Weekly, every-other-week, or monthly housekeeping for Brownsboro homes on a 37-point checklist, with no long-term contract (35741).',
    introParagraphs: [
      'Keeping a large country house clean while commuting over Chapman Mountain every day is a lot to ask of a weekend. Recurring cleaning puts your Brownsboro home on a steady rotation, weekly, bi-weekly, or monthly, so the kitchen, bathrooms, and floors stay under control between busy weeks.',
      'Each visit follows our 37-point recurring checklist: counters, sinks, and appliance fronts in the kitchen; tubs, showers, toilets, and mirrors in the bathrooms; dusting, vacuuming, and mopping throughout. Specialists bring HEPA vacuums and color-coded microfiber, and you can change frequency or stop service without being locked into a contract.',
    ],
    localCustomerGuidance:
      'A good fit for Brownsboro families with acreage, pets, and hard-working entryways. Note the rooms that collect the most yard dirt, and we will weight the checklist toward them.',
    neighborhoodSpotlight: [
      'Homes Along US-72 East (35741)',
      'Ryland Pike Country Properties',
      'Dug Hill Road Acreage Homes',
    ],
    whyLocalHomeownersChoose: [
      {
        title: 'Cancel or Adjust Anytime',
        detail: 'No long-term contract; move from bi-weekly to monthly as your season changes.',
      },
      {
        title: 'Same Checklist Every Visit',
        detail: 'A documented 37-point routine means nothing depends on memory or guesswork.',
      },
      {
        title: 'Guaranteed Results',
        detail: 'Missed item? Report it within 48 hours and we return to re-clean it free.',
      },
    ],
    includedSummary: [
      '37-point routine covering the kitchen, bathrooms, bedrooms, and living areas',
      'Sinks, counters, appliance exteriors, tubs, showers, and toilets cleaned and sanitized',
      'HEPA vacuuming and mopping of floors plus dusting of reachable surfaces and fans',
    ],
    localSchedulingNote:
      'Weekday recurring routes run through Brownsboro (35741); Saturday visits by appointment.',
    image: {
      src: '/images/team-living-room.jpg',
      webp: '/images/team-living-room.webp',
      webpMobile: '/images/team-living-room-640w.webp',
      alt: 'Mojo Cleaning team tidying a living room during a recurring visit to a Brownsboro, AL home',
      width: 1280,
      height: 714,
      caption: 'Weekly, bi-weekly, and monthly house cleaning for Brownsboro, AL (35741).',
    },
    faqs: [
      {
        id: 'faq-sl-brb-rec-1',
        question:
          'Can our Brownsboro recurring visits alternate extra focus between upstairs and downstairs?',
        answer:
          'Yes. Checklists are customizable, so we can rotate extra attention between floors or rooms from one visit to the next while still covering the 37-point basics every time.',
        category: 'service_location',
        serviceId: 'recurring-residential-cleaning',
        locationId: 'brownsboro-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-brb-rec-2',
        question: 'Do we have to sign a contract for bi-weekly cleaning in Brownsboro?',
        answer:
          'No. Recurring service has no long-term contract. You can pause, change frequency, or cancel by calling (256) 418-8199 or emailing hello@mojocleaningservice.com.',
        category: 'service_location',
        serviceId: 'recurring-residential-cleaning',
        locationId: 'brownsboro-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-brb-rec-3',
        question:
          'Will the same checklist be followed if a different specialist comes to our 35741 home?',
        answer:
          'Yes. Every team works from the same written 37-point checklist plus the custom notes saved for your home, so expectations stay consistent from visit to visit.',
        category: 'service_location',
        serviceId: 'recurring-residential-cleaning',
        locationId: 'brownsboro-al',
        publicationStatus: 'published',
      },
    ],
    seo: {
      title: 'Recurring House Cleaning in Brownsboro, AL | Mojo Cleaning',
      metaDescription:
        'Weekly, bi-weekly or monthly house cleaning in Brownsboro, AL 35741. 37-point checklist, no long-term contract, all supplies included & 48-hour guarantee.',
      canonicalPath: '/brownsboro-al/services/recurring-residential-cleaning/',
      primaryIntent: 'Book recurring weekly or bi-weekly house cleaning in Brownsboro, AL',
      primaryQuery: 'recurring house cleaning brownsboro al',
      secondaryQueries: [
        'weekly house cleaning brownsboro al',
        'biweekly maid service brownsboro al',
        'monthly cleaning service brownsboro al',
        'regular house cleaners 35741',
      ],
    },
  },
  // ---------------------------------------------------------------------------
  // 2. Deep House Cleaning — Brownsboro
  // ---------------------------------------------------------------------------
  {
    id: 'brownsboro-al__deep-house-cleaning',
    serviceId: 'deep-house-cleaning',
    locationId: 'brownsboro-al',
    urlPath: '/brownsboro-al/services/deep-house-cleaning/',
    isAvailable: true,
    publicationStatus: 'published',
    headline: 'Deep House Cleaning in Brownsboro, Alabama',
    subheadline:
      '47-point top-to-bottom detailing for Brownsboro farmhouses, brick ranches, and newer builds across 35741.',
    introParagraphs: [
      'A Brownsboro house can gather a season’s worth of pollen, pet hair, and field dust faster than a subdivision lot in town, especially when the windows stay open through spring and fall. A deep clean goes past the surface to restore the details a regular tidy-up skips.',
      'The 47-point deep clean includes everything on our 37-point recurring list, then adds hand-wiped baseboards, interior doors and frames, cabinet exteriors, switch plates, ceiling fans, and grout scrubbing. Two-person teams arrive fully equipped, so there is nothing for you to buy or set out.',
    ],
    localCustomerGuidance:
      'Brownsboro homeowners often book a deep clean as a spring or fall reset, before hosting relatives, ahead of listing a house, or as the first visit before recurring service begins.',
    neighborhoodSpotlight: [
      'Brick Ranches Near the Flint River Crossing',
      'Ryland Pike Farmhouses & Workshop Homes',
      'Larger Estates Off Dug Hill Road',
    ],
    whyLocalHomeownersChoose: [
      {
        title: 'Baseboards to Ceiling Fans',
        detail: 'Ten detail tasks beyond the recurring list, including doors, frames, and switch plates.',
      },
      {
        title: 'Grout That Looks Bright Again',
        detail: 'Bathroom and kitchen grout lines are scrubbed, not just wiped over.',
      },
      {
        title: 'Backed by the 48-Hour Guarantee',
        detail: 'If any of the 47 points falls short, we come back and re-clean it free.',
      },
    ],
    includedSummary: [
      'All 37 recurring tasks across the kitchen, baths, bedrooms, and living spaces',
      'Hand-wiped baseboards, interior doors, door frames, and switch plates',
      'Cabinet exteriors, ceiling fan blades, and scrubbed tile grout',
    ],
    localSchedulingNote:
      'One-time and seasonal deep cleans available Monday–Friday in Brownsboro (35741), Saturdays by appointment.',
    image: {
      src: '/images/team-pendant-care.jpg',
      webp: '/images/team-pendant-care.webp',
      webpMobile: '/images/team-pendant-care-640w.webp',
      alt: 'Mojo Cleaning specialist detailing a light fixture during a deep clean in a Brownsboro, AL home',
      width: 1280,
      height: 714,
      caption: '47-point deep house cleaning for Brownsboro, AL (35741).',
    },
    faqs: [
      {
        id: 'faq-sl-brb-deep-1',
        question: 'How is a Brownsboro deep clean different from your recurring service?',
        answer:
          'A deep clean covers all 37 recurring tasks plus 10 detail tasks: baseboards, interior doors and frames, cabinet exteriors, switch plates, ceiling fans, and grout. It is designed for a home that needs a full reset rather than routine maintenance.',
        category: 'service_location',
        serviceId: 'deep-house-cleaning',
        locationId: 'brownsboro-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-brb-deep-2',
        question:
          'Our Brownsboro house collects a lot of pet hair and spring pollen. Will a deep clean help?',
        answer:
          'Yes. HEPA vacuums capture fine dust and dander, and the team hand-wipes baseboards, fan blades, and other ledges where pollen and hair settle. Mention your pets when you book so we can plan enough time.',
        category: 'service_location',
        serviceId: 'deep-house-cleaning',
        locationId: 'brownsboro-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-brb-deep-3',
        question: 'Can a deep clean in 35741 be the first step before recurring service?',
        answer:
          'Yes. Starting with a 47-point deep clean brings the home to a clean baseline, and from there weekly, bi-weekly, or monthly visits on the 37-point list keep it that way.',
        category: 'service_location',
        serviceId: 'deep-house-cleaning',
        locationId: 'brownsboro-al',
        publicationStatus: 'published',
      },
    ],
    seo: {
      title: 'Deep House Cleaning in Brownsboro, AL | Mojo Cleaning',
      metaDescription:
        'Book a 47-point deep house cleaning in Brownsboro, AL 35741: baseboards, doors, fans, cabinet fronts & grout detailed by insured teams. 48-hour guarantee.',
      canonicalPath: '/brownsboro-al/services/deep-house-cleaning/',
      primaryIntent: 'Book a one-time or seasonal deep house cleaning in Brownsboro, AL',
      primaryQuery: 'deep house cleaning brownsboro al',
      secondaryQueries: [
        'deep cleaning brownsboro al',
        'deep cleaning service brownsboro al',
        'one-time house cleaning brownsboro al',
        'spring cleaning service 35741',
      ],
    },
  },
  // ---------------------------------------------------------------------------
  // 3. Move-In Cleaning — Brownsboro
  // ---------------------------------------------------------------------------
  {
    id: 'brownsboro-al__move-in-cleaning',
    serviceId: 'move-in-cleaning',
    locationId: 'brownsboro-al',
    urlPath: '/brownsboro-al/services/move-in-cleaning/',
    isAvailable: true,
    publicationStatus: 'published',
    headline: 'Move-In Cleaning in Brownsboro, Alabama',
    subheadline:
      'A 56-point empty-home clean, inside cabinets, closets, oven, and fridge, before you unpack in Brownsboro (35741).',
    introParagraphs: [
      'Buying a place in Brownsboro often means more house and more land than you had before, and a lot more surfaces to clean before the moving truck backs up the driveway. Our move-in clean takes care of the vacant home first, so your boxes go onto clean shelves.',
      'The 56-point move-in checklist covers the inside of every kitchen cabinet and drawer, the pantry, bathroom vanities, and bedroom closets, plus the oven interior, the refrigerator interior, and the window blinds. Baseboards, doors, fixtures, and floors are detailed throughout.',
    ],
    localCustomerGuidance:
      'Schedule after closing and before furniture arrives, with water and power turned on. If you are relocating to the Huntsville area from out of state, a lockbox or smart-lock code lets us clean before you get to town.',
    neighborhoodSpotlight: [
      'Resale Homes Along US-72 East',
      'Country Homes Off Ryland Pike',
      'Acreage Properties Along Dug Hill Road',
    ],
    whyLocalHomeownersChoose: [
      {
        title: 'Every Cabinet and Closet Wiped Out',
        detail: 'Shelves, drawers, and pantry surfaces are cleaned inside before dishes and clothes go in.',
      },
      {
        title: 'Appliances Cleaned Inside',
        detail: 'Oven and refrigerator interiors are part of the 56-point standard, not add-ons.',
      },
      {
        title: 'Remote-Friendly Access',
        detail: 'Lockbox and smart-lock entry for buyers still finishing a move from out of town.',
      },
    ],
    includedSummary: [
      'Inside all kitchen cabinets, drawers, and pantry shelving',
      'Inside the oven and refrigerator, plus bathroom vanities and closet shelves',
      'Window blinds, baseboards, doors, and full floor cleaning in every room',
    ],
    localSchedulingNote:
      'Move-in cleans scheduled Monday–Friday across Brownsboro (35741); Saturday slots by appointment.',
    image: {
      src: '/images/team-cabinet-detail.jpg',
      webp: '/images/team-cabinet-detail.webp',
      webpMobile: '/images/team-cabinet-detail-640w.webp',
      alt: 'Mojo Cleaning specialist wiping inside kitchen cabinets before move-in day at a Brownsboro, AL home',
      width: 1280,
      height: 714,
      caption: '56-point move-in cleaning for vacant homes in Brownsboro, AL (35741).',
    },
    faqs: [
      {
        id: 'faq-sl-brb-movein-1',
        question:
          'We are closing on a Brownsboro home from out of state. Can you clean before we arrive?',
        answer:
          'Yes. Provide a lockbox code or smart-lock code, or arrange a key handoff with your agent, when you book. The team completes the 56-point checklist and secures the house when finished.',
        category: 'service_location',
        serviceId: 'move-in-cleaning',
        locationId: 'brownsboro-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-brb-movein-2',
        question: 'Does a Brownsboro move-in clean include a detached workshop or barn?',
        answer:
          'The 56-point checklist covers the interior living space of the home. If you would like another area considered, describe it in your quote request and we will confirm what can be included.',
        category: 'service_location',
        serviceId: 'move-in-cleaning',
        locationId: 'brownsboro-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-brb-movein-3',
        question: 'Which utilities need to be on for a move-in clean in 35741?',
        answer:
          'Running water and electricity are required so the team can use hot water, run HEPA vacuums, and see clearly while detailing fixtures, cabinets, and closets.',
        category: 'service_location',
        serviceId: 'move-in-cleaning',
        locationId: 'brownsboro-al',
        publicationStatus: 'published',
      },
    ],
    seo: {
      title: 'Move-In Cleaning in Brownsboro, AL | Mojo Cleaning',
      metaDescription:
        'Move-in cleaning in Brownsboro, AL 35741: 56-point empty-home clean inside cabinets, drawers, closets, oven & fridge before you unpack. 48-hour guarantee.',
      canonicalPath: '/brownsboro-al/services/move-in-cleaning/',
      primaryIntent: 'Book a pre-move-in house cleaning service in Brownsboro, AL',
      primaryQuery: 'move-in cleaning brownsboro al',
      secondaryQueries: [
        'move in house cleaning brownsboro al',
        'empty house cleaning brownsboro alabama',
        'new home cleaning 35741',
      ],
    },
  },
  // ---------------------------------------------------------------------------
  // 4. Move-Out Cleaning — Brownsboro
  // ---------------------------------------------------------------------------
  {
    id: 'brownsboro-al__move-out-cleaning',
    serviceId: 'move-out-cleaning',
    locationId: 'brownsboro-al',
    urlPath: '/brownsboro-al/services/move-out-cleaning/',
    isAvailable: true,
    publicationStatus: 'published',
    headline: 'Move-Out Cleaning in Brownsboro, Alabama',
    subheadline:
      '56-point turnover cleaning with an itemized receipt for Brownsboro tenants, sellers, landlords, and property managers (35741).',
    introParagraphs: [
      'Packing up a Brownsboro home usually means emptying more than a few closets: spare rooms, mudrooms, and long-forgotten pantry corners all come to light once the furniture is gone. When the last load heads down US-72, our team handles the final clean.',
      'Our 56-point move-out turnover covers cabinet and drawer interiors, the oven and refrigerator inside and out, bathroom vanities, closet shelves, window blinds, baseboards, doors, and every floor. When the work is done, you receive an itemized receipt to pass along to a landlord, property manager, or buyer’s agent.',
    ],
    localCustomerGuidance:
      'Book once the home is empty and keep utilities on through the appointment. The itemized receipt documents the work completed; final deposit decisions always rest with your landlord.',
    neighborhoodSpotlight: [
      'Rental Turnovers Along US-72 East',
      'Home Sales Off Ryland Pike',
      'Property Handoffs Near Dug Hill Road',
    ],
    whyLocalHomeownersChoose: [
      {
        title: 'Itemized Receipt Included',
        detail: 'A written record of the 56-point turnover for landlords, managers, and closing files.',
      },
      {
        title: 'Built for Final Walk-Throughs',
        detail: 'Inside appliances, cabinets, closets, and blinds, the spots inspections tend to check first.',
      },
      {
        title: '48-Hour Re-Clean Window',
        detail: 'If a missed checklist item is reported within 48 hours, we return and fix it free.',
      },
    ],
    includedSummary: [
      'All 56 move-out checklist points across the kitchen, baths, bedrooms, and living areas',
      'Inside the oven, refrigerator, cabinets, drawers, vanities, and closets',
      'Blinds, baseboards, interior doors, and wall-to-wall floor care, plus an itemized receipt',
    ],
    localSchedulingNote:
      'Turnover cleans available Monday–Friday in Brownsboro (35741), with Saturday appointments on request.',
    image: {
      src: '/images/team-living-room.jpg',
      webp: '/images/team-living-room.webp',
      webpMobile: '/images/team-living-room-640w.webp',
      alt: 'Mojo Cleaning specialists finishing a living area during a Brownsboro, AL move-out clean',
      width: 1280,
      height: 714,
      caption: '56-point move-out and turnover cleaning in Brownsboro, AL (35741).',
    },
    faqs: [
      {
        id: 'faq-sl-brb-moveout-1',
        question: 'Will a Brownsboro move-out clean guarantee I get my deposit back?',
        answer:
          'No cleaning company can promise that, because the final deposit decision belongs to your landlord. What we provide is a complete 56-point turnover and an itemized receipt documenting the work, which you can share with your landlord or property manager.',
        category: 'service_location',
        serviceId: 'move-out-cleaning',
        locationId: 'brownsboro-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-brb-moveout-2',
        question: 'Can a landlord with a rental in 35741 book turnover cleaning between tenants?',
        answer:
          'Yes. Property owners and managers can schedule a move-out clean once the home is empty, provide lockbox access, and receive the itemized receipt for their records.',
        category: 'service_location',
        serviceId: 'move-out-cleaning',
        locationId: 'brownsboro-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-brb-moveout-3',
        question: 'What if my Brownsboro landlord points out something the team missed?',
        answer:
          'Report any missed checklist item within 48 hours of the clean and the team will return to re-clean it at no charge under our 48-Hour Happiness Guarantee.',
        category: 'service_location',
        serviceId: 'move-out-cleaning',
        locationId: 'brownsboro-al',
        publicationStatus: 'published',
      },
    ],
    seo: {
      title: 'Move-Out Cleaning in Brownsboro, AL | Mojo Cleaning',
      metaDescription:
        'Move-out cleaning in Brownsboro, AL 35741: 56-point turnover checklist & itemized receipt for landlords. Inside appliances & cabinets. 48-hour guarantee.',
      canonicalPath: '/brownsboro-al/services/move-out-cleaning/',
      primaryIntent: 'Book a move-out or rental turnover cleaning in Brownsboro, AL',
      primaryQuery: 'move-out cleaning brownsboro al',
      secondaryQueries: [
        'move out cleaning service brownsboro al',
        'rental turnover cleaning brownsboro al',
        'end of lease cleaning 35741',
        'move out house cleaners brownsboro alabama',
      ],
    },
  },
  // ---------------------------------------------------------------------------
  // 5. Post-Construction Cleaning — Brownsboro
  // ---------------------------------------------------------------------------
  {
    id: 'brownsboro-al__post-construction-cleaning',
    serviceId: 'post-construction-cleaning',
    locationId: 'brownsboro-al',
    urlPath: '/brownsboro-al/services/post-construction-cleaning/',
    isAvailable: true,
    publicationStatus: 'published',
    headline: 'Post-Construction Cleaning in Brownsboro, Alabama',
    subheadline:
      'Multi-pass HEPA removal of drywall dust and sawdust after new builds, additions, and remodels in Brownsboro (35741).',
    introParagraphs: [
      'Open land around Brownsboro makes it a natural place to build a custom home, add a bonus room, or gut an older farmhouse kitchen. Every one of those projects leaves behind fine drywall dust and sawdust that settles on trim, inside cabinets, and in the seams of new floors.',
      'Our post-construction cleaning uses repeated HEPA vacuuming passes followed by microfiber wiping, working from ceiling fixtures and vents down to baseboards and floors. Specialists take care around new countertops, glass, and hardware so fresh finishes get cleaned, not scratched.',
    ],
    localCustomerGuidance:
      'Book after the builder or contractor has finished sanding, painting, and grout work and hauled away large debris. Let us know if dust traveled into finished rooms during a remodel so we can include them.',
    neighborhoodSpotlight: [
      'Custom Builds on Brownsboro Acreage',
      'Farmhouse Kitchen & Bath Remodels',
      'Additions and Bonus Rooms Off US-72 East',
    ],
    whyLocalHomeownersChoose: [
      {
        title: 'Multiple HEPA Passes',
        detail: 'Fine dust is captured from vents, ledges, drawer tracks, and floor seams instead of being pushed around.',
      },
      {
        title: 'Gentle on New Finishes',
        detail: 'Microfiber and surface-appropriate products for new stone, glass, fixtures, and hardware.',
      },
      {
        title: 'Move-In Ready Finish',
        detail: 'Kitchens and bathrooms are cleaned and sanitized once the dust removal is complete.',
      },
    ],
    includedSummary: [
      'Top-down HEPA vacuuming of fixtures, vents, fans, trim, and doors',
      'Dust removal inside and outside cabinets, drawers, vanities, and closets',
      'Kitchen and bath sanitizing plus repeated microfiber floor passes',
    ],
    localSchedulingNote:
      'Post-construction visits for Brownsboro homeowners and builders, Monday–Friday and Saturdays by appointment.',
    image: {
      src: '/images/team-post-construction.jpg',
      webp: '/images/team-post-construction.webp',
      webpMobile: '/images/team-post-construction-640w.webp',
      alt: 'Mojo Cleaning specialist removing construction dust inside a newly built Brownsboro, AL home',
      width: 1280,
      height: 714,
      caption: 'After-build and after-remodel dust removal in Brownsboro, AL (35741).',
    },
    faqs: [
      {
        id: 'faq-sl-brb-post-1',
        question: 'When should we schedule post-construction cleaning on our new Brownsboro build?',
        answer:
          'After the final sanding, painting, and grout work are done and large debris has been removed, but before furniture comes in. That timing lets the team reach every shelf, sill, and floor seam.',
        category: 'service_location',
        serviceId: 'post-construction-cleaning',
        locationId: 'brownsboro-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-brb-post-2',
        question: 'Can you clean up after a kitchen or bathroom remodel in an older Brownsboro home?',
        answer:
          'Yes. Remodel dust tends to drift into nearby rooms, so tell us which areas were affected and we will scope the multi-pass HEPA cleaning to cover them along with the remodeled space.',
        category: 'service_location',
        serviceId: 'post-construction-cleaning',
        locationId: 'brownsboro-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-brb-post-3',
        question: 'Can builders working in 35741 request post-construction cleaning directly?',
        answer:
          'Homeowners and builders can both request a quote. Share the square footage, the type of project, and the date the home will be ready for cleaning.',
        category: 'service_location',
        serviceId: 'post-construction-cleaning',
        locationId: 'brownsboro-al',
        publicationStatus: 'published',
      },
    ],
    seo: {
      title: 'Post-Construction Cleaning in Brownsboro, AL | Mojo Cleaning',
      metaDescription:
        'Post-construction cleaning in Brownsboro, AL 35741: multi-pass HEPA removal of drywall dust & sawdust after builds & remodels. Insured, 48-hour guarantee.',
      canonicalPath: '/brownsboro-al/services/post-construction-cleaning/',
      primaryIntent: 'Book post-construction or renovation cleaning in Brownsboro, AL',
      primaryQuery: 'post-construction cleaning brownsboro al',
      secondaryQueries: [
        'construction cleanup brownsboro al',
        'new build cleaning brownsboro al',
        'renovation dust cleaning 35741',
      ],
    },
  },
];
