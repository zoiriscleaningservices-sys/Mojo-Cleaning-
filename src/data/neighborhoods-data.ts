/**
 * HYPER-LOCAL NEIGHBORHOOD LANDING PAGES — DRIVEN BY VERIFIED SEARCH CONSOLE DEMAND
 * Each neighborhood sits inside an already-verified Mojo Cleaning service area and ZIP code,
 * delivering genuinely distinct home-architecture, surface-care, scheduling, and FAQ depth.
 */

import type { FaqEntity, LocationId, PublicationStatus, ServiceId } from './entities';

export type NeighborhoodSlug =
  | 'village-of-providence'
  | 'jones-valley'
  | 'monte-sano'
  | 'mt-carmel'
  | 'big-cove'
  | 'twickenham-five-points'
  | 'blossomwood'
  | 'south-huntsville'
  | 'clift-farm'
  | 'town-madison'
  | 'rainbow-mountain'
  | 'mcmullen-cove';

export interface NeighborhoodEntity {
  slug: NeighborhoodSlug;
  parentLocationId: LocationId;
  urlPath: string;
  name: string;
  displayArea: string;
  zipCodes: string[];
  corridors: string[];
  title: string;
  metaDescription: string;
  h1: string;
  eyebrow: string;
  heroLead: string;
  primaryQuery: string;
  secondaryQueries: string[];
  architectureHeading: string;
  architectureParagraphs: string[];
  careFocusCards: {
    badge: string;
    title: string;
    detail: string;
  }[];
  recommendedServices: {
    serviceId: ServiceId;
    localAngle: string;
  }[];
  schedulingNote: string;
  faqs: FaqEntity[];
  publicationStatus: PublicationStatus;
  lastModified: string;
}

export const NEIGHBORHOODS_DATA: NeighborhoodEntity[] = [
  {
    slug: 'village-of-providence',
    parentLocationId: 'huntsville-al',
    urlPath: '/huntsville-al/village-of-providence/',
    name: 'Village of Providence',
    displayArea: 'Village of Providence, Huntsville, AL',
    zipCodes: ['35806'],
    corridors: [
      'Providence Main Street & Town Center Drive',
      'University Drive (US-72) & Research Park Boulevard',
      'Cummings Research Park & MidCity West Corridor',
      'Old Monrovia Road & Providence Residential Streets',
    ],
    title: 'House Cleaning in Village of Providence, Huntsville | Mojo',
    metaDescription:
      'Insured house cleaning in Village of Providence, Huntsville (35806). Townhomes, cottages & family homes. 56-point checklist & 48-hour guarantee.',
    h1: 'House Cleaning Service in Village of Providence, Huntsville',
    eyebrow: 'Village of Providence • West Huntsville (35806)',
    heroLead:
      'Dependable, insured residential cleaning tailored for Village of Providence townhomes, front-porch cottages, and single-family residences next to Cummings Research Park. Every visit brings vetted local specialists, all supplies included, and our 48-Hour Happiness Guarantee.',
    primaryQuery: 'house cleaning village of providence',
    secondaryQueries: [
      'house cleaners village of providence huntsville',
      'maid service village of providence 35806',
      'deep house cleaning village of providence al',
      'move out cleaning village of providence huntsville',
    ],
    architectureHeading:
      'Tailored Care for Village of Providence Townhomes, Cottages & Open-Concept Layouts',
    architectureParagraphs: [
      'Village of Providence combines walkable town-center charm with busy aerospace, defense, and technology households commuting just minutes to Cummings Research Park, MidCity, and Redstone Arsenal. Multi-level townhomes, craftsman cottages, and courtyard-entry residences pack generous square footage across two or three levels—meaning hardwood staircases, open quartz kitchens, tall foyer ceilings, and guest suites all collect daily dust quickly.',
      'Our insured two-specialist crews dispatch into ZIP code 35806 throughout the week with commercial HEPA vacuums, damp microfiber floor systems, and surface-safe cleaners. We pay special attention to narrow townhome stair risers, front-entry mudrooms, plantation shutters, stainless appliances, and walk-in tiled showers without rushing through checklist steps.',
      'Because many Providence residents work hybrid schedules or full days in Research Park, keyless smart-lock entry and dependable arrival windows make recurring biweekly maintenance effortless—plus we offer pet-safe, non-toxic formulas for the neighborhood’s many dog-walking households.',
    ],
    careFocusCards: [
      {
        badge: 'Multi-Level Layouts',
        title: 'Staircases, Handrails & Upper Suites',
        detail:
          'We hand-wipe banisters, vacuum carpeted or hardwood treads edge-to-edge, and keep upstairs bedrooms and laundry alcoves spotless on every visit.',
      },
      {
        badge: 'Walkable Pet Households',
        title: 'HEPA Fur Removal & Non-Toxic Options',
        detail:
          'Commercial HEPA filtration captures fine pet hair along baseboards and upholstery seams, with gentle eco-conscious sprays available upon request.',
      },
      {
        badge: 'Research Park Commuters',
        title: 'Smart-Lock & Friday Reset Scheduling',
        detail:
          'Share a temporary keypad code and return home from Research Park or Redstone Arsenal to freshly reset kitchens, baths, and gleaming hardwood floors.',
      },
    ],
    recommendedServices: [
      {
        serviceId: 'recurring-residential-cleaning',
        localAngle:
          'Our #1 Village of Providence choice—weekly or biweekly 37-point upkeep that keeps open kitchens, baths, and staircases guest-ready without long-term contracts.',
      },
      {
        serviceId: 'deep-house-cleaning',
        localAngle:
          '47-point top-to-bottom refresh covering wide baseboards, kitchen cabinet exteriors, plantation shutters, ceiling fans, and shower glass.',
      },
      {
        serviceId: 'move-out-cleaning',
        localAngle:
          '56-point vacant townhome and cottage turnover—inside every cabinet, drawer, closet, oven, and refrigerator—with itemized receipts for property managers.',
      },
    ],
    schedulingNote:
      'Weekday appointments (Mon–Fri, 8:00 AM – 6:00 PM) and Saturday slots by appointment throughout Village of Providence & ZIP 35806 with zero travel fees.',
    faqs: [
      {
        id: 'faq-nh-vop-1',
        question: 'Do you clean multi-story townhomes and condos in Village of Providence?',
        answer:
          'Yes. Our teams regularly clean two- and three-story townhomes, courtyard cottages, and single-family homes throughout Village of Providence (35806), bringing lightweight HEPA vacuums and supplies suited for stairs and tight entryways.',
        category: 'location',
        locationId: 'huntsville-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-nh-vop-2',
        question: 'Can you coordinate keypad entry while I am at Cummings Research Park?',
        answer:
          'Absolutely. Most of our Village of Providence clients provide a smart-lock or garage keypad code so our background-checked team can complete the clean during weekday work hours and secure the home upon departure.',
        category: 'location',
        locationId: 'huntsville-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-nh-vop-3',
        question: 'Are your cleaning supplies safe for dogs and cats in Providence homes?',
        answer:
          'Yes. We love pets and can use non-toxic, eco-friendly formulas upon request—just let us know about your pets and any gate or crate notes when you request your quote.',
        category: 'general',
        locationId: 'huntsville-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-nh-vop-4',
        question: 'Do you offer inspection-ready move-out cleaning for Village of Providence leases?',
        answer:
          'Yes. Our 56-point Move-Out Cleaning includes inside all empty cabinets, drawers, closets, oven, and refrigerator, plus wet-wiped blinds and baseboards, backed by our 48-Hour Happiness Guarantee.',
        category: 'service',
        locationId: 'huntsville-al',
        publicationStatus: 'published',
      },
    ],
    publicationStatus: 'published',
    lastModified: '2026-12-05',
  },
  {
    slug: 'jones-valley',
    parentLocationId: 'huntsville-al',
    urlPath: '/huntsville-al/jones-valley/',
    name: 'Jones Valley',
    displayArea: 'Jones Valley, Huntsville, AL',
    zipCodes: ['35802'],
    corridors: [
      'Carl T. Jones Drive & Valley Hill Country Club',
      'Four Mile Post Road & Garth Road Estates',
      'Bailey Cove Road & Whitesburg Drive Corridor',
      'Jones Valley Elementary & Randolph School Area',
    ],
    title: 'House Cleaning in Jones Valley, Huntsville, AL | Mojo Cleaning',
    metaDescription:
      'Insured house cleaning in Jones Valley, Huntsville (35802). Recurring care, 47-point deep cleans & move-in/out service backed by a 48-hr guarantee.',
    h1: 'House Cleaning Service in Jones Valley, Huntsville, AL',
    eyebrow: 'Jones Valley & Valley Hill • Southeast Huntsville (35802)',
    heroLead:
      'Thoughtful, detail-driven residential cleaning for established brick family homes, renovated ranches, and Valley Hill estates in Jones Valley (35802). Background-checked crews, 56-point room checklists, and our 48-Hour Happiness Guarantee.',
    primaryQuery: 'house cleaning jones valley',
    secondaryQueries: [
      'house cleaners jones valley huntsville al',
      'deep cleaning jones valley 35802',
      'maid service jones valley huntsville',
      'recurring house cleaning 35802',
    ],
    architectureHeading:
      'Structured Room-by-Room Detailing for Larger Jones Valley Family Homes',
    architectureParagraphs: [
      'Nestled along the southern base of Monte Sano and Green Mountain, Jones Valley (35802) is home to generous brick colonials, custom traditional two-story residences, and thoughtfully updated mid-century ranches around Carl T. Jones Drive, Four Mile Post Road, Garth Road, and Valley Hill Country Club.',
      'Many Jones Valley homes feature formal dining rooms, paneled dens, built-in bookshelves, wide crown molding, multiple guest bathrooms, and large gourmet kitchens. Instead of a hasty surface pass, Mojo Cleaning follows a documented 37-point to 56-point checklist—hand-wiping custom cabinetry, detailing wainscoting and baseboards, polishing stone countertops with pH-appropriate solutions, and damp-mopping hardwood floors safely.',
      'Whether you want reliable biweekly upkeep during busy school-year schedules or a full 47-point seasonal Deep Clean before family gatherings or listing your 35802 property, our local Huntsville dispatch makes scheduling straightforward and consistent.',
    ],
    careFocusCards: [
      {
        badge: 'Traditional & Renovated Homes',
        title: 'Custom Millwork, Wainscoting & Hardwoods',
        detail:
          'Surface-safe damp microfiber mopping protects original oak floors, while careful hand-wiping keeps wide Jones Valley baseboards, doors, and built-ins dust-free.',
      },
      {
        badge: 'Multi-Bath Floor Plans',
        title: 'Flexible Room-by-Room Rotation',
        detail:
          'Have formal guest rooms or bonus suites used only occasionally? Customize your recurring plan to prioritize high-traffic living zones and rotate spare suites.',
      },
      {
        badge: 'Pre-Listing & Remodel Ready',
        title: '47-Point Deep & Post-Renovation Care',
        detail:
          'Updating a Jones Valley kitchen or preparing to list near Valley Hill? We remove fine remodel dust and restore grout, glass showers, and fixtures.',
      },
    ],
    recommendedServices: [
      {
        serviceId: 'recurring-residential-cleaning',
        localAngle:
          'Dependable weekly or biweekly care for busy Jones Valley households—keeping kitchens, baths, stairs, and living spaces consistently calm.',
      },
      {
        serviceId: 'deep-house-cleaning',
        localAngle:
          'Ideal for first-time cleans or seasonal resets in 35802—adds cabinet fronts, baseboards, window sills, light fixtures, and detailed shower descaling.',
      },
      {
        serviceId: 'post-construction-cleaning',
        localAngle:
          'HEPA drywall and sawdust removal tailored for Jones Valley kitchen, bath, and whole-home renovations without scratching new stone or wood.',
      },
    ],
    schedulingNote:
      'Direct Southeast Huntsville routing across Jones Valley & ZIP 35802 Monday–Friday (8:00 AM – 6:00 PM) and Saturdays by appointment—zero travel fees.',
    faqs: [
      {
        id: 'faq-nh-jv-1',
        question: 'Can you customize a recurring clean for a larger 3,000+ sq. ft. home in Jones Valley?',
        answer:
          'Yes. Many Jones Valley (35802) homes have formal dining spaces or upstairs guest suites that do not need full detailing every visit. We tailor your recurring checklist around the rooms your family uses most.',
        category: 'location',
        locationId: 'huntsville-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-nh-jv-2',
        question: 'Do you use safe cleaners on granite, marble, and older hardwood floors?',
        answer:
          'Yes. We use pH-neutral stone-safe solutions and barely damp microfiber mop pads on wood flooring—never harsh abrasives or soaking wet string mops.',
        category: 'general',
        locationId: 'huntsville-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-nh-jv-3',
        question: 'Do you offer post-renovation cleaning for remodeled Jones Valley homes?',
        answer:
          'Yes. Our Post-Construction & Renovation Cleaning removes fine drywall dust from inside cabinets, air vents, window sills, and freshly refinished floors using HEPA filtration.',
        category: 'service',
        locationId: 'huntsville-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-nh-jv-4',
        question: 'Is Mojo Cleaning insured and backed by a guarantee in 35802?',
        answer:
          'Yes—Mojo Cleaning LLC is fully insured, bonded, and background-checked, and every Jones Valley appointment includes our 48-Hour Happiness Guarantee.',
        category: 'guarantee_trust',
        locationId: 'huntsville-al',
        publicationStatus: 'published',
      },
    ],
    publicationStatus: 'published',
    lastModified: '2026-12-05',
  },
  {
    slug: 'monte-sano',
    parentLocationId: 'huntsville-al',
    urlPath: '/huntsville-al/monte-sano/',
    name: 'Monte Sano',
    displayArea: 'Monte Sano, Huntsville, AL',
    zipCodes: ['35801', '35802'],
    corridors: [
      'Monte Sano Boulevard & Bankhead Parkway',
      'Governors Drive Mountain Approach & Panorama Drive',
      'The Ledges & Mountain Crest Estates',
      'Monte Sano State Park Adjacent Neighborhoods',
    ],
    title: 'House Cleaning on Monte Sano, Huntsville, AL | Mojo Cleaning',
    metaDescription:
      'Insured house cleaning on Monte Sano Mountain, Huntsville (35801, 35802). HEPA pollen & dust removal, hardwood care & 48-hour guarantee.',
    h1: 'House Cleaning Service on Monte Sano, Huntsville, AL',
    eyebrow: 'Monte Sano Mountain & The Ledges • Huntsville (35801 / 35802)',
    heroLead:
      'Specialized residential house cleaning for wooded mountain homes, mid-century modern residences, and luxury estates across Monte Sano Boulevard, Bankhead Parkway, and The Ledges. HEPA allergen control, wood-safe detailing, and our 48-Hour Guarantee.',
    primaryQuery: 'house cleaning monte sano',
    secondaryQueries: [
      'house cleaners monte sano huntsville',
      'maid service monte sano mountain al',
      'deep cleaning monte sano 35801',
      'house cleaning the ledges huntsville al',
    ],
    architectureHeading:
      'Mountain-Ready Dust, Pollen & Natural Material Care for Monte Sano Residences',
    architectureParagraphs: [
      'Living atop Monte Sano Mountain offers unmatched tree-canopy privacy and sweeping valley views just minutes from Downtown Huntsville—but wooded mountain elevation also brings heavy oak and pine pollen in spring, tracked leaf grit in autumn, and fine dust across expansive glass windows, skylights, and timber beams.',
      'Monte Sano homes range from charming 1950s stone-and-cedar mid-century ranches along Monte Sano Boulevard and Panorama Drive to custom multi-level estates inside The Ledges. Every material—whether original tongue-and-groove wood flooring, slate entryways, natural stone hearths, or panoramic window sills—requires calm, scratch-safe care.',
      'Mojo Cleaning equips our vetted local teams with commercial HEPA vacuums and color-coded microfiber systems designed to trap mountain allergens instead of pushing dust back into the air, keeping your mountain retreat crisp all year long.',
    ],
    careFocusCards: [
      {
        badge: 'Wooded Mountain Climate',
        title: 'Seasonal Pollen & Allergen HEPA Extraction',
        detail:
          'We detail window sills, sliding-door tracks, baseboards, and floor edges with HEPA filtration to clear heavy spring pollen and fine forest dust.',
      },
      {
        badge: 'Architectural Surfaces',
        title: 'Mid-Century Wood, Slate & Stone Care',
        detail:
          'Non-abrasive microfiber polishing and pH-balanced formulas protect hardwood planks, stone fireplaces, natural granite, and frameless glass views.',
      },
      {
        badge: 'Mountain & Gated Access',
        title: 'Reliable Weekday Mountain Dispatch',
        detail:
          'Zero extra mountain travel surcharges across 35801 and 35802—including smooth gate-code coordination for Ledges and private-drive residences.',
      },
    ],
    recommendedServices: [
      {
        serviceId: 'deep-house-cleaning',
        localAngle:
          'Our signature 47-point seasonal reset for Monte Sano homes—ideal after spring pollen peaks or autumn leaf season to detail sills, blinds, ceiling fans, and baseboards.',
      },
      {
        serviceId: 'recurring-residential-cleaning',
        localAngle:
          'Consistent weekly or biweekly care that prevents mountain dust and tracked trail grit from dulling wood and tile floors.',
      },
      {
        serviceId: 'move-in-cleaning',
        localAngle:
          '56-point empty-home sanitization before moving into your Monte Sano or Ledges property—inside every cabinet, pantry shelf, closet, oven, and fridge.',
      },
    ],
    schedulingNote:
      'Direct Huntsville hub service across Monte Sano Mountain (35801 & 35802) Monday–Friday and Saturdays by appointment with zero mountain surcharge.',
    faqs: [
      {
        id: 'faq-nh-ms-1',
        question: 'Do you charge an extra travel fee to come up Monte Sano Mountain?',
        answer:
          'No. Monte Sano (35801 / 35802) is part of our core Huntsville dispatch hub—there are zero travel surcharges for homes along Monte Sano Blvd, Bankhead Pkwy, Panorama Dr, or The Ledges.',
        category: 'location',
        locationId: 'huntsville-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-nh-ms-2',
        question: 'How do you handle heavy spring pollen and mountain dust inside Monte Sano homes?',
        answer:
          'We pair dry-to-damp microfiber wiping on window sills, ledges, and furniture with commercial HEPA vacuuming so fine oak and pine pollen is captured rather than redistributed.',
        category: 'service',
        locationId: 'huntsville-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-nh-ms-3',
        question: 'Can you coordinate gate access for homes in The Ledges?',
        answer:
          'Yes. Share your gate entry instructions or temporary keypad code when scheduling and we keep it stored securely in your client dispatch profile.',
        category: 'location',
        locationId: 'huntsville-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-nh-ms-4',
        question: 'Do you offer eco-friendly cleaning products for mountain homes with pets or septic systems?',
        answer:
          'Yes. Non-toxic, biodegradable, eco-conscious cleaning solutions are available upon request at no extra hassle—just mention it in your quote form.',
        category: 'general',
        locationId: 'huntsville-al',
        publicationStatus: 'published',
      },
    ],
    publicationStatus: 'published',
    lastModified: '2026-12-05',
  },
  {
    slug: 'mt-carmel',
    parentLocationId: 'huntsville-al',
    urlPath: '/huntsville-al/mt-carmel/',
    name: 'Mt. Carmel',
    displayArea: 'Mt. Carmel, Huntsville, AL',
    zipCodes: ['35811'],
    corridors: [
      'Mt. Carmel by the River & Flint River Basin',
      'Homer Nance Road & Shields Road Corridor',
      'Winchester Road & Riverton Area (35811)',
      'Northeast Huntsville New-Build Subdivisions',
    ],
    title: 'House Cleaning in Mt. Carmel, Huntsville, AL | Mojo Cleaning',
    metaDescription:
      'Insured house cleaning in Mt. Carmel & Northeast Huntsville (35811). Recurring care, deep cleans, move-in/out & new-build dust removal.',
    h1: 'House Cleaning Service in Mt. Carmel, Huntsville, AL',
    eyebrow: 'Mt. Carmel & Flint River • Northeast Huntsville (35811)',
    heroLead:
      'Dependable, insured residential cleaning for established family homes, riverfront properties, and new-construction subdivisions across Mt. Carmel and ZIP code 35811. All supplies included, 56-point checklist, and our 48-Hour Guarantee.',
    primaryQuery: 'house cleaning mt carmel',
    secondaryQueries: [
      'house cleaners mt carmel al',
      'house cleaning 35811 huntsville',
      'post construction cleaning mt carmel huntsville',
      'deep cleaning mt carmel by the river al',
    ],
    architectureHeading:
      'Built for Growing Mt. Carmel Subdivisions, Riverfront Homes & New Builds in 35811',
    architectureParagraphs: [
      'Set along the scenic Flint River basin northeast of Downtown Huntsville, Mt. Carmel (ZIP 35811) blends quiet suburban living with steady residential growth—spanning spacious 1990s brick family homes in Mt. Carmel by the River to brand-new open-concept builds near Homer Nance Road, Shields Road, and Winchester Road.',
      'Active residential development and wooded river-valley lots bring two recurring home-care challenges in 35811: fine red-clay soil tracked into mudrooms and foyers, and fine drywall or construction dust settling on window ledges, LVP floors, and brand-new cabinetry.',
      'Mojo Cleaning brings everything required to every Mt. Carmel visit—commercial HEPA vacuums, clean microfiber mops for LVP and hardwood flooring, and structured 37-point to 56-point room checklists backed by full insurance and our 48-Hour Happiness Guarantee.',
    ],
    careFocusCards: [
      {
        badge: '35811 New Construction',
        title: 'HEPA Drywall & Red-Clay Dust Control',
        detail:
          'Multi-pass HEPA extraction removes fine builder dust from new cabinets, vents, closet shelves, and LVP seams without dulling brand-new finishes.',
      },
      {
        badge: 'Spacious Family Plans',
        title: 'Kitchens, Mudrooms & Multi-Bath Care',
        detail:
          'From busy Winchester Rd commuter households to large Mt. Carmel by the River kitchens, our crews detail countertops, appliances, tubs, and tile methodically.',
      },
      {
        badge: 'Transparent & Contract-Free',
        title: 'Simple Quotes & 48-Hour Guarantee',
        detail:
          'Book a one-time Deep Clean, Move-In/Out turnover, or flexible biweekly schedule in 35811 with transparent upfront quotes and zero long-term contracts.',
      },
    ],
    recommendedServices: [
      {
        serviceId: 'recurring-residential-cleaning',
        localAngle:
          'Stress-free weekly or biweekly maintenance across Mt. Carmel and 35811—keeping entryways, LVP/hardwood floors, kitchens, and baths consistently spotless.',
      },
      {
        serviceId: 'post-construction-cleaning',
        localAngle:
          'Essential for brand-new homes and remodels around Mt. Carmel and Shields Rd—extracting fine sheetrock dust and sanitizing inside cabinets and drawers.',
      },
      {
        serviceId: 'move-in-cleaning',
        localAngle:
          '56-point empty-home sanitization before moving day in 35811—covering inside oven, fridge, pantries, closets, blinds, and baseboards.',
      },
    ],
    schedulingNote:
      'Verified Northeast Huntsville coverage across Mt. Carmel, Homer Nance Rd, Shields Rd & ZIP 35811 Monday–Friday (8:00 AM – 6:00 PM) and Saturdays by appointment.',
    faqs: [
      {
        id: 'faq-nh-mc-1',
        question: 'Does Mojo Cleaning serve Mt. Carmel by the River and ZIP code 35811?',
        answer:
          'Yes! ZIP code 35811—including Mt. Carmel by the River, Homer Nance Road, Shields Road, and surrounding Northeast Huntsville neighborhoods—is part of our verified Huntsville service area with zero travel fees.',
        category: 'location',
        locationId: 'huntsville-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-nh-mc-2',
        question: 'Can you clean a brand-new construction home in Mt. Carmel before we unpack?',
        answer:
          'Yes. Our Post-Construction Cleaning uses multi-pass HEPA vacuuming and microfiber detailing to remove fine drywall dust from inside cabinets, drawers, closet shelves, vents, and brand-new LVP or hardwood floors.',
        category: 'service',
        locationId: 'huntsville-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-nh-mc-3',
        question: 'Do I need to supply any vacuums or mops for my 35811 cleaning appointment?',
        answer:
          'Not at all. Our insured team arrives with commercial HEPA vacuums, clean color-coded microfiber cloths, mop systems, and surface-safe cleaners.',
        category: 'general',
        locationId: 'huntsville-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-nh-mc-4',
        question: 'How quickly can I get a quote for my Mt. Carmel home?',
        answer:
          'Submit the short quote form below or call (256) 418-8199 with your bedroom/bathroom count and preferred service tier—our local team follows up promptly with a clear, no-obligation estimate.',
        category: 'pricing_booking',
        locationId: 'huntsville-al',
        publicationStatus: 'published',
      },
    ],
    publicationStatus: 'published',
    lastModified: '2026-12-05',
  },
  {
    slug: 'big-cove',
    parentLocationId: 'owens-cross-roads-al',
    urlPath: '/owens-cross-roads-al/big-cove/',
    name: 'Big Cove',
    displayArea: 'Big Cove, AL',
    zipCodes: ['35763'],
    corridors: [
      'Big Cove Road & Old Big Cove Road (35763)',
      'Taylor Road & Nature’s Cove Subdivisions',
      'US-431 Valley Corridor & Hampton Cove Border',
      'Flint River & Eastern Madison County Homes',
    ],
    title: 'House Cleaning in Big Cove, AL (35763) | Mojo Cleaning',
    metaDescription:
      'Insured house cleaning in Big Cove & Owens Cross Roads, AL (35763). Recurring care, deep cleans, move-in/out & new-build dust removal.',
    h1: 'House Cleaning Service in Big Cove, Alabama (35763)',
    eyebrow: 'Big Cove & Taylor Road Valley • ZIP 35763',
    heroLead:
      'Reliable, insured residential cleaning across Big Cove Road, Old Big Cove Road, Taylor Road, and US-431 valley neighborhoods in 35763. Vetted two-specialist teams, 56-point room checklists, HEPA dust control, and our 48-Hour Guarantee.',
    primaryQuery: 'house cleaning big cove',
    secondaryQueries: [
      'house cleaners big cove al',
      'maid service big cove 35763',
      'deep house cleaning big cove alabama',
      'post construction cleaning big cove 35763',
    ],
    architectureHeading:
      'Clean, Consistent Home Care Over the Mountain in Big Cove (35763)',
    architectureParagraphs: [
      'Stretching along the scenic valley between Hampton Cove and Owens Cross Roads, Big Cove (35763) has grown into one of eastern Madison County’s most sought-after residential corridors—filled with modern craftsman homes, open-concept family subdivisions along Taylor Road and Old Big Cove Road, and brand-new builds near Nature’s Cove and US-431.',
      'Between active new-home construction nearby, Alabama red-clay lawns, and expansive luxury vinyl plank (LVP) and hardwood living areas, dust and hazy floor footprints show up quickly in Big Cove homes. Standard quick-clean crews often miss baseboard ledges, cabinet kickplates, and hazy LVP film.',
      'Mojo Cleaning dispatches directly over Cecil Ashburn Drive into Big Cove (35763) throughout the week—bringing streak-free LVP and hardwood floor care, HEPA drywall-dust extraction for new closings, and repeatable 37-point to 56-point checklists backed by our 48-Hour Happiness Guarantee.',
    ],
    careFocusCards: [
      {
        badge: 'Big Cove Floor Care',
        title: 'Streak-Free LVP & Wide-Plank Hardwood Cleaning',
        detail:
          'We eliminate red-clay haze and sticky residue on open-concept LVP and hardwood floors using clean damp microfiber pads and residue-free neutral cleaners.',
      },
      {
        badge: 'New-Build & Remodel Ready',
        title: 'Post-Construction & Move-In Detailing',
        detail:
          'Closing on a new home off Taylor Road or Big Cove Road? We vacuum and wipe inside every cabinet, pantry, closet, oven, and fridge before the movers arrive.',
      },
      {
        badge: 'Consistent 35763 Routes',
        title: 'Dependable Over-the-Mountain Scheduling',
        detail:
          'Regular weekday service across Big Cove, Hampton Cove, and Owens Cross Roads means reliable arrival windows and the same high checklist standard every visit.',
      },
    ],
    recommendedServices: [
      {
        serviceId: 'recurring-residential-cleaning',
        localAngle:
          'Consistent weekly or biweekly home maintenance across Big Cove (35763) so your evenings and weekends stay free.',
      },
      {
        serviceId: 'deep-house-cleaning',
        localAngle:
          '47-point top-to-bottom refresh scrubbing shower glass, wiping baseboards, cabinet fronts, blinds, and ceiling fans throughout your Big Cove home.',
      },
      {
        serviceId: 'post-construction-cleaning',
        localAngle:
          'HEPA drywall dust removal and scratch-safe glass/fixture detailing for brand-new Big Cove and Owens Cross Roads subdivisions.',
      },
    ],
    schedulingNote:
      'Regular weekday dispatch across Big Cove, Taylor Rd, Old Big Cove Rd & ZIP 35763 Monday–Friday (8:00 AM – 6:00 PM) and Saturdays by appointment.',
    faqs: [
      {
        id: 'faq-nh-bc-1',
        question: 'Which neighborhoods in Big Cove (35763) does Mojo Cleaning cover?',
        answer:
          'We cover the entire Big Cove and Owens Cross Roads (35763) valley—including Big Cove Road, Old Big Cove Road, Taylor Road, Nature’s Cove, and adjacent Hampton Cove subdivisions.',
        category: 'location',
        locationId: 'owens-cross-roads-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-nh-bc-2',
        question: 'What is the safest way you clean LVP (luxury vinyl plank) flooring in Big Cove homes?',
        answer:
          'We vacuum grit thoroughly with soft-brush HEPA attachments first, then damp-mop with residue-free neutral floor cleaner and fresh microfiber pads—never steam mops or waxy polishes that leave dull film.',
        category: 'service',
        locationId: 'owens-cross-roads-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-nh-bc-3',
        question: 'Should I book Move-In Cleaning or Post-Construction Cleaning for a new Big Cove build?',
        answer:
          'If the home is brand-new construction with fine drywall dust on ledges and inside cabinets, book our Post-Construction Cleaning. If it is a previously lived-in resale home, our 56-point Move-In Cleaning is the exact fit.',
        category: 'service',
        locationId: 'owens-cross-roads-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-nh-bc-4',
        question: 'Are your Big Cove house cleaners insured and background-checked?',
        answer:
          'Yes. Mojo Cleaning LLC carries full liability insurance, vets every specialist before entering your home, and backs every 35763 visit with our 48-Hour Happiness Guarantee.',
        category: 'guarantee_trust',
        locationId: 'owens-cross-roads-al',
        publicationStatus: 'published',
      },
    ],
    publicationStatus: 'published',
    lastModified: '2026-12-05',
  },
  {
    slug: 'twickenham-five-points',
    parentLocationId: 'huntsville-al',
    urlPath: '/huntsville-al/twickenham-five-points/',
    name: 'Twickenham, Old Town & Five Points',
    displayArea: 'Twickenham, Old Town & Five Points, Huntsville, AL',
    zipCodes: ['35801'],
    corridors: [
      'Adams Street, Franklin Street & Randolph Avenue (Twickenham)',
      'Pratt Avenue, Andrew Jackson Way & Wellman Avenue (Five Points)',
      'Old Town Historic District & Downtown Square',
      'Walker Avenue & Historic Bungalow Streets (35801)',
    ],
    title: 'House Cleaning: Twickenham, Old Town & Five Points | Mojo',
    metaDescription:
      'Insured house cleaning in Old Town, Twickenham & Five Points, Huntsville (35801). Historic hardwood, millwork & stone care with 48-hr guarantee.',
    h1: 'House Cleaning in Twickenham, Old Town & Five Points, Huntsville',
    eyebrow: 'Historic Districts & Downtown • Huntsville (35801)',
    heroLead:
      'Gentle, surface-safe residential house cleaning designed specifically for historic Twickenham antebellum homes, Old Town Victorians, and Five Points craftsman bungalows in ZIP 35801. Insured specialists, 56-point room checklists, and our 48-Hour Guarantee.',
    primaryQuery: 'house cleaning twickenham five points huntsville',
    secondaryQueries: [
      'house cleaners five points huntsville al',
      'historic home cleaning twickenham huntsville',
      'maid service downtown huntsville 35801',
      'deep cleaning old town huntsville al',
    ],
    architectureHeading:
      'Preservation-Minded Care for Century-Old Woodwork, Bungalows & Historic Floors',
    architectureParagraphs: [
      'Twickenham, Old Town, and Five Points contain the highest concentration of historic architecture in Alabama—from 19th-century Federal and Greek Revival homes along Adams and Franklin Streets to 1920s craftsman bungalows, wrap-around porches, and restored cottages off Pratt Avenue and Andrew Jackson Way.',
      'Older homes demand a gentler, more attentive hand than standard speed-cleaning franchises provide. Original heart-pine flooring, tall 10-inch painted baseboards, vintage clawfoot tubs, wavy plaster walls, transoms, and marble mantels can be dulled by harsh bleach or soaking string mops.',
      'Mojo Cleaning trains our insured 35801 teams on barely damp microfiber mopping, pH-neutral stone and wood products, and meticulous hand-dusting around custom trim and shelving—keeping Downtown Huntsville’s most distinctive homes fresh while respecting every historic finish.',
    ],
    careFocusCards: [
      {
        badge: 'Original Hardwoods',
        title: 'Heart-Pine & Vintage Oak Floor Care',
        detail:
          'We vacuum grit using soft-bristle HEPA heads and damp-mop with residue-free neutral solutions so century-old floorboards never swell or haze.',
      },
      {
        badge: 'Historic Millwork',
        title: 'Hand-Wiped Trim, Transoms & Built-Ins',
        detail:
          'Tall baseboards, paneled doors, mantel ledges, and dining room china cabinets are carefully hand-wiped during Deep and Move-In/Out cleans.',
      },
      {
        badge: 'Remodel & Restoration',
        title: 'Post-Renovation Historic Dust Extraction',
        detail:
          'Updating a Five Points kitchen or restoring a Twickenham bath? Our multi-pass HEPA protocol removes fine plaster and sheetrock dust cleanly.',
      },
    ],
    recommendedServices: [
      {
        serviceId: 'recurring-residential-cleaning',
        localAngle:
          'Calm, consistent weekly or biweekly care for Downtown Huntsville and Five Points households—zero contracts, all surface-safe supplies included.',
      },
      {
        serviceId: 'deep-house-cleaning',
        localAngle:
          '47-point top-to-bottom detailing addressing wide historic baseboards, window sills, cabinet exteriors, ceiling fans, and tile grout.',
      },
      {
        serviceId: 'post-construction-cleaning',
        localAngle:
          'Tailored HEPA dust removal after historic home restorations, kitchen remodels, and bath updates throughout ZIP 35801.',
      },
    ],
    schedulingNote:
      'Zero travel fees across Twickenham, Old Town, Downtown & Five Points (35801) Monday–Friday (8:00 AM – 6:00 PM) and Saturdays by appointment.',
    faqs: [
      {
        id: 'faq-nh-tfp-1',
        question: 'Do your cleaners know how to care for original heart-pine and older hardwood floors in Twickenham?',
        answer:
          'Yes. We never use soaking wet mops or oil-soap buildup on historic wood floors—our team uses soft-brush HEPA vacuuming followed by barely damp microfiber pads and wood-safe neutral cleaner.',
        category: 'service',
        locationId: 'huntsville-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-nh-tfp-2',
        question: 'Can you clean cozy Five Points bungalows as well as large multi-story Twickenham homes?',
        answer:
          'Absolutely. Every Mojo Cleaning estimate is customized to your home’s exact square footage, room count, and priorities rather than a generic flat rate.',
        category: 'pricing_booking',
        locationId: 'huntsville-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-nh-tfp-3',
        question: 'Do you handle post-renovation dust after remodeling an older 35801 house?',
        answer:
          'Yes. Our Post-Construction & Renovation Cleaning removes fine drywall and plaster dust from inside new cabinetry, closets, vents, and refinished flooring.',
        category: 'service',
        locationId: 'huntsville-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-nh-tfp-4',
        question: 'Can you arrive while I am working downtown or at Huntsville Hospital?',
        answer:
          'Yes—most 35801 clients share a smart-lock or lockbox code so our background-checked crew can clean during the workday and lock up securely.',
        category: 'location',
        locationId: 'huntsville-al',
        publicationStatus: 'published',
      },
    ],
    publicationStatus: 'published',
    lastModified: '2026-12-05',
  },
  {
    slug: 'blossomwood',
    parentLocationId: 'huntsville-al',
    urlPath: '/huntsville-al/blossomwood/',
    name: 'Blossomwood',
    displayArea: 'Blossomwood, Huntsville, AL',
    zipCodes: ['35801'],
    corridors: [
      'Hermitage Avenue, Cleermont Drive & Governors Drive',
      'Huntsville Hospital Medical District & Whitesburg Drive',
      'Blossomwood Elementary & Monte Sano Foothills',
      'Mayfair & Medical District Residential Streets (35801)',
    ],
    title: 'House Cleaning in Blossomwood, Huntsville, AL | Mojo Cleaning',
    metaDescription:
      'Insured house cleaning in Blossomwood & Medical District, Huntsville (35801). Biweekly care, deep cleans & move-in/out service. 48-hr guarantee.',
    h1: 'House Cleaning Service in Blossomwood, Huntsville, AL',
    eyebrow: 'Blossomwood & Medical District • Huntsville (35801)',
    heroLead:
      'Dependable residential house cleaning built for busy Huntsville Hospital clinicians, families, and established brick ranches along the Blossomwood foothills (35801). Insured specialists, 56-point room checklists, and our 48-Hour Guarantee.',
    primaryQuery: 'house cleaning blossomwood huntsville',
    secondaryQueries: [
      'house cleaners blossomwood huntsville al',
      'maid service huntsville medical district 35801',
      'biweekly house cleaning blossomwood al',
      'deep cleaning blossomwood huntsville',
    ],
    architectureHeading:
      'Consistent, Quiet Support for Blossomwood Families & Medical District Schedules',
    architectureParagraphs: [
      'Tucked directly below Monte Sano Mountain and minutes from Huntsville Hospital, Blossomwood (35801) is one of Huntsville’s most tightly knit family neighborhoods—characterized by tree-lined cul-de-sacs, spacious mid-century brick ranches, renovated split-levels, and modern hillside rebuilds near Hermitage Avenue and Cleermont Drive.',
      'Many Blossomwood households balance demanding clinical shifts at the Medical District, engineering schedules, and active youth sports. Coming home to sanitized kitchens, sparkling bathrooms, dust-free bedrooms, and freshly mopped hardwoods turns hectic weekdays back into real family time.',
      'Our insured local teams arrive fully stocked with HEPA vacuums, color-coded microfiber cloths, and optional non-toxic, pet-friendly sprays—following your written 37-point, 47-point, or 56-point checklist consistently every single visit.',
    ],
    careFocusCards: [
      {
        badge: 'Medical District Ready',
        title: 'Shift-Friendly Weekday Windows',
        detail:
          'We coordinate around hospital shift rotations, nap schedules, and smart-lock access so your Blossomwood home is reset seamlessly while you work.',
      },
      {
        badge: 'Family & Pet Safe',
        title: 'Eco-Conscious Products Upon Request',
        detail:
          'Ask for our gentle, non-toxic product line for households with toddlers, allergies, or family pets—always paired with commercial HEPA filtration.',
      },
      {
        badge: 'Renovated Ranches',
        title: 'Kitchen Islands, Tile Grout & Baseboards',
        detail:
          'From original tiled mid-century baths to newly remodeled open kitchens, we scrub fixtures, polish stone, and hand-wipe woodwork carefully.',
      },
    ],
    recommendedServices: [
      {
        serviceId: 'recurring-residential-cleaning',
        localAngle:
          'Weekly or biweekly 37-point cleaning designed for busy Blossomwood and Medical District families—zero contracts, consistent standards.',
      },
      {
        serviceId: 'deep-house-cleaning',
        localAngle:
          '47-point top-to-bottom reset before holidays, family visits, or kicking off ongoing biweekly service in 35801.',
      },
      {
        serviceId: 'move-in-cleaning',
        localAngle:
          '56-point empty-home sanitization before moving into a purchased or newly renovated Blossomwood residence.',
      },
    ],
    schedulingNote:
      'Direct central Huntsville routing across Blossomwood & the Medical District (35801) Monday–Friday and Saturdays by appointment—zero travel fees.',
    faqs: [
      {
        id: 'faq-nh-blw-1',
        question: 'Can you schedule cleanings around rotating Huntsville Hospital clinical shifts?',
        answer:
          'Yes. Many of our Blossomwood and Medical District clients work 12-hour hospital shifts—we can set consistent weekday windows or coordinate keyless entry while you are on duty.',
        category: 'pricing_booking',
        locationId: 'huntsville-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-nh-blw-2',
        question: 'Do you bring eco-friendly supplies for Blossomwood homes with kids and dogs?',
        answer:
          'Yes—we bring all supplies to every appointment and gladly use non-toxic, pet-safe formulas upon request.',
        category: 'general',
        locationId: 'huntsville-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-nh-blw-3',
        question: 'What is included in a first-time Deep Clean for a Blossomwood home?',
        answer:
          'Our 47-point Deep Clean includes all 37 routine tasks plus hand-wiping baseboards, cabinet fronts, doors, window sills, ceiling fans, oven hood vents, and extra bathroom grout detailing.',
        category: 'service',
        locationId: 'huntsville-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-nh-blw-4',
        question: 'What if something on our checklist gets missed?',
        answer:
          'Every Blossomwood visit is backed by our 48-Hour Happiness Guarantee—let us know within 48 hours and our team returns promptly to re-clean it free of charge.',
        category: 'guarantee_trust',
        locationId: 'huntsville-al',
        publicationStatus: 'published',
      },
    ],
    publicationStatus: 'published',
    lastModified: '2026-12-05',
  },
  {
    slug: 'south-huntsville',
    parentLocationId: 'huntsville-al',
    urlPath: '/huntsville-al/south-huntsville/',
    name: 'South Huntsville',
    displayArea: 'South Huntsville, AL',
    zipCodes: ['35802', '35803'],
    corridors: [
      'Bailey Cove Road, Weatherly Road & Hobbs Road',
      'English Village, Lily Flagg & Mountain Gap',
      'Green Mountain, Aldridge Creek & Riverfront Corridors',
      'Memorial Parkway South & Redstone Gate 3 Access (35802 / 35803)',
    ],
    title: 'House Cleaning in South Huntsville, AL (35802, 35803) | Mojo',
    metaDescription:
      'Insured house cleaning in South Huntsville & English Village (35802, 35803). Recurring, deep, move-in/out & remodel cleaning with 48-hr guarantee.',
    h1: 'House Cleaning Service in South Huntsville, AL (35802 & 35803)',
    eyebrow: 'South Huntsville, English Village & Green Mountain • 35802 / 35803',
    heroLead:
      'Thorough, dependable house cleaning across Bailey Cove Road, Weatherly Road, Hobbs Road, English Village, and Green Mountain in South Huntsville (35802 & 35803). Vetted local crews, all supplies provided, and our 48-Hour Guarantee.',
    primaryQuery: 'house cleaning south huntsville al',
    secondaryQueries: [
      'house cleaners south huntsville 35803',
      'maid service bailey cove huntsville al',
      'deep house cleaning 35803 huntsville',
      'move out cleaning south huntsville al',
    ],
    architectureHeading:
      'Dependable Home Care Along the South Parkway, Bailey Cove & Green Mountain Corridors',
    architectureParagraphs: [
      'Stretching south from Lily Flagg and Weatherly Road down to Hobbs Road, Green Mountain, and the Tennessee River, South Huntsville (35802 and 35803) offers quiet cul-de-sacs, spacious brick ranches, split-level family homes, and easy commutes to Redstone Arsenal Gate 3 and the Aldridge Creek Greenway.',
      'From busy multi-generational family homes near Grissom High School and Challenger Elementary to wooded mountain residences atop Green Mountain and lakeside properties along Ditto Landing, homeowners across 35803 count on repeatable, transparent cleaning rather than guesswork.',
      'Mojo Cleaning sends background-checked, insured two-specialist crews directly to South Huntsville neighborhoods Monday through Friday and Saturdays by appointment—following our documented 37-point Recurring, 47-point Deep, or 56-point Move-In/Move-Out checklists.',
    ],
    careFocusCards: [
      {
        badge: 'Redstone Gate 3 Corridor',
        title: 'PCS Move-In & Move-Out Turnovers',
        detail:
          'Relocating on or off Redstone Arsenal? Our 56-point vacant-home clean covers inside ovens, refrigerators, cabinets, closets, and blinds with itemized receipts.',
      },
      {
        badge: 'Green Mountain & Greenway',
        title: 'Allergen, Pollen & Tracked-Grit Control',
        detail:
          'Commercial HEPA vacuums and damp microfiber mops capture trail dust, pet hair, and mountain pollen cleanly across tile, carpet, and hardwood floors.',
      },
      {
        badge: 'No Contracts, No Surprises',
        title: 'Flexible Recurring & Seasonal Resets',
        detail:
          'Choose weekly, biweekly, or monthly recurring visits in 35802 and 35803—or book a standalone 47-point Deep Clean whenever your home needs a reset.',
      },
    ],
    recommendedServices: [
      {
        serviceId: 'recurring-residential-cleaning',
        localAngle:
          'Dependable weekly, biweekly, or monthly residential maintenance across Bailey Cove, Weatherly Rd, Hobbs Rd, and English Village.',
      },
      {
        serviceId: 'deep-house-cleaning',
        localAngle:
          '47-point top-to-bottom refresh scrubbing bathroom grout, wiping baseboards, cabinet exteriors, blinds, and ceiling fans throughout 35803.',
      },
      {
        serviceId: 'move-out-cleaning',
        localAngle:
          'Inspection-ready 56-point turnover cleaning for South Huntsville rentals, closings, and Redstone Arsenal relocations.',
      },
    ],
    schedulingNote:
      'Direct weekday & Saturday-by-appointment routing across all of South Huntsville (35802 & 35803), including Green Mountain—zero travel fees.',
    faqs: [
      {
        id: 'faq-nh-shsv-1',
        question: 'Do you cover all of ZIP code 35803, including Green Mountain and Hobbs Road?',
        answer:
          'Yes! All of South Huntsville (35802 and 35803)—including Bailey Cove, Weatherly Rd, English Village, Hobbs Rd, Mountain Gap, and Green Mountain—is in our core service area with zero travel surcharge.',
        category: 'location',
        locationId: 'huntsville-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-nh-shsv-2',
        question: 'Can I book a one-time Deep Clean in South Huntsville without a recurring contract?',
        answer:
          'Yes. You can book a standalone 47-point Deep House Cleaning anytime with zero recurring obligation, or transition to biweekly maintenance afterward.',
        category: 'pricing_booking',
        locationId: 'huntsville-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-nh-shsv-3',
        question: 'Do you provide receipts for South Huntsville lease-end move-out inspections?',
        answer:
          'Yes—every 56-point Move-Out Cleaning comes with an itemized digital receipt detailing interior oven, refrigerator, cabinet, and blind cleaning.',
        category: 'service',
        locationId: 'huntsville-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-nh-shsv-4',
        question: 'How do I request a quote for my South Huntsville home?',
        answer:
          'Fill out the quick quote form below or call/text (256) 418-8199 with your bedroom/bathroom count and preferred service tier for a transparent custom estimate.',
        category: 'pricing_booking',
        locationId: 'huntsville-al',
        publicationStatus: 'published',
      },
    ],
    publicationStatus: 'published',
    lastModified: '2026-12-05',
  },
  {
    slug: 'clift-farm',
    parentLocationId: 'madison-al',
    urlPath: '/madison-al/clift-farm/',
    name: 'Clift Farm',
    displayArea: 'Clift Farm, Madison, AL',
    zipCodes: ['35757'],
    corridors: [
      'Clift Farm Master-Planned Community & Highway 72',
      'Balch Road & Browns Ferry Road Corridor (35757)',
      'North Madison New-Construction Subdivisions',
      'Burgreen Road & East Limestone Border',
    ],
    title: 'House Cleaning in Clift Farm, Madison, AL (35757) | Mojo',
    metaDescription:
      'Insured house cleaning in Clift Farm, Madison (35757). New-build post-construction dust removal, recurring upkeep & 47-pt deep cleans.',
    h1: 'House Cleaning Service in Clift Farm, Madison, AL (35757)',
    eyebrow: 'Clift Farm & Highway 72 Corridor • Madison (35757)',
    heroLead:
      'Modern, checklist-driven house cleaning for brand-new homes, townhomes, and active family residences in Clift Farm and North Madison (35757). HEPA post-construction dust extraction, streak-free LVP & quartz care, and our 48-Hour Guarantee.',
    primaryQuery: 'house cleaning clift farm madison al',
    secondaryQueries: [
      'post construction cleaning clift farm madison',
      'house cleaners 35757 madison al',
      'move in cleaning clift farm madison',
      'biweekly house cleaning clift farm al',
    ],
    architectureHeading:
      'Built for Clift Farm New Construction, Open Quartz Kitchens & Active 35757 Families',
    architectureParagraphs: [
      'Clift Farm has quickly become one of Madison’s flagship master-planned communities—combining modern farmhouse architecture, wide open-concept kitchen islands, luxury vinyl plank (LVP) and engineered hardwood flooring, and walkability along the Highway 72 corridor in ZIP 35757.',
      'With ongoing phase development nearby, Clift Farm homeowners frequently deal with fine red-clay and construction dust settling onto window sills, recessed lighting, dark cabinetry, and brand-new floors. Standard quick-clean mops leave streaky haze on LVP and dull new quartz finishes.',
      'Mojo Cleaning dispatches vetted Madison teams into Clift Farm (35757) with commercial HEPA vacuums, clean color-coded microfiber pads, and scratch-safe neutral formulas—whether you need post-construction detailing before move-in day or dependable biweekly recurring care.',
    ],
    careFocusCards: [
      {
        badge: 'Clift Farm New Builds',
        title: 'HEPA Drywall Dust & Cabinet Detailing',
        detail:
          'We extract fine sheetrock dust from inside new kitchen cabinets, butler’s pantries, closet shelving, air vents, and floor seams prior to unpacking.',
      },
      {
        badge: 'Modern Finishes',
        title: 'Quartz Islands, Matte Hardware & LVP Floors',
        detail:
          'Residue-free neutral floor care and non-abrasive microfiber polishing keep Clift Farm’s bright white/dark cabinetry, matte-black fixtures, and LVP spotless.',
      },
      {
        badge: 'Busy Madison Families',
        title: 'Consistent Biweekly & Deep Resets',
        detail:
          'Flexible recurring plans without long-term contracts keep open living spaces, mudrooms, playrooms, and multi-bath layouts guest-ready every week.',
      },
    ],
    recommendedServices: [
      {
        serviceId: 'post-construction-cleaning',
        localAngle:
          'Tailored for newly finished Clift Farm homes and North Madison builds—multi-pass HEPA dust extraction and scratch-safe glass/fixture detailing.',
      },
      {
        serviceId: 'recurring-residential-cleaning',
        localAngle:
          'Weekly or biweekly 37-point upkeep keeping busy Clift Farm kitchens, mudrooms, staircases, and bathrooms consistently fresh.',
      },
      {
        serviceId: 'move-in-cleaning',
        localAngle:
          '56-point empty-home sanitization covering inside every cabinet, drawer, closet, oven, and refrigerator before moving trucks arrive in 35757.',
      },
    ],
    schedulingNote:
      'Regular Madison dispatch routes across Clift Farm & ZIP 35757 Monday–Friday (8:00 AM – 6:00 PM) and Saturdays by appointment.',
    faqs: [
      {
        id: 'faq-nh-cf-1',
        question: 'Do you offer post-construction cleaning for brand-new homes in Clift Farm?',
        answer:
          'Yes! Clift Farm and Highway 72 (35757) are among our busiest Madison post-construction routes. We remove fine drywall dust from inside cabinets, closets, vents, and brand-new LVP/hardwood floors.',
        category: 'service',
        locationId: 'madison-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-nh-cf-2',
        question: 'How do you clean LVP flooring and quartz countertops without leaving streaks?',
        answer:
          'We HEPA-vacuum dust thoroughly first, then damp-mop with a residue-free pH-neutral solution and clean microfiber pads—avoiding waxy polishes or harsh chemicals.',
        category: 'service',
        locationId: 'madison-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-nh-cf-3',
        question: 'Can we start with a Deep Clean and move to biweekly recurring service in Clift Farm?',
        answer:
          'Yes—many Clift Farm families kick off with a 47-point Deep Clean to establish a spotless baseline, then switch to affordable biweekly 37-point recurring visits.',
        category: 'pricing_booking',
        locationId: 'madison-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-nh-cf-4',
        question: 'Is Mojo Cleaning insured and guaranteed for Clift Farm residences?',
        answer:
          'Yes. Mojo Cleaning LLC is fully insured, bonded, and background-checked, and every Clift Farm appointment is backed by our 48-Hour Happiness Guarantee.',
        category: 'guarantee_trust',
        locationId: 'madison-al',
        publicationStatus: 'published',
      },
    ],
    publicationStatus: 'published',
    lastModified: '2026-12-05',
  },
  {
    slug: 'town-madison',
    parentLocationId: 'madison-al',
    urlPath: '/madison-al/town-madison/',
    name: 'Town Madison & Zierdt Road',
    displayArea: 'Town Madison, Madison, AL',
    zipCodes: ['35756'],
    corridors: [
      'Town Madison, St. Louis Street & Toyota Field Area',
      'Zierdt Road & Edgewater Residential Communities',
      'Redstone Arsenal Gate 7 & I-565 Corridor',
      'County Line Road & West Madison (35756)',
    ],
    title: 'House Cleaning in Town Madison & Zierdt Rd, AL (35756) | Mojo',
    metaDescription:
      'Insured house cleaning in Town Madison, Edgewater & Zierdt Rd (35756). Townhomes, new builds, Redstone PCS move-out & biweekly service.',
    h1: 'House Cleaning Service in Town Madison & Zierdt Road (35756)',
    eyebrow: 'Town Madison, Edgewater & Gate 7 • Madison (35756)',
    heroLead:
      'Reliable, insured residential cleaning for modern townhomes, new-build homes, and Edgewater residences along Town Madison and Zierdt Road (35756). Ideal for Redstone Arsenal Gate 7 commuters, PCS turnovers, and busy households.',
    primaryQuery: 'house cleaning town madison zierdt road',
    secondaryQueries: [
      'house cleaners 35756 madison al',
      'move out cleaning town madison al',
      'post construction cleaning 35756 madison',
      'maid service edgewater madison al',
    ],
    architectureHeading:
      'Designed for Town Madison Townhomes, Edgewater Homes & Redstone Gate 7 Relocations',
    architectureParagraphs: [
      'Positioned right off I-565 between Redstone Arsenal Gate 7 and Huntsville International Airport, Town Madison and the Zierdt Road corridor (35756) combine brand-new walkable urban townhomes near Toyota Field with lakeside family neighborhoods like Edgewater and rapidly expanding County Line Road subdivisions.',
      'Between military and defense-contractor PCS moves, brand-new townhome closings, and frequent business travel out of HSV Airport, 35756 households rely on punctual, trustworthy crews who handle smart-lock entry smoothly and leave zero checklist details undone.',
      'Whether you need multi-pass HEPA post-construction dust removal in a new Town Madison build, an inspection-ready 56-point Move-Out turnover for a Zierdt Road rental, or steady biweekly maintenance, Mojo Cleaning delivers transparent quotes and our 48-Hour Guarantee.',
    ],
    careFocusCards: [
      {
        badge: 'Redstone Gate 7 & Airport',
        title: 'PCS Move-In & Move-Out Specialists',
        detail:
          'Our 56-point vacant-home turnover sanitizes inside ovens, refrigerators, cabinets, drawers, closets, and blinds—complete with itemized landlord receipts.',
      },
      {
        badge: 'Urban Townhomes',
        title: 'Multi-Level Stair & Open Kitchen Care',
        detail:
          'Lightweight HEPA vacuums and detail microfiber kits keep three-story Town Madison stairs, balconies/sliders, quartz counters, and baths crisp.',
      },
      {
        badge: 'West Madison Growth',
        title: 'Post-Construction Dust Extraction (35756)',
        detail:
          'Closing on a new home along Zierdt Rd or County Line Rd? We remove fine builder dust safely before your movers unload a single box.',
      },
    ],
    recommendedServices: [
      {
        serviceId: 'recurring-residential-cleaning',
        localAngle:
          'Consistent weekly or biweekly 37-point cleaning for busy commuters and travelers along Town Madison, Zierdt Rd, and Edgewater.',
      },
      {
        serviceId: 'move-out-cleaning',
        localAngle:
          '56-point inspection-ready move-out cleaning for 35756 rentals, townhomes, and Redstone PCS relocations with itemized receipts.',
      },
      {
        serviceId: 'post-construction-cleaning',
        localAngle:
          'HEPA drywall dust removal and cabinet interior detailing for brand-new Town Madison and County Line Rd builds.',
      },
    ],
    schedulingNote:
      'Full weekday and Saturday-by-appointment service across Town Madison, Edgewater, Zierdt Rd & ZIP 35756.',
    faqs: [
      {
        id: 'faq-nh-tm-1',
        question: 'Do you clean multi-story townhomes in Town Madison and homes in Edgewater?',
        answer:
          'Yes! Our Madison crews regularly clean modern townhomes near Toyota Field as well as single-family residences throughout Edgewater, Zierdt Road, and County Line Road (35756).',
        category: 'location',
        locationId: 'madison-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-nh-tm-2',
        question: 'Can you complete a Move-Out Clean with a receipt for our Redstone PCS lease?',
        answer:
          'Yes. Our 56-point Move-Out Cleaning covers every high-scrutiny inspection item (inside oven, fridge, cabinets, closets, blinds, baseboards) and includes an itemized receipt.',
        category: 'service',
        locationId: 'madison-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-nh-tm-3',
        question: 'Can I share a smart-lock code while commuting into Redstone Gate 7?',
        answer:
          'Absolutely. Most 35756 clients use keypad or garage-code entry so our vetted team cleans while you are on base or traveling.',
        category: 'location',
        locationId: 'madison-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-nh-tm-4',
        question: 'Do you offer post-construction cleaning in ZIP 35756?',
        answer:
          'Yes—we remove fine drywall dust from new cabinets, vents, windows, and LVP/hardwood floors across Town Madison and West Madison.',
        category: 'service',
        locationId: 'madison-al',
        publicationStatus: 'published',
      },
    ],
    publicationStatus: 'published',
    lastModified: '2026-12-05',
  },
  {
    slug: 'rainbow-mountain',
    parentLocationId: 'madison-al',
    urlPath: '/madison-al/rainbow-mountain/',
    name: 'Rainbow Mountain & Hughes Road',
    displayArea: 'Rainbow Mountain, Madison, AL',
    zipCodes: ['35758'],
    corridors: [
      'Rainbow Mountain, Stoneway Trail & Plaza Boulevard',
      'Hughes Road, Mill Creek & Gillespie Road',
      'Historic Downtown Madison & Sullivan Street',
      'Eastview Drive & Bob Jones High School Corridor (35758)',
    ],
    title: 'House Cleaning in Rainbow Mountain, Madison (35758) | Mojo',
    metaDescription:
      'Insured house cleaning in Rainbow Mountain, Hughes Rd & Mill Creek, Madison (35758). Multi-level family homes, deep cleans & 48-hr guarantee.',
    h1: 'House Cleaning Service in Rainbow Mountain & Hughes Rd, Madison',
    eyebrow: 'Rainbow Mountain, Hughes Rd & Mill Creek • Madison (35758)',
    heroLead:
      'Thorough, checklist-backed house cleaning for established two-story family homes, wooded Rainbow Mountain properties, and Hughes Road subdivisions in ZIP 35758. Background-checked crews, supplies included, and our 48-Hour Guarantee.',
    primaryQuery: 'house cleaning rainbow mountain madison al',
    secondaryQueries: [
      'house cleaners 35758 madison al',
      'maid service hughes road madison al',
      'deep house cleaning mill creek madison al',
      'recurring cleaning rainbow mountain 35758',
    ],
    architectureHeading:
      'Multi-Level Mastery for Established Madison Homes Around Rainbow Mountain & Hughes Road',
    architectureParagraphs: [
      'The heart of ZIP code 35758—spanning wooded hillside homes around Rainbow Mountain Nature Preserve, established brick neighborhoods off Hughes Road and Gillespie Road, Mill Creek subdivisions, and Historic Downtown Madison—features generous two-story family floor plans with bonus rooms, 3 to 4+ bathrooms, and active family kitchens.',
      'When weekdays are packed with Madison City Schools activities, Research Park commutes, and household upkeep, dust builds up fast along upstairs bonus-room blinds, staircases, ceiling fans, and kitchen cabinet fronts.',
      'Mojo Cleaning brings a calm, methodical two-specialist process to 35758 homes: every surface is addressed according to your written 37-point Recurring, 47-point Deep, or 56-point Move-In/Move-Out checklist—backed by full liability insurance and our 48-Hour Happiness Guarantee.',
    ],
    careFocusCards: [
      {
        badge: 'Two-Story Floor Plans',
        title: 'Bonus Rooms, Stairs & Multiple Bathrooms',
        detail:
          'We clean systematically from top floor to main level—detailing kids’ baths, master glass showers, stair railings, and high-traffic family kitchens.',
      },
      {
        badge: 'Rainbow Mountain Woods',
        title: 'Pollen, Dust & Pet-Hair HEPA Extraction',
        detail:
          'Wooded lots near Rainbow Mountain bring spring pollen and fine outdoor grit—our HEPA vacuums and damp microfiber cloths trap allergens cleanly.',
      },
      {
        badge: 'Kitchen & Bath Remodels',
        title: '47-Point Deep & Post-Renovation Care',
        detail:
          'Updating an established 35758 home? Our deep and post-remodel teams scrub grout, wipe cabinet fronts, and clear fine drywall dust safely.',
      },
    ],
    recommendedServices: [
      {
        serviceId: 'recurring-residential-cleaning',
        localAngle:
          'Weekly or biweekly 37-point care built for busy Madison City Schools families across Rainbow Mountain, Hughes Rd, and Mill Creek.',
      },
      {
        serviceId: 'deep-house-cleaning',
        localAngle:
          '47-point top-to-bottom reset detailing baseboards, cabinet fronts, blinds, vents, and multi-bath tile throughout 35758.',
      },
      {
        serviceId: 'move-out-cleaning',
        localAngle:
          '56-point empty-home cleaning for sellers and renters moving within or relocating from central Madison (35758).',
      },
    ],
    schedulingNote:
      'Consistent central Madison routing across Rainbow Mountain, Hughes Rd, Mill Creek & Downtown Madison (35758) Monday–Friday and Saturdays by appointment.',
    faqs: [
      {
        id: 'faq-nh-rm-1',
        question: 'Can I customize which upstairs rooms are cleaned in my 35758 two-story home?',
        answer:
          'Yes! Every Mojo Cleaning recurring plan is flexible—you can include all rooms on every visit or rotate upstairs guest bedrooms and bonus rooms to fit your budget.',
        category: 'pricing_booking',
        locationId: 'madison-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-nh-rm-2',
        question: 'Do you serve all neighborhoods along Hughes Road, Gillespie Road, and Mill Creek?',
        answer:
          'Yes—all of ZIP 35758 including Rainbow Mountain, Hughes Rd, Gillespie Rd, Mill Creek, Balch Rd, and Downtown Madison is in our verified Madison service area.',
        category: 'location',
        locationId: 'madison-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-nh-rm-3',
        question: 'Do your Madison cleaners bring their own HEPA vacuums and supplies?',
        answer:
          'Yes—our insured team arrives completely equipped with HEPA vacuums, clean color-coded microfiber cloths, and surface-safe cleaners (including eco-friendly options upon request).',
        category: 'general',
        locationId: 'madison-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-nh-rm-4',
        question: 'Are there long-term contracts for recurring house cleaning in 35758?',
        answer:
          'Never. You can pause, adjust frequency, or reschedule with 24–48 hours’ notice anytime.',
        category: 'pricing_booking',
        locationId: 'madison-al',
        publicationStatus: 'published',
      },
    ],
    publicationStatus: 'published',
    lastModified: '2026-12-05',
  },
  {
    slug: 'mcmullen-cove',
    parentLocationId: 'hampton-cove-al',
    urlPath: '/hampton-cove-al/mcmullen-cove/',
    name: 'McMullen Cove',
    displayArea: 'McMullen Cove, Gurley / Hampton Cove, AL',
    zipCodes: ['35763'],
    corridors: [
      'McMullen Cove Gated Community & Mountain Estates',
      'Sutton Road & Cecil Ashburn Drive Approach',
      'Little Mountain & Hampton Cove Golf Corridor (35763)',
      'Custom Estate & Mountain-View Streets',
    ],
    title: 'House Cleaning in McMullen Cove, AL (35763) | Mojo Cleaning',
    metaDescription:
      'Insured estate house cleaning in McMullen Cove & Hampton Cove (35763). Gated access, natural stone & glass care, 56-pt checklist & guarantee.',
    h1: 'House Cleaning Service in McMullen Cove, Alabama (35763)',
    eyebrow: 'McMullen Cove Gated Estates • Over the Mountain (35763)',
    heroLead:
      'Unhurried, detail-focused residential house cleaning for custom gated estates in McMullen Cove (35763). Vetted two-specialist crews experienced with natural stone, chef’s kitchens, glass pendant fixtures, and secure gate coordination.',
    primaryQuery: 'house cleaning mcmullen cove al',
    secondaryQueries: [
      'house cleaners mcmullen cove 35763',
      'luxury home cleaning mcmullen cove huntsville',
      'deep house cleaning mcmullen cove al',
      'move in cleaning mcmullen cove 35763',
    ],
    architectureHeading:
      'Precision Care for Custom Estates, Chef’s Kitchens & Natural Stone in McMullen Cove',
    architectureParagraphs: [
      'Nestled against the mountain ridges just east of Hampton Cove, McMullen Cove (35763) is renowned for expansive custom residences—typically spanning 3,200 to 6,000+ square feet with butler’s pantries, natural marble and quartz waterfall islands, wide-plank white oak floors, soaring glass windows, and multi-head frameless showers.',
      'Large architectural homes cannot be maintained properly with rushed checklist shortcuts or harsh all-purpose sprays. Acidic bathroom cleaners can etch marble vanities, and dirty mop heads leave visible streaks across wide sunlit planks.',
      'Mojo Cleaning brings a quiet, hospitality-level standard into McMullen Cove: background-checked, insured two-specialist teams using pH-appropriate stone care, fresh color-coded microfiber systems, customizable suite rotations, and secure gate-access coordination backed by our 48-Hour Happiness Guarantee.',
    ],
    careFocusCards: [
      {
        badge: 'Gated Community Access',
        title: 'Seamless Gate-Pass & Smart-Lock Coordination',
        detail:
          'Our Hampton Cove dispatch routes already serve McMullen Cove weekly, keeping your gate pass and entry instructions stored securely for punctual arrivals.',
      },
      {
        badge: 'Luxury Finish Protection',
        title: 'Marble, Quartz, Glass Pendants & White Oak',
        detail:
          'We hand-polish glass kitchen pendants, detail butler’s pantries, use pH-neutral stone cleaners, and accommodate any specialty stone/wood conditioner you prefer.',
      },
      {
        badge: '3,500–6,000+ Sq. Ft. Plans',
        title: 'Custom Main-Level & Guest-Suite Rotation',
        detail:
          'Focus recurring visits on active kitchen, living, and primary suites while rotating upstairs guest bedrooms or media rooms on your preferred schedule.',
      },
    ],
    recommendedServices: [
      {
        serviceId: 'recurring-residential-cleaning',
        localAngle:
          'Custom-scoped weekly or biweekly care designed for expansive McMullen Cove estates—protecting stone, glass, and custom millwork.',
      },
      {
        serviceId: 'deep-house-cleaning',
        localAngle:
          '47-point architectural deep detailing covering coffered trim, tall baseboards, cabinet fronts, overhead glass fixtures, and frameless shower glass.',
      },
      {
        serviceId: 'move-in-cleaning',
        localAngle:
          '56-point empty-estate sanitization covering chef’s kitchens, butler’s pantries, walk-in closets, double ovens, and refrigerators prior to move-in.',
      },
    ],
    schedulingNote:
      'Dedicated over-the-mountain routing into McMullen Cove & Hampton Cove (35763) Monday–Friday (8:00 AM – 6:00 PM) and Saturdays by appointment.',
    faqs: [
      {
        id: 'faq-nh-mmc-1',
        question: 'Can your team coordinate gated entry inside McMullen Cove?',
        answer:
          'Yes. We maintain regular routes in McMullen Cove and Hampton Cove (35763) and securely store your gate entry or smart-lock instructions for smooth, reliable arrivals.',
        category: 'location',
        locationId: 'hampton-cove-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-nh-mmc-2',
        question: 'Are your cleaners trained on natural marble, honed quartz, and brass hardware?',
        answer:
          'Yes. We avoid abrasive pads and acidic sprays on natural stone and custom metals—and if you prefer a specific stone sealer or wood product on a counter or island, we gladly use it.',
        category: 'service',
        locationId: 'hampton-cove-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-nh-mmc-3',
        question: 'How do you price larger 4,000+ sq. ft. estates in McMullen Cove?',
        answer:
          'Every estate receives a custom written estimate based on exact active square footage, bathroom count, and whether unused guest suites are rotated—never a rushed guess.',
        category: 'pricing_booking',
        locationId: 'hampton-cove-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-nh-mmc-4',
        question: 'Do you offer Post-Construction Cleaning for new custom builds in McMullen Cove?',
        answer:
          'Yes—our multi-pass HEPA drywall dust removal and scratch-safe fixture/glass detailing prepare brand-new McMullen Cove estates for seamless move-in.',
        category: 'service',
        locationId: 'hampton-cove-al',
        publicationStatus: 'published',
      },
    ],
    publicationStatus: 'published',
    lastModified: '2026-12-05',
  },
];

export const NEIGHBORHOODS_BY_SLUG: Record<NeighborhoodSlug, NeighborhoodEntity> =
  NEIGHBORHOODS_DATA.reduce(
    (acc, item) => {
      acc[item.slug] = item;
      return acc;
    },
    {} as Record<NeighborhoodSlug, NeighborhoodEntity>
  );

export function getNeighborhoodsForLocation(locationId: LocationId): NeighborhoodEntity[] {
  return NEIGHBORHOODS_DATA.filter((n) => n.parentLocationId === locationId);
}
