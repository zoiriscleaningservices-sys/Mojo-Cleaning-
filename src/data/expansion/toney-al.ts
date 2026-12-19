import type { LocationEntity, LocationServiceEntity } from '../entities';

/**
 * TONEY, AL (ZIP 35773) — Expansion location + 5 service-location pages.
 * Local facts verified via web search (see writer report): ZIP 35773, Madison County
 * (ZIP area extends into Limestone County), AL-53 / Ardmore Highway, Pulaski Pike,
 * Carters Gin Road, Beaver Dam Road, Will Raby Road, Madison Cross Roads Elementary,
 * Sparkman Middle School, Sparkman High School (Harvest), Kendall Downs and Ivy Hills
 * subdivisions, 1898 post office named for postmaster Blanche Rawls Toney, NC&StL railroad.
 */

export const TONEY_AL_LOCATION: LocationEntity = {
  id: 'toney-al',
  slug: 'toney-al',
  urlPath: '/toney-al/',
  name: 'Toney, AL',
  fullStateName: 'Toney, Alabama',
  city: 'Toney',
  state: 'Alabama',
  stateAbbr: 'AL',
  county: 'Madison County',
  regionLabel: 'North Madison County • Ardmore Highway, Pulaski Pike & Beaver Dam Road (35773)',
  isPrimaryHub: false,
  verifiedServiceArea: true,
  zipCodes: ['35773'],
  neighborhoods: [
    'Kendall Downs & the Will Raby Road Area (35773)',
    'Ivy Hills & Beaver Dam Road (35773)',
    'Pulaski Pike & Madison Cross Roads (35773)',
    'Ardmore Highway (AL-53) Corridor (35773)',
    'Carters Gin Road & Rural Acreage Homes (35773)',
  ],
  directoryCardSummary:
    'Insured house cleaning for Toney (35773): new-build brick homes off Beaver Dam Road and Will Raby Road, country homesteads along Pulaski Pike, and every move in between.',
  shortSummary:
    'Recurring maid service, 47-point deep cleans, move-in/move-out turnovers, and post-construction dust removal for Toney homes in ZIP 35773.',
  localIntroduction: [
    'Toney started as a railroad stop and post office in the late 1890s, named for its first postmaster, Blanche Rawls Toney. More than a century later the 35773 ZIP still feels like open country in places, with farmland and wooded lots between Pulaski Pike and the Ardmore Highway, yet brand-new brick subdivisions keep filling in the fields off Beaver Dam Road and Will Raby Road.',
    'That mix shapes how we clean here. A first-year home in Kendall Downs or Ivy Hills usually needs gentle care for luxury vinyl plank and quartz, while an older farmhouse on acreage north of Carters Gin Road tends to collect field dust, pollen, and tracked-in mud. Our two-person teams drive up from Huntsville with every supply, follow a written room checklist, and adjust it to the house in front of them.',
  ],
  localHousingContext:
    'Housing in 35773 splits into two broad types: production-built, full-brick single-family homes in newer neighborhoods such as Kendall Downs and Ivy Hills (open layouts, bonus rooms, LVP floors, quartz counters), and older ranch homes, farmhouses, and manufactured homes on larger rural tracts along Pulaski Pike, Carters Gin Road, and the AL-53 corridor.',
  commuteAndLifestyleContext:
    'Most Toney households drive south on AL-53 or Pulaski Pike toward Research Park, Redstone Arsenal, and central Huntsville every weekday, so a cleaning visit that happens while the house is empty, with a garage keypad or smart-lock code, fits the routine better than an evening appointment.',
  serviceAvailabilityNote:
    'Toney (35773) is on our regular weekday routes, Monday through Friday from 8:00 AM to 6:00 PM, with Saturday visits available by appointment. Our teams travel to you; there is no storefront or office in Toney.',
  mapEmbedUrl: 'https://maps.google.com/maps?q=Toney,+AL&t=&z=12&ie=UTF8&iwloc=&output=embed',
  googleMapsUrl: 'https://www.google.com/maps/place/Toney,+AL/',
  latitude: 34.8981,
  longitude: -86.7336,
  availableServiceIds: [
    'recurring-residential-cleaning',
    'deep-house-cleaning',
    'move-in-cleaning',
    'move-out-cleaning',
    'post-construction-cleaning',
  ],
  nearbyLocationIds: ['harvest-al', 'meridianville-al', 'hazel-green-al', 'huntsville-al'],
  heroImage: {
    src: '/images/team-living-room.jpg',
    webp: '/images/team-living-room.webp',
    webpMobile: '/images/team-living-room-640w.webp',
    alt: 'Mojo Cleaning specialists tidying an open-concept living room in a Toney, AL home',
    width: 1280,
    height: 714,
    caption: 'Residential cleaning for new subdivisions and country homes across Toney (35773).',
  },
  secondaryImage: {
    src: '/images/team-cabinet-detail.jpg',
    webp: '/images/team-cabinet-detail.webp',
    webpMobile: '/images/team-cabinet-detail-640w.webp',
    alt: 'Specialist wiping kitchen cabinet fronts in a newer brick home in Toney, Alabama',
    width: 960,
    height: 1280,
    caption: 'Cabinet, trim, and floor detailing for Toney households in ZIP 35773.',
  },
  homepageContent: {
    heroEyebrow: 'Toney, Alabama (35773) • Home Cleaning Service',
    heroHeadline: 'Toney, Alabama House Cleaning & Maid Service',
    heroSubheadline:
      'From fresh builds off Beaver Dam Road to farmhouses along Pulaski Pike, Mojo Cleaning keeps Toney homes clean on your schedule. Choose recurring visits, a 47-point deep clean, a move-in or move-out turnover, or post-construction dust removal.',
    heroSupportingNote:
      'Mojo Cleaning LLC: insured, bonded, background-checked two-person teams, all supplies and HEPA vacuums included, and a 48-Hour Happiness Guarantee on every visit.',
    valuePropHeading: 'What Toney Households Get With Mojo Cleaning',
    valuePropLead:
      'North Madison County homes see a lot of dust, pollen, and foot traffic. We answer that with a written checklist, a consistent team, and equipment built to trap fine particles instead of spreading them.',
    valuePropPillars: [
      {
        title: 'Built for New Brick and Old Farmhouse Alike',
        description:
          'LVP and quartz in a two-year-old Kendall Downs build need a different touch than worn hardwood in a 35773 farmhouse, and our specialists adjust products and pressure to match.',
        metricOrBadge: 'Toney 35773',
      },
      {
        title: 'HEPA Vacuums for Country Dust',
        description:
          'Field dust and spring pollen drift in from surrounding farmland. HEPA filtration and color-coded microfiber capture it rather than pushing it around the room.',
        metricOrBadge: 'HEPA + Microfiber',
      },
      {
        title: 'A Checklist You Can Edit',
        description:
          'Skip the unused guest room, add the bonus room over the garage, or flag the mudroom by the back door. Your Toney checklist is yours to shape.',
        metricOrBadge: 'Custom Room Lists',
      },
    ],
    aboutPreviewHeading: 'Careful, Accountable Cleaning North of Huntsville',
    aboutPreviewParagraphs: [
      'Mojo Cleaning is a Huntsville-based residential cleaning company, and Toney sits on our weekday routes up AL-53 and Pulaski Pike. Every specialist who enters your home is background-checked, insured, and bonded.',
      'Some Toney families want a bi-weekly visit so weekends stay free for ballgames at Sparkman or time outside on the land. Others need a one-off deep clean before relatives arrive. Either way, we start from a documented checklist and tailor it to your house.',
    ],
    aboutDistinctiveNote:
      'If anything on your checklist is missed, tell us within 48 hours and we come back to re-clean it at no charge.',
    serviceSectionHeading: 'Cleaning Services Offered in Toney',
    serviceSectionIntro:
      'All five Mojo Cleaning services are available throughout ZIP 35773, from the Madison Cross Roads area to the Limestone County side of the ZIP.',
    checklistPreviewHeading: 'See the Room-by-Room Checklists Toney Homes Receive',
    checklistPreviewLead:
      'Compare the 37-point recurring clean, the 47-point deep clean, and the 56-point move-in/move-out standard before you book.',
    reviewsSectionHeading: 'Feedback and the Promise Behind Every Toney Visit',
    reviewsSectionNote:
      'Read feedback from verified clients and learn how our 48-Hour Happiness Guarantee protects your Toney appointment.',
    faqSectionHeading: 'Toney Cleaning Questions, Answered',
    quoteSectionHeading: 'Get a Toney House Cleaning Quote',
    quoteSectionLead:
      'Tell us about your Toney home (square footage, bedrooms, pets, and any acreage access notes) and we will put together a room-by-room quote.',
  },
  aboutContent: {
    heroEyebrow: 'About Mojo Cleaning • Serving Toney, Alabama (35773)',
    heroHeadline: 'How Mojo Cleaning Serves Toney, Alabama',
    heroLead:
      'Mojo Cleaning LLC sends insured, background-checked teams from Huntsville to homes throughout Toney, from new subdivisions to rural acreage along the Ardmore Highway.',
    philosophyHeading: 'Respecting a Community That Is Still Growing',
    philosophyParagraphs: [
      'Toney has kept much of its rural character even as new neighborhoods rise around it. Homeowners here tend to value straightforward communication, people who show up when they said they would, and work that holds up on inspection.',
      'Our approach is simple: a two-specialist team, a written checklist for every room, professional supplies and HEPA vacuums we bring ourselves, and eco-friendly, non-toxic products whenever you ask for them.',
    ],
    localCommitmentHeading: 'Fitting Around Toney Commutes and Country Living',
    localCommitmentParagraphs: [
      'Because many Toney residents spend the workday at Redstone Arsenal, Research Park, or elsewhere in Huntsville, most of our visits here happen while the house is empty. Keypad, smart-lock, and lockbox instructions are stored privately and used only for your appointment.',
      'For homes on acreage, we ask about gates, long driveways, outdoor pets, and where to park before the first visit so the team arrives prepared and the day runs smoothly.',
    ],
    standardsList: [
      {
        title: 'Full Coverage of ZIP 35773',
        detail: 'Weekday routes reach Pulaski Pike, Carters Gin Road, Beaver Dam Road, Will Raby Road, and the AL-53 corridor.',
      },
      {
        title: 'Documented Checklists',
        detail: '37, 47, or 56 points depending on the service, adjusted to your rooms and priorities.',
      },
      {
        title: 'Vetted, Insured, Bonded Specialists',
        detail: 'Background checks and training are completed before anyone is assigned to a Toney home.',
      },
      {
        title: '48-Hour Happiness Guarantee',
        detail: 'Report a missed checklist item within 48 hours and the team returns to re-clean it free.',
      },
    ],
    serviceAreaClarification:
      'Mojo Cleaning LLC is a service-area business headquartered in Huntsville. We do not have an office or storefront in Toney; our insured teams travel to homes throughout ZIP 35773 with all equipment and supplies.',
  },
  faqs: [
    {
      id: 'faq-loc-ton-1',
      question: 'Part of the 35773 ZIP crosses into Limestone County. Do you clean homes on that side too?',
      answer:
        'Yes. Toney is mostly in Madison County, but the 35773 ZIP reaches west into Limestone County. We schedule cleanings anywhere within the ZIP, so the county line does not affect availability.',
      category: 'location',
      locationId: 'toney-al',
      publicationStatus: 'published',
    },
    {
      id: 'faq-loc-ton-2',
      question: 'Our Toney home is a newer build with LVP flooring and quartz counters. How do you clean those surfaces?',
      answer:
        'We damp-mop luxury vinyl plank with microfiber instead of soaking it, and we wipe quartz with non-abrasive cloths and gentle cleaners. If you prefer eco-friendly or non-toxic products, just note it when booking.',
      category: 'location',
      locationId: 'toney-al',
      publicationStatus: 'published',
    },
    {
      id: 'faq-loc-ton-3',
      question: 'We live on acreage off Pulaski Pike with a gate and outdoor dogs. What do you need from us before the first visit?',
      answer:
        'Share your gate code, where the team should park, how to get into the house, and anything we should know about pets. We keep access notes confidential and confirm the details before your first appointment.',
      category: 'location',
      locationId: 'toney-al',
      publicationStatus: 'published',
    },
    {
      id: 'faq-loc-ton-4',
      question: 'Toney is a fair drive north of Huntsville. Are weekday appointments still easy to get?',
      answer:
        'Yes. Toney is part of our regular weekday routing, Monday through Friday from 8:00 AM to 6:00 PM, and Saturday appointments can be arranged on request. Call or text (256) 418-8199 to check open windows.',
      category: 'location',
      locationId: 'toney-al',
      publicationStatus: 'published',
    },
  ],
  seo: {
    title: 'Toney, AL House Cleaning & Maid Service | Mojo Cleaning',
    metaDescription:
      'Insured house cleaning in Toney, AL 35773: recurring visits, 47-point deep cleans & move-outs, all supplies included, plus our 48-Hour Happiness Guarantee.',
    canonicalPath: '/toney-al/',
    primaryIntent: 'Hire a residential house cleaning or maid service in Toney, AL',
    primaryQuery: 'house cleaning toney al',
    secondaryQueries: [
      'cleaning services toney al',
      'maid service toney al',
      'house cleaners toney al',
      'deep cleaning toney al',
      'move out cleaning toney al',
      'home cleaning 35773',
    ],
  },
  publicationStatus: 'published',
};

export const TONEY_AL_SERVICE_LOCATIONS: LocationServiceEntity[] = [
  // ---------------------------------------------------------------------------
  // 1. Recurring Residential Cleaning — Toney
  // ---------------------------------------------------------------------------
  {
    id: 'toney-al__recurring-residential-cleaning',
    serviceId: 'recurring-residential-cleaning',
    locationId: 'toney-al',
    urlPath: '/toney-al/services/recurring-residential-cleaning/',
    isAvailable: true,
    publicationStatus: 'published',
    headline: 'Recurring House Cleaning in Toney, Alabama',
    subheadline:
      'Weekly, bi-weekly, or monthly maid service for Toney households in 35773, with no long-term contract and the same 37-point checklist each visit.',
    introParagraphs: [
      'Long commutes down AL-53 and Pulaski Pike leave little energy for scrubbing showers at night. A standing cleaning appointment means you come home to a reset house instead of a to-do list, and your Saturdays stay open for the yard, the garden, or a game at Sparkman.',
      'Each recurring visit follows our 37-point checklist: kitchen counters, sinks, and appliance exteriors sanitized; bathrooms scrubbed top to bottom; ceiling fans, sills, and furniture dusted; and every floor vacuumed with HEPA filtration and mopped. Choose a weekly, bi-weekly, or monthly rhythm and change it whenever your life does.',
    ],
    localCustomerGuidance:
      'Bi-weekly service suits most Toney families in newer neighborhoods; households on farmland or with several indoor pets often find weekly visits keep dust and dander under control. Garage keypad or smart-lock entry lets us clean while you are at work.',
    neighborhoodSpotlight: [
      'Kendall Downs & Will Raby Road Homes (35773)',
      'Ivy Hills & Beaver Dam Road (35773)',
      'Pulaski Pike & Ardmore Highway Country Homes (35773)',
    ],
    whyLocalHomeownersChoose: [
      {
        title: 'Cancel or Change Anytime',
        detail:
          'No long-term contract. Move from bi-weekly to monthly, pause for a summer trip, or add a visit before the holidays.',
      },
      {
        title: 'Consistent Two-Person Teams',
        detail:
          'Two specialists split the rooms, so a typical Toney home is finished efficiently and to the same written standard every time.',
      },
      {
        title: 'Guaranteed for 48 Hours',
        detail:
          'Notice a checklist item that was skipped? Report it within 48 hours and the team comes back to take care of it free.',
      },
    ],
    includedSummary: [
      '37 recurring tasks across the kitchen, bathrooms, bedrooms, and living spaces',
      'Sanitized counters, sinks, tubs, showers, and toilets plus appliance exteriors wiped',
      'HEPA vacuuming, mopping, and dusting of fans, window sills, and furniture tops',
    ],
    localSchedulingNote:
      'Recurring weekday slots are available throughout Toney (35773), with Saturday visits by appointment.',
    image: {
      src: '/images/team-living-room.jpg',
      webp: '/images/team-living-room.webp',
      webpMobile: '/images/team-living-room-640w.webp',
      alt: 'Living room in a Toney, AL home kept tidy on a recurring bi-weekly cleaning plan',
      width: 1280,
      height: 714,
      caption: 'Weekly, bi-weekly, and monthly recurring cleaning in Toney, AL (35773).',
    },
    faqs: [
      {
        id: 'faq-sl-ton-rec-1',
        question: 'We have farm dogs that come in and out all day. Will a recurring plan in Toney keep up with the hair and mud?',
        answer:
          'Most busy pet households in 35773 do best on a weekly or bi-weekly plan. We use HEPA vacuums on rugs and upholstery edges, and you can ask us to give extra time to entry floors and the mudroom.',
        category: 'service_location',
        serviceId: 'recurring-residential-cleaning',
        locationId: 'toney-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-ton-rec-2',
        question: 'Can my recurring Toney visits include the bonus room above the garage?',
        answer:
          'Yes. Many newer Toney homes have a bonus room or loft, and you can add it to your custom checklist, or swap it in for a room you rarely use.',
        category: 'service_location',
        serviceId: 'recurring-residential-cleaning',
        locationId: 'toney-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-ton-rec-3',
        question: 'Do we have to sign a long-term contract for recurring cleaning in Toney?',
        answer:
          'There is no long-term contract. You can adjust frequency, pause, or stop service by contacting us at (256) 418-8199 or hello@mojocleaningservice.com.',
        category: 'service_location',
        serviceId: 'recurring-residential-cleaning',
        locationId: 'toney-al',
        publicationStatus: 'published',
      },
    ],
    seo: {
      title: 'Recurring House Cleaning in Toney, AL | Mojo Cleaning',
      metaDescription:
        'Weekly, bi-weekly or monthly house cleaning in Toney, AL 35773. 37-point checklist, insured teams, no contracts, and a 48-hour re-clean guarantee.',
      canonicalPath: '/toney-al/services/recurring-residential-cleaning/',
      primaryIntent: 'Book weekly or bi-weekly recurring house cleaning in Toney, AL',
      primaryQuery: 'recurring house cleaning toney al',
      secondaryQueries: [
        'weekly maid service toney al',
        'biweekly house cleaning toney al',
        'monthly cleaning service toney al',
        'regular house cleaner 35773',
      ],
    },
  },
  // ---------------------------------------------------------------------------
  // 2. Deep House Cleaning — Toney
  // ---------------------------------------------------------------------------
  {
    id: 'toney-al__deep-house-cleaning',
    serviceId: 'deep-house-cleaning',
    locationId: 'toney-al',
    urlPath: '/toney-al/services/deep-house-cleaning/',
    isAvailable: true,
    publicationStatus: 'published',
    headline: 'Deep House Cleaning in Toney, Alabama',
    subheadline:
      'A 47-point top-to-bottom reset for Toney homes, covering baseboards, doors and frames, cabinet exteriors, switch plates, ceiling fans, and grout.',
    introParagraphs: [
      'Spring in north Madison County brings a yellow coat of pollen, and fall harvest season stirs up field dust that settles on every ledge. A deep clean clears that buildup in one visit, whether your home is a few years old in Ivy Hills or a long-lived farmhouse off Carters Gin Road.',
      'The 47-point deep clean includes all 37 recurring tasks and then goes further: baseboards wiped by hand, interior doors and frames detailed, kitchen and bath cabinet exteriors cleaned, switch plates sanitized, ceiling fan blades cleared, and tile grout scrubbed in showers and on floors.',
    ],
    localCustomerGuidance:
      'Toney homeowners often book a deep clean as a seasonal reset, before hosting family for the holidays, ahead of listing a home, or as the first visit before starting recurring service.',
    neighborhoodSpotlight: [
      'Ivy Hills & Beaver Dam Road (35773)',
      'Carters Gin Road Farmhouses & Acreage (35773)',
      'Madison Cross Roads & Pulaski Pike (35773)',
    ],
    whyLocalHomeownersChoose: [
      {
        title: 'Ten Extra Layers of Detail',
        detail:
          'Baseboards, doors, frames, cabinet fronts, switch plates, fans, and grout go well beyond what a maintenance clean covers.',
      },
      {
        title: 'Equipment That Traps Fine Dust',
        detail:
          'HEPA vacuums and color-coded microfiber pull pollen and field dust out of the house rather than redistributing it.',
      },
      {
        title: 'Backed by Our Guarantee',
        detail:
          'Every Toney deep clean carries the 48-Hour Happiness Guarantee: a missed item reported in time gets a free return visit.',
      },
    ],
    includedSummary: [
      'Everything in the 37-point recurring clean, plus 10 deep-detail tasks',
      'Hand-wiped baseboards, interior doors and frames, switch plates, and cabinet exteriors',
      'Ceiling fan blades cleared and shower and floor grout scrubbed',
    ],
    localSchedulingNote:
      'Deep cleans in Toney (35773) are scheduled Monday through Friday, with Saturday appointments on request.',
    image: {
      src: '/images/team-pendant-care.jpg',
      webp: '/images/team-pendant-care.webp',
      webpMobile: '/images/team-pendant-care-640w.webp',
      alt: 'Specialist detailing a pendant light fixture during a deep clean in Toney, AL',
      width: 1280,
      height: 714,
      caption: '47-point deep house cleaning for Toney, AL homes.',
    },
    faqs: [
      {
        id: 'faq-sl-ton-deep-1',
        question: 'Spring pollen coats everything in our Toney house. Is a deep clean the right fix?',
        answer:
          'A deep clean is a good way to reset after pollen season because it covers the surfaces a routine visit skips, such as baseboards, door frames, fan blades, and switch plates, using HEPA vacuums to capture fine particles.',
        category: 'service_location',
        serviceId: 'deep-house-cleaning',
        locationId: 'toney-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-ton-deep-2',
        question: 'Does the Toney deep clean include grout in the shower and kitchen floor?',
        answer:
          'Yes. Grout scrubbing is one of the tasks that separates the 47-point deep clean from our recurring checklist, along with baseboards, doors, cabinet exteriors, switch plates, and fans.',
        category: 'service_location',
        serviceId: 'deep-house-cleaning',
        locationId: 'toney-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-ton-deep-3',
        question: 'Can a Toney deep clean be the first visit of a recurring plan?',
        answer:
          'Absolutely. Many clients start with a deep clean to bring the house to a clean baseline, then continue with weekly, bi-weekly, or monthly recurring visits.',
        category: 'service_location',
        serviceId: 'deep-house-cleaning',
        locationId: 'toney-al',
        publicationStatus: 'published',
      },
    ],
    seo: {
      title: 'Deep House Cleaning in Toney, AL | Mojo Cleaning',
      metaDescription:
        'Book a 47-point deep house cleaning in Toney, AL 35773: baseboards, doors, cabinet fronts, fans and grout detailed by insured teams. 48-hour guarantee.',
      canonicalPath: '/toney-al/services/deep-house-cleaning/',
      primaryIntent: 'Book a one-time or seasonal deep house cleaning in Toney, AL',
      primaryQuery: 'deep house cleaning toney al',
      secondaryQueries: [
        'deep cleaning toney al',
        'deep cleaning service toney alabama',
        'one-time house cleaning toney al',
        'spring cleaning toney al',
      ],
    },
  },
  // ---------------------------------------------------------------------------
  // 3. Move-In Cleaning — Toney
  // ---------------------------------------------------------------------------
  {
    id: 'toney-al__move-in-cleaning',
    serviceId: 'move-in-cleaning',
    locationId: 'toney-al',
    urlPath: '/toney-al/services/move-in-cleaning/',
    isAvailable: true,
    publicationStatus: 'published',
    headline: 'Move-In Cleaning in Toney, Alabama',
    subheadline:
      'A 56-point empty-home clean before you unpack in Toney: inside cabinets, drawers, pantry, closets, oven, fridge, and blinds.',
    introParagraphs: [
      'Toney’s mix of new construction and resale homes brings in all kinds of buyers, from first-time owners closing in an established subdivision to families relocating for jobs at Redstone Arsenal or in Research Park. Before the boxes come off the truck, it is worth knowing that every shelf you are about to fill has actually been cleaned.',
      'Our 56-point move-in clean is done while the home is empty. Specialists vacuum and wipe the inside of every kitchen cabinet, drawer, and pantry shelf, clean the oven and refrigerator inside and out, wipe closet shelving and bathroom vanities, detail window blinds, and finish with baseboards and floors.',
    ],
    localCustomerGuidance:
      'Schedule the move-in clean between closing or key handoff and moving day, and make sure power and water are on. Buyers moving to Toney from out of state can share lockbox or smart-lock instructions so the work is done before they arrive.',
    neighborhoodSpotlight: [
      'Resale Homes in Kendall Downs & Ivy Hills (35773)',
      'Country Properties Along the Ardmore Highway (35773)',
      'Homes Near Madison Cross Roads Elementary (35773)',
    ],
    whyLocalHomeownersChoose: [
      {
        title: 'Every Interior Shelf Wiped',
        detail:
          'Kitchen cabinets, drawers, pantry shelves, vanities, and closets are cleaned inside before your belongings go in.',
      },
      {
        title: 'Oven and Fridge Included',
        detail:
          'Both appliances are cleaned inside as part of the 56-point standard, not as an add-on.',
      },
      {
        title: 'Remote-Friendly Access',
        detail:
          'Relocating from out of town? Lockbox and smart-lock entry let our team finish the job before you reach Toney.',
      },
    ],
    includedSummary: [
      'Inside all kitchen cabinets, drawers, and pantry shelves, plus inside oven and refrigerator',
      'Bathroom vanities, showers, tubs, toilets, and mirrors cleaned and sanitized',
      'Closet shelving, window blinds, baseboards, doors, and every floor detailed',
    ],
    localSchedulingNote:
      'Move-in cleans across Toney (35773) are booked Monday through Friday, with Saturday appointments available on request.',
    image: {
      src: '/images/team-cabinet-detail.jpg',
      webp: '/images/team-cabinet-detail.webp',
      webpMobile: '/images/team-cabinet-detail-640w.webp',
      alt: 'Specialist cleaning inside empty kitchen cabinets before move-in day in Toney, AL',
      width: 1280,
      height: 714,
      caption: '56-point move-in cleaning for Toney, AL homes (35773).',
    },
    faqs: [
      {
        id: 'faq-sl-ton-movein-1',
        question: 'We are relocating to Toney for a job at Redstone Arsenal. Can you clean before we get there?',
        answer:
          'Yes. Send your lockbox, smart-lock, or agent access details when you request a quote, and our team will complete the 56-point move-in clean and lock up before you arrive.',
        category: 'service_location',
        serviceId: 'move-in-cleaning',
        locationId: 'toney-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-ton-movein-2',
        question: 'Does a Toney move-in clean cover the inside of the oven and refrigerator?',
        answer:
          'Yes. Inside oven and inside refrigerator cleaning are both part of the 56-point move-in checklist, along with cabinets, drawers, pantry shelves, closets, and blinds.',
        category: 'service_location',
        serviceId: 'move-in-cleaning',
        locationId: 'toney-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-ton-movein-3',
        question: 'Do utilities need to be on for a move-in clean at our new Toney house?',
        answer:
          'Yes. Please confirm electricity and water are active on the scheduled day so the team can run vacuums, use hot water, and check appliance interiors.',
        category: 'service_location',
        serviceId: 'move-in-cleaning',
        locationId: 'toney-al',
        publicationStatus: 'published',
      },
    ],
    seo: {
      title: 'Move-In Cleaning in Toney, AL | Mojo Cleaning',
      metaDescription:
        '56-point move-in cleaning in Toney, AL 35773. Inside cabinets, drawers, pantry, closets, oven and fridge cleaned before you unpack. Insured & guaranteed.',
      canonicalPath: '/toney-al/services/move-in-cleaning/',
      primaryIntent: 'Book a move-in house cleaning before unpacking in Toney, AL',
      primaryQuery: 'move in cleaning toney al',
      secondaryQueries: [
        'move-in house cleaning toney al',
        'empty house cleaning toney alabama',
        'new home cleaning 35773',
      ],
    },
  },
  // ---------------------------------------------------------------------------
  // 4. Move-Out Cleaning — Toney
  // ---------------------------------------------------------------------------
  {
    id: 'toney-al__move-out-cleaning',
    serviceId: 'move-out-cleaning',
    locationId: 'toney-al',
    urlPath: '/toney-al/services/move-out-cleaning/',
    isAvailable: true,
    publicationStatus: 'published',
    headline: 'Move-Out Cleaning in Toney, Alabama',
    subheadline:
      'A 56-point turnover clean for Toney renters, sellers, and landlords, with an itemized receipt when the work is finished.',
    introParagraphs: [
      'Maybe you are a renter finishing a lease in one of Toney’s newer subdivisions, or an owner selling a farmhouse off Carters Gin Road to move closer to work. Either way, once the last load leaves, the house still needs a thorough clean before a landlord walk-through or a buyer’s final inspection.',
      'Our move-out clean uses the same 56-point empty-home checklist as move-in service: inside every cabinet, drawer, and closet, inside the oven and fridge, blinds wet-wiped, baseboards and doors detailed, and floors cleaned wall to wall. You receive an itemized receipt to pass along to your landlord or property manager.',
    ],
    localCustomerGuidance:
      'Book after furniture and boxes are out and keep utilities on through the appointment. The receipt documents the work performed; final security deposit decisions always belong to your landlord.',
    neighborhoodSpotlight: [
      'Rental Turnovers in Newer 35773 Subdivisions',
      'Home Sales Along Pulaski Pike & Carters Gin Road (35773)',
      'Will Raby Road & Beaver Dam Road Move-Outs (35773)',
    ],
    whyLocalHomeownersChoose: [
      {
        title: 'Itemized Receipt for Landlords',
        detail:
          'A clear record of the 56-point turnover helps when a property manager or landlord reviews the home.',
      },
      {
        title: 'The Areas Inspections Focus On',
        detail:
          'Oven and fridge interiors, cabinet insides, closet shelves, blinds, and baseboards are all on the checklist.',
      },
      {
        title: '48-Hour Follow-Up',
        detail:
          'If a checklist item is flagged within 48 hours of the clean, our team returns to re-clean it at no cost.',
      },
    ],
    includedSummary: [
      'Full 56-point checklist across kitchen, bathrooms, bedrooms, closets, and living areas',
      'Inside oven, refrigerator, cabinets, drawers, and pantry shelves',
      'Wet-wiped blinds, hand-detailed baseboards and doors, and every floor cleaned',
    ],
    localSchedulingNote:
      'Move-out cleans in Toney (35773) are scheduled weekdays, with Saturday appointments by request to meet lease deadlines.',
    image: {
      src: '/images/team-living-room.jpg',
      webp: '/images/team-living-room.webp',
      webpMobile: '/images/team-living-room-640w.webp',
      alt: 'Empty, freshly cleaned living area after a move-out clean in Toney, Alabama',
      width: 1280,
      height: 714,
      caption: '56-point move-out and turnover cleaning in Toney, AL.',
    },
    faqs: [
      {
        id: 'faq-sl-ton-moveout-1',
        question: 'I rent in one of Toney’s newer subdivisions. Will a move-out clean guarantee my deposit back?',
        answer:
          'No cleaning company can promise that, because deposit decisions belong to your landlord. What we provide is a thorough 56-point turnover and an itemized receipt showing exactly what was cleaned.',
        category: 'service_location',
        serviceId: 'move-out-cleaning',
        locationId: 'toney-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-ton-moveout-2',
        question: 'Can property managers book recurring turnovers for Toney rentals?',
        answer:
          'Yes. Property managers and landlords can schedule move-out cleans for each vacancy in 35773 and receive an itemized receipt after every turnover.',
        category: 'service_location',
        serviceId: 'move-out-cleaning',
        locationId: 'toney-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-ton-moveout-3',
        question: 'Should the Toney house be completely empty before the move-out team arrives?',
        answer:
          'Yes. Once furniture, boxes, and food are gone, the team can reach the inside of every cabinet, drawer, closet, and appliance on the checklist.',
        category: 'service_location',
        serviceId: 'move-out-cleaning',
        locationId: 'toney-al',
        publicationStatus: 'published',
      },
    ],
    seo: {
      title: 'Move-Out Cleaning in Toney, AL | Mojo Cleaning',
      metaDescription:
        '56-point move-out cleaning in Toney, AL 35773 for renters, sellers and landlords. Oven, fridge, cabinets and blinds detailed, with an itemized receipt.',
      canonicalPath: '/toney-al/services/move-out-cleaning/',
      primaryIntent: 'Book a move-out or rental turnover cleaning in Toney, AL',
      primaryQuery: 'move out cleaning toney al',
      secondaryQueries: [
        'move-out house cleaning toney al',
        'rental turnover cleaning toney al',
        'end of lease cleaning 35773',
      ],
    },
  },
  // ---------------------------------------------------------------------------
  // 5. Post-Construction Cleaning — Toney
  // ---------------------------------------------------------------------------
  {
    id: 'toney-al__post-construction-cleaning',
    serviceId: 'post-construction-cleaning',
    locationId: 'toney-al',
    urlPath: '/toney-al/services/post-construction-cleaning/',
    isAvailable: true,
    publicationStatus: 'published',
    headline: 'Post-Construction Cleaning in Toney, Alabama',
    subheadline:
      'Multi-pass HEPA removal of drywall and sawdust for new builds and remodels across Toney (35773).',
    introParagraphs: [
      'New neighborhoods keep going up around Toney, and custom homes are being built on rural lots along the Ardmore Highway and Pulaski Pike. Even after the builder’s final sweep, fine drywall dust hides on top of door frames, inside cabinet hinges, in HVAC registers, and along the seams of new LVP floors.',
      'Our post-construction cleaning works in multiple passes from ceiling to floor. HEPA vacuums lift loose dust first, then microfiber detailing clears fixtures, trim, windowsills, cabinet interiors, and drawers before bathrooms and kitchen surfaces are cleaned and floors get a final mop. The result is a house you can actually move into.',
    ],
    localCustomerGuidance:
      'Book once sanding, painting, and grouting are complete and the contractor has hauled away large debris. It works for a brand-new build in 35773, a finished basement or bonus room, or a kitchen or bath remodel in an older Toney home.',
    neighborhoodSpotlight: [
      'New Builds Off Beaver Dam Road & Will Raby Road (35773)',
      'Custom Homes on Ardmore Highway Acreage (35773)',
      'Farmhouse Remodels Near Carters Gin Road (35773)',
    ],
    whyLocalHomeownersChoose: [
      {
        title: 'Dust Removed, Not Moved',
        detail:
          'Multiple HEPA passes capture fine sheetrock and sawdust particles so they do not resettle a day later.',
      },
      {
        title: 'Careful on New Finishes',
        detail:
          'Soft microfiber and non-abrasive methods protect new quartz, glass, fixtures, and plank flooring.',
      },
      {
        title: 'Inside Cabinets and Closets',
        detail:
          'Dust that drifts into new cabinets, drawers, and closet shelving is cleared before you unpack.',
      },
    ],
    includedSummary: [
      'Ceiling-to-floor HEPA vacuuming of vents, fans, fixtures, trim, doors, and sills',
      'Inside and outside of new cabinets, drawers, vanities, and closet shelving',
      'Kitchen and bathroom surfaces sanitized and floors mopped in multiple passes',
    ],
    localSchedulingNote:
      'Post-construction cleans are available for Toney homeowners, builders, and real estate agents Monday through Friday, plus Saturdays by appointment.',
    image: {
      src: '/images/team-post-construction.jpg',
      webp: '/images/team-post-construction.webp',
      webpMobile: '/images/team-post-construction-640w.webp',
      alt: 'Specialist removing drywall dust from a newly built kitchen in Toney, AL',
      width: 1280,
      height: 714,
      caption: 'Post-construction and remodel dust removal in Toney, AL (35773).',
    },
    faqs: [
      {
        id: 'faq-sl-ton-post-1',
        question: 'Our builder already swept the new house in Toney. Why would we need a post-construction clean?',
        answer:
          'A builder clean usually removes debris and the heaviest dust. Fine drywall powder still settles in cabinet interiors, vents, trim tops, and floor seams, and our multi-pass HEPA process is designed to remove it.',
        category: 'service_location',
        serviceId: 'post-construction-cleaning',
        locationId: 'toney-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-ton-post-2',
        question: 'We just finished a bonus room over the garage. Can you clean only that area?',
        answer:
          'Yes. Post-construction cleaning can be scoped to a single remodeled space, such as a bonus room, bathroom, or kitchen, and we quote based on the area involved.',
        category: 'service_location',
        serviceId: 'post-construction-cleaning',
        locationId: 'toney-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-ton-post-3',
        question: 'When should we book after-construction cleaning for a custom home on acreage near Toney?',
        answer:
          'Schedule it after painting, sanding, and grouting are done and large debris has been removed, ideally a few days before your moving date so the house is clean when furniture arrives.',
        category: 'service_location',
        serviceId: 'post-construction-cleaning',
        locationId: 'toney-al',
        publicationStatus: 'published',
      },
    ],
    seo: {
      title: 'Post-Construction Cleaning in Toney, AL | Mojo Cleaning',
      metaDescription:
        'Post-construction cleaning in Toney, AL 35773 for new builds and remodels. Multi-pass HEPA drywall dust removal, cabinet interiors and floors detailed.',
      canonicalPath: '/toney-al/services/post-construction-cleaning/',
      primaryIntent: 'Book post-construction or new-build cleaning in Toney, AL',
      primaryQuery: 'post construction cleaning toney al',
      secondaryQueries: [
        'new construction cleaning toney al',
        'renovation cleaning toney alabama',
        'builder clean 35773',
      ],
    },
  },
];
