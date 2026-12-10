import productUniforms from "@/public/assets/images/apparel/product-uniforms.png";
import productParachute from "@/public/assets/images/apparel/product-airborne.png";
import productSafety from "@/public/assets/images/apparel/product-safety.png";
import productProtection from "@/public/assets/images/apparel/product-protection.png";
import productHeadGears from "@/public/assets/images/apparel/product-headgear.png";
import productAntiRiot from "@/public/assets/images/apparel/product-anti-riot.png";
import productShoes from "@/public/assets/images/apparel/product-shoes.png";
import productBackpacks from "@/public/assets/images/apparel/product-backpack.png";
import productVehicles from "@/public/assets/images/apparel/product-vehicles.png";
import productAirborne from "@/public/assets/images/apparel/product-airborne-gears.png";

export const COMPANY = {
  name: "Instant Shield Security Ltd",
  short: "Instant Shield",
  tagline: "Security. Protection. Capability.",
  description:
    "Integrated security, protection, procurement, engineering and project services for government institutions, corporations and institutional clients.",
};

export const CONTACT = {
  offices: [
    {
      city: "Abuja",
      addresses: [
        "Suit G 4a, Ocean Centre, Off Ladipo Diya Way",
        "Gudu District FCT, Abuja, Nigeria",
      ],
    },
    {
      city: "Owerri",
      addresses: [
        "Suit 307, Jubocs Mall, Off Portharcourt Road",
        "Area P Layout, New Owerri, Imo State",
      ],
    },
    {
      city: "Russia",
      addresses: ["16/2 Varshavskoye Shosse,", "Moscow, 117105, Russia"],
    },
  ],
  phones: ["+234 (0) 903 7488 753", "+79 091588628"],
  email: "instantshieldsecuritylimited@gmail.com",
  hours: "Monday – Friday, 8:00am – 5:00pm (WAT)",
};

export const NAV = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Products", to: "/products" },
  // { label: "Projects", to: "/projects" },
  { label: "Gallery", to: "/gallery" },
  { label: "News", to: "/news" },
] as const;

export const TRUST_STRIP = [
  { label: "Experienced Personnel", icon: "Users" },
  { label: "Technical Expertise", icon: "Cpu" },
  { label: "Project Management", icon: "ClipboardList" },
  { label: "Procurement & Supply", icon: "Truck" },
  { label: "Security & Protection", icon: "ShieldCheck" },
  { label: "Quality & HSE", icon: "BadgeCheck" },
] as const;

export const RESOURCES = [
  {
    title: "Responsive Delivery",
    body: "Coordinated order processing and logistics, planned around agreed requirements and timelines.",
  },
  {
    title: "One Sourcing Partner",
    body: "Equipment, apparel and protective supplies brought together through one procurement relationship.",
  },
  {
    title: "Modern Solutions",
    body: "Products and sourcing approaches selected to keep pace with evolving operational needs.",
  },
  {
    title: "Customization Options",
    body: "Fabric, materials, colours and product details can be discussed around each client brief.",
  },
  {
    title: "Operational Experience",
    body: "Teams that have worked together long enough to guarantee fluidity of operation.",
  },
  {
    title: "Security Consultancy",
    body: "Advisory services to help clients define operational requirements and sourcing specifications.",
  },
];

export const SERVICES = [
  {
    slug: "military-apparel-supplies",
    title: "Military Apparel & Uniforms",
    icon: "ShieldCheck",
    body: "Professional military and tactical apparel supplied to meet operational requirements, environmental conditions and organizational specifications, with options for standardized or customized designs.",
    image: productUniforms,
    alt: "A range of military uniforms and duty clothing displayed on mannequins",
  },
  {
    slug: "armour-gear",
    title: "Armour / Protective Gears",
    icon: "UserCheck",
    body: "Ballistic and protective equipment designed to provide reliable protection for personnel operating in high-risk and demanding environments.",
    image: productProtection,
    alt: "A range of ballistic and protective gear displayed on a workbench",
  },
  {
    slug: "specialist-equipment",
    title: "Specialist Equipment",
    icon: "Shield",
    body: "Specialist equipment, including parachute systems, sourced to defined specifications.",
    image: productParachute,
    alt: "Parachute canopy, harness and packed rig laid out for equipment inspection",
  },
  {
    slug: "outdoor-gears-accessories",
    title: "Outdoor Gears & Accessories",
    icon: "HardHat",
    body: "Practical outdoor and field equipment designed to support personnel during extended outdoor operations, expeditions, training and challenging environmental conditions.",
    image: productSafety,
    alt: "A range of outdoor and field equipment displayed on a workbench",
  },
  {
    slug: "head-gear",
    title: "Head Gear",
    icon: "Shield",
    body: "A range of military, tactical and protective head gear designed to provide comfort, protection and a professional appearance across demanding operational environments.",
    image: productHeadGears,
    alt: "Modern tactical military helmet with camouflage cover and adjustable chin strap",
  },
  {
    slug: "anti-riot-gear",
    title: "Anti-Riot Gear",
    icon: "Package",
    body: "Specialized protective equipment designed to help authorized personnel operate safely and effectively during crowd-control and public-order situations.",
    image: productAntiRiot,
    alt: "Complete anti-riot protective equipment featuring a helmet, body armour and riot shield",
  },
  {
    slug: "military-shoes",
    title: "Military Shoes",
    icon: "Truck",
    body: "Durable military and tactical footwear designed to provide comfort, stability and reliable performance across demanding operational environments.",
    image: productShoes,
    alt: "Durable military combat boots with reinforced leather construction and rugged anti-slip soles",
  },
  {
    slug: "military-backpacks",
    title: "Military Backpacks",
    icon: "ClipboardList",
    body: "Durable military and tactical backpacks designed to support personnel with reliable storage, organization and mobility in demanding operational environments.",
    image: productBackpacks,
    alt: "Military tactical backpack with camouflage fabric, multiple storage compartments and MOLLE attachment system",
  },
  {
    slug: "vehicles",
    title: "Vehicles",
    icon: "Truck",
    body: "Specialized vehicles designed to support security, transportation, logistics and operational requirements in demanding environments.",
    image: productVehicles,
    alt: "A fleet of specialized vehicles including armored personnel carriers and tactical transport trucks",
  },
  {
    slug: "military-civilian-airborne-gears",
    title: "Military & Civilian Airborne Gears",
    icon: "Droplets",
    body: "Specialized airborne equipment designed to support military and civilian aviation operations, airborne activities and personnel operating in demanding aerial environments.",
    image: productAirborne,
    alt: "A range of airborne equipment including parachutes, harnesses and safety gear for military and civilian aviation operations",
  },
];

export const EXPERTISE_FIELDS = [
  "Oil & Gas",
  "Telecommunications",
  "Universities",
  "Banking",
  "Consultancy",
  "Research Institutions",
  "Computer & Security Services",
  "Process Industries",
];

export const PRINCIPLES = [
  {
    title: "Top Quality Services",
    body: "Every engagement is measured against the standard our clients are entitled to expect.",
  },
  {
    title: "Competency",
    body: "Work is assigned to personnel with the demonstrated skill to execute it.",
  },
  {
    title: "Continuous Review of Quality",
    body: "Delivery is reviewed continuously, not only at completion.",
  },
  {
    title: "Human Assets & Environment",
    body: "Optimum value is placed on our people and on the environments we operate in.",
  },
  {
    title: "Trust & Accountability",
    body: "Clear ownership, clear reporting, and commitments that are kept.",
  },
  {
    title: "Ethics & Integrity",
    body: "The highest ethical standard governs how contracts are pursued and delivered.",
  },
];

export const PROJECTS = [
  {
    year: "2010",
    title:
      "Procurement and Distribution of 7,000 doses of MDGs specially branded ACTS (Artesunate Amodiaquine) for the state malaria intervention programme",
    client: "Office of the Governor, Imo State",
    tag: "Health",
  },
  {
    year: "2010",
    title:
      "Procurement and Distribution of 5,704 doses of MDGs specially branded SP (Sulphadoxine Pyrimethamine) supporting maternal and child health objectives",
    client: "Office of the Governor / Imo MDGs",
    tag: "Health",
  },
  {
    year: "2011",
    title:
      "Supply of School Furniture for Secondary Schools across Aniocha LGA, Anambra State, expanding classroom capacity and improving learning conditions",
    client: "Ministry of Education, Anambra State",
    tag: "Education",
  },
  {
    year: "2013",
    title:
      "Supply of 1,800 bags of rice under the state civil service welfare programme — delivered and distributed on schedule.",
    client: "Imo State Civil Service Commission",
    tag: "Supply",
  },
  {
    year: "2013",
    title:
      "Supply of 350 hampers for the Office of the Head of Service — coordinated procurement, packaging, and distribution.",
    client: "Office of the Head of Service, Imo State",
    tag: "Supply",
  },
  {
    year: "2013",
    title:
      "Supply of 4,800 bags of rice to (IMHASCOM) in December 2013 — a high-volume contract fulfilled within a tight festive-season deadline.",
    client: "Imo House of Assembly Service Commission",
    tag: "Government Contract",
  },
];

export const EXECUTION_MODEL = [
  {
    title: "Direct Execution",
    body: "Contracts delivered in-house using the company's own personnel, equipment and supervisory structure.",
  },
  {
    title: "Personnel Deployment",
    body: "Deputation of qualified personnel to client operations under formal agreements.",
  },
  {
    title: "Strategic Subcontracting",
    body: "Controlled subcontracting where scope, capacity or specialism makes it the right route.",
  },
];

export const HSE_SCOPE = [
  "Raw Material Procurement",
  "Technical & Operational Integrity",
  "Product Handling",
  "Waste Disposal",
  "Reuse & Recycling",
  "Project Development",
  "Commercial Agreements",
  "Contractors & Suppliers",
];

export const INDUSTRIES = [
  "Government",
  "Oil & Gas",
  "Banking & Finance",
  "Telecommunications",
  "Education",
  "Research Institutions",
  "Manufacturing",
  "Infrastructure",
  "Corporate Organizations",
  "Public Sector",
];

/** EDITABLE PLACEHOLDERS — replace with the client's confirmed management team. */
export const LEADERSHIP = [
  {
    name: "[Editable: Name]",
    role: "Managing Director / Chief Executive",
    bio: "[Editable: professional biography covering experience, sector background and areas of responsibility.]",
  },
  {
    name: "[Editable: Name]",
    role: "Executive Director, Operations",
    bio: "[Editable: professional biography covering operational leadership and field delivery experience.]",
  },
  {
    name: "[Editable: Name]",
    role: "Head, Technical Services",
    bio: "[Editable: professional biography covering engineering and technical supervision experience.]",
  },
  {
    name: "[Editable: Name]",
    role: "Head, Procurement & Supply Chain",
    bio: "[Editable: professional biography covering procurement, logistics and distribution experience.]",
  },
  {
    name: "[Editable: Name]",
    role: "Head, Security & Protective Services",
    bio: "[Editable: professional biography covering protective operations and personnel management.]",
  },
  {
    name: "[Editable: Name]",
    role: "Head, Quality, Health, Safety & Environment",
    bio: "[Editable: professional biography covering HSE governance and quality assurance.]",
  },
];

export const Clients = [
  {
    name: "Nigerian Police Force",
    logo: "/assets/clients/police.jpg",
  },
  {
    name: "Department of State Services (DSS)",
    logo: "/assets/clients/dss.jpeg",
  },
  {
    name: "Civil Defence Corps",
    logo: "/assets/clients/civil-defence.jpg",
  },
  {
    name: "NDLEA",
    logo: "/assets/clients/ndlea.jpg",
  },
  {
    name: "NEMA",
    logo: "/assets/clients/nema.png",
  },
  {
    name: "ONSA",
    logo: "/assets/clients/onsa.jpg",
  },
  {
    name: "NSCDC",
    logo: "/assets/clients/nscdc.jpg",
  },
  {
    name: "FRSC",
    logo: "/assets/clients/frsc.jpg",
  },
  {
    name: "Immigration Service",
    logo: "/assets/clients/immigration.jpeg",
  },
  {
    name: "NIA",
    logo: "/assets/clients/Nigerian_National_Intelligence_Agency_crest.png",
  },
  {
    name: "DIA",
    logo: "/assets/clients/Nigerian_Defence_Intelligence_Agency_seal.png",
  },
  {
    name: "Nigerian Air Force",
    logo: "/assets/clients/Nigerian_Air_Force.png",
  },
  {
    name: "Federal Fire Service",
    logo: "/assets/clients/federal_fire_service.jpg",
  },
  {
    name: "Nigerian Navy",
    logo: "/assets/clients/Nigerian_Navy.png",
  },
  {
    name: "FCT Administration",
    logo: "/assets/clients/Emblem_of_Abuja_Federal_Capital_Territory.png",
  },
  {
    name: "Nigerian Customs Service",
    logo: "/assets/clients/nigerian_custom_service.jpg",
  },
];
