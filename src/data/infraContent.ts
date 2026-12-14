export type PageRoute = '/' | '/about' | '/capabilities' | '/projects' | '/contact';

export type CapabilityId = 'kitchens' | 'structures' | 'power' | 'plumbing' | 'logistics';

export interface CapabilityPillar {
  id: CapabilityId;
  index: string;
  title: string;
  shortTitle: string;
  isPrimaryFocus: boolean;
  headline: string;
  summary: string;
  coordinationNote: string;
  image: string;
  imageAlt: string;
  scopeItems: string[];
  integrationLinks: string[];
}

export interface DeliveryStage {
  index: string;
  stage: string;
  title: string;
  description: string;
}

export interface ProjectScope {
  id: string;
  code: string;
  category: CapabilityId | 'integrated';
  categoryLabel: string;
  environmentType: string;
  title: string;
  summary: string;
  image: string;
  imageAlt: string;
  capabilitiesDeployed: string[];
  operationalRequirements: string[];
  coordinationOutcome: string;
}

export const BRAND_LOGO_REVERSE_URL =
  '/assets/aistudio/InfraEvents_logo_primary_reverse_88ec0fdd.png';

export const IMAGES = {
  heroCompound: '/src/assets/images/hero_catering_compound_1797219012880.jpg',
  kitchenInterior: '/src/assets/images/kitchen_interior_editorial_1797219012384.jpg',
  structuresAerial: '/src/assets/images/structures_marquee_aerial_1797219013268.jpg',
  powerUtilities: '/src/assets/images/power_utilities_compound_1797219013810.jpg',
  logisticsStaging: '/src/assets/images/logistics_fleet_staging_1797219013169.jpg',
  hospitalityDispatch: '/src/assets/images/hospitality_dispatch_service_1797219013825.jpg',
};

export const PAGE_META: Record<PageRoute, { title: string; description: string }> = {
  '/': {
    title: 'InfraEvents — Integrated Event Infrastructure | Behind Every Great Event',
    description:
      'Integrated event infrastructure across Australia — specialising in Event Kitchens & Catering Infrastructure alongside structures, power, plumbing and logistics.',
  },
  '/about': {
    title: 'About Us — InfraEvents | One Partner. One Point of Accountability.',
    description:
      'How InfraEvents brings together specialist facilities, equipment, expertise and delivery partners to simplify complex event infrastructure delivery across Australia.',
  },
  '/capabilities': {
    title: 'Capabilities — InfraEvents | Integrated Event Infrastructure Solutions',
    description:
      'Explore InfraEvents specialist Event Kitchens & Catering Infrastructure alongside Structures & Marquees, Power & Equipment, Plumbing & Utilities, and Logistics.',
  },
  '/projects': {
    title: 'Projects — InfraEvents | Representative Infrastructure Configurations',
    description:
      'Explore representative multi-discipline event infrastructure configurations designed for major sporting precincts, festivals, civic spaces and hospitality operations.',
  },
  '/contact': {
    title: 'Contact — InfraEvents | Discuss Your Event Infrastructure Requirement',
    description:
      'Connect with InfraEvents for project, tender and infrastructure coordination enquiries across Australia, or build a structured Infrastructure Scope Brief.',
  },
};

export const CAPABILITIES: CapabilityPillar[] = [
  {
    id: 'kitchens',
    index: '01',
    title: 'Event Kitchens & Catering Infrastructure',
    shortTitle: 'Event Kitchens',
    isPrimaryFocus: true,
    headline: 'Complete temporary catering environments built for live service.',
    summary:
      'Our primary specialist focus. From standalone mobile production kitchens to multi-zone stadium and festival catering compounds, we coordinate every culinary, cold-chain, warewashing and service interface as one cohesive operational footprint.',
    coordinationNote:
      'Designed around chef workflow, food safety separation, extraction clearances and high-volume service dispatch—integrated seamlessly with site power, potable water and wastewater drainage.',
    image: IMAGES.kitchenInterior,
    imageAlt:
      'Large-scale temporary commercial event kitchen interior with stainless steel prep benches, combi ovens, walk-in cold rooms and overhead extraction hoods',
    scopeItems: [
      'Commercial and mobile production kitchens',
      'High-output cooking suites and convection equipment',
      'Dedicated food preparation and allergen-separated zones',
      'Walk-in cold rooms, freezer storage and cold-chain staging',
      'Commercial dishwashing, pot-wash and sanitising lines',
      'Dry storage, racking and insulated transport staging',
      'Service pass, plating and hospitality dispatch areas',
      'Complete integrated back-of-house catering compounds',
    ],
    integrationLinks: [
      'Three-phase power load & kitchen distribution scheduling',
      'Potable hot/cold water pressurisation & grease-trap drainage',
      'Flooring, acoustic screening and compound weatherproofing',
    ],
  },
  {
    id: 'structures',
    index: '02',
    title: 'Structures & Marquees',
    shortTitle: 'Structures & Marquees',
    isPrimaryFocus: false,
    headline: 'Engineered temporary enclosures for hospitality, back-of-house and production.',
    summary:
      'We coordinate clear-span marquees, modular hospitality pavilions, back-of-house compounds, sub-flooring and staging environments tailored to site topography and operational workflows.',
    coordinationNote:
      'Delivered through aligned structural engineering and specialist delivery partners, ensuring structural wind ratings, level flooring and clean sightlines align directly with culinary and guest operations.',
    image: IMAGES.structuresAerial,
    imageAlt:
      'Clear-span temporary event marquee and modular charcoal hospitality pavilions connected by timber walkways at golden hour',
    scopeItems: [
      'Clear-span marquees and temporary hospitality structures',
      'Modular buildings, containerised bars and production offices',
      'Sub-flooring, non-slip kitchen flooring and timber decking',
      'Covered back-of-house walkways and weatherproof loading bays',
      'Staging, acoustic perimeter hoarding and compound screening',
    ],
    integrationLinks: [
      'Direct structural tie-ins for kitchen extraction & refrigeration',
      'Accessible ramps and level thresholds for rolling gastronorm racks',
    ],
  },
  {
    id: 'power',
    index: '03',
    title: 'Power & Equipment',
    shortTitle: 'Power & Equipment',
    isPrimaryFocus: false,
    headline: 'Reliable temporary power generation and balanced site distribution.',
    summary:
      'High-output catering compounds and hospitality precincts demand uninterrupted electrical distribution. We coordinate generation, switchgear, cable management and supporting site plant as a unified utility plan.',
    coordinationNote:
      'Load profiles are engineered around peak culinary service, refrigeration holding and ambient site lighting—eliminating under-specced circuits and fragmented contractor handoffs.',
    image: IMAGES.powerUtilities,
    imageAlt:
      'Acoustic temporary event power generators, cable ramps and utility filtration manifolds within a screened site compound near a stadium at dusk',
    scopeItems: [
      'Acoustic temporary power generation and redundancy planning',
      'Three-phase and single-phase electrical distribution boards',
      'Heavy-duty cabling, pedestrian cable ramps and site reticulation',
      'Site lighting towers, compound illumination and plant equipment',
      'Peak load balancing across cooking, refrigeration and AV zones',
    ],
    integrationLinks: [
      'Dedicated circuits for walk-in cold rooms and combi ovens',
      'Acoustic compound placement coordinated with site curfew rules',
    ],
  },
  {
    id: 'plumbing',
    index: '04',
    title: 'Plumbing & Utilities',
    shortTitle: 'Plumbing & Utilities',
    isPrimaryFocus: false,
    headline: 'Self-contained water supply, drainage and wastewater management.',
    summary:
      'Where venues lack fixed reticulation, we coordinate temporary potable water delivery, filtration, heated service reticulation, grease containment and compliant wastewater removal across the event footprint.',
    coordinationNote:
      'Coordinated alongside specialist hydraulic delivery partners so kitchen dishwashing lines, hand-wash stations and bar compounds remain compliant throughout peak service windows.',
    image: IMAGES.hospitalityDispatch,
    imageAlt:
      'High-volume event culinary dispatch pass and commercial dishwashing line with stainless steel counters and insulated cabinets',
    scopeItems: [
      'Temporary potable water supply, storage and pressure boosting',
      'Hot and cold hydraulic reticulation to prep and wash zones',
      'Trade waste, grease arrestor and greywater containment',
      'Scheduled vacuum pump-out and wastewater management',
      'Hand-wash basins, sanitary amenities and essential site utilities',
    ],
    integrationLinks: [
      'Direct hydraulic manifold connections into mobile kitchen bays',
      'Containment bunding aligned with parkland and stadium guidelines',
    ],
  },
  {
    id: 'logistics',
    index: '05',
    title: 'Logistics',
    shortTitle: 'Logistics',
    isPrimaryFocus: false,
    headline: 'Precision freight, staging and bump-in coordination across Australia.',
    summary:
      'Complex infrastructure only works when every component arrives in sequence. We coordinate transport, warehousing, site materials handling and live-site bump-in and bump-out scheduling.',
    coordinationNote:
      'Through coordinated fleet and specialist logistics partners, equipment arrives staged for rapid installation—respecting tight stadium curfews, urban access windows and multi-contractor site schedules.',
    image: IMAGES.logisticsStaging,
    imageAlt:
      'Event infrastructure logistics staging apron at dawn with transport trailers, containerised kitchen units and forklift handling',
    scopeItems: [
      'Linehaul and metropolitan transport coordination across Australia',
      'Pre-event warehousing, asset marshalling and staging',
      'Site forklift, crane and telehandler equipment handling',
      'Sequenced bump-in, installation and bump-out programming',
      'On-site operational logistics and compound handover coordination',
    ],
    integrationLinks: [
      'Synchronised access windows with venue security and production teams',
      'Staged load-out protecting turf, hardstand and public concourses',
    ],
  },
];

export const DELIVERY_STAGES: DeliveryStage[] = [
  {
    index: '01',
    stage: 'Understand',
    title: 'Operational Brief & Site Assessment',
    description:
      'We examine menu output, guest volumes, site access, ground conditions and utility constraints before specifying a single piece of infrastructure.',
  },
  {
    index: '02',
    stage: 'Plan',
    title: 'Integrated Compound Architecture',
    description:
      'Kitchen workflows, structures, electrical loads, hydraulic reticulation and vehicle access are planned together as one coordinated site layout.',
  },
  {
    index: '03',
    stage: 'Coordinate',
    title: 'Aligned Specialist Partners',
    description:
      'InfraEvents brings together in-house capability and trusted specialist delivery partners under a single operational schedule and point of accountability.',
  },
  {
    index: '04',
    stage: 'Deliver',
    title: 'Sequenced Bump-In & Commissioning',
    description:
      'Facilities are freighted, positioned, connected and tested on site so catering and venue operators step into ready-to-run infrastructure.',
  },
  {
    index: '05',
    stage: 'Support',
    title: 'Live Event Readiness & Bump-Out',
    description:
      'Throughout live event operations and post-event pack-down, one accountable coordination pathway keeps utilities stable and handovers clean.',
  },
];

export const TARGET_SECTORS = [
  {
    title: 'Major Event Organisers & Promoters',
    description: 'Large-footprint temporary back-of-house precincts engineered for tight bump-in windows.',
  },
  {
    title: 'Sporting Organisations, Stadiums & Venues',
    description: 'Overflow production kitchens, cold-chain storage and hospitality compounds for peak match days.',
  },
  {
    title: 'Festival & Entertainment Operators',
    description: 'Self-contained greenfield catering villages with integrated power, water and waste systems.',
  },
  {
    title: 'Catering & Hospitality Operators',
    description: 'Ergonomic commercial culinary environments designed around high-volume prep and dispatch.',
  },
  {
    title: 'Government & Public-Sector Organisations',
    description: 'Compliant, well-documented temporary facilities built for civic precincts and public gatherings.',
  },
  {
    title: 'Corporate Event & Production Companies',
    description: 'Turnkey back-of-house infrastructure that protects guest experience without operational friction.',
  },
];

export const PROJECT_SCOPES: ProjectScope[] = [
  {
    id: 'precinct-catering-compound',
    code: 'SCOPE 01',
    category: 'kitchens',
    categoryLabel: 'Event Kitchens & Integrated Compound',
    environmentType: 'Stadium & Sporting Precinct',
    title: 'High-Volume Sporting Precinct Catering Compound',
    summary:
      'Representative multi-zone culinary production compound engineered to expand permanent stadium catering capacity for major tournament schedules.',
    image: IMAGES.heroCompound,
    imageAlt:
      'Twilight view of an outdoor modular catering compound beside a major stadium precinct',
    capabilitiesDeployed: [
      'Modular production & finishing kitchens',
      'Walk-in cold rooms & freezer staging',
      'Commercial warewashing bay',
      'Three-phase power & potable water tie-ins',
    ],
    operationalRequirements: [
      'Seamless hot-food dispatch across multiple hospitality tiers',
      'Strict separation of raw prep, allergen control and clean warewashing',
      'Overnight freight staging within urban venue curfews',
    ],
    coordinationOutcome:
      'Single-point coordination aligning kitchen layout, structural weatherproofing, hydraulic drainage and electrical load balancing prior to venue handover.',
  },
  {
    id: 'greenfield-festival-hub',
    code: 'SCOPE 02',
    category: 'structures',
    categoryLabel: 'Structures & Back-of-House Village',
    environmentType: 'Parkland & Greenfield Festival',
    title: 'Multi-Day Parkland Festival Hospitality & Prep Hub',
    summary:
      'Representative self-contained catering and VIP hospitality village deployed across an unserviced parkland site without fixed utilities.',
    image: IMAGES.structuresAerial,
    imageAlt:
      'Clear-span marquee and modular hospitality pavilions connected by timber walkways in a parkland setting',
    capabilitiesDeployed: [
      'Clear-span hospitality & prep marquees',
      'Sub-flooring & covered service walkways',
      'Satellite cold storage & dry goods containers',
      'Acoustic power & contained wastewater network',
    ],
    operationalRequirements: [
      'Zero ground-surface impact across sensitive parkland turf',
      'Continuous cold-chain integrity across multi-day ambient weather',
      'Discreet back-of-house separation from public festival concourses',
    ],
    coordinationOutcome:
      'Unified structural, utility and logistics sequencing enabling culinary teams to commission ovens and cold rooms ahead of opening gates.',
  },
  {
    id: 'central-production-kitchen',
    code: 'SCOPE 03',
    category: 'kitchens',
    categoryLabel: 'Event Kitchens & Cold-Chain',
    environmentType: 'Exhibition & Civic Precinct',
    title: 'Central Production Kitchen & Banquet Dispatch Line',
    summary:
      'Representative high-throughput central kitchen configuration supporting plated gala dining and multi-outlet concessions simultaneously.',
    image: IMAGES.kitchenInterior,
    imageAlt:
      'Commercial temporary event kitchen interior with stainless steel benches, combi ovens and extraction hoods',
    capabilitiesDeployed: [
      'Banked combi-oven & bratt pan cooking suites',
      'Dedicated pastry, cold larder & plating benches',
      'Pass-through blast chillers & holding cabinets',
      'Integrated grease arrestor & hot water generation',
    ],
    operationalRequirements: [
      'High-volume plating dispatch with minimal cross-traffic',
      'Full mechanical extraction and make-up air balancing inside enclosed bay',
      'Rapid changeover between daytime concessions and evening banquet service',
    ],
    coordinationOutcome:
      'End-to-end kitchen workflow design integrated directly with hydraulic waste containment and dedicated generator redundancy.',
  },
  {
    id: 'utilities-power-compound',
    code: 'SCOPE 04',
    category: 'power',
    categoryLabel: 'Power, Plumbing & Site Utilities',
    environmentType: 'Major Outdoor Arena',
    title: 'Integrated Catering Utilities & Power Compound',
    summary:
      'Representative back-of-house utility compound consolidating acoustic power generation, potable water boosting and trade-waste management.',
    image: IMAGES.powerUtilities,
    imageAlt:
      'Screened event utilities compound with acoustic power generators, cable ramps and water filtration manifolds',
    capabilitiesDeployed: [
      'Synchronised acoustic diesel generation',
      'Three-phase kitchen distribution & cable ramps',
      'Potable water filtration & pressure manifolds',
      'Bunded trade-waste & vacuum pump-out scheduling',
    ],
    operationalRequirements: [
      'Zero single-point failure risk across critical refrigeration loads',
      'Strict noise attenuation for nearby residential boundaries',
      'Clean pedestrian and forklift separation across utility corridors',
    ],
    coordinationOutcome:
      'Consolidated utility compound reducing site footprint while providing one accountable escalation path for all electrical and hydraulic services.',
  },
  {
    id: 'freight-staging-logistics',
    code: 'SCOPE 05',
    category: 'logistics',
    categoryLabel: 'Logistics & Sequenced Deployment',
    environmentType: 'National Touring & Precinct Operations',
    title: 'Staged Containerised Kitchen Freight & Bump-In',
    summary:
      'Representative linehaul and urban precinct staging program coordinating modular kitchen pods, ancillary plant and materials handling.',
    image: IMAGES.logisticsStaging,
    imageAlt:
      'Event logistics staging yard at dawn with heavy trailers, containerised kitchen units and forklift handling',
    capabilitiesDeployed: [
      'Linehaul & metropolitan rigid/semi transport',
      'Pre-staged containerised kitchen pods',
      'Site telehandler & forklift placement',
      'Timed bump-in & post-event load-out schedule',
    ],
    operationalRequirements: [
      'Strict adherence to narrow metropolitan dock & road-closure windows',
      'Pre-commissioned modules ready for rapid utility connection on placement',
      'Coordinated de-rigging avoiding congestion with broadcast and staging crews',
    ],
    coordinationOutcome:
      'Disciplined transport and site handling sequence ensuring infrastructure lands in installation order without apron bottlenecks.',
  },
];
