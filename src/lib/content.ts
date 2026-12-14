export const site = {
  name: "Greentev Energy",
  legalName: "Greentev Energy",
  email: "abdullahianuoluwapo@yahoo.com",
  phone: "+2349034745418",
  phoneDisplay: "+234 903 474 5418",
  address: "5, Kwaji Close, Maitama, FCT, Abuja, Nigeria",
  tagline: "Powering Essential Services. Enabling Productive Economies.",
  punchline: "Energy is the means. Development is the goal.",
};

export const sectors = [
  {
    id: "healthcare",
    index: "01",
    name: "Healthcare",
    icon: "clinic" as const,
    sdgs: ["SDG 3", "SDG 7"],
    summary:
      "Clinics, maternity and community health centres need power that keeps vaccines cold, lights treatment rooms and runs diagnostics.",
    delivers:
      "Solar hybrid systems, battery backup and maintenance for critical loads.",
    example: "EM-ONE: reliable, renewable power for 13 Nigerian health centres.",
  },
  {
    id: "agriculture",
    index: "02",
    name: "Agriculture",
    icon: "farm" as const,
    sdgs: ["SDG 2", "SDG 8"],
    summary:
      "Farms and agro-processing need reliable power for irrigation, cold storage, milling and post-harvest losses.",
    delivers:
      "Systems sized to pumps, cold storage and processing loads.",
    example: "Productive capacity that supports food systems and rural livelihoods.",
  },
  {
    id: "education",
    index: "03",
    name: "Education",
    icon: "school" as const,
    sdgs: ["SDG 4", "SDG 7"],
    summary:
      "Schools need light, computing and learning tools after dark, and resilient power throughout the term.",
    delivers:
      "Solar and backup power for classrooms, libraries and admin blocks.",
    example: "Learning environments that stay open when the grid does not.",
  },
  {
    id: "markets",
    index: "04",
    name: "Markets & Trade Hubs",
    icon: "market" as const,
    sdgs: ["SDG 8", "SDG 9"],
    summary:
      "Markets and trade hubs need power for lighting, cold storage, phones and enterprise activity.",
    delivers:
      "Modular systems for stalls, storage and shared infrastructure.",
    example: "Commercial spaces that keep trading through unreliable grid hours.",
  },
  {
    id: "businesses",
    index: "05",
    name: "Small Businesses & Productive Enterprises",
    icon: "store" as const,
    sdgs: ["SDG 8", "SDG 9"],
    summary:
      "Workshops, salons, food businesses and micro-factories need dependable power to grow and compete.",
    delivers:
      "Hybrid systems designed around actual appliance loads and payment plans.",
    example: "A practical path from a single load to a fuller production run.",
  },
] as const;

export const sectors1 = [
  {
    id: "healthcare",
    index: "01",
    name: "Healthcare",
    icon: "clinic" as const,
    sdgs: ["SDG 3", "SDG 7"],
    summary:
      "Clinics, maternity and community health centres need power that keeps vaccines cold, lights treatment rooms and runs diagnostics.",
    delivers:
      "Supporting better healthcare delivery and the preservation of life",
    example: "EM-ONE: reliable, renewable power for 13 Nigerian health centres.",
  },
  {
    id: "agriculture",
    index: "02",
    name: "Agriculture",
    icon: "farm" as const,
    sdgs: ["SDG 2", "SDG 8"],
    summary:
      "Farms and agro-processing need reliable power for irrigation, cold storage, milling and post-harvest losses.",
    delivers:
      "Systems sized to pumps, cold storage and processing loads.",
    example: "Productive capacity that supports food systems and rural livelihoods.",
  },
  {
    id: "education",
    index: "03",
    name: "Education",
    icon: "school" as const,
    sdgs: ["SDG 4", "SDG 7"],
    summary:
      "Schools need light, computing and learning tools after dark, and resilient power throughout the term.",
    delivers:
      "Solar and backup power for classrooms, libraries and admin blocks.",
    example: "Learning environments that stay open when the grid does not.",
  },
  {
    id: "markets",
    index: "04",
    name: "Markets & Trade Hubs",
    icon: "market" as const,
    sdgs: ["SDG 8", "SDG 9"],
    summary:
      "Markets and trade hubs need power for lighting, cold storage, phones and enterprise activity.",
    delivers:
      "Modular systems for stalls, storage and shared infrastructure.",
    example: "Commercial spaces that keep trading through unreliable grid hours.",
  },
  {
    id: "businesses",
    index: "05",
    name: "Small Businesses & Productive Enterprises",
    icon: "store" as const,
    sdgs: ["SDG 8", "SDG 9"],
    summary:
      "Workshops, salons, food businesses and micro-factories need dependable power to grow and compete.",
    delivers:
      "Hybrid systems designed around actual appliance loads and payment plans.",
    example: "A practical path from a single load to a fuller production run.",
  },
] as const;

export const programmeSteps = [
  {
    index: "01",
    name: "Mobilise",
    text: "Connect resources and strategic partners.",
  },
  {
    index: "02",
    name: "Develop",
    text: "Identify and structure impactful projects.",
  },
  {
    index: "03",
    name: "Deliver",
    text: "Coordinate clean-energy implementation.",
  },
  {
    index: "04",
    name: "Measure",
    text: "Track outcomes and demonstrate impact.",
  },
] as const;

export const implementationSteps = [
  "Assessment",
  "Customization",
  "Deployment",
  "Training",
  "Support",
  "Maintenance",
  "Performance tracking",
] as const;

export const warranty = [
  {
    item: "Inverter",
    term: "2–5 years",
    detail: "Manufacturer's warranty",
  },
  {
    item: "Solar panel",
    term: "15 years",
    detail: "Manufacturer's warranty",
  },
  {
    item: "Battery",
    term: "5 years",
    detail: "Manufacturer's warranty",
  },
] as const;

export const systems = [
  {
    id: "3kva",
    tier: "Entry",
    name: "3kVA",
    subtitle: "For homes and focused load profiles",
    capacity: "3kVA / 24V",
    storage: "Lithium 5kWh · 25.6V · 200Ah",
    panels: "4 × 600Wp",
    appliances:
      "4 tube lights, 1 motion-sensor light, 2 USB charging ports",
    cash: "₦200,000",
    plans: "6 months: ₦250,000",
    note: "Entry bundle",
  },
  {
    id: "5kva",
    tier: "Business",
    name: "5kVA",
    subtitle: "For growing enterprises and light commercial loads",
    capacity: "5kVA / 48V",
    storage: "Lithium 10kWh · 51.2V · 200Ah",
    panels: "8 × 600Wp",
    appliances:
      "2 televisions, 30 lights, 3 fans, 1 hp A/C, dispenser, freezer/fridge",
    cash: "₦6,480,000",
    plans: "6 months: ₦7,192,800 · 12 months: ₦7,776,000",
    note: "Most quoted for business growth",
  },
  {
    id: "6kva",
    tier: "Heavy commercial",
    name: "6kVA",
    subtitle: "For larger appliances and continuous loads",
    capacity: "6kVA / 48V",
    storage: "Lithium 15kWh · 51.2V · 300Ah",
    panels: "8 × 600Wp",
    appliances:
      "2 televisions, 30 lights, 3 fans, 1.5 hp A/C, freezer/fridge",
    cash: "₦7,140,000",
    plans: "6 months: ₦7,925,400 · 12 months: ₦8,568,000",
    note: "Higher storage, same panel count",
  },
  {
    id: "10kva",
    tier: "Facility",
    name: "10kVA",
    subtitle: "For clinics, workshops and larger facilities",
    capacity: "10kVA / 48V",
    storage: "2 × Lithium 10kWh · 51.2V · 200Ah",
    panels: "16 × 600Wp",
    appliances:
      "4 televisions, 30 lights, 6 fans, 2 hp A/C, dispenser, freezer/fridge",
    cash: "₦11,976,000",
    plans: "6 months: ₦13,293,360 · 12 months: ₦14,371,200",
    note: "Dual battery bank",
  },
] as const;

export const partners = [
  "Corporate organisations and ESG partners",
  "Government institutions",
  "International development organisations",
  "Foundations and philanthropic institutions",
  "Financial institutions and impact investors",
  "Renewable energy technology providers",
  "NGOs and other development partners",
] as const;