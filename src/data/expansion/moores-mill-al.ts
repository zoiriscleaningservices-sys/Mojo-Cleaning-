import type { LocationEntity, LocationServiceEntity } from '../entities';

/**
 * MOORES MILL, AL — Census-designated place in northern Madison County.
 * Bordered by Meridianville to the west and the City of Huntsville to the south.
 * Mailing addresses mostly use Huntsville 35811; western stretches of Moores Mill
 * Road carry Meridianville 35759 addresses. No office or crew is based here.
 */

export const MOORES_MILL_AL_LOCATION: LocationEntity = {
  id: 'moores-mill-al',
  slug: 'moores-mill-al',
  urlPath: '/moores-mill-al/',
  name: 'Moores Mill, AL',
  fullStateName: 'Moores Mill, Alabama',
  city: 'Moores Mill',
  state: 'Alabama',
  stateAbbr: 'AL',
  county: 'Madison County',
  regionLabel: 'North Madison County • Moores Mill Road, Winchester Road & Naugher Road (35811, 35759)',
  isPrimaryHub: false,
  verifiedServiceArea: true,
  zipCodes: ['35811', '35759'],
  neighborhoods: [
    'Moores Mill Road Corridor (35811)',
    'Winchester Road & Buckhorn High Area',
    'Naugher Road & Meridianville Edge (35759)',
    'Homer Nance Road & Mt. Carmel Elementary Area (35811)',
  ],
  directoryCardSummary:
    'House cleaning for unincorporated Moores Mill north of Huntsville (35811, 35759): standing maid service, 47-point deep cleans, 56-point move-in/move-out cleans, and new-construction dust removal.',
  shortSummary:
    'Recurring maid service, deep cleans, move-in/move-out turnovers, and post-construction cleanup for Moores Mill homes in 35811 and 35759.',
  localIntroduction: [
    'Moores Mill is an unincorporated, census-designated community in northern Madison County, tucked between Meridianville to the west and the Huntsville city limits to the south. Most homes here carry Huntsville 35811 mailing addresses, while some along the western end of Moores Mill Road use Meridianville’s 35759.',
    'Life in Moores Mill moves along a handful of familiar roads: Moores Mill Road, Winchester Road, and Naugher Road. Older homes on roomy lots share the area with newer subdivisions, and Mojo Cleaning sends insured two-specialist teams up from our Huntsville headquarters to keep those houses on track, bringing every vacuum, cloth, and product with them.',
  ],
  localHousingContext:
    'Housing around Moores Mill ranges from established single-family homes on larger lots and acreage to mid-sized subdivisions and new construction. Larger yards and gravel or long driveways mean more tracked-in dirt and pollen at entryways, mudrooms, and back doors.',
  commuteAndLifestyleContext:
    'Residents typically head south on Winchester Road or west toward the Parkway to reach downtown Huntsville, Research Park, and Redstone Arsenal, so daytime visits while the house is empty, using a keypad or lockbox, tend to work best.',
  serviceAvailabilityNote:
    'Moores Mill (35811, 35759) visits are available Monday through Friday, 8:00 AM – 6:00 PM, plus Saturdays by appointment. Teams come from our Huntsville headquarters; we have no storefront in Moores Mill.',
  mapEmbedUrl:
    'https://maps.google.com/maps?q=Moores+Mill,+AL&t=&z=12&ie=UTF8&iwloc=&output=embed',
  googleMapsUrl: 'https://www.google.com/maps/place/Moores+Mill,+AL/',
  latitude: 34.8514,
  longitude: -86.5089,
  availableServiceIds: [
    'recurring-residential-cleaning',
    'deep-house-cleaning',
    'move-in-cleaning',
    'move-out-cleaning',
    'post-construction-cleaning',
  ],
  nearbyLocationIds: ['meridianville-al', 'huntsville-al', 'new-market-al'],
  heroImage: {
    src: '/images/team-pendant-care.jpg',
    webp: '/images/team-pendant-care.webp',
    webpMobile: '/images/team-pendant-care-640w.webp',
    alt: 'Mojo Cleaning specialist detailing a light fixture inside a Moores Mill, AL home',
    width: 1280,
    height: 714,
    caption: 'Checklist-based house cleaning for Moores Mill homes in 35811 and 35759.',
  },
  secondaryImage: {
    src: '/images/team-living-room.jpg',
    webp: '/images/team-living-room.webp',
    webpMobile: '/images/team-living-room-640w.webp',
    alt: 'Freshly cleaned family room in a house near Moores Mill Road, north of Huntsville',
    width: 960,
    height: 1280,
    caption: 'Living areas, entryways, and floors kept tidy for busy north Madison County households.',
  },
  homepageContent: {
    heroEyebrow: 'Moores Mill, Alabama (35811 & 35759) • North Madison County',
    heroHeadline: 'House Cleaning & Maid Service in Moores Mill, Alabama',
    heroSubheadline:
      'Whether you live off Moores Mill Road, near Winchester Road, or along Naugher Road, our insured teams handle the scrubbing so your evenings stay free. Explore recurring visits, deep cleans, and move-in/move-out service, then get a quote.',
    heroSupportingNote:
      'Mojo Cleaning LLC, based in Huntsville • Insured, bonded & background-checked • Every supply provided • 48-Hour Happiness Guarantee.',
    valuePropHeading: 'Why Moores Mill Families Hand Off the Cleaning',
    valuePropLead:
      'Bigger lots, longer drives into town, and busy school schedules leave little time for bathrooms and baseboards. Our crews follow a written plan so the house gets done right while you are away.',
    valuePropPillars: [
      {
        title: 'Entryway & Floor Focus',
        description:
          'Homes with big yards see more mud, grass clippings, and pollen at the door. We give mudrooms, back entries, and high-traffic floors extra attention.',
        metricOrBadge: 'Yard-to-Door Care',
      },
      {
        title: 'Clear, Customizable Checklists',
        description:
          'Choose the 37-point recurring list, the 47-point deep clean, or the 56-point empty-home clean, and tell us which rooms matter most.',
        metricOrBadge: '37 / 47 / 56 Points',
      },
      {
        title: 'Two-Specialist Teams',
        description:
          'Most visits are handled by a pair of trained specialists who split rooms, bring HEPA vacuums and color-coded microfiber, and finish efficiently.',
        metricOrBadge: 'Fully Equipped Crews',
      },
    ],
    aboutPreviewHeading: 'Reliable Home Care for North Madison County',
    aboutPreviewParagraphs: [
      'Mojo Cleaning is a Huntsville company built around one idea: walking into a clean house should feel like a deep breath. Every specialist is insured, bonded, background-checked, and trained on our room-by-room standards.',
      'Moores Mill households use us in different ways. Some want a standing bi-weekly visit to stay ahead of pet hair and school-week clutter, others book a single deep clean before family visits, and new-home buyers call us to clear out builder dust before the furniture arrives.',
    ],
    aboutDistinctiveNote:
      'If a checklist item is missed in your Moores Mill home, tell us within 48 hours and we return to re-clean it free.',
    serviceSectionHeading: 'Cleaning Services for Moores Mill Homes',
    serviceSectionIntro:
      'Moores Mill residents in 35811 and 35759 can book any of our five residential cleaning services.',
    checklistPreviewHeading: 'What Gets Cleaned on a Moores Mill Visit',
    checklistPreviewLead:
      'Browse the full task list for recurring (37), deep (47), and move-in/move-out (56) cleans so you know exactly what to expect.',
    reviewsSectionHeading: 'How We Stand Behind Every Moores Mill Clean',
    reviewsSectionNote:
      'Each visit is protected by our 48-Hour Happiness Guarantee, so a missed item never becomes your problem.',
    faqSectionHeading: 'Moores Mill Cleaning Questions',
    quoteSectionHeading: 'Request a Moores Mill House Cleaning Quote',
    quoteSectionLead:
      'Share your address, home size, and preferred service, and we will send a custom quote for your Moores Mill home.',
  },
  aboutContent: {
    heroEyebrow: 'About Mojo Cleaning • Moores Mill, Alabama',
    heroHeadline: 'About Mojo Cleaning in Moores Mill, Alabama',
    heroLead:
      'From our Huntsville headquarters, Mojo Cleaning LLC sends insured, background-checked specialists north to homes across Moores Mill’s 35811 and 35759 addresses.',
    philosophyHeading: 'Room for Space, Time for Family',
    philosophyParagraphs: [
      'People often choose Moores Mill for elbow room: a bigger yard, a quieter street, a little distance from city traffic. That space comes with more square footage to keep clean and more outdoor dirt finding its way inside.',
      'Our job is to give that time back. Crews show up with a defined checklist and their own supplies, work room by room, and leave the house ready for the evening rush without you lifting a mop.',
    ],
    localCommitmentHeading: 'Scheduling That Fits North Madison County',
    localCommitmentParagraphs: [
      'With many residents commuting into Huntsville, Research Park, or Redstone Arsenal, weekday windows with secure entry are the most popular option. Saturday appointments are also available on request.',
      'Every service, from a monthly recurring clean to a post-construction detail on a brand-new house, is backed by the same 48-Hour Happiness Guarantee.',
    ],
    standardsList: [
      {
        title: 'Serving 35811 & 35759',
        detail: 'Homes along Moores Mill Road, Winchester Road, Naugher Road, and nearby streets.',
      },
      {
        title: 'Defined Room-by-Room Scope',
        detail: 'Every service follows a written 37-, 47-, or 56-point checklist you can customize.',
      },
      {
        title: 'Insured & Background-Checked',
        detail: 'Specialists are vetted, insured, and bonded before they enter any home.',
      },
      {
        title: '48-Hour Happiness Guarantee',
        detail: 'Let us know about a missed item within 48 hours for a free re-clean.',
      },
    ],
    serviceAreaClarification:
      'Moores Mill is an unincorporated community in Madison County, and Mojo Cleaning LLC serves it as a service-area business headquartered in Huntsville. We have no office or crew based in Moores Mill; teams travel to your home with all equipment.',
  },
  faqs: [
    {
      id: 'faq-loc-mml-1',
      question: 'My address says Huntsville 35811. Is that the same as Moores Mill?',
      answer:
        'Often, yes. Moores Mill is an unincorporated census-designated place, so most homes there use Huntsville 35811 mailing addresses, and a few on the western end of Moores Mill Road use Meridianville 35759. We serve both.',
      category: 'location',
      locationId: 'moores-mill-al',
      publicationStatus: 'published',
    },
    {
      id: 'faq-loc-mml-2',
      question: 'Do you clean homes on larger lots or acreage outside the subdivisions in Moores Mill?',
      answer:
        'Yes. We clean the interior of homes on larger lots just as we do in subdivisions. Let us know about long driveways, gates, or pets on the property so the team can plan arrival and access.',
      category: 'location',
      locationId: 'moores-mill-al',
      publicationStatus: 'published',
    },
    {
      id: 'faq-loc-mml-3',
      question: 'Can you give mudrooms and back entries extra attention?',
      answer:
        'Absolutely. Checklists are customizable, so if muddy boots and pet paws come through a back door or garage entry, we can prioritize that floor and nearby baseboards on every visit.',
      category: 'location',
      locationId: 'moores-mill-al',
      publicationStatus: 'published',
    },
    {
      id: 'faq-loc-mml-4',
      question: 'Is there a Mojo Cleaning office in Moores Mill?',
      answer:
        'No. Mojo Cleaning is a service-area business headquartered in Huntsville. Our teams drive to Moores Mill homes with everything they need, and you can reach us at (256) 418-8199 or hello@mojocleaningservice.com.',
      category: 'location',
      locationId: 'moores-mill-al',
      publicationStatus: 'published',
    },
  ],
  seo: {
    title: 'Moores Mill, AL House Cleaning & Maid Service | Mojo',
    metaDescription:
      'Maid service & house cleaning in Moores Mill, AL (35811, 35759). Insured two-person teams, 37-point recurring checklist & a 48-hour re-clean guarantee.',
    canonicalPath: '/moores-mill-al/',
    primaryIntent: 'Hire a residential house cleaning service in Moores Mill, AL',
    primaryQuery: 'house cleaning moores mill al',
    secondaryQueries: [
      'cleaning services moores mill al',
      'maid service moores mill al',
      'house cleaners moores mill al',
      'deep cleaning moores mill al',
      'move out cleaning moores mill al',
      'house cleaning 35811',
      'home cleaning service north huntsville al',
    ],
  },
  publicationStatus: 'published',
};

export const MOORES_MILL_AL_SERVICE_LOCATIONS: LocationServiceEntity[] = [
  // ---------------------------------------------------------------------------
  // Recurring Residential Cleaning — Moores Mill
  // ---------------------------------------------------------------------------
  {
    id: 'moores-mill-al__recurring-residential-cleaning',
    serviceId: 'recurring-residential-cleaning',
    locationId: 'moores-mill-al',
    urlPath: '/moores-mill-al/services/recurring-residential-cleaning/',
    isAvailable: true,
    publicationStatus: 'published',
    headline: 'Recurring House Cleaning in Moores Mill, Alabama',
    subheadline:
      'Standing weekly, bi-weekly, or monthly maid service for Moores Mill homes in 35811 and 35759, no long-term commitment.',
    introParagraphs: [
      'When school drop-offs on Winchester Road and the drive into Huntsville eat up the weekday, chores pile up fast. A recurring cleaning plan puts a trained team in your Moores Mill home on a predictable rhythm so kitchens, bathrooms, and floors never fall too far behind.',
      'Every visit runs through our 37-point maintenance list. Counters, sinks, and appliance fronts are cleaned and sanitized; tubs, showers, toilets, and mirrors are scrubbed; furniture, ledges, and ceiling fans are dusted; and floors are HEPA-vacuumed and mopped, with extra time on entryways where yard dirt collects.',
    ],
    localCustomerGuidance:
      'Popular with families in the Buckhorn and Mt. Carmel school areas who juggle sports and activities, and with households that have dogs bringing in grass and mud from big backyards.',
    neighborhoodSpotlight: [
      'Homes Along Moores Mill Road (35811)',
      'Subdivisions Near Winchester Road',
      'Naugher Road & Meridianville-Edge Homes (35759)',
    ],
    whyLocalHomeownersChoose: [
      {
        title: 'Flexible, Contract-Free Plans',
        detail:
          'Switch between weekly, bi-weekly, and monthly, or pause during summer trips, with no long-term agreement.',
      },
      {
        title: 'Priority Rooms You Choose',
        detail:
          'Tell us to focus on the mudroom, the playroom, or the main bath, and the checklist adapts.',
      },
      {
        title: 'Backed by a 48-Hour Promise',
        detail:
          'Anything on the checklist missed? Report it within 48 hours and we return to fix it free.',
      },
    ],
    includedSummary: [
      '37 maintenance tasks covering kitchen, baths, bedrooms, and shared living areas',
      'Sanitized counters, sinks, appliance fronts, showers, tubs, and toilets',
      'Dusted fans, ledges, and furniture with HEPA vacuuming and mopping throughout',
    ],
    localSchedulingNote:
      'Weekday recurring openings in Moores Mill (35811, 35759), with Saturday visits by appointment.',
    image: {
      src: '/images/team-living-room.jpg',
      webp: '/images/team-living-room.webp',
      webpMobile: '/images/team-living-room-640w.webp',
      alt: 'Tidy living room in a Moores Mill, AL home maintained on a recurring cleaning schedule',
      width: 1280,
      height: 714,
      caption: 'Weekly, bi-weekly, and monthly maid service in Moores Mill.',
    },
    faqs: [
      {
        id: 'faq-sl-mml-rec-1',
        question: 'How often do Moores Mill families with pets usually schedule cleaning?',
        answer:
          'Homes with shedding pets or lots of yard traffic often choose weekly or bi-weekly visits to keep hair and tracked-in dirt under control. Monthly works well for smaller households with less floor traffic.',
        category: 'service_location',
        serviceId: 'recurring-residential-cleaning',
        locationId: 'moores-mill-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-mml-rec-2',
        question: 'Can my recurring Moores Mill visit skip rooms we rarely use?',
        answer:
          'Yes. You can leave out a spare bedroom or bonus room and redirect that time to high-traffic spaces like the kitchen, entry, or kids’ bathroom.',
        category: 'service_location',
        serviceId: 'recurring-residential-cleaning',
        locationId: 'moores-mill-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-mml-rec-3',
        question: 'What if I need to move a recurring appointment in Moores Mill?',
        answer:
          'Call or text (256) 418-8199 as early as you can and we will find another weekday or a Saturday slot by appointment that works for your schedule.',
        category: 'service_location',
        serviceId: 'recurring-residential-cleaning',
        locationId: 'moores-mill-al',
        publicationStatus: 'published',
      },
    ],
    seo: {
      title: 'Recurring House Cleaning in Moores Mill, AL | Mojo',
      metaDescription:
        'Recurring maid service in Moores Mill, AL (35811, 35759): weekly, bi-weekly or monthly visits on a 37-point checklist, no contracts, 48-hour guarantee.',
      canonicalPath: '/moores-mill-al/services/recurring-residential-cleaning/',
      primaryIntent: 'Book weekly or bi-weekly recurring house cleaning in Moores Mill, AL',
      primaryQuery: 'recurring house cleaning moores mill al',
      secondaryQueries: [
        'weekly house cleaning moores mill al',
        'biweekly maid service moores mill al',
        'monthly cleaning service 35811',
        'regular house cleaners moores mill alabama',
      ],
    },
  },

  // ---------------------------------------------------------------------------
  // Deep House Cleaning — Moores Mill
  // ---------------------------------------------------------------------------
  {
    id: 'moores-mill-al__deep-house-cleaning',
    serviceId: 'deep-house-cleaning',
    locationId: 'moores-mill-al',
    urlPath: '/moores-mill-al/services/deep-house-cleaning/',
    isAvailable: true,
    publicationStatus: 'published',
    headline: 'Deep House Cleaning in Moores Mill, Alabama',
    subheadline:
      'Our 47-point deep clean for Moores Mill homes: baseboards, doors, cabinet fronts, fans, switch plates, and grout in 35811 and 35759.',
    introParagraphs: [
      'Spring pollen in north Madison County coats window sills and fan blades, and a year of muddy shoes leaves baseboards gray. A deep clean is how Moores Mill homeowners reset the whole house, not just the surfaces everyone sees.',
      'The 47-point Deep House Cleaning includes all 37 recurring tasks and then goes further: hand-wiped baseboards, interior doors and door frames, kitchen and bath cabinet exteriors, switch plates, ceiling fans, and scrubbed tile grout. Two specialists work top-down so dust lands on surfaces that have not been cleaned yet.',
    ],
    localCustomerGuidance:
      'Moores Mill clients often schedule a deep clean when pollen season winds down, before hosting holiday gatherings, ahead of listing a home for sale, or as the kickoff before recurring maid service.',
    neighborhoodSpotlight: [
      'Established Homes on Larger Lots Off Moores Mill Road (35811)',
      'Family Subdivisions Near Winchester Road',
      'Homes Around Homer Nance Road (35811)',
    ],
    whyLocalHomeownersChoose: [
      {
        title: 'Beyond Surface Cleaning',
        detail:
          'Baseboards, door frames, cabinet fronts, switch plates, fans, and grout all get hands-on detail.',
      },
      {
        title: 'Top-Down Method',
        detail:
          'We work from ceiling fans to floors so pollen and dust are captured, not spread around.',
      },
      {
        title: 'Guarantee on All 47 Points',
        detail:
          'Missed something? Tell us within 48 hours and the team returns to handle it at no charge.',
      },
    ],
    includedSummary: [
      'All 37 recurring checklist tasks completed room by room',
      'Baseboards, interior doors, frames, cabinet exteriors, and switch plates hand-wiped',
      'Ceiling fans dusted blade by blade and kitchen and bath grout scrubbed',
    ],
    localSchedulingNote:
      'Deep cleaning in Moores Mill (35811, 35759) is booked weekdays 8:00 AM – 6:00 PM and on Saturdays by appointment.',
    image: {
      src: '/images/team-pendant-care.jpg',
      webp: '/images/team-pendant-care.webp',
      webpMobile: '/images/team-pendant-care-640w.webp',
      alt: 'Specialist detailing a hanging light during a deep house cleaning in Moores Mill, AL',
      width: 1280,
      height: 714,
      caption: '47-point deep cleaning for Moores Mill homes.',
    },
    faqs: [
      {
        id: 'faq-sl-mml-deep-1',
        question: 'Does a Moores Mill deep clean help with heavy spring pollen inside the house?',
        answer:
          'Yes. Sills, fans, ledges, baseboards, and other dust-collecting surfaces are all on the 47-point list, and HEPA vacuums help trap fine particles instead of blowing them back into the air.',
        category: 'service_location',
        serviceId: 'deep-house-cleaning',
        locationId: 'moores-mill-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-mml-deep-2',
        question: 'Can I book a deep clean before listing my Moores Mill home for sale?',
        answer:
          'Yes. A deep clean before photos and showings brightens baseboards, cabinet fronts, and grout. If the home will be empty, our 56-point move-out clean may be the better fit.',
        category: 'service_location',
        serviceId: 'deep-house-cleaning',
        locationId: 'moores-mill-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-mml-deep-3',
        question: 'Do you need me to provide a ladder or supplies for a deep clean in Moores Mill?',
        answer:
          'No. The team brings HEPA vacuums, color-coded microfiber, cleaning products, and the tools needed to reach ceiling fans and high ledges. Eco-friendly products are available on request.',
        category: 'service_location',
        serviceId: 'deep-house-cleaning',
        locationId: 'moores-mill-al',
        publicationStatus: 'published',
      },
    ],
    seo: {
      title: 'Deep House Cleaning in Moores Mill, AL | Mojo Cleaning',
      metaDescription:
        'Deep house cleaning in Moores Mill, AL (35811, 35759). 47 points incl. baseboards, door frames, cabinet fronts, fans & grout. Insured, 48-hour guarantee.',
      canonicalPath: '/moores-mill-al/services/deep-house-cleaning/',
      primaryIntent: 'Book a one-time or seasonal deep house cleaning in Moores Mill, AL',
      primaryQuery: 'deep house cleaning moores mill al',
      secondaryQueries: [
        'deep cleaning moores mill al',
        'deep cleaning service 35811',
        'one time house cleaning moores mill al',
        'spring deep clean moores mill alabama',
        'detailed home cleaning moores mill al',
      ],
    },
  },

  // ---------------------------------------------------------------------------
  // Move-In Cleaning — Moores Mill
  // ---------------------------------------------------------------------------
  {
    id: 'moores-mill-al__move-in-cleaning',
    serviceId: 'move-in-cleaning',
    locationId: 'moores-mill-al',
    urlPath: '/moores-mill-al/services/move-in-cleaning/',
    isAvailable: true,
    publicationStatus: 'published',
    headline: 'Move-In Cleaning in Moores Mill, Alabama',
    subheadline:
      'A 56-point clean of your empty Moores Mill home, inside every cabinet, drawer, pantry, closet, oven, and fridge, before move-in day.',
    introParagraphs: [
      'Closing on a house in Moores Mill, whether it is an established home on a big lot or a resale in a newer subdivision, usually means inheriting someone else’s crumbs in the drawers and dust on the closet shelves. A move-in clean takes care of that before your boxes arrive.',
      'Our 56-point Move-In Cleaning is built for vacant homes. Specialists vacuum and wet-wipe the inside of every kitchen cabinet, drawer, and pantry shelf, clean the oven and refrigerator inside and out, wipe closets and bathroom vanities, detail window blinds, and finish baseboards, doors, and floors across the entire house.',
    ],
    localCustomerGuidance:
      'Plan the clean for the gap between closing and the moving truck, with water and electricity already on. For homes on longer rural driveways, add gate codes or directions to your booking notes.',
    neighborhoodSpotlight: [
      'Resale Homes Along Moores Mill Road (35811)',
      'Subdivision Moves Near Winchester Road',
      'Meridianville-Address Homes on Western Moores Mill Road (35759)',
    ],
    whyLocalHomeownersChoose: [
      {
        title: 'Every Interior Surface Wiped',
        detail:
          'Cabinets, drawers, pantry shelves, closets, and vanities are cleaned inside so you can unpack on day one.',
      },
      {
        title: 'Oven & Fridge Included',
        detail:
          'Both appliances are cleaned inside and out as part of the standard move-in checklist.',
      },
      {
        title: 'Access Without the Hassle',
        detail:
          'Lockbox, keypad, or agent-coordinated entry lets us finish even if you are still in transit.',
      },
    ],
    includedSummary: [
      'Kitchen cabinets, drawers, and pantry cleaned inside; oven and refrigerator interiors detailed',
      'Bathroom vanities, tubs, showers, toilets, and mirrors cleaned and sanitized',
      'Closet shelving, window blinds, baseboards, doors, and floors throughout',
    ],
    localSchedulingNote:
      'Move-in cleans for Moores Mill (35811, 35759) are available Monday – Friday and on Saturdays by appointment.',
    image: {
      src: '/images/team-cabinet-detail.jpg',
      webp: '/images/team-cabinet-detail.webp',
      webpMobile: '/images/team-cabinet-detail-640w.webp',
      alt: 'Mojo Cleaning specialist wiping inside kitchen cabinets before move-in at a Moores Mill, AL home',
      width: 1280,
      height: 714,
      caption: '56-point move-in cleaning for new Moores Mill homeowners.',
    },
    faqs: [
      {
        id: 'faq-sl-mml-movein-1',
        question: 'Can you clean a Moores Mill house the same day we close?',
        answer:
          'Often, yes, depending on availability and when you receive the keys. Book as early as possible and share your closing time so we can reserve a window right after key handoff.',
        category: 'service_location',
        serviceId: 'move-in-cleaning',
        locationId: 'moores-mill-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-mml-movein-2',
        question: 'Our new home is on acreage off a long driveway. Anything we should tell you?',
        answer:
          'Please include gate codes, driveway directions, and where the team should park in your booking notes. That helps the crew arrive on time and start right away.',
        category: 'service_location',
        serviceId: 'move-in-cleaning',
        locationId: 'moores-mill-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-mml-movein-3',
        question: 'Is a move-in clean different from post-construction cleaning for a brand-new Moores Mill build?',
        answer:
          'Yes. A move-in clean suits a previously lived-in home. For a newly built house with drywall dust and sawdust, our post-construction service uses multiple HEPA passes designed for that fine debris.',
        category: 'service_location',
        serviceId: 'move-in-cleaning',
        locationId: 'moores-mill-al',
        publicationStatus: 'published',
      },
    ],
    seo: {
      title: 'Move-In Cleaning in Moores Mill, AL | Mojo Cleaning',
      metaDescription:
        'Move-in cleaning in Moores Mill, AL (35811, 35759). Our 56-point list cleans inside cabinets, drawers, pantry, closets, oven & fridge before you unpack.',
      canonicalPath: '/moores-mill-al/services/move-in-cleaning/',
      primaryIntent: 'Book a move-in house cleaning for a vacant home in Moores Mill, AL',
      primaryQuery: 'move in cleaning moores mill al',
      secondaryQueries: [
        'move in house cleaning moores mill alabama',
        'new home cleaning 35811',
        'empty house cleaning moores mill al',
      ],
    },
  },

  // ---------------------------------------------------------------------------
  // Move-Out Cleaning — Moores Mill
  // ---------------------------------------------------------------------------
  {
    id: 'moores-mill-al__move-out-cleaning',
    serviceId: 'move-out-cleaning',
    locationId: 'moores-mill-al',
    urlPath: '/moores-mill-al/services/move-out-cleaning/',
    isAvailable: true,
    publicationStatus: 'published',
    headline: 'Move-Out Cleaning in Moores Mill, Alabama',
    subheadline:
      'A 56-point empty-house turnover for Moores Mill sellers, tenants, and landlords, with an itemized receipt when the work is done.',
    introParagraphs: [
      'Selling a home off Winchester Road or handing back keys to a rental in 35811 is stressful enough without spending the last night scrubbing the oven. Once the furniture is gone, every scuff, crumb, and cobweb becomes visible, and that is exactly when our team steps in.',
      'Our 56-point Move-Out Cleaning covers inside and outside of all cabinets and drawers, the oven and refrigerator, closet shelving, and bathroom vanities. We also wet-wipe blinds, hand-detail baseboards and doors, and vacuum and mop every floor, then provide an itemized receipt documenting the turnover.',
    ],
    localCustomerGuidance:
      'Schedule after the home is completely empty and keep utilities on through the visit. Our itemized receipt supports your walk-through, though the landlord alone decides on any deposit return.',
    neighborhoodSpotlight: [
      'Home Sales Along Moores Mill Road (35811)',
      'Rental Turnovers Near Winchester Road',
      'Naugher Road & 35759 Move-Outs',
    ],
    whyLocalHomeownersChoose: [
      {
        title: 'Itemized Proof of Cleaning',
        detail:
          'A receipt listing the completed 56-point turnover is ready to share with landlords, property managers, or buyers.',
      },
      {
        title: 'Hidden Grime Handled',
        detail:
          'Drawer tracks, range hoods, fridge shelves, and the floor where appliances sat all get cleaned.',
      },
      {
        title: '48-Hour Fix-It Visit',
        detail:
          'If a checklist item is flagged within 48 hours, we return and re-clean it free.',
      },
    ],
    includedSummary: [
      'Inside and outside of cabinets, drawers, vanities, and closet shelves',
      'Oven, refrigerator, and freezer cleaned inside; range hood degreased',
      'Blinds wet-wiped, baseboards and doors hand-detailed, all floors vacuumed and mopped',
    ],
    localSchedulingNote:
      'Move-out appointments in Moores Mill (35811, 35759) run weekdays, with Saturday options by appointment for closing deadlines.',
    image: {
      src: '/images/team-living-room.jpg',
      webp: '/images/team-living-room.webp',
      webpMobile: '/images/team-living-room-640w.webp',
      alt: 'Clean, empty living space after a move-out turnover in a Moores Mill, AL home',
      width: 960,
      height: 1280,
      caption: 'Inspection-ready move-out cleaning with itemized receipts in Moores Mill.',
    },
    faqs: [
      {
        id: 'faq-sl-mml-moveout-1',
        question: 'What does the itemized receipt for a Moores Mill move-out clean show?',
        answer:
          'It lists the service date, the address, and the 56-point turnover scope that was completed, including oven, refrigerator, and cabinet interiors. Deposit decisions remain with your landlord.',
        category: 'service_location',
        serviceId: 'move-out-cleaning',
        locationId: 'moores-mill-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-mml-moveout-2',
        question: 'Can landlords with rentals in Moores Mill book turnovers between tenants?',
        answer:
          'Yes. Landlords and property managers can schedule turnovers, provide lockbox access, and receive the receipt directly so the home can be shown to the next tenant.',
        category: 'service_location',
        serviceId: 'move-out-cleaning',
        locationId: 'moores-mill-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-mml-moveout-3',
        question: 'Do you clean the floor under where the fridge and stove stood?',
        answer:
          'When appliances can be safely pulled out or have already been removed, we clean the exposed floor and nearby baseboards. Tell us when booking if appliances are staying or going.',
        category: 'service_location',
        serviceId: 'move-out-cleaning',
        locationId: 'moores-mill-al',
        publicationStatus: 'published',
      },
    ],
    seo: {
      title: 'Move-Out Cleaning in Moores Mill, AL | Mojo Cleaning',
      metaDescription:
        '56-point move-out cleaning in Moores Mill, AL (35811, 35759) for sellers, tenants & landlords. Inside oven, fridge & cabinets plus an itemized receipt.',
      canonicalPath: '/moores-mill-al/services/move-out-cleaning/',
      primaryIntent: 'Book a move-out or rental turnover cleaning in Moores Mill, AL',
      primaryQuery: 'move out cleaning moores mill al',
      secondaryQueries: [
        'move out cleaning service moores mill alabama',
        'rental turnover cleaning 35811',
        'end of lease cleaning moores mill al',
        'home sale cleaning moores mill al',
      ],
    },
  },

  // ---------------------------------------------------------------------------
  // Post-Construction Cleaning — Moores Mill
  // ---------------------------------------------------------------------------
  {
    id: 'moores-mill-al__post-construction-cleaning',
    serviceId: 'post-construction-cleaning',
    locationId: 'moores-mill-al',
    urlPath: '/moores-mill-al/services/post-construction-cleaning/',
    isAvailable: true,
    publicationStatus: 'published',
    headline: 'Post-Construction Cleaning in Moores Mill, Alabama',
    subheadline:
      'Multi-pass HEPA cleanup of drywall dust and sawdust for new builds, additions, and remodels across Moores Mill.',
    introParagraphs: [
      'New construction has been filling in parts of north Madison County, and Moores Mill has seen its share of fresh builds alongside additions and kitchen remodels in older homes. When the crews pack up, a fine powder of drywall and sawdust is left on cabinets, window tracks, vents, and every inch of new flooring.',
      'Our Post-Construction Cleaning removes that dust in deliberate passes. We HEPA-vacuum from light fixtures and vent covers down through trim and baseboards, damp-wipe cabinets, doors, sills, and closet shelves inside and out, sanitize kitchens and baths, and finish floors without scratching new finishes.',
    ],
    localCustomerGuidance:
      'Book after painting, sanding, and grout work are done and the builder has removed large debris. New-build buyers often schedule this before the final walk-through or right before move-in.',
    neighborhoodSpotlight: [
      'New Construction Near Winchester Road',
      'Additions & Remodels Along Moores Mill Road (35811)',
      'Custom Builds on Larger North Madison County Lots',
    ],
    whyLocalHomeownersChoose: [
      {
        title: 'Built for Fine Debris',
        detail:
          'Multiple HEPA passes pull drywall powder from hinges, drawer slides, vents, and floor seams.',
      },
      {
        title: 'Safe on Brand-New Surfaces',
        detail:
          'Non-abrasive microfiber and suitable products protect fresh counters, fixtures, glass, and floors.',
      },
      {
        title: 'Move-In Ready Finish',
        detail:
          'Dust removal is followed by kitchen and bath sanitizing so the home is ready to live in.',
      },
    ],
    includedSummary: [
      'Ceiling-to-floor HEPA vacuuming of fixtures, vents, ledges, trim, and baseboards',
      'Cabinets, drawers, vanities, and closet shelves wiped inside and out',
      'Kitchen and bathroom sanitizing with multi-pass floor cleaning',
    ],
    localSchedulingNote:
      'Post-construction cleaning for Moores Mill homeowners and builders is available weekdays and on Saturdays by appointment.',
    image: {
      src: '/images/team-post-construction.jpg',
      webp: '/images/team-post-construction.webp',
      webpMobile: '/images/team-post-construction-640w.webp',
      alt: 'Mojo Cleaning team clearing drywall dust from a newly built home in Moores Mill, AL',
      width: 1280,
      height: 714,
      caption: 'New-build and remodel dust removal in Moores Mill.',
    },
    faqs: [
      {
        id: 'faq-sl-mml-post-1',
        question: 'When should I schedule post-construction cleaning for a new Moores Mill build?',
        answer:
          'Once all sanding, painting, and grouting are finished and the builder has cleared heavy debris. Many buyers book it just before the final walk-through or a few days before moving in.',
        category: 'service_location',
        serviceId: 'post-construction-cleaning',
        locationId: 'moores-mill-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-mml-post-2',
        question: 'Do you clean dust out of HVAC vent covers and window tracks after construction?',
        answer:
          'Yes. Vent covers, window sills and tracks, light fixtures, and cabinet hinges are all part of our multi-pass HEPA process, since that is where fine drywall dust tends to hide.',
        category: 'service_location',
        serviceId: 'post-construction-cleaning',
        locationId: 'moores-mill-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-mml-post-3',
        question: 'Can you clean up after a home addition while we still live in the rest of the house?',
        answer:
          'Yes. We can focus on the new addition and the rooms dust reached, then sanitize kitchens and baths. Describe the project when you request a quote so we can scope it accurately.',
        category: 'service_location',
        serviceId: 'post-construction-cleaning',
        locationId: 'moores-mill-al',
        publicationStatus: 'published',
      },
    ],
    seo: {
      title: 'Post-Construction Cleaning in Moores Mill, AL | Mojo',
      metaDescription:
        'Post-construction cleaning in Moores Mill, AL (35811, 35759): multi-pass HEPA removal of drywall dust & sawdust after new builds, additions and remodels.',
      canonicalPath: '/moores-mill-al/services/post-construction-cleaning/',
      primaryIntent: 'Book post-construction or new-build cleaning in Moores Mill, AL',
      primaryQuery: 'post construction cleaning moores mill al',
      secondaryQueries: [
        'new construction cleaning moores mill al',
        'builder cleanup 35811',
        'after renovation cleaning moores mill alabama',
      ],
    },
  },
];
