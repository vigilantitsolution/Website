// ============================================================
// MIRACLE POS — SOVEREIGN ZONE CATALOG DATA
// Multi-Terminal Hospitality Commerce Ecosystem
// 14 Department Terminals & Commerce Zones
//
// PRICING RATIONALE (Market Research):
// - Toast POS: $110–$165/month per terminal
// - Oracle MICROS: $400+/month enterprise
// - Lightspeed Restaurant: $400/month
// - Revel Systems: $99/month (basic)
// Miracle POS: Priced 30–50% below market for full-feature parity
// ============================================================

export interface PosZoneDefinition {
  id: string;
  code: string;
  name: string;
  category: 'terminals' | 'guest' | 'delivery' | 'management' | 'integration';
  access: string;
  pitch: string;
  features: string[];
  dataFlow: string;
  icon: string;
  imageUrl?: string;          // zone card thumbnail
  coverImageUrl?: string;     // solution hero/banner image
  seoHeadline?: string;       // SEO page title / h1 override (50-60 chars)
  seoDescription?: string;    // SEO meta description (120-160 chars)
  cloudPrice?: number;   // USD/month
  localPrice?: number;   // USD one-time on-premise
  carouselMedia?: string[];
  enabled?: boolean;          // if false, zone is hidden on live site
}

export const POS_ZONES_DATA: PosZoneDefinition[] = [
  // ─── DEPARTMENT TERMINALS ──────────────────────────────────────────────────
  {
    id: 'POS-Z-29-FB',
    code: 'Z-29-F&B',
    name: 'F&B Restaurant Terminal',
    category: 'terminals',
    access: 'CASHIERS, RESTAURANT STAFF',
    pitch: 'The full-service food & beverage POS terminal. Handles dine-in, takeout, and room-charge orders across a multi-course menu. Real-time kitchen ticket generation with audio chimes, barcode scanner support, and BOM cost deduction on every sale — raw ingredients update automatically when a Wagyu Tenderloin or Lobster Bisque is rung up.',
    features: [
      'Dynamic sub-category tabs: MAIN COURSE, STARTER, COFFEE & BAR, DESSERTS',
      'Kitchen ticket chime via Web Audio API — no external audio file needed',
      'BOM engine: raw material stock deducts automatically per sale',
      'Room charge integration — posts directly to HMS guest folio',
      'Live table order queue with elapsed time clock per table',
    ],
    dataFlow: 'Cashier rings item → BOM deducts raw materials → Payment settled → If ROOM CHARGE: folio updated in HMS → Kitchen order status updated.',
    icon: '🍽️',
    imageUrl: '',
    cloudPrice: 49,
    localPrice: 2800,
    carouselMedia: [
      "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1000&auto=format&fit=crop"
    ],

  },
  {
    id: 'POS-Z-28-BOUTIQUE',
    code: 'Z-28-BOUTIQUE',
    name: 'Luxury Boutique Terminal',
    category: 'terminals',
    access: 'BOUTIQUE CASHIERS',
    pitch: 'The premium retail POS for luxury hotel boutiques. Handles Silk Robes, Oud Perfumes, Gold Cufflinks, and Cashmere Scarves with full barcode scan support, VIP discount logic, and automated margin tracking. Every sale triggers real-time stock deduction and feeds into the central inventory matrix.',
    features: [
      'Luxury product catalog with full-bleed image cards',
      'VIP Member 15% discount auto-applied on guest type selection',
      'Barcode scanner: plug USB scanner — auto-adds product to cart',
      'Margin display per product with auto-calculated COGS',
      'Cash, card, or room charge settlement in one screen',
    ],
    dataFlow: 'Cashier scans barcode → Product added to cart → VIP discount applied → Settlement processed → Stock deducted → Revenue posted to department ledger.',
    icon: '🛍️',
    imageUrl: '',
    cloudPrice: 49,
    localPrice: 2800,
    carouselMedia: [
      "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1000&auto=format&fit=crop"
    ],

  },
  {
    id: 'POS-MINI-SHOP',
    code: 'MINI-SHOP',
    name: 'Mini Shop Terminal',
    category: 'terminals',
    access: 'SHOP CASHIERS',
    pitch: 'The hotel mini-mart POS for fast-moving consumer goods — mineral water, sunscreen, charging cables, snack boxes. Optimized for speed: large product cards, instant add-to-cart, offline queue so not a single sale is lost even during network outages. Lowest friction purchase experience in the property.',
    features: [
      'Fast-add product grid optimized for quick items',
      'Offline transaction queue: sells even with no internet',
      'Offline queue retry: auto-syncs all queued sales when back online',
      'Min stock level alerts — flags items approaching zero',
      'Multi-currency display (BDT, USD, EUR, AED)',
    ],
    dataFlow: 'Item scanned → Added to cart → Payment taken → If offline: queued to local storage → Auto-synced to backend when connection restored.',
    icon: '🏬',
    imageUrl: '',
    cloudPrice: 39,
    localPrice: 2200,
    carouselMedia: [
      "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1000&auto=format&fit=crop"
    ],

  },
  {
    id: 'POS-Z-27-SPA',
    code: 'Z-27-SPA',
    name: 'Spa & Wellness Terminal',
    category: 'terminals',
    access: 'SPA RECEPTIONISTS, THERAPISTS',
    pitch: 'The dedicated spa and wellness POS. Bills treatments, packages, and retail products (essential oils, massage oil retail bottles) from one screen. SERVICE-type items are marked MADE TO ORDER and never show as out-of-stock, while physical retail products track inventory in real time through the central BOM engine.',
    features: [
      'MADE TO ORDER badge for service-type treatments (no stock block)',
      'Treatment catalog: Hot Stone Massage, Vitamin C Facial, Couples Hammam',
      'Physical retail product billing with stock deduction',
      'VIP Member discount integration',
      'Session-based cashier authentication — every transaction is attributed',
    ],
    dataFlow: 'Receptionist selects treatment → Adds to folio → Service tagged as MADE TO ORDER → Payment processed → Revenue posted to Spa department ledger.',
    icon: '🧬',
    imageUrl: '',
    cloudPrice: 49,
    localPrice: 2800,
    carouselMedia: [
      "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1000&auto=format&fit=crop"
    ],

  },
  {
    id: 'POS-Z-26-FLEET',
    code: 'Z-26-FLEET',
    name: 'Fleet & Transport Terminal',
    category: 'terminals',
    access: 'CONCIERGE, TRANSPORT COORDINATORS',
    pitch: 'The concierge desk POS for all transport and fleet services — airport transfers in a Mercedes E-Class, 4-hour private city tours, and full-day yacht charters. Each service is tagged to a vehicle, tracked through the BOM fuel cost engine, and can be charged directly to the guest\'s hotel room folio.',
    features: [
      'Transport service catalog: Transfers, Tours, Yacht, Chauffeur',
      'Vehicle type and assignment per transaction',
      'Room charge integration — posts to HMS guest folio',
      'BOM fuel cost tracking per trip type',
      'Service history per guest for repeat booking patterns',
    ],
    dataFlow: 'Concierge books trip → Fleet service added to cart → Room charge selected → Posted to guest folio → Driver assigned → Trip logged with revenue.',
    icon: '🚁',
    imageUrl: '',
    cloudPrice: 45,
    localPrice: 2500,
    carouselMedia: [
      "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1000&auto=format&fit=crop"
    ],

  },
  {
    id: 'POS-Z-17-CINEPLEX',
    code: 'Z-17-CINEPLEX',
    name: 'Cinema & Entertainment Terminal',
    category: 'terminals',
    access: 'CINEMA STAFF',
    pitch: 'The hotel cinema and entertainment POS. Bills screening tickets, F&B bundles, and premium seating upgrades. Screening schedules are managed from the Guest Marketing Panel and appear on the guest-facing app — guests can browse showtimes and buy tickets on their own device through the QR-activated Guest App.',
    features: [
      'Screening schedule management from Guest Marketing Panel',
      'F&B bundle billing with screening ticket (combo pricing)',
      'Premium seating tier pricing',
      'Guest App integration — showtimes visible to guests',
      'Revenue attribution to Cinema department ledger',
    ],
    dataFlow: 'Screening scheduled in admin → Visible in Guest App → Guest selects showtime → Ticket added to cart → Payment or room charge → Seat confirmed.',
    icon: '🎬',
    imageUrl: '',
    cloudPrice: 39,
    localPrice: 2200,
    carouselMedia: [
      "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1000&auto=format&fit=crop"
    ],

  },
  {
    id: 'POS-Z-08-HK',
    code: 'Z-08-HK',
    name: 'Housekeeping Service Terminal',
    category: 'terminals',
    access: 'HOUSEKEEPING SUPERVISORS',
    pitch: 'The housekeeping services billing terminal for chargeable requests — extra linen, late checkout, room upgrades, and special amenity deliveries. Every service is attributed to the guest\'s room folio and synced back to HMS for consolidated billing at checkout.',
    features: [
      'Chargeable housekeeping service catalog',
      'Direct room folio posting to HMS',
      'Late checkout penalty calculation',
      'Special amenity delivery billing (flowers, champagne on arrival)',
      'Housekeeping revenue attribution in department reporting',
    ],
    dataFlow: 'Guest requests extra service → HK supervisor adds to POS → Room charge posts to HMS folio → Visible at checkout (Z-08) in final bill.',
    icon: '🧹',
    imageUrl: '',
    cloudPrice: 39,
    localPrice: 2200,
    carouselMedia: [
      "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1000&auto=format&fit=crop"
    ],

  },
  {
    id: 'POS-POOL-GYM',
    code: 'POOL-GYM',
    name: 'Pool & Gym Terminal',
    category: 'terminals',
    access: 'POOL STAFF, FITNESS COORDINATORS',
    pitch: 'The recreational facilities POS — cabana bookings, personal training sessions, fitness classes, and pool service billing. Full-day Pool Cabana, Aqua Fitness Classes, and Personal Training 1H are all billable from one screen with room charge or direct payment options.',
    features: [
      'Recreational service catalog: Cabana, PT, Aqua Fitness',
      'Day-pass and session-based billing',
      'Room charge integration for hotel guests',
      'Capacity management via MADE TO ORDER service type',
      'Revenue tracking for fitness division reporting',
    ],
    dataFlow: 'Guest books cabana → Pool staff rings it on POS → Room charge posts to folio → Revenue attributed to Pool & Gym division.',
    icon: '🏊',
    imageUrl: '',
    cloudPrice: 39,
    localPrice: 2200,
    carouselMedia: [
      "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1000&auto=format&fit=crop"
    ],

  },

  // ─── GUEST EXPERIENCE ──────────────────────────────────────────────────────
  {
    id: 'POS-GUEST-APP',
    code: 'GUEST-APP',
    name: 'Guest Ecommerce & Loyalty App',
    category: 'guest',
    access: 'HOTEL GUESTS (self-service)',
    pitch: 'A complete mobile-first guest ecommerce experience. Guests register, browse all hotel departments, order anything to their room or table, track delivery live, and earn loyalty coins (10 coins per ৳100 spent) — all from their phone without calling reception. Promotional carousel keeps them engaged with spa offers, happy hours, and boutique sales.',
    features: [
      'Guest registration with Google/Facebook OAuth support',
      'Full department shop: F&B, Spa, Boutique, Mini Shop, Fleet, Cinema',
      'Live order tracking: PENDING → PREPARING → DISPATCHED → DELIVERED',
      'Loyalty coins system (10 coins/৳100) with balance display',
      'Animated promotional carousel: timed auto-advance with swipe',
    ],
    dataFlow: 'Guest registers → Browses departments → Adds to cart → Places order → Kitchen/spa prepares → Rider dispatches → Guest tracks live → Coins credited.',
    icon: '📱',
    imageUrl: '',
    cloudPrice: 35,
    localPrice: 1800,
    carouselMedia: [
      "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1000&auto=format&fit=crop"
    ],

  },
  {
    id: 'POS-TABLE-QR',
    code: 'TABLE-QR',
    name: 'QR Table Self-Ordering',
    category: 'guest',
    access: 'DINE-IN GUESTS (via QR scan)',
    pitch: 'Every table has a QR code. Guests scan, see the live F&B menu, place their order directly to the kitchen — no waiter needed for order-taking. The cashier terminal sees the table order appear with an audio chime. Orders progress from PENDING to PREPARING to DELIVERED on both the guest\'s phone and the cashier screen simultaneously.',
    features: [
      'QR code per table — generated and printed from Guest Marketing Panel',
      'Live F&B menu with real-time stock availability',
      'Direct kitchen order submission — bypasses cashier queue',
      'Guest sees live elapsed timer: "Your order has been preparing for 4:23"',
      'LOAD & MERGE TILL: cashier can absorb table order into POS for settlement',
    ],
    dataFlow: 'Guest scans QR → Views menu → Orders → Kitchen receives → Prepares → Marks delivered → Cashier settles from terminal → Revenue posted.',
    icon: '📋',
    imageUrl: '',
    cloudPrice: 25,
    localPrice: 1200,
    carouselMedia: [
      "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1000&auto=format&fit=crop"
    ],

  },

  // ─── DELIVERY ──────────────────────────────────────────────────────────────
  {
    id: 'POS-DELIVERY',
    code: 'DELIVERY',
    name: 'Rider Delivery Portal',
    category: 'delivery',
    access: 'DELIVERY RIDERS',
    pitch: 'A dedicated mobile rider app for in-property delivery operations. Riders see the order pool, claim delivery jobs, track their earnings in a digital wallet, and progress orders through dispatch stages. An auto-dispatch engine assigns available riders when orders enter PREPARING state — no manual assignment needed.',
    features: [
      'Order pool: all available deliveries with address and fee visible',
      'Trip progress: ARRIVED AT VENDOR → DISPATCHED → DELIVERED',
      'Earnings wallet: accumulates per delivery, payout request in-app',
      'Auto-dispatch: system assigns nearest available rider automatically',
      'Rider suspension if wallet drops below threshold (credit control)',
    ],
    dataFlow: 'Order placed → Status: PREPARING → Auto-dispatch assigns rider → Rider claims from pool → Marks DISPATCHED → Delivered → Earnings credited to wallet.',
    icon: '🛵',
    imageUrl: '',
    cloudPrice: 25,
    localPrice: 1200,
    carouselMedia: [
      "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1000&auto=format&fit=crop"
    ],

  },

  // ─── MANAGEMENT ───────────────────────────────────────────────────────────
  {
    id: 'POS-ADMIN',
    code: 'ADMIN',
    name: 'Command Center Dashboard',
    category: 'management',
    access: 'MANAGERS, ADMINISTRATORS',
    pitch: 'The management intelligence layer. Auto-refreshes every 15 seconds with 6 live KPI cards — today\'s revenue, pending orders, kitchen activity, low stock alerts, active staff count, and total transactions. The order pipeline bar tracks every order from PENDING to DELIVERED in real time. Department BOM architect shortcuts launch from the same screen.',
    features: [
      '6 live KPI cards with 15-second auto-refresh',
      'Order pipeline: PENDING / PREPARING / OUT FOR DELIVERY / DELIVERED / TOTAL',
      'Top 5 selling items today with quantity and frequency',
      'Low stock panel: items below minimum level with red/amber alerts',
      'Quick-action buttons: START / SERVE per order from the dashboard',
    ],
    dataFlow: 'Orders flow in → KPIs update every 15s → Manager sees revenue and pipeline → Intervenes on delayed orders → Low stock alerts trigger purchase orders.',
    icon: '📊',
    imageUrl: '',
    cloudPrice: 45,
    localPrice: 2500,
    carouselMedia: [
      "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1000&auto=format&fit=crop"
    ],

  },
  {
    id: 'POS-INVENTORY',
    code: 'INVENTORY',
    name: 'Sovereign Inventory Nexus',
    category: 'management',
    access: 'MANAGERS, INVENTORY CONTROLLERS',
    pitch: 'Complete inventory management for all hotel departments — products, raw materials, BOM costing, receiving bay, stock movements audit trail, and bulk CSV import/export. The BOM Architect lets admins define exactly what raw ingredients go into each menu item — so when a Wagyu Tenderloin is sold, the exact grams of Wagyu A5 and Black Truffle are deducted automatically.',
    features: [
      'BOM Architect: define ingredient recipes per product with quantity and cost',
      'Receiving Bay: log supplier deliveries against purchase orders',
      'Raw Materials tab: separate stock tracking for base ingredients',
      'Stock Movements: full audit trail of every in/out with cashier attribution',
      'CSV bulk import with downloadable template — onboard 500 SKUs at once',
    ],
    dataFlow: 'Product sold on terminal → BOM engine fires → Raw material quantities deducted → If stock < min level → Low stock alert fires in Command Center.',
    icon: '📦',
    imageUrl: '',
    cloudPrice: 55,
    localPrice: 3200,
    carouselMedia: [
      "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1000&auto=format&fit=crop"
    ],

  },
  {
    id: 'POS-HMS-LINK',
    code: 'HMS-LINK',
    name: 'HMS Room Charge Bridge',
    category: 'integration',
    access: 'SYSTEM (AUTOMATIC)',
    pitch: 'The architectural link between Miracle POS and Miracle HMS. When a hotel guest makes a purchase at any POS terminal and selects ROOM CHARGE, the charge is written directly to their HMS guest folio in real-time — no manual reconciliation, no end-of-day transfer. At HMS checkout (Z-08), all POS charges appear automatically in the final bill.',
    features: [
      'Live in-house guest list pulled from HMS (only IN-HOUSE guests shown)',
      'Room charge posts to HMS folio instantly on POS settlement',
      'GlobalSync pulse: HMS refreshes automatically after every POS room charge',
      'Configurable via NEXT_PUBLIC_API_URL — works cloud or same-server',
      'localStorage fallback for offline/same-device single-property setups',
    ],
    dataFlow: 'Guest buys at POS → ROOM CHARGE selected → POS writes to HMS folio → Sync pulse fires → HMS updates → Guest sees charge at final checkout (Z-08).',
    icon: '🔗',
    imageUrl: '',
    cloudPrice: 0,
    localPrice: 0,
    carouselMedia: [
      "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1000&auto=format&fit=crop"
    ],

  },
];
