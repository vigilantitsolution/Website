import { GeneratedLayout } from "./gemini";

export interface ThemePreset {
  id: string;
  name: string;
  description: string;
  category: string;
  layout: GeneratedLayout;
}

export const THEME_PRESETS: ThemePreset[] = [
  {
    id: "miracle-enterprise-suite",
    name: "Miracle OS Enterprise Suite",
    description: "The complete, unified 27-Zone Miracle OS ERP software enterprise theme.",
    category: "Corporate",
    layout: {
      cssClasses: "space-y-12",
      components: [
        {
          type: "hero",
          title: "The Sovereign Business OS",
          subtitle: "Unifying Front Desk, Global Procurement, and Facilities Under One Master Ledger.",
          badgeText: "MIRACLE OS KERNEL",
          accentColor: "cyan",
          elements: [
            { label: "CONTROL STATUS", value: "Absolute Control", icon: "shield" },
            { label: "INTELLIGENCE LAYER", value: "AI-Driven AGI", icon: "cpu" },
            { label: "MASTER LEDGER", value: "Double-Entry Vault", icon: "database" }
          ],
          buttonText: "Access Miracle Demo"
        },
        {
          type: "container",
          title: "Core Architecture & Modules",
          subtitle: "Fully integrated, sovereign system modules engineered for high-performance scale.",
          badgeText: "SYSTEM ARCHITECTURE",
          accentColor: "green",
          layoutType: "grid",
          elements: [
            { label: "Unified Financial Ledger", value: "Reconcile every department instantly. Our Double-Entry Accounting Engine connects multi-lane POS terminals directly to master guest folios.", icon: "database", imageUrl: "/web images/z11_accounts.png" },
            { label: "Sovereign Asset Vault", value: "Command your supply chain. Our system features complex BOM ingredient explosion, bulk conversions, and real-time profit telemetry.", icon: "shield", imageUrl: "/web images/z12_inventory.png" },
            { label: "Biometric Workforce Engine", value: "Elevate human capital. Utilize facial recognition check-ins, real-time duty efficiency tracking, and payroll integration.", icon: "cpu", imageUrl: "/web images/z09_hr.png" },
            { label: "Autonomous Guest Experience", value: "Deploy the 'Silent Concierge'. Empower guests and tenants to order food and book services from in-room smart devices.", icon: "activity", imageUrl: "/web images/z07_grid.png" }
          ]
        },
        {
          type: "carousel",
          title: "Sovereign Interface Showcase",
          subtitle: "Click through some of the core management zones of the active Miracle OS Kernel.",
          badgeText: "SCREENSHOT SHOWCASE",
          accentColor: "cyan",
          elements: [
            { label: "Staff Login Portal", value: "Zone 02 Identity Clearance login gate with visitor bypass options.", icon: "shield", imageUrl: "/web images/z00_login.png" },
            { label: "Live Tape Chart Grid", value: "Zone 05 operational room matrix and front desk folio controls.", icon: "activity", imageUrl: "/web images/z07_grid.png" },
            { label: "PMS Owner Console", value: "Zone 30 real-estate leasing ledger and payout dashboard.", icon: "database", imageUrl: "/web images/z30_pms.png" }
          ]
        },
        {
          type: "contact",
          title: "Get In Touch",
          subtitle: "Connect with our global offices to deploy Miracle OS in your enterprise.",
          badgeText: "CONTACT PORTAL",
          accentColor: "amber",
          elements: [
            { label: "Head Office", value: "Office 19669 182-184 High Street North East Ham London E6 2JA", icon: "glob" },
            { label: "Global Contact", value: "+880 1711 477 509", icon: "activity" }
          ],
          buttonText: "Send Inquiry"
        },
        {
          type: "footer",
          title: "VIGILANT IT SOLUTION",
          subtitle: "Copyright © 2026 Vigilant IT Solution. All rights reserved. Sovereign Software as a Service.",
          badgeText: "SECURE NODE",
          accentColor: "green",
          elements: [
            { label: "VERSION", value: "v2.4.1-LTS", icon: "terminal" },
            { label: "STATUS", value: "SECURE", icon: "shield" }
          ]
        }
      ]
    }
  },
  {
    id: "luxury-hospitality",
    name: "Luxury Eco-Resort & Spa",
    description: "Elegant layout for high-end resorts, hotel bookings, and facilities command.",
    category: "Hospitality",
    layout: {
      cssClasses: "space-y-12",
      components: [
        {
          type: "hero",
          title: "Luxury Hospitality Unbound",
          subtitle: "Transforming the guest experience from check-in to spa checkout via frictionless automation.",
          badgeText: "MIRACLE ECO-RESORT",
          accentColor: "green",
          elements: [
            { label: "TOTAL BEDS", value: "250+ Keys", icon: "glob" },
            { label: "FACILITY RATING", value: "5-Star Diamond", icon: "shield" },
            { label: "AUTOMATION", value: "100% Digital", icon: "activity" }
          ],
          buttonText: "Book Your Experience"
        },
        {
          type: "split_feature",
          title: "The Tape Chart Controller",
          subtitle: "Monitor active bookings, check-ins, and folio allocations in one high-precision grid.",
          badgeText: "ZONE 05 FRONT DESK",
          accentColor: "cyan",
          mediaUrl: "/web images/z07_grid.png",
          mediaPosition: "right",
          elements: [
            { label: "Real-time Tape Chart", value: "Visual room allocations mapped directly from OTA channels.", icon: "activity" },
            { label: "Integrated POS Charges", value: "Restaurant and spa bills automatically route to the master folio.", icon: "database" }
          ],
          buttonText: "Explore Front Desk Engine"
        },
        {
          type: "gallery",
          title: "Visual Tour of Our Facilities",
          subtitle: "Explore our lobby, room layouts, and automated spa control panels.",
          badgeText: "RESORT ARCHIVE",
          accentColor: "pink",
          elements: [
            { label: "Front Desk Console", value: "Live room allocation tape chart mapping active guests.", icon: "activity", imageUrl: "/web images/z07_grid.png" },
            { label: "Staff Secure Gate", value: "Biometric authentication portal for resort operatives.", icon: "shield", imageUrl: "/web images/z00_login.png" },
            { label: "PMS Owner Portal", value: "Real-time leasing and occupancy status monitoring.", icon: "database", imageUrl: "/web images/z30_pms.png" }
          ]
        },
        {
          type: "testimonials",
          title: "Client Success Stories",
          subtitle: "See how leading hospitality resorts maximized their revenue with Miracle OS.",
          badgeText: "PARTNER REVIEW",
          accentColor: "pink",
          elements: [
            { label: "Shah Marine Resort", value: "Miracle OS resolved our booking double-allocations and cut checkout wait times by 40%.", icon: "shield" },
            { label: "Mantala Agro Resort", value: "The unified inventory and auto room charge system reduced leaks in our F&B by 30%.", icon: "activity" }
          ]
        },
        {
          type: "footer",
          title: "MIRACLE ECO-RESORT",
          subtitle: "Powered by Miracle OS. Sovereign Software as a Service.",
          badgeText: "NODE-BD05",
          accentColor: "green",
          elements: [
            { label: "OPERATIONAL STATUS", value: "OPTIMAL", icon: "activity" },
            { label: "DATABASE CONNECTION", value: "SECURE", icon: "shield" }
          ]
        }
      ]
    }
  },
  {
    id: "sovereign-fintech",
    name: "AI-Augmented Fintech",
    description: "Fintech layout with telemetry graphs, currency conversion rates, and audit logs.",
    category: "Finance",
    layout: {
      cssClasses: "space-y-12",
      components: [
        {
          type: "hero",
          title: "Sovereign Accounting Kernel",
          subtitle: "Autonomous Double-Entry AGI Ledger executing multi-enterprise payroll and real-time audits.",
          badgeText: "ZONE 11 ACCOUNTING",
          accentColor: "amber",
          elements: [
            { label: "TRANSACTION LATENCY", value: "Under 0.02s", icon: "activity" },
            { label: "AUDIT LOG STATE", value: "IMMUTABLE", icon: "shield" },
            { label: "RECONCILIATION", value: "AUTONOMOUS", icon: "cpu" }
          ],
          buttonText: "Launch Financial Hub"
        },
        {
          type: "metrics",
          title: "Real-Time Ledger Telemetry",
          subtitle: "Active operational metrics monitoring financial flows and transaction volumes.",
          badgeText: "LEDGER PULSE",
          accentColor: "green",
          elements: [
            { label: "Automated Reconciliation Rate", value: "98.7%", icon: "cpu" },
            { label: "AP/AR Processing Volume", value: "84K / Day", icon: "database" },
            { label: "Secured Financial Reserves", value: "92%", icon: "shield" }
          ]
        },
        {
          type: "container",
          title: "Accounting Subsystems",
          subtitle: "Explore Zone 11 modules automating cash flow, taxes, and ledgers.",
          badgeText: "FINANCIAL MODULES",
          accentColor: "cyan",
          layoutType: "columns-3",
          elements: [
            { label: "Sovereign Finance Intel", value: "Predictive cashflow modeling using AGI forecasting models.", icon: "cpu", imageUrl: "/web images/z11_accounts.png" },
            { label: "PMS Owner Payouts", value: "Automated escrow ledger calculating and disbursing owner shares.", icon: "database", imageUrl: "/web images/z30_pms.png" },
            { label: "Audit Ledger Check", value: "Immutable cryptographic log securing database mutations.", icon: "shield", imageUrl: "/web images/z07_grid.png" }
          ]
        },
        {
          type: "faq",
          title: "FinTech Compliance & Security",
          subtitle: "Answers regarding security protocols, double-entry ledgers, and transaction integrity.",
          badgeText: "SECURITY MATRIX",
          accentColor: "cyan",
          elements: [
            { label: "How secure is the Double-Entry Accounting Engine?", value: "The engine runs in Zone 18/20, utilizing cryptographic hashing for all ledger entries. Once written, a record is immutable and cannot be modified without alerting Zone 16 Radar.", icon: "shield" },
            { label: "Does it support multiple currencies and FX feeds?", value: "Yes, Zone 11 has a dedicated FX sync client updating rates hourly from open financial APIs.", icon: "glob" }
          ]
        },
        {
          type: "footer",
          title: "SOVEREIGN LEDGER KERNEL",
          subtitle: "Secured by TLS 1.3 / AES-256 GCM.",
          badgeText: "ZONE-11-ACTIVE",
          accentColor: "green",
          elements: [
            { label: "LEDGER AUDIT", value: "VERIFIED", icon: "shield" }
          ]
        }
      ]
    }
  },
  {
    id: "cinematic-media",
    name: "Cinematic Video Hub",
    description: "Media-heavy layout with video player highlights, image sliders, and galleries.",
    category: "Media",
    layout: {
      cssClasses: "space-y-12",
      components: [
        {
          type: "hero",
          title: "Miracle Cinema Vault",
          subtitle: "Streamline multimedia assets, movie schedules, and in-room streaming streams.",
          badgeText: "ZONE 25 MULTIMEDIA",
          accentColor: "pink",
          buttonText: "Browse Cinematic Banners"
        },
        {
          type: "video",
          title: "Featured Video Highlight",
          subtitle: "Corporate presentation detailing the smart-concierge media player framework.",
          badgeText: "FEATURED BRIEF",
          accentColor: "amber",
          videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
          elements: [
            { label: "BANDWIDTH SAVING", value: "45% Compression", icon: "activity" },
            { label: "MAX RESOLUTION", value: "4K UHD 60FPS", icon: "glob" }
          ]
        },
        {
          type: "carousel",
          title: "Multimedia Banners",
          subtitle: "Slide through active screenings and promotional campaigns.",
          badgeText: "SCREEN SHOWCASE",
          accentColor: "pink",
          elements: [
            { label: "Resort Lobby Broadcast", value: "Live schedule display for lobby digital signage.", icon: "glob", imageUrl: "/web images/z07_grid.png" },
            { label: "Staff Compliance Training", value: "SOP media modules accessed via secure credentials.", icon: "shield", imageUrl: "/web images/z00_login.png" }
          ]
        },
        {
          type: "footer",
          title: "VIGILANT CINEMA ENGINE",
          subtitle: "Powered by Miracle OS Multimedia Module.",
          badgeText: "MEDIA-NODE-A",
          accentColor: "green",
          elements: [
            { label: "MEDIA FEED", value: "ONLINE", icon: "activity" }
          ]
        }
      ]
    }
  },
  {
    id: "cyberpunk-lounge",
    name: "Cyberpunk Lounge & F&B",
    description: "Vibrant dark mode menu card grid and checkout folio for restaurant operations.",
    category: "F&B",
    layout: {
      cssClasses: "space-y-12",
      components: [
        {
          type: "hero",
          title: "Neon Gastronomy POS",
          subtitle: "Zone 29 F&B management engine linking kitchen prep stations directly to inventory pools.",
          badgeText: "NEON LOUNGE KERNEL",
          accentColor: "pink",
          elements: [
            { label: "ORDER LATENCY", value: "Under 1.2s", icon: "activity" },
            { label: "KITCHEN SYNC", value: "Face Biometric", icon: "cpu" }
          ],
          buttonText: "Open Order Portal"
        },
        {
          type: "container",
          title: "Signature Gastronomy Items",
          subtitle: "Our recipe list features BOM database conversions tracking ingredients.",
          badgeText: "LOUNGE MENU",
          accentColor: "pink",
          layoutType: "columns-3",
          elements: [
            { label: "Synthetic Brew", value: "Premium crafted beverage tracked from store barrel lists.", icon: "activity", imageUrl: "/web images/z07_grid.png" },
            { label: "Baqara Dairy Dessert", value: "Crafted dairy items synced to milk procurement metrics.", icon: "database", imageUrl: "/web images/z30_pms.png" },
            { label: "Miracle Fusion Platter", value: "Chef special dish using strict UAE inventory controls.", icon: "shield", imageUrl: "/web images/z00_login.png" }
          ]
        },
        {
          type: "footer",
          title: "NEON COMMAND CENTER",
          subtitle: "Kitchen, cash drawer, and staff payroll unified in single backend.",
          badgeText: "LOUNGE-01",
          accentColor: "green",
          elements: [
            { label: "POS STATE", value: "ACTIVE", icon: "activity" }
          ]
        }
      ]
    }
  },
  {
    id: "smart-city",
    name: "Smart City Infrastructure",
    description: "Industrial style telemetry layout with server health monitors, logs, and policies.",
    category: "Infrastructure",
    layout: {
      cssClasses: "space-y-12",
      components: [
        {
          type: "hero",
          title: "Sovereign Infrastructure Monitor",
          subtitle: "Zone 23 Telemetry Node tracking HVAC, backup power grids, and network firewalls.",
          badgeText: "INFRASTRUCTURE MASTER",
          accentColor: "amber",
          elements: [
            { label: "CPU CORE TEMPERATURE", value: "42°C (Optimal)", icon: "cpu" },
            { label: "Uptime SLA Guarantee", value: "99.998%", icon: "activity" },
            { label: "SOP Regulations", value: "UAE-Compliant", icon: "shield" }
          ],
          buttonText: "Inspect Subsystems"
        },
        {
          type: "metrics",
          title: "Hardware Grid Health",
          subtitle: "Real-time readouts from network switches, database storage pools, and power grids.",
          badgeText: "TELEMETRY READOUT",
          accentColor: "green",
          elements: [
            { label: "Backup Generator Fuel Level", value: "85%", icon: "shield" },
            { label: "Sub-net Switch Load", value: "34%", icon: "activity" },
            { label: "Database SAN Disk Space", value: "72%", icon: "database" }
          ]
        },
        {
          type: "split_feature",
          title: "Sovereign Anatomy Diagnostics",
          subtitle: "Continuous self-healing parser scanning system logs for CPU memory leaks.",
          badgeText: "DIAGNOSTIC RADAR",
          accentColor: "cyan",
          mediaUrl: "/web images/z07_grid.png",
          mediaPosition: "left",
          elements: [
            { label: "Memory Scan", value: "Monitors Next.js heap size memory constraints.", icon: "cpu" },
            { label: "Auto-restart", value: "Failsafe triggers auto-boot to secure state on critical errors.", icon: "shield" }
          ],
          buttonText: "Run Diagnostics"
        },
        {
          type: "footer",
          title: "SOVEREIGN SYSTEM INFRA",
          subtitle: "Copyright © 2026 Vigilant Infrastructure Subsystems.",
          badgeText: "SYS-GRID-BD",
          accentColor: "green",
          elements: [
            { label: "SYSTEM SHIELD", value: "SECURE", icon: "shield" }
          ]
        }
      ]
    }
  },
  {
    id: "ecommerce-boutique",
    name: "Retail Boutique & Logistics",
    description: "Clean product showcase cards, stock lot metrics, and elegant typography.",
    category: "Retail",
    layout: {
      cssClasses: "space-y-12",
      components: [
        {
          type: "hero",
          title: "Sovereign Retail Boutique",
          subtitle: "Automated inventory management with BOM bulk conversion, and POS checkout.",
          badgeText: "ZONE 28 BOUTIQUE",
          accentColor: "green",
          elements: [
            { label: "ACTIVE SKUs", value: "1,500+ Items", icon: "database" },
            { label: "STOCK LEVEL", value: "Auto-Reorder", icon: "shield" }
          ],
          buttonText: "Shop Collection"
        },
        {
          type: "container",
          title: "New Arrivals Showcase",
          subtitle: "Explore our curated retail stock. All items synchronized with Zone 12 database.",
          badgeText: "CATALOG",
          accentColor: "cyan",
          layoutType: "columns-3",
          elements: [
            { label: "Tech Wear Jacket", value: "Waterproof cyberpunk jacket with neon trim detailing.", icon: "shield", imageUrl: "/web images/z07_grid.png" },
            { label: "Biometric Keyring", value: "Hardware access key synced to Zone 02 security profiles.", icon: "cpu", imageUrl: "/web images/z00_login.png" },
            { label: "Miracle Leather Wallet", value: "Double-stitched wallet with custom QR code billing chip.", icon: "activity", imageUrl: "/web images/z30_pms.png" }
          ]
        },
        {
          type: "footer",
          title: "VIGILANT RETAIL NETWORKS",
          subtitle: "Sovereign Logistics POS.",
          badgeText: "STORE-ACTIVE",
          accentColor: "green",
          elements: [
            { label: "STOCK INTELLIGENCE", value: "SYNCED", icon: "database" }
          ]
        }
      ]
    }
  },
  {
    id: "minimal-portfolio",
    name: "Minimal Coder Portfolio",
    description: "Clean developer portfolio with terminal aesthetics and Lucide icon telemetry grid.",
    category: "Portfolio",
    layout: {
      cssClasses: "space-y-12",
      components: [
        {
          type: "hero",
          title: "Sajeed // CDO // Engineer",
          subtitle: "Design and compilation of high-performance microservices and SQLite database kernels.",
          badgeText: "CONSOLE INPUT",
          accentColor: "cyan",
          elements: [
            { label: "COMMITS", value: "3.4K / Year", icon: "terminal" },
            { label: "STABILITY", value: "99.98% uptime", icon: "activity" }
          ],
          buttonText: "View Source Repository"
        },
        {
          type: "metrics",
          title: "Language & Framework Telemetry",
          subtitle: "Visual breakdown of core programming skills and database integrations.",
          badgeText: "STACK SPECTRUM",
          accentColor: "green",
          elements: [
            { label: "Python / FastAPI Backend", value: "95%", icon: "cpu" },
            { label: "Next.js / React Frontend", value: "85%", icon: "activity" },
            { label: "SQLite / PostgreSQL Database", value: "90%", icon: "database" }
          ]
        },
        {
          type: "footer",
          title: "SAJEED DEV PORTFOLIO",
          subtitle: "Designed via Next.js Turbopack compiler.",
          badgeText: "OPERATIVE-001",
          accentColor: "green",
          elements: [
            { label: "Clearance Level", value: "CDO_GOD_MODE", icon: "shield" }
          ]
        }
      ]
    }
  },
  {
    id: "medical-wellness",
    name: "Medical & Wellness",
    description: "Spa, clinic schedules, ratings testimonials, and FAQs accordion block.",
    category: "Wellness",
    layout: {
      cssClasses: "space-y-12",
      components: [
        {
          type: "hero",
          title: "Zone 27 Wellness Sanctuary",
          subtitle: "Integrated spa management, treatment bookings, and therapist dispatch schedules.",
          badgeText: "WELLNESS OS",
          accentColor: "pink",
          elements: [
            { label: "SPAS REGISTERED", value: "14 Rooms", icon: "glob" },
            { label: "RATING STATE", value: "Exceptional", icon: "star" }
          ],
          buttonText: "Schedule Treatment"
        },
        {
          type: "testimonials",
          title: "Therapeutic Reviews",
          subtitle: "What guests say about the unified billing and scheduling ease.",
          badgeText: "TESTIMONIALS",
          accentColor: "pink",
          elements: [
            { label: "Aura Smith", value: "Ordering treatments directly from my room smart screen and having it charge my folio was amazing.", icon: "activity" },
            { label: "Marcus Aurelius", value: "Deep tissue massage scheduling was instantly confirmed. Recommending to everyone.", icon: "shield" }
          ]
        },
        {
          type: "footer",
          title: "MIRACLE SANCTUARY",
          subtitle: "Zone 27 Wellness client terminal.",
          badgeText: "WELLNESS-SECURE",
          accentColor: "green",
          elements: [
            { label: "CLIENT SECURITY", value: "SHIELDED", icon: "shield" }
          ]
        }
      ]
    }
  },
  {
    id: "logistics-dispatch",
    name: "Logistics & Fleet Command",
    description: "Dispatch tables, map panels, metrics counters, and dispatch telemetry.",
    category: "Logistics",
    layout: {
      cssClasses: "space-y-12",
      components: [
        {
          type: "hero",
          title: "Sovereign Fleet Dispatch",
          subtitle: "Zone 26 fleet tracker coordinating shuttle runs, driver shift logs, and fuel logs.",
          badgeText: "FLEET RADAR",
          accentColor: "amber",
          elements: [
            { label: "SHUTTLES ON-DUTY", value: "12 Vans", icon: "activity" },
            { label: "FUEL TELEMETRY", value: "Auto-audited", icon: "database" }
          ],
          buttonText: "Inspect Fleet Status"
        },
        {
          type: "container",
          title: "Active Shuttles & Drivers",
          subtitle: "Coordinating eco-resort shuttle logs and guest pick-up schedules.",
          badgeText: "DISPATCH LOG",
          accentColor: "amber",
          layoutType: "columns-3",
          elements: [
            { label: "Shuttle Van 01 (Airport)", value: "Driver: Rahim | Status: En Route | Fuel: 82%.", icon: "activity", imageUrl: "/web images/z07_grid.png" },
            { label: "Shuttle Van 02 (Lobby)", value: "Driver: Karim | Status: Standby | Fuel: 94%.", icon: "shield", imageUrl: "/web images/z00_login.png" },
            { label: "Shuttle Van 03 (Maintenance)", value: "Driver: Milon | Status: In Shop | Fuel: 15%.", icon: "cpu", imageUrl: "/web images/z30_pms.png" }
          ]
        },
        {
          type: "footer",
          title: "VIGILANT LOGISTICS MATRIX",
          subtitle: "Copyright © 2026 Sovereign Fleet Management.",
          badgeText: "FLEET-ACTIVE",
          accentColor: "green",
          elements: [
            { label: "FLEET STATE", value: "ONLINE", icon: "activity" }
          ]
        }
      ]
    }
  }
];
