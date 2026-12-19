import type { LocationEntity, LocationServiceEntity } from '../entities';

/**
 * Hazel Green, AL (35750) — north-central Madison County expansion page.
 * Local facts verified via web search (Wikipedia CDP entry, Madison County Schools,
 * Madison County Parks & Recreation, Lennar / Davidson Homes community pages).
 */

export const HAZEL_GREEN_AL_LOCATION: LocationEntity = {
  id: 'hazel-green-al',
  slug: 'hazel-green-al',
  urlPath: '/hazel-green-al/',
  name: 'Hazel Green, AL',
  fullStateName: 'Hazel Green, Alabama',
  city: 'Hazel Green',
  state: 'Alabama',
  stateAbbr: 'AL',
  county: 'Madison County',
  regionLabel: 'North Madison County • US-231/431 Corridor Toward the Tennessee Line (35750)',
  isPrimaryHub: false,
  verifiedServiceArea: true,
  zipCodes: ['35750'],
  neighborhoods: [
    'US-231/431 Corridor & Hazel Green High School Area (35750)',
    'Townsend Farms, Clearview & Newer Subdivisions (35750)',
    'Joe Quick Road & Charity Lane (35750)',
    'Bobo Section Road Acreage & Rural Homesites (35750)',
  ],
  directoryCardSummary:
    'Recurring maid service, 47-point deep cleans, 56-point move-in/move-out turnovers, and new-build dust removal for Hazel Green homes from the US-231/431 corridor to the farm roads near the Tennessee line (35750).',
  shortSummary:
    'Recurring, deep, move-in/move-out, and post-construction house cleaning for Hazel Green households in ZIP code 35750.',
  localIntroduction: [
    'Hazel Green sits in the northern stretch of Madison County, roughly halfway between Huntsville and the Tennessee state line, with US-231/431 serving as the spine that ties the community together. Drive a mile off the highway on Joe Quick Road, Charity Lane, or Bobo Section Road and the scenery shifts quickly from brand-new rooftops to open pasture and homes set on generous acreage.',
    'Mojo Cleaning sends insured, background-checked two-person teams up the 231/431 corridor from our Huntsville headquarters to clean Hazel Green homes on a schedule that fits rural driveways and busy school-year calendars alike. Choose a weekly, bi-weekly, or monthly recurring plan, a one-time 47-point deep clean, a 56-point move-in or move-out turnover, or multi-pass dust removal after a build, all with supplies and HEPA vacuums brought to your door.',
  ],
  localHousingContext:
    'Hazel Green’s housing stock ranges from older farmhouses and brick ranches on rural lots to fresh construction in communities such as Townsend Farms (across the highway from Hazel Green High School), Clearview, Forest Glen, and Meadow Crest. Many homes here are only a few years old, while others sit on acreage where red-clay mud and pollen from surrounding fields find their way onto entry floors.',
  commuteAndLifestyleContext:
    'Most Hazel Green residents head south on US-231/431 each morning toward Huntsville, Research Park, or Redstone Arsenal, so a midday cleaning window with a garage keypad or lockbox code lets the work happen while the house is empty. Evenings and weekends tend to fill up with youth sports at the Hazel Green Recreation Center grounds on Carriger Road and Friday nights around Hazel Green High.',
  serviceAvailabilityNote:
    'Hazel Green (35750) appointments run Monday through Friday from 8:00 AM to 6:00 PM, with Saturday visits available by appointment.',
  mapEmbedUrl:
    'https://maps.google.com/maps?q=Hazel+Green,+AL&t=&z=12&ie=UTF8&iwloc=&output=embed',
  googleMapsUrl: 'https://www.google.com/maps/place/Hazel+Green,+AL/',
  latitude: 34.9236,
  longitude: -86.5669,
  availableServiceIds: [
    'recurring-residential-cleaning',
    'deep-house-cleaning',
    'move-in-cleaning',
    'move-out-cleaning',
    'post-construction-cleaning',
  ],
  nearbyLocationIds: ['meridianville-al', 'toney-al', 'new-market-al', 'huntsville-al'],
  heroImage: {
    src: '/images/team-living-room.jpg',
    webp: '/images/team-living-room.webp',
    webpMobile: '/images/team-living-room-640w.webp',
    alt: 'Mojo Cleaning specialists tidying a bright family living room in a Hazel Green, AL home',
    width: 1280,
    height: 714,
    caption: 'Residential house cleaning for Hazel Green households in ZIP code 35750.',
  },
  secondaryImage: {
    src: '/images/team-pendant-care.jpg',
    webp: '/images/team-pendant-care.webp',
    webpMobile: '/images/team-pendant-care-640w.webp',
    alt: 'Mojo Cleaning specialist hand-dusting a pendant light fixture in a Hazel Green, AL kitchen',
    width: 960,
    height: 1280,
    caption: 'Detail work on light fixtures, trim, and counters for homes along the 231/431 corridor.',
  },
  homepageContent: {
    heroEyebrow: 'Hazel Green, Alabama (35750) • North Madison County Home Cleaning',
    heroHeadline: 'Home Cleaning & Maid Services in Hazel Green, Alabama',
    heroSubheadline:
      'From new subdivisions near Hazel Green High School to farmhouses off Bobo Section Road, get a checklist-driven clean without giving up your Saturday. Compare recurring plans, deep cleans, and move-in/move-out turnovers, then request a quote.',
    heroSupportingNote:
      'Mojo Cleaning LLC is headquartered in Huntsville and travels to Hazel Green homes with insured, bonded, background-checked specialists, every supply included, and the 48-Hour Happiness Guarantee.',
    valuePropHeading: 'What Hazel Green Families Get From Every Visit',
    valuePropLead:
      'Whether your home went up last year in a new 35750 neighborhood or has stood on the same rural lot for decades, the goal is the same: a predictable, room-by-room clean you never have to re-check.',
    valuePropPillars: [
      {
        title: 'Built for Country-Road Living',
        description:
          'Long gravel drives, muddy boots, and field pollen are part of life north of Huntsville. Teams pay extra attention to entryways, mudrooms, and hard floors where the outdoors tends to follow you in.',
        metricOrBadge: 'Hazel Green 35750',
      },
      {
        title: 'A Checklist You Can Customize',
        description:
          'Start from our 37-point recurring list, step up to the 47-point deep clean, or book a 56-point empty-home turnover, then flag the rooms that matter most and the ones to skip.',
        metricOrBadge: '37 / 47 / 56 Points',
      },
      {
        title: 'Two-Specialist Teams, Fully Equipped',
        description:
          'Crews arrive with HEPA vacuums, color-coded microfiber, and professional products, and can switch to eco-friendly, non-toxic formulas on request for households with kids or pets.',
        metricOrBadge: 'Supplies Included',
      },
    ],
    aboutPreviewHeading: 'A Huntsville Cleaning Company That Makes the Drive North',
    aboutPreviewParagraphs: [
      'Hazel Green has grown fast, and many new homeowners here are juggling long commutes and packed sports calendars. Mojo Cleaning was built to take a recurring chore off that list: every specialist is insured, bonded, background-checked, and trained to follow the same written checklist in every room.',
      'Some Hazel Green households want a standing bi-weekly visit; others only need a deep clean before hosting family for the holidays or a move-out clean before handing over the keys. Either way, the scope is spelled out before the team arrives, so you know exactly what gets done.',
    ],
    aboutDistinctiveNote:
      'Spot something missed? Report it within 48 hours and the team comes back to Hazel Green to re-clean that item at no charge.',
    serviceSectionHeading: 'Cleaning Services Offered in Hazel Green',
    serviceSectionIntro:
      'All five Mojo Cleaning services are available to homes in the 35750 ZIP code, from weekly upkeep to post-construction detailing.',
    checklistPreviewHeading: 'See What Our Room-by-Room Checklists Cover',
    checklistPreviewLead:
      'Compare the 37 tasks in a recurring visit, the 47 tasks in a deep clean, and the full 56 tasks completed during a move-in or move-out turnover.',
    reviewsSectionHeading: 'Our 48-Hour Happiness Guarantee for Hazel Green Homes',
    reviewsSectionNote:
      'Feedback shown on this site comes from verified clients, and every Hazel Green visit carries the same 48-hour re-clean promise.',
    faqSectionHeading: 'Hazel Green Cleaning Questions',
    quoteSectionHeading: 'Get a Hazel Green House Cleaning Quote',
    quoteSectionLead:
      'Tell us about your Hazel Green home, including square footage, bedrooms, bathrooms, and any acreage or pet details, and we will put together a room-by-room quote.',
  },
  aboutContent: {
    heroEyebrow: 'About Mojo Cleaning • Serving Hazel Green, Alabama (35750)',
    heroHeadline: 'About Mojo Cleaning’s Service in Hazel Green, Alabama',
    heroLead:
      'How a Huntsville-headquartered cleaning company serves Hazel Green homeowners along US-231/431 and the rural roads that branch off it, with vetted specialists and written checklists.',
    philosophyHeading: 'Small-Town Pace, Professional Standards',
    philosophyParagraphs: [
      'Hazel Green still feels like a country community even as new neighborhoods fill in around Hazel Green High School and the 231/431 corridor. People here expect straight answers and reliable follow-through, and that is how Mojo Cleaning approaches every booking.',
      'Our specialists are insured, bonded, and background-checked before they ever enter a client’s home. They bring their own HEPA vacuums, color-coded microfiber, and cleaning products, and they work from a documented checklist instead of guessing what “clean” means to you.',
    ],
    localCommitmentHeading: 'Scheduling Around Commutes and Ball Fields',
    localCommitmentParagraphs: [
      'With so many Hazel Green residents driving south to Huntsville, Research Park, or Redstone Arsenal, weekday visits while the house is empty are the most popular option. Share a keypad code or lockbox instructions and the team handles the rest, locking up when finished.',
      'Recurring plans have no long-term contract, and one-time deep cleans, move turnovers, and post-construction visits can be booked on their own. Every appointment is covered by the 48-Hour Happiness Guarantee.',
    ],
    standardsList: [
      {
        title: 'Coverage Across ZIP 35750',
        detail: 'From subdivisions beside the US-231/431 corridor to acreage homes off Bobo Section Road and Charity Lane.',
      },
      {
        title: 'Written, Customizable Checklists',
        detail: '37-point recurring, 47-point deep, and 56-point move-in/move-out scopes tailored to your rooms.',
      },
      {
        title: 'Vetted, Insured & Bonded Teams',
        detail: 'Background-checked specialists, usually working in pairs, with every supply provided.',
      },
      {
        title: '48-Hour Happiness Guarantee',
        detail: 'Report a missed checklist item within 48 hours and we return to re-clean it free.',
      },
    ],
    serviceAreaClarification:
      'Mojo Cleaning LLC is a service-area business headquartered in Huntsville. We do not have an office or storefront in Hazel Green; our insured teams travel to homes throughout the 35750 ZIP code with all equipment and supplies.',
  },
  faqs: [
    {
      id: 'faq-loc-hzg-1',
      question: 'Do you clean homes on rural acreage outside the main Hazel Green subdivisions?',
      answer:
        'Yes. We serve the whole 35750 ZIP code, including homes on larger lots off roads like Bobo Section Road, Joe Quick Road, and Charity Lane. Just note any long or gated driveway, parking instructions, or outbuildings you do or do not want included when you request a quote.',
      category: 'location',
      locationId: 'hazel-green-al',
      publicationStatus: 'published',
    },
    {
      id: 'faq-loc-hzg-2',
      question: 'Is Mojo Cleaning based in Hazel Green?',
      answer:
        'No. Mojo Cleaning LLC is headquartered in Huntsville and operates as a service-area business, so there is no Hazel Green office or storefront. Our teams drive north on US-231/431 to your home with every supply they need.',
      category: 'location',
      locationId: 'hazel-green-al',
      publicationStatus: 'published',
    },
    {
      id: 'faq-loc-hzg-3',
      question: 'Can you work around red clay, mud, and pollen tracked in from Hazel Green fields?',
      answer:
        'Yes. Tell us about high-traffic entry points such as mudrooms, back doors, or garage entries and the team will give those floors and baseboards extra attention. During heavy pollen seasons, many homeowners add sills and ceiling fans as priority items on their checklist.',
      category: 'location',
      locationId: 'hazel-green-al',
      publicationStatus: 'published',
    },
    {
      id: 'faq-loc-hzg-4',
      question: 'Which days do teams come to Hazel Green, and are Saturdays possible?',
      answer:
        'Hazel Green visits are scheduled Monday through Friday between 8:00 AM and 6:00 PM. Saturday appointments are available by request, and we are closed Sundays. Call (256) 418-8199 or email hello@mojocleaningservice.com to check openings.',
      category: 'location',
      locationId: 'hazel-green-al',
      publicationStatus: 'published',
    },
  ],
  seo: {
    title: 'Hazel Green, AL House Cleaning & Maid Service | Mojo',
    metaDescription:
      'House cleaning in Hazel Green, AL (35750): insured two-person teams, all supplies included, 37- to 56-point checklists & a 48-Hour Happiness Guarantee.',
    canonicalPath: '/hazel-green-al/',
    primaryIntent: 'Hire a trusted residential house cleaning service in Hazel Green, AL',
    primaryQuery: 'house cleaning hazel green al',
    secondaryQueries: [
      'cleaning services hazel green al',
      'maid service hazel green al',
      'house cleaners hazel green al',
      'deep cleaning hazel green al',
      'move out cleaning hazel green al',
      'home cleaning service 35750',
      'cleaning lady hazel green alabama',
    ],
  },
  publicationStatus: 'published',
};

export const HAZEL_GREEN_AL_SERVICE_LOCATIONS: LocationServiceEntity[] = [
  // ---------------------------------------------------------------------------
  // 1. Recurring Residential Cleaning — Hazel Green
  // ---------------------------------------------------------------------------
  {
    id: 'hazel-green-al__recurring-residential-cleaning',
    serviceId: 'recurring-residential-cleaning',
    locationId: 'hazel-green-al',
    urlPath: '/hazel-green-al/services/recurring-residential-cleaning/',
    isAvailable: true,
    publicationStatus: 'published',
    headline: 'Recurring House Cleaning in Hazel Green, Alabama',
    subheadline:
      'Weekly, every-other-week, or monthly maid service for Hazel Green homes in ZIP 35750, with no long-term contract.',
    introParagraphs: [
      'Between the drive down US-231/431 and evenings at the ball fields on Carriger Road, weekday time is scarce for a lot of Hazel Green families. A standing recurring clean means the bathrooms, kitchen, and floors are handled on a set rhythm, so weekends stay free for the things you actually moved north for.',
      'Each visit follows our 37-point recurring checklist: counters, sinks, and appliance exteriors in the kitchen; showers, tubs, toilets, and mirrors in the bathrooms; dusting, bed-making, and vacuuming or mopping throughout. Two-person teams bring all products and HEPA vacuums, and you can pause or change frequency without penalty.',
    ],
    localCustomerGuidance:
      'A bi-weekly plan suits most Hazel Green households with kids or pets; homes on acreage with frequent outdoor traffic often prefer weekly floor care. Leave a keypad code and the team can finish while you are at work in Huntsville.',
    neighborhoodSpotlight: [
      'Townsend Farms & Homes Near Hazel Green High School (35750)',
      'Clearview, Forest Glen & Meadow Crest Area (35750)',
      'Farmhouses & Acreage Off Bobo Section Road (35750)',
    ],
    whyLocalHomeownersChoose: [
      {
        title: 'Flexible, Contract-Free Plans',
        detail:
          'Switch between weekly, bi-weekly, and monthly visits as school seasons and work travel change.',
      },
      {
        title: 'Same Checklist, Every Visit',
        detail:
          'A written 37-point list keeps results consistent, and you can mark rooms to prioritize or skip.',
      },
      {
        title: 'Re-Clean Within 48 Hours',
        detail:
          'If a checklist item gets missed, let us know within 48 hours and the team returns to fix it free.',
      },
    ],
    includedSummary: [
      '37 recurring tasks spread across kitchen, bathrooms, bedrooms, and living spaces',
      'Wiped counters, sinks, appliance fronts, and sanitized tubs, showers, and toilets',
      'Dusted surfaces and fan blades within reach, plus vacuumed and mopped hard floors and rugs',
    ],
    localSchedulingNote:
      'Recurring weekday routes cover Hazel Green (35750); Saturday slots by appointment.',
    image: {
      src: '/images/team-living-room.jpg',
      webp: '/images/team-living-room.webp',
      webpMobile: '/images/team-living-room-640w.webp',
      alt: 'Two Mojo Cleaning specialists finishing a recurring living room clean in a Hazel Green, AL home',
      width: 1280,
      height: 714,
      caption: 'Weekly, bi-weekly, and monthly recurring cleaning for Hazel Green homes.',
    },
    faqs: [
      {
        id: 'faq-sl-hzg-rec-1',
        question: 'Can my Hazel Green recurring clean be scheduled while I commute to Redstone Arsenal or Research Park?',
        answer:
          'Yes. Most recurring clients in Hazel Green book a weekday window and share a garage keypad, smart-lock, or lockbox code. The team completes the 37-point checklist, locks up, and lets you know when they are done.',
        category: 'service_location',
        serviceId: 'recurring-residential-cleaning',
        locationId: 'hazel-green-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-hzg-rec-2',
        question: 'We live on a few acres with dogs. Can recurring visits focus more on floors and entryways?',
        answer:
          'Absolutely. Your checklist is customizable, so the team can spend more time on mudroom floors, back-door entries, and pet-hair-heavy rugs and less on rarely used guest rooms. Eco-friendly, non-toxic products are available on request.',
        category: 'service_location',
        serviceId: 'recurring-residential-cleaning',
        locationId: 'hazel-green-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-hzg-rec-3',
        question: 'Is there a contract if I sign up for bi-weekly cleaning in Hazel Green?',
        answer:
          'No long-term contract is required. You can adjust frequency, skip a visit with notice, or cancel when your needs change.',
        category: 'service_location',
        serviceId: 'recurring-residential-cleaning',
        locationId: 'hazel-green-al',
        publicationStatus: 'published',
      },
    ],
    seo: {
      title: 'Recurring House Cleaning in Hazel Green, AL | Mojo Cleaning',
      metaDescription:
        'Weekly, bi-weekly or monthly house cleaning in Hazel Green, AL 35750. A 37-point checklist, supplies included, no contracts & a 48-hour re-clean promise.',
      canonicalPath: '/hazel-green-al/services/recurring-residential-cleaning/',
      primaryIntent: 'Book weekly or bi-weekly recurring house cleaning in Hazel Green, AL',
      primaryQuery: 'recurring house cleaning hazel green al',
      secondaryQueries: [
        'weekly maid service hazel green al',
        'biweekly house cleaning hazel green al',
        'monthly cleaning service hazel green al',
        'regular housekeeping 35750',
      ],
    },
  },
  // ---------------------------------------------------------------------------
  // 2. Deep House Cleaning — Hazel Green
  // ---------------------------------------------------------------------------
  {
    id: 'hazel-green-al__deep-house-cleaning',
    serviceId: 'deep-house-cleaning',
    locationId: 'hazel-green-al',
    urlPath: '/hazel-green-al/services/deep-house-cleaning/',
    isAvailable: true,
    publicationStatus: 'published',
    headline: 'Deep House Cleaning in Hazel Green, Alabama',
    subheadline:
      'A 47-point top-to-bottom reset for Hazel Green homes, from baseboards and door frames to grout lines and ceiling fans.',
    introParagraphs: [
      'Country living has its own kind of grime. Fine field dust settles on ceiling fans, spring pollen coats window sills, and months of boots coming in from the yard leave baseboards and grout looking tired. A 47-point deep clean tackles the build-up that routine tidying never quite reaches in a Hazel Green home.',
      'The visit includes everything on our 37-point recurring list plus hand-wiped baseboards, interior doors and frames, cabinet exteriors, light switch plates, ceiling fans, and scrubbed tile grout. It is a smart one-time refresh before relatives arrive for the holidays, after a long summer of kids home from school, or as the first visit before starting a recurring plan.',
    ],
    localCustomerGuidance:
      'Hazel Green homeowners often time a deep clean for late spring, once pollen season eases, or for early fall ahead of holiday hosting. Clearing countertops and floors beforehand lets the team spend its time on detail work.',
    neighborhoodSpotlight: [
      'Established Brick Ranches Along the 231/431 Corridor (35750)',
      'Joe Quick Road & Charity Lane Homes (35750)',
      'Newer Two-Story Plans in Townsend Farms & Clearview (35750)',
    ],
    whyLocalHomeownersChoose: [
      {
        title: '10 Extra Detail Tasks',
        detail:
          'Baseboards, doors, frames, cabinet fronts, switch plates, fans, and grout go beyond the standard visit.',
      },
      {
        title: 'HEPA Filtration for Dusty Seasons',
        detail:
          'HEPA vacuums capture fine dust and pollen rather than blowing it back into the room.',
      },
      {
        title: 'Guaranteed Results',
        detail:
          'Every deep clean is backed by the 48-Hour Happiness Guarantee.',
      },
    ],
    includedSummary: [
      'All 37 recurring tasks plus 10 detail items for a 47-point scope',
      'Hand-wiped baseboards, interior doors, door frames, switch plates, and cabinet exteriors',
      'Ceiling fans dusted and kitchen or bathroom tile grout scrubbed',
    ],
    localSchedulingNote:
      'One-time and seasonal deep cleans available in Hazel Green (35750) Monday through Friday; Saturdays by appointment.',
    image: {
      src: '/images/team-pendant-care.jpg',
      webp: '/images/team-pendant-care.webp',
      webpMobile: '/images/team-pendant-care-640w.webp',
      alt: 'Mojo Cleaning specialist detailing a light fixture during a deep clean in a Hazel Green, AL kitchen',
      width: 1280,
      height: 714,
      caption: '47-point deep house cleaning for Hazel Green homes in ZIP 35750.',
    },
    faqs: [
      {
        id: 'faq-sl-hzg-deep-1',
        question: 'How is a Hazel Green deep clean different from our regular recurring visit?',
        answer:
          'A deep clean adds 10 detail tasks to the 37-point recurring list: hand-wiped baseboards, interior doors and frames, cabinet exteriors, switch plates, ceiling fans, and grout scrubbing. It is designed to remove built-up grime that weekly upkeep does not target.',
        category: 'service_location',
        serviceId: 'deep-house-cleaning',
        locationId: 'hazel-green-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-hzg-deep-2',
        question: 'What time of year do you recommend a deep clean for a home in north Madison County?',
        answer:
          'Many homeowners book once pollen season winds down in late spring, and again in the fall before holiday guests arrive. Homes surrounded by open fields may benefit from a deep clean after harvest or mowing season when dust levels rise.',
        category: 'service_location',
        serviceId: 'deep-house-cleaning',
        locationId: 'hazel-green-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-hzg-deep-3',
        question: 'Can a one-time deep clean in Hazel Green lead into a recurring schedule?',
        answer:
          'Yes. Many clients use the deep clean as a starting baseline, then switch to weekly, bi-weekly, or monthly visits to keep the home at that level. There is no obligation to continue.',
        category: 'service_location',
        serviceId: 'deep-house-cleaning',
        locationId: 'hazel-green-al',
        publicationStatus: 'published',
      },
    ],
    seo: {
      title: 'Deep House Cleaning in Hazel Green, AL | Mojo Cleaning',
      metaDescription:
        'Book a 47-point deep house cleaning in Hazel Green, AL (35750): baseboards, doors, fans, cabinet fronts & grout, HEPA vacuums, 48-hour re-clean guarantee.',
      canonicalPath: '/hazel-green-al/services/deep-house-cleaning/',
      primaryIntent: 'Book a one-time or seasonal deep house cleaning in Hazel Green, AL',
      primaryQuery: 'deep house cleaning hazel green al',
      secondaryQueries: [
        'deep cleaning hazel green al',
        'one-time deep clean hazel green alabama',
        'spring cleaning service hazel green al',
        'top to bottom house cleaning 35750',
      ],
    },
  },
  // ---------------------------------------------------------------------------
  // 3. Move-In Cleaning — Hazel Green
  // ---------------------------------------------------------------------------
  {
    id: 'hazel-green-al__move-in-cleaning',
    serviceId: 'move-in-cleaning',
    locationId: 'hazel-green-al',
    urlPath: '/hazel-green-al/services/move-in-cleaning/',
    isAvailable: true,
    publicationStatus: 'published',
    headline: 'Move-In Cleaning in Hazel Green, Alabama',
    subheadline:
      'A 56-point empty-home clean, inside cabinets, closets, oven, and fridge, so your Hazel Green house is ready before the boxes come off the truck.',
    introParagraphs: [
      'Buying in Hazel Green often means one of two scenarios: a resale home that the previous owners cleaned in a hurry, or a farmhouse that has sat empty long enough to collect dust and cobwebs. In both cases, the inside of every cabinet and closet deserves attention before your dishes and clothes go in.',
      'Our 56-point move-in clean is done while the house is empty. Specialists vacuum and wipe inside kitchen cabinets, drawers, and the pantry; clean the oven and refrigerator inside and out; wipe bathroom vanities and closet shelving; detail window blinds; and finish with baseboards, doors, and every floor.',
    ],
    localCustomerGuidance:
      'Schedule the clean between closing and moving day. Confirm water and power are on, and if you are relocating from out of state, a realtor lockbox code lets the team work before you arrive in Hazel Green.',
    neighborhoodSpotlight: [
      'Resale Homes Along US-231/431 (35750)',
      'Older Farmhouses & Rural Lots Off Bobo Section Road (35750)',
      'Recently Built Homes Near Hazel Green Elementary & High School (35750)',
    ],
    whyLocalHomeownersChoose: [
      {
        title: 'Every Cabinet and Drawer, Inside',
        detail:
          'Kitchen, pantry, vanity, and closet storage is cleaned before anything is unpacked.',
      },
      {
        title: 'Appliances Included',
        detail:
          'Oven and refrigerator interiors are part of the standard 56-point scope, not an add-on.',
      },
      {
        title: 'Blinds and Baseboards Detailed',
        detail:
          'Window blinds are wiped slat by slat, and baseboards and doors are hand-cleaned throughout.',
      },
    ],
    includedSummary: [
      'Inside all kitchen cabinets, drawers, and pantry shelves, plus oven and refrigerator interiors',
      'Bathroom vanities, showers, tubs, toilets, and mirrors cleaned and sanitized',
      'Closet shelves, window blinds, baseboards, interior doors, and all floors detailed',
    ],
    localSchedulingNote:
      'Move-in cleans for Hazel Green (35750) booked Monday through Friday, with Saturday availability by appointment.',
    image: {
      src: '/images/team-cabinet-detail.jpg',
      webp: '/images/team-cabinet-detail.webp',
      webpMobile: '/images/team-cabinet-detail-640w.webp',
      alt: 'Mojo Cleaning specialist wiping kitchen cabinet interiors before move-in day at a Hazel Green, AL home',
      width: 1280,
      height: 714,
      caption: '56-point move-in cleaning for new Hazel Green homeowners.',
    },
    faqs: [
      {
        id: 'faq-sl-hzg-movein-1',
        question: 'The Hazel Green farmhouse we bought has been vacant for months. Can a move-in clean handle that?',
        answer:
          'Yes. The 56-point move-in scope is designed for empty homes and includes cabinet and closet interiors, appliance interiors, blinds, baseboards, and floors. Mention how long the home has been vacant so we can plan enough time.',
        category: 'service_location',
        serviceId: 'move-in-cleaning',
        locationId: 'hazel-green-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-hzg-movein-2',
        question: 'Can you clean before we arrive if we are relocating to Hazel Green from another state?',
        answer:
          'Yes. Share lockbox or smart-lock access when you book, and the team will complete the clean, secure the home, and confirm when it is finished.',
        category: 'service_location',
        serviceId: 'move-in-cleaning',
        locationId: 'hazel-green-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-hzg-movein-3',
        question: 'Do utilities need to be on for a move-in clean in 35750?',
        answer:
          'Yes. Running water and electricity are needed for appliance cleaning, lighting, and mopping. If the home is on a well, please confirm the pump is powered on before the appointment.',
        category: 'service_location',
        serviceId: 'move-in-cleaning',
        locationId: 'hazel-green-al',
        publicationStatus: 'published',
      },
    ],
    seo: {
      title: 'Move-In Cleaning in Hazel Green, AL | Mojo Cleaning',
      metaDescription:
        '56-point move-in cleaning in Hazel Green, AL 35750. Inside cabinets, drawers, closets, oven & fridge cleaned before you unpack, by insured, equipped teams.',
      canonicalPath: '/hazel-green-al/services/move-in-cleaning/',
      primaryIntent: 'Book a move-in house cleaning before moving into a Hazel Green, AL home',
      primaryQuery: 'move in cleaning hazel green al',
      secondaryQueries: [
        'move-in house cleaning hazel green al',
        'new home cleaning hazel green alabama',
        'empty house cleaning 35750',
      ],
    },
  },
  // ---------------------------------------------------------------------------
  // 4. Move-Out Cleaning — Hazel Green
  // ---------------------------------------------------------------------------
  {
    id: 'hazel-green-al__move-out-cleaning',
    serviceId: 'move-out-cleaning',
    locationId: 'hazel-green-al',
    urlPath: '/hazel-green-al/services/move-out-cleaning/',
    isAvailable: true,
    publicationStatus: 'published',
    headline: 'Move-Out Cleaning in Hazel Green, Alabama',
    subheadline:
      'A 56-point turnover clean with an itemized receipt for Hazel Green renters, sellers, landlords, and property managers.',
    introParagraphs: [
      'Leaving a rental in one of Hazel Green’s newer neighborhoods, or getting a home ready for the buyer’s final walk-through? Once the furniture is gone, every scuffed baseboard and crumb-filled drawer becomes visible, and that is exactly what a 56-point move-out clean is designed to handle.',
      'The team cleans inside and outside of kitchen cabinets, drawers, and pantry shelves, details the oven and refrigerator, wipes vanities and closet shelving, cleans window blinds, hand-wipes baseboards and doors, and finishes every floor. When the work is done, you receive an itemized receipt to share with your landlord or property manager. Final deposit decisions always rest with the landlord.',
    ],
    localCustomerGuidance:
      'Book after the moving truck leaves and before keys are returned, and keep utilities active until the clean is complete. Landlords and property managers with Hazel Green rentals can schedule between tenants.',
    neighborhoodSpotlight: [
      'Rental Homes in Newer 35750 Subdivisions',
      'Home Sales Along the US-231/431 Corridor (35750)',
      'Acreage Properties Off Charity Lane & Joe Quick Road (35750)',
    ],
    whyLocalHomeownersChoose: [
      {
        title: 'Itemized Receipt',
        detail:
          'Documentation of the 56-point turnover clean for landlords, property managers, or closing files.',
      },
      {
        title: 'Walk-Through Focus Areas',
        detail:
          'Oven, fridge, cabinet interiors, blinds, and baseboards are the spots inspections tend to check first.',
      },
      {
        title: '48-Hour Follow-Up',
        detail:
          'If a checklist item is flagged within 48 hours, the team returns to re-clean it at no charge.',
      },
    ],
    includedSummary: [
      'Full 56-point empty-home turnover across kitchen, bathrooms, bedrooms, and living areas',
      'Inside oven, refrigerator, cabinets, drawers, pantry, vanities, and closets',
      'Blinds wiped, baseboards and doors hand-cleaned, all floors vacuumed and mopped',
    ],
    localSchedulingNote:
      'Hazel Green (35750) move-out cleans scheduled weekdays, with Saturday turnovers by appointment.',
    image: {
      src: '/images/team-cabinet-detail.jpg',
      webp: '/images/team-cabinet-detail.webp',
      webpMobile: '/images/team-cabinet-detail-640w.webp',
      alt: 'Mojo Cleaning specialist cleaning inside lower kitchen cabinets during a Hazel Green, AL move-out',
      width: 960,
      height: 1280,
      caption: '56-point move-out turnover cleaning in Hazel Green, AL.',
    },
    faqs: [
      {
        id: 'faq-sl-hzg-moveout-1',
        question: 'Will I get documentation to send my Hazel Green landlord after a move-out clean?',
        answer:
          'Yes. You receive an itemized receipt listing the 56-point turnover scope completed, including inside the oven, refrigerator, and cabinets. Please note that your landlord makes the final decision on any deposit return.',
        category: 'service_location',
        serviceId: 'move-out-cleaning',
        locationId: 'hazel-green-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-hzg-moveout-2',
        question: 'Can property managers book move-out cleans between tenants in Hazel Green rentals?',
        answer:
          'Yes. Property managers and landlords can schedule turnovers between leases and provide lockbox access. The itemized receipt can go directly to the owner or management office.',
        category: 'service_location',
        serviceId: 'move-out-cleaning',
        locationId: 'hazel-green-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-hzg-moveout-3',
        question: 'Should the garage or outbuildings be emptied before a move-out clean on an acreage property?',
        answer:
          'The 56-point scope covers the interior living space. If you would like a garage or other area addressed, mention it in your quote request so we can confirm what is possible and plan time accordingly.',
        category: 'service_location',
        serviceId: 'move-out-cleaning',
        locationId: 'hazel-green-al',
        publicationStatus: 'published',
      },
    ],
    seo: {
      title: 'Move-Out Cleaning in Hazel Green, AL | Mojo Cleaning',
      metaDescription:
        'Move-out cleaning in Hazel Green, AL 35750 with a 56-point turnover checklist and itemized receipt for landlords. Inside oven, fridge & cabinets included.',
      canonicalPath: '/hazel-green-al/services/move-out-cleaning/',
      primaryIntent: 'Book a move-out or rental turnover cleaning in Hazel Green, AL',
      primaryQuery: 'move out cleaning hazel green al',
      secondaryQueries: [
        'move-out cleaning service hazel green al',
        'rental turnover cleaning hazel green alabama',
        'end of lease cleaning 35750',
        'landlord cleaning service hazel green al',
      ],
    },
  },
  // ---------------------------------------------------------------------------
  // 5. Post-Construction Cleaning — Hazel Green
  // ---------------------------------------------------------------------------
  {
    id: 'hazel-green-al__post-construction-cleaning',
    serviceId: 'post-construction-cleaning',
    locationId: 'hazel-green-al',
    urlPath: '/hazel-green-al/services/post-construction-cleaning/',
    isAvailable: true,
    publicationStatus: 'published',
    headline: 'Post-Construction Cleaning in Hazel Green, Alabama',
    subheadline:
      'Multi-pass HEPA removal of drywall dust and sawdust after new builds, additions, and remodels across Hazel Green (35750).',
    introParagraphs: [
      'New neighborhoods keep rising around Hazel Green, and plenty of owners on rural lots are building custom homes, adding bonus rooms, or gutting dated kitchens. Construction crews leave behind a fine layer of drywall dust and sawdust that drifts into cabinet hinges, vent covers, window tracks, and the seams of new flooring.',
      'Our post-construction cleaning uses repeated HEPA vacuuming passes followed by microfiber wiping, working from ceilings and light fixtures down to baseboards and floors. Cabinets, drawers, and closet shelves are cleaned inside and out, and new fixtures, glass, and countertops are wiped carefully so fresh finishes are not scratched.',
    ],
    localCustomerGuidance:
      'Book after sanding, painting, and grouting are complete and contractors have hauled away debris. If you are finishing a custom build on acreage, let us know when the final trades are scheduled so the clean lands right before move-in.',
    neighborhoodSpotlight: [
      'Custom Builds on Rural Acreage (35750)',
      'Newly Completed Homes in Growing 35750 Subdivisions',
      'Kitchen, Bath & Addition Remodels Across Hazel Green',
    ],
    whyLocalHomeownersChoose: [
      {
        title: 'Multiple HEPA Passes',
        detail:
          'Repeated vacuuming captures fine particles that a single wipe-down tends to smear around.',
      },
      {
        title: 'Inside Every Cabinet',
        detail:
          'Dust is removed from new cabinet boxes, drawer glides, and closet shelving before anything is stored.',
      },
      {
        title: 'Careful With New Finishes',
        detail:
          'Microfiber and appropriate products protect new countertops, glass, mirrors, and hardware.',
      },
    ],
    includedSummary: [
      'Ceiling-to-floor HEPA vacuuming of fixtures, vents, sills, trim, and baseboards',
      'Interior and exterior cleaning of new cabinets, drawers, vanities, and closet shelves',
      'Kitchen and bathroom surfaces sanitized and hard floors mopped in multiple passes',
    ],
    localSchedulingNote:
      'Post-construction visits for Hazel Green homeowners and builders scheduled weekdays; Saturdays by appointment.',
    image: {
      src: '/images/team-post-construction.jpg',
      webp: '/images/team-post-construction.webp',
      webpMobile: '/images/team-post-construction-640w.webp',
      alt: 'Mojo Cleaning team removing construction dust from a newly finished kitchen in a Hazel Green, AL home',
      width: 1280,
      height: 714,
      caption: 'Post-construction dust removal for new builds and remodels in Hazel Green.',
    },
    faqs: [
      {
        id: 'faq-sl-hzg-post-1',
        question: 'When should I book post-construction cleaning for a custom home going up on my Hazel Green land?',
        answer:
          'Schedule it once all sanding, painting, tile grouting, and debris removal are finished and before furniture arrives. Booking a few days after your final trade visit keeps dust from new work from settling on freshly cleaned surfaces.',
        category: 'service_location',
        serviceId: 'post-construction-cleaning',
        locationId: 'hazel-green-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-hzg-post-2',
        question: 'Does post-construction cleaning remove drywall dust from inside new cabinets and drawers?',
        answer:
          'Yes. Cabinet boxes, drawers, and closet shelves are vacuumed with HEPA equipment and then wiped with microfiber so the dust does not end up on your dishes or clothing.',
        category: 'service_location',
        serviceId: 'post-construction-cleaning',
        locationId: 'hazel-green-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-hzg-post-3',
        question: 'Can you clean up after a single-room remodel or addition rather than a whole house?',
        answer:
          'Yes. Whether it is a kitchen renovation, a bathroom update, or a new bonus room, we scope the clean to the affected area and any rooms where dust traveled.',
        category: 'service_location',
        serviceId: 'post-construction-cleaning',
        locationId: 'hazel-green-al',
        publicationStatus: 'published',
      },
    ],
    seo: {
      title: 'Post-Construction Cleaning in Hazel Green, AL | Mojo',
      metaDescription:
        'Post-construction cleaning in Hazel Green, AL 35750: multi-pass HEPA drywall & sawdust removal plus cabinet and floor detailing after a build or remodel.',
      canonicalPath: '/hazel-green-al/services/post-construction-cleaning/',
      primaryIntent: 'Book post-construction or remodel cleanup in Hazel Green, AL',
      primaryQuery: 'post construction cleaning hazel green al',
      secondaryQueries: [
        'new construction cleaning hazel green al',
        'renovation cleanup hazel green alabama',
        'drywall dust cleaning 35750',
      ],
    },
  },
];
