import type { LocationServiceEntity } from '../../entities';

/**
 * ONE-TIME HOUSE CLEANING — 15-TOWN SERVICE-LOCATION ENTITIES
 * Standalone 37-point Standard Reset or 47-point Deep Detail Reset with zero
 * recurring contract across all 15 verified North Alabama service areas.
 */
export const ONE_TIME_HOUSE_CLEANING_SERVICE_LOCATIONS: LocationServiceEntity[] = [
  // 1. Huntsville, AL
  {
    id: 'huntsville-al__one-time-house-cleaning',
    serviceId: 'one-time-house-cleaning',
    locationId: 'huntsville-al',
    urlPath: '/huntsville-al/services/one-time-house-cleaning/',
    isAvailable: true,
    publicationStatus: 'published',
    headline: 'One-Time House Cleaning in Huntsville, Alabama',
    subheadline:
      'Standalone 37-point or 47-point residential resets across Huntsville (35801–35811) with zero recurring obligation—dispatched directly from our Rocket City hub.',
    introParagraphs: [
      'A packed engineering deadline at Cummings Research Park, a stretch of double shifts near the Huntsville Hospital Medical District, or last-minute relatives flying in to visit Twickenham and Five Points can turn routine housework into an uphill climb. Mojo Cleaning offers standalone One-Time House Cleaning across Huntsville so you can hit refresh in a single visit without committing to an ongoing subscription.',
      'Choose a 37-point Standard Reset when your home already has a solid baseline, or step up to our 47-point Deep Detail Reset to include hand-wiped baseboards, cabinet exteriors, interior doors, and thorough shower descaling. Headquartered right here in Huntsville, our insured, background-checked two-specialist crews bring commercial HEPA vacuums, fresh color-coded microfiber, and surface-safe cleaners straight to your door.',
    ],
    localCustomerGuidance:
      'In older Huntsville homes around Twickenham, Old Town, and Five Points (35801), we rely on low-moisture microfiber pads and pH-neutral products for heart-pine and hardwood floors. For larger family residences in Blossomwood, Jones Valley, South Huntsville, and Village of Providence (35802, 35803, 35806), let us know which living zones or guest baths matter most so we focus time where you feel it immediately.',
    neighborhoodSpotlight: [
      'Downtown Huntsville, Twickenham & Old Town (35801)',
      'Blossomwood, Five Points & Monte Sano Foothills (35801)',
      'Jones Valley, Valley Hill & South Huntsville (35802, 35803)',
      'Village of Providence, Research Park & West Huntsville (35805, 35806)',
      'North & Northeast Huntsville / Mt. Carmel Corridor (35810, 35811)',
    ],
    whyLocalHomeownersChoose: [
      {
        title: 'Zero Contract or Recurring Pressure',
        detail:
          'Schedule a single Huntsville appointment for hosting, travel recovery, or trying out our standards with no ongoing commitment.',
      },
      {
        title: 'Two Clear Checklist Tiers',
        detail:
          'Pick the 37-point Standard Reset for upkeep-level homes or the 47-point Deep Detail Reset when trim, doors, and tile need hands-on work.',
      },
      {
        title: 'Protected by Our 48-Hour Guarantee',
        detail:
          'Walk through your freshly cleaned Huntsville rooms knowing any missed checklist detail reported within 48 hours earns a complimentary re-clean.',
      },
    ],
    includedSummary: [
      'Kitchen sanitization: counters, backsplash, sink, stovetop, microwave interior/exterior, appliance fronts, and floors',
      'Full bathroom disinfection: showers, tubs, glass doors, toilets, vanities, mirrors, fixtures, and scrubbed tile',
      'Living spaces & bedrooms: cobweb clearing, fan and furniture dusting, neat bed making, HEPA vacuuming, and damp mopping',
    ],
    localSchedulingNote:
      'Dispatched from our Huntsville hub Monday through Friday (8:00 AM–6:00 PM) and Saturdays by appointment across 35801–35811; closed Sundays.',
    image: {
      src: '/images/team-living-room.jpg',
      webp: '/images/team-living-room.webp',
      webpMobile: '/images/team-living-room-640w.webp',
      alt: 'Two Mojo Cleaning specialists completing a one-time living room and kitchen clean in Huntsville, AL',
      width: 1280,
      height: 714,
      caption: 'Contract-free one-time house cleaning across Huntsville ZIP codes 35801–35811.',
    },
    faqs: [
      {
        id: 'faq-sl-hsv-otc-1',
        question: 'Can I book a single house cleaning in Huntsville without starting a recurring plan?',
        answer:
          'Yes. One-Time House Cleaning is designed specifically for Huntsville households that want one thorough appointment without signing up for weekly, bi-weekly, or monthly service.',
        category: 'service_location',
        serviceId: 'one-time-house-cleaning',
        locationId: 'huntsville-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-hsv-otc-2',
        question: 'How do I decide between the 37-point and 47-point one-time reset for my Huntsville home?',
        answer:
          'If surfaces have been detailed within the last month, the 37-point Standard Reset covers kitchens, baths, dusting, and floors cleanly. If baseboards, cabinet doors, or Monte Sano pollen buildup need attention, choose the 47-point Deep Detail Reset.',
        category: 'service_location',
        serviceId: 'one-time-house-cleaning',
        locationId: 'huntsville-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-hsv-otc-3',
        question: 'Can I pair inside-oven or inside-fridge detailing with a one-time Huntsville visit?',
        answer:
          'Yes. Mention inside-oven, inside-refrigerator, interior blinds, or laundry add-ons in your quote request so we allocate the right time and bring dedicated tools.',
        category: 'service_location',
        serviceId: 'one-time-house-cleaning',
        locationId: 'huntsville-al',
        publicationStatus: 'published',
      },
    ],
    seo: {
      title: 'One-Time House Cleaning in Huntsville, AL | Mojo Cleaning',
      metaDescription:
        'Book contract-free one-time house cleaning in Huntsville, AL (35801–35811). 37- or 47-pt checklist, supplies included & 48-hr guarantee.',
      canonicalPath: '/huntsville-al/services/one-time-house-cleaning/',
      primaryIntent: 'Book a standalone one-time house cleaning in Huntsville, AL',
      primaryQuery: 'one time house cleaning huntsville al',
      secondaryQueries: [
        'single visit house cleaning huntsville al',
        'one off maid service huntsville al',
        'no contract house cleaners 35801',
      ],
    },
  },

  // 2. Madison, AL
  {
    id: 'madison-al__one-time-house-cleaning',
    serviceId: 'one-time-house-cleaning',
    locationId: 'madison-al',
    urlPath: '/madison-al/services/one-time-house-cleaning/',
    isAvailable: true,
    publicationStatus: 'published',
    headline: 'One-Time House Cleaning in Madison, Alabama',
    subheadline:
      'Single-visit home resets across Madison (35756, 35757, 35758) for busy school calendars, hosting weekends, and fresh starts—no contract attached.',
    introParagraphs: [
      'Between school schedules, evening practices at Dublin Park or Palmer Park, and work drives along I-565 and Highway 72, even well-kept two-story Madison homes fall behind occasionally. When you just want the entire house brought back to crisp condition in one afternoon, Mojo Cleaning dispatches insured two-specialist crews from our Huntsville headquarters straight to your Madison driveway.',
      'Every standalone appointment gives you the flexibility to choose a 37-point Standard Reset or a 47-point Deep Detail Reset that hand-wipes trim, cabinet doors, and bathroom tile. We bring commercial HEPA vacuums, clean color-coded microfiber, and eco-friendly options upon request—leaving zero supplies for you to hunt down before we arrive.',
    ],
    localCustomerGuidance:
      'Many residences in Clift Farm (35757), Town Madison (35756), and Rainbow Mountain / Hughes Road (35758) feature 3-to-5 bedrooms, oversized quartz islands, and upstairs bonus rooms. Let us know if you would like our crew to skip unused bedrooms and concentrate extra effort on kitchens, primary baths, stairs, and high-traffic family spaces.',
    neighborhoodSpotlight: [
      'Clift Farm & Highway 72 Corridor (35757)',
      'Town Madison, Zierdt Road & County Line Road (35756)',
      'Rainbow Mountain, Hughes Road & Historic Downtown Madison (35758)',
      'Mill Creek, Balch Road & Gillespie Road Neighborhoods (35758)',
    ],
    whyLocalHomeownersChoose: [
      {
        title: 'Built Around Two-Story Floor Plans',
        detail:
          'Our two-specialist teams divide upstairs bedrooms and downstairs living spaces systematically so multi-bath Madison homes finish thoroughly.',
      },
      {
        title: 'Pet-Friendly & Non-Toxic on Request',
        detail:
          'HEPA filtration captures pet fur along stairs and rugs, and plant-based, non-toxic formulas are always available when requested.',
      },
      {
        title: 'Easy Keyless Weekday Access',
        detail:
          'Share a smart-lock or garage keypad code before work and walk into a freshly reset Madison home backed by our 48-Hour Happiness Guarantee.',
      },
    ],
    includedSummary: [
      'Complete kitchen reset: islands, counters, sinks, stove burners, microwave inside and out, appliance exteriors, and mopped floors',
      'Multi-bathroom sanitizing: glass showers, soaking tubs, vanities, mirrors, toilets, vents, and chrome hardware',
      'Bedrooms, stairs & bonus rooms: thorough surface dusting, ceiling fans, window sills, bed making, and HEPA floor care',
    ],
    localSchedulingNote:
      'Weekday service across Madison 35756, 35757, and 35758 runs Monday–Friday (8:00 AM–6:00 PM), with Saturday slots by appointment; crews travel from Huntsville.',
    image: {
      src: '/images/team-pendant-care.jpg',
      webp: '/images/team-pendant-care.webp',
      webpMobile: '/images/team-pendant-care-640w.webp',
      alt: 'Mojo Cleaning specialist polishing kitchen island pendant lighting during a one-time clean in Madison, AL',
      width: 1280,
      height: 714,
      caption: 'Single-visit home cleaning for Madison households across 35756, 35757, and 35758.',
    },
    faqs: [
      {
        id: 'faq-sl-mad-otc-1',
        question: 'Does Mojo Cleaning cover both Madison County and Limestone County ZIPs for one-time cleans?',
        answer:
          'Yes. Our Huntsville-dispatched crews handle standalone one-time cleanings across all three Madison ZIP codes—35756, 35757, and 35758—including neighborhoods along County Line Road and Heritage Plantation.',
        category: 'service_location',
        serviceId: 'one-time-house-cleaning',
        locationId: 'madison-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-mad-otc-2',
        question: 'Can we book a one-time clean in Madison to test your team before deciding on bi-weekly care?',
        answer:
          'Absolutely. Many Madison families start with a single 37-point or 47-point visit with zero obligation and only switch to recurring service if they decide they want ongoing visits later.',
        category: 'service_location',
        serviceId: 'one-time-house-cleaning',
        locationId: 'madison-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-mad-otc-3',
        question: 'What should our family tidy up before a one-time cleaning crew arrives in Madison?',
        answer:
          'Clearing toys, clothing, and countertop clutter lets our specialists spend the full appointment scrubbing kitchens, sanitizing baths, and detailing floors rather than sorting personal belongings.',
        category: 'service_location',
        serviceId: 'one-time-house-cleaning',
        locationId: 'madison-al',
        publicationStatus: 'published',
      },
    ],
    seo: {
      title: 'One-Time House Cleaning in Madison, AL | Mojo Cleaning',
      metaDescription:
        'Standalone one-time house cleaning in Madison, AL (35756, 35757, 35758). No contracts, 37- or 47-pt checklist, supplies included & 48-hr guarantee.',
      canonicalPath: '/madison-al/services/one-time-house-cleaning/',
      primaryIntent: 'Schedule a one-time residential house cleaning in Madison, AL',
      primaryQuery: 'one time house cleaning madison al',
      secondaryQueries: [
        'one time maid service madison al',
        'single house clean 35758',
        'no contract house cleaning 35757',
      ],
    },
  },

  // 3. Hampton Cove, AL
  {
    id: 'hampton-cove-al__one-time-house-cleaning',
    serviceId: 'one-time-house-cleaning',
    locationId: 'hampton-cove-al',
    urlPath: '/hampton-cove-al/services/one-time-house-cleaning/',
    isAvailable: true,
    publicationStatus: 'published',
    headline: 'One-Time House Cleaning in Hampton Cove, Alabama',
    subheadline:
      'Detail-oriented single-visit home cleaning for Hampton Cove and McMullen Cove (35763) custom homes—surface-safe care with no recurring obligation.',
    introParagraphs: [
      'Hosting weekend visitors over the mountain, preparing for a dinner gathering off the Robert Trent Jones Golf Trail, or resetting a 3,000+ square-foot residence after family travel calls for unhurried workmanship. Mojo Cleaning sends background-checked, insured specialists over Cecil Ashburn Drive from our Huntsville base for standalone One-Time House Cleaning in Hampton Cove (35763).',
      'Custom kitchens with stone islands, double ovens, glass pendant lighting, frameless showers, and wide-plank oak floors benefit from non-abrasive tools and a clear room-by-room plan. Book a 37-point Standard Reset for well-maintained residences or choose the 47-point Deep Detail Reset to hand-wipe baseboards, cabinetry exteriors, doors, and trim in a single visit.',
    ],
    localCustomerGuidance:
      'Homeowners in McMullen Cove, Little Mountain, and Cove Estates often keep guest suites or bonus areas that rarely see daily traffic. Tell us which wings to focus on—such as the chef’s kitchen, butler’s pantry, primary suite, and powder rooms—and share your gate pass or smart-lock entry details when requesting your written estimate.',
    neighborhoodSpotlight: [
      'Hampton Cove Golf & Lake Communities (35763)',
      'McMullen Cove Gated Estates (35763)',
      'Little Mountain, Cove Estates & Cove Creek (35763)',
      'Sutton Road, Deford Mill & Cecil Ashburn Corridor (35763)',
    ],
    whyLocalHomeownersChoose: [
      {
        title: 'Finish-Safe Stone & Hardwood Care',
        detail:
          'We bring pH-appropriate cleaners and fresh microfiber cloths suited to marble vanities, quartz islands, brass hardware, and wide-plank hardwood.',
      },
      {
        title: 'Smooth Gated-Community Coordination',
        detail:
          'Our crews handle McMullen Cove and Hampton Cove gate procedures discreetly, keeping your access notes confidential.',
      },
      {
        title: 'Tailored Room-by-Room Scope',
        detail:
          'Focus a one-time appointment on active main-level spaces or open up the entire home before guests arrive—backed by our 48-Hour Happiness Guarantee.',
      },
    ],
    includedSummary: [
      'Gourmet kitchen detailing: stone counters, islands, sinks, range hoods, microwave inside/out, appliance faces, and floor care',
      'Spa-bath sanitization: frameless glass showers, tubs, marble or quartz vanities, mirrors, fixtures, and tile floors',
      'Living & suite refresh: ceiling fans, sills, woodwork dusting, crisp bed making, HEPA vacuuming, and residue-free damp mopping',
    ],
    localSchedulingNote:
      'Available Monday through Friday (8:00 AM–6:00 PM) and Saturdays by appointment in Hampton Cove (35763); crews travel directly from Huntsville.',
    image: {
      src: '/images/team-pendant-care.jpg',
      webp: '/images/team-pendant-care.webp',
      webpMobile: '/images/team-pendant-care-640w.webp',
      alt: 'Mojo Cleaning specialist detailing glass pendant fixtures in a Hampton Cove, AL kitchen during a one-time visit',
      width: 1280,
      height: 714,
      caption: 'Gentle, finish-safe one-time residential cleaning across Hampton Cove & McMullen Cove (35763).',
    },
    faqs: [
      {
        id: 'faq-sl-hc-otc-1',
        question: 'Can your team coordinate McMullen Cove gate access for a single one-time visit?',
        answer:
          'Yes. Simply provide guest-gate instructions or call-box details when booking your Hampton Cove appointment, and our Huntsville-dispatched crew will arrive smoothly within your scheduled window.',
        category: 'service_location',
        serviceId: 'one-time-house-cleaning',
        locationId: 'hampton-cove-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-hc-otc-2',
        question: 'Can we customize a one-time Hampton Cove clean to prioritize downstairs entertaining spaces?',
        answer:
          'Yes. Many larger 35763 homes skip seldom-used guest suites on a one-time visit so we can spend extra time detailing the kitchen, butler’s pantry, living areas, and primary bath.',
        category: 'service_location',
        serviceId: 'one-time-house-cleaning',
        locationId: 'hampton-cove-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-hc-otc-3',
        question: 'Are your products safe for natural stone vanities and wide-plank hardwood in Hampton Cove?',
        answer:
          'Yes. We use low-moisture microfiber pads and surface-appropriate, non-abrasive solutions—and we gladly use a specialty stone or wood formula you keep on hand if preferred.',
        category: 'service_location',
        serviceId: 'one-time-house-cleaning',
        locationId: 'hampton-cove-al',
        publicationStatus: 'published',
      },
    ],
    seo: {
      title: 'One-Time House Cleaning in Hampton Cove, AL | Mojo Cleaning',
      metaDescription:
        'Custom one-time house cleaning in Hampton Cove & McMullen Cove, AL (35763). Surface-safe 37- or 47-pt clean, no contract & 48-hr guarantee.',
      canonicalPath: '/hampton-cove-al/services/one-time-house-cleaning/',
      primaryIntent: 'Book a standalone one-time house cleaning in Hampton Cove, AL',
      primaryQuery: 'one time house cleaning hampton cove al',
      secondaryQueries: [
        'single visit house cleaner hampton cove 35763',
        'one time maid service mcmullen cove al',
        'guest prep house cleaning hampton cove',
      ],
    },
  },

  // 4. Owens Cross Roads, AL
  {
    id: 'owens-cross-roads-al__one-time-house-cleaning',
    serviceId: 'one-time-house-cleaning',
    locationId: 'owens-cross-roads-al',
    urlPath: '/owens-cross-roads-al/services/one-time-house-cleaning/',
    isAvailable: true,
    publicationStatus: 'published',
    headline: 'One-Time House Cleaning in Owens Cross Roads, Alabama',
    subheadline:
      'HEPA-equipped single-visit cleaning across Owens Cross Roads, Big Cove, and Nature’s Cove (35763)—clearing valley dust and red clay without a contract.',
    introParagraphs: [
      'Living along the rapidly growing US-431 and Taylor Road valley means nearby home construction and North Alabama red clay regularly send fine grit across open-concept LVP floors, window ledges, and baseboards. When you need a full residential reset without locking into a monthly plan, Mojo Cleaning brings standalone One-Time House Cleaning straight to Owens Cross Roads (35763).',
      'Our insured two-specialist teams drive out from our Huntsville headquarters equipped with commercial HEPA vacuums, clean color-coded microfiber cloths, and streak-free floor solutions. Pick the 37-point Standard Reset for routine catch-up or select our 47-point Deep Detail Reset when cabinetry exteriors, baseboards, and shower tracks deserve extra elbow grease.',
    ],
    localCustomerGuidance:
      'Modern ranch plans and newer two-story homes around Nature’s Cove, Big Cove, and the Flint River valley often feature expansive luxury vinyl plank and hardwood flooring that quickly shows hazy mop streaks if cleaned improperly. Our dry-to-damp HEPA and pH-neutral microfiber process leaves floors crisp and film-free in one visit.',
    neighborhoodSpotlight: [
      'US-431 Valley Corridor & Owens Cross Roads (35763)',
      'Big Cove & Taylor Road Communities (35763)',
      'Nature’s Cove & Newer Valley Subdivisions (35763)',
      'Flint River & Eastern Madison County Homes (35763)',
    ],
    whyLocalHomeownersChoose: [
      {
        title: 'True HEPA Dust Extraction',
        detail:
          'Captures ultra-fine red clay and neighboring construction dust along thresholds and sills instead of redistributing it into the air.',
      },
      {
        title: 'Streak-Free LVP & Hardwood Care',
        detail:
          'Residue-free damp microfiber mopping keeps modern open-concept flooring across 35763 looking sharp without waxy buildup.',
      },
      {
        title: 'Flexible One-Visit Booking',
        detail:
          'Reserve a single appointment whenever life gets hectic—backed by zero recurring contracts and our 48-Hour Happiness Guarantee.',
      },
    ],
    includedSummary: [
      'Open-concept kitchen care: island counters, backsplash, sink, cooktop, microwave interior/exterior, stainless exteriors, and floor detailing',
      'Bathroom sanitization: tub and shower scrubbing, glass doors, toilets, vanities, mirrors, and tile floor mopping',
      'Full living & bedroom reset: ceiling fans, sills, cobweb clearing, bed making, HEPA edge vacuuming, and pH-neutral mopping',
    ],
    localSchedulingNote:
      'Scheduled Monday–Friday (8:00 AM–6:00 PM) with Saturdays by appointment across Owens Cross Roads (35763); teams travel from Huntsville.',
    image: {
      src: '/images/team-post-construction.jpg',
      webp: '/images/team-post-construction.webp',
      webpMobile: '/images/team-post-construction-640w.webp',
      alt: 'Mojo Cleaning specialist polishing stainless kitchen appliances during a one-time visit in Owens Cross Roads, AL',
      width: 1280,
      height: 714,
      caption: 'One-time residential cleaning with HEPA dust care in Owens Cross Roads (35763).',
    },
    faqs: [
      {
        id: 'faq-sl-ocr-otc-1',
        question: 'Can a one-time clean remove lingering red clay and nearby build dust in Owens Cross Roads?',
        answer:
          'Yes. For active dust on window ledges, baseboards, and cabinet faces, choose the 47-point Deep Detail Reset—our HEPA vacuums and damp microfiber lift fine valley grit cleanly. (For brand-new unoccupied builds, ask about our Post-Construction tier.)',
        category: 'service_location',
        serviceId: 'one-time-house-cleaning',
        locationId: 'owens-cross-roads-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-ocr-otc-2',
        question: 'Do I need to supply LVP floor cleaners for my Owens Cross Roads one-time visit?',
        answer:
          'No. We bring our own pH-neutral, streak-free floor solutions, fresh microfiber pads, and HEPA vacuums, with non-toxic eco-friendly options available on request.',
        category: 'service_location',
        serviceId: 'one-time-house-cleaning',
        locationId: 'owens-cross-roads-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-ocr-otc-3',
        question: 'How far in advance should I request a one-time house cleaning in 35763?',
        answer:
          'Reaching out a week or two ahead gives you the widest choice of weekday windows along our Taylor Road and US-431 routes, though we always check for earlier openings when you have last-minute guests.',
        category: 'service_location',
        serviceId: 'one-time-house-cleaning',
        locationId: 'owens-cross-roads-al',
        publicationStatus: 'published',
      },
    ],
    seo: {
      title: 'One-Time Cleaning in Owens Cross Roads, AL | Mojo Cleaning',
      metaDescription:
        'Book one-time house cleaning in Owens Cross Roads & Big Cove, AL (35763). HEPA dust care, 37- or 47-pt reset, no contracts & 48-hr guarantee.',
      canonicalPath: '/owens-cross-roads-al/services/one-time-house-cleaning/',
      primaryIntent: 'Book a standalone one-time house cleaning in Owens Cross Roads, AL',
      primaryQuery: 'one time house cleaning owens cross roads al',
      secondaryQueries: [
        'single visit house cleaning big cove al',
        'one off maid service 35763',
        'no contract house cleaning owens cross roads',
      ],
    },
  },

  // 5. Athens, AL
  {
    id: 'athens-al__one-time-house-cleaning',
    serviceId: 'one-time-house-cleaning',
    locationId: 'athens-al',
    urlPath: '/athens-al/services/one-time-house-cleaning/',
    isAvailable: true,
    publicationStatus: 'published',
    headline: 'One-Time House Cleaning in Athens, Alabama',
    subheadline:
      'No-contract single-visit house cleaning across Historic Downtown Athens (35611) and East Athens / Canebrake (35613), with all supplies brought to your door.',
    introParagraphs: [
      'Whether you are preparing a classic brick residence near the Courthouse Square for visiting family or catching up on household chores after a demanding stretch of US-72 and I-65 commutes, a standalone visit can reset the entire mood of your home. Mojo Cleaning dispatches insured, background-checked two-specialist teams from our Huntsville headquarters out to Athens homes with zero recurring strings attached.',
      'You decide how deep the reset goes: book our 37-point Standard Reset for well-kept rooms or upgrade to the 47-point Deep Detail Reset when wide baseboards, interior door frames, cabinet fronts, and shower glass call for focused hand detailing. Every cleaner, HEPA vacuum, and fresh microfiber cloth rides in with our crew.',
    ],
    localCustomerGuidance:
      'Athens homes span classic woodwork near Downtown (35611), spacious custom residences around Canebrake and Lindsay Lane (35613), and modern subdivisions off Huntsville-Brownsferry. Let us know if you want inside-oven or inside-refrigerator cleaning added before holiday cooking or hosting, and share keypad or lockbox instructions if you will be at work.',
    neighborhoodSpotlight: [
      'Historic Downtown Athens & Courthouse Square (35611)',
      'Canebrake Golf Community & Lindsay Lane (35613)',
      'East Athens & US-72 Corridor (35613)',
      'I-65 & Huntsville-Brownsferry Neighborhoods (35613)',
    ],
    whyLocalHomeownersChoose: [
      {
        title: 'Covers Both 35611 & 35613',
        detail:
          'Direct Limestone County scheduling from our Huntsville base serves both historic Downtown Athens homes and growing East Athens neighborhoods.',
      },
      {
        title: 'Careful Around Classic & Modern Finishes',
        detail:
          'Gentle damp microfiber protects older hardwood and trim near the Square while leaving modern granite and quartz counters gleaming.',
      },
      {
        title: 'Backed by Our 48-Hour Guarantee',
        detail:
          'No long-term obligation—just a documented checklist and a complimentary return touch-up if anything is missed within 48 hours.',
      },
    ],
    includedSummary: [
      'Kitchen thorough clean: counters, backsplash, sink and faucet, cooktop, microwave interior/exterior, appliance fronts, and floors',
      'Bathroom disinfection: tubs, showers, glass enclosures, toilets, vanities, mirrors, fixtures, and sanitized tile',
      'Living areas & bedrooms: cobweb clearing, ceiling fans, furniture and sill dusting, bed making, HEPA vacuuming, and mopping',
    ],
    localSchedulingNote:
      'Serving Athens ZIP codes 35611 and 35613 Monday–Friday (8:00 AM–6:00 PM) and Saturdays by appointment; teams dispatch from Huntsville with no local storefront.',
    image: {
      src: '/images/team-cabinet-detail.jpg',
      webp: '/images/team-cabinet-detail.webp',
      webpMobile: '/images/team-cabinet-detail-640w.webp',
      alt: 'Mojo Cleaning specialist detailing kitchen cabinetry during a one-time house clean in Athens, AL',
      width: 1280,
      height: 714,
      caption: 'Standalone one-time house cleaning across Athens (35611 & 35613) in Limestone County.',
    },
    faqs: [
      {
        id: 'faq-sl-ath-otc-1',
        question: 'Does Mojo Cleaning travel to both Downtown Athens (35611) and East Athens (35613) for single visits?',
        answer:
          'Yes. Our Huntsville-based teams run scheduled routes across Limestone County serving both 35611 and 35613 for standalone 37-point and 47-point appointments.',
        category: 'service_location',
        serviceId: 'one-time-house-cleaning',
        locationId: 'athens-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-ath-otc-2',
        question: 'Can your crew clean my Athens house while I commute down US-72 or I-65?',
        answer:
          'Yes. Most weekday clients share a smart-lock, garage keypad, or lockbox code stored confidentially in their booking profile so they come home to spotless rooms.',
        category: 'service_location',
        serviceId: 'one-time-house-cleaning',
        locationId: 'athens-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-ath-otc-3',
        question: 'Can I book a one-time Athens visit ahead of Thanksgiving or out-of-town family arriving?',
        answer:
          'Absolutely—pre-guest and pre-holiday resets are among our most requested standalone bookings, and you can easily add interior oven or refrigerator cleaning to the same visit.',
        category: 'service_location',
        serviceId: 'one-time-house-cleaning',
        locationId: 'athens-al',
        publicationStatus: 'published',
      },
    ],
    seo: {
      title: 'One-Time House Cleaning in Athens, AL | Mojo Cleaning',
      metaDescription:
        'Book standalone one-time house cleaning in Athens, AL (35611, 35613). Zero contracts, 37- or 47-pt checklist, supplies included & 48-hr guarantee.',
      canonicalPath: '/athens-al/services/one-time-house-cleaning/',
      primaryIntent: 'Hire a one-time house cleaning service in Athens, AL',
      primaryQuery: 'one time house cleaning athens al',
      secondaryQueries: [
        'one off house cleaning athens al',
        'single visit maid service 35613',
        'no contract home cleaning 35611',
      ],
    },
  },

  // 6. Harvest, AL
  {
    id: 'harvest-al__one-time-house-cleaning',
    serviceId: 'one-time-house-cleaning',
    locationId: 'harvest-al',
    urlPath: '/harvest-al/services/one-time-house-cleaning/',
    isAvailable: true,
    publicationStatus: 'published',
    headline: 'One-Time House Cleaning in Harvest, Alabama',
    subheadline:
      'Single-visit residential resets across Harvest (35749)—built for busy families, muddy driveways, and weekend resets with zero recurring contract.',
    introParagraphs: [
      'Long driveways off Harvest Road, trail walks at Harvest Square Nature Preserve, and daily commutes south on Highway 53 or Wall Triana Highway leave plenty of Northwest Madison County homes ready for a thorough reset. Mojo Cleaning brings standalone One-Time House Cleaning directly to Harvest (35749) so you can reclaim your weekend without committing to an ongoing schedule.',
      'Our insured, background-checked two-specialist teams travel up from our Huntsville headquarters loaded with commercial HEPA vacuums, sanitized color-coded microfiber, and optional non-toxic solutions. Choose the 37-point Standard Reset to freshen well-kept rooms or step up to the 47-point Deep Detail Reset when red-clay entryways, baseboards, doors, and shower tile need extra work.',
    ],
    localCustomerGuidance:
      'Harvest spans older brick ranches on roomy lots along Highway 53 and newer two-story homes with bonus rooms over the garage off Jeff Road, Nick Davis Road, and Old Railroad Bed Road. Let us know when booking if mudrooms, bonus rooms, or heavily used family baths should top our priority list.',
    neighborhoodSpotlight: [
      'Highway 53 / Ardmore Highway & Harvest Road (35749)',
      'Jeff Road & Sparkman School Area (35749)',
      'Wall Triana Highway & Nick Davis Road (35749)',
      'Old Railroad Bed Road & Capshaw Road (35749)',
    ],
    whyLocalHomeownersChoose: [
      {
        title: 'Tackles Red Clay & Rural Pollen',
        detail:
          'HEPA vacuuming and damp microfiber mopping lift tracked-in soil and seasonal pollen from entryways, rugs, and wide main-floor layouts.',
      },
      {
        title: 'All Tools & Supplies Ride With Us',
        detail:
          'Nothing to buy or set out—our crews arrive from Huntsville self-sufficient, with pet-safe, eco-friendly products ready upon request.',
      },
      {
        title: 'Guaranteed Single-Visit Standards',
        detail:
          'Zero recurring contracts, clear written quotes, and our 48-Hour Happiness Guarantee covering every checklist task.',
      },
    ],
    includedSummary: [
      'Kitchen sanitization: countertops, islands, backsplash, sinks, stovetops, microwaves inside/out, appliance faces, and floors',
      'Bathroom restoration: showers, tubs, tile surrounds, toilets, vanities, mirrors, vents, and mopped tile',
      'Living spaces, bedrooms & bonus rooms: fan blades, sills, furniture dusting, neat beds, HEPA vacuuming, and damp mopping',
    ],
    localSchedulingNote:
      'Harvest (35749) one-time appointments run Monday–Friday (8:00 AM–6:00 PM) and Saturdays by appointment; crews dispatch from Huntsville.',
    image: {
      src: '/images/team-living-room.jpg',
      webp: '/images/team-living-room.webp',
      webpMobile: '/images/team-living-room-640w.webp',
      alt: 'Two Mojo Cleaning specialists completing a one-time family room clean in Harvest, AL',
      width: 1280,
      height: 714,
      caption: 'Contract-free one-time house cleaning across Harvest and ZIP 35749.',
    },
    faqs: [
      {
        id: 'faq-sl-hrv-otc-1',
        question: 'Do you cover homes out along Nick Davis Road and Old Railroad Bed Road for a single visit?',
        answer:
          'Yes. Our Harvest routes serve the full 35749 ZIP code, including homes along Jeff Road, Nick Davis Road, Capshaw Road, Old Railroad Bed Road, and the Highway 53 corridor.',
        category: 'service_location',
        serviceId: 'one-time-house-cleaning',
        locationId: 'harvest-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-hrv-otc-2',
        question: 'Can you include our upstairs bonus room over the garage in a Harvest one-time clean?',
        answer:
          'Yes! Just mention your bonus room, loft, or office when requesting your quote so we size the visit accurately and include its dusting and HEPA floor care.',
        category: 'service_location',
        serviceId: 'one-time-house-cleaning',
        locationId: 'harvest-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-hrv-otc-3',
        question: 'Do I have to be at home in Harvest during my one-time appointment?',
        answer:
          'No. Many 35749 homeowners working in Research Park, Madison, or Redstone Arsenal leave a garage keypad or lockbox code so the reset happens smoothly during the workday.',
        category: 'service_location',
        serviceId: 'one-time-house-cleaning',
        locationId: 'harvest-al',
        publicationStatus: 'published',
      },
    ],
    seo: {
      title: 'One-Time House Cleaning in Harvest, AL | Mojo Cleaning',
      metaDescription:
        'Contract-free one-time house cleaning in Harvest, AL (35749). 37- or 47-pt checklist, HEPA vacuums, supplies included & 48-hr guarantee.',
      canonicalPath: '/harvest-al/services/one-time-house-cleaning/',
      primaryIntent: 'Book a standalone one-time house cleaning in Harvest, AL',
      primaryQuery: 'one time house cleaning harvest al',
      secondaryQueries: [
        'single house cleaning visit harvest 35749',
        'one off maid service harvest al',
        'no contract house cleaners harvest al',
      ],
    },
  },

  // 7. Meridianville, AL
  {
    id: 'meridianville-al__one-time-house-cleaning',
    serviceId: 'one-time-house-cleaning',
    locationId: 'meridianville-al',
    urlPath: '/meridianville-al/services/one-time-house-cleaning/',
    isAvailable: true,
    publicationStatus: 'published',
    headline: 'One-Time House Cleaning in Meridianville, Alabama',
    subheadline:
      'Quick-dispatch single-visit cleaning just north of Huntsville in Meridianville (35759)—zero contracts, thorough 37- or 47-point checklists.',
    introParagraphs: [
      'When school drop-offs along Moores Mill Road, evening activities, and daily drives down US-231/431 leave little breathing room for scrubbing showers and mopping open kitchens, a single professional reset makes an instant difference. Sitting right above Huntsville’s northern edge, Meridianville (35759) is an easy, regular dispatch for Mojo Cleaning’s insured two-specialist crews.',
      'You never need an ongoing plan to hire us. Reserve a standalone 37-point Standard Reset to restore baseline freshness, or choose the 47-point Deep Detail Reset to hand-wipe baseboards, interior doors, light switches, and cabinetry exteriors across established brick ranches and newer subdivisions like Lynn Meadows and Walker’s Hill.',
    ],
    localCustomerGuidance:
      'Open-concept homes off Jerrie Lynn Boulevard and Walker Lane often combine quartz counters, stainless appliances, and wide hard floors that show fingerprints and dust fast. Letting our team arrive during daytime school hours via smart lock or garage keypad keeps the reset seamless before everyone gets home.',
    neighborhoodSpotlight: [
      'Moores Mill Road & Lynn Fanning Elementary Area (35759)',
      'Lynn Meadows off Jerrie Lynn Boulevard (35759)',
      'Walker’s Hill & Walker Lane Area (35759)',
      'US-231/431 Corridor Residences (35759)',
    ],
    whyLocalHomeownersChoose: [
      {
        title: 'Short Drive From Our Huntsville Base',
        detail:
          'Meridianville sits minutes up US-231/431 from our headquarters, making weekday standalone scheduling straightforward and punctual.',
      },
      {
        title: 'Transparent Written Quotes',
        detail:
          'Know your exact scope—37-point or 47-point plus any requested appliance or blind add-ons—before our specialists ever arrive.',
      },
      {
        title: '48-Hour Happiness Guarantee',
        detail:
          'Inspect every room at your own pace; if a checklist item falls short, let us know within 48 hours for a complimentary re-clean.',
      },
    ],
    includedSummary: [
      'Kitchen detailing: quartz and granite counters, sinks, stove burners, microwave interior/exterior, appliance fronts, and floors',
      'Bathroom scrubbing: tubs, glass showers, toilets, sinks, mirrors, towel bars, vents, and mopped tile',
      'Living rooms & bedrooms: ceiling fans, blinds/sills dusting, cobweb clearing, made beds, HEPA vacuuming, and damp mopping',
    ],
    localSchedulingNote:
      'Available in Meridianville (35759) Monday–Friday (8:00 AM–6:00 PM) and Saturdays by appointment; closed Sundays.',
    image: {
      src: '/images/team-cabinet-detail.jpg',
      webp: '/images/team-cabinet-detail.webp',
      webpMobile: '/images/team-cabinet-detail-640w.webp',
      alt: 'Mojo Cleaning specialist detailing kitchen cabinets during a one-time visit in Meridianville, AL',
      width: 1280,
      height: 714,
      caption: 'Single-visit residential cleaning for Meridianville homes across ZIP 35759.',
    },
    faqs: [
      {
        id: 'faq-sl-mrv-otc-1',
        question: 'Can I book just one cleaning before hosting guests in Lynn Meadows or Walker’s Hill?',
        answer:
          'Yes. Standalone one-time visits are welcome across every Meridianville neighborhood in 35759 with zero requirement to sign up for ongoing service.',
        category: 'service_location',
        serviceId: 'one-time-house-cleaning',
        locationId: 'meridianville-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-mrv-otc-2',
        question: 'Do your crews bring pet-safe products to Meridianville appointments?',
        answer:
          'Yes. All commercial HEPA vacuums, clean color-coded microfiber, and cleaning formulas are included, and we happily bring non-toxic, eco-friendly solutions whenever requested.',
        category: 'service_location',
        serviceId: 'one-time-house-cleaning',
        locationId: 'meridianville-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-mrv-otc-3',
        question: 'Can I add inside-oven or blind cleaning to a Meridianville one-time reset?',
        answer:
          'Certainly—just mention interior oven, interior refrigerator, or window-blind detailing on your quote request so we build extra time into your written estimate.',
        category: 'service_location',
        serviceId: 'one-time-house-cleaning',
        locationId: 'meridianville-al',
        publicationStatus: 'published',
      },
    ],
    seo: {
      title: 'One-Time Cleaning in Meridianville, AL | Mojo Cleaning',
      metaDescription:
        'Book contract-free one-time house cleaning in Meridianville, AL (35759). 37- or 47-pt checklist, supplies included & 48-hr guarantee.',
      canonicalPath: '/meridianville-al/services/one-time-house-cleaning/',
      primaryIntent: 'Schedule a standalone one-time house cleaning in Meridianville, AL',
      primaryQuery: 'one time house cleaning meridianville al',
      secondaryQueries: [
        'single house cleaning visit 35759',
        'one off maid service meridianville al',
        'no contract cleaners meridianville al',
      ],
    },
  },

  // 8. Hazel Green, AL
  {
    id: 'hazel-green-al__one-time-house-cleaning',
    serviceId: 'one-time-house-cleaning',
    locationId: 'hazel-green-al',
    urlPath: '/hazel-green-al/services/one-time-house-cleaning/',
    isAvailable: true,
    publicationStatus: 'published',
    headline: 'One-Time House Cleaning in Hazel Green, Alabama',
    subheadline:
      'Thorough single-visit cleaning across Hazel Green (35750)—from Townsend Farms and Clearview to rural acreage off Joe Quick and Bobo Section Roads.',
    introParagraphs: [
      'Up north along US-231/431 toward the Tennessee line, open pastures, red-clay yards, and packed weekend calendars around Hazel Green High and the Carriger Road recreation fields can leave floors and sills dusty fast. When your home needs a real top-to-bottom reset without a recurring bill, Mojo Cleaning sends insured two-specialist crews from Huntsville straight up to Hazel Green (35750).',
      'Select our 37-point Standard Reset to restore everyday rooms cleanly, or choose the 47-point Deep Detail Reset when baseboards, cabinet doors, ceiling fans, and bathroom grout need focused attention. We arrive self-sufficient with commercial HEPA vacuums, clean microfiber cloths, and surface-safe cleaners.',
    ],
    localCustomerGuidance:
      'Homes in newer subdivisions like Townsend Farms, Clearview, Forest Glen, and Meadow Crest often focus one-time cleans on open kitchens, mudrooms, and baths, while rural properties along Charity Lane and Bobo Section Road benefit most from our 47-point tier to clear seasonal field dust and pollen from trim and window sills.',
    neighborhoodSpotlight: [
      'US-231/431 Corridor & Hazel Green High Area (35750)',
      'Townsend Farms, Clearview, Forest Glen & Meadow Crest (35750)',
      'Joe Quick Road & Charity Lane (35750)',
      'Bobo Section Road Acreage & Rural Homesites (35750)',
    ],
    whyLocalHomeownersChoose: [
      {
        title: 'Built for Rural & Subdivision Homes Alike',
        detail:
          'Whether cleaning a brand-new Townsend Farms floor plan or a country brick ranch on acreage, we match tools to every surface.',
      },
      {
        title: 'HEPA Capture for Field & Pollen Dust',
        detail:
          'Commercial HEPA vacuums trap fine outdoor allergens and pet hair rather than blowing dust back across furniture.',
      },
      {
        title: 'Zero Subscription & 48-Hour Guarantee',
        detail:
          'Book once whenever life calls for extra help, protected by our complimentary 48-hour re-clean promise.',
      },
    ],
    includedSummary: [
      'Kitchen deep tidy: counters, backsplash, sink, stovetop, microwave interior/exterior, cabinet fronts (47-pt), and floor mopping',
      'Sanitized baths: showers, tubs, tile surrounds, toilets, vanities, mirrors, fixtures, and disinfected floors',
      'Bedrooms & common areas: cobwebs cleared, fans and sills dusted, beds neatly made, HEPA vacuuming, and damp mopping',
    ],
    localSchedulingNote:
      'One-time Hazel Green (35750) visits run Monday–Friday (8:00 AM–6:00 PM) and Saturdays by appointment; crews travel from our Huntsville hub.',
    image: {
      src: '/images/team-living-room.jpg',
      webp: '/images/team-living-room.webp',
      webpMobile: '/images/team-living-room-640w.webp',
      alt: 'Mojo Cleaning specialists vacuuming and refreshing a living room during a one-time visit in Hazel Green, AL',
      width: 1280,
      height: 714,
      caption: 'Standalone one-time residential cleaning across Hazel Green (35750).',
    },
    faqs: [
      {
        id: 'faq-sl-hzg-otc-1',
        question: 'Does Mojo Cleaning travel out to rural roads like Bobo Section Road for a one-time clean?',
        answer:
          'Yes. We serve all of Hazel Green (35750), from US-231/431 subdivisions like Townsend Farms and Clearview out to rural acreage homes along Joe Quick Road, Charity Lane, and Bobo Section Road.',
        category: 'service_location',
        serviceId: 'one-time-house-cleaning',
        locationId: 'hazel-green-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-hzg-otc-2',
        question: 'Can we book a one-time Hazel Green visit while everyone is commuting south on US-231/431?',
        answer:
          'Yes. Most weekday clients provide a smart-lock, garage keypad, or lockbox code so our background-checked team can complete the full checklist while the house is empty.',
        category: 'service_location',
        serviceId: 'one-time-house-cleaning',
        locationId: 'hazel-green-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-hzg-otc-3',
        question: 'Can you use non-toxic cleaning solutions around pets and young children in Hazel Green?',
        answer:
          'Yes—simply ask for eco-friendly, non-toxic formulas when submitting your quote request and our crew will bring them at no hassle.',
        category: 'service_location',
        serviceId: 'one-time-house-cleaning',
        locationId: 'hazel-green-al',
        publicationStatus: 'published',
      },
    ],
    seo: {
      title: 'One-Time House Cleaning in Hazel Green, AL | Mojo Cleaning',
      metaDescription:
        'Book no-contract one-time house cleaning in Hazel Green, AL (35750). 37- or 47-pt checklist, HEPA vacuums, supplies included & 48-hr guarantee.',
      canonicalPath: '/hazel-green-al/services/one-time-house-cleaning/',
      primaryIntent: 'Book a standalone one-time house cleaning in Hazel Green, AL',
      primaryQuery: 'one time house cleaning hazel green al',
      secondaryQueries: [
        'single visit house cleaners hazel green 35750',
        'one off maid service hazel green al',
        'no contract house cleaning 35750',
      ],
    },
  },

  // 9. Moores Mill, AL
  {
    id: 'moores-mill-al__one-time-house-cleaning',
    serviceId: 'one-time-house-cleaning',
    locationId: 'moores-mill-al',
    urlPath: '/moores-mill-al/services/one-time-house-cleaning/',
    isAvailable: true,
    publicationStatus: 'published',
    headline: 'One-Time House Cleaning in Moores Mill, Alabama',
    subheadline:
      'Single-visit home resets across Moores Mill (35811, 35759)—serving Moores Mill Road, Winchester Road, and Naugher Road with zero recurring contract.',
    introParagraphs: [
      'Tucked between Meridianville and northern Huntsville, Moores Mill blends roomy older homes on wide yards with growing neighborhoods along Winchester Road, Homer Nance Road, and Naugher Road. When muddy back doors, spring pollen, or a full family calendar get ahead of your weekend chores, Mojo Cleaning delivers standalone One-Time House Cleaning straight to your door from our Huntsville headquarters.',
      'Pick a 37-point Standard Reset when your house simply needs an efficient whole-home catch-up, or opt for the 47-point Deep Detail Reset to hand-wipe baseboards, interior doors, cabinet exteriors, and shower tile. Our vetted two-person crews bring every vacuum, sanitized microfiber cloth, and cleaner required.',
    ],
    localCustomerGuidance:
      'Larger lots and gravel or long driveways in Moores Mill (35811 and 35759) tend to funnel dirt straight into mudrooms, kitchens, and main hallways. Point out high-traffic entries or optional add-ons like interior oven or blind cleaning when requesting your written estimate so we plan the visit right.',
    neighborhoodSpotlight: [
      'Moores Mill Road Corridor (35811)',
      'Winchester Road & Buckhorn High Area',
      'Naugher Road & Meridianville Edge (35759)',
      'Homer Nance Road & Mt. Carmel Elementary Area (35811)',
    ],
    whyLocalHomeownersChoose: [
      {
        title: 'Serves Both 35811 & 35759 Mailing Addresses',
        detail:
          'Whether your Moores Mill address carries a 35811 or 35759 ZIP code, our Huntsville dispatch covers your street cleanly.',
      },
      {
        title: 'Custom Room Priorities on One Visit',
        detail:
          'Focus our specialists on kitchens, baths, mudrooms, and gathering spaces while skipping spare rooms you do not need touched.',
      },
      {
        title: 'Insured Teams & 48-Hour Guarantee',
        detail:
          'Background-checked specialists, zero recurring contracts, and a free return touch-up if any checklist item is missed within 48 hours.',
      },
    ],
    includedSummary: [
      'Kitchen sanitization: counters, backsplash, sink, stove, microwave inside and out, appliance exteriors, and damp-mopped floors',
      'Bathroom restoration: showers, tubs, tile, glass, toilets, vanities, mirrors, fixtures, and sanitized flooring',
      'Bedrooms, entries & living zones: dusting fans and sills, clearing cobwebs, making beds, HEPA vacuuming, and floor care',
    ],
    localSchedulingNote:
      'Scheduled Monday–Friday (8:00 AM–6:00 PM) and Saturdays by appointment across Moores Mill (35811, 35759); teams travel from Huntsville with no local storefront.',
    image: {
      src: '/images/team-pendant-care.jpg',
      webp: '/images/team-pendant-care.webp',
      webpMobile: '/images/team-pendant-care-640w.webp',
      alt: 'Mojo Cleaning specialist polishing kitchen lighting during a one-time visit in Moores Mill, AL',
      width: 1280,
      height: 714,
      caption: 'Contract-free one-time house cleaning across Moores Mill (35811 & 35759).',
    },
    faqs: [
      {
        id: 'faq-sl-mml-otc-1',
        question: 'Does Mojo Cleaning cover both 35811 and 35759 homes in Moores Mill for one-time cleans?',
        answer:
          'Yes. Because Moores Mill spans Huntsville 35811 and western Meridianville 35759 mailing addresses, our crews cover both ZIPs seamlessly along Winchester, Moores Mill, and Naugher Roads.',
        category: 'service_location',
        serviceId: 'one-time-house-cleaning',
        locationId: 'moores-mill-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-mml-otc-2',
        question: 'What happens if I decide I want recurring visits after my one-time Moores Mill appointment?',
        answer:
          'There is zero pressure either way. You can stay strictly on as-needed single visits or transition to a weekly, bi-weekly, or monthly schedule whenever it suits your household.',
        category: 'service_location',
        serviceId: 'one-time-house-cleaning',
        locationId: 'moores-mill-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-mml-otc-3',
        question: 'Will your team change bed sheets during a one-time visit in Moores Mill?',
        answer:
          'Making beds neatly is included—and if you leave clean sheets out on any bed before our crew arrives, we will gladly strip the old linens and put the fresh set on.',
        category: 'service_location',
        serviceId: 'one-time-house-cleaning',
        locationId: 'moores-mill-al',
        publicationStatus: 'published',
      },
    ],
    seo: {
      title: 'One-Time House Cleaning in Moores Mill, AL | Mojo Cleaning',
      metaDescription:
        'Standalone one-time house cleaning in Moores Mill, AL (35811, 35759). Zero contracts, 37- or 47-pt checklist, supplies included & 48-hr guarantee.',
      canonicalPath: '/moores-mill-al/services/one-time-house-cleaning/',
      primaryIntent: 'Book a standalone one-time house cleaning in Moores Mill, AL',
      primaryQuery: 'one time house cleaning moores mill al',
      secondaryQueries: [
        'single house cleaning moores mill 35811',
        'one off maid service moores mill al',
        'no contract house cleaning winchester road',
      ],
    },
  },

  // 10. Toney, AL
  {
    id: 'toney-al__one-time-house-cleaning',
    serviceId: 'one-time-house-cleaning',
    locationId: 'toney-al',
    urlPath: '/toney-al/services/one-time-house-cleaning/',
    isAvailable: true,
    publicationStatus: 'published',
    headline: 'One-Time House Cleaning in Toney, Alabama',
    subheadline:
      'Standalone 37- or 47-point house cleaning across Toney (35773)—from Kendall Downs and Ivy Hills to rural homesteads along Pulaski Pike and AL-53.',
    introParagraphs: [
      'Across Toney (35773), newer full-brick subdivisions off Beaver Dam Road and Will Raby Road sit just minutes from open country tracts along Pulaski Pike and Carters Gin Road. Whether your household needs a crisp reset before visitors arrive or wants to catch up after a demanding workweek commuting down the Ardmore Highway, Mojo Cleaning delivers standalone One-Time House Cleaning with zero ongoing contract.',
      'Our insured, background-checked two-specialist teams drive up from Huntsville fully stocked with commercial HEPA vacuums, clean color-coded microfiber, and surface-appropriate products. Pick the 37-point Standard Reset for regular upkeep or step up to the 47-point Deep Detail Reset when field dust, baseboards, cabinet fronts, and tile grout need deeper care.',
    ],
    localCustomerGuidance:
      'Newer builds in Kendall Downs and Ivy Hills shine with residue-free care for quartz islands and LVP flooring, while older ranches and country homesteads off Carters Gin Road and Madison Cross Roads often pair a 47-point reset with interior window-sill or inside-oven detailing to clear seasonal dust cleanly.',
    neighborhoodSpotlight: [
      'Kendall Downs & Will Raby Road Area (35773)',
      'Ivy Hills & Beaver Dam Road (35773)',
      'Pulaski Pike & Madison Cross Roads (35773)',
      'Ardmore Highway (AL-53) & Carters Gin Road Homes (35773)',
    ],
    whyLocalHomeownersChoose: [
      {
        title: 'Adapts to New Builds & Country Homes',
        detail:
          'Gentle damp microfiber protects brand-new LVP and quartz while HEPA suction tackles rural pollen and tracked-in soil.',
      },
      {
        title: 'Zero Recurring Obligation',
        detail:
          'Schedule a single Toney appointment whenever you need help—no subscriptions, hidden supply charges, or cancellation strings.',
      },
      {
        title: '48-Hour Happiness Guarantee',
        detail:
          'Spot any missed item from your written checklist within 48 hours and our team returns to re-clean it free.',
      },
    ],
    includedSummary: [
      'Kitchen cleaning: quartz/laminate counters, sinks, backsplash, cooktop, microwave interior/exterior, appliance fronts, and floors',
      'Bathroom sanitizing: showers, tubs, glass doors, toilets, vanities, mirrors, fixtures, and scrubbed tile floors',
      'Bedrooms, bonus rooms & living areas: fan blades, sills, furniture dusting, neat beds, HEPA vacuuming, and damp mopping',
    ],
    localSchedulingNote:
      'Serving Toney (35773) Monday–Friday (8:00 AM–6:00 PM) and Saturdays by appointment; teams travel directly from Huntsville with no Toney office.',
    image: {
      src: '/images/team-post-construction.jpg',
      webp: '/images/team-post-construction.webp',
      webpMobile: '/images/team-post-construction-640w.webp',
      alt: 'Mojo Cleaning specialist wiping stainless appliances and cabinetry during a one-time visit in Toney, AL',
      width: 1280,
      height: 714,
      caption: 'No-contract one-time house cleaning across Toney and ZIP 35773.',
    },
    faqs: [
      {
        id: 'faq-sl-ton-otc-1',
        question: 'Does Mojo Cleaning come all the way up Pulaski Pike and Carters Gin Road for a single visit?',
        answer:
          'Yes. Toney (35773) is on our regular weekday north-county routes, covering Kendall Downs, Ivy Hills, Madison Cross Roads, AL-53, Pulaski Pike, and rural acreage properties alike.',
        category: 'service_location',
        serviceId: 'one-time-house-cleaning',
        locationId: 'toney-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-ton-otc-2',
        question: 'Will a one-time cleaning crew handle our home safely while we commute south on AL-53?',
        answer:
          'Yes. Every specialist is background-checked and insured, and most Toney commuters provide a garage keypad or smart-lock code so their home is spotless when they get back.',
        category: 'service_location',
        serviceId: 'one-time-house-cleaning',
        locationId: 'toney-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-ton-otc-3',
        question: 'Can I book a 47-point one-time clean in Toney before listing my home or hosting family?',
        answer:
          'Absolutely. Our 47-point Deep Detail Reset adds hand-wiped baseboards, cabinet exteriors, interior doors, and switch plates—ideal before listing photos or family gatherings.',
        category: 'service_location',
        serviceId: 'one-time-house-cleaning',
        locationId: 'toney-al',
        publicationStatus: 'published',
      },
    ],
    seo: {
      title: 'One-Time House Cleaning in Toney, AL | Mojo Cleaning',
      metaDescription:
        'Book contract-free one-time house cleaning in Toney, AL (35773). 37- or 47-pt checklist, HEPA vacuums, supplies included & 48-hr guarantee.',
      canonicalPath: '/toney-al/services/one-time-house-cleaning/',
      primaryIntent: 'Book a standalone one-time house cleaning in Toney, AL',
      primaryQuery: 'one time house cleaning toney al',
      secondaryQueries: [
        'single visit house cleaner toney 35773',
        'one off maid service toney al',
        'no contract home cleaning 35773',
      ],
    },
  },

  // 11. New Market, AL
  {
    id: 'new-market-al__one-time-house-cleaning',
    serviceId: 'one-time-house-cleaning',
    locationId: 'new-market-al',
    urlPath: '/new-market-al/services/one-time-house-cleaning/',
    isAvailable: true,
    publicationStatus: 'published',
    headline: 'One-Time House Cleaning in New Market, Alabama',
    subheadline:
      'Careful single-visit house cleaning across New Market (35761)—from the College Street Historic District to Winchester, Maysville, and Hurricane Roads.',
    introParagraphs: [
      'A commute down Winchester Road toward Huntsville and Research Park leaves precious few daylight hours for scrubbing bathrooms, wiping wood trim, and chasing country dust across a multi-acre home. Mojo Cleaning dispatches insured two-specialist crews from Huntsville out to New Market (35761) for standalone One-Time House Cleaning whenever your home needs a fresh baseline with no recurring contract.',
      'Whether you maintain a 19th-century home near College Street and Mountain Fork Creek or a newer custom build on acreage off Maysville or Hurricane Road, you can choose our 37-point Standard Reset or step up to the 47-point Deep Detail Reset. All HEPA vacuums, color-coded microfiber cloths, and surface-appropriate products travel with our crew.',
    ],
    localCustomerGuidance:
      'Antebellum, Gothic Revival, and Queen Anne-era homes in the New Market Historic District feature original woodwork and hardwoods that call for gentle, low-moisture microfiber care. Larger rural homes off Old Winchester Road and Maysville Road often add inside-oven or interior window-sill detailing during a one-time reset.',
    neighborhoodSpotlight: [
      'New Market Historic District & College Street (35761)',
      'Winchester Road & Buckhorn Schools Corridor (35761)',
      'Maysville Road & Hurricane Road Acreage Homes (35761)',
      'Mountain Fork Creek & Old Winchester Road (35761)',
    ],
    whyLocalHomeownersChoose: [
      {
        title: 'Respectful of Historic Woodwork',
        detail:
          'Soft microfiber cloths and pH-neutral solutions clean original trim, sills, and hardwoods gently without harsh chemical haze.',
      },
      {
        title: 'Built for Larger Country Tracts',
        detail:
          'Commercial HEPA filtration lifts fine pollen, soil, and pet dander from long-driveway entries and spacious multi-room plans.',
      },
      {
        title: 'Single-Visit Freedom & Guarantee',
        detail:
          'No recurring commitment required, plus our 48-Hour Happiness Guarantee for a free return touch-up if anything is missed.',
      },
    ],
    includedSummary: [
      'Kitchen sanitization: countertops, islands, backsplash, sinks, stovetops, microwave interior/exterior, appliance fronts, and floors',
      'Bathroom deep tidy: tubs, showers, glass doors, toilets, vanities, mirrors, chrome/brass fixtures, and scrubbed floors',
      'Living spaces & bedrooms: cobwebs cleared, ceiling fans and sills dusted, beds made neatly, HEPA vacuuming, and damp mopping',
    ],
    localSchedulingNote:
      'Weekday routes serve New Market (35761) Monday–Friday (8:00 AM–6:00 PM) with Saturdays by appointment; teams travel from Huntsville with no New Market office.',
    image: {
      src: '/images/team-cabinet-detail.jpg',
      webp: '/images/team-cabinet-detail.webp',
      webpMobile: '/images/team-cabinet-detail-640w.webp',
      alt: 'Mojo Cleaning specialist carefully detailing woodwork and cabinetry during a one-time clean in New Market, AL',
      width: 1280,
      height: 714,
      caption: 'Single-visit home cleaning for historic and acreage residences in New Market (35761).',
    },
    faqs: [
      {
        id: 'faq-sl-nmk-otc-1',
        question: 'How does your team care for historic trim and floors in the New Market Historic District?',
        answer:
          'We avoid soaking wet mops and abrasive scrubbers, using damp microfiber pads, gentle hand-wiping, and pH-neutral cleaners that protect original wood finishes.',
        category: 'service_location',
        serviceId: 'one-time-house-cleaning',
        locationId: 'new-market-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-nmk-otc-2',
        question: 'Do you travel down Maysville Road and Hurricane Road for standalone one-time visits?',
        answer:
          'Yes. Our Huntsville-based teams serve the entire 35761 ZIP code—including College Street, Winchester Road, Old Winchester Road, Maysville Road, and Upper Hurricane Creek.',
        category: 'service_location',
        serviceId: 'one-time-house-cleaning',
        locationId: 'new-market-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-nmk-otc-3',
        question: 'Can we book a one-time visit in New Market on a Saturday?',
        answer:
          'We schedule most standalone visits Monday through Friday (8:00 AM–6:00 PM) and offer limited Saturdays by advance appointment—just note your preferred day on your quote request.',
        category: 'service_location',
        serviceId: 'one-time-house-cleaning',
        locationId: 'new-market-al',
        publicationStatus: 'published',
      },
    ],
    seo: {
      title: 'One-Time House Cleaning in New Market, AL | Mojo Cleaning',
      metaDescription:
        'Standalone one-time house cleaning in New Market, AL (35761). Historic & country home care, 37- or 47-pt clean, no contracts & 48-hr guarantee.',
      canonicalPath: '/new-market-al/services/one-time-house-cleaning/',
      primaryIntent: 'Book a standalone one-time house cleaning in New Market, AL',
      primaryQuery: 'one time house cleaning new market al',
      secondaryQueries: [
        'single visit house cleaning new market 35761',
        'one off maid service new market al',
        'no contract house cleaning 35761',
      ],
    },
  },

  // 12. Brownsboro, AL
  {
    id: 'brownsboro-al__one-time-house-cleaning',
    serviceId: 'one-time-house-cleaning',
    locationId: 'brownsboro-al',
    urlPath: '/brownsboro-al/services/one-time-house-cleaning/',
    isAvailable: true,
    publicationStatus: 'published',
    headline: 'One-Time House Cleaning in Brownsboro, Alabama',
    subheadline:
      'Contract-free single-visit cleaning across Brownsboro (35741)—serving US-72 East, Ryland Pike, Dug Hill Road, and Flint River Valley homes.',
    introParagraphs: [
      'Just over Chapman Mountain where US-72 East crosses the Flint River, Brownsboro homes sit on rolling lots with long driveways, busy back doors, and plenty of room for family and pets. When country dust, workshop traffic, or a hectic commute into Huntsville puts household upkeep behind schedule, Mojo Cleaning sends insured two-specialist crews straight to Brownsboro (35741) for a standalone One-Time House Cleaning.',
      'Choose a 37-point Standard Reset to bring everyday rooms back to crisp condition, or select our 47-point Deep Detail Reset when baseboards, doors, cabinet exteriors, and shower tile call for hands-on restoration. Every HEPA vacuum, clean color-coded microfiber cloth, and optional non-toxic cleaner arrives on our truck from Huntsville.',
    ],
    localCustomerGuidance:
      'Country properties along Ryland Pike, rural estates off Dug Hill Road, and brick ranches near Moontown Airport often see heavier entry and mudroom wear than suburban subdivisions. Let us know when booking if you want extra emphasis on high-traffic floors, kitchens, or guest baths—or add interior oven and refrigerator detailing to the same visit.',
    neighborhoodSpotlight: [
      'US-72 East & Flint River Crossing (35741)',
      'Ryland Pike Acreage Corridor (35741)',
      'Dug Hill Road Rural Estates (35741)',
      'Moontown Airport Area & Brownsboro Back Roads (35741)',
    ],
    whyLocalHomeownersChoose: [
      {
        title: 'Self-Sufficient Over Chapman Mountain',
        detail:
          'We dispatch directly from Huntsville with every tool and cleaner on board—no supplies required from your cabinets.',
      },
      {
        title: 'Mudroom & Long-Driveway Ready',
        detail:
          'Commercial HEPA vacuums and fresh microfiber mop heads lift tracked-in yard dirt, pet hair, and Flint River valley pollen thoroughly.',
      },
      {
        title: 'No Contracts & 48-Hour Guarantee',
        detail:
          'Book once whenever you want backup, backed by transparent written estimates and our complimentary 48-hour re-clean promise.',
      },
    ],
    includedSummary: [
      'Kitchen thorough clean: countertops, backsplash, sink, cooktop, microwave interior/exterior, appliance faces, and mopped floors',
      'Bathroom sanitization: showers, tubs, glass doors, toilets, vanities, mirrors, vents, and disinfected tile',
      'Bedrooms, mudrooms & living areas: dusting fans and sills, cobweb removal, made beds, HEPA vacuuming, and floor mopping',
    ],
    localSchedulingNote:
      'Serving Brownsboro (35741) Monday–Friday (8:00 AM–6:00 PM) and Saturdays by appointment; crews travel from Huntsville.',
    image: {
      src: '/images/team-living-room.jpg',
      webp: '/images/team-living-room.webp',
      webpMobile: '/images/team-living-room-640w.webp',
      alt: 'Two Mojo Cleaning specialists completing a one-time living area reset in Brownsboro, AL',
      width: 1280,
      height: 714,
      caption: 'Standalone one-time house cleaning across Brownsboro and ZIP 35741.',
    },
    faqs: [
      {
        id: 'faq-sl-brb-otc-1',
        question: 'Does Mojo Cleaning serve rural driveways off Dug Hill Road and Ryland Pike for one-time cleans?',
        answer:
          'Yes. Our east Madison County routes cover all of Brownsboro (35741), including US-72 East, Ryland Pike, Dug Hill Road, and the Moontown Airport area.',
        category: 'service_location',
        serviceId: 'one-time-house-cleaning',
        locationId: 'brownsboro-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-brb-otc-2',
        question: 'Can my one-time appointment happen while I drive over Chapman Mountain for work?',
        answer:
          'Yes. Share your garage keypad, smart-lock, or lockbox instructions confidentially when booking so our insured crew can reset your home during your workday.',
        category: 'service_location',
        serviceId: 'one-time-house-cleaning',
        locationId: 'brownsboro-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-brb-otc-3',
        question: 'Can I book a one-time Brownsboro clean focused mainly on the kitchen, baths, and main floors?',
        answer:
          'Absolutely. Tell us which rooms to include or skip when requesting your written quote so we tailor the visit to your home’s exact priorities.',
        category: 'service_location',
        serviceId: 'one-time-house-cleaning',
        locationId: 'brownsboro-al',
        publicationStatus: 'published',
      },
    ],
    seo: {
      title: 'One-Time House Cleaning in Brownsboro, AL | Mojo Cleaning',
      metaDescription:
        'Contract-free one-time house cleaning in Brownsboro, AL (35741). 37- or 47-pt checklist, HEPA vacuums, supplies included & 48-hr guarantee.',
      canonicalPath: '/brownsboro-al/services/one-time-house-cleaning/',
      primaryIntent: 'Book a standalone one-time house cleaning in Brownsboro, AL',
      primaryQuery: 'one time house cleaning brownsboro al',
      secondaryQueries: [
        'single house cleaning visit brownsboro 35741',
        'one off maid service brownsboro al',
        'no contract house cleaners 35741',
      ],
    },
  },

  // 13. Gurley, AL
  {
    id: 'gurley-al__one-time-house-cleaning',
    serviceId: 'one-time-house-cleaning',
    locationId: 'gurley-al',
    urlPath: '/gurley-al/services/one-time-house-cleaning/',
    isAvailable: true,
    publicationStatus: 'published',
    headline: 'One-Time House Cleaning in Gurley, Alabama',
    subheadline:
      'Single-visit home cleaning across Gurley (35748)—from Historic District woodwork and Popejoy Farms to wooded Keel Mountain homes, with zero contract.',
    introParagraphs: [
      'Spending your Saturday hiking the Lost Sink trail at Keel Mountain Preserve or heading toward Lake Guntersville beats spending all day scrubbing tubs and wiping baseboards. Roughly 16 miles east of Huntsville along US-72, Gurley (35748) is part of Mojo Cleaning’s regular east-county service territory for standalone One-Time House Cleaning.',
      'Whether your residence is a century-old home near the Gurley Historic District, a newer open-plan build in Popejoy Farms off Gurley Pike, or a wooded home along McMullen Road, our insured two-specialist crews bring every HEPA vacuum, color-coded microfiber cloth, and product needed. Book a 37-point Standard Reset or step up to our 47-point Deep Detail Reset with no recurring obligation.',
    ],
    localCustomerGuidance:
      'Older homes around the Historic District feature tall windows, original wood trim, and hardwood flooring that reward gentle hand-detailing, while newer Popejoy Farms plans benefit from streak-free damp mopping across open kitchens and living spaces. Share any specialty add-ons like interior window blinds or oven cleaning when requesting your quote.',
    neighborhoodSpotlight: [
      'Gurley Historic District & Town Center (35748)',
      'Gurley Pike & Popejoy Farms (35748)',
      'Keel Mountain & McMullen Road Area (35748)',
      'US-72 Corridor Near Madison County High School (35748)',
    ],
    whyLocalHomeownersChoose: [
      {
        title: 'Suited to Historic & New-Build Homes',
        detail:
          'Non-abrasive microfiber care protects historic Gurley millwork while keeping modern Popejoy Farms counters and floors spotless.',
      },
      {
        title: 'Zero Recurring Commitment',
        detail:
          'Reserve one thorough clean ahead of company, seasonal changes, or busy work stretches with zero subscription attached.',
      },
      {
        title: 'Backed by Our 48-Hour Guarantee',
        detail:
          'Every Huntsville-dispatched Gurley visit includes a clear written scope and a free return touch-up if anything is missed within 48 hours.',
      },
    ],
    includedSummary: [
      'Kitchen sanitization: counters, backsplash, sink, cooktop, microwave inside and out, appliance exteriors, and damp-mopped floors',
      'Bathroom scrubbing: showers, tubs, tile surrounds, toilets, vanities, mirrors, fixtures, and sanitized flooring',
      'Bedrooms & living zones: dusting ceiling fans, sills, and trim, clearing cobwebs, making beds, and HEPA floor care',
    ],
    localSchedulingNote:
      'Gurley (35748) appointments run Monday–Friday (8:00 AM–6:00 PM) with Saturdays by appointment; crews travel east along US-72 from Huntsville.',
    image: {
      src: '/images/team-pendant-care.jpg',
      webp: '/images/team-pendant-care.webp',
      webpMobile: '/images/team-pendant-care-640w.webp',
      alt: 'Mojo Cleaning specialist polishing kitchen lighting fixtures during a one-time visit in Gurley, AL',
      width: 1280,
      height: 714,
      caption: 'Contract-free one-time residential cleaning across Gurley (35748).',
    },
    faqs: [
      {
        id: 'faq-sl-gur-otc-1',
        question: 'Does Mojo Cleaning travel out to Keel Mountain and Popejoy Farms for a single one-time visit?',
        answer:
          'Yes. Our teams travel east along US-72 from Huntsville to serve all of Gurley (35748), including the Historic District, Popejoy Farms off Gurley Pike, and Keel Mountain / McMullen Road homes.',
        category: 'service_location',
        serviceId: 'one-time-house-cleaning',
        locationId: 'gurley-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-gur-otc-2',
        question: 'Should I choose the 37-point or 47-point clean for an older Gurley home with wood trim?',
        answer:
          'If baseboards, interior doors, window ledges, and cabinet exteriors haven’t been hand-wiped recently, the 47-point Deep Detail Reset delivers the noticeably crisper top-to-bottom refresh.',
        category: 'service_location',
        serviceId: 'one-time-house-cleaning',
        locationId: 'gurley-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-gur-otc-3',
        question: 'Do I need to supply anything when your crew comes to Gurley?',
        answer:
          'No. Our specialists bring commercial HEPA vacuums, clean color-coded microfiber cloths, and surface-safe cleaners—including eco-friendly, non-toxic solutions on request.',
        category: 'service_location',
        serviceId: 'one-time-house-cleaning',
        locationId: 'gurley-al',
        publicationStatus: 'published',
      },
    ],
    seo: {
      title: 'One-Time House Cleaning in Gurley, AL | Mojo Cleaning',
      metaDescription:
        'Book no-contract one-time house cleaning in Gurley, AL (35748). Historic & Popejoy Farms care, 37- or 47-pt checklist, supplies & 48-hr guarantee.',
      canonicalPath: '/gurley-al/services/one-time-house-cleaning/',
      primaryIntent: 'Book a standalone one-time house cleaning in Gurley, AL',
      primaryQuery: 'one time house cleaning gurley al',
      secondaryQueries: [
        'single house cleaning visit gurley 35748',
        'one off maid service gurley al',
        'no contract house cleaning popejoy farms',
      ],
    },
  },

  // 14. Triana, AL
  {
    id: 'triana-al__one-time-house-cleaning',
    serviceId: 'one-time-house-cleaning',
    locationId: 'triana-al',
    urlPath: '/triana-al/services/one-time-house-cleaning/',
    isAvailable: true,
    publicationStatus: 'published',
    headline: 'One-Time House Cleaning in Triana, Alabama',
    subheadline:
      'Standalone 37- or 47-point home resets in Triana (35756)—serving Zierdt Road subdivisions and historic riverside homes with zero recurring contract.',
    introParagraphs: [
      'With rapid growth along Zierdt Road alongside the historic town core near 6th Street and the Tennessee River, Triana households often juggle Redstone Arsenal schedules, Huntsville International Airport travel, and busy family calendars. Mojo Cleaning brings standalone One-Time House Cleaning directly to Triana (35756) from our Huntsville headquarters whenever your house needs a thorough single-visit reset.',
      'Choose our 37-point Standard Reset for well-kept rooms or step up to the 47-point Deep Detail Reset to hand-wipe baseboards, doors, switch plates, and cabinetry fronts. Our insured two-specialist crews bring commercial HEPA vacuums, clean color-coded microfiber, and optional non-toxic solutions to every doorstep.',
    ],
    localCustomerGuidance:
      'Many homes in Rivers Landing, Bridgemill, and Brookfield Manor are only a few years old and feature open-plan kitchens, LVP flooring, and active nearby building dust along Zierdt Road. A single 47-point visit clears lingering grit from sills and trim cleanly, while classic homes near the river get gentle hardwood and fixture care.',
    neighborhoodSpotlight: [
      'Historic Triana Town Core near 6th Street & the River (35756)',
      'Zierdt Road Corridor (35756)',
      'Rivers Landing (35756)',
      'Bridgemill & Brookfield Manor (35756)',
    ],
    whyLocalHomeownersChoose: [
      {
        title: 'Ideal for Zierdt Road New Builds',
        detail:
          'HEPA dust extraction and streak-free damp mopping keep modern open kitchens, LVP floors, and quartz surfaces looking crisp.',
      },
      {
        title: 'Commuter-Friendly Keyless Access',
        detail:
          'Heading to Redstone Arsenal, the airport, or I-565? Provide a smart-lock or keypad code and return to a completely reset home.',
      },
      {
        title: 'Zero Contract & 48-Hour Guarantee',
        detail:
          'Book a single visit without any subscription, backed by our complimentary 48-hour re-clean guarantee.',
      },
    ],
    includedSummary: [
      'Kitchen sanitization: islands, counters, backsplash, sink, stovetop, microwave inside/out, stainless fronts, and floor mopping',
      'Bathroom deep clean: glass showers, tubs, tile surrounds, toilets, vanities, mirrors, fixtures, and sanitized tile',
      'Living spaces & bedrooms: ceiling fans, sills, furniture dusting, cobweb clearing, made beds, and HEPA floor care',
    ],
    localSchedulingNote:
      'Triana (35756) standalone cleanings run Monday–Friday (8:00 AM–6:00 PM) and Saturdays by appointment; crews dispatch from Huntsville.',
    image: {
      src: '/images/team-post-construction.jpg',
      webp: '/images/team-post-construction.webp',
      webpMobile: '/images/team-post-construction-640w.webp',
      alt: 'Mojo Cleaning specialist detailing an open kitchen during a one-time house clean in Triana, AL',
      width: 1280,
      height: 714,
      caption: 'Contract-free one-time house cleaning along Zierdt Road and historic Triana (35756).',
    },
    faqs: [
      {
        id: 'faq-sl-tri-otc-1',
        question: 'Does Mojo Cleaning handle single-visit cleanings in Rivers Landing, Bridgemill, and Brookfield Manor?',
        answer:
          'Yes. We serve every neighborhood in Triana (35756), from Zierdt Road subdivisions down to the historic town center near 6th Street and the Tennessee River.',
        category: 'service_location',
        serviceId: 'one-time-house-cleaning',
        locationId: 'triana-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-tri-otc-2',
        question: 'Can I add inside-refrigerator or inside-oven cleaning to a one-time Triana appointment?',
        answer:
          'Yes—note interior oven, interior refrigerator, or window-blind cleaning when requesting your quote so we schedule the proper time in your upfront written estimate.',
        category: 'service_location',
        serviceId: 'one-time-house-cleaning',
        locationId: 'triana-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-tri-otc-3',
        question: 'Are your products safe for pets in Triana homes?',
        answer:
          'Yes. We regularly work around family dogs and cats and offer eco-friendly, non-toxic cleaning solutions anytime upon request.',
        category: 'service_location',
        serviceId: 'one-time-house-cleaning',
        locationId: 'triana-al',
        publicationStatus: 'published',
      },
    ],
    seo: {
      title: 'One-Time House Cleaning in Triana, AL | Mojo Cleaning',
      metaDescription:
        'Book no-contract one-time house cleaning in Triana, AL (35756). Zierdt Road & riverside care, 37- or 47-pt checklist, supplies & 48-hr guarantee.',
      canonicalPath: '/triana-al/services/one-time-house-cleaning/',
      primaryIntent: 'Book a standalone one-time house cleaning in Triana, AL',
      primaryQuery: 'one time house cleaning triana al',
      secondaryQueries: [
        'single visit house cleaning triana 35756',
        'one off maid service zierdt road',
        'no contract house cleaning rivers landing',
      ],
    },
  },

  // 15. Decatur, AL
  {
    id: 'decatur-al__one-time-house-cleaning',
    serviceId: 'one-time-house-cleaning',
    locationId: 'decatur-al',
    urlPath: '/decatur-al/services/one-time-house-cleaning/',
    isAvailable: true,
    publicationStatus: 'published',
    headline: 'One-Time House Cleaning in Decatur, Alabama',
    subheadline:
      'Standalone 37- or 47-point house cleaning across Decatur (35601, 35603)—from Old Decatur and Albany historic homes to Burningtree and the Beltline.',
    introParagraphs: [
      'Across the Tennessee River in Morgan County, Decatur homes span century-old Victorians and Craftsman bungalows near Bank Street and Delano Park alongside spacious brick residences off the Beltline and Burningtree. When you want a dependable residential reset before hosting guests, after travel, or to catch up on busy weeks without signing an ongoing contract, Mojo Cleaning sends insured two-specialist crews across the river from Huntsville straight to your Decatur home.',
      'Choose a 37-point Standard Reset for homes in solid upkeep or book our 47-point Deep Detail Reset when tall baseboards, original trim, cabinet fronts, and bathroom tile deserve thorough hand detailing. We keep no storefront in Decatur—instead, every commercial HEPA vacuum, color-coded microfiber cloth, and product arrives directly at your doorstep.',
    ],
    localCustomerGuidance:
      'Historic 35601 houses in Old Decatur and Albany often feature tall ceilings, transom windows, and heart-pine or hardwood floors requiring pH-neutral, damp-microfiber care. For larger brick and golf-course layouts in 35603 around Burningtree and Southwest Decatur, let us know which living zones or guest baths to prioritize during your single appointment.',
    neighborhoodSpotlight: [
      'Old Decatur Historic District & Bank Street (35601)',
      'Albany Historic District & Delano Park Area (35601)',
      'Burningtree & Southwest Decatur (35603)',
      'Beltline Road (AL-67) & 6th Avenue (US-31) Corridors',
    ],
    whyLocalHomeownersChoose: [
      {
        title: 'Gentle Care for 35601 Historic Finishes',
        detail:
          'Non-abrasive microfiber and pH-balanced cleaners protect original millwork, vintage tile, and hardwood floors across Old Decatur and Albany.',
      },
      {
        title: 'Convenient for River-Crossing Commuters',
        detail:
          'Driving across Steamboat Bill Hudson Memorial Bridge or I-565 for work? Share a keypad or lockbox code for effortless daytime entry.',
      },
      {
        title: 'Zero Contract & 48-Hour Guarantee',
        detail:
          'Enjoy a written scope with zero subscription pressure and our complimentary 48-hour re-clean promise if anything is missed.',
      },
    ],
    includedSummary: [
      'Kitchen thorough clean: counters, backsplash, sink, cooktop, microwave inside and out, appliance exteriors, and mopped floors',
      'Bathroom sanitization: showers, tubs, glass doors, toilets, vanities, mirrors, fixtures, and scrubbed tile',
      'Bedrooms & living rooms: cobweb removal, ceiling fans, furniture and sill dusting, bed making, HEPA vacuuming, and floor care',
    ],
    localSchedulingNote:
      'Decatur (35601, 35603) one-time visits run Monday–Friday (8:00 AM–6:00 PM) with Saturdays by appointment; crews travel from our Huntsville base.',
    image: {
      src: '/images/team-living-room.jpg',
      webp: '/images/team-living-room.webp',
      webpMobile: '/images/team-living-room-640w.webp',
      alt: 'Two Mojo Cleaning specialists completing a one-time residential living room clean in Decatur, AL',
      width: 1280,
      height: 714,
      caption: 'Contract-free one-time house cleaning across Decatur ZIP codes 35601 and 35603.',
    },
    faqs: [
      {
        id: 'faq-sl-dec-otc-1',
        question: 'Does Mojo Cleaning travel to both 35601 and 35603 in Decatur for standalone one-time visits?',
        answer:
          'Yes. Our Huntsville-based teams serve Morgan County homes across both 35601 (Old Decatur, Albany, Bank Street, Delano Park) and 35603 (Burningtree, Beltline, Southwest Decatur) with no recurring requirement.',
        category: 'service_location',
        serviceId: 'one-time-house-cleaning',
        locationId: 'decatur-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-dec-otc-2',
        question: 'Can you protect heart-pine floors and original woodwork during a Decatur one-time clean?',
        answer:
          'Yes. We avoid heavy water saturation and harsh chemicals, pairing dry HEPA vacuuming with lightly dampened microfiber pads and gentle hand-wiping on historic trim.',
        category: 'service_location',
        serviceId: 'one-time-house-cleaning',
        locationId: 'decatur-al',
        publicationStatus: 'published',
      },
      {
        id: 'faq-sl-dec-otc-3',
        question: 'Can I add inside-oven or inside-fridge cleaning to my Decatur one-time quote?',
        answer:
          'Certainly—mention any interior appliance or blind add-ons when submitting your request so we include the exact scope and time in your written estimate.',
        category: 'service_location',
        serviceId: 'one-time-house-cleaning',
        locationId: 'decatur-al',
        publicationStatus: 'published',
      },
    ],
    seo: {
      title: 'One-Time House Cleaning in Decatur, AL | Mojo Cleaning',
      metaDescription:
        'Book no-contract one-time house cleaning in Decatur, AL (35601, 35603). 37- or 47-pt reset, supplies included, insured teams & 48-hr guarantee.',
      canonicalPath: '/decatur-al/services/one-time-house-cleaning/',
      primaryIntent: 'Book a standalone one-time house cleaning in Decatur, AL',
      primaryQuery: 'one time house cleaning decatur al',
      secondaryQueries: [
        'single visit house cleaning decatur 35601',
        'one off maid service decatur 35603',
        'no contract house cleaning morgan county al',
      ],
    },
  },
];
