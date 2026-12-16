/**
 * ─────────────────────────────────────────────────────────────
 *  CENTRAL CONTENT DATA (placeholder copy — replace later)
 *  Single source of truth for home, services, products,
 *  industries, projects, testimonials, etc.
 * ─────────────────────────────────────────────────────────────
 */
import {
  Award,
  Building2,
  ClipboardCheck,
  CloudDrizzle,
  Droplets,
  Eye,
  Factory,
  FileCheck,
  FireExtinguisher,
  Flame,
  FlaskConical,
  Gauge,
  HardHat,
  Headphones,
  Home as HomeIcon,
  Hotel,
  Landmark,
  Layers,
  Lightbulb,
  PenTool,
  Ruler,
  Rocket,
  Server,
  Settings,
  Siren,
  Stethoscope,
  Timer,
  Truck,
  Wind,
  Wrench,
  Zap,
  type LucideIcon,
} from "lucide-react";

/* ════════════════════════════════════════════════════════════
   HOME — STATS STRIP
   ════════════════════════════════════════════════════════════ */
export const stats = [
  { label: "Projects Completed", value: 850, suffix: "+" },
  { label: "Years Experience", value: 15, suffix: "+" },
  { label: "Industries Served", value: 25, suffix: "+" },
  { label: "Client Satisfaction", value: 98, suffix: "%" },
] as const;

/* ════════════════════════════════════════════════════════════
   HOME — ABOUT PREVIEW
   ════════════════════════════════════════════════════════════ */
export const aboutPreview = {
  story: [
    "ANTUM Fire Solutions is a full-service fire protection company: we design, install, test and maintain fire fighting and fire protection systems for facilities that cannot afford to get safety wrong.",
    "From a single warehouse to a multi-block pharma campus, our certified engineers deliver end-to-end execution — approvals, commissioning, training and year-round maintenance — under one accountable team.",
  ],
  highlights: [
    "Licensed & OEM-trained engineering team",
    "NFPA / IS-standard design and installation",
    "In-house testing, commissioning & training",
    "Pan-India service network with reliable AMC support",
  ],
};

/* ════════════════════════════════════════════════════════════
   HOME — SERVICES (preview cards; full list in `services`)
   ════════════════════════════════════════════════════════════ */
export type Service = {
  slug: string;
  title: string;
  icon: LucideIcon;
  short: string;
  category: "Detection" | "Suppression" | "Firefighting" | "Consulting";
  overview: string;
  features: string[];
  industries: string[];
  standards: string[];
  steps: string[];
  benefits: string[];
  faq: { q: string; a: string }[];
};

export const services: Service[] = [
  {
    slug: "fire-sprinkler-systems",
    title: "Fire Sprinkler Systems",
    icon: Droplets,
    category: "Suppression",
    short:
      "Automatic sprinkler networks engineered for warehouses, factories and high-risks — from head layout to pump integration.",
    overview:
      "We design and install automatic fire sprinkler systems (wet, dry, pre-action and deluge) sized to your occupancy and hazard class. Every system is hydraulic-calculated, pressure-tested and commissioned to NFPA 13 / IS 15101 norms, with clear as-built documentation for your insurer and fire department.",
    features: [
      "Hydraulic design & hazard-class based head selection",
      "Wet, dry, pre-action and deluge configurations",
      "Addressable valve monitoring & flow alarms",
      "Integrated pump room & jockey pump controls",
      "Colour-coded as-built drawings and O&M manuals",
    ],
    industries: ["Warehouses & Logistics", "Factories & Manufacturing", "Data Centres", "Commercial Buildings"],
    standards: ["NFPA 13", "IS 15101", "Local fire authority norms"],
    steps: ["Site survey & hazard study", "Hydraulic design & approvals", "Installation & piping", "Testing, flushing & commissioning", "Training & AMC"],
    benefits: [
      "Early automatic suppression — drastically reduced fire loss",
      "Lower insurance premiums with certified installations",
      "Minimal water damage options for sensitive facilities",
      "Documented compliance for audits and NOC renewal",
    ],
    faq: [
      { q: "How long does a sprinkler installation take?", a: "A typical 5,000 m² warehouse takes 3–5 weeks depending on site access and rack layout. We share a week-wise schedule before starting." },
      { q: "Do you handle fire department approvals?", a: "Yes — we prepare hydraulic calculations, drawings and support you through NOC / approval submission with the local fire authority." },
    ],
  },
  {
    slug: "fire-hydrant-systems",
    title: "Fire Hydrant Systems",
    icon: Flame,
    category: "Firefighting",
    short:
      "Outdoor and indoor hydrant networks, hose reels and landing valves that give firefighters immediate, reliable water.",
    overview:
      "Our hydrant systems cover external yard hydrants, internal wet/dry risers, hose reels and landing valves — laid out for full coverage with the right throw distance and pressure at the most remote point. We coordinate directly with your pump room so flow and pressure are proven, not assumed.",
    features: [
      "Yard hydrants, risers, landing valves & hose reels",
      "Coverage-radius & pressure-loss calculations",
      "Stainless / CPVC & GI options per environment",
      "Semi-annual pressure testing & flow testing",
      "Hydrant signage, cabinets and accessories",
    ],
    industries: ["Oil & Gas", "Power Plants", "Factories & Manufacturing", "Commercial Buildings"],
    standards: ["NFPA 14", "IS 13730", "Local fire authority norms"],
    steps: ["Hydrant layout survey", "Design & hydraulic check", "Pipeline installation", "Pressure & flow testing", "Handover & AMC"],
    benefits: [
      "Immediate fire-fighting water access at every point",
      "Proven pressure at the most remote outlet",
      "Durable hardware suited to industrial weathering",
      "Test records that satisfy insurers & inspectors",
    ],
    faq: [
      { q: "What throw distance do you design for?", a: "We design for the coverage radius required by your authority (typically 15–30 m per outlet), verified by jet tests at commissioning." },
      { q: "Can you upgrade an existing hydrant network?", a: "Yes — we audit pressure, coverage and condition, then retrofit only what's deficient instead of replacing everything." },
    ],
  },
  {
    slug: "fire-pump-rooms",
    title: "Fire Pump Rooms",
    icon: Settings,
    category: "Firefighting",
    short:
      "Jockey, electric and diesel fire pumps with controllers, redundancy and pitless testing arrangements.",
    overview:
      "The pump room is the heart of your fire system. We supply and commission jockey, main electric and diesel fire pumps with auto-start controllers, maintenance bypasses and test arrangements — sized from hydraulic calculations, not guesswork.",
    features: [
      "Electric, diesel and jockey pump packages",
      "Auto-start controllers with pressure sensing",
      "Redundancy for mission-critical sites",
      "Flow meter / pitless test arrangements",
      "Vibration, pressure and run-tested before handover",
    ],
    industries: ["Oil & Gas", "Power Plants", "Warehouses", "Pharma & Chemicals"],
    standards: ["NFPA 20", "IS 15772", "Local electrical norms"],
    steps: ["Demand & head calculation", "Pump selection & GA drawing", "Civil / electrical coordination", "Erection & wiring", "Performance testing"],
    benefits: [
      "Guaranteed flow and pressure at design points",
      "Reliable auto-start you can trust at 2 a.m.",
      "Redundancy options for zero-downtime facilities",
      "Service access designed in, not patched later",
    ],
    faq: [
      { q: "Electric or diesel fire pump — which do we need?", a: "It depends on your power reliability and authority requirement. We recommend diesel or dual arrangement where supply is unstable or the site is critical." },
      { q: "How often should pumps be run-tested?", a: "Weekly no-flow starts and annual flow tests are standard; our AMC covers both with signed test logs." },
    ],
  },
  {
    slug: "fire-alarm-detection",
    title: "Fire Alarm & Detection",
    icon: Siren,
    category: "Detection",
    short:
      "Addressable and conventional alarm panels, detectors, beacons and sounders with zone clarity that saves minutes.",
    overview:
      "Early detection buys the minutes that matter. We install addressable and conventional fire alarm systems — smoke, heat, beam and duct detectors, manual call points, beacons and sounders — mapped to clear zone labels and integrated with your building systems where required.",
    features: [
      "Addressable & conventional panels (1–8 loops)",
      "Smoke / heat / beam / duct detector selection",
      "Integration with HVAC, lifts, BMS & access control",
      "Voice evacuation & staged alarm zoning",
      "Zone charts, cause-and-effect matrices & training",
    ],
    industries: ["Commercial Buildings", "Hospitals", "Hotels", "Data Centres", "Pharma"],
    standards: ["NFPA 72", "IS 2189", "IS 12458"],
    steps: ["Device layout & zoning plan", "Cabling & containment", "Panel & device installation", "Point-to-point testing", "Handover with training"],
    benefits: [
      "Faster location of the fire — smaller incidents",
      "Fewer false alarms after professional commissioning",
      "Seamless integration with building systems",
      "Audit-ready cause-and-effect documentation",
    ],
    faq: [
      { q: "Addressable or conventional — which is right for us?", a: "Addressable suits larger or multi-zone facilities (precise device IDs, faster troubleshooting); conventional is cost-effective for small single-zone sites." },
      { q: "Will the alarm integrate with our BMS?", a: "Yes — we provide relay/module interfaces and a cause-and-effect matrix your BMS team can map." },
    ],
  },
  {
    slug: "gas-suppression",
    title: "Gas Suppression (FM-200 / CO₂ / Novec)",
    icon: Wind,
    category: "Suppression",
    short:
      "Clean-agent systems that extinguish fast without damaging servers, archives or pharmaceutical product.",
    overview:
      "For rooms where water does more harm than fire, we design clean-agent suppression — FM-200 (HFC-227ea), CO₂, Novec 1230 and inert gas. Enclosure integrity testing, agent density calculations and certified cylinders ensure the system discharges exactly as engineered.",
    features: [
      "FM-200 / CO₂ / Novec 1230 / IG-541 options",
      "Enclosure integrity (door-fan) testing",
      "Agent density & nozzle discharge calculations",
      "Pre-discharge alarms, interlocks & abort switches",
      "Banked cylinders with pressure monitoring",
    ],
    industries: ["Data Centres", "Telecom", "Archives", "Pharma", "Control Rooms"],
    standards: ["NFPA 2001", "ISO 14520", "IS 15105"],
    steps: ["Room survey & agent calculation", "System design & hydraulics", "Cylinder bank & nozzle installation", "Integrity testing & discharge test", "Certification & training"],
    benefits: [
      "Extinguishes in seconds — minimal business interruption",
      "Zero residue on servers and sensitive product",
      "Occupant-safe concentrations with pre-discharge alarm",
      "Agency-approved equipment with full test records",
    ],
    faq: [
      { q: "Is FM-200 safe for occupied rooms?", a: "Yes, at design concentrations FM-200 is safe for short exposure — always paired with a 30–60 s pre-discharge alarm so people can leave." },
      { q: "How often do cylinders need servicing?", a: "We check pressures quarterly and perform hydrostatic testing every 5 years per cylinder standards." },
    ],
  },
  {
    slug: "foam-systems",
    title: "Foam Systems",
    icon: Layers,
    category: "Suppression",
    short:
      "Low, medium and high-expansion foam for flammable liquid risks — tank farms, airports and loading bays.",
    overview:
      "Where hydrocarbon fuels are stored, water alone won't do. We engineer foam systems — low/medium/high expansion, subsurface and rim-seal — with proportioning verified by flow tests and foam quality checks.",
    features: [
      "AR-AFFF / AFFF concentrate selection",
      "Bladder tanks, proportioners & balanced pressure units",
      "Rim-seal, subsurface and trench designs",
      "Deluge foam-makers for tank protection",
      "Concentration & expansion ratio testing",
    ],
    industries: ["Oil & Gas", "Chemical", "Power Plants", "Airports & Fuel Depots"],
    standards: ["NFPA 11", "IS 4974", "Local fire authority norms"],
    steps: ["Fuel & hazard review", "Foam system design", "Tank / pit integration", "Proportioning tests", "Commissioning & training"],
    benefits: [
      "Smothering that water can't deliver on liquids",
      "Verified proportioning — foam that actually works",
      "Designs matched to your exact fuel type",
      "Compliance with high-hazard authority requirements",
    ],
    faq: [
      { q: "Which foam concentrate do we need?", a: "It depends on the fuel: AFFF for aviation fuels, AR-AFFF for polar solvents, FP for alcohols. We select after reviewing your stored liquids." },
    ],
  },
  {
    slug: "water-mist-systems",
    title: "Water Mist Systems",
    icon: CloudDrizzle,
    category: "Suppression",
    short:
      "Fine-d mist that cools and suffocates fire using a fraction of the water — ideal where every litre matters.",
    overview:
      "Water mist atomises into fine droplets that cool rapidly and starve fire of oxygen while using up to 90% less water than traditional sprinklers — perfect for turbine halls, kitchens, marine-style machinery spaces and heritage buildings.",
    features: [
      "High-pressure pump units (up to 100+ bar)",
      "Nozzle types for open, total-flood or local application",
      "Dramatically reduced water damage & usage",
      "Compact piping vs. traditional sprinkler networks",
      "Proven for turbine, machinery & kitchen hazards",
    ],
    industries: ["Power Plants", "Machinery Spaces", "Commercial Kitchens", "Heritage Buildings"],
    standards: ["NFPA 750", "ISO 21927"],
    steps: ["Hazard & room study", "Mist design & pump sizing", "Installation", "Discharge & verification testing", "Handover"],
    benefits: [
      "Up to 90% less water than sprinklers",
      "Rapid heat extraction — faster knockdown",
      "Smaller pipes, easier retrofits",
      "Gentler on equipment and interiors",
    ],
    faq: [
      { q: "Can mist replace our sprinkler system?", a: "Sometimes yes — it depends on hazard class and authority acceptance. We'll assess and tell you honestly if sprinklers remain the better fit." },
    ],
  },
  {
    slug: "fire-extinguishers",
    title: "Fire Extinguishers & Refilling",
    icon: FireExtinguisher,
    category: "Firefighting",
    short:
      "Supply, placement surveys, annual refilling and hydro-testing for ABC, CO₂, foam and wet-chemical units.",
    overview:
      "The right extinguisher in the right place — and charged. We supply and place ABC, CO₂, foam, powder and wet-chemical extinguishers based on a hazard-wise placement survey, then keep them legal with annual refilling and hydro-static testing.",
    features: [
      "ABC powder, CO₂, foam, wet chemical & clean agent",
      "Placement survey with travel-distance checks",
      "Annual refilling & nozzle/hose replacement",
      "Hydro-static testing as per cylinder norms",
      "Bracket, cabinet and signage supply",
    ],
    industries: ["All industries & buildings"],
    standards: ["IS 2871", "NFPA 10", "Local fire authority norms"],
    steps: ["Hazard & placement survey", "Quotation & supply", "Site training for staff", "Annual refilling schedule", "Hydro test tracking"],
    benefits: [
      "First-attack capability that stops small fires",
      "No expired or under-charged units on your floors",
      "Clear travel distances verified per code",
      "Single-vendor tracking for all your cylinders",
    ],
    faq: [
      { q: "How often do extinguishers need servicing?", a: "Visual checks monthly (your team), professional annual servicing, and hydro-static testing typically every 3–5 years by type." },
      { q: "Do you take back old cylinders?", a: "Yes — we handle refilling, testing and compliant disposal/replacement of obsolete units." },
    ],
  },
  {
    slug: "fire-safety-audit-noc",
    title: "Fire Safety Audit & NOC",
    icon: ClipboardCheck,
    category: "Consulting",
    short:
      "Gap audits, rectification support and NOC documentation that gets approvals without the runaround.",
    overview:
      "We audit your premises against applicable codes and local fire norms, hand you a prioritised gap report with costed rectification options, and then walk the file with you through NOC / approval submission until you have the certificate.",
    features: [
      "Code-wise gap analysis with photographs",
      "Prioritised, costed rectification roadmap",
      "Drawing & calculation pack for submissions",
      "Coordination with fire authority on your behalf",
      "Re-audit & closure certification",
    ],
    industries: ["Commercial Buildings", "Malls", "Hospitals", "Hotels", "Industries"],
    standards: ["National Fire Code", "NFPA / IS references", "State fire service rules"],
    steps: ["Document review", "On-site audit", "Gap report & roadmap", "Rectification support", "NOC filing & follow-up"],
    benefits: [
      "Know exactly where you stand — before the inspector does",
      "Rectify in budget with clear priorities",
      "Faster approvals with a complete submission pack",
      "Lower liability and insurance risk",
    ],
    faq: [
      { q: "How long does an audit take?", a: "Most facilities are audited in 1–2 days, with the report delivered within 5 working days." },
      { q: "Do you help with rectification too?", a: "Yes — we can execute the full rectification scope or hand your team a clear BOQ to self-execute." },
    ],
  },
  {
    slug: "annual-maintenance-contracts",
    title: "Annual Maintenance Contracts (AMC)",
    icon: Wrench,
    category: "Consulting",
    short:
      "Scheduled preventive maintenance, statutory testing and breakdown response for every system we install.",
    overview:
      "A fire system that isn't tested is a decoration. Our AMC plans cover scheduled preventive visits, statutory testing, spare-part support and priority breakdown response — with signed checklists so you always have proof of maintenance.",
    features: [
      "Monthly / quarterly / half-yearly visit plans",
      "Statutory tests: pump runs, flow, alarm, cylinder checks",
      "Digital visit reports with photo evidence",
      "Priority breakdown response with SLA",
      "Spares & consumables at contract rates",
    ],
    industries: ["All industries & buildings"],
    standards: ["NFPA 25 (water systems)", "NFPA 72 (alarms)", "Manufacturer guidelines"],
    steps: ["System inventory & condition audit", "AMC plan & SLA", "Scheduled preventive visits", "Breakdown support", "Annual performance review"],
    benefits: [
      "Systems that actually work when called upon",
      "Audit-ready maintenance records year-round",
      "Predictable budget — no surprise repair bills",
      "One accountable partner for all systems",
    ],
    faq: [
      { q: "Do you maintain systems you didn't install?", a: "Yes — after a condition audit we'll take over systems from other vendors and normalise them to a serviceable state." },
      { q: "What's included in a breakdown visit?", a: "Diagnosis, labour and restore-to-service within the SLA; parts are quoted/provided at contract rates or from stock." },
    ],
  },
  {
    slug: "fire-fighting-design-consultancy",
    title: "Fire Fighting Design & Consultancy",
    icon: PenTool,
    category: "Consulting",
    short:
      "Concept-to-approval design: hydrant, sprinkler, alarm and suppression drawings, hydraulics and BOQs.",
    overview:
      "Engage us at drawing-board stage and we'll coordinate fire systems with your architects and MEP consultants — layouts, hydraulics, equipment schedules, BOQs and approval drawings — so services don't clash and approvals don't stall.",
    features: [
      "Hydrant, sprinkler, alarm & suppression design",
      "Hydraulic calculations & pump sizing",
      "Coordinated 2D drawings / BIM-friendly layouts",
      "BOQ, specifications & tender documentation",
      "Value engineering without safety compromise",
    ],
    industries: ["New construction & expansions", "Industrial campuses", "High-rises"],
    standards: ["NFPA suite", "IS standards", "NBC / local norms"],
    steps: ["Design brief & drawings review", "System concept & coordination", "Detailed design & hydraulics", "Approval support", "Construction-issue package"],
    benefits: [
      "Clash-free fire services in your live drawings",
      "Approval-ready documentation first time",
      "Costed BOQs for accurate budgeting",
      "Independent advice before you commit",
    ],
    faq: [
      { q: "When should you be involved in a project?", a: "As early as concept/developing stage — that's when routing, shaft and pump-room decisions are still cheap to change." },
    ],
  },
  {
    slug: "emergency-lighting-signage",
    title: "Emergency Lighting & Signage",
    icon: Lightbulb,
    category: "Detection",
    short:
      "Escape-route lighting, exit signage and mass-illumination systems tested for the full rated duration.",
    overview:
      "When the power fails, people need to see the way out. We install self-contained and centrally-battery emergency lighting with photoluminescent or LED exit signage, proven by discharge tests for the full rated duration.",
    features: [
      "Self-contained & central battery systems",
      "Escape-route, open-area & high-risk task lighting",
      "LED / photoluminescent exit & directional signage",
      "Duration tests (1–3 hours) with recorded results",
      "Periodic 90-second function tests support",
    ],
    industries: ["Commercial Buildings", "Malls", "Hospitals", "Hotels", "Industries"],
    standards: ["NFPA 101", "IS 1264", "Local norms"],
    steps: ["Escape-route survey", "Layout & lux design", "Installation", "Discharge testing", "Handover & schedule"],
    benefits: [
      "Evacuations stay orderly when lights die",
      "Signage visible through smoke at low level",
      "Compliance with life-safety inspection checklists",
      "Low running cost with LED technology",
    ],
    faq: [
      { q: "What duration do we need?", a: "Most authorities require 1–3 hours depending on occupancy and risk; we confirm the requirement during the survey." },
    ],
  },
];

export const serviceTabs = ["All", "Detection", "Suppression", "Firefighting", "Consulting"] as const;

/* ════════════════════════════════════════════════════════════
   HOME — WHY CHOOSE US
   ════════════════════════════════════════════════════════════ */
export const whyChooseUs = [
  { icon: Award, title: "Certified Team", text: "Licensed engineers and technicians trained on OEM equipment and current fire codes." },
  { icon: Layers, title: "Quality Materials", text: "Only approved, branded hardware with traceable certificates — no grey-market parts." },
  { icon: FileCheck, title: "Standards Compliance", text: "NFPA, IS and local fire-norm adherence, documented for every stage of the job." },
  { icon: Timer, title: "Quick Response", text: "Prompt breakdown support with defined SLAs — reliable maintenance when you need it." },
  { icon: Rocket, title: "End-to-End Execution", text: "Survey, design, install, test, approve and maintain — one accountable team throughout." },
  { icon: Headphones, title: "After-Sales Support", text: "AMC plans, refilling, upgrades and training that keep systems reliable year after year." },
];

/* ════════════════════════════════════════════════════════════
   HOME — HOW WE WORK (5-step timeline)
   ════════════════════════════════════════════════════════════ */
export const processSteps = [
  { icon: Ruler, title: "Site Survey", text: "Walkthrough, hazard study and system inventory — we map risks before proposing anything." },
  { icon: PenTool, title: "Design", text: "Hydraulic calculations, layouts and material specs engineered to code and budget." },
  { icon: HardHat, title: "Installation", text: "Certified crews install to drawing with daily supervision and zero short-cuts." },
  { icon: ClipboardCheck, title: "Testing & Commissioning", text: "Pressure, alarm and discharge tests with signed reports and authority coordination." },
  { icon: Wrench, title: "Maintenance", text: "Scheduled AMC visits, statutory tests and breakdown support after handover." },
];

/* ════════════════════════════════════════════════════════════
   INDUSTRIES (also used on the Industries page)
   ════════════════════════════════════════════════════════════ */
export type Industry = {
  slug: string;
  name: string;
  icon: LucideIcon;
  image: string;
  risks: string[];
  solutions: string[];
  blurb: string;
};

export const industries: Industry[] = [
  {
    slug: "manufacturing-factories",
    name: "Manufacturing & Factories",
    icon: Factory,
    image: "/images/industries/manufacturing.jpg",
    blurb: "High fire loads, hot work and fast-moving production lines demand layered protection that never interrupts output.",
    risks: ["Combustible dust & solvents", "Electrical & hot-work ignition", "Large open floor plates"],
    solutions: ["Sprinkler + hydrant coverage", "Flame/heat detection by zone", "Duct & machine-specific protection"],
  },
  {
    slug: "warehouses-logistics",
    name: "Warehouses & Logistics",
    icon: Truck,
    image: "/images/industries/warehouse.jpg",
    blurb: "Tall racking and dense storage make early detection and in-rack suppression absolutely critical.",
    risks: ["Tall-rack storage (ESFR needs)", "High-value inventory", "Limited staff on nights"],
    solutions: ["ESFR / in-rack sprinklers", "Aspirating smoke detection", "Addressable alarm zoning"],
  },
  {
    slug: "oil-gas-chemical",
    name: "Oil & Gas / Chemical",
    icon: Flame,
    image: "/images/industries/oil-gas.jpg",
    blurb: "High-hazard flammable liquids and gases need foam, deluge and gas detection engineered to the exact fuel.",
    risks: ["Flammable liquid pools & spills", "Vapour cloud explosions", "Escalating pool fires"],
    solutions: ["Foam & deluge systems", "Flame/gas detection interlocks", "Firewater pump redundancy"],
  },
  {
    slug: "pharmaceutical",
    name: "Pharmaceutical",
    icon: FlaskConical,
    image: "/images/industries/pharma.jpg",
    blurb: "Clean rooms, costly APIs and strict validation environments require clean suppression and full documentation packs.",
    risks: ["Clean-room contamination", "Solvents & potent compounds", "Validation-driven audits"],
    solutions: ["Clean-agent / water mist", "Explosion protection coordination", "GMP-ready documentation"],
  },
  {
    slug: "power-plants",
    name: "Power Plants",
    icon: Zap,
    image: "/images/industries/power-plant.jpg",
    blurb: "Turbines, transformers and fuel handling demand high-performance suppression with extreme reliability.",
    risks: ["Turbine & lube-oil fires", "Transformer hazards", "Coal conveyor ignition"],
    solutions: ["Water mist / deluge for turbines", "Foam for oil pits", "Fast-acting detection loops"],
  },
  {
    slug: "data-centres",
    name: "Data Centres",
    icon: Server,
    image: "/images/industries/data-centre.jpg",
    blurb: "Zero tolerance for water damage — clean-agent suppression with aspirating detection gives seconds, not minutes.",
    risks: ["Water damage to servers", "Cable-tray propagation", "Undetected smouldering"],
    solutions: ["FM-200 / Novec suppression", "VESDA aspirating detection", "Pre-action options for white space"],
  },
  {
    slug: "commercial-buildings",
    name: "Commercial Buildings & Malls",
    icon: Building2,
    image: "/images/industries/commercial.jpg",
    blurb: "Mixed occupancies and crowded floors need clear zoning, staged evacuation and maintainable systems.",
    risks: ["High occupant density", "Mixed hazard zones", "Phased evacuation complexity"],
    solutions: ["Zoned addressable alarms", "Sprinklers + hose reels", "Emergency lighting & signage"],
  },
  {
    slug: "hospitals",
    name: "Hospitals",
    icon: Stethoscope,
    image: "/images/industries/hospital.jpg",
    blurb: "Patients can't self-evacuate — protection must contain fire in place while protecting critical infrastructure.",
    risks: ["Immobile patients", "Oxygen & flammable stores", "Critical power & ICU zones"],
    solutions: ["Compartmentation & damping", "Targeted suppression zones", "Zoned alarm with staff protocols"],
  },
  {
    slug: "hotels",
    name: "Hotels",
    icon: Hotel,
    image: "/images/industries/hotel.jpg",
    blurb: "Sleeping guests, unknown layouts and kitchens — detection speed and clear escape routes are everything.",
    risks: ["Guests asleep/unaware", "Kitchen & laundry fires", "High-rise escape routes"],
    solutions: ["Corridor smoke detection", "Kitchen suppression canopies", "Voice alarm & emergency lighting"],
  },
  {
    slug: "residential-towers",
    name: "Residential Towers",
    icon: HomeIcon,
    image: "/images/industries/residential.jpg",
    blurb: "Pressurised risers, hose reels and common-area detection that protect hundreds of families daily.",
    risks: ["Common-area & shaft spread", "Electric vehicles & DGS", "Delayed occupant response"],
    solutions: ["Wet risers & hose reels", "Lobby/corridor detection", "EV-charging area protection"],
  },
];

/* ════════════════════════════════════════════════════════════
   PRODUCTS
   ════════════════════════════════════════════════════════════ */
export type ProductCategory =
  | "Sprinkler Heads & Valves"
  | "Fire Hydrants & Landing Valves"
  | "Alarm Panels & Detectors"
  | "Extinguishers"
  | "Hose Reels & Hoses"
  | "Fire Hose Cabinets";

export type Product = {
  slug: string;
  name: string;
  category: ProductCategory;
  spec: string;
  image?: string;
  images?: string[];
  icon: LucideIcon;
  features: string[];
  specs: { k: string; v: string }[];
  certs: string[];
};

export const productCategories: ProductCategory[] = [
  "Sprinkler Heads & Valves",
  "Fire Hydrants & Landing Valves",
  "Alarm Panels & Detectors",
  "Extinguishers",
  "Hose Reels & Hoses",
  "Fire Hose Cabinets",
];

export const products: Product[] = [
  {
    slug: "pendent-sprinkler-heads",
    name: "Pendent Sprinkler Heads (Standard / Fast Response)",
    category: "Sprinkler Heads & Valves",
    spec: "K80 · 68°C bulb · Brass, chrome finish",
    image: "/images/products/pendent-sprinkler-head.webp",
    icon: Droplets,
    features: ["Quick-response and standard-response options", "Replaceable fusible element", "Colour-coded bulbs for temperature class"],
    specs: [
      { k: "K-Factor", v: "K80 (standard), K115 available" },
      { k: "Temperature rating", v: "68°C / 79°C / 93°C" },
      { k: "Thread", v: "½″ BSPT" },
      { k: "Finish", v: "Chrome / brass / painted" },
      { k: "Approval", v: "ISI / UL / FM options" },
    ],
    certs: ["IS 15144", "UL listed option", "FM option"],
  },
  {
    slug: "upright-sprinkler-heads",
    name: "Upright Sprinkler Heads (Standard / Fast Response)",
    category: "Sprinkler Heads & Valves",
    spec: "K80 · 68°C red bulb · Chrome finish · Exposed pipework",
    image: "/images/products/upright-sprinkler-head.webp",
    icon: Droplets,
    features: ["Umbrella deflector for upward installation", "Ideal for exposed ceilings, warehouses & plant rooms", "Corrosion-resistant chrome-plated brass body"],
    specs: [
      { k: "K-Factor", v: "K80 (standard), K115 available" },
      { k: "Temperature rating", v: "68°C / 79°C / 93°C" },
      { k: "Thread", v: "½″ BSPT" },
      { k: "Finish", v: "Chrome / brass" },
      { k: "Approval", v: "ISI / UL / FM options" },
    ],
    certs: ["IS 15144", "UL listed option", "FM option"],
  },
  {
    slug: "sidewall-sprinkler-heads",
    name: "Sidewall Sprinkler Heads (Horizontal)",
    category: "Sprinkler Heads & Valves",
    spec: "K80 · 68°C bulb · Horizontal wall-mount deflector",
    image: "/images/products/sidewall-sprinkler-head.webp",
    icon: Droplets,
    features: ["Directional deflector throws water outward across rooms", "Ideal for corridors, hotel rooms & offices without drop ceilings", "Compact chrome-plated brass frame"],
    specs: [
      { k: "K-Factor", v: "K80" },
      { k: "Temperature rating", v: "68°C / 79°C" },
      { k: "Thread", v: "½″ BSPT" },
      { k: "Finish", v: "Chrome / brass" },
      { k: "Approval", v: "ISI / UL / FM options" },
    ],
    certs: ["IS 15144", "UL listed option", "FM option"],
  },
  {
    slug: "landing-hydrant-valve",
    name: "Single Outlet Landing / Wall Hydrant Valve",
    category: "Fire Hydrants & Landing Valves",
    spec: "63 / 65 mm PN16 · Brass trim · Instantaneous coupling",
    image: "/images/products/single-landing-hydrant-valve.webp",
    icon: Flame,
    features: ["IS 5290 compliant body", "Smooth handwheel screw-down operation", "Blank cap with retention chain included"],
    specs: [
      { k: "Size", v: '63 / 65 mm (2½″)' },
      { k: "Pressure", v: "16 bar" },
      { k: "Material", v: "Cast iron / gunmetal / SS trim" },
      { k: "Coupling", v: "Instantaneous female" },
    ],
    certs: ["IS 5290", "NFPA 14"],
  },
  {
    slug: "double-landing-hydrant-valve",
    name: "Double Outlet Hydrant Landing Valve (IS 5290)",
    category: "Fire Hydrants & Landing Valves",
    spec: "Twin 63 mm outlets · Dual handwheels · Flanged 100 mm inlet",
    image: "/images/products/double-landing-hydrant-valve.webp",
    icon: Flame,
    features: ["Dual independent screw-down handwheel valves", "Two 63 mm instantaneous outlets with blank caps & chains", "Heavy-duty flanged riser / yard connection"],
    specs: [
      { k: "Inlet", v: '100 mm (4″) flanged' },
      { k: "Outlets", v: '2 × 63 mm instantaneous' },
      { k: "Test pressure", v: "21 bar hydraulic" },
      { k: "Standard", v: "IS 5290 Type B" },
    ],
    certs: ["IS 5290", "ISI marked"],
  },
  {
    slug: "two-way-breeching-inlet",
    name: "2-Way Fire Brigade Breeching Inlet",
    category: "Fire Hydrants & Landing Valves",
    spec: "Twin 63 mm male inlets · 100 mm flanged outlet · Non-return valves",
    image: "/images/products/2-way-breeching-inlet.webp",
    icon: Landmark,
    features: ["Built-in spring-loaded non-return check valves", "Twin 63 mm male instantaneous inlets with blank caps", "Allows fire brigade tender pumping directly into wet/dry risers"],
    specs: [
      { k: "Inlets", v: '2 × 63 mm male instantaneous' },
      { k: "Outlet", v: '100 mm (4″) flanged' },
      { k: "Finish", v: "Signal red epoxy" },
    ],
    certs: ["IS 904", "BS 5041 compatible"],
  },
  {
    slug: "four-way-breeching-inlet",
    name: "4-Way Fire Brigade Breeching Inlet",
    category: "Fire Hydrants & Landing Valves",
    spec: "Quad 63 mm male inlets · 150 mm flanged outlet · High-rise risers",
    image: "/images/products/4-way-breeching-inlet.webp",
    icon: Landmark,
    features: ["Four 63 mm male instantaneous inlets with non-return valves", "Chained blank caps protect couplings against dust & debris", "Designed for high-rise buildings, malls & industrial complexes"],
    specs: [
      { k: "Inlets", v: '4 × 63 mm male instantaneous' },
      { k: "Outlet", v: '150 mm (6″) flanged' },
      { k: "Finish", v: "Signal red epoxy" },
    ],
    certs: ["IS 904", "NFPA 14 compatible"],
  },
  {
    slug: "smoke-heat-detectors",
    name: "Smoke & Heat Detectors (Point / Duct / Beam)",
    category: "Alarm Panels & Detectors",
    spec: "Photoelectric · Thermal · Multi-sensor options",
    image: "/images/products/smoke-detector.jpg",
    icon: Eye,
    features: ["Multi-sensor anti-false-alarm logic", "Duct detectors with airflow switch", "Beam detectors for large heights"],
    specs: [
      { k: "Types", v: "Point smoke, heat, multi, duct, beam" },
      { k: "Voltage", v: "24 V DC from panel" },
      { k: "Certification", v: "EN / IS options" },
    ],
    certs: ["IS 2189", "EN 54 compatible"],
  },
  {
    slug: "abc-powder-extinguisher",
    name: "ABC Dry Powder Extinguishers (2–10 kg)",
    category: "Extinguishers",
    spec: "ISI marked · 55 bar tested · Wall brackets included",
    image: "/images/products/abc-powder-extinguisher.jpg",
    icon: FireExtinguisher,
    features: ["Class A, B & C fires", "Pressure gauge & safety pin", "Refillable cylinders"],
    specs: [
      { k: "Capacity", v: "2 / 4 / 6 / 9 kg" },
      { k: "Fire class", v: "A, B, C" },
      { k: "Discharge", v: "≥ 13 s (9 kg)" },
      { k: "Test pressure", v: "55 bar" },
    ],
    certs: ["IS 2871 Part 1", "ISI marked"],
  },
  {
    slug: "co2-extinguisher",
    name: "CO₂ Fire Extinguishers (2–7 kg)",
    category: "Extinguishers",
    spec: "Elec. non-conductive · No residue · Class B & E",
    image: "/images/products/co2-extinguisher.jpg",
    icon: Zap,
    features: ["Safe on live electrical gear", "Zero residue on equipment", "Horn for controlled application"],
    specs: [
      { k: "Capacity", v: "2 / 4.5 / 5 / 7 kg" },
      { k: "Fire class", v: "B & E (electrical)" },
      { k: "Discharge time", v: "≥ 9–15 s" },
    ],
    certs: ["IS 2871 Part 2", "ISI marked"],
  },
  {
    slug: "foam-extinguisher",
    name: "Foam (AFFF) Extinguishers",
    category: "Extinguishers",
    spec: "9 L portable · Class A & B · Blanketing action",
    image: "/images/products/foam-extinguisher.webp",
    icon: Layers,
    features: ["AFFF fast knock-down", "Protective vapour-sealing foam blanket", "Aspirating nozzle options"],
    specs: [
      { k: "Capacity", v: "6 L / 9 L" },
      { k: "Fire class", v: "A & B" },
      { k: "Tank", v: "Mild steel / HDPE lined" },
    ],
    certs: ["IS 15683", "ISI marked", "CE"],
  },
  {
    slug: "water-type-extinguisher",
    name: "Water Type Fire Extinguisher (9 Litre)",
    category: "Extinguishers",
    spec: "Pressurized water (Class A) · 9 L · 14 bar working / 25 bar test",
    image: "/images/products/water-type-extinguisher.webp",
    icon: Droplets,
    features: [
      "Pressurized water discharge for Class A wood, paper & fabric fires",
      "Stored-pressure squeeze-grip valve with visual pressure gauge",
      "Non-toxic, clean cooling agent with wall mounting strap",
    ],
    specs: [
      { k: "Capacity", v: "9 Litre" },
      { k: "Fire class", v: "Class A (Wood, Paper, Fabric)" },
      { k: "Working pressure", v: "14 bar" },
      { k: "Test pressure", v: "25 bar" },
    ],
    certs: ["IS 15683", "ISI marked"],
  },
  {
    slug: "powder-trolley-extinguisher",
    name: "Dry Powder Trolley Extinguishers (25–75 kg)",
    category: "Extinguishers",
    spec: "Wheeled mobile unit · Class A, B & C · Industrial hazard protection",
    image: "/images/products/powder-trolley-extinguisher.jpg",
    icon: FireExtinguisher,
    features: ["Heavy-duty wheeled chassis for one-person mobility", "High-discharge hose & controllable shut-off nozzle", "Ideal for fuel depots, warehouses & plant floors"],
    specs: [
      { k: "Capacity", v: "25 / 50 / 75 kg" },
      { k: "Fire class", v: "A, B, C" },
      { k: "Mounting", v: "Twin-wheel trolley" },
      { k: "Approval", v: "CE / IS 16018" },
    ],
    certs: ["IS 16018", "CE marked"],
  },
  {
    slug: "foam-trolley-extinguisher",
    name: "Foam (AFFF) Trolley Extinguishers (25–50 L)",
    category: "Extinguishers",
    spec: "Wheeled mobile unit · Class A & B · High-capacity AFFF",
    image: "/images/products/foam-trolley-extinguisher.jpg",
    icon: Layers,
    features: ["Rapid AFFF vapour-sealing blanket on liquid spills", "Heavy-duty wheeled frame with long discharge hose", "Built for chemical storage, loading bays & refineries"],
    specs: [
      { k: "Capacity", v: "25 / 50 L" },
      { k: "Fire class", v: "A & B" },
      { k: "Mounting", v: "Twin-wheel trolley" },
      { k: "Tank", v: "Anti-corrosion lined steel" },
    ],
    certs: ["IS 16018", "CE marked"],
  },
  {
    slug: "co2-trolley-extinguisher",
    name: "CO₂ Trolley Fire Extinguishers (9–22.5 kg)",
    category: "Extinguishers",
    spec: "Wheeled mobile unit · Class B & Electrical · Long discharge horn",
    image: "/images/products/co2-trolley-extinguisher.jpg",
    icon: Zap,
    features: ["High-capacity clean CO₂ discharge without residue", "Extended coiled hose & insulated horn nozzle", "Designed for transformer yards, substations & server halls"],
    specs: [
      { k: "Capacity", v: "9 / 22.5 kg" },
      { k: "Fire class", v: "B & E (electrical)" },
      { k: "Mounting", v: "Twin-wheel trolley" },
      { k: "Valve", v: "Wheel-operated brass valve" },
    ],
    certs: ["IS 16018", "IS 2878 compatible"],
  },
  {
    slug: "modular-ceiling-extinguisher",
    name: "Ceiling Mounted Modular Fire Extinguisher (Automatic)",
    category: "Extinguishers",
    spec: "5 / 10 kg ABC · 68°C sprinkler bulb actuator · Unattended protection",
    image: "/images/products/modular-ceiling-extinguisher.jpg",
    icon: FireExtinguisher,
    features: ["Automatic thermal activation via 68°C glass bulb sprinkler head", "Ceiling-suspended bracket for server racks, DG sets & paint booths", "Wide-angle ABC dry powder coverage without human intervention"],
    specs: [
      { k: "Capacity", v: "5 / 10 / 15 kg" },
      { k: "Activation", v: "68°C automatic glass bulb" },
      { k: "Fire class", v: "A, B, C & Electrical" },
      { k: "Mounting", v: "Ceiling flange & pressure gauge" },
    ],
    certs: ["IS 15683", "ISI marked"],
  },
  {
    slug: "fire-hose-reels",
    name: "Fire Hose Reels (Manual / Semi-Auto)",
    category: "Hose Reels & Hoses",
    spec: "20 m × 19 mm nozzle jet · SS / CR steel drum",
    image: "/images/products/fire-hose-reels.jpg",
    icon: Gauge,
    features: ["20 m reach with on-reel valve", "Nozzle with jet/spray control", "Cabinet with lock & glass"],
    specs: [
      { k: "Hose length", v: "20 m (30 m option)" },
      { k: "Hose bore", v: "19 mm / 25 mm" },
      { k: "Drum", v: "Stainless / CR steel" },
    ],
    certs: ["IS 15145", "NFPA 14 compatible"],
  },
  {
    slug: "fire-hose-branch-pipe-nozzle",
    name: "Fire Hose Branch Pipe & Nozzle (Brass / SS)",
    category: "Hose Reels & Hoses",
    spec: "63 mm instantaneous · Gunmetal / brass & stainless steel",
    image: "/images/products/fire-hose-nozzle.webp",
    icon: Flame,
    features: ["Precision-machined solid jet nozzle for maximum throw", "Available in gunmetal/brass and corrosion-resistant stainless steel", "63 mm instantaneous male inlet fits standard hydrant hoses"],
    specs: [
      { k: "Inlet", v: "63 mm instantaneous male" },
      { k: "Nozzle bore", v: "12 / 16 / 20 / 25 mm" },
      { k: "Material", v: "Gunmetal (LTB-2) / SS 304" },
      { k: "Test pressure", v: "21 bar hydraulic" },
    ],
    certs: ["IS 903", "ISI marked"],
  },
  {
    slug: "instantaneous-hose-coupling",
    name: "Instantaneous Fire Hose Coupling (Brass / SS)",
    category: "Hose Reels & Hoses",
    spec: "63 mm male & female pair · Ribbed hose tail · IS 903",
    image: "/images/products/instantaneous-hose-coupling.webp",
    icon: Settings,
    features: ["Spring-loaded twist-release locking lugs", "Serrated tailpiece for leak-free wire binding to 63 mm hose", "Available in forged brass/gunmetal and stainless steel"],
    specs: [
      { k: "Size", v: '63 mm (2½″)' },
      { k: "Type", v: "Male & female instantaneous pair" },
      { k: "Material", v: "Gunmetal / SS 304" },
      { k: "Test pressure", v: "21 bar" },
    ],
    certs: ["IS 903", "ISI marked"],
  },
  {
    slug: "single-door-fire-hose-cabinet",
    name: "Single Door Fire Hose Cabinet (Box)",
    category: "Fire Hose Cabinets",
    spec: "MS powder-coated · Glazed door · Break-glass key · Holds 1 × 63 mm hose & nozzle",
    images: [
      "/images/products/single-hose-cabinet-closed.webp",
      "/images/products/single-hose-cabinet-open.jpg",
      "/images/products/single-hose-cabinet-side.jpg",
    ],
    icon: Layers,
    features: [
      "Heavy-gauge CRCA mild steel cabinet in signal red powder coat",
      "Front viewing glass with side break-glass key box & ventilation louvers",
      "Accommodates 1 × 15 m / 30 m RRL hose and branch pipe nozzle",
    ],
    specs: [
      { k: "Capacity", v: "1 × 63 mm hose + 1 branch pipe" },
      { k: "Construction", v: "16 / 18 SWG CRCA steel, epoxy powder-coated" },
      { k: "Door", v: "Single glazed door with cam lock & side key recess" },
      { k: "Mounting", v: "Wall / pedestal mount, weather-hood top" },
    ],
    certs: ["IS 884 compatible", "NFPA 14 compatible"],
  },
  {
    slug: "double-door-fire-hose-cabinet",
    name: "Double Door Fire Hose Cabinet (Box)",
    category: "Fire Hose Cabinets",
    spec: "Twin glazed doors · Holds 2 × 63 mm hoses & branch pipe · Lockable MS box",
    images: [
      "/images/products/double-hose-cabinet-closed.webp",
      "/images/products/double-hose-cabinet-open.jpg",
      "/images/products/double-hose-cabinet-empty.jpg",
    ],
    icon: Layers,
    features: [
      "Twin hinged viewing doors with central locking & handle bars",
      "Internal twin hose cradles and dedicated vertical nozzle bracket",
      "Weather-resistant sloped canopy for outdoor yard & indoor riser hydrants",
    ],
    specs: [
      { k: "Capacity", v: "2 × 63 mm hoses + 1 branch pipe" },
      { k: "Construction", v: "16 / 18 SWG CRCA steel, signal red finish" },
      { k: "Doors", v: "Double glazed doors with lock & handles" },
      { k: "Application", v: "Yard hydrants, industrial bays & podium risers" },
    ],
    certs: ["IS 884 compatible", "NFPA 14 compatible"],
  },
  {
    slug: "hose-reel-extinguisher-cabinet",
    name: "Hose Reel & Fire Extinguisher Combination Cabinet",
    category: "Fire Hose Cabinets",
    spec: "Dual compartment · Swing-arm hose reel + extinguisher bay · Glazed doors",
    images: [
      "/images/products/hose-reel-extinguisher-cabinet-closed.webp",
      "/images/products/hose-reel-extinguisher-cabinet-open.webp",
    ],
    icon: Gauge,
    features: [
      "Combined compartment for 1 portable extinguisher and 1 swing-out hose reel",
      "Rubber-beaded shatter-safe viewing windows on both doors",
      "Integrated swing-arm hose reel pivots outward for rapid deployment",
    ],
    specs: [
      { k: "Compartments", v: "Left: 1 extinguisher · Right: 1 hose reel" },
      { k: "Hose reel", v: "20 / 30 m × 19 mm rubber hose on swing drum" },
      { k: "Construction", v: "Heavy-duty powder-coated CRCA steel" },
      { k: "Mounting", v: "Wall surface / recessed installation" },
    ],
    certs: ["IS 15145 compatible", "NFPA 14 compatible"],
  },
];

/* ════════════════════════════════════════════════════════════
   PROJECTS
   ════════════════════════════════════════════════════════════ */
export type Project = {
  slug: string;
  title: string;
  client: string;
  location: string;
  industry: string;
  service: string;
  year: string;
  area: string;
  systems: string[];
  image: string;
  gallery: string[];
  challenge: string;
  solution: string;
  result: string;
  stats: { label: string; value: number; suffix: string }[];
};

export const projects: Project[] = [
  {
    slug: "mega-warehouse-sprinkler-esfr",
    title: "ESFR Sprinkler Upgrade — 45,000 m² Logistics Hub",
    client: "[CLIENT NAME]",
    location: "Bhiwandi, Maharashtra",
    industry: "Warehouses & Logistics",
    service: "Fire Sprinkler Systems",
    year: "2025",
    area: "45,000 m²",
    systems: ["ESFR sprinklers", "Fire pump room", "Addressable alarm"],
    image: "/images/projects/project-1.jpg",
    gallery: ["/images/projects/project-1.jpg", "/images/industries/warehouse.jpg", "/images/projects/project-2.jpg"],
    challenge:
      "A live, high-bay warehouse with 12 m racking had no in-rack protection and could not shut down for retrofitting.",
    solution:
      "We phased ESFR ceiling heads alongside existing stock aisles, added a dedicated pump set and tied everything into a new addressable panel — working night shifts to avoid daylight downtime.",
    result:
      "Full coverage commissioned in 7 weeks with zero lost shipping days and a clean approval from the local fire authority.",
    stats: [
      { label: "Heads installed", value: 3800, suffix: "+" },
      { label: "Downtime", value: 0, suffix: " days" },
      { label: "Weeks to commission", value: 7, suffix: "" },
    ],
  },
  {
    slug: "pharma-campus-clean-agent",
    title: "Clean-Agent Suppression — Pharma Clean Rooms",
    client: "[CLIENT NAME]",
    location: "Vadodara, Gujarat",
    industry: "Pharmaceutical",
    service: "Gas Suppression",
    year: "2025",
    area: "6,200 m²",
    systems: ["Novec 1230", "VESDA aspirating detection", "Interlock matrix"],
    image: "/images/projects/project-2.jpg",
    gallery: ["/images/projects/project-2.jpg", "/images/industries/pharma.jpg", "/images/projects/project-3.jpg"],
    challenge:
      "Water-based suppression would destroy sterile formulations and halt validation for months.",
    solution:
      "Enclosure-integrity-tested Novec 1230 rooms with VESDA aspirating detection, pre-discharge alarms and a documented interlock matrix with HVAC dampers.",
    result:
      "Class-A discharge tests passed on first attempt; validation documentation accepted without a single re-submission.",
    stats: [
      { label: "Protected rooms", value: 14, suffix: "" },
      { label: "Discharge test pass", value: 100, suffix: "%" },
      { label: "First-pass approvals", value: 14, suffix: "/14" },
    ],
  },
  {
    slug: "data-centre-gas-suppression",
    title: "FM-200 Retrofit — Tier-III Data Centre",
    client: "[CLIENT NAME]",
    location: "Hyderabad, Telangana",
    industry: "Data Centres",
    service: "Gas Suppression",
    year: "2024",
    area: "2,800 m² white space",
    systems: ["FM-200 banks", "Air-sampling detection", "Zone valves"],
    image: "/images/projects/project-3.jpg",
    gallery: ["/images/projects/project-3.jpg", "/images/industries/data-centre.jpg", "/images/projects/project-1.jpg"],
    challenge:
      "An aging wet system over live servers needed replacement without powering down a single rack.",
    solution:
      "Staged overnight installation of FM-200 banks and air-sampling loops, room-by-room migration with temporary monitors during each cut-over.",
    result:
      "Zero unplanned downtime, and detection sensitivity improved by an order of magnitude over the old smoke heads.",
    stats: [
      { label: "Racks protected", value: 640, suffix: "+" },
      { label: "Unplanned downtime", value: 0, suffix: " h" },
      { label: "Rooms migrated", value: 6, suffix: "" },
    ],
  },
  {
    slug: "oil-terminal-foam-deluge",
    title: "Foam & Deluge Package — Fuel Terminal",
    client: "[CLIENT NAME]",
    location: "Jamnagar, Gujarat",
    industry: "Oil & Gas",
    service: "Foam Systems",
    year: "2024",
    area: "12 ha terminal",
    systems: ["Rim-seal foam", "Deluge for truck bays", "Diesel fire pump"],
    image: "/images/projects/project-4.jpg",
    gallery: ["/images/projects/project-4.jpg", "/images/industries/oil-gas.jpg", "/images/projects/project-5.jpg"],
    challenge:
      "Twelve floating-roof tanks and loading bays required high-hazard protection with unreliable grid power.",
    solution:
      "AR-AFFF rim-seal systems, tank-appropriate foam makers, deluge over loading gantries and a diesel pump package with 8-hour fuel autonomy.",
    result:
      "Full-scale foam pour tests met design discharge rates; the terminal's insurer reduced the fire-risk premium after commissioning.",
    stats: [
      { label: "Tanks protected", value: 12, suffix: "" },
      { label: "Foam pour test", value: 100, suffix: "% pass" },
      { label: "Response time", value: 30, suffix: " s" },
    ],
  },
  {
    slug: "hospital-alarm-refit",
    title: "Occupied Refit — 400-Bed Hospital Alarm Network",
    client: "[CLIENT NAME]",
    location: "Pune, Maharashtra",
    industry: "Hospitals",
    service: "Fire Alarm & Detection",
    year: "2023",
    area: "31,000 m²",
    systems: ["Addressable alarm", "Emergency lighting", "Zone repeaters"],
    image: "/images/projects/project-5.jpg",
    gallery: ["/images/projects/project-5.jpg", "/images/industries/hospital.jpg", "/images/projects/project-3.jpg"],
    challenge:
      "A 400-bed running hospital had a conventional system with unclear zone mapping and frequent false alarms.",
    solution:
      "Phased addressable migration ward-by-ward, with staff training per shift and vibration-free cable routes near ICUs.",
    result:
      "False alarms down 92%, evacuation drills now run with clear ward-wise zone identification, and the hospital cleared its annual inspection with observations nil.",
    stats: [
      { label: "Devices installed", value: 2100, suffix: "+" },
      { label: "False alarms down", value: 92, suffix: "%" },
      { label: "Wards migrated", value: 24, suffix: "" },
    ],
  },
];

/* ════════════════════════════════════════════════════════════
   TESTIMONIALS
   ════════════════════════════════════════════════════════════ */
export const testimonials = [
  {
    quote:
      "ANTUM retrofitted our warehouse without halting a single shipment. The team worked nights, documented everything, and the fire NOC came through without a single observation.",
    name: "[CLIENT NAME]",
    role: "Head of Operations",
    company: "[COMPANY] Logistics",
    rating: 5,
  },
  {
    quote:
      "What stood out was the honesty — they talked us out of a system we didn't need and showed the costed data behind it. That kind of straight dealing earns long-term trust.",
    name: "[CLIENT NAME]",
    role: "Plant Director",
    company: "[COMPANY] Chemicals",
    rating: 5,
  },
  {
    quote:
      "Commissioning was immaculate: every test signed, every drawing as-built, and our team trained over three shifts. Our insurer's surveyor had zero queries.",
    name: "[CLIENT NAME]",
    role: "VP, Facilities",
    company: "[COMPANY] Pharma",
    rating: 5,
  },
  {
    quote:
      "One AMC vendor for alarms, pumps and extinguishers across 9 sites — with digital reports after every visit. Compliance is finally boring, in the best way.",
    name: "[CLIENT NAME]",
    role: "Group HSE Manager",
    company: "[COMPANY] Industries",
    rating: 4,
  },
];

/* ════════════════════════════════════════════════════════════
   CLIENT LOGOS
   ════════════════════════════════════════════════════════════ */
export const clientLogos: { name: string; logo: string; darkBg?: boolean }[] = [
  { name: "Aarogyam Multispeciality Hospital", logo: "/images/clients/aarogyam-hospital.jpg" },
  { name: "Delite Engineers", logo: "/images/clients/delite-engineers.png" },
  { name: "Axelia", logo: "/images/clients/axelia.jpg" },
  { name: "PD Motors", logo: "/images/clients/pd-motors.png" },
  { name: "Tata Wiron", logo: "/images/clients/tata-wiron.png" },
  { name: "Star — A TATA and TESCO Enterprise", logo: "/images/clients/star-enterprise.png" },
  {
    name: "Surya Multispeciality Hospital",
    logo: "/images/clients/surya-hospital.png",
    darkBg: true,
  },
  { name: "Reegal Industries", logo: "/images/clients/reegal-industries.webp" },
  { name: "Novel Construction", logo: "/images/clients/novel-construction.png" },
  { name: "Mahadev Techno Pvt. Ltd.", logo: "/images/clients/mahadev-techno.webp" },
];

/* ════════════════════════════════════════════════════════════
   HOME FAQ
   ════════════════════════════════════════════════════════════ */
export const homeFaqs = [
  {
    q: "What types of buildings do you work on?",
    a: "Factories, warehouses, power plants, oil & gas and pharma facilities, data centres, hospitals, hotels, malls, offices and residential towers — basically anywhere fire protection is code-mandated or risk-driven.",
  },
  {
    q: "How long does a typical installation take?",
    a: "A medium industrial unit takes 4–8 weeks from approval to commissioning; large or phased live-site projects run longer. You always get a week-wise schedule before we start.",
  },
  {
    q: "Do you help with fire department approvals and NOC?",
    a: "Yes. We prepare drawings, hydraulic calculations and test reports, and coordinate with the local fire authority through approval/NOC submission as part of the project.",
  },
  {
    q: "What standards do your systems follow?",
    a: "NFPA and IS standards as applicable, plus local fire authority norms. The specific codes used for your project are listed in the design report and quoted scope.",
  },
  {
    q: "How much does a fire protection system cost?",
    a: "It depends on area, hazard class and system types. Share your drawings or arrange a site visit and you'll get an itemised, transparent quote — no hidden line items.",
  },
  {
    q: "Do you maintain systems installed by other vendors?",
    a: "Absolutely. After a condition audit we take over AMC for third-party systems, rectify deficiencies and normalise everything to a serviceable, documented state.",
  },
];

/* ════════════════════════════════════════════════════════════
   ABOUT PAGE
   ════════════════════════════════════════════════════════════ */
export const mission = {
  text: "To protect lives, assets and business continuity by delivering fire protection systems that work the first time — installed with engineering discipline, proven by testing, and kept reliable for life.",
};

export const vision = {
  text: "To be the fire safety partner industries trust by default — where compliance is effortless, response is immediate, and every system we hand over earns its place in your emergency plan.",
};

export const coreValues = [
  { title: "Safety", text: "Life safety first — every design decision starts with how people escape." },
  { title: "Integrity", text: "We quote what the job needs, never what the invoice wants." },
  { title: "Quality", text: "Approved materials, certified workmanship, documented tests." },
  { title: "Innovation", text: "Newer agents, smarter detection, better outcomes — always." },
];

export const team = [
  { name: "[NAME]", role: "Founder & Director", bio: "20+ years in fire engineering; NFPA-certified designer.", initials: "FD" },
  { name: "[NAME]", role: "Head of Projects", bio: "Leads installation & commissioning across industrial projects.", initials: "HP" },
  { name: "[NAME]", role: "Design Manager", bio: "Hydraulics, hydraulics, hydraulics — and clean drawings.", initials: "DM" },
  { name: "[NAME]", role: "Service Manager", bio: "Owns AMC SLAs, statutory tests and the service desk.", initials: "SM" },
  { name: "[NAME]", role: "HSE Lead", bio: "Audits, NOC documentation and site safety culture.", initials: "HL" },
  { name: "[NAME]", role: "Training & QA", bio: "Commissioning checklists and customer team drills.", initials: "TQ" },
];

/* ════════════════════════════════════════════════════════════
   CONTACT PAGE
   ════════════════════════════════════════════════════════════ */
export const contactNextSteps = [
  { step: "01", title: "We call you", text: "A specialist calls within one business hour to understand your site." },
  { step: "02", title: "Site visit", text: "Site survey and requirement mapping — usually within 48 hours." },
  { step: "03", title: "Proposal", text: "An itemised, transparent quote with scope, timeline and standards." },
];

export const serviceInterestOptions = services.map((s) => s.title);
