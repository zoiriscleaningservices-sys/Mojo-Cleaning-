import type { LocationEntity, LocationServiceEntity } from '../entities';

/**
 * Harvest, AL (unincorporated CDP, northwest Madison County, ZIP 35749).
 * Local facts verified via web search: Wikipedia (Harvest, Alabama), Madison County Schools,
 * Land Trust of North Alabama (Harvest Square Nature Preserve), Madison County Public Works.
 */

export const HARVEST_AL_LOCATION: LocationEntity = {
  id: 'harvest-al',
  slug: 'harvest-al',
  urlPath: '/harvest-al/',
  name: 'Harvest, AL',
  fullStateName: 'Harvest, Alabama',
  city: 'Harvest',
  state: 'Alabama',
  stateAbbr: 'AL',
  county: 'Madison County',
  regionLabel: 'Northwest Madison County • Highway 53, Jeff Road & Wall Triana (35749)',
  isPrimaryHub: false,
  verifiedServiceArea: true,
  zipCodes: ['35749'],
  neighborhoods: [
    'Highway 53 / Ardmore Highway Corridor (35749)',
    'Jeff Road & Sparkman School Area (35749)',
    'Wall Triana Highway & Nick Davis Road (35749)',
    'Old Railroad Bed Road & Capshaw Road (35749)',
  ],
  directoryCardSummary:
    'Insured two-specialist teams for recurring upkeep, 47-point deep cleans, move-in/move-out turnovers, and new-build dust removal across Harvest and the 35749 ZIP code.',
  shortSummary:
    'Recurring, deep, move-in/move-out, and post-construction house cleaning for Harvest households in ZIP 35749, northwest Madison County.',
  localIntroduction: [
    'Harvest sits in the northwest corner of Madison County, an unincorporated community where Highway 53 (the Ardmore Highway), Harvest Road, Jeff Road, and Wall Triana Highway stitch together farm fields, wooded lots, and one fresh subdivision after another. The 35749 ZIP code reaches well beyond the census boundary, so plenty of families who say they live in Harvest are actually spread along Nick Davis, Capshaw, and Old Railroad Bed Road. Locals know the area for the Harvest Square Nature Preserve off Highway 53, a Land Trust of North Alabama property with flat walking trails and fishing ponds.',
    'Mojo Cleaning sends insured, background-checked specialists from our Huntsville headquarters out to Harvest homes on scheduled weekday routes. Crews show up with every supply on board (HEPA vacuums, color-coded microfiber, and non-toxic products when you ask for them), so whether you need a standing bi-weekly visit, a one-time 47-point deep clean, or a 56-point move-in reset, there is nothing for you to buy or set out.',
  ],
  localHousingContext:
    'Housing around Harvest ranges from older brick ranches on an acre or more along Harvest Road and Highway 53 to newer two-story plans in the subdivisions that keep filling in around Jeff Road, Nick Davis Road, and Old Railroad Bed Road. Open-concept kitchens, bonus rooms over the garage, and long driveways that carry red clay and pollen indoors are all common.',
  commuteAndLifestyleContext:
    'Most Harvest residents drive south each weekday: Highway 53 heads toward Research Park Boulevard and Cummings Research Park, while Wall Triana Highway and Jeff Road feed US-72 and I-565 toward Madison and Redstone Arsenal. Daytime visits with a garage keypad or lockbox code let the house get cleaned while everyone is at work or at Sparkman, Harvest Elementary, and the other Madison County Schools campuses.',
  serviceAvailabilityNote:
    'Harvest (35749) appointments run Monday through Friday, 8:00 AM to 6:00 PM, with Saturday visits available by appointment. Closed Sundays.',
  mapEmbedUrl: 'https://maps.google.com/maps?q=Harvest,+AL&t=&z=12&ie=UTF8&iwloc=&output=embed',
  googleMapsUrl: 'https://www.google.com/maps/place/Harvest,+AL/',
  latitude: 34.8528,
  longitude: -86.7478,
  availableServiceIds: [
    'recurring-residential-cleaning',
    'deep-house-cleaning',
    'move-in-cleaning',
    'move-out-cleaning',
    'post-construction-cleaning',
  ],
  nearbyLocationIds: ['toney-al', 'madison-al', 'huntsville-al', 'athens-al'],
  heroImage: {
    src: '/images/team-living-room.jpg',
    webp: '/images/team-living-room.webp',
    webpMobile: '/images/team-living-room-640w.webp',
    alt: 'Mojo Cleaning specialists tidying an open-concept living room in a Harvest, AL home',
    width: 1280,
    height: 714,
    caption: 'Scheduled house cleaning for Harvest families across the 35749 ZIP code.',
  },
  secondaryImage: {
    src: '/images/team-pendant-care.jpg',
    webp: '/images/team-pendant-care.webp',
    webpMobile: '/images/team-pendant-care-640w.webp',
    alt: 'Specialist dusting a pendant light above a kitchen island in a Harvest, AL house',
    width: 960,
    height: 1280,
    caption: 'Light fixtures, island tops, and trim detailed during Harvest visits.',
  },
  homepageContent: {
    heroEyebrow: 'Harvest, Alabama (35749) • Insured Residential Cleaning',
    heroHeadline: 'House Cleaning & Maid Services in Harvest, Alabama',
    heroSubheadline:
      'From acreage homes off Highway 53 to new construction near Jeff Road and Nick Davis Road, Mojo Cleaning brings checklist-driven recurring visits, 47-point deep cleans, and move-in/move-out turnovers to Harvest. Request a room-by-room quote in minutes.',
    heroSupportingNote:
      'Mojo Cleaning LLC, headquartered in Huntsville: insured, bonded, background-checked specialists, all supplies included, and a 48-Hour Happiness Guarantee on every visit.',
    valuePropHeading: 'What Harvest Households Get From Every Visit',
    valuePropLead:
      'Big lots, busy commutes, and kids in Madison County Schools leave little time for scrubbing showers. Our teams take the chore list off your weekend and leave a written standard behind.',
    valuePropPillars: [
      {
        title: 'Routes Planned for 35749',
        description:
          'We group Harvest appointments along Highway 53, Jeff Road, and Wall Triana Highway so arrival windows stay predictable even on the far side of the ZIP code.',
        metricOrBadge: 'Harvest 35749',
      },
      {
        title: 'Checklists You Can Customize',
        description:
          'Recurring visits follow 37 points, deep cleans 47, and move-in/move-out cleans 56. Skip the unused guest room or add focus to the mudroom; the list is yours to adjust.',
        metricOrBadge: '37 / 47 / 56 Points',
      },
      {
        title: 'Built for Clay, Pollen & Pets',
        description:
          'HEPA vacuums and color-coded microfiber handle tracked-in red clay and spring pollen, with non-toxic, eco-friendly products available for homes with pets or little ones.',
        metricOrBadge: 'HEPA + Eco Options',
      },
    ],
    aboutPreviewHeading: 'A Cleaning Standard That Travels Up Highway 53',
    aboutPreviewParagraphs: [
      'Mojo Cleaning is a service-area business: we have no storefront in Harvest or anywhere else. Teams, usually two specialists, drive out from Huntsville to your door, bring their own equipment, and work from the same written checklist every time.',
      'Some Harvest clients want a weekly reset for a busy family home; others book a single deep clean before hosting relatives or listing a house. Either way, you see exactly which tasks are covered before the team arrives.',
    ],
    aboutDistinctiveNote:
      'Spot something missed? Tell us within 48 hours and the team comes back to Harvest to re-clean it at no charge.',
    serviceSectionHeading: 'Cleaning Services Offered in Harvest',
    serviceSectionIntro:
      'All five Mojo Cleaning services are available to homes in the 35749 ZIP code, from routine upkeep to post-build dust removal.',
    checklistPreviewHeading: 'Browse the Room-by-Room Checklists Used in Harvest Homes',
    checklistPreviewLead:
      'Compare the 37-task recurring visit, the 47-task deep clean, and the 56-task move-in/move-out standard before you book.',
    reviewsSectionHeading: 'How We Stand Behind Harvest Appointments',
    reviewsSectionNote:
      'Every Harvest clean is covered by the 48-Hour Happiness Guarantee: report a missed checklist item and we return to fix it free.',
    faqSectionHeading: 'Harvest Cleaning Questions & Answers',
    quoteSectionHeading: 'Get a Harvest House Cleaning Quote',
    quoteSectionLead:
      'Tell us about your Harvest home (square footage, bedrooms, pets, and the service you want) and we will reply with a tailored quote.',
  },
  aboutContent: {
    heroEyebrow: 'About Mojo Cleaning • Serving Harvest, Alabama (35749)',
    heroHeadline: 'About Our House Cleaning Teams Serving Harvest, Alabama',
    heroLead:
      'How Mojo Cleaning LLC brings insured specialists, supplied equipment, and written checklists to homes across Harvest and northwest Madison County.',
    philosophyHeading: 'Room-by-Room Consistency for a Growing Community',
    philosophyParagraphs: [
      'Harvest has changed fast. Pastures along Jeff Road and Old Railroad Bed Road (a road named for the rail line that once ran from Fayetteville, Tennessee, through Harvest until it was abandoned in 1929) now hold neighborhoods of new homes, while long-time residents still live on wide lots off Harvest Road and Highway 53. Both kinds of households tell us the same thing: they want a clean that looks the same every visit.',
      'That is why every Mojo Cleaning visit is anchored to a documented checklist. Our insured, bonded, background-checked specialists arrive with professional products, HEPA vacuums, and color-coded microfiber, then work through the house room by room instead of making a quick pass over whatever is visible.',
    ],
    localCommitmentHeading: 'Scheduling Around Harvest Commutes and School Days',
    localCommitmentParagraphs: [
      'With so many Harvest residents heading to Research Park, Redstone Arsenal, or offices in Madison and Huntsville each morning, most of our visits happen while the house is empty. Share a keypad, smart-lock, or lockbox code when booking and the team will lock up behind themselves.',
      'Choose weekly, bi-weekly, or monthly upkeep with no long-term contract, or book a one-time deep, move-in, move-out, or post-construction clean. Every option carries the same 48-Hour Happiness Guarantee.',
    ],
    standardsList: [
      {
        title: 'Full 35749 Coverage',
        detail: 'Highway 53, Harvest Road, Jeff Road, Nick Davis Road, Wall Triana Highway, and the rural roads in between.',
      },
      {
        title: 'Documented Checklists',
        detail: '37, 47, or 56 tasks depending on the service, each customizable to your floor plan.',
      },
      {
        title: 'Vetted, Insured Specialists',
        detail: 'Background-checked, insured, and bonded team members, usually working in pairs.',
      },
      {
        title: '48-Hour Happiness Guarantee',
        detail: 'Report a missed checklist item within 48 hours and we return to re-clean it free.',
      },
    ],
    serviceAreaClarification:
      'Mojo Cleaning LLC is headquartered in Huntsville and operates as a service-area business. We do not have an office, storefront, or crew base in Harvest; our teams travel to homes throughout the 35749 ZIP code with all supplies included.',
  },
  faqs: [
    {
      id: 'faq-loc-hrv-1',
      question: 'My mailing address says Harvest but I live outside the census boundary. Do you still come out?',
      answer:
        'Yes. We schedule by ZIP code, not by the CDP line, so homes anywhere in 35749 (including addresses along Capshaw Road, Old Railroad Bed Road, and the northern stretch of Highway 53) are on our Harvest routes.',
      category: 'location',
      locationId: 'harvest-al',
      publicationStatus: 'published',
    },
    {
      id: 'faq-loc-hrv-2',
      question: 'Can you clean a larger Harvest home on acreage, including a bonus room or finished basement?',
      answer:
        'Absolutely. Tell us the square footage and any extra spaces like a bonus room over the garage, sunroom, or finished basement when you request a quote. We plan crew size and time on site around the real layout of your house.',
      category: 'location',
      locationId: 'harvest-al',
      publicationStatus: 'published',
    },
    {
      id: 'faq-loc-hrv-3',
      question: 'Do I need to be home while the team cleans my Harvest house?',
      answer:
        'No. Many Harvest clients are at work in Research Park or on Redstone Arsenal during their visit. Share a garage keypad, smart-lock, or lockbox code in your booking notes; we keep it confidential and secure the home when we leave.',
      category: 'location',
      locationId: 'harvest-al',
      publicationStatus: 'published',
    },
    {
      id: 'faq-loc-hrv-4',
      question: 'Is Saturday cleaning available in Harvest?',
      answer:
        'Our standard hours are Monday through Friday, 8:00 AM to 6:00 PM. Saturday visits can be arranged by appointment, so mention it in your quote request and we will check route availability for 35749.',
      category: 'location',
      locationId: 'harvest-al',
      publicationStatus: 'published',
    },
  ],
  seo: {
    title: 'Harvest, AL House Cleaning & Maid Service | Mojo Cleaning',
    metaDescription:
      'House cleaning in Harvest, AL 35749: insured two-person teams, all supplies included, 37- to 56-point checklists, and a 48-Hour Happiness Guarantee.',
    canonicalPath: '/harvest-al/',
    primaryIntent: 'Hire an insured house cleaning or maid service in Harvest, AL',
    primaryQuery: 'house cleaning harvest al',
    secondaryQueries: [
      'cleaning services harvest al',
      'maid service harvest al',
      'house cleaners harvest al',
      'deep cleaning harvest al',
      'move out cleaning harvest al',
      'home cleaning service 35749',
      'residential cleaning harvest alabama',
    ],
  },
  publicationStatus: 'published',
};

export const HARVEST_AL_SERVICE_LOCATIONS: LocationServiceEntity[] = [
  // ---------------------------------------------------------------------------
  // Recurring Residential Cleaning — Harvest
  // ---------------------------------------------------------------------------
  {
    id: 'harvest-al__recurring-residential-cleaning',
    serviceId: 'recurring-residential-cleaning',
    locationId: 'harvest-al',
    urlPath: '/harvest-al/services/recurring-residential-cleaning/',
    isAvailable: true,
    publicationStatus: 'published',
    headline: 'Recurring House Cleaning in Harvest, Alabama',
    subheadline:
      'Weekly, bi-weekly, or monthly upkeep for Harvest households in ZIP 35749, with a 37-point checklist and no long-term contract.',
    introParagraphs: [
      'Between the drive down Highway 53 or Jeff Road, ball practice, and the yard work that comes with a bigger lot, weekends in Harvest fill up quickly. A standing cleaning appointment means the bathrooms, kitchen, and floors are handled before Friday evening ever arrives.',
      'On each recurring visit, a two-specialist Mojo Cleaning team works through our 37-point maintenance checklist: counters and appliance fronts wiped, sinks, tubs, showers, and toilets sanitized, furniture and ceiling fans dusted, and every floor vacuumed with HEPA filtration and mopped. You pick the rhythm, weekly, every other week, or monthly, and can change or pause it without a contract.',
    ],
    localCustomerGuidance:
      'Bi-weekly is the most practical starting point for many Harvest families with kids and pets; weekly suits homes with heavy foot traffic from long gravel or clay driveways, and monthly works for smaller households that mostly need the bathrooms and floors reset.',
    neighborhoodSpotlight: [
      'Subdivisions off Jeff Road near the Sparkman campuses (35749)',
      'Nick Davis Road & Wall Triana Highway homes (35749)',
      'Acreage properties along Harvest Road & Highway 53 (35749)',
    ],
    whyLocalHomeownersChoose: [
      {
        title: 'Same Checklist, Every Visit',
        detail:
          'The 37-point list keeps results consistent whether your team is cleaning a Harvest ranch or a two-story new build.',
      },
      {
        title: 'Flexible, Contract-Free Scheduling',
        detail:
          'Shift from weekly to bi-weekly around summer break or holidays without penalty.',
      },
      {
        title: 'Pet- and Kid-Friendly Products',
        detail:
          'Request eco-friendly, non-toxic products and we bring them; all supplies are always included.',
      },
    ],
    includedSummary: [
      '37 maintenance tasks spanning kitchen, bathrooms, bedrooms, and living spaces',
      'Sanitized sinks, tubs, showers, toilets, counters, and appliance exteriors',
      'Dusted fans, sills, and furniture plus HEPA vacuuming and mopping of all floors',
    ],
    localSchedulingNote:
      'Recurring Harvest visits are routed Monday through Friday; Saturday slots are limited and booked by appointment.',
    image: {
      src: '/images/team-living-room.jpg',
      webp: '/images/team-living-room.webp',
      webpMobile: '/images/team-living-room-640w.webp',
      alt: 'Two Mojo Cleaning specialists on a bi-weekly visit to a family living room in Harvest, AL',
      width: 1280,
      height: 714,
      caption: 'Standing weekly, bi-weekly, and monthly visits for Harvest homes.',
    },
    faqs: [
      {
        id: 'faq-sl-hrv-rec-1',
        question: 'Will the same checklist be used each time you clean my Harvest home?',
        answer:
          'Yes. Every recurring visit follows the 37-point maintenance checklist, adjusted to the preferences saved on your account, so you know exactly what gets done whether it is your first visit or your fiftieth.',
        category: 'service_location',
        serviceId: 'recurring-residential-cleaning',
        locationId: 'harvest-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-hrv-rec-2',
        question: 'Can I pause recurring cleaning in Harvest over summer or the holidays?',
        answer:
          'You can. There are no long-term contracts, so you can pause, skip a visit, or switch between weekly, bi-weekly, and monthly service by letting us know ahead of your next appointment.',
        category: 'service_location',
        serviceId: 'recurring-residential-cleaning',
        locationId: 'harvest-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-hrv-rec-3',
        question: 'Should I start Harvest recurring service with a deep clean?',
        answer:
          'If your home has not been professionally cleaned in a while, a 47-point deep clean first gets baseboards, door frames, and grout to a level that recurring visits can then maintain. It is optional, and we will recommend it only if your home needs it.',
        category: 'service_location',
        serviceId: 'recurring-residential-cleaning',
        locationId: 'harvest-al',
        publicationStatus: 'published',
      },
    ],
    seo: {
      title: 'Recurring House Cleaning in Harvest, AL | Mojo Cleaning',
      metaDescription:
        'Weekly, bi-weekly, or monthly house cleaning in Harvest, AL 35749. 37-point checklist, supplies included, no contracts, 48-Hour Happiness Guarantee.',
      canonicalPath: '/harvest-al/services/recurring-residential-cleaning/',
      primaryIntent: 'Book weekly or bi-weekly recurring house cleaning in Harvest, AL',
      primaryQuery: 'recurring house cleaning harvest al',
      secondaryQueries: [
        'weekly house cleaning harvest al',
        'biweekly maid service harvest al',
        'monthly cleaning service harvest al',
        'regular house cleaners 35749',
      ],
    },
  },
  // ---------------------------------------------------------------------------
  // Deep House Cleaning — Harvest
  // ---------------------------------------------------------------------------
  {
    id: 'harvest-al__deep-house-cleaning',
    serviceId: 'deep-house-cleaning',
    locationId: 'harvest-al',
    urlPath: '/harvest-al/services/deep-house-cleaning/',
    isAvailable: true,
    publicationStatus: 'published',
    headline: 'Deep House Cleaning in Harvest, Alabama',
    subheadline:
      'A 47-point top-to-bottom reset for Harvest homes, adding baseboards, door frames, cabinet fronts, fans, and grout to the full recurring list.',
    introParagraphs: [
      'Spring in northwest Madison County brings a yellow film of pollen, and a wet winter means red clay ground into entryway grout and along baseboards. When a quick tidy no longer makes the house feel clean, a Mojo Cleaning deep clean takes it back to a true baseline.',
      'Our 47-point Deep House Cleaning covers all 37 recurring tasks and then goes further: baseboards and interior doors hand-wiped, door frames and switch plates detailed, kitchen and bathroom cabinet exteriors cleaned, ceiling fan blades dusted, and tile grout scrubbed. The team brings HEPA vacuums, color-coded microfiber, and every product needed, so you do not have to set anything out.',
    ],
    localCustomerGuidance:
      'Harvest homeowners usually book a deep clean after pollen season, before hosting family for the holidays, ahead of a listing photo shoot, or as the first visit before recurring service begins. Picking up toys and clutter beforehand lets the team spend its time on surfaces.',
    neighborhoodSpotlight: [
      'Established brick homes along Harvest Road (35749)',
      'Newer two-story plans near Nick Davis Road (35749)',
      'Country properties along the Highway 53 corridor (35749)',
    ],
    whyLocalHomeownersChoose: [
      {
        title: 'Detail Work Recurring Visits Skip',
        detail:
          'Baseboards, door frames, switch plates, cabinet exteriors, fan blades, and grout all get hands-on attention.',
      },
      {
        title: 'HEPA Filtration for Pollen Season',
        detail:
          'HEPA vacuums capture the fine dust and pollen that settles on Harvest floors and upholstery each spring.',
      },
      {
        title: 'Re-Clean Promise',
        detail:
          'If a deep-clean checklist item is missed, report it within 48 hours and the team returns free.',
      },
    ],
    includedSummary: [
      'Everything in the 37-point recurring checklist',
      'Hand-wiped baseboards, interior doors, door frames, and switch plates',
      'Cabinet exteriors, ceiling fan blades, and scrubbed tile grout in kitchens and baths',
    ],
    localSchedulingNote:
      'One-time deep cleans in 35749 are scheduled on weekdays, with Saturday openings by appointment when routes allow.',
    image: {
      src: '/images/team-pendant-care.jpg',
      webp: '/images/team-pendant-care.webp',
      webpMobile: '/images/team-pendant-care-640w.webp',
      alt: 'Mojo Cleaning specialist detailing a pendant light during a deep clean in Harvest, AL',
      width: 1280,
      height: 714,
      caption: '47-point deep cleaning for homes across Harvest, AL.',
    },
    faqs: [
      {
        id: 'faq-sl-hrv-deep-1',
        question: 'Can a deep clean get red clay out of the grout in my Harvest entryway and laundry room?',
        answer:
          'Tile grout scrubbing is part of the 47-point deep clean, and entryways, mudrooms, and laundry rooms are where we focus it most in Harvest homes. Heavily stained or sealed grout may need restoration beyond cleaning, and we will tell you honestly if that is the case.',
        category: 'service_location',
        serviceId: 'deep-house-cleaning',
        locationId: 'harvest-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-hrv-deep-2',
        question: 'What does the Harvest deep clean add compared with a standard recurring visit?',
        answer:
          'Ten additional detail tasks: baseboards, interior doors and frames, kitchen and bath cabinet exteriors, switch plates, ceiling fans, and grout, on top of all 37 recurring tasks.',
        category: 'service_location',
        serviceId: 'deep-house-cleaning',
        locationId: 'harvest-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-hrv-deep-3',
        question: 'Can I book a single deep clean in Harvest without committing to ongoing service?',
        answer:
          'Yes. Deep cleans can be booked as a one-time appointment. If you like the result, you can follow up with weekly, bi-weekly, or monthly recurring care, but there is no obligation.',
        category: 'service_location',
        serviceId: 'deep-house-cleaning',
        locationId: 'harvest-al',
        publicationStatus: 'published',
      },
    ],
    seo: {
      title: 'Deep House Cleaning in Harvest, AL | Mojo Cleaning',
      metaDescription:
        '47-point deep house cleaning in Harvest, AL 35749: baseboards, door frames, cabinet fronts, fans & grout. Insured teams, 48-Hour Happiness Guarantee.',
      canonicalPath: '/harvest-al/services/deep-house-cleaning/',
      primaryIntent: 'Book a one-time or seasonal deep house cleaning in Harvest, AL',
      primaryQuery: 'deep house cleaning harvest al',
      secondaryQueries: [
        'deep cleaning harvest al',
        'deep cleaning service 35749',
        'one time house cleaning harvest al',
        'spring cleaning service harvest alabama',
      ],
    },
  },
  // ---------------------------------------------------------------------------
  // Move-In Cleaning — Harvest
  // ---------------------------------------------------------------------------
  {
    id: 'harvest-al__move-in-cleaning',
    serviceId: 'move-in-cleaning',
    locationId: 'harvest-al',
    urlPath: '/harvest-al/services/move-in-cleaning/',
    isAvailable: true,
    publicationStatus: 'published',
    headline: 'Move-In Cleaning in Harvest, Alabama',
    subheadline:
      'A 56-point empty-home clean for buyers and renters moving into Harvest (35749): inside cabinets, drawers, closets, pantry, oven, fridge, and blinds.',
    introParagraphs: [
      'Plenty of people relocating to Huntsville for work on Redstone Arsenal or in Research Park end up house-hunting in Harvest, drawn by newer neighborhoods and roomier lots. Whether you just closed on a resale home off Harvest Road or picked up keys to a rental near Jeff Road, the previous occupant’s crumbs and dust are still in the cabinets.',
      'Mojo Cleaning’s 56-point Move-In Cleaning is built for an empty house. Specialists wipe inside every kitchen cabinet, drawer, and pantry shelf, clean the oven and refrigerator inside and out, detail bathroom vanities and bedroom closets, wet-wipe window blinds, and finish baseboards and floors so you can unpack straight onto clean shelves.',
    ],
    localCustomerGuidance:
      'Schedule the Harvest move-in clean for the gap between closing or lease signing and the moving truck. Make sure power and water are on, and leave the garage or lockbox code if you are still driving in from out of state.',
    neighborhoodSpotlight: [
      'Resale homes along Harvest Road & Capshaw Road (35749)',
      'Rentals and newer homes near Jeff Road (35749)',
      'Properties off Old Railroad Bed Road (35749)',
    ],
    whyLocalHomeownersChoose: [
      {
        title: 'Inside Every Storage Space',
        detail:
          'Cabinets, drawers, pantry shelves, vanities, and closets are wiped out before your boxes arrive.',
      },
      {
        title: 'Appliances Cleaned Inside',
        detail:
          'Oven and refrigerator interiors are part of the 56-point standard, not an extra.',
      },
      {
        title: 'Remote-Friendly Access',
        detail:
          'Relocating from out of town? Share lockbox or smart-lock details and we secure the house when finished.',
      },
    ],
    includedSummary: [
      'Inside all kitchen cabinets, drawers, and pantry shelves, plus oven and fridge interiors',
      'Bathroom vanities, showers, tubs, toilets, and mirrors fully sanitized',
      'Closet shelving, wet-wiped blinds, baseboards, doors, and every floor',
    ],
    localSchedulingNote:
      'Move-in cleans across 35749 are booked on weekdays; reach out several days before closing to secure a time before your movers.',
    image: {
      src: '/images/team-cabinet-detail.jpg',
      webp: '/images/team-cabinet-detail.webp',
      webpMobile: '/images/team-cabinet-detail-640w.webp',
      alt: 'Specialist wiping inside kitchen cabinets before move-in day at a Harvest, AL home',
      width: 1280,
      height: 714,
      caption: '56-point move-in cleaning for new Harvest homeowners and renters.',
    },
    faqs: [
      {
        id: 'faq-sl-hrv-movein-1',
        question: 'We are relocating to Harvest for a job on Redstone Arsenal. Can the move-in clean happen before we arrive?',
        answer:
          'Yes. Send us lockbox, smart-lock, or keypad instructions when you book, and the team will complete the 56-point clean and lock up. We can send a completion note so you know the house is ready.',
        category: 'service_location',
        serviceId: 'move-in-cleaning',
        locationId: 'harvest-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-hrv-movein-2',
        question: 'Is a move-in clean worth it for a Harvest resale home that looks clean already?',
        answer:
          'Homes often look fine at a showing, but the insides of cabinets, drawers, the oven, and the fridge are rarely cleaned for a sale. A move-in clean sanitizes those spaces before your dishes and food go in.',
        category: 'service_location',
        serviceId: 'move-in-cleaning',
        locationId: 'harvest-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-hrv-movein-3',
        question: 'Do utilities need to be on for a move-in clean in Harvest?',
        answer:
          'Yes. Please have electricity and water connected so the team can run HEPA vacuums, use hot water, and see clearly inside closets and cabinets.',
        category: 'service_location',
        serviceId: 'move-in-cleaning',
        locationId: 'harvest-al',
        publicationStatus: 'published',
      },
    ],
    seo: {
      title: 'Move-In Cleaning in Harvest, AL | Mojo Cleaning',
      metaDescription:
        '56-point move-in cleaning in Harvest, AL 35749. Inside cabinets, drawers, closets, oven & fridge cleaned before you unpack. Insured, all supplies included.',
      canonicalPath: '/harvest-al/services/move-in-cleaning/',
      primaryIntent: 'Book a move-in house cleaning before moving into a Harvest, AL home',
      primaryQuery: 'move in cleaning harvest al',
      secondaryQueries: [
        'move in house cleaning harvest al',
        'new home cleaning harvest al',
        'empty house cleaning 35749',
      ],
    },
  },
  // ---------------------------------------------------------------------------
  // Move-Out Cleaning — Harvest
  // ---------------------------------------------------------------------------
  {
    id: 'harvest-al__move-out-cleaning',
    serviceId: 'move-out-cleaning',
    locationId: 'harvest-al',
    urlPath: '/harvest-al/services/move-out-cleaning/',
    isAvailable: true,
    publicationStatus: 'published',
    headline: 'Move-Out Cleaning in Harvest, Alabama',
    subheadline:
      'A 56-point turnover clean for Harvest tenants, sellers, and landlords in 35749, finished with an itemized receipt.',
    introParagraphs: [
      'Moving out of a Harvest rental or handing a sold house to its new owners means one last job after the truck pulls away. Cleaning a vacant home properly, from the inside of the oven to the top of the closet shelves, takes a full day most people simply do not have during a move.',
      'Our 56-point Move-Out Cleaning handles that turnover. The team cleans inside and outside all cabinets and drawers, the pantry, bathroom vanities, the oven, and the refrigerator, wet-wipes blinds, hand-details baseboards and doors, and mops every floor. You receive an itemized receipt listing the work completed, which you can pass along to a landlord or property manager. Final deposit decisions always rest with the landlord.',
    ],
    localCustomerGuidance:
      'Book the Harvest move-out clean after the last furniture and boxes leave, and keep utilities active through the appointment. Landlords and property managers turning over a 35749 rental between tenants can schedule directly.',
    neighborhoodSpotlight: [
      'Single-family rentals near Wall Triana Highway (35749)',
      'Home sales along Nick Davis Road & Jeff Road (35749)',
      'Rural properties off Highway 53 changing hands (35749)',
    ],
    whyLocalHomeownersChoose: [
      {
        title: 'Itemized Receipt',
        detail:
          'A written record of the 56-point clean that tenants and owners can share with landlords or property managers.',
      },
      {
        title: 'Walk-Through Focus Areas',
        detail:
          'Oven, fridge, cabinet interiors, blinds, and baseboards are the spots inspections usually check first.',
      },
      {
        title: '48-Hour Re-Clean',
        detail:
          'If a checklist item is flagged within 48 hours, we return to the Harvest property and re-clean it free.',
      },
    ],
    includedSummary: [
      'All 56 checklist points across kitchen, bathrooms, closets, and living areas',
      'Inside oven, refrigerator, cabinets, drawers, pantry, and vanities',
      'Wet-wiped blinds, hand-wiped baseboards and doors, and full floor care',
    ],
    localSchedulingNote:
      'Harvest move-out cleans run Monday to Friday, with Saturday turnovers available by appointment for tight lease deadlines.',
    image: {
      src: '/images/team-cabinet-detail.jpg',
      webp: '/images/team-cabinet-detail.webp',
      webpMobile: '/images/team-cabinet-detail-640w.webp',
      alt: 'Mojo Cleaning specialist cleaning base cabinets in an empty Harvest, AL home at move-out',
      width: 960,
      height: 1280,
      caption: '56-point move-out turnover cleaning in Harvest, AL.',
    },
    faqs: [
      {
        id: 'faq-sl-hrv-moveout-1',
        question: 'Will the itemized receipt from my Harvest move-out clean guarantee my deposit back?',
        answer:
          'No cleaning company can promise that, because deposit decisions belong to your landlord. The receipt documents that a professional 56-point turnover clean was completed, including the oven, fridge, and cabinet interiors, which you can share as part of your move-out records.',
        category: 'service_location',
        serviceId: 'move-out-cleaning',
        locationId: 'harvest-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-hrv-moveout-2',
        question: 'I manage a rental in Harvest. Can you clean it between tenants while I am away?',
        answer:
          'Yes. Property managers and owners can book directly, provide lockbox access, and receive the itemized receipt by email once the turnover is done.',
        category: 'service_location',
        serviceId: 'move-out-cleaning',
        locationId: 'harvest-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-hrv-moveout-3',
        question: 'What if the new owner or landlord notices something after my Harvest move-out clean?',
        answer:
          'Contact us within 48 hours of the appointment. Under our Happiness Guarantee, the team returns to re-clean any missed checklist item at no charge.',
        category: 'service_location',
        serviceId: 'move-out-cleaning',
        locationId: 'harvest-al',
        publicationStatus: 'published',
      },
    ],
    seo: {
      title: 'Move-Out Cleaning in Harvest, AL | Mojo Cleaning',
      metaDescription:
        'Move-out cleaning in Harvest, AL 35749 for tenants, sellers & landlords. 56-point turnover, inside oven, fridge & cabinets, plus an itemized receipt.',
      canonicalPath: '/harvest-al/services/move-out-cleaning/',
      primaryIntent: 'Book a move-out or rental turnover cleaning in Harvest, AL',
      primaryQuery: 'move out cleaning harvest al',
      secondaryQueries: [
        'move out house cleaning harvest al',
        'rental turnover cleaning harvest al',
        'end of lease cleaning 35749',
        'landlord cleaning service harvest alabama',
      ],
    },
  },
  // ---------------------------------------------------------------------------
  // Post-Construction Cleaning — Harvest
  // ---------------------------------------------------------------------------
  {
    id: 'harvest-al__post-construction-cleaning',
    serviceId: 'post-construction-cleaning',
    locationId: 'harvest-al',
    urlPath: '/harvest-al/services/post-construction-cleaning/',
    isAvailable: true,
    publicationStatus: 'published',
    headline: 'Post-Construction Cleaning in Harvest, Alabama',
    subheadline:
      'Multi-pass HEPA removal of drywall and sawdust for new builds and remodels across Harvest and the 35749 ZIP code.',
    introParagraphs: [
      'New construction has reshaped Harvest, especially around Jeff Road, Nick Davis Road, and Old Railroad Bed Road, where Madison County has been widening Jeff Road to keep up with the traffic from new neighborhoods. Builders hand over keys after a construction clean, but fine drywall powder still drifts out of vents and settles on fresh trim for weeks.',
      'Mojo Cleaning’s Post-Construction Cleaning uses a multi-pass approach: HEPA vacuuming from ceilings and vents down to floors, then microfiber detailing of light fixtures, cabinets inside and out, window sills, baseboards, and hard flooring. The same process works for a kitchen or bathroom remodel in an older Harvest home, where sawdust tends to travel well beyond the work area.',
    ],
    localCustomerGuidance:
      'Book after contractors have finished sanding, painting, and grouting and removed large debris. A post-construction clean is a good step between the builder’s final walk-through and move-in day.',
    neighborhoodSpotlight: [
      'New-build neighborhoods along Jeff Road (35749)',
      'Recently built homes near Old Railroad Bed Road (35749)',
      'Remodels in older homes off Harvest Road (35749)',
    ],
    whyLocalHomeownersChoose: [
      {
        title: 'Repeated HEPA Passes',
        detail:
          'Fine sheetrock dust is pulled from vents, cabinet hinges, drawer tracks, and floor seams over multiple passes.',
      },
      {
        title: 'Care for New Finishes',
        detail:
          'Non-abrasive microfiber protects new counters, glass, fixtures, and hardware while removing residue.',
      },
      {
        title: 'Move-In Ready Result',
        detail:
          'Dust removal is paired with kitchen and bathroom sanitizing so the house is ready for furniture.',
      },
    ],
    includedSummary: [
      'HEPA vacuuming from ceilings, vents, and fans down to baseboards and floors',
      'Cabinets, drawers, vanities, and closet shelves cleaned inside and out',
      'Fixture, sill, glass, and multi-pass floor detailing to lift settled dust',
    ],
    localSchedulingNote:
      'Post-construction visits in Harvest are scheduled once trades are finished; homeowners, builders, and agents can all request quotes.',
    image: {
      src: '/images/team-post-construction.jpg',
      webp: '/images/team-post-construction.webp',
      webpMobile: '/images/team-post-construction-640w.webp',
      alt: 'Mojo Cleaning team removing drywall dust from a newly built home in Harvest, AL',
      width: 1280,
      height: 714,
      caption: 'Post-build and remodel dust removal for Harvest, AL homes.',
    },
    faqs: [
      {
        id: 'faq-sl-hrv-post-1',
        question: 'Our builder already cleaned our new Harvest home. Why would we need post-construction cleaning?',
        answer:
          'Builder cleans typically clear debris and wipe obvious surfaces. Fine drywall dust keeps settling from vents, ledges, and cabinet interiors after that, and our multi-pass HEPA process is designed to remove it before you unpack.',
        category: 'service_location',
        serviceId: 'post-construction-cleaning',
        locationId: 'harvest-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-hrv-post-2',
        question: 'Can you clean up after a kitchen or bathroom remodel in an older Harvest home?',
        answer:
          'Yes. Remodel cleanups focus on the work zone and the rooms where dust traveled, including vents, trim, and nearby floors. Describe the project in your quote request and we will scope it accordingly.',
        category: 'service_location',
        serviceId: 'post-construction-cleaning',
        locationId: 'harvest-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-hrv-post-3',
        question: 'When should I schedule post-construction cleaning on a Harvest build?',
        answer:
          'After painting, sanding, flooring, and grouting are complete and the large debris has been hauled off. Scheduling too early means new dust from final punch-list work can resettle.',
        category: 'service_location',
        serviceId: 'post-construction-cleaning',
        locationId: 'harvest-al',
        publicationStatus: 'published',
      },
    ],
    seo: {
      title: 'Post-Construction Cleaning in Harvest, AL | Mojo Cleaning',
      metaDescription:
        'Post-construction cleaning in Harvest, AL 35749 for new builds & remodels. Multi-pass HEPA drywall dust removal, cabinets inside & out, 48-hour guarantee.',
      canonicalPath: '/harvest-al/services/post-construction-cleaning/',
      primaryIntent: 'Book post-construction or new-build cleaning in Harvest, AL',
      primaryQuery: 'post construction cleaning harvest al',
      secondaryQueries: [
        'new construction cleaning harvest al',
        'after remodel cleaning harvest al',
        'builder clean 35749',
      ],
    },
  },
];
