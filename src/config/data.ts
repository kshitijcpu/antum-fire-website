/**
 * ─────────────────────────────────────────────────────────────
 *  CENTRAL CONTENT DATA (placeholder copy — replace later)
 *  Single source of truth for home, services, products,
 *  industries, projects, testimonials, blog, careers, etc.
 * ─────────────────────────────────────────────────────────────
 */
import {
  Atom,
  Award,
  BadgeCheck,
  Building2,
  Boxes,
  ClipboardCheck,
  CloudDrizzle,
  Cog,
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
  Radiation,
  Ruler,
  Rocket,
  Server,
  Settings,
  ShieldCheck,
  Siren,
  Stamp,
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
  | "Fire Pumps"
  | "Pipes & Fittings"
  | "Alarm Panels & Detectors"
  | "Extinguishers"
  | "Hose Reels & Hoses"
  | "Suppression Cylinders"
  | "Safety Signage";

export type Product = {
  slug: string;
  name: string;
  category: ProductCategory;
  spec: string;
  icon: LucideIcon;
  features: string[];
  specs: { k: string; v: string }[];
  certs: string[];
};

export const productCategories: ProductCategory[] = [
  "Sprinkler Heads & Valves",
  "Fire Hydrants & Landing Valves",
  "Fire Pumps",
  "Pipes & Fittings",
  "Alarm Panels & Detectors",
  "Extinguishers",
  "Hose Reels & Hoses",
  "Suppression Cylinders",
  "Safety Signage",
];

export const products: Product[] = [
  {
    slug: "pendent-sprinkler-heads",
    name: "Pendent Sprinkler Heads (Standard / Fast Response)",
    category: "Sprinkler Heads & Valves",
    spec: "K80 · 68°C bulb · Brass, chrome finish",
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
    slug: "sprinkler-alarm-valve",
    name: "Sprinkler Alarm Check Valve Set",
    category: "Sprinkler Heads & Valves",
    spec: "Grooved/flanged · Water motor alarm · Retard chamber",
    icon: Gauge,
    features: ["Visible water-motor alarm", "Retard chamber for false-flow damping", "Pressure switch & flow switch ports"],
    specs: [
      { k: "Size", v: '4″ / 6″ / 8″' },
      { k: "Working pressure", v: "Up to 16 bar" },
      { k: "Body", v: "Ductile iron, epoxy coated" },
      { k: "Ends", v: "Grooved / flanged" },
    ],
    certs: ["IS 15101", "NFPA 13 compatible"],
  },
  {
    slug: "wet-alarm-valve",
    name: "Wet System Check Valve",
    category: "Sprinkler Heads & Valves",
    spec: "Stainless internals · Pressure switches ready",
    icon: Settings,
    features: ["Full-flow check valve", "Tamper-resistant trim", "Switch/ gauge ports"],
    specs: [
      { k: "Size", v: '4″ – 12″' },
      { k: "Pressure", v: "16 bar nominal" },
      { k: "Coating", v: "Epoxy / stainless trim" },
    ],
    certs: ["NFPA 13", "IS 15101"],
  },
  {
    slug: "landing-hydrant-valve",
    name: "Landing / Wall Hydrant Valve",
    category: "Fire Hydrants & Landing Valves",
    spec: "65 mm PN16 · Chromed brass · Hose coupling",
    icon: Flame,
    features: ["PN16 rated body", "Smooth quarter-turn operation", "Matched hose coupling options"],
    specs: [
      { k: "Size", v: '65 mm (2½″)' },
      { k: "Pressure", v: "16 bar" },
      { k: "Material", v: "Ductile iron / brass trim" },
      { k: "Coupling", v: "Instantaneous / threaded" },
    ],
    certs: ["IS 13730", "NFPA 14"],
  },
  {
    slug: "yard-hydrant-monitors",
    name: "Yard Hydrant Valve & Monitor Assembly",
    category: "Fire Hydrants & Landing Valves",
    spec: "100 mm pillar type · 360° monitor option",
    icon: Landmark,
    features: ["Pillar hydrants with breeching inlets", "Ground-level shut-off", "Monitor/foam nozzle options"],
    specs: [
      { k: "Inlet", v: '100 mm (4″)' },
      { k: "Outlets", v: '2 × 65 mm breeching' },
      { k: "Coating", v: "Signal red epoxy" },
    ],
    certs: ["IS 13730", "NFPA 14"],
  },
  {
    slug: "jockey-pump",
    name: "Jockey Pump (Horizontal Multistage)",
    category: "Fire Pumps",
    spec: "Stainless multistage · 2–12 m³/h · Pressure maintaining",
    icon: Settings,
    features: ["Maintains system standby pressure", "Minimises main-pump starts", "Stainless impeller for longevity"],
    specs: [
      { k: "Flow", v: "2–12 m³/h (sized to system)" },
      { k: "Head", v: "Up to 150 m" },
      { k: "Motor", v: "TEFC, IE3 efficiency" },
      { k: "Control", v: "Pressure switch / VFD option" },
    ],
    certs: ["NFPA 20 compatible", "IS 15772 compatible"],
  },
  {
    slug: "main-electric-fire-pump",
    name: "Main Electric Fire Pump (Horizontal Split Case)",
    category: "Fire Pumps",
    spec: "End-suction / split case · 50–600 m³/h · Auto-start controller",
    icon: Zap,
    features: ["Auto-start on system pressure drop", "Flow-tested at rated duty point", "Controller with event log"],
    specs: [
      { k: "Flow", v: "50–600 m³/h" },
      { k: "Head", v: "Up to 180 m" },
      { k: "Controller", v: "Fire-rated auto/manual" },
      { k: "Test", v: "150% flow curve certified" },
    ],
    certs: ["NFPA 20", "IS 15772"],
  },
  {
    slug: "diesel-fire-pump",
    name: "Diesel Fire Pump Package",
    category: "Fire Pumps",
    spec: "Dual-start batteries · Diesel engine · Fuel tank 8 h",
    icon: Cog,
    features: ["Independent of site power", "Daily-crank ready with alarms", "Sound-attenuated options"],
    specs: [
      { k: "Power", v: "15–250 kW diesel" },
      { k: "Autonomy", v: "≥ 8 h fuel at duty point" },
      { k: "Start", v: "12/24 V dual battery" },
      { k: "Mounting", v: "Skid / trailer options" },
    ],
    certs: ["NFPA 20", "IS 15772"],
  },
  {
    slug: "fire-rated-pipes-fittings",
    name: "Fire-Rated Pipes & Fittings (GI / CPVC)",
    category: "Pipes & Fittings",
    spec: "GI Schedule 40 · CPVC Sch40/80 · Grooved & threaded",
    icon: Layers,
    features: ["Grooved, welded or threaded joints", "CPVC for corrosion-prone areas", "Full MTC traceability"],
    specs: [
      { k: "Materials", v: "GI, galvanised, CPVC" },
      { k: "Sizes", v: '25 mm – 200 mm' },
      { k: "Joints", v: "Grooved / threaded / flanged" },
      { k: "Rating", v: "16–20 bar system" },
    ],
    certs: ["IS 1239 / IS 2413", "UL/FM CPVC options"],
  },
  {
    slug: "grooved-couplings",
    name: "Grooved Couplings & Fittings",
    category: "Pipes & Fittings",
    spec: "Ductile iron · UL/FM groove system · Sizes 1″–12″",
    icon: Boxes,
    features: ["Quick, flame-free assembly", "Expansion & vibration allowance", "Fullgroove/halfgroove options"],
    specs: [
      { k: "Sizes", v: '25 mm – 300 mm' },
      { k: "Pressure", v: "Up to 25 bar" },
      { k: "Gasket", v: "EPDM / nitrile" },
    ],
    certs: ["UL listed", "FM approved options"],
  },
  {
    slug: "addressable-fire-panel",
    name: "Addressable Fire Alarm Panel (1–8 Loop)",
    category: "Alarm Panels & Detectors",
    spec: "Touchscreen · 200+ points/loop · SNMP / BMS ready",
    icon: Siren,
    features: ["Exact device ID & pre-alarm levels", "Graphical cause & effect", "Remote monitoring options"],
    specs: [
      { k: "Capacity", v: "Up to 8 loops × 200 devices" },
      { k: "Protocols", v: "Proprietary addressable" },
      { k: "Interfaces", v: "RS-485, Ethernet, relay" },
      { k: "Cabinets", v: "19″ rack / wall mount" },
    ],
    certs: ["IS 2189", "NFPA 72 compatible"],
  },
  {
    slug: "smoke-heat-detectors",
    name: "Smoke & Heat Detectors (Point / Duct / Beam)",
    category: "Alarm Panels & Detectors",
    spec: "Photoelectric · Thermal · Multi-sensor options",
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
    icon: Zap,
    features: ["Safe on live electrical gear", "Zero residue on equipment", "Horn for controlled application"],
    specs: [
      { k: "Capacity", v: "2 / 5 / 7 kg" },
      { k: "Fire class", v: "B & E (electrical)" },
      { k: "Discharge time", v: "≥ 9–15 s" },
    ],
    certs: ["IS 2871 Part 2", "ISI marked"],
  },
  {
    slug: "foam-extinguisher",
    name: "Foam (AFFF) Extinguishers",
    category: "Extinguishers",
    spec: "9 L / 25 L trolley · Class A & B · Blanketing action",
    icon: Layers,
    features: ["AFFF fast knock-down", "Trolley units for larger risks", "Aspirating nozzle options"],
    specs: [
      { k: "Capacity", v: "9 L / 25 L / 50 L" },
      { k: "Fire class", v: "A & B" },
      { k: "Tank", v: "Mild steel / HDPE" },
    ],
    certs: ["IS 4308", "ISI marked"],
  },
  {
    slug: "fire-hose-reels",
    name: "Fire Hose Reels (Manual / Semi-Auto)",
    category: "Hose Reels & Hoses",
    spec: "20 m × 19 mm nozzle jet · SS / CR steel drum",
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
    slug: "layflat-jacketed-hose",
    name: "Layflat Fire Hose (Jacketed)",
    category: "Hose Reels & Hoses",
    spec: "PU/EPDM lined · 10–15 bar · 20/30 m lengths",
    icon: Truck,
    features: ["High burst pressure safety margin", "Mildew & abrasion resistant jacket", "Coupled ends on request"],
    specs: [
      { k: "Diameter", v: '45 / 63 / 70 mm (1¾″–2½″)' },
      { k: "Working pressure", v: "10–15 bar" },
      { k: "Length", v: "20 m / 30 m" },
    ],
    certs: ["NFPA 1961", "IS 13933"],
  },
  {
    slug: "fm200-cylinder-bank",
    name: "FM-200 / Novec Suppression Cylinder Bank",
    category: "Suppression Cylinders",
    spec: "48/90/120 L cylinders · Enclosure tested · Solenoid valves",
    icon: Atom,
    features: ["Agent-purity certified fill", "Pressure switches & safety valves", "Cabinet or rack mounting"],
    specs: [
      { k: "Agent", v: "FM-200 / Novec 1230 / IG-541" },
      { k: "Cylinder size", v: "48 / 90 / 120 L" },
      { k: "Discharge time", v: "≤ 10 s (typical)" },
      { k: "Monitoring", v: "Pressure feedback" },
    ],
    certs: ["ISO 14520", "NFPA 2001"],
  },
  {
    slug: "co2-cylinders",
    name: "CO₂ Suppression Cylinders (Fixed System)",
    category: "Suppression Cylinders",
    spec: "45–70 kg fill · Manifold discharge · Pilot actuation",
    icon: Radiation ?? Cog,
    features: ["Total-flood or local application", "Mechanical/pilot actuation options", "High-pressure manifold design"],
    specs: [
      { k: "Fill", v: "45 / 55 / 70 kg" },
      { k: "Pressure", v: "51.7 bar at 20°C" },
      { k: "Activation", v: "Automatic / manual / remote" },
    ],
    certs: ["IS 15105", "NFPA 12"],
  },
  {
    slug: "safety-signage",
    name: "Safety Signage & Photoluminescent Boards",
    category: "Safety Signage",
    spec: "Exit / mandatory / hazard · ISO 7010 · Photolum option",
    icon: Lightbulb,
    features: ["ISO 7010 compliant pictograms", "Photoluminescent glow-in-dark options", "Custom site-wide signage plans"],
    specs: [
      { k: "Material", v: "AD vinyl, acrylic, photolum" },
      { k: "Sizes", v: "A4 – A0 & custom" },
      { k: "Standard", v: "ISO 7010 / IS 3597" },
    ],
    certs: ["ISO 7010", "IS 3597"],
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
   CLIENT LOGOS (placeholder names for the marquee)
   ════════════════════════════════════════════════════════════ */
export const clientLogos = [
  { name: "ACME LOGISTICS" },
  { name: "NOVA PHARMA" },
  { name: "GRIDWORKS POWER" },
  { name: "BLUEHARBOR OIL" },
  { name: "METRO MALLS" },
  { name: "ORBIT DATA" },
  { name: "STEELCRAFT INDUSTRIES" },
  { name: "CAREPLUS HOSPITALS" },
  { name: "SKYLINE TOWERS" },
  { name: "AEROTECH SYSTEMS" },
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

export const certificationStrip = [
  { icon: Stamp, label: "ISO 9001:2015", note: "Quality management" },
  { icon: ShieldCheck, label: "Fire Dept. Licensed", note: "Approved contractor" },
  { icon: BadgeCheck, label: "OEM Trained", note: "Panel & pump partners" },
  { icon: FileCheck, label: "NFPA Compliant", note: "Design & installation" },
  { icon: Award, label: "Labour Licence", note: "Statutory compliant" },
  { icon: Landmark, label: "ESIC & GST", note: "Fully registered" },
];

/* ════════════════════════════════════════════════════════════
   CERTIFICATIONS PAGE
   ════════════════════════════════════════════════════════════ */
export const certifications = [
  { icon: Stamp, title: "ISO 9001:2015 — QMS", issuer: "[CERTIFYING BODY]", number: "[CERTIFICATE NO.]", validity: "Valid till [DATE]", note: "Quality management for design, installation and servicing of fire protection systems." },
  { icon: ShieldCheck, title: "Fire Service Approved Contractor", issuer: "[STATE] FIRE SERVICE", number: "[LICENCE NO.]", validity: "Renewed [DATE]", note: "Empanelled for installation and NOC-related works with the state fire authority." },
  { icon: BadgeCheck, title: "OEM Partnership — Pumps & Panels", issuer: "[OEM NAME]", number: "[PARTNER ID]", validity: "Active", note: "Authorised supply, installation and commissioning partner for fire pumps and alarm panels." },
  { icon: FileCheck, title: "NFPA Practitioner Credentials", issuer: "NFPA-affiliated training", number: "[TRAINING REF]", validity: "Renewed biennially", note: "Key engineers hold current NFPA training in sprinkler, alarm and suppression design." },
  { icon: Landmark, title: "Electrical Work Licence", issuer: "[AUTHORITY]", number: "[LICENCE NO.]", validity: "Valid till [DATE]", note: "Licensed for fire pump wiring, power circuits and control panel integrations." },
  { icon: Award, title: "Third-Party Test Reports", issuer: "[LAB NAME]", number: "[REPORT REF]", validity: "Per project", note: "Hydrostatic, flow and discharge test reports issued by accredited third-party labs." },
];

export const standardsFollowed = [
  { code: "NFPA 13", name: "Sprinkler Systems" },
  { code: "NFPA 14", name: "Standpipe & Hose Systems" },
  { code: "NFPA 20", name: "Fire Pumps" },
  { code: "NFPA 25", name: "Water-Based System Testing" },
  { code: "NFPA 72", name: "Fire Alarm & Detection" },
  { code: "NFPA 2001", name: "Clean Agent Systems" },
  { code: "IS 15101", name: "Sprinkler Systems (India)" },
  { code: "IS 13730", name: "Hydrant Systems (India)" },
  { code: "IS 2189", name: "Fire Alarm Systems (India)" },
  { code: "Local Norms", name: "State Fire Service Rules" },
];

/* ════════════════════════════════════════════════════════════
   CAREERS PAGE
   ════════════════════════════════════════════════════════════ */
export const culture = [
  "Sites where your work visibly protects people — not paperwork for its own sake.",
  "Certification sponsorship for engineers who want NFPA / OEM credentials.",
  "Field-first culture: the person doing the job helps decide how it's done.",
  "Safety applies to us first — our own crews get the same standard we sell.",
];

export const jobs = [
  { title: "Fire Protection Engineer", type: "Full-time", location: "[CITY] / Site", exp: "3–6 years", team: "Design", blurb: "Hydraulic design, drawings and approval packages for sprinkler & hydrant projects." },
  { title: "Site Supervisor — Installation", type: "Full-time", location: "[CITY] / Sites", exp: "5+ years", team: "Projects", blurb: "Lead piping and panel crews; own daily progress, quality and site safety." },
  { title: "AMC Technician", type: "Full-time", location: "[CITY] region", exp: "2–4 years", team: "Service", blurb: "Preventive visits, statutory testing and breakdown response across client sites." },
  { title: "Sales Engineer — Industrial", type: "Full-time", location: "[CITY]", exp: "3+ years", team: "Business Dev.", blurb: "Survey, solution mapping and proposals for factories, warehouses and campuses." },
  { title: "Project Intern (Engineering)", type: "Internship", location: "[CITY]", exp: "Fresher", team: "Projects", blurb: "Support design & site teams; stipend + PPO for strong performers." },
];

/* ════════════════════════════════════════════════════════════
   BLOG (3 seeded posts)
   ════════════════════════════════════════════════════════════ */
export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string; // ISO
  readMinutes: number;
  author: string;
  image: string;
  body: string[]; // paragraphs
};

export const blogPosts: BlogPost[] = [
  {
    slug: "sprinkler-maintenance-checklist",
    title: "The Quarterly Sprinkler Maintenance Checklist Facility Managers Actually Use",
    excerpt:
      "A practical, code-aligned checklist covering control valves, pumps, gauges and inspections — with the three items auditors flag most often.",
    category: "Maintenance",
    date: "2026-09-12",
    readMinutes: 6,
    author: "[AUTHOR NAME]",
    image: "/images/blog/sprinkler.jpg",
    body: [
      "Most sprinkler failures aren't design failures — they're attention failures. A system that was perfect at commissioning drifts quietly: a valve left half-closed after maintenance, a gauge that stopped reading, a pump that hasn't been run in months. The fix is boring, repeatable, and enormously effective: a quarterly checklist.",
      "Start with control valves. Every valve controlling a system zone should be accessible, sealed or supervised in the fully-open position, and free of corrosion. A quarter-turn check confirms nothing has crept shut. Next, gauges: all pressure gauges in range, with current inspection tags.",
      "For the pump room, run the jockey pump and confirm it starts and stops at the right pressures. The main pump gets its weekly no-flow start (log it), and a full annual flow test verifies curve performance. Listen for cavitation, check packing leakage, and confirm fuel/battery readiness on diesel units.",
      "The three items auditors flag most often: obstructed sprinkler heads (stored stock too close — keep the 450 mm clearance), missing inspection tags, and unsealed control valves. Fixing these three alone will clear the majority of observations.",
      "Finally, document everything with photos and signatures. When your insurer or fire officer asks, a dated maintenance log is worth more than any verbal assurance. If you'd like the checklist as a branded PDF for your team, ask — we'll send it across.",
    ],
  },
  {
    slug: "clean-agent-vs-water-data-centres",
    title: "Clean Agent or Water? Choosing Suppression for Data Centres and Server Rooms",
    excerpt:
      "FM-200, Novec 1230, CO₂ or pre-action sprinklers — a decision framework based on risk, cost, and how much downtime you can actually tolerate.",
    category: "Systems",
    date: "2026-08-28",
    readMinutes: 8,
    author: "[AUTHOR NAME]",
    image: "/images/blog/data-centre.jpg",
    body: [
      "The instinct in any server room is 'no water'. But suppression choice isn't about preference — it's about the specific fire risks of your load, the room's containment, and your recovery-time objective.",
      "Clean agents (FM-200, Novec 1230, IG-541) extinguish electrical and class-A fires in seconds with no residue, and they're safe for short human exposure at design concentrations. The cost: agent, cylinders and enclosure integrity testing. CO₂ is cheaper but displaces oxygen — it's only appropriate for unoccupied spaces with strong alarms.",
      "Water, done right, is still excellent value: pre-action systems keep pipes dry until detection confirms a fire, dramatically reducing accidental-discharge risk. For large white space where enclosure integrity is hard to prove, a well-designed pre-action system can be the pragmatic answer.",
      "A practical framework: if the room is small, high-value and sealable → clean agent. If it's vast, compartmentalised, and you can prove room integrity → compare pre-action total cost. If you have battery rooms, liquid loads, or smoke aspiration needs → mix solutions by zone.",
      "Whatever you choose, two things decide real-world performance: detection speed (aspirating detection buys minutes) and maintenance discipline (agencies check pressure quarterly; hoses and nozzles need annual verification).",
    ],
  },
  {
    slug: "fire-noc-guide-first-time",
    title: "Getting Your Fire NOC Without the Runaround: A First-Timer's Guide",
    excerpt:
      "What inspectors actually look for, the documents that stall applications, and how to prepare your site so approval moves in weeks, not months.",
    category: "Compliance",
    date: "2026-08-05",
    readMinutes: 7,
    author: "[AUTHOR NAME]",
    image: "/images/blog/noc.jpg",
    body: [
      "Fire NOC delays are rarely about one big flaw — they're death by a thousand observations: an obstructed exit here, an expired extinguisher there, a drawing that doesn't match site reality. Inspectors aren't obstacles; they're looking for reasons to believe your building is safe. Give them those reasons in advance.",
      "Start with documents: approved building drawings, system design drawings with hydraulic calculations, commissioning test reports, maintenance contracts and staff training records. Mismatched or outdated drawings are the single most common stall — align as-builts before filing.",
      "On site, walk the escape routes yourself: are exits unlocked and unobstructed? Is emergency lighting tested? Do extinguishers have current service tags? Is the pump room accessible with clear signage? These are the items that generate observations.",
      "Then the systems test: be ready to demonstrate alarm-to-panel communication, pump auto-start, and hydrant flow. A dry run with your AMC provider before the inspection means surprises are found by you, not by the inspector.",
      "Finally, file complete, not fast. Applications with the full checklist close in weeks; incomplete ones bounce for months. If your NOC date is approaching and you'd rather not gamble, book a pre-inspection audit — we'll hand you the punch list before they do.",
    ],
  },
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
