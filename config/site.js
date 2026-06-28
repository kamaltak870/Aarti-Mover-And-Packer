// config/site.js
// Single source of truth for every piece of dynamic content on the site.
// Update values here and the whole site (metadata, hero, services, fleet,
// testimonials, gallery, footer) updates with it — nothing is hardcoded
// in the page or layout components.

// Single source of truth for service-area coverage. company.serviceAreas
// (a flat city-name list used by the homepage ticker/search and the
// MovingCompany JSON-LD areaServed field) and the richer top-level
// serviceAreas array (used by the dedicated /service-areas page) both
// derive from this, so the two can never drift out of sync.
const serviceAreaDetails = [
  {
    id: "delhi-ncr",
    slug: "delhi-ncr",
    city: "Delhi NCR",
    state: "Delhi / Haryana / UP",
    region: "North",
    coverageType: "Primary Hub",
    isPrimaryHub: true,
    responseTime: "Same-day dispatch",
    description:
      "Our headquarters and largest local fleet, covering Gurugram, Delhi, Noida, Faridabad and Ghaziabad with same-day dispatch.",
  },
  {
    id: "mumbai",
    slug: "mumbai",
    city: "Mumbai",
    state: "Maharashtra",
    region: "West",
    coverageType: "Full Local Coverage",
    isPrimaryHub: false,
    responseTime: "Next-day dispatch",
    description:
      "A dedicated local crew and fleet stationed in Mumbai for household, office and warehouse moves across the metro region.",
  },
  {
    id: "bengaluru",
    slug: "bengaluru",
    city: "Bengaluru",
    state: "Karnataka",
    region: "South",
    coverageType: "Full Local Coverage",
    isPrimaryHub: false,
    responseTime: "Next-day dispatch",
    description:
      "Full local fleet and packing crews based in Bengaluru, serving the city's tech corridors and surrounding residential hubs.",
  },
  {
    id: "pune",
    slug: "pune",
    city: "Pune",
    state: "Maharashtra",
    region: "West",
    coverageType: "Full Local Coverage",
    isPrimaryHub: false,
    responseTime: "Next-day dispatch",
    description:
      "Local crews covering Pune and its IT park clusters, with frequent shuttle lanes to Mumbai.",
  },
  {
    id: "hyderabad",
    slug: "hyderabad",
    city: "Hyderabad",
    state: "Telangana",
    region: "South",
    coverageType: "Full Local Coverage",
    isPrimaryHub: false,
    responseTime: "Next-day dispatch",
    description:
      "Local fleet stationed in Hyderabad for residential and corporate relocations across the city.",
  },
  {
    id: "chennai",
    slug: "chennai",
    city: "Chennai",
    state: "Tamil Nadu",
    region: "South",
    coverageType: "Full Local Coverage",
    isPrimaryHub: false,
    responseTime: "Next-day dispatch",
    description:
      "A South India regional hub coordinating local moves in Chennai and onward routes across Tamil Nadu.",
  },
  {
    id: "kolkata",
    slug: "kolkata",
    city: "Kolkata",
    state: "West Bengal",
    region: "East",
    coverageType: "Scheduled Lane Coverage",
    isPrimaryHub: false,
    responseTime: "2–3 day scheduling window",
    description:
      "Served via scheduled intercity lanes from our Delhi NCR hub, with regular weekly departures.",
  },
  {
    id: "chandigarh",
    slug: "chandigarh",
    city: "Chandigarh",
    state: "Chandigarh (UT)",
    region: "North",
    coverageType: "Scheduled Lane Coverage",
    isPrimaryHub: false,
    responseTime: "1–2 day scheduling window",
    description:
      "Close enough to Delhi NCR for frequent scheduled runs, with mini-truck options for local shifts.",
  },
  {
    id: "ahmedabad",
    slug: "ahmedabad",
    city: "Ahmedabad",
    state: "Gujarat",
    region: "West",
    coverageType: "Scheduled Lane Coverage",
    isPrimaryHub: false,
    responseTime: "2–3 day scheduling window",
    description:
      "Routed via our Mumbai and Delhi NCR hubs on scheduled lanes, with part-load options for smaller shipments.",
  },
  {
    id: "jaipur",
    slug: "jaipur",
    city: "Jaipur",
    state: "Rajasthan",
    region: "North",
    coverageType: "Scheduled Lane Coverage",
    isPrimaryHub: false,
    responseTime: "1–2 day scheduling window",
    description:
      "A short scheduled lane from Delhi NCR, popular for both household relocation and vehicle transport.",
  },
];

export const siteConfig = {
  company: {
    name: "Aarti Movers & Packers",
    legalName: "Aarti Movers & Packers",
    shortName: "Aarti Movers",
    tagline: "Safe. Fast. Reliable Relocation.",
    description:
      "Aarti Movers & Packers provides professional packing, moving, loading, unloading, household shifting, office relocation, vehicle transportation, and storage services across Punjab, Chandigarh, Haryana, and Himachal Pradesh.",
    foundedYear: 2024,
    experience: "2+ Years",
    licenseNo: "",
    gstin: "",
    cin: "",
    phone: "+918708745925",
    phoneDisplay: "+918708745925",
    whatsapp: "+918708745925",
    email: "kamaltak870@gmail.com",
    salesEmail: "kamaltak870@gmail.com",
    address: {
      line1: "Shop No. 23",
      line2: "Bhabat Road",
      city: "Zirakpur",
      state: "Punjab",
      postalCode: "140603",
      country: "India",
      full: "Shop No. 23, Bhabat Road, Zirakpur, Punjab 140603",
    },
    workingHours: {
      weekdays: "Mon – Sat: 8:00 AM – 9:00 PM",
      sunday: "Sunday: 9:00 AM – 5:00 PM",
      support: "Dispatch & customer support available 24/7",
    },
    serviceAreas: [
      "Chandigarh",

      "Mohali",

      "Panchkula",

      "Zirakpur",

      "Kharar",

      "Patiala",

      "Jalandhar",

      "Solan",

      "Shimla",

      "Ambala",

      "Rajpura",

      "Dera Bassi",

      "Ropar",

      "Nabha",

      "Ludhiana",
    ],
    social: [
      {
        platform: "instagram",
        label: "Instagram",
        url: "https://instagram.com/hauloom",
      },
      {
        platform: "facebook",
        label: "Facebook",
        url: "https://facebook.com/hauloom",
      },
      {
        platform: "linkedin",
        label: "LinkedIn",
        url: "https://linkedin.com/company/hauloom",
      },
      {
        platform: "youtube",
        label: "YouTube",
        url: "https://youtube.com/@hauloom",
      },
      { platform: "x", label: "X (Twitter)", url: "https://x.com/hauloomIN" },
    ],
  },

  nav: {
    primary: [
      { label: "Home", href: "/#home" },
      { label: "Services", href: "/#services" },
      { label: "How It Works", href: "/#process" },
      { label: "Fleet", href: "/#fleet" },
      { label: "Gallery", href: "/#gallery" },
      { label: "Reviews", href: "/#testimonials" },
      { label: "Contact", href: "/contact" },
    ],
    cta: { label: "Get a Free Quote", href: "/#quote-form" },
  },

  seo: {
    siteName: "Hauloom Relocations",
    titleTemplate: "%s | Hauloom Relocations",
    defaultTitle:
      "Hauloom Relocations | Premium Movers, Packers & Logistics in India",
    description:
      "Door-to-door home relocation, office relocation, vehicle transportation, and warehousing across 60+ Indian cities. Licensed, insured, and GPS-tracked — get a free quote today.",
    keywords: [
      "packers and movers Gurugram",
      "home relocation India",
      "office relocation services",
      "vehicle transportation India",
      "car carrier service",
      "warehousing and storage Delhi NCR",
      "international relocation India",
      "best movers and packers near me",
      "household shifting services",
      "logistics company India",
    ],
    siteUrl: "https://www.hauloom.com",
    locale: "en_IN",
    twitterHandle: "@hauloomIN",
    ogImage:
      "https://images.unsplash.com/photo-1633521248898-19cbbf9ead88?q=80&w=1200&h=630&auto=format&fit=crop",
    themeColor: [
      { media: "(prefers-color-scheme: light)", color: "#F4F5F0" },
      { media: "(prefers-color-scheme: dark)", color: "#0B0F1A" },
    ],
  },

  hero: {
    manifestTag: "Professional Packers & Movers | 2+ Years Experience",
    headline: "Trusted Packers & Movers in Chandigarh, Mohali & Tricity",
    highlight: " actually matters",
    subheadline:
      "We provide safe household shifting, office relocation, bike & car transportation, packing, loading, unloading and warehouse services with professional staff and affordable pricing.",
    primaryAction: { label: "Get a Free Quote", href: "/#quote-form" },
    secondaryAction: { label: "See How It Works", href: "/#process" },
    image: {
      src: "https://images.unsplash.com/photo-1633521248898-19cbbf9ead88?q=80&w=1600&auto=format&fit=crop",
      alt: "Hauloom relocation truck on the highway at sunset",
      width: 1600,
      height: 2000,
    },
    trackingCard: {
      label: "SHIPMENT",
      id: "HLM-22481-IN",
      from: "Gurugram",
      to: "Bengaluru",
      eta: "36 hrs",
      status: "In Transit",
    },
    stats: [
      {
        value: "2+",
        label: "Years Experience",
      },
      {
        value: "2500+",
        label: "Happy Customers",
      },
      {
        value: "9+",
        label: "Major Cities",
      },
      {
        value: "24/7",
        label: "Customer Support",
      },
    ],
  },

  trustBar: [
    {
      value: "2+",
      label: "Years Experience",
    },
    {
      value: "2500+",
      label: "Successful Moves",
    },
    {
      value: "9+",
      label: "Service Locations",
    },
    {
      value: "100%",
      label: "Customer Satisfaction",
    },
  ],

  services: [
    {
      id: "home-relocation",
      slug: "home-relocation",
      icon: "Home",
      title: "Home Relocation",
      shortDescription:
        "End-to-end household shifting with trained packers, padded transport, and unpacking at your new address.",
      description:
        "From a single-room apartment to a full villa, our crews inventory, pack, load and transport your household goods with material-specific protection, then unpack and arrange at the destination on schedule. Every move starts with a free survey so the quote you get is the quote you pay.",
      image: {
        src: "https://images.unsplash.com/photo-1758523670991-ee93bc48d81d?q=80&w=1200&auto=format&fit=crop",
        alt: "Couple carrying moving boxes into their new home",
      },
      features: [
        "Free pre-move survey",
        "Export-quality packing",
        "Unpacking & arrangement",
        "Transit insurance",
        "Furniture dismantling & reassembly",
        "Fragile item crating",
      ],
      idealFor: [
        "1–2 BHK apartments",
        "3–4 BHK villas",
        "Bachelor & family moves",
      ],
      turnaround: "Most local homes completed in a single day",
      priceFrom: "₹6,999",
      faqs: [
        {
          id: "home-relocation-1",
          question:
            "Do you provide packing boxes and materials, or do I need to arrange them?",
          answer:
            "All packing materials — boxes, bubble wrap, tape, labels — are included in the quote. Our crew brings everything needed on move day.",
        },
        {
          id: "home-relocation-2",
          question: "Can you move a 3rd-floor apartment with no lift?",
          answer:
            "Yes. Floor access is factored into the survey; we bring extra crew for walk-up buildings rather than charging a surprise fee on move day.",
        },
        {
          id: "home-relocation-3",
          question: "How far in advance should I book?",
          answer:
            "5–7 days ahead is comfortable for local moves. Month-end and weekend slots fill faster, so booking 10–14 days out is safer if your dates are fixed.",
        },
      ],
    },
    {
      id: "office-relocation",
      slug: "office-relocation",
      icon: "Building2",
      title: "Office Relocation",
      shortDescription:
        "Weekend and after-hours office moves engineered to get your team back online with zero downtime.",
      description:
        "We disassemble and relabel workstations, secure IT and server equipment, and reassemble your new office floor-plan overnight — so Monday morning starts on time. A single coordinator manages the building's facility team, lift bookings and your internal stakeholders.",
      image: {
        src: "https://images.unsplash.com/photo-1718220216044-006f43e3a9b1?q=80&w=1200&auto=format&fit=crop",
        alt: "Modern open-plan office interior with desks and chairs",
      },
      features: [
        "IT & server handling",
        "Weekend scheduling",
        "Asset tagging",
        "Floor-plan reassembly",
        "Minimal-downtime guarantee",
        "Confidential document handling",
      ],
      idealFor: ["Startups & SMEs", "Corporate floors", "Co-working spaces"],
      turnaround: "Most office moves completed overnight or over a weekend",
      priceFrom: "₹14,999",
      faqs: [
        {
          id: "office-relocation-1",
          question: "Can the move happen outside business hours?",
          answer:
            "Yes — most office relocations run Friday evening through Sunday, or after 8 PM on weeknights, specifically to avoid disrupting your team's working hours.",
        },
        {
          id: "office-relocation-2",
          question: "Who handles IT equipment like servers and monitors?",
          answer:
            "A dedicated IT-handling sub-crew anti-static wraps and crates servers, monitors and networking gear separately from general furniture, with its own inventory log.",
        },
        {
          id: "office-relocation-3",
          question:
            "Do you coordinate with our building's facility management?",
          answer:
            "Yes. Your move coordinator liaises directly with both buildings' facility teams for lift bookings, loading-dock slots and security clearances.",
        },
      ],
    },
    {
      id: "local-shifting",
      slug: "local-shifting",
      icon: "Zap",
      title: "Local Shifting",
      shortDescription:
        "Fast, lighter-touch shifting within the same city — ideal for small loads that don't need a full survey.",
      description:
        "Not every move needs a full household survey. Local Shifting is built for single rooms, PG and hostel moves, and studio apartments — book a mini-truck slot online, skip the in-person survey for loads under 10 items, and get same-day or next-day pickup with live ETA tracking.",
      image: {
        src: "https://images.unsplash.com/photo-1616432043562-3671ea2e5242?q=80&w=1200&auto=format&fit=crop",
        alt: "White closed-body freight truck used for local city shifting",
      },
      features: [
        "Same-day & next-day slots",
        "No survey needed under 10 items",
        "Hourly mini-truck options",
        "Real-time ETA tracking",
      ],
      idealFor: [
        "PG & hostel moves",
        "Studio apartments",
        "Single-room shifting",
        "Office cabin moves",
      ],
      turnaround: "Most local shifts completed within 4–6 hours",
      priceFrom: "₹2,499",
      faqs: [
        {
          id: "local-shifting-1",
          question: "Is this different from your full Home Relocation service?",
          answer:
            "Yes — Local Shifting skips the in-person survey and detailed packing for small, same-city loads, so it's quicker to book and typically finishes within a few hours.",
        },
        {
          id: "local-shifting-2",
          question: "Can I book a same-day slot?",
          answer:
            "Same-day slots are available based on mini-truck availability in your area; next-day booking guarantees a slot in almost all serviceable cities.",
        },
        {
          id: "local-shifting-3",
          question: "Is packing material included for small moves?",
          answer:
            "Basic packing material for loose items is included. Crew can also do light packing on-site for an additional charge, confirmed before the truck is loaded.",
        },
      ],
    },
    {
      id: "intercity-relocation",
      slug: "intercity-relocation",
      icon: "Globe",
      title: "Intercity Relocation",
      shortDescription:
        "City-to-city household and office relocation on dedicated or part-load trucks, with milestone tracking.",
      description:
        "For moves between Indian cities, goods travel on dedicated or part-load trucks depending on volume, with GPS tracking and milestone updates at every major stop. Declared-value transit insurance and multi-point delivery scheduling are standard. Select international relocations are also coordinated on request, with customs documentation handled end to end.",
      image: {
        src: "https://images.unsplash.com/photo-1633521248898-19cbbf9ead88?q=80&w=1200&auto=format&fit=crop",
        alt: "Multi-axle trailer truck driving on the highway between cities",
      },
      features: [
        "Dedicated & part-load options",
        "GPS-tracked transit",
        "Transit insurance to declared value",
        "Real-time milestone updates",
        "Multi-point delivery scheduling",
      ],
      idealFor: [
        "City-to-city household moves",
        "Corporate transfers",
        "Multi-city businesses",
      ],
      turnaround: "Typical transit: 2–5 days depending on distance",
      priceFrom: "₹18,999",
      faqs: [
        {
          id: "intercity-relocation-1",
          question:
            "What's the difference between dedicated and part-load transport?",
          answer:
            "A dedicated truck carries only your shipment and is faster; part-load consolidates several shipments on one truck and costs less, with a slightly longer transit window.",
        },
        {
          id: "intercity-relocation-2",
          question: "How do I track my shipment in transit?",
          answer:
            "You receive a tracking link tied to your shipment ID showing GPS location and milestone updates (dispatch, en route, arrived at destination hub, out for delivery).",
        },
        {
          id: "intercity-relocation-3",
          question: "Do you handle international relocation too?",
          answer:
            "Select international moves are coordinated on request, including customs paperwork for sea or air freight — mention this when requesting your quote.",
        },
      ],
    },
    {
      id: "vehicle-transportation",
      slug: "vehicle-transportation",
      icon: "Car",
      title: "Vehicle Transportation",
      shortDescription:
        "Closed and open car-carrier trailers for safe, scratch-free transport of cars and two-wheelers.",
      description:
        "Your vehicle is wheel-strapped, photographed for condition records, and moved on dedicated car carriers with live GPS tracking from pickup to delivery. Open carriers suit most sedans and hatchbacks; enclosed carriers are available for premium or vintage vehicles.",
      image: {
        src: "https://images.unsplash.com/photo-1742940796395-b2a614941353?q=80&w=1200&auto=format&fit=crop",
        alt: "Car transporter truck driving along the highway",
      },
      features: [
        "Open & enclosed carriers",
        "Condition photo report",
        "Door-to-door delivery",
        "Bike transport add-on",
      ],
      idealFor: [
        "Car relocation",
        "Two-wheeler transport",
        "Dealership transfers",
      ],
      turnaround: "Typical transit: 2–6 days depending on distance",
      priceFrom: "₹5,499",
      faqs: [
        {
          id: "vehicle-transportation-1",
          question: "Is my vehicle insured during transit?",
          answer:
            "Yes, transit insurance is included as standard, with a condition report photographed at pickup and re-checked against delivery to settle any claim quickly.",
        },
        {
          id: "vehicle-transportation-2",
          question: "Can I transport a bike along with a car?",
          answer:
            "Yes — two-wheelers can be added to most car-carrier bookings as an add-on, or booked independently for smaller shipments.",
        },
        {
          id: "vehicle-transportation-3",
          question: "Do I need to drain the fuel tank before transport?",
          answer:
            "No full drain is required; we ask that the tank be kept under a quarter full for safety and weight compliance on the carrier.",
        },
      ],
    },
    {
      id: "warehousing",
      slug: "warehousing",
      icon: "Warehouse",
      title: "Warehousing",
      shortDescription:
        "Climate-aware, racked storage for short-term gaps between move-out and move-in, or long-term archiving.",
      description:
        "Goods are barcoded and racked in secured, CCTV-monitored facilities with pest control and fire safety compliance, available on flexible monthly terms. Request partial withdrawals at any time using your barcoded inventory — no need to dig through the whole consignment.",
      image: {
        src: "https://images.unsplash.com/photo-1749244768351-2726dc23d26c?q=80&w=1200&auto=format&fit=crop",
        alt: "Warehouse interior filled with shelves and storage boxes",
      },
      features: [
        "Barcoded inventory",
        "CCTV-monitored",
        "Flexible monthly terms",
        "Inward/outward reports",
        "Partial withdrawal on request",
      ],
      idealFor: [
        "Gap between leases",
        "Renovation storage",
        "Business archiving",
      ],
      turnaround: "Same-day inward processing on delivery",
      priceFrom: "₹1,499/month",
      faqs: [
        {
          id: "warehousing-1",
          question: "What's the minimum storage period?",
          answer:
            "There's no minimum lock-in — billing is monthly, and you can request withdrawal of part or all of your consignment with a few days' notice.",
        },
        {
          id: "warehousing-2",
          question: "Is my stored inventory insured?",
          answer:
            "Yes, storage insurance against fire, theft and water damage is included; higher declared-value cover is available as an add-on.",
        },
        {
          id: "warehousing-3",
          question:
            "Can I retrieve specific boxes without unpacking everything?",
          answer:
            "Yes — every box is barcoded at intake, so you can request specific items by inventory number rather than the full consignment.",
        },
      ],
    },
    {
      id: "packing-services",
      slug: "packing-services",
      icon: "PackageCheck",
      title: "Packing Services",
      shortDescription:
        "Material-grade packing for electronics, glassware, art and furniture, bookable on its own or with a move.",
      description:
        "Every item is wrapped to its own risk profile: bubble-wrap and corner guards for electronics, crating for art and mirrors, and blanket-wrap for furniture. Book packing alone if you're self-driving the move, or bundle it with any relocation service for a single coordinated visit.",
      image: {
        src: "https://images.unsplash.com/photo-1683831501503-774c2d243e2e?q=80&w=1200&auto=format&fit=crop",
        alt: "Packed cardboard boxes in an empty room during a home move",
      },
      features: [
        "Item-specific materials",
        "Fragile & art crating",
        "Labeled inventory",
        "Debris pickup after unpacking",
      ],
      idealFor: [
        "Self-drive movers",
        "Fragile & high-value items",
        "Pre-move declutter packs",
      ],
      turnaround: "A 2BHK is typically fully packed within a day",
      priceFrom: "₹999",
      faqs: [
        {
          id: "packing-services-1",
          question: "Can I book packing without booking the actual move?",
          answer:
            "Yes — packing is available as a standalone service if you're arranging your own transport, and the same crew can unpack at the destination on request.",
        },
        {
          id: "packing-services-2",
          question: "Do you pack and crate artwork or mirrors?",
          answer:
            "Yes, fragile and high-value items like art, mirrors and glassware get custom crating or rigid double-wall cartons, not just bubble wrap.",
        },
        {
          id: "packing-services-3",
          question: "Will you remove the packing debris afterward?",
          answer:
            "Yes, debris pickup after unpacking is included so you're not left with a pile of cartons and packing paper to dispose of yourself.",
        },
      ],
    },
  ],

  whyChooseUs: [
    {
      id: "licensed-insured",
      icon: "ShieldCheck",
      title: "Licensed & Insured",
      description:
        "Every move is covered under transit insurance, with a registered IBA mover license on file.",
    },
    {
      id: "gps-fleet",
      icon: "Radar",
      title: "GPS-Tracked Fleet",
      description:
        "Track your shipment's live location and ETA from pickup to final delivery.",
    },
    {
      id: "trained-crew",
      icon: "Users",
      title: "Trained Packing Crews",
      description:
        "In-house crews trained on material-specific packing, not subcontracted day labor.",
    },
    {
      id: "on-time",
      icon: "Clock",
      title: "On-Time Guarantee",
      description:
        "Delivery windows are committed in writing, with compensation for missed slots.",
    },
    {
      id: "transparent-pricing",
      icon: "Receipt",
      title: "Transparent Pricing",
      description:
        "A binding written quote after survey — no hidden charges added on delivery day.",
    },
    {
      id: "support",
      icon: "PhoneCall",
      title: "24/7 Dispatch Support",
      description:
        "A dedicated move coordinator is reachable throughout your relocation, day or night.",
    },
  ],

  process: [
    {
      step: 1,
      id: "quote",
      icon: "ClipboardList",
      title: "Get a Free Quote",
      description:
        "Share your move details online or by phone and receive a binding written estimate within hours.",
    },
    {
      step: 2,
      id: "survey",
      icon: "Search",
      title: "Site Survey & Planning",
      description:
        "A coordinator visits or video-surveys your space to plan crew size, materials and vehicle type.",
    },
    {
      step: 3,
      id: "packing",
      icon: "PackageCheck",
      title: "Professional Packing",
      description:
        "Trained packers wrap and label every item, building a barcoded inventory as they go.",
    },
    {
      step: 4,
      id: "transit",
      icon: "Truck",
      title: "Transit & Live Tracking",
      description:
        "Your shipment moves on a dedicated or part-load vehicle, trackable via GPS in real time.",
    },
    {
      step: 5,
      id: "delivery",
      icon: "Home",
      title: "Delivery & Setup",
      description:
        "Goods are unloaded, unpacked, and arranged at the destination, matched against the inventory.",
    },
  ],

  fleet: [
    {
      id: "mini-trucks",
      slug: "mini-trucks",
      icon: "Zap",
      name: "Mini Trucks",
      tagline: "Light, agile, built for the city",
      description:
        "Compact open or closed-body trucks built for narrow lanes, gated societies and basement parking that larger vehicles can't reach. The default choice for small, same-city loads booked through Local Shifting.",
      image: {
        src: "https://images.unsplash.com/photo-1515119349116-382107595bb3?q=80&w=1200&auto=format&fit=crop",
        alt: "Small box truck running through a city street in daylight",
      },
      capacity: {
        weight: "750 kg – 1.5 tonnes",
        volume: "Approx. 150 cu. ft",
        dimensions: "8 ft × 5 ft × 5 ft (L×W×H)",
      },
      specifications: [
        { label: "Body Type", value: "Open or closed body" },
        { label: "Axles", value: "2" },
        { label: "Loading Height", value: "2.5 ft" },
        { label: "Fuel Type", value: "Diesel / CNG" },
        { label: "Tail-lift", value: "Not available" },
      ],
      benefits: [
        "Fits through narrow city lanes and gated societies",
        "Lowest per-trip cost for small loads",
        "Fastest to dispatch — often available same-day",
        "No survey required for loads under 10 items",
      ],
      idealFor: [
        "Studio & 1BHK moves",
        "PG/hostel shifting",
        "Office cabin moves",
        "Small appliance delivery",
      ],
      pairsWith: ["local-shifting", "packing-services"],
    },
    {
      id: "moving-vans",
      slug: "moving-vans",
      icon: "Boxes",
      name: "Moving Vans",
      tagline: "The everyday household workhorse",
      description:
        "Enclosed cargo vans that protect goods from weather and dust on the way to a new home or a small office. The standard vehicle for most local Home Relocation and Office Relocation bookings.",
      image: {
        src: "https://images.unsplash.com/photo-1616432043562-3671ea2e5242?q=80&w=1200&auto=format&fit=crop",
        alt: "White closed-body freight van on the road",
      },
      capacity: {
        weight: "1.5 – 3 tonnes",
        volume: "Approx. 400 cu. ft",
        dimensions: "10 ft × 6 ft × 6 ft (L×W×H)",
      },
      specifications: [
        { label: "Body Type", value: "Fully enclosed" },
        { label: "Axles", value: "2" },
        { label: "Loading Height", value: "3 ft" },
        { label: "Fuel Type", value: "Diesel" },
        { label: "Tail-lift", value: "Available on request" },
      ],
      benefits: [
        "Fully weatherproofed cargo box protects furniture and boxes",
        "Right-sized for 1–2 BHK homes without paying for unused space",
        "Lockable rear shutter for secure transit",
        "Comfortably fits dismantled furniture and appliances",
      ],
      idealFor: ["1–2 BHK homes", "Small office moves", "Showroom deliveries"],
      pairsWith: ["home-relocation", "office-relocation"],
    },
    {
      id: "large-trucks",
      slug: "large-trucks",
      icon: "Truck",
      name: "Large Trucks",
      tagline: "Multi-axle haulage for bigger loads",
      description:
        "Multi-axle trucks built for full households, large offices and the longer hauls between cities. The backbone of our Intercity Relocation fleet, with the stability and capacity for fully loaded runs.",
      image: {
        src: "https://images.unsplash.com/photo-1633521248898-19cbbf9ead88?q=80&w=1200&auto=format&fit=crop",
        alt: "Multi-axle large truck driving on the highway at sunset",
      },
      capacity: {
        weight: "6 – 10 tonnes",
        volume: "Approx. 900 cu. ft",
        dimensions: "20 ft × 7.5 ft × 7.5 ft (L×W×H)",
      },
      specifications: [
        { label: "Body Type", value: "Fully enclosed" },
        { label: "Axles", value: "3" },
        { label: "Loading Height", value: "3.5 ft" },
        { label: "Fuel Type", value: "Diesel" },
        { label: "Tail-lift", value: "Available on request" },
      ],
      benefits: [
        "Handles a full 3–4 BHK home or office floor in one trip",
        "Multi-axle stability for long-distance highway runs",
        "GPS-tracked with milestone updates en route",
        "Reduces per-kg cost on larger, longer shipments",
      ],
      idealFor: [
        "3–4 BHK villas",
        "Full office relocations",
        "Intercity household moves",
      ],
      pairsWith: ["intercity-relocation", "office-relocation"],
    },
    {
      id: "container-trucks",
      slug: "container-trucks",
      icon: "Container",
      name: "Container Trucks",
      tagline: "Fully enclosed, weatherproof, long-haul ready",
      description:
        "Sealed shipping containers on a flatbed chassis, used for warehouse-to-warehouse transfers, bulk corporate relocations and consolidated part-load freight where security and weatherproofing matter most.",
      image: {
        src: "https://images.unsplash.com/photo-1748156329921-af48abca126f?q=80&w=1200&auto=format&fit=crop",
        alt: "Close-up view of a large enclosed container truck",
      },
      capacity: {
        weight: "10 – 16 tonnes",
        volume: "Approx. 1,400 cu. ft",
        dimensions: "32 ft × 8 ft × 8 ft (L×W×H)",
      },
      specifications: [
        { label: "Body Type", value: "Sealed container" },
        { label: "Axles", value: "3–4" },
        { label: "Loading Height", value: "4 ft, dock-leveler compatible" },
        { label: "Fuel Type", value: "Diesel" },
        { label: "Tail-lift", value: "Hydraulic lift gate available" },
      ],
      benefits: [
        "Sealed container deters tampering and weather damage",
        "Highest capacity in the fleet for bulk or part-load freight",
        "Dock-compatible loading height for warehouse transfers",
        "Best per-tonne cost on long-haul, high-volume shipments",
      ],
      idealFor: [
        "Warehouse-to-warehouse transfers",
        "Large corporate relocations",
        "Bulk & part-load freight",
      ],
      pairsWith: ["warehousing", "intercity-relocation"],
    },
  ],

  // Reuses the same serviceAreaDetails source that feeds
  // company.serviceAreas above — the rich, per-city shape needed by
  // app/service-areas/page.js.
  serviceAreas: serviceAreaDetails,
  testimonials: [
    {
      id: "t1",
      name: "Harpreet Singh",
      location: "Mohali",
      service: "Household Shifting",
      rating: 5,
      quote:
        "The entire shifting process was smooth and hassle-free. The team packed every item carefully and delivered everything to our new home in Chandigarh without any damage. Highly recommended!",
      avatar: "https://i.pravatar.cc/300?img=12",
    },
    {
      id: "t2",
      name: "Neha Sharma",
      location: "Zirakpur",
      service: "Home Relocation",
      rating: 5,
      quote:
        "Aarti Movers & Packers offered excellent service at a reasonable price. Their staff was polite, punctual, and handled our furniture with great care. I would definitely use them again.",
      avatar: "https://i.pravatar.cc/300?img=32",
    },
    {
      id: "t3",
      name: "Amanpreet Kaur",
      location: "Patiala",
      service: "Office Relocation",
      rating: 5,
      quote:
        "We shifted our office from Patiala to Mohali, and the entire move was completed on schedule. Everything was well organized, and there was no disruption to our business.",
      avatar: "https://i.pravatar.cc/300?img=47",
    },
    {
      id: "t4",
      name: "Rajesh Kumar",
      location: "Chandigarh",
      service: "Car Transportation",
      rating: 5,
      quote:
        "My car was transported safely from Chandigarh to Shimla without a single scratch. The pickup and delivery were on time, and the communication throughout the journey was excellent.",
      avatar: "https://i.pravatar.cc/300?img=68",
    },
    {
      id: "t5",
      name: "Simran Kaur",
      location: "Panchkula",
      service: "Local Shifting",
      rating: 5,
      quote:
        "The booking process was simple, the team arrived on time, and the move was completed much faster than expected. Great service with transparent pricing and no hidden charges.",
      avatar: "https://i.pravatar.cc/300?img=49",
    },
    {
      id: "t6",
      name: "Manish Verma",
      location: "Jalandhar",
      service: "Intercity Relocation",
      rating: 5,
      quote:
        "Our household goods were shifted safely from Jalandhar to Zirakpur. The packing quality was excellent, and every item reached in perfect condition. Thank you for the professional service.",
      avatar: "https://i.pravatar.cc/300?img=15",
    },
  ],

  gallery: [
    // ── Trucks & Fleet ─────────────────────────────────────────────
    {
      id: "g-fleet-01",
      category: "Trucks & Fleet",
      caption: "Multi-axle trailer cruising the golden-hour highway",
      image: {
        src: "https://images.unsplash.com/photo-1633521248898-19cbbf9ead88?q=80&w=1200&auto=format&fit=crop",
        alt: "Multi-axle trailer truck on the highway at sunset",
        width: 800,
        height: 1000,
      },
    },
    {
      id: "g-fleet-02",
      category: "Trucks & Fleet",
      caption: "Car transporter with a full load, highway bound",
      image: {
        src: "https://images.unsplash.com/photo-1742940796395-b2a614941353?q=80&w=1200&auto=format&fit=crop",
        alt: "Car transporter truck driving on the highway",
        width: 1200,
        height: 800,
      },
    },
    {
      id: "g-fleet-03",
      category: "Trucks & Fleet",
      caption: "14ft enclosed van — the go-to for city moves",
      image: {
        src: "https://images.unsplash.com/photo-1616432043562-3671ea2e5242?q=80&w=1200&auto=format&fit=crop",
        alt: "White closed-body freight van on a city road",
        width: 1200,
        height: 900,
      },
    },
    {
      id: "g-fleet-04",
      category: "Trucks & Fleet",
      caption: "XL container truck — intercity and warehouse runs",
      image: {
        src: "https://images.unsplash.com/photo-1748156329921-af48abca126f?q=80&w=1200&auto=format&fit=crop",
        alt: "Close-up of an enclosed orange container truck",
        width: 1200,
        height: 800,
      },
    },
    {
      id: "g-fleet-05",
      category: "Trucks & Fleet",
      caption: "Mini truck — small loads, narrow lanes, same-day dispatch",
      image: {
        src: "https://images.unsplash.com/photo-1515119349116-382107595bb3?q=80&w=1200&auto=format&fit=crop",
        alt: "Small box truck running through a city street in daylight",
        width: 1200,
        height: 800,
      },
    },
    // ── Warehousing ────────────────────────────────────────────────
    {
      id: "g-wh-01",
      category: "Warehousing",
      caption: "Barcoded inventory racked floor-to-ceiling",
      image: {
        src: "https://images.unsplash.com/photo-1749244768351-2726dc23d26c?q=80&w=1200&auto=format&fit=crop",
        alt: "Warehouse interior filled with rows of storage shelving",
        width: 1200,
        height: 900,
      },
    },
    {
      id: "g-wh-02",
      category: "Warehousing",
      caption: "Forklift navigating the palletised storage aisles",
      image: {
        src: "https://images.unsplash.com/photo-1645736315000-6f788915923b?q=80&w=1200&auto=format&fit=crop",
        alt: "Forklift driving through a warehouse full of pallets",
        width: 1200,
        height: 800,
      },
    },
    {
      id: "g-wh-03",
      category: "Warehousing",
      caption: "Shipping containers consolidated at the port hub",
      image: {
        src: "https://images.unsplash.com/photo-1759272840538-ae4b07214c71?q=80&w=1200&auto=format&fit=crop",
        alt: "Shipping containers stacked at a busy port at sunset",
        width: 1200,
        height: 800,
      },
    },
    {
      id: "g-wh-04",
      category: "Warehousing",
      caption: "Pallet goods organised in a monitored storage facility",
      image: {
        src: "https://images.unsplash.com/photo-1741655262435-4890ab9918fa?q=80&w=1200&auto=format&fit=crop",
        alt: "Warehouse storage filled with pallets of goods",
        width: 1200,
        height: 900,
      },
    },
    {
      id: "g-wh-05",
      category: "Warehousing",
      caption: "Shelving aisles stocked with boxed inventory",
      image: {
        src: "https://images.unsplash.com/photo-1685483749753-0dab7e144794?q=80&w=1200&auto=format&fit=crop",
        alt: "A warehouse filled with shelves stacked with boxes",
        width: 1200,
        height: 800,
      },
    },
    // ── Relocation ─────────────────────────────────────────────────
    {
      id: "g-rel-01",
      category: "Relocation",
      caption: "Move day — couple carries the first boxes in",
      image: {
        src: "https://images.unsplash.com/photo-1758523670991-ee93bc48d81d?q=80&w=1200&auto=format&fit=crop",
        alt: "Couple carrying moving boxes into their new home",
        width: 1200,
        height: 900,
      },
    },
    {
      id: "g-rel-02",
      category: "Relocation",
      caption: "Packed and labelled — ready to load",
      image: {
        src: "https://images.unsplash.com/photo-1683831501503-774c2d243e2e?q=80&w=1200&auto=format&fit=crop",
        alt: "Packed cardboard boxes staged in an empty room",
        width: 1200,
        height: 800,
      },
    },
    {
      id: "g-rel-03",
      category: "Relocation",
      caption: "Office floor plan reassembled by Monday morning",
      image: {
        src: "https://images.unsplash.com/photo-1718220216044-006f43e3a9b1?q=80&w=1200&auto=format&fit=crop",
        alt: "Modern open-plan office interior after a relocation",
        width: 1200,
        height: 800,
      },
    },
    {
      id: "g-rel-04",
      category: "Relocation",
      caption: "Man loading boxes into the truck — packing day complete",
      image: {
        src: "https://images.unsplash.com/photo-1715645948484-da40dd56bc93?q=80&w=1200&auto=format&fit=crop",
        alt: "A man loading boxes into the back of a moving truck",
        width: 1200,
        height: 800,
      },
    },
    {
      id: "g-rel-05",
      category: "Relocation",
      caption: "Empty room, sunlit — ready for the next chapter",
      image: {
        src: "https://images.unsplash.com/photo-1753596109465-565b8fc96300?q=80&w=1200&auto=format&fit=crop",
        alt: "Empty room filled with natural sunlight through large windows",
        width: 900,
        height: 1200,
      },
    },
  ],

  about: {
    story: {
      heading: "Moving Homes with Care. Building Trust Every Day.",
      paragraphs: [
        "Aarti Movers & Packers was established with a simple mission—to make relocation safe, affordable, and stress-free. Over the past 2+ years, we have helped families, professionals, and businesses relocate with confidence by providing reliable packing, moving, loading, unloading, and transportation services. Every move is handled by trained professionals using quality packing materials and proven relocation techniques.",

        "Today, Aarti Movers & Packers proudly serves Chandigarh, Mohali, Panchkula, Zirakpur, Kharar, Patiala, Solan, Shimla, Jalandhar, and nearby regions. Whether it's local shifting, intercity relocation, office moving, or vehicle transportation, our focus remains the same—timely service, transparent pricing, and complete customer satisfaction.",
      ],
      image: {
        src: "https://images.unsplash.com/photo-1633521248898-19cbbf9ead88?q=80&w=1200&auto=format&fit=crop",
        alt: "Aarti Movers & Packers relocation truck delivering household goods safely",
      },
      milestones: [
        {
          year: "2024",
          event:
            "Aarti Movers & Packers was established to provide reliable relocation services across the Tricity region.",
        },
        {
          year: "2024",
          event:
            "Successfully completed hundreds of household and office relocation projects.",
        },
        {
          year: "2025",
          event:
            "Expanded services to Chandigarh, Mohali, Panchkula, Zirakpur, Kharar, and nearby cities.",
        },
        {
          year: "2025",
          event:
            "Introduced professional packing, loading, unloading, and vehicle transportation services.",
        },
        {
          year: "2026",
          event:
            "Reached 2,500+ successful relocations with consistently high customer satisfaction.",
        },
        {
          year: "2026",
          event:
            "Expanded operations across Punjab, Haryana, and Himachal Pradesh including Patiala, Jalandhar, Solan, and Shimla.",
        },
        {
          year: "Today",
          event:
            "Continuing to deliver safe, affordable, and hassle-free relocation services with a customer-first approach.",
        },
      ],
    },
    mission:
      "To make relocation the most predictable, least stressful event in a household or business\'s life — through transparent pricing, trained in-house crews, and a process refined across 28,500 moves.",
    vision:
      "To be India\'s most trusted name in home and office relocation by 2030, operating in 100+ cities with the same standard of care we apply in Gurugram today.",
    values: [
      {
        id: "transparency",
        icon: "Receipt",
        title: "Transparency",
        description:
          "Every quote is written, binding and complete — what you see is what you pay on delivery day.",
      },
      {
        id: "precision",
        icon: "Radar",
        title: "Precision",
        description:
          "Barcoded inventory, GPS tracking and condition photo reports leave no room for ambiguity.",
      },
      {
        id: "care",
        icon: "Heart",
        title: "Care",
        description:
          "In-house packing crews trained on material-specific wrapping — not subcontracted day labor.",
      },
      {
        id: "reliability",
        icon: "ShieldCheck",
        title: "Reliability",
        description:
          "On-time delivery windows are committed in writing, with compensation if we miss them.",
      },
    ],
    achievements: [
      { value: "2+", label: "Years of Experience" },
      { value: "2,500+", label: "Happy Customers" },
      { value: "15+", label: "Service Locations" },
      { value: "Household", label: "Home Shifting Experts" },
      { value: "Office", label: "Office Relocation Services" },
      { value: "24/7", label: "Customer Support" },
      { value: "98%", label: "On-Time Deliveries" },
      { value: "100%", label: "Customer Satisfaction Focus" },
    ],
    // team: [
    //   {
    //     id: "vikram-malhotra",
    //     name: "Vikram Malhotra",
    //     role: "Founder & Managing Director",
    //     bio: "20 years in freight and logistics before founding Hauloom in 2014. Drives every strategic fleet and expansion decision.",
    //     avatar: "https://randomuser.me/api/portraits/men/52.jpg",
    //   },
    //   {
    //     id: "priya-kapoor",
    //     name: "Priya Kapoor",
    //     role: "Head of Operations",
    //     bio: "Oversees the end-to-end move process across all cities, ensuring every relocation runs to the manifest.",
    //     avatar: "https://randomuser.me/api/portraits/women/44.jpg",
    //   },
    //   {
    //     id: "ravi-shankar",
    //     name: "Ravi Shankar",
    //     role: "Head of Fleet & Logistics",
    //     bio: "Manages 140+ vehicles, GPS monitoring, driver training and maintenance across the national fleet.",
    //     avatar: "https://randomuser.me/api/portraits/men/36.jpg",
    //   },
    //   {
    //     id: "neha-joshi",
    //     name: "Neha Joshi",
    //     role: "Customer Experience Lead",
    //     bio: "Coordinates the move-coordinator team and owns every customer touchpoint from quote to delivery.",
    //     avatar: "https://randomuser.me/api/portraits/women/68.jpg",
    //   },
    //   {
    //     id: "suresh-reddy",
    //     name: "Suresh Reddy",
    //     role: "Head of Warehousing",
    //     bio: "Runs the CCTV-monitored storage facilities and the barcoded inventory system across all Hauloom warehouses.",
    //     avatar: "https://randomuser.me/api/portraits/men/76.jpg",
    //   },
    //   {
    //     id: "anita-bose",
    //     name: "Anita Bose",
    //     role: "Finance & Compliance",
    //     bio: "Manages IBA registration, transit insurance partnerships, GSTIN compliance and financial reporting.",
    //     avatar: "https://randomuser.me/api/portraits/women/12.jpg",
    //   },
    // ],
    // certifications: [
    //   {
    //     id: "iba",
    //     icon: "BadgeCheck",
    //     title: "IBA Registered Mover",
    //     issuer: "Indian Banks\u2019 Association",
    //     detail:
    //       "Registration No. HLM-REG-0042-IN \u2014 required by most Indian banks for financing relocation.",
    //   },
    //   {
    //     id: "gstin",
    //     icon: "FileText",
    //     title: "GSTIN Registered",
    //     issuer: "Government of India",
    //     detail:
    //       "GSTIN 06ABCHL4521F1Z9 \u00B7 CIN U63090HR2014PTC123456 \u2014 full GST invoicing on all services.",
    //   },
    //   {
    //     id: "insurance",
    //     icon: "ShieldCheck",
    //     title: "Transit Insurance Partner",
    //     issuer: "HDFC Ergo General Insurance",
    //     detail:
    //       "Standard transit insurance on every move; declared-value cover available as an add-on.",
    //   },
    //   {
    //     id: "fire-safety",
    //     icon: "Flame",
    //     title: "Fire Safety Compliant",
    //     issuer: "State Fire Services",
    //     detail:
    //       "All Hauloom warehouse facilities audited and certified for fire safety compliance annually.",
    //   },
    //   {
    //     id: "gps-cert",
    //     icon: "Radar",
    //     title: "GPS Fleet Monitoring",
    //     issuer: "Vamosys / MapMyIndia",
    //     detail:
    //       "Every vehicle tracked in real time with automated milestone alerts to the customer and coordinator.",
    //   },
    // ],
    safetyStandards: [
      {
        id: "gps-tracking",
        icon: "MapPin",
        title: "GPS tracking on every trip",
        description:
          "No vehicle moves a shipment without live GPS tracking \u2014 location and ETA visible to both coordinator and customer throughout transit.",
      },
      {
        id: "cctv-warehouse",
        icon: "Video",
        title: "CCTV-monitored warehouses",
        description:
          "All storage facilities record 24/7. Footage retained for 90 days and available for review in the event of any discrepancy.",
      },
      {
        id: "anti-static",
        icon: "Zap",
        title: "Anti-static packing for electronics",
        description:
          "IT equipment, servers and sensitive electronics are packed in anti-static wrap and rigid crates by a dedicated sub-crew.",
      },
      {
        id: "custom-crating",
        icon: "PackageCheck",
        title: "Custom crating for fragile goods",
        description:
          "Artwork, mirrors, glassware and high-value items receive custom rigid crating \u2014 never just bubble wrap.",
      },
      {
        id: "weight-compliance",
        icon: "Scale3d",
        title: "Weight-compliant loading",
        description:
          "Every vehicle is loaded within its rated payload. Overloading is never permitted \u2014 it compromises stability, brakes and insurance validity.",
      },
      {
        id: "condition-reports",
        icon: "Camera",
        title: "Condition photo reports",
        description:
          "Every item is photographed at collection and re-checked against photos on delivery, making any damage claim straightforward to process.",
      },
      {
        id: "driver-verification",
        icon: "Users",
        title: "Driver background verification",
        description:
          "All long-haul drivers undergo police verification, and the Hauloom driver ID is shared with the customer before departure.",
      },
      {
        id: "pest-control",
        icon: "Shield",
        title: "Pest control in storage",
        description:
          "All storage facilities undergo monthly pest-control treatment so stored goods are never at risk from rodents or insects.",
      },
    ],
  },

  faqs: [
    {
      id: "f1",
      question: "Which areas does Aarti Movers & Packers serve?",
      answer:
        "We provide packing and moving services across Chandigarh, Mohali, Panchkula, Zirakpur, Kharar, Patiala, Jalandhar, Solan, Shimla, Ambala, Dera Bassi, Rajpura, and nearby locations. We also offer intercity relocation services across India.",
    },
    {
      id: "f2",
      question:
        "Do you provide packing materials and professional packing services?",
      answer:
        "Yes. Our experienced team uses high-quality packing materials including bubble wrap, corrugated sheets, stretch film, cartons, and protective covers to ensure your belongings remain safe during transportation.",
    },
    {
      id: "f3",
      question: "How is the moving cost calculated?",
      answer:
        "The relocation cost depends on factors such as the distance, quantity of goods, type of vehicle required, floor level, packing requirements, and any additional services. We provide a free quotation with transparent pricing and no hidden charges.",
    },
    {
      id: "f4",
      question: "Do you offer car and bike transportation services?",
      answer:
        "Yes. We provide safe and secure car and bike transportation using specialized carriers. Your vehicle is handled with proper care and delivered safely to your destination.",
    },
    {
      id: "f5",
      question: "Why should I choose Aarti Movers & Packers?",
      answer:
        "With 2+ years of experience, trained professionals, quality packing materials, affordable pricing, timely delivery, and dedicated customer support, Aarti Movers & Packers is committed to making your relocation smooth, safe, and hassle-free.",
    },
  ],

  cta: {
    heading: "Ready to move without the chaos?",
    subheading:
      "Get a binding written quote in under 24 hours — no obligation, no hidden line items.",
    primaryAction: { label: "Get a Free Quote", href: "/#quote-form" },
    secondaryAction: {
      label: "Call +91 98100 23456",
      href: "tel:+919810023456",
    },
  },

  footer: {
    description:
      "Professional Packers & Movers serving Chandigarh, Mohali, Panchkula, Zirakpur, Patiala, Shimla, ",
    linkGroups: [
      {
        title: "Company",
        links: [
          { label: "About Us", href: "/about" },
          { label: "How It Works", href: "/#process" },
          { label: "Service Areas", href: "/service-areas" },
          { label: "Gallery", href: "/gallery" },
          { label: "Customer Reviews", href: "/#testimonials" },
          { label: "Get a Quote", href: "/get-quote" },
          { label: "Contact Us", href: "/contact" },
        ],
      },
      {
        title: "Legal",
        links: [
          { label: "Privacy Policy", href: "/privacy-policy" },
          { label: "Terms of Service", href: "/terms-of-service" },
          { label: "Refund & Cancellation", href: "/refund-policy" },
        ],
      },
    ],
  },
};

export default siteConfig;
