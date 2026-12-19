import type { LocationEntity, LocationServiceEntity } from '../entities';

/**
 * Gurley, AL (incorporated town, Madison County, ZIP 35748).
 * Local facts verified via web search: ZIP 35748, Madison County, about 16 miles
 * east of Huntsville on US-72, Memphis & Charleston Railroad (1857) water stop fed
 * by a Keel Mountain spring, incorporated 1891, 1923 fire, Gurley Historic District
 * (NRHP 2004), Keel Mountain Preserve (The Nature Conservancy, McMullen Road, Lost
 * Sink trail), Madison County High School (Brock Rd), Madison County Elementary,
 * Popejoy Farms by Smith Douglas Homes on Gurley Pike, Lake Guntersville ~30 min.
 */

export const GURLEY_AL_LOCATION: LocationEntity = {
  id: 'gurley-al',
  slug: 'gurley-al',
  urlPath: '/gurley-al/',
  name: 'Gurley, AL',
  fullStateName: 'Gurley, Alabama',
  city: 'Gurley',
  state: 'Alabama',
  stateAbbr: 'AL',
  county: 'Madison County',
  regionLabel: 'East Madison County • Historic Gurley, Keel Mountain & US-72 Corridor (35748)',
  isPrimaryHub: false,
  verifiedServiceArea: true,
  zipCodes: ['35748'],
  neighborhoods: [
    'Gurley Historic District & Town Center (35748)',
    'Gurley Pike & Popejoy Farms (35748)',
    'Keel Mountain & McMullen Road Area (35748)',
    'US-72 Corridor Near Madison County High School (35748)',
  ],
  directoryCardSummary:
    'House cleaning for historic Gurley homes, Popejoy Farms new construction, and Keel Mountain properties in 35748, with recurring, deep, move-in/out, and post-build options.',
  shortSummary:
    'Insured residential cleaning across Gurley (35748), from the historic district along the railroad to newer homes off Gurley Pike.',
  localIntroduction: [
    'Gurley began as a water stop. In 1857 the Memphis & Charleston Railroad came through John Gurley’s land, and a wooden tank fed by a spring on Keel Mountain kept the steam engines running. The town was incorporated in 1891, rebuilt after a 1923 fire leveled most of its business blocks, and today the core of old Gurley is protected as the Gurley Historic District on the National Register of Historic Places.',
    'Mojo Cleaning travels from Huntsville roughly 16 miles east along US-72 to clean Gurley homes of every age, from older houses near the historic district to new construction in Popejoy Farms off Gurley Pike. Two-specialist teams bring HEPA vacuums, color-coded microfiber, and eco-friendly products on request, and every visit carries the 48-Hour Happiness Guarantee.',
  ],
  localHousingContext:
    'Gurley’s housing spans more than a century. Near the historic district are older homes with original trim, wood floors, and tall windows that reward careful hand-detailing. Off Gurley Pike, Popejoy Farms adds new single-family homes with open layouts and two-car garages, while the slopes and coves toward Keel Mountain hold rural homes on larger, wooded lots.',
  commuteAndLifestyleContext:
    'Gurley residents commute west on US-72 through Brownsboro toward Huntsville, Research Park, and Redstone Arsenal, and weekends often head to the Lost Sink trail at Keel Mountain Preserve or to Lake Guntersville, about half an hour away. A weekday cleaning with keypad or lockbox entry gets the house done while everyone is out.',
  serviceAvailabilityNote:
    'Cleaning Gurley homes (35748) Monday through Friday, 8:00 AM to 6:00 PM, with Saturday appointments available on request.',
  mapEmbedUrl:
    'https://maps.google.com/maps?q=Gurley,+AL&t=&z=12&ie=UTF8&iwloc=&output=embed',
  googleMapsUrl: 'https://www.google.com/maps/place/Gurley,+AL/',
  latitude: 34.6972,
  longitude: -86.3764,
  availableServiceIds: [
    'recurring-residential-cleaning',
    'deep-house-cleaning',
    'move-in-cleaning',
    'move-out-cleaning',
    'post-construction-cleaning',
  ],
  nearbyLocationIds: ['brownsboro-al', 'hampton-cove-al', 'owens-cross-roads-al'],
  heroImage: {
    src: '/images/team-pendant-care.jpg',
    webp: '/images/team-pendant-care.webp',
    webpMobile: '/images/team-pendant-care-640w.webp',
    alt: 'Mojo Cleaning specialist detailing a pendant light in a Gurley, AL home',
    width: 1280,
    height: 714,
    caption: 'Residential cleaning for historic and new homes across Gurley (35748).',
  },
  secondaryImage: {
    src: '/images/team-living-room.jpg',
    webp: '/images/team-living-room.webp',
    webpMobile: '/images/team-living-room-640w.webp',
    alt: 'Two-person Mojo Cleaning team refreshing a living room in Gurley, AL',
    width: 960,
    height: 1280,
    caption: 'Two-specialist teams cleaning Gurley homes from the town center to Keel Mountain.',
  },
  homepageContent: {
    heroEyebrow: 'Gurley, Alabama (35748) • Residential House Cleaning',
    heroHeadline: 'House Cleaning & Maid Services in Gurley, Alabama',
    heroSubheadline:
      'From historic homes near downtown Gurley to new construction off Gurley Pike and wooded lots below Keel Mountain, book guaranteed recurring cleaning, 47-point deep cleans, move-in/move-out turnovers, or post-construction dust removal.',
    heroSupportingNote:
      'Huntsville-headquartered Mojo Cleaning LLC sends insured, bonded, background-checked specialists to your door with every supply, backed by our 48-Hour Happiness Guarantee.',
    valuePropHeading: 'Why Gurley Homeowners Book Mojo Cleaning',
    valuePropLead:
      'A small town with a long history deserves a cleaning team that respects older woodwork, keeps pace with busy new-construction households, and shows up ready to work.',
    valuePropPillars: [
      {
        title: 'One ZIP, Every Corner',
        description:
          'Our US-72 routes reach the whole 35748 area: the historic town center, Gurley Pike, and the rural roads toward Keel Mountain and McMullen Road.',
        metricOrBadge: 'Gurley 35748',
      },
      {
        title: 'Gentle Detail for Older Homes',
        description:
          'Specialists hand-wipe trim, doors, and fixtures with color-coded microfiber, and you can request non-toxic products for homes with kids or pets.',
        metricOrBadge: 'Eco Options on Request',
      },
      {
        title: 'Clear, Customizable Checklists',
        description:
          'From a 37-point recurring routine to a 56-point move-in or move-out clean, every task is in writing and room priorities are yours to adjust.',
        metricOrBadge: 'Written Task Lists',
      },
    ],
    aboutPreviewHeading: 'Dependable Home Care for a Historic Railroad Town',
    aboutPreviewParagraphs: [
      'Before a Mojo Cleaning team steps into a Gurley home, each specialist has been background-checked, is covered by our insurance and bond, and has been trained on our room-by-room checklists. Teams usually work in pairs, which keeps larger homes moving on schedule.',
      'A young family in a new Popejoy Farms house might want a bi-weekly visit to stay ahead of busy school weeks, while a homeowner near the historic district might prefer a once-a-season 47-point deep clean. Either way, you choose the rooms, the priorities, and the frequency.',
    ],
    aboutDistinctiveNote:
      'Every Gurley visit includes the 48-Hour Happiness Guarantee: point out a missed checklist item within 48 hours and we re-clean it free.',
    serviceSectionHeading: 'Residential Cleaning Services Offered in Gurley',
    serviceSectionIntro:
      'Choose from all five Mojo Cleaning services, each available to homes in the 35748 ZIP code.',
    checklistPreviewHeading: 'Room-by-Room Checklists for Gurley Homes',
    checklistPreviewLead:
      'Review the 37-point recurring routine, the 47-point deep clean, and the 56-point move-in/move-out standard before you book.',
    reviewsSectionHeading: 'How We Stand Behind Every Gurley Clean',
    reviewsSectionNote:
      'Our 48-Hour Happiness Guarantee applies to every appointment in Gurley: let us know about a missed item and the team returns to make it right.',
    faqSectionHeading: 'Common Questions From Gurley Homeowners',
    quoteSectionHeading: 'Request Your Gurley House Cleaning Quote',
    quoteSectionLead:
      'Share your Gurley home’s size, layout, pets, and preferred schedule, and we will reply with a personalized quote.',
  },
  aboutContent: {
    heroEyebrow: 'About Mojo Cleaning • Gurley, Alabama (35748)',
    heroHeadline: 'Mojo Cleaning in Gurley, Alabama: Who We Are',
    heroLead:
      'Learn how our Huntsville-based teams care for Gurley homes, from older houses near the railroad to brand-new builds, with insured specialists and written standards.',
    philosophyHeading: 'Old Woodwork, New Floors, Same Standard',
    philosophyParagraphs: [
      'Gurley has its roots in the railroad and in spring water piped down from Keel Mountain; it was the first town in Madison County with its own waterworks. That blend of history and newer growth shows up inside local homes, where original trim and older floors sit just down the road from fresh construction.',
      'Our standard does not change with the age of the house. Insured, bonded, background-checked specialists follow a written checklist, bring their own HEPA vacuums and microfiber, and adjust products for delicate finishes or for clients who prefer eco-friendly cleaners.',
    ],
    localCommitmentHeading: 'Fitting Around Gurley Schedules',
    localCommitmentParagraphs: [
      'Between the US-72 drive to Huntsville or Redstone Arsenal and school runs to Madison County Elementary or Madison County High School, Gurley weekdays fill up fast. We clean Monday through Friday from 8:00 AM to 6:00 PM, with Saturdays by arrangement, and secure keypad or lockbox entry means you do not have to be home.',
      'Whether you need standing bi-weekly upkeep or a single post-construction clean when a remodel wraps up, the same 48-Hour Happiness Guarantee covers the visit.',
    ],
    standardsList: [
      {
        title: 'Serving All of 35748',
        detail:
          'Routes cover the historic town center, Gurley Pike, Popejoy Farms, and the Keel Mountain side of town.',
      },
      {
        title: 'Documented Checklists',
        detail: '37, 47, and 56-point lists you can review and customize room by room.',
      },
      {
        title: 'Screened, Insured Specialists',
        detail: 'Background-checked, bonded team members trained before their first home visit.',
      },
      {
        title: '48-Hour Happiness Guarantee',
        detail: 'Missed checklist items reported within 48 hours are re-cleaned free.',
      },
    ],
    serviceAreaClarification:
      'Mojo Cleaning LLC is headquartered in Huntsville and does not operate an office or storefront in Gurley. Gurley (ZIP 35748) is a verified service area, and our teams travel directly to your home with everything needed to clean.',
  },
  faqs: [
    {
      id: 'faq-loc-gur-1',
      question:
        'Do you serve homes in the Gurley Historic District as well as newer areas like Popejoy Farms?',
      answer:
        'Yes. We clean throughout the 35748 ZIP code, including older homes in and around the historic district, new construction in Popejoy Farms off Gurley Pike, and rural homes toward Keel Mountain.',
      category: 'location',
      locationId: 'gurley-al',
      publicationStatus: 'published',
    },
    {
      id: 'faq-loc-gur-2',
      question: 'How do you clean older wood trim and floors in historic Gurley homes?',
      answer:
        'Specialists use soft, color-coded microfiber and products suited to each surface, and you can flag delicate finishes or areas to avoid on your customized checklist. Eco-friendly, non-toxic products are available on request.',
      category: 'location',
      locationId: 'gurley-al',
      publicationStatus: 'published',
    },
    {
      id: 'faq-loc-gur-3',
      question: 'How far does your team travel to reach Gurley?',
      answer:
        'Our teams come from Huntsville along US-72, roughly 16 miles to the east. We do not have an office in Gurley, but the town is within our verified service area and teams arrive with all supplies.',
      category: 'location',
      locationId: 'gurley-al',
      publicationStatus: 'published',
    },
    {
      id: 'faq-loc-gur-4',
      question: 'Can I book a Saturday cleaning in Gurley?',
      answer:
        'Saturday appointments are available by request. Standard hours are Monday through Friday, 8:00 AM to 6:00 PM, and we are closed Sundays. Call (256) 418-8199 to ask about Saturday availability.',
      category: 'location',
      locationId: 'gurley-al',
      publicationStatus: 'published',
    },
  ],
  seo: {
    title: 'Maid Service & House Cleaning in Gurley, AL | Mojo Cleaning',
    metaDescription:
      'Maid service & house cleaning in Gurley, AL 35748 for historic homes and new builds off Gurley Pike. Insured teams, supplies included, 48-hour guarantee.',
    canonicalPath: '/gurley-al/',
    primaryIntent: 'Hire a residential house cleaning or maid service in Gurley, AL',
    primaryQuery: 'house cleaning gurley al',
    secondaryQueries: [
      'cleaning services gurley al',
      'maid service gurley al',
      'house cleaners gurley al',
      'deep cleaning gurley al',
      'move in cleaning gurley al',
      'move out cleaning gurley al',
      'home cleaning service 35748',
    ],
  },
  publicationStatus: 'published',
};

export const GURLEY_AL_SERVICE_LOCATIONS: LocationServiceEntity[] = [
  // ---------------------------------------------------------------------------
  // 1. Recurring Residential Cleaning — Gurley
  // ---------------------------------------------------------------------------
  {
    id: 'gurley-al__recurring-residential-cleaning',
    serviceId: 'recurring-residential-cleaning',
    locationId: 'gurley-al',
    urlPath: '/gurley-al/services/recurring-residential-cleaning/',
    isAvailable: true,
    publicationStatus: 'published',
    headline: 'Recurring House Cleaning in Gurley, Alabama',
    subheadline:
      'Scheduled weekly, bi-weekly, or monthly cleaning on a 37-point list for Gurley homes in 35748, with no long-term commitment.',
    introParagraphs: [
      'Life in Gurley moves between US-72 commutes, school events at Madison County High School, and weekend hikes on Keel Mountain. A recurring cleaning plan keeps the house from turning into one more weekend project.',
      'On every recurring visit, the team works through the same 37-point list: wiping counters and appliance fronts, scrubbing sinks, showers, tubs, and toilets, dusting reachable surfaces, and vacuuming and mopping floors. Pick weekly, bi-weekly, or monthly, and change it whenever your calendar does.',
    ],
    localCustomerGuidance:
      'Popular with households in new Popejoy Farms homes that want fresh finishes to stay that way, and with owners of older Gurley houses who prefer steady, light upkeep over occasional heavy scrubbing.',
    neighborhoodSpotlight: [
      'Popejoy Farms & Gurley Pike (35748)',
      'Historic Gurley Town Center',
      'Keel Mountain & McMullen Road Homes',
    ],
    whyLocalHomeownersChoose: [
      {
        title: 'Flexible Frequency',
        detail: 'Weekly, bi-weekly, or monthly, with no long-term contract to sign.',
      },
      {
        title: 'Your Rooms, Your Priorities',
        detail: 'Customize the checklist to skip unused rooms or focus on the kitchen and baths.',
      },
      {
        title: 'Re-Clean Promise',
        detail: 'Any missed item reported within 48 hours is re-cleaned at no cost.',
      },
    ],
    includedSummary: [
      'Recurring 37-point checklist for the kitchen, bathrooms, bedrooms, and shared rooms',
      'Countertops, sinks, appliance fronts, showers, tubs, and toilets cleaned',
      'Dusting plus HEPA vacuuming and mopping of hard floors and carpets',
    ],
    localSchedulingNote:
      'Recurring Gurley (35748) visits run on weekdays, with Saturday appointments by arrangement.',
    image: {
      src: '/images/team-pendant-care.jpg',
      webp: '/images/team-pendant-care.webp',
      webpMobile: '/images/team-pendant-care-640w.webp',
      alt: 'Mojo Cleaning specialist dusting a light fixture on a recurring visit in Gurley, AL',
      width: 1280,
      height: 714,
      caption: 'Weekly, bi-weekly, and monthly house cleaning in Gurley, AL (35748).',
    },
    faqs: [
      {
        id: 'faq-sl-gur-rec-1',
        question: 'Which recurring schedule works best for a new-construction home in Gurley?',
        answer:
          'Bi-weekly visits are a practical middle ground for busy households, weekly service suits homes with several kids or pets, and monthly can work for smaller households. You can switch frequency at any time.',
        category: 'service_location',
        serviceId: 'recurring-residential-cleaning',
        locationId: 'gurley-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-gur-rec-2',
        question: 'Do I need to be home during recurring cleanings in 35748?',
        answer:
          'No. You can share a garage keypad, smart-lock, or lockbox code when booking. Access details are kept confidential, and the team locks up when the visit is finished.',
        category: 'service_location',
        serviceId: 'recurring-residential-cleaning',
        locationId: 'gurley-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-gur-rec-3',
        question: 'Can our Gurley recurring service use eco-friendly products?',
        answer:
          'Yes. Non-toxic, eco-friendly products are available on request. Note the preference when you book and it will be saved to your home’s checklist for every visit.',
        category: 'service_location',
        serviceId: 'recurring-residential-cleaning',
        locationId: 'gurley-al',
        publicationStatus: 'published',
      },
    ],
    seo: {
      title: 'Recurring House Cleaning in Gurley, AL | Mojo Cleaning',
      metaDescription:
        'Recurring house cleaning in Gurley, AL 35748: weekly, bi-weekly or monthly visits on a 37-point checklist. No contracts, all supplies & 48-hour guarantee.',
      canonicalPath: '/gurley-al/services/recurring-residential-cleaning/',
      primaryIntent: 'Book recurring weekly or bi-weekly house cleaning in Gurley, AL',
      primaryQuery: 'recurring house cleaning gurley al',
      secondaryQueries: [
        'weekly house cleaning gurley al',
        'biweekly cleaning service gurley al',
        'monthly maid service gurley al',
        'regular housekeeping 35748',
      ],
    },
  },
  // ---------------------------------------------------------------------------
  // 2. Deep House Cleaning — Gurley
  // ---------------------------------------------------------------------------
  {
    id: 'gurley-al__deep-house-cleaning',
    serviceId: 'deep-house-cleaning',
    locationId: 'gurley-al',
    urlPath: '/gurley-al/services/deep-house-cleaning/',
    isAvailable: true,
    publicationStatus: 'published',
    headline: 'Deep House Cleaning in Gurley, Alabama',
    subheadline:
      'A 47-point detail clean for Gurley homes, old and new, covering baseboards, doors, fans, cabinet fronts, and grout (35748).',
    introParagraphs: [
      'Older Gurley houses have more trim, more doors, and more corners where dust hides, while newer homes off Gurley Pike start to show wear in grout lines and on cabinet fronts after a few busy years. A deep clean brings both back to a fresh starting point.',
      'Our 47-point deep clean starts with all 37 recurring tasks and then adds the detail work: baseboards hand-wiped, interior doors and door frames cleaned, cabinet exteriors and switch plates wiped, ceiling fans dusted, and tile grout scrubbed. The team brings HEPA vacuums and every product.',
    ],
    localCustomerGuidance:
      'Book a Gurley deep clean ahead of spring pollen season, before holiday guests arrive, when preparing to sell, or as the opening visit before recurring care.',
    neighborhoodSpotlight: [
      'Older Homes Near the Gurley Historic District',
      'Newer Homes in Popejoy Farms',
      'Wooded Lots Toward Keel Mountain',
    ],
    whyLocalHomeownersChoose: [
      {
        title: 'Detail Work Done by Hand',
        detail: 'Baseboards, door frames, and switch plates are wiped individually, not skipped.',
      },
      {
        title: 'Kitchen and Bath Refresh',
        detail: 'Cabinet exteriors cleaned and grout scrubbed for a visibly brighter finish.',
      },
      {
        title: '48-Hour Assurance',
        detail: 'Any of the 47 tasks missed? Tell us within 48 hours and we return free.',
      },
    ],
    includedSummary: [
      'Complete 37-task recurring routine in every room',
      'Baseboards, interior doors, frames, switch plates, and ceiling fans detailed',
      'Cabinet exteriors wiped and tile grout scrubbed in kitchens and baths',
    ],
    localSchedulingNote:
      'Deep cleans booked Monday–Friday across Gurley (35748); Saturdays by appointment.',
    image: {
      src: '/images/team-cabinet-detail.jpg',
      webp: '/images/team-cabinet-detail.webp',
      webpMobile: '/images/team-cabinet-detail-640w.webp',
      alt: 'Mojo Cleaning specialist wiping cabinet fronts during a deep clean of a Gurley, AL kitchen',
      width: 1280,
      height: 714,
      caption: '47-point deep house cleaning for Gurley, AL homes (35748).',
    },
    faqs: [
      {
        id: 'faq-sl-gur-deep-1',
        question: 'Is a deep clean a good idea for an older home near downtown Gurley?',
        answer:
          'Yes. Older homes often have extra trim, paneled doors, and grout that a routine clean does not reach. The 47-point deep clean adds hand-wiped baseboards, doors and frames, switch plates, fans, and grout scrubbing.',
        category: 'service_location',
        serviceId: 'deep-house-cleaning',
        locationId: 'gurley-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-gur-deep-2',
        question: 'How long does a deep clean take in a Gurley home?',
        answer:
          'It depends on square footage, the number of bathrooms, and the current condition of the house. Most homes are handled by a two-specialist team, and we confirm the expected timeframe along with your quote.',
        category: 'service_location',
        serviceId: 'deep-house-cleaning',
        locationId: 'gurley-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-gur-deep-3',
        question: 'Which rooms get the most attention during a 47-point deep clean in 35748?',
        answer:
          'Kitchens and bathrooms usually take the most time because of cabinet fronts, grout, and fixtures, but bedrooms and living areas also get baseboards, doors, switch plates, and ceiling fans detailed. Tell us which rooms matter most to you.',
        category: 'service_location',
        serviceId: 'deep-house-cleaning',
        locationId: 'gurley-al',
        publicationStatus: 'published',
      },
    ],
    seo: {
      title: 'Deep House Cleaning in Gurley, AL | Mojo Cleaning',
      metaDescription:
        'Deep house cleaning in Gurley, AL 35748: 47-point clean adding baseboards, doors, fans, switch plates, cabinet fronts & grout. Insured, 48-hour guarantee.',
      canonicalPath: '/gurley-al/services/deep-house-cleaning/',
      primaryIntent: 'Book a one-time or seasonal deep house cleaning in Gurley, AL',
      primaryQuery: 'deep house cleaning gurley al',
      secondaryQueries: [
        'deep cleaning gurley al',
        'deep cleaning service gurley al',
        'top to bottom house cleaning gurley al',
        'seasonal deep clean 35748',
      ],
    },
  },
  // ---------------------------------------------------------------------------
  // 3. Move-In Cleaning — Gurley
  // ---------------------------------------------------------------------------
  {
    id: 'gurley-al__move-in-cleaning',
    serviceId: 'move-in-cleaning',
    locationId: 'gurley-al',
    urlPath: '/gurley-al/services/move-in-cleaning/',
    isAvailable: true,
    publicationStatus: 'published',
    headline: 'Move-In Cleaning in Gurley, Alabama',
    subheadline:
      'Empty-home cleaning on a 56-point checklist, inside cabinets, pantry, closets, oven, and fridge, for new Gurley residents (35748).',
    introParagraphs: [
      'Whether you just got the keys to a resale home near the old railroad town center or a newly finished house in Popejoy Farms, the first job in Gurley is making the place feel like yours. Starting from a clean, empty house makes unpacking faster and far more pleasant.',
      'Our 56-point move-in clean covers the insides of kitchen cabinets, drawers, and the pantry, bathroom vanities, and closet shelving, plus the oven and refrigerator interiors and the window blinds. Baseboards, doors, light fixtures, and floors are detailed so the house is ready for furniture.',
    ],
    localCustomerGuidance:
      'Plan the move-in clean between closing and moving day, while the house is still empty. Make sure water and electricity are on; buyers relocating to Gurley from another state can share lockbox or smart-lock access.',
    neighborhoodSpotlight: [
      'New Homes in Popejoy Farms',
      'Resale Homes in Historic Gurley',
      'Country Homes Near Keel Mountain',
    ],
    whyLocalHomeownersChoose: [
      {
        title: 'Clean Storage Before Unpacking',
        detail: 'Cabinets, drawers, pantry shelves, and closets are wiped inside first.',
      },
      {
        title: 'Oven and Fridge Included',
        detail: 'Both appliance interiors are part of the 56-point standard.',
      },
      {
        title: 'Guarantee on Move-In Day',
        detail: 'Report a missed item within 48 hours and the team comes back to re-clean it.',
      },
    ],
    includedSummary: [
      'Inside every cabinet, drawer, and pantry shelf in the kitchen',
      'Oven and refrigerator interiors, bathroom vanities, and closet shelving',
      'Blinds, baseboards, doors, fixtures, and floors throughout the empty home',
    ],
    localSchedulingNote:
      'Move-in cleans available weekdays across Gurley (35748), with Saturday times by appointment.',
    image: {
      src: '/images/team-living-room.jpg',
      webp: '/images/team-living-room.webp',
      webpMobile: '/images/team-living-room-640w.webp',
      alt: 'Mojo Cleaning team preparing a living room before a family moves into a Gurley, AL home',
      width: 1280,
      height: 714,
      caption: '56-point move-in cleaning for new and resale homes in Gurley, AL (35748).',
    },
    faqs: [
      {
        id: 'faq-sl-gur-movein-1',
        question:
          'Our new Popejoy Farms home was just finished. Should we book move-in or post-construction cleaning?',
        answer:
          'If the builder has already done a final clean and the home looks mostly dust-free, a 56-point move-in clean is usually the right choice. If drywall dust or sawdust is still visible on sills, cabinets, and floors, post-construction cleaning with multiple HEPA passes is the better fit. We can help you decide when you request a quote.',
        category: 'service_location',
        serviceId: 'move-in-cleaning',
        locationId: 'gurley-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-gur-movein-2',
        question: 'Are the oven and refrigerator interiors included in a Gurley move-in clean?',
        answer:
          'Yes. Both appliance interiors are standard on the 56-point move-in checklist, along with cabinets, drawers, the pantry, vanities, closets, and blinds.',
        category: 'service_location',
        serviceId: 'move-in-cleaning',
        locationId: 'gurley-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-gur-movein-3',
        question: 'How soon after closing on a Gurley home can you clean?',
        answer:
          'Reach out as soon as you know your closing date. We will match a weekday slot, or a Saturday by appointment, to the window between getting the keys and moving furniture in.',
        category: 'service_location',
        serviceId: 'move-in-cleaning',
        locationId: 'gurley-al',
        publicationStatus: 'published',
      },
    ],
    seo: {
      title: 'Move-In Cleaning in Gurley, AL | Mojo Cleaning',
      metaDescription:
        'Move-in cleaning in Gurley, AL 35748: 56-point empty-home clean inside cabinets, pantry, closets, oven & fridge, for resale & new homes. 48-hour guarantee.',
      canonicalPath: '/gurley-al/services/move-in-cleaning/',
      primaryIntent: 'Book a pre-move-in house cleaning service in Gurley, AL',
      primaryQuery: 'move-in cleaning gurley al',
      secondaryQueries: [
        'move in house cleaning gurley al',
        'new home cleaning gurley alabama',
        'empty house cleaning 35748',
      ],
    },
  },
  // ---------------------------------------------------------------------------
  // 4. Move-Out Cleaning — Gurley
  // ---------------------------------------------------------------------------
  {
    id: 'gurley-al__move-out-cleaning',
    serviceId: 'move-out-cleaning',
    locationId: 'gurley-al',
    urlPath: '/gurley-al/services/move-out-cleaning/',
    isAvailable: true,
    publicationStatus: 'published',
    headline: 'Move-Out Cleaning in Gurley, Alabama',
    subheadline:
      'Inspection-focused 56-point turnover cleaning plus an itemized receipt for Gurley renters, sellers, and landlords (35748).',
    introParagraphs: [
      'Leaving Gurley, or just moving across town? The final clean is the last thing between you and handing over the keys. Our team takes it on once the boxes are gone so you can focus on the move itself.',
      'The 56-point turnover checklist includes the inside of the oven and refrigerator, inside cabinets and drawers, the pantry, bathroom vanities, closets, window blinds, baseboards, interior doors, and floors in every room. Afterward you receive an itemized receipt, useful for a landlord, a property manager, or a closing file.',
    ],
    localCustomerGuidance:
      'Schedule after everything has been moved out and leave utilities connected until the team finishes. The receipt documents the work; the landlord makes the final call on any deposit.',
    neighborhoodSpotlight: [
      'Rental Homes Along US-72 in Gurley',
      'Home Sales Near the Historic District',
      'Turnovers Off Gurley Pike',
    ],
    whyLocalHomeownersChoose: [
      {
        title: 'Paper Trail for Landlords',
        detail: 'An itemized receipt lists the 56-point turnover work completed.',
      },
      {
        title: 'The Spots Inspectors Open',
        detail: 'Inside appliances, cabinets, drawers, and closets are fully cleaned.',
      },
      {
        title: 'Free Return Within 48 Hours',
        detail: 'If a checklist item was missed, we come back and re-clean it.',
      },
    ],
    includedSummary: [
      'Full 56-point turnover across the kitchen, bathrooms, closets, and living spaces',
      'Inside the oven, refrigerator, cabinets, drawers, pantry, and vanities',
      'Blinds, baseboards, doors, and floors, with an itemized receipt at completion',
    ],
    localSchedulingNote:
      'Move-out turnovers in Gurley (35748) on weekdays, plus Saturdays by appointment.',
    image: {
      src: '/images/team-cabinet-detail.jpg',
      webp: '/images/team-cabinet-detail.webp',
      webpMobile: '/images/team-cabinet-detail-640w.webp',
      alt: 'Mojo Cleaning specialist cleaning inside kitchen cabinets during a Gurley, AL move-out',
      width: 1280,
      height: 714,
      caption: '56-point move-out turnover cleaning in Gurley, AL (35748).',
    },
    faqs: [
      {
        id: 'faq-sl-gur-moveout-1',
        question: 'Do you give Gurley renters a receipt for the landlord after a move-out clean?',
        answer:
          'Yes. Every move-out clean includes an itemized receipt showing the 56-point turnover work. Keep in mind that the landlord decides on the final deposit; the receipt documents what was cleaned.',
        category: 'service_location',
        serviceId: 'move-out-cleaning',
        locationId: 'gurley-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-gur-moveout-2',
        question: 'Can a Gurley homeowner book a move-out clean before the buyer’s final walk-through?',
        answer:
          'Yes. Once the house is empty, we can schedule the turnover clean ahead of the walk-through so cabinets, appliances, closets, and floors are presentable for the new owners.',
        category: 'service_location',
        serviceId: 'move-out-cleaning',
        locationId: 'gurley-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-gur-moveout-3',
        question: 'Should the house be completely empty before a move-out clean in 35748?',
        answer:
          'Ideally, yes. With furniture, boxes, and food removed, the team can reach inside every cabinet, drawer, closet, and appliance and clean floors wall to wall.',
        category: 'service_location',
        serviceId: 'move-out-cleaning',
        locationId: 'gurley-al',
        publicationStatus: 'published',
      },
    ],
    seo: {
      title: 'Move-Out Cleaning in Gurley, AL | Mojo Cleaning',
      metaDescription:
        'Move-out cleaning in Gurley, AL 35748: 56-point turnover of appliances, cabinets, closets & floors, plus an itemized landlord receipt. 48-hour guarantee.',
      canonicalPath: '/gurley-al/services/move-out-cleaning/',
      primaryIntent: 'Book a move-out or turnover cleaning service in Gurley, AL',
      primaryQuery: 'move-out cleaning gurley al',
      secondaryQueries: [
        'move out cleaning service gurley al',
        'rental move out cleaning gurley al',
        'landlord turnover cleaning 35748',
        'move out house cleaners gurley alabama',
      ],
    },
  },
  // ---------------------------------------------------------------------------
  // 5. Post-Construction Cleaning — Gurley
  // ---------------------------------------------------------------------------
  {
    id: 'gurley-al__post-construction-cleaning',
    serviceId: 'post-construction-cleaning',
    locationId: 'gurley-al',
    urlPath: '/gurley-al/services/post-construction-cleaning/',
    isAvailable: true,
    publicationStatus: 'published',
    headline: 'Post-Construction Cleaning in Gurley, Alabama',
    subheadline:
      'Detailed HEPA dust removal after new construction, additions, and renovations of older Gurley homes (35748).',
    introParagraphs: [
      'New homes are going up off Gurley Pike, and older houses around town are getting updated kitchens, baths, and additions. Both leave the same problem behind: a fine layer of drywall and sawdust that clings to cabinet shelves, window sills, light fixtures, and fresh flooring.',
      'Our post-construction cleaning goes after that dust in several HEPA vacuum passes, followed by microfiber wiping from the top of each room down. Cabinet and drawer interiors, vents, fans, trim, doors, and floors are all covered, and new counters, glass, and hardware are handled with care.',
    ],
    localCustomerGuidance:
      'Call once your contractor has wrapped up sanding, painting, and grout and cleared out large debris. For renovations in older Gurley homes, list the nearby rooms the dust may have reached so we can include them.',
    neighborhoodSpotlight: [
      'New Construction Off Gurley Pike',
      'Renovations of Older Homes in Town',
      'Additions on Rural Lots Toward Keel Mountain',
    ],
    whyLocalHomeownersChoose: [
      {
        title: 'Several Passes, Not One',
        detail: 'Repeated HEPA vacuuming lifts dust that a single sweep leaves behind.',
      },
      {
        title: 'Careful With Fresh Surfaces',
        detail: 'Microfiber cleaning for new countertops, mirrors, glass, and fixtures.',
      },
      {
        title: 'Ready to Live In',
        detail: 'Kitchens and baths are sanitized after dust removal so you can settle in right away.',
      },
    ],
    includedSummary: [
      'HEPA vacuuming and wiping of light fixtures, vents, fans, trim, and doors',
      'Construction dust removed inside cabinets, drawers, vanities, and closets',
      'Bathroom and kitchen sanitizing plus multi-pass floor cleaning',
    ],
    localSchedulingNote:
      'Post-construction cleans for Gurley homeowners and builders, weekdays and Saturdays by appointment.',
    image: {
      src: '/images/team-post-construction.jpg',
      webp: '/images/team-post-construction.webp',
      webpMobile: '/images/team-post-construction-640w.webp',
      alt: 'Mojo Cleaning specialist clearing drywall dust after construction in a Gurley, AL home',
      width: 1280,
      height: 714,
      caption: 'New-build and renovation dust removal in Gurley, AL (35748).',
    },
    faqs: [
      {
        id: 'faq-sl-gur-post-1',
        question: 'Can you clean up after renovating an older house near the Gurley Historic District?',
        answer:
          'Yes. Renovation dust often spreads beyond the work area, so we include the adjoining rooms you identify and take care with older trim and floors during the multi-pass HEPA and microfiber process.',
        category: 'service_location',
        serviceId: 'post-construction-cleaning',
        locationId: 'gurley-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-gur-post-2',
        question: 'What does post-construction cleaning include that a move-in clean does not?',
        answer:
          'Post-construction cleaning focuses on removing heavy, fine construction dust with repeated HEPA passes across vents, fixtures, trim, cabinet interiors, and floor seams before final sanitizing. A move-in clean assumes the home is already free of construction debris.',
        category: 'service_location',
        serviceId: 'post-construction-cleaning',
        locationId: 'gurley-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-gur-post-3',
        question: 'Is post-construction cleaning in Gurley covered by the 48-Hour Happiness Guarantee?',
        answer:
          'Yes. If you notice a missed checklist item within 48 hours, contact us and the team will return to re-clean it at no charge.',
        category: 'service_location',
        serviceId: 'post-construction-cleaning',
        locationId: 'gurley-al',
        publicationStatus: 'published',
      },
    ],
    seo: {
      title: 'Post-Construction Cleaning in Gurley, AL | Mojo Cleaning',
      metaDescription:
        'Post-construction cleaning in Gurley, AL 35748: multi-pass HEPA removal of drywall dust after new builds & remodels, cabinets to floors. 48-hour guarantee.',
      canonicalPath: '/gurley-al/services/post-construction-cleaning/',
      primaryIntent: 'Book post-construction or renovation cleaning in Gurley, AL',
      primaryQuery: 'post-construction cleaning gurley al',
      secondaryQueries: [
        'construction cleanup gurley al',
        'new construction cleaning gurley al',
        'remodel dust cleaning 35748',
      ],
    },
  },
];
