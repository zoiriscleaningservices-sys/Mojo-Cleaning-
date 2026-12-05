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
  | 'big-cove';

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
