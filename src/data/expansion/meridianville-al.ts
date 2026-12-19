import type { LocationEntity, LocationServiceEntity } from '../entities';

/**
 * Meridianville, AL (35759) — unincorporated community directly north of Huntsville.
 * Local facts verified via web search (Wikipedia CDP entry, Madison County Schools,
 * Davidson Homes community pages for Lynn Meadows and Walker's Hill).
 */

export const MERIDIANVILLE_AL_LOCATION: LocationEntity = {
  id: 'meridianville-al',
  slug: 'meridianville-al',
  urlPath: '/meridianville-al/',
  name: 'Meridianville, AL',
  fullStateName: 'Meridianville, Alabama',
  city: 'Meridianville',
  state: 'Alabama',
  stateAbbr: 'AL',
  county: 'Madison County',
  regionLabel: 'Just North of Huntsville • US-231/431 & Moores Mill Road (35759)',
  isPrimaryHub: false,
  verifiedServiceArea: true,
  zipCodes: ['35759'],
  neighborhoods: [
    'Moores Mill Road & Lynn Fanning Elementary Area (35759)',
    'Lynn Meadows off Jerrie Lynn Boulevard (35759)',
    'Walker’s Hill & the Walker Lane Area (35759)',
    'US-231/431 Corridor Homes (35759)',
  ],
  directoryCardSummary:
    'Contract-free recurring cleaning, 47-point deep cleans, 56-point move-in and move-out turnovers, and post-build dust removal for Meridianville homes in ZIP 35759, a short drive up US-231/431 from Huntsville.',
  shortSummary:
    'Recurring, deep, move-in/move-out, and post-construction house cleaning for Meridianville homeowners and renters in 35759.',
  localIntroduction: [
    'Meridianville takes its name from the Huntsville base meridian, the survey line that runs through the community, and it grew up in the early 1800s along the old road between Nashville and Huntsville that is now US-231/431. Today it is one of the closest unincorporated communities to Huntsville’s northern edge, mixing long-established homes with newer subdivisions off Moores Mill Road and Jerrie Lynn Boulevard.',
    'Mojo Cleaning’s two-specialist teams make the short trip north from our Huntsville headquarters to clean Meridianville houses with our own HEPA vacuums, color-coded microfiber, and professional products. Book standing weekly, bi-weekly, or monthly visits, schedule a single 47-point deep clean, or arrange a 56-point turnover when you buy, sell, or rent.',
  ],
  localHousingContext:
    'Housing in Meridianville spans older brick homes on wide lots near the US-231/431 corridor and newer single-family construction in communities such as Lynn Meadows and Walker’s Hill, where open-concept plans with quartz counters and pond-view lots are common. Many families here are in the Lynn Fanning Elementary, Moores Mill Intermediate, Meridianville Middle, and Hazel Green High school pipeline.',
  commuteAndLifestyleContext:
    'Because Meridianville sits right above Huntsville, the morning drive to downtown, Research Park, or Redstone Arsenal is manageable, but the school-day shuffle of drop-offs on Moores Mill Road still eats up time. A daytime cleaning window while everyone is out lets the house reset without anyone working around the crew.',
  serviceAvailabilityNote:
    'Meridianville (35759) cleanings are scheduled Monday through Friday, 8:00 AM to 6:00 PM, with Saturdays available by appointment and Sundays closed.',
  mapEmbedUrl:
    'https://maps.google.com/maps?q=Meridianville,+AL&t=&z=12&ie=UTF8&iwloc=&output=embed',
  googleMapsUrl: 'https://www.google.com/maps/place/Meridianville,+AL/',
  latitude: 34.8775,
  longitude: -86.5728,
  availableServiceIds: [
    'recurring-residential-cleaning',
    'deep-house-cleaning',
    'move-in-cleaning',
    'move-out-cleaning',
    'post-construction-cleaning',
  ],
  nearbyLocationIds: ['hazel-green-al', 'moores-mill-al', 'huntsville-al', 'new-market-al'],
  heroImage: {
    src: '/images/team-pendant-care.jpg',
    webp: '/images/team-pendant-care.webp',
    webpMobile: '/images/team-pendant-care-640w.webp',
    alt: 'Mojo Cleaning specialist dusting pendant lighting above a kitchen island in a Meridianville, AL home',
    width: 1280,
    height: 714,
    caption: 'House cleaning for Meridianville homes in ZIP code 35759.',
  },
  secondaryImage: {
    src: '/images/team-living-room.jpg',
    webp: '/images/team-living-room.webp',
    webpMobile: '/images/team-living-room-640w.webp',
    alt: 'Two Mojo Cleaning specialists resetting an open-concept living room in Meridianville, AL',
    width: 960,
    height: 1280,
    caption: 'Living rooms, kitchens, and baths cleaned room by room north of Huntsville.',
  },
  homepageContent: {
    heroEyebrow: 'Meridianville, Alabama (35759) • Residential Cleaning North of Huntsville',
    heroHeadline: 'House Cleaning Services in Meridianville, Alabama',
    heroSubheadline:
      'Open-concept homes in Lynn Meadows, pond-view lots in Walker’s Hill, and established houses along US-231/431 all get the same written checklist. Browse recurring plans, deep cleans, and move turnovers, then ask for a quote.',
    heroSupportingNote:
      'Huntsville-headquartered Mojo Cleaning LLC sends insured, bonded, background-checked specialists to Meridianville with all supplies, backed by the 48-Hour Happiness Guarantee.',
    valuePropHeading: 'Why Meridianville Homeowners Book Mojo Cleaning',
    valuePropLead:
      'Open floor plans look great until crumbs, pet hair, and fingerprints show from every angle. Our teams keep those sightlines clean on a schedule you set.',
    valuePropPillars: [
      {
        title: 'Made for Open-Concept Layouts',
        description:
          'Kitchen islands, quartz counters, and big living areas that flow into each other are cleaned as one connected space so nothing gets skipped between rooms.',
        metricOrBadge: 'Meridianville 35759',
      },
      {
        title: 'Clear Scope Before Day One',
        description:
          'Pick the 37-point recurring list, 47-point deep clean, or 56-point turnover, then tell us which rooms deserve extra time and which can be skipped.',
        metricOrBadge: 'Customizable Checklists',
      },
      {
        title: 'Everything Brought to You',
        description:
          'HEPA vacuums, color-coded microfiber, and professional products arrive with the team, and eco-friendly, non-toxic options are available if you ask.',
        metricOrBadge: 'All Supplies Provided',
      },
    ],
    aboutPreviewHeading: 'Dependable Home Care, One Short Drive From Huntsville',
    aboutPreviewParagraphs: [
      'Mojo Cleaning is headquartered in Huntsville, which puts Meridianville well within our regular service area. Every specialist we send is insured, bonded, and background-checked, and each one is trained to work the same room-by-room checklist so your clean does not depend on who shows up.',
      'Some Meridianville clients want a team every other week to keep up with school-year chaos; others call once before a graduation party or when they hand back the keys to a rental. We put the scope in writing either way, so expectations are clear before anyone walks in the door.',
    ],
    aboutDistinctiveNote:
      'If a checklist item is missed in your Meridianville home, tell us within 48 hours and we will send the team back to re-clean it free.',
    serviceSectionHeading: 'Five Home Cleaning Services for Meridianville',
    serviceSectionIntro:
      'Every Mojo Cleaning service is available across ZIP code 35759, from routine upkeep to cleanup after a builder hands over the keys.',
    checklistPreviewHeading: 'Preview the Tasks on Each Checklist',
    checklistPreviewLead:
      'See how a 37-task recurring visit compares with a 47-task deep clean and a full 56-task move-in or move-out turnover.',
    reviewsSectionHeading: 'Client Feedback & the 48-Hour Happiness Guarantee',
    reviewsSectionNote:
      'Reviews on this site come from verified clients, and the same 48-hour re-clean promise applies to every Meridianville appointment.',
    faqSectionHeading: 'Meridianville House Cleaning FAQs',
    quoteSectionHeading: 'Request a Meridianville Cleaning Quote',
    quoteSectionLead:
      'Share your Meridianville home’s size, bedroom and bathroom count, pets, and preferred schedule for a personalized quote.',
  },
  aboutContent: {
    heroEyebrow: 'About Mojo Cleaning • Meridianville, Alabama (35759)',
    heroHeadline: 'About Mojo Cleaning in Meridianville, Alabama',
    heroLead:
      'How our Huntsville-based cleaning teams serve Meridianville homes along US-231/431, Moores Mill Road, and the newer neighborhoods in between.',
    philosophyHeading: 'A Historic Crossroads With Growing Neighborhoods',
    philosophyParagraphs: [
      'Meridianville has been a waypoint on the road north out of Huntsville since its town lots first went on sale in 1818. Two centuries later, that same corridor is lined with family homes, and new subdivisions continue to fill the land between US-231/431 and Moores Mill Road.',
      'Whether your home is decades old or still has the builder’s stickers on the windows, Mojo Cleaning brings the same approach: insured and background-checked specialists, professional equipment, and a written checklist that turns “clean” into a list of specific, verifiable tasks.',
    ],
    localCommitmentHeading: 'Working Around School Runs and Commutes',
    localCommitmentParagraphs: [
      'Mornings in Meridianville revolve around school drop-offs and the drive south into Huntsville. Weekday cleaning windows let our team work while the house is empty; just share a keypad, smart-lock, or lockbox code and we lock up when finished.',
      'Recurring service comes with no long-term contract, and deep cleans, move turnovers, and post-construction visits can be booked as one-time appointments. Each one is protected by the 48-Hour Happiness Guarantee.',
    ],
    standardsList: [
      {
        title: 'All of ZIP 35759',
        detail: 'Homes along US-231/431, Moores Mill Road, Jerrie Lynn Boulevard, Walker Lane, and surrounding streets.',
      },
      {
        title: 'Three Defined Checklists',
        detail: '37-point recurring, 47-point deep, and 56-point move-in/move-out scopes you can customize.',
      },
      {
        title: 'Screened, Insured & Bonded',
        detail: 'Every specialist is background-checked, and most visits are handled by a two-person team.',
      },
      {
        title: '48-Hour Happiness Guarantee',
        detail: 'Missed item? Tell us within 48 hours for a free return visit to re-clean it.',
      },
    ],
    serviceAreaClarification:
      'Mojo Cleaning LLC is a service-area business headquartered in Huntsville, Alabama. There is no Meridianville office or storefront; our insured teams travel to homes across ZIP code 35759 with all supplies and equipment.',
  },
  faqs: [
    {
      id: 'faq-loc-mrv-1',
      question: 'Do you serve the newer Meridianville neighborhoods like Lynn Meadows and Walker’s Hill?',
      answer:
        'Yes. We clean homes throughout ZIP code 35759, including Lynn Meadows off Jerrie Lynn Boulevard, Walker’s Hill, the Moores Mill Road area, and established homes along US-231/431.',
      category: 'location',
      locationId: 'meridianville-al',
      publicationStatus: 'published',
    },
    {
      id: 'faq-loc-mrv-2',
      question: 'Can cleanings in Meridianville be timed around school drop-off and pickup?',
      answer:
        'Yes. Many families prefer a window that starts after morning drop-off and wraps up before afternoon pickup. Tell us your schedule when you request a quote and we will suggest the best weekday slot.',
      category: 'location',
      locationId: 'meridianville-al',
      publicationStatus: 'published',
    },
    {
      id: 'faq-loc-mrv-3',
      question: 'Meridianville is unincorporated. Does that change how service works?',
      answer:
        'Not at all. Meridianville homes are part of our regular Madison County service area. Our teams travel from Huntsville to your address, and the same checklists, supplies, and guarantee apply.',
      category: 'location',
      locationId: 'meridianville-al',
      publicationStatus: 'published',
    },
    {
      id: 'faq-loc-mrv-4',
      question: 'What is the best way to reach Mojo Cleaning about a Meridianville home?',
      answer:
        'Call (256) 418-8199, email hello@mojocleaningservice.com, or submit the quote form on this page. Office hours are Monday through Friday, 8:00 AM to 6:00 PM, with Saturday appointments available on request.',
      category: 'location',
      locationId: 'meridianville-al',
      publicationStatus: 'published',
    },
  ],
  seo: {
    title: 'House Cleaning & Maid Service in Meridianville, AL | Mojo',
    metaDescription:
      'Meridianville, AL (35759) house cleaning by insured, background-checked teams. Supplies included, customizable checklists & a 48-Hour Happiness Guarantee.',
    canonicalPath: '/meridianville-al/',
    primaryIntent: 'Hire a reliable house cleaning service in Meridianville, AL',
    primaryQuery: 'house cleaning meridianville al',
    secondaryQueries: [
      'cleaning services meridianville al',
      'maid service meridianville al',
      'house cleaners meridianville al',
      'deep cleaning meridianville al',
      'move out cleaning meridianville al',
      'home cleaning 35759',
      'residential cleaning north huntsville meridianville',
    ],
  },
  publicationStatus: 'published',
};

export const MERIDIANVILLE_AL_SERVICE_LOCATIONS: LocationServiceEntity[] = [
  // ---------------------------------------------------------------------------
  // 1. Recurring Residential Cleaning — Meridianville
  // ---------------------------------------------------------------------------
  {
    id: 'meridianville-al__recurring-residential-cleaning',
    serviceId: 'recurring-residential-cleaning',
    locationId: 'meridianville-al',
    urlPath: '/meridianville-al/services/recurring-residential-cleaning/',
    isAvailable: true,
    publicationStatus: 'published',
    headline: 'Recurring House Cleaning in Meridianville, Alabama',
    subheadline:
      'Standing weekly, bi-weekly, or monthly cleanings for Meridianville households in 35759, with no contract to sign.',
    introParagraphs: [
      'Open kitchens and great rooms are a big part of the appeal in Meridianville’s newer homes, but they also mean every dirty dish and dusty shelf is on display. A recurring cleaning plan keeps those shared spaces presentable without you spending Sunday afternoon catching up.',
      'Your team works through a 37-point recurring checklist on every visit: kitchen counters, sinks, and appliance exteriors; bathroom showers, tubs, toilets, and mirrors; dusting in bedrooms and living areas; and vacuuming and mopping throughout. Plans can move between weekly, bi-weekly, and monthly as the school year, sports seasons, or work travel shift.',
    ],
    localCustomerGuidance:
      'Families with young kids in the Lynn Fanning and Moores Mill Intermediate years often choose bi-weekly visits; couples or empty nesters may find monthly enough. Share a door code and the team can come and go while you are in Huntsville.',
    neighborhoodSpotlight: [
      'Lynn Meadows & Jerrie Lynn Boulevard (35759)',
      'Walker’s Hill Pond-View Homes (35759)',
      'Established Homes Near Moores Mill Road (35759)',
    ],
    whyLocalHomeownersChoose: [
      {
        title: 'Change Plans Anytime',
        detail:
          'No long-term contract, so frequency can follow your calendar rather than the other way around.',
      },
      {
        title: 'Your Priorities, In Writing',
        detail:
          'Customize the 37-point list to spend more time on the kitchen island and less on an unused guest room.',
      },
      {
        title: 'Backed for 48 Hours',
        detail:
          'Report a missed item within 48 hours and the team comes back to re-clean it free.',
      },
    ],
    includedSummary: [
      'A 37-point recurring checklist covering the kitchen, bathrooms, bedrooms, and living areas',
      'Counters, sinks, and appliance fronts wiped; showers, tubs, toilets, and mirrors cleaned',
      'Furniture and reachable fan blades dusted, with full vacuuming and mopping of floors',
    ],
    localSchedulingNote:
      'Weekday recurring openings across Meridianville (35759); Saturday visits by appointment.',
    image: {
      src: '/images/team-pendant-care.jpg',
      webp: '/images/team-pendant-care.webp',
      webpMobile: '/images/team-pendant-care-640w.webp',
      alt: 'Mojo Cleaning specialist dusting kitchen lighting during a recurring visit in Meridianville, AL',
      width: 1280,
      height: 714,
      caption: 'Recurring weekly, bi-weekly, and monthly cleaning in Meridianville.',
    },
    faqs: [
      {
        id: 'faq-sl-mrv-rec-1',
        question: 'Can a recurring Meridianville cleaning happen between school drop-off and pickup?',
        answer:
          'Yes. Most recurring visits in 35759 are booked as daytime weekday windows, and the team can finish the 37-point checklist while kids are at school and adults are at work.',
        category: 'service_location',
        serviceId: 'recurring-residential-cleaning',
        locationId: 'meridianville-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-mrv-rec-2',
        question: 'How do recurring cleaners handle large quartz countertops and kitchen islands?',
        answer:
          'Stone and quartz surfaces are wiped with appropriate products and microfiber to avoid streaks, and kitchen islands are cleaned on all sides, including stools and seating areas, as part of your kitchen checklist.',
        category: 'service_location',
        serviceId: 'recurring-residential-cleaning',
        locationId: 'meridianville-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-mrv-rec-3',
        question: 'Will the same checklist be followed on every Meridianville visit?',
        answer:
          'Yes. Your customized 37-point checklist stays on file, so each visit follows the same scope. You can update priorities at any time by calling (256) 418-8199.',
        category: 'service_location',
        serviceId: 'recurring-residential-cleaning',
        locationId: 'meridianville-al',
        publicationStatus: 'published',
      },
    ],
    seo: {
      title: 'Recurring House Cleaning in Meridianville, AL | Mojo',
      metaDescription:
        'Recurring house cleaning in Meridianville, AL 35759: weekly, bi-weekly or monthly visits, a 37-point checklist, all supplies and no long-term contract.',
      canonicalPath: '/meridianville-al/services/recurring-residential-cleaning/',
      primaryIntent: 'Book recurring weekly or bi-weekly house cleaning in Meridianville, AL',
      primaryQuery: 'recurring house cleaning meridianville al',
      secondaryQueries: [
        'weekly house cleaning meridianville al',
        'biweekly maid service meridianville al',
        'monthly house cleaning 35759',
        'regular cleaning service meridianville alabama',
      ],
    },
  },
  // ---------------------------------------------------------------------------
  // 2. Deep House Cleaning — Meridianville
  // ---------------------------------------------------------------------------
  {
    id: 'meridianville-al__deep-house-cleaning',
    serviceId: 'deep-house-cleaning',
    locationId: 'meridianville-al',
    urlPath: '/meridianville-al/services/deep-house-cleaning/',
    isAvailable: true,
    publicationStatus: 'published',
    headline: 'Deep House Cleaning in Meridianville, Alabama',
    subheadline:
      'A detailed 47-point clean for Meridianville homes that need more than routine upkeep, covering baseboards, doors, fans, cabinet fronts, and grout.',
    introParagraphs: [
      'Even a well-kept Meridianville home slowly accumulates the kind of grime nobody notices day to day: scuffs on door frames by the garage entry, dust riding along the tops of baseboards, a gray tint creeping into shower grout. A deep clean is the visit that resets all of it at once.',
      'We start with the full 37-point recurring scope, then add hand-wiped baseboards, interior doors and frames, kitchen and bath cabinet exteriors, switch plates, ceiling fans, and scrubbed tile grout. It works well before hosting a graduation or holiday gathering, before listing a home, or as the opening visit before regular service.',
    ],
    localCustomerGuidance:
      'Meridianville homeowners often book a deep clean at the end of summer break, before fall routines begin, or ahead of spring when the windows open again. Picking up toys and clutter beforehand gives the team more time for detail work.',
    neighborhoodSpotlight: [
      'Older Brick Homes Along US-231/431 (35759)',
      'Open-Concept Plans in Lynn Meadows (35759)',
      'Walker Lane & Walker’s Hill Area Homes (35759)',
    ],
    whyLocalHomeownersChoose: [
      {
        title: 'Goes Below the Surface',
        detail:
          'Ten added tasks target baseboards, doors, frames, cabinet fronts, switch plates, fans, and grout.',
      },
      {
        title: 'Cleaner Air Afterward',
        detail:
          'HEPA vacuums trap fine dust and allergens instead of kicking them back into the air.',
      },
      {
        title: 'No Strings Attached',
        detail:
          'Book a single deep clean without committing to recurring service.',
      },
    ],
    includedSummary: [
      'A 47-point scope: every recurring task plus ten detail items',
      'Baseboards, interior doors and frames, switch plates, and cabinet exteriors hand-wiped',
      'Ceiling fans dusted and bathroom or kitchen tile grout scrubbed',
    ],
    localSchedulingNote:
      'Meridianville (35759) deep cleans booked Monday through Friday, with Saturday appointments on request.',
    image: {
      src: '/images/team-cabinet-detail.jpg',
      webp: '/images/team-cabinet-detail.webp',
      webpMobile: '/images/team-cabinet-detail-640w.webp',
      alt: 'Mojo Cleaning specialist hand-wiping cabinet fronts during a deep clean in a Meridianville, AL kitchen',
      width: 1280,
      height: 714,
      caption: '47-point deep cleaning for Meridianville homes.',
    },
    faqs: [
      {
        id: 'faq-sl-mrv-deep-1',
        question: 'Should I book a deep clean before listing my Meridianville home for sale?',
        answer:
          'Many sellers do. A 47-point deep clean brightens baseboards, doors, cabinet fronts, and grout, which helps listing photos and showings. If the home will be vacant at closing, a separate 56-point move-out clean covers cabinet and appliance interiors.',
        category: 'service_location',
        serviceId: 'deep-house-cleaning',
        locationId: 'meridianville-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-mrv-deep-2',
        question: 'Can I request extra attention on scuffed door frames near the garage entry?',
        answer:
          'Yes. Interior doors and frames are already on the deep clean list, and you can flag high-traffic spots like garage and back-door entries so the team prioritizes them.',
        category: 'service_location',
        serviceId: 'deep-house-cleaning',
        locationId: 'meridianville-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-mrv-deep-3',
        question: 'Are eco-friendly products available for a deep clean in a Meridianville home with pets?',
        answer:
          'Yes. Eco-friendly, non-toxic products are available on request. Mention your pets and any sensitivities in the quote form so the team arrives prepared.',
        category: 'service_location',
        serviceId: 'deep-house-cleaning',
        locationId: 'meridianville-al',
        publicationStatus: 'published',
      },
    ],
    seo: {
      title: 'Deep House Cleaning in Meridianville, AL | Mojo Cleaning',
      metaDescription:
        'Deep house cleaning in Meridianville, AL 35759 with a 47-point checklist: baseboards, door frames, fans, cabinet fronts & grout. Insured, guaranteed teams.',
      canonicalPath: '/meridianville-al/services/deep-house-cleaning/',
      primaryIntent: 'Book a one-time deep house cleaning in Meridianville, AL',
      primaryQuery: 'deep house cleaning meridianville al',
      secondaryQueries: [
        'deep cleaning meridianville al',
        'one-time house cleaning meridianville al',
        'deep cleaning service 35759',
        'pre-listing house cleaning meridianville alabama',
      ],
    },
  },
  // ---------------------------------------------------------------------------
  // 3. Move-In Cleaning — Meridianville
  // ---------------------------------------------------------------------------
  {
    id: 'meridianville-al__move-in-cleaning',
    serviceId: 'move-in-cleaning',
    locationId: 'meridianville-al',
    urlPath: '/meridianville-al/services/move-in-cleaning/',
    isAvailable: true,
    publicationStatus: 'published',
    headline: 'Move-In Cleaning in Meridianville, Alabama',
    subheadline:
      'Start fresh in your Meridianville home with a 56-point empty-house clean, from pantry shelves and closet rods to the inside of the oven and fridge.',
    introParagraphs: [
      'Closing on a Meridianville home is exciting; discovering crumbs in the silverware drawer and a sticky refrigerator shelf is not. Before your kitchen boxes get unpacked, every surface they will touch should be clean.',
      'The 56-point move-in clean is completed while the house is still empty. Specialists vacuum and wipe inside all kitchen cabinets, drawers, and pantry shelving; clean the oven and refrigerator interiors; wipe bathroom vanities and closet shelves; detail window blinds; and hand-clean baseboards and doors before finishing every floor.',
    ],
    localCustomerGuidance:
      'Aim for the gap between key handoff and moving-truck arrival, and make sure water and power are active. Buyers moving in from out of state can share lockbox access so the house is ready the day they pull into 35759.',
    neighborhoodSpotlight: [
      'Resale Homes in Lynn Meadows (35759)',
      'Walker’s Hill & Irish Hill Drive Moves (35759)',
      'Established Houses Off US-231/431 & Moores Mill Road (35759)',
    ],
    whyLocalHomeownersChoose: [
      {
        title: 'Kitchen Storage Ready for Dishes',
        detail:
          'Cabinet, drawer, and pantry interiors are vacuumed and wiped before anything goes inside.',
      },
      {
        title: 'Oven & Fridge Interiors',
        detail:
          'Both appliances are cleaned inside and out as part of the 56-point standard.',
      },
      {
        title: 'Closets & Blinds Detailed',
        detail:
          'Closet shelving and window blinds are wiped so bedrooms are ready for clothes and curtains.',
      },
    ],
    includedSummary: [
      'Inside kitchen cabinets, drawers, pantry shelves, oven, and refrigerator',
      'Bathroom vanities, mirrors, showers, tubs, and toilets cleaned and sanitized',
      'Closet shelves, blinds, baseboards, interior doors, and floors detailed throughout',
    ],
    localSchedulingNote:
      'Move-in cleans available across Meridianville (35759) on weekdays; Saturdays by appointment.',
    image: {
      src: '/images/team-living-room.jpg',
      webp: '/images/team-living-room.webp',
      webpMobile: '/images/team-living-room-640w.webp',
      alt: 'Mojo Cleaning specialists preparing a living area for move-in day in a Meridianville, AL home',
      width: 1280,
      height: 714,
      caption: '56-point move-in cleaning for new Meridianville homeowners and renters.',
    },
    faqs: [
      {
        id: 'faq-sl-mrv-movein-1',
        question: 'We close on a Meridianville resale home Friday and move Monday. Can you clean in between?',
        answer:
          'Often, yes. Contact us as early as possible with your closing date. Weekday slots fill first, and Saturday appointments are available by request, so booking ahead gives you the best chance at the window you need.',
        category: 'service_location',
        serviceId: 'move-in-cleaning',
        locationId: 'meridianville-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-mrv-movein-2',
        question: 'Does a move-in clean include wiping out the pantry and closet shelving?',
        answer:
          'Yes. Pantry shelves, kitchen cabinets and drawers, bathroom vanities, and bedroom closet shelving are all cleaned inside as part of the 56-point move-in checklist.',
        category: 'service_location',
        serviceId: 'move-in-cleaning',
        locationId: 'meridianville-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-mrv-movein-3',
        question: 'Do I need to be at the Meridianville house during the move-in clean?',
        answer:
          'No. Many buyers provide a lockbox or smart-lock code. The team completes the checklist, secures the home, and lets you know when it is ready.',
        category: 'service_location',
        serviceId: 'move-in-cleaning',
        locationId: 'meridianville-al',
        publicationStatus: 'published',
      },
    ],
    seo: {
      title: 'Move-In Cleaning in Meridianville, AL | Mojo Cleaning',
      metaDescription:
        'Move-in cleaning in Meridianville, AL 35759: a 56-point empty-home clean covering cabinet, pantry, closet, oven & fridge interiors before you unpack.',
      canonicalPath: '/meridianville-al/services/move-in-cleaning/',
      primaryIntent: 'Book a pre-move-in cleaning for a Meridianville, AL home',
      primaryQuery: 'move in cleaning meridianville al',
      secondaryQueries: [
        'move-in house cleaning meridianville al',
        'new home cleaning 35759',
        'empty home cleaning meridianville alabama',
      ],
    },
  },
  // ---------------------------------------------------------------------------
  // 4. Move-Out Cleaning — Meridianville
  // ---------------------------------------------------------------------------
  {
    id: 'meridianville-al__move-out-cleaning',
    serviceId: 'move-out-cleaning',
    locationId: 'meridianville-al',
    urlPath: '/meridianville-al/services/move-out-cleaning/',
    isAvailable: true,
    publicationStatus: 'published',
    headline: 'Move-Out Cleaning in Meridianville, Alabama',
    subheadline:
      'A 56-point empty-home turnover with an itemized receipt, for Meridianville tenants, home sellers, and rental owners.',
    introParagraphs: [
      'Handing back keys to a Meridianville rental or preparing for a buyer’s final walk-through comes at the most exhausting point of any move. Rather than scrubbing an oven at midnight after the truck pulls away, let a trained team handle the final clean.',
      'Our 56-point move-out turnover covers cabinet, drawer, and pantry interiors and exteriors, the oven and refrigerator, bathroom vanities, closet shelves, and window blinds, plus hand-wiped baseboards and doors and fully cleaned floors. Afterward you get an itemized receipt to pass along to your landlord or property manager, who makes the final call on any deposit.',
    ],
    localCustomerGuidance:
      'Schedule once the home is completely empty, and keep water and power on until the clean is done. Rental owners and managers in 35759 can book between tenants and provide lockbox access.',
    neighborhoodSpotlight: [
      'Rentals Near Moores Mill Road Schools (35759)',
      'Lynn Meadows & Walker’s Hill Home Sales (35759)',
      'US-231/431 Corridor Turnovers (35759)',
    ],
    whyLocalHomeownersChoose: [
      {
        title: 'Receipt for Your Records',
        detail:
          'An itemized receipt confirms the 56-point scope that was completed.',
      },
      {
        title: 'Inspection Hot Spots Covered',
        detail:
          'Appliance interiors, cabinets, blinds, and baseboards get full attention.',
      },
      {
        title: 'Follow-Up Within 48 Hours',
        detail:
          'If a landlord or buyer notes a missed checklist item within 48 hours, we return to re-clean it free.',
      },
    ],
    includedSummary: [
      'Complete 56-point checklist across kitchen, baths, bedrooms, closets, and living areas',
      'Oven, refrigerator, cabinet, drawer, pantry, vanity, and closet interiors cleaned',
      'Blinds wiped, baseboards and doors hand-detailed, and every floor vacuumed and mopped',
    ],
    localSchedulingNote:
      'Move-out turnovers across Meridianville (35759) scheduled weekdays, with Saturdays by appointment.',
    image: {
      src: '/images/team-cabinet-detail.jpg',
      webp: '/images/team-cabinet-detail.webp',
      webpMobile: '/images/team-cabinet-detail-640w.webp',
      alt: 'Mojo Cleaning specialist detailing empty kitchen cabinets during a Meridianville, AL move-out clean',
      width: 960,
      height: 1280,
      caption: '56-point move-out cleaning with itemized receipts in Meridianville.',
    },
    faqs: [
      {
        id: 'faq-sl-mrv-moveout-1',
        question: 'What does the itemized receipt from a Meridianville move-out clean include?',
        answer:
          'It lists the 56-point turnover scope completed, including the oven, refrigerator, and cabinet interiors, so you can share it with a landlord, property manager, or closing file. Deposit decisions remain with the landlord.',
        category: 'service_location',
        serviceId: 'move-out-cleaning',
        locationId: 'meridianville-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-mrv-moveout-2',
        question: 'Can I schedule a move-out clean for the same day my movers finish in Meridianville?',
        answer:
          'If the home is fully empty by the start of your window, yes. Let us know your mover’s timeline when booking so the team arrives after the last load leaves.',
        category: 'service_location',
        serviceId: 'move-out-cleaning',
        locationId: 'meridianville-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-mrv-moveout-3',
        question: 'What happens if my landlord flags something after the move-out clean?',
        answer:
          'Contact us within 48 hours of the appointment. If the item is on the checklist, the team returns to re-clean it at no charge under the 48-Hour Happiness Guarantee.',
        category: 'service_location',
        serviceId: 'move-out-cleaning',
        locationId: 'meridianville-al',
        publicationStatus: 'published',
      },
    ],
    seo: {
      title: 'Move-Out Cleaning in Meridianville, AL | Mojo Cleaning',
      metaDescription:
        'Move-out cleaning in Meridianville, AL 35759: 56-point turnover of oven, fridge, cabinets & closets, plus an itemized receipt for landlords and managers.',
      canonicalPath: '/meridianville-al/services/move-out-cleaning/',
      primaryIntent: 'Book a move-out or rental turnover cleaning in Meridianville, AL',
      primaryQuery: 'move out cleaning meridianville al',
      secondaryQueries: [
        'move-out house cleaning meridianville al',
        'rental turnover cleaning 35759',
        'end of lease cleaning meridianville alabama',
        'move-out cleaning service meridianville al',
      ],
    },
  },
  // ---------------------------------------------------------------------------
  // 5. Post-Construction Cleaning — Meridianville
  // ---------------------------------------------------------------------------
  {
    id: 'meridianville-al__post-construction-cleaning',
    serviceId: 'post-construction-cleaning',
    locationId: 'meridianville-al',
    urlPath: '/meridianville-al/services/post-construction-cleaning/',
    isAvailable: true,
    publicationStatus: 'published',
    headline: 'Post-Construction Cleaning in Meridianville, Alabama',
    subheadline:
      'HEPA-driven cleanup of drywall dust and sawdust for new homes, renovations, and additions throughout Meridianville (35759).',
    introParagraphs: [
      'New single-family homes have been filling in around Jerrie Lynn Boulevard and Walker Lane, and older Meridianville houses near US-231/431 are getting updated kitchens, baths, and additions. Every one of those projects ends the same way: a fine, pale dust on shelves, sills, light fixtures, and floors that reappears no matter how many times you wipe.',
      'Post-construction cleaning breaks that cycle with several rounds of HEPA vacuuming followed by microfiber detailing, top to bottom. Light fixtures, vents, window sills, trim, cabinet boxes, drawers, and closet shelves are all addressed, and new countertops, glass, and hardware are handled with care to protect fresh finishes.',
    ],
    localCustomerGuidance:
      'Book after the last trade has finished sanding, painting, and grouting and debris has been hauled off. For a remodel in an occupied home, tell us which rooms dust drifted into so they can be included in the scope.',
    neighborhoodSpotlight: [
      'Newly Built Homes Off Jerrie Lynn Boulevard (35759)',
      'New Construction Near Walker Lane (35759)',
      'Kitchen & Bath Renovations Along US-231/431 (35759)',
    ],
    whyLocalHomeownersChoose: [
      {
        title: 'Dust Removed, Not Spread',
        detail:
          'Multi-pass HEPA vacuuming lifts fine particles before any wet wiping begins.',
      },
      {
        title: 'Cabinet Boxes & Drawer Glides',
        detail:
          'New storage is cleaned inside so dust does not end up on dishes or linens.',
      },
      {
        title: 'Gentle on New Surfaces',
        detail:
          'Microfiber and suitable products protect fresh countertops, mirrors, and fixtures.',
      },
    ],
    includedSummary: [
      'Top-down HEPA vacuuming of light fixtures, vents, sills, trim, and baseboards',
      'New cabinets, drawers, vanities, and closet shelving cleaned inside and out',
      'Kitchen and bath surfaces sanitized, followed by multi-pass floor mopping',
    ],
    localSchedulingNote:
      'Post-construction cleaning for Meridianville homeowners and builders on weekdays; Saturdays by appointment.',
    image: {
      src: '/images/team-post-construction.jpg',
      webp: '/images/team-post-construction.webp',
      webpMobile: '/images/team-post-construction-640w.webp',
      alt: 'Mojo Cleaning team clearing drywall dust from a newly finished room in a Meridianville, AL home',
      width: 1280,
      height: 714,
      caption: 'Post-construction and renovation cleanup in Meridianville.',
    },
    faqs: [
      {
        id: 'faq-sl-mrv-post-1',
        question: 'Our builder did a final clean on our new Meridianville home. Why is there still dust everywhere?',
        answer:
          'Fine drywall dust keeps settling for days after construction and hides in cabinet hinges, vents, and window tracks. Our multi-pass HEPA process is designed to capture those particles rather than push them around.',
        category: 'service_location',
        serviceId: 'post-construction-cleaning',
        locationId: 'meridianville-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-mrv-post-2',
        question: 'Can you clean after a kitchen renovation while we are still living in the house?',
        answer:
          'Yes. We focus on the renovated space plus nearby rooms where dust traveled, and we can coordinate timing around your household schedule.',
        category: 'service_location',
        serviceId: 'post-construction-cleaning',
        locationId: 'meridianville-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-mrv-post-3',
        question: 'Do builders or contractors in the Meridianville area book post-construction cleaning directly?',
        answer:
          'They can. Homeowners, builders, and contractors may all request a quote; simply share the home’s size, the scope of work, and when the final trades will finish.',
        category: 'service_location',
        serviceId: 'post-construction-cleaning',
        locationId: 'meridianville-al',
        publicationStatus: 'published',
      },
    ],
    seo: {
      title: 'Post-Construction Cleaning in Meridianville, AL | Mojo',
      metaDescription:
        'Post-construction cleaning in Meridianville, AL 35759: multi-pass HEPA drywall dust & sawdust removal for cabinets, trim & floors after a build or remodel.',
      canonicalPath: '/meridianville-al/services/post-construction-cleaning/',
      primaryIntent: 'Book post-construction or renovation cleanup in Meridianville, AL',
      primaryQuery: 'post construction cleaning meridianville al',
      secondaryQueries: [
        'new construction cleaning meridianville al',
        'renovation cleaning 35759',
        'builder cleaning meridianville alabama',
      ],
    },
  },
];
