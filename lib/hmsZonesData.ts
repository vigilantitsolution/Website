// ============================================================
// MIRACLE HMS — SOVEREIGN ZONE CATALOG DATA
// Healthcare Enterprise Resource Platform
// 17 Clinical & Administrative Zones
// ============================================================

export interface HmsZoneDefinition {
  id: string;
  code: string;
  name: string;
  category: 'clinical' | 'emergency' | 'pharmacy' | 'finance' | 'hr' | 'intelligence' | 'portals';
  access: string;
  pitch: string;
  features: string[];
  dataFlow: string;
  icon: string;
  imageUrl?: string;          // zone card thumbnail
  coverImageUrl?: string;     // solution hero/banner image (shown on detail expand)
  seoHeadline?: string;       // SEO page title / h1 override (50-60 chars)
  seoDescription?: string;    // SEO meta description (120-160 chars)
  cloudPrice?: number;
  localPrice?: number;
  carouselMedia?: string[];
  enabled?: boolean;          // if false, zone is hidden on live site
}

export const HMS_ZONES_DATA: HmsZoneDefinition[] = [
  {
    id: 'HMS-Z-07',
    code: 'Z-07',
    name: 'Clinical Command Grid',
    category: 'clinical',
    access: 'ALL CLINICAL STAFF',
    pitch: 'The real-time God View of the entire hospital — every ward, every bed, every patient status on one screen. Bed cards glow green for IN-HOUSE, amber for DIRTY (needs sanitation), and neutral for AVAILABLE. The master command terminal for charge nurses and floor supervisors.',
    features: [
      'Live bed status matrix (Occupied / Dirty / Available)',
      'Department filter: WARD, CABIN, ICU, EMERGENCY, OT',
      'One-click housekeeping sanitation signal',
      'Real-time patient name and bed ID per card',
      'GlobalSync pulse — updates all connected HMS modules instantly',
    ],
    dataFlow: 'Discharge settles (Z-08) → Bed flips DIRTY → Housekeeping cleans via Z-17 → Bed resets AVAILABLE → Z-07 card updates.',
    icon: '🖥️',
    imageUrl: '',
    cloudPrice: 0,
    localPrice: 0,
    carouselMedia: [
      "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1000&auto=format&fit=crop"
    ],

  },
  {
    id: 'HMS-Z-30',
    code: 'Z-30',
    name: 'Ward ADT — Admission, Discharge & Transfer',
    category: 'clinical',
    access: 'WARD NURSES, FLOOR SUPERVISORS',
    pitch: 'The clinical ADT (Admission-Discharge-Transfer) board. Nurses see a live, filterable bed map across all departments. Patient transfers between beds execute in two clicks — select source bed, select target, fire ADT transfer signal. Dirty beds display COMPLETE SANITATION triggers.',
    features: [
      'Visual bed map: Ward, Cabin, ICU, Emergency, OT tabs',
      'Two-click ADT patient transfer between any two beds',
      'Housekeeping resolve signal per dirty bed',
      'Live occupancy count per department',
      'Ward asset expansion (1 ward room = 6 sub-beds)',
    ],
    dataFlow: 'Patient admitted (FD) → Bed status OCCUPIED → Doctor assigned via Z-DOCTOR → Discharge via Z-08 → Bed DIRTY → Z-17 cleans → AVAILABLE.',
    icon: '🏥',
    imageUrl: '',
    cloudPrice: 0,
    localPrice: 0,
    carouselMedia: [
      "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1000&auto=format&fit=crop"
    ],

  },
  {
    id: 'HMS-Z-05',
    code: 'Z-05',
    name: 'OPD Scheduling — Outpatient Appointments',
    category: 'clinical',
    access: 'FRONT DESK, ADMIN',
    pitch: 'The outpatient department appointment management system. Schedule, track, and manage all doctor appointments from one queue. Each appointment captures patient name, type, reason, and assigned physician — feeding directly into the Physician Portal so doctors arrive on duty with a pre-loaded schedule.',
    features: [
      'Live appointment queue by doctor and date',
      'Appointment type classification (OPD, Follow-up, Referral)',
      'Direct feed into Physician Command Portal (Z-DOCTOR)',
      'Patient EMR pre-loading on appointment click',
      'Slot conflict detection and wait-time estimation',
    ],
    dataFlow: 'Front desk books slot → Appointment appears in Z-DOCTOR hub → Doctor opens EMR → Consultation note written → Lab order raised in Z-27.',
    icon: '🩺',
    imageUrl: '',
    cloudPrice: 0,
    localPrice: 0,
    carouselMedia: [
      "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1000&auto=format&fit=crop"
    ],

  },
  {
    id: 'HMS-Z-DOCTOR',
    code: 'Z-DOCTOR',
    name: 'Physician Command Portal',
    category: 'clinical',
    access: 'PHYSICIANS, SURGEONS, RESIDENTS',
    pitch: 'The physician\'s own authenticated workbench. Doctors start duty, see their appointment schedule, access patient EMRs, write structured SOAP clinical notes, raise lab orders, and conduct live video consultations — all from one gated portal. Off-duty doctors see nothing until they clock in.',
    features: [
      'Duty start/end clock-in gate — off-duty = zero access',
      'Appointment Hub: today\'s schedule with full EMR drawer',
      'SOAP clinical note composer (Subjective, Objective, Assessment, Plan)',
      'Live WebRTC video consultation room',
      'Read-only duty roster synced from HR module',
    ],
    dataFlow: 'Doctor starts duty → Appointments load → Patient EMR opens → SOAP note saved → Lab order appears in Z-27 worklist.',
    icon: '🩺',
    imageUrl: '',
    cloudPrice: 0,
    localPrice: 0,
    carouselMedia: [
      "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1000&auto=format&fit=crop"
    ],

  },
  {
    id: 'HMS-Z-27',
    code: 'Z-27',
    name: 'LIS — Laboratory Information System',
    category: 'clinical',
    access: 'LAB TECHNICIANS, LAB RECEPTION',
    pitch: 'The Laboratory Information System worklist. Lab technicians see every ordered test, enter quantitative results when specimens are processed, and publish the final report back to the clinical system — where the ordering physician can read it instantly in the EMR. A secondary cashier terminal handles lab billing.',
    features: [
      'Live worklist queue: ALL / PENDING / PUBLISHED filter',
      'Inline result entry with one-click PUBLISH REPORT',
      'Result text appears in patient EMR automatically',
      'Lab reception billing terminal (Z-17-LABS cashier)',
      'Order reference number and received timestamp per test',
    ],
    dataFlow: 'Doctor raises lab order → Test appears in Z-27 worklist → Technician processes specimen → Result published → Doctor reads in EMR.',
    icon: '🔬',
    imageUrl: '',
    cloudPrice: 0,
    localPrice: 0,
    carouselMedia: [
      "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1000&auto=format&fit=crop"
    ],

  },
  {
    id: 'HMS-Z-29',
    code: 'Z-29',
    name: 'Patient Dietary & Therapeutic Meals',
    category: 'clinical',
    access: 'DIETITIAN NURSES, KITCHEN STAFF, ORDERLIES',
    pitch: 'Bridges clinical diet prescriptions and kitchen execution. Nurses prescribe therapeutic diet protocols (DIABETIC, NPO, LOW SODIUM, CARDIAC) for admitted patients. Kitchen staff mark meals PREPARED; ward orderlies mark DELIVERED. No verbal instructions, no diet errors for high-risk patients.',
    features: [
      'Live meal order queue: PENDING → PREPARED → DELIVERED',
      'Therapeutic diet protocols: DIABETIC, NPO, SOFT-PUREE, LIQUID, LOW SODIUM',
      'Auto-filters only IN-HOUSE patients for prescription',
      'Color-coded status: red (pending), amber (prepared), green (delivered)',
      'Dietary reception billing terminal (Z-29-GASTRONOMY)',
    ],
    dataFlow: 'Nurse selects admitted bed → Prescribes diet protocol → Kitchen marks PREPARED → Orderly marks DELIVERED → Patient nutritional record updated.',
    icon: '🍱',
    imageUrl: '',
    cloudPrice: 0,
    localPrice: 0,
    carouselMedia: [
      "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1000&auto=format&fit=crop"
    ],

  },
  {
    id: 'HMS-Z-RERS',
    code: 'Z-RERS',
    name: 'RERS — Real-time Emergency Response System',
    category: 'emergency',
    access: 'EMERGENCY NURSES, ON-CALL DOCTORS, SECURITY',
    pitch: 'A dedicated real-time emergency monitoring terminal. Patient IoT wristbands stream live vitals (heart rate, SpO2, blood pressure, temperature). When values breach safe thresholds, RERS auto-triggers a critical alert — flashing the bed card red, starting an SLA response timer, and dispatching ambulances. Designed to run 24/7 on a dedicated wall-mounted screen at the nursing station.',
    features: [
      'Live WebSocket vitals stream from IoT wristband devices',
      'Auto-triggered critical alerts: Bradycardia, Hypoxia, Low BP, High Temp',
      'SLA response timeline: Doctor ACK (60s) → Dispatch (3min) → Arrived (10min)',
      'Quick-action buttons: ACK / DISPATCH / ARRIVED / RESOLVE per bed card',
      'Wristband simulation panel for staff training and drills',
    ],
    dataFlow: 'Wristband detects critical vital → RERS alert fires → SLA timer starts → Doctor acknowledges → Ambulance dispatched → Team arrives → Alert resolved.',
    icon: '🚨',
    imageUrl: '',
    cloudPrice: 0,
    localPrice: 0,
    carouselMedia: [
      "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1000&auto=format&fit=crop"
    ],

  },
  {
    id: 'HMS-Z-26',
    code: 'Z-26',
    name: 'Ambulance & Emergency Dispatch',
    category: 'emergency',
    access: 'EMERGENCY COORDINATORS, TRANSPORT',
    pitch: 'The ambulance fleet dispatch and emergency coordination module. Tracks all emergency vehicles, their status, and response assignments. Feeds directly into RERS — when an emergency alert fires, ambulance dispatch is triggered from this zone with full location and crew assignment tracking.',
    features: [
      'Ambulance fleet status board (AVAILABLE / DISPATCHED / RETURNING)',
      'Emergency response assignment to active RERS alerts',
      'Crew assignment and route logging',
      'Response time tracking and SLA compliance reports',
      'Integration with RERS ambulance dispatch button',
    ],
    dataFlow: 'RERS alert fires → Dispatch button pressed → Available ambulance assigned → Status changes DISPATCHED → Crew marks ARRIVED → RERS SLA step completes.',
    icon: '🚑',
    imageUrl: '',
    cloudPrice: 0,
    localPrice: 0,
    carouselMedia: [
      "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1000&auto=format&fit=crop"
    ],

  },
  {
    id: 'HMS-Z-08',
    code: 'Z-08',
    name: 'Patient Billing & Discharge Settlement',
    category: 'finance',
    access: 'CASHIERS, BILLING SUPERVISORS',
    pitch: 'The complete patient financial checkout. A legally-formatted tax invoice auto-computes all room charges, incidental services (lab, pharmacy, dietary), service charge, VAT, advance deposit deduction, and referral commissions. Settlement supports VISA, MASTERCARD, CASH, MFS, CITY_LEDGER, and SPLIT_TENDER. PIN-protected — no discharge without authorized cashier.',
    features: [
      'Auto-computed folio: bed charges + incidentals + VAT 15% + Service 10%',
      'ITEMIZED or CONSOLIDATED bill toggle for corporate clients',
      'SPLIT_TENDER: three simultaneous payment methods with validation',
      'Referral commission auto-calculated (5% of net subtotal)',
      'GlobalSync pulse on settlement — all HMS modules update instantly',
    ],
    dataFlow: 'Cashier opens folio → Computes all charges → Selects payment method → Enters cashier PIN → Executes settlement → Ledger zeroed → Bed marked DIRTY.',
    icon: '💳',
    imageUrl: '',
    cloudPrice: 0,
    localPrice: 0,
    carouselMedia: [
      "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1000&auto=format&fit=crop"
    ],

  },
  {
    id: 'HMS-Z-12',
    code: 'Z-12',
    name: 'Pharmacy Inventory Matrix',
    category: 'pharmacy',
    access: 'PHARMACY MANAGER, PROCUREMENT, WAREHOUSE',
    pitch: 'Complete pharmaceutical and hospital supply chain management — from purchase order through three-way match receiving to shelf-level tracking, with real-time financial metrics and barcode/SKU management. Tracks physical asset value, projected revenue, and projected profit across all pharmaceutical SKUs.',
    features: [
      'Inline-editable SKU matrix: dosage form, shelf location, FIFO stock, margin',
      'BOM (Bill of Materials) for compounded medications',
      'Three-way match supply chain: PO → Vendor Invoice → Receiving Dock',
      'FIFO stock deduction on each dispensing transaction',
      'CSV bulk import/export, pharmacy locator guide (Rack-Aisle-Shelf)',
    ],
    dataFlow: 'PO raised → Vendor delivers → Receiving Bay logs batch + expiry → Stock updated → POS dispenses → BOM deducts raw ingredients → Inventory KPIs refresh.',
    icon: '💊',
    imageUrl: '',
    cloudPrice: 0,
    localPrice: 0,
    carouselMedia: [
      "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1000&auto=format&fit=crop"
    ],

  },
  {
    id: 'HMS-Z-09',
    code: 'Z-09',
    name: 'Clinical HR — Staff Lifecycle Management',
    category: 'hr',
    access: 'HR ADMIN, GENERAL MANAGER',
    pitch: 'The complete staff lifecycle system — onboarding, scheduling, payroll, compliance, leave management, and an AGI-powered talent engine. When a new doctor, nurse, or technician is hired, this module generates their credentials, aligns their department access, sets their salary and commission structure, and feeds their schedule directly into Synapse Nexus and Solve.',
    features: [
      'Full onboarding: generates login credentials + role permissions on submit',
      'Smart Talent Engine (STE): AGI scans departments for hiring urgency, auto-generates JDs',
      'Payroll engine: monthly payslip generation per operative',
      'Compliance tracker: visa, passport, labour card expiry alerts',
      'Leave management: requests, approvals, balance tracking per employee',
    ],
    dataFlow: 'New hire added → Credentials auto-generated → Role assigned → Appears in Synapse Neural Tree → Duty roster loaded → Payroll tracked monthly.',
    icon: '👥',
    imageUrl: '',
    cloudPrice: 0,
    localPrice: 0,
    carouselMedia: [
      "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1000&auto=format&fit=crop"
    ],

  },
  {
    id: 'HMS-Z-17',
    code: 'Z-17',
    name: 'Solve — Staff Task Execution Terminal',
    category: 'hr',
    access: 'ALL FRONTLINE CLINICAL STAFF',
    pitch: 'The frontline staff execution terminal. Every operative clocks in/out, picks up mission tickets from their department radar, completes SOP checklists step by step, photographs proof of completion, and syncs back to Z-07. No ticket is marked resolved without a checklist sign-off AND photographic proof — ensuring quality control at the bedside.',
    features: [
      'RADAR: department-filtered open mission tickets',
      'SOP checklist enforcement — all steps must be ticked before resolution',
      'Camera-captured photographic proof required per ticket',
      'Duty clock-in/out with performance tracking (stars, response time)',
      'Payment request form: operative submits commission/earnings request directly to accounts',
    ],
    dataFlow: 'Ticket raised in Z-16 → Appears on operative RADAR → Operative picks up → SOP checklist completed → Photo proof uploaded → Resolved → Z-07 bed status updated.',
    icon: '🛠️',
    imageUrl: '',
    cloudPrice: 0,
    localPrice: 0,
    carouselMedia: [
      "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1000&auto=format&fit=crop"
    ],

  },
  {
    id: 'HMS-Z-20',
    code: 'Z-20',
    name: 'Synapse Nexus — Command & Communications',
    category: 'hr',
    access: 'ALL HOSPITAL STAFF (hierarchy-gated)',
    pitch: 'The hospital\'s internal command and communication operating system. Real-time messaging, structured task directives, and a full staff directory with presence indicators — all governed by an organizational hierarchy gatekeeper. A ward boy cannot message the CEO directly; the system enforces a bridge manager for cross-tier communication.',
    features: [
      'Neural Tree: all staff with live presence (online/offline/on-duty)',
      'Hierarchy Gatekeeper: enforces communication through proper chain of command',
      'Drag-and-drop Kanban for hospital directives (PENDING → IN PROGRESS → REVIEW → DONE)',
      'WebSocket real-time messaging with file attachments',
      'Staff Vault: HR dossier accessible per operative (documents, certifications)',
    ],
    dataFlow: 'Manager creates directive → Assigned to operative → Appears in Z-17 RADAR → Completed → Directive moves to DONE in Synapse Kanban.',
    icon: '⚡',
    imageUrl: '',
    cloudPrice: 0,
    localPrice: 0,
    carouselMedia: [
      "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1000&auto=format&fit=crop"
    ],

  },
  {
    id: 'HMS-Z-11',
    code: 'Z-11',
    name: 'Medical Billing & Financial Intelligence',
    category: 'finance',
    access: 'CFO, FINANCE MANAGER, HOSPITAL DIRECTOR',
    pitch: 'The hospital\'s general ledger, C-suite financial reporting, and executive intelligence layer. Goes beyond billing — it gives the CFO a 3D isometric cost burden analysis, division-wise ROI charts, predictive anomaly alerts, and insurance/TPA reconciliation. This is the financial brain of the entire healthcare enterprise.',
    features: [
      '3D isometric ROI charts per division (Ward, Lab, Pharmacy, Dietary, etc.)',
      '3D cost burden decomposition: Salaries, COGS, Overheads, VAT, Commissions',
      'AI predictive alerts: "Revenue dropped 12% this week — AUTO-FIX available"',
      'TPA/insurance claim reconciliation panel',
      'Sovereign Vault: department-level P&L with ledger auth gateway',
    ],
    dataFlow: 'Patient discharged (Z-08) → Revenue posted → GL entry created → Department ROI recalculates → CFO dashboard updates → Anomaly alerts fire if thresholds breached.',
    icon: '📊',
    imageUrl: '',
    cloudPrice: 0,
    localPrice: 0,
    carouselMedia: [
      "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1000&auto=format&fit=crop"
    ],

  },
  {
    id: 'HMS-Z-CC',
    code: 'Z-CC',
    name: 'Clinical Note AI — Documentation Assistant',
    category: 'intelligence',
    access: 'DOCTORS, SENIOR NURSES',
    pitch: 'An AI-assisted clinical documentation engine. Doctors dictate or type free-form observations; the system structures them into proper SOAP-format clinical notes with ICD-10 diagnosis codes. Reduces documentation time, improves note quality, and ensures compliance with clinical recording standards.',
    features: [
      'AI-structured SOAP note generation from free-text input',
      'ICD-10 diagnosis code suggestion and lookup',
      'Clinical note history with version control',
      'Direct attachment to patient EMR record',
      'Accessible from Physician Command Portal (Z-DOCTOR)',
    ],
    dataFlow: 'Doctor types free-form observations → AI structures into SOAP → Doctor reviews and confirms → Note saved to patient EMR → Visible to all clinical staff with access.',
    icon: '🤖',
    imageUrl: '',
    cloudPrice: 0,
    localPrice: 0,
    carouselMedia: [
      "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1000&auto=format&fit=crop"
    ],

  },
  {
    id: 'HMS-Z-10',
    code: 'Z-10',
    name: 'Patient CRM — Lifetime Intelligence Vault',
    category: 'intelligence',
    access: 'FRONT OFFICE, PATIENT RELATIONS, MARKETING',
    pitch: 'Accumulates permanent patient relationship intelligence — lifetime visit history, total healthcare spend (LTV), VIP tier, preferences, and a full sales lead pipeline from the visitor portal. Every patient becomes a profile, every enterprise inquiry becomes a trackable lead with WhatsApp deep-link follow-up.',
    features: [
      'Full patient CRM vault with LTV, total stays, VIP tier (STANDARD/GOLD/PLATINUM/ROYAL)',
      'Patient preferences as searchable tags (dietary, room, language)',
      'Sales leads table: enterprise name, team size, WhatsApp deep-link, visit count',
      'RETURNING vs NEW vs CONVERTED lead status pipeline',
      'Total pipeline value and VIP entity count KPIs',
    ],
    dataFlow: 'Visitor enquires → Lead captured → Converted to patient → Admission recorded → LTV accumulated across all visits → VIP tier auto-elevated at threshold.',
    icon: '🤝',
    imageUrl: '',
    cloudPrice: 0,
    localPrice: 0,
    carouselMedia: [
      "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1000&auto=format&fit=crop"
    ],

  },
  {
    id: 'HMS-Z-GUEST',
    code: 'Z-GUEST',
    name: 'Patient Self-Service Portal',
    category: 'portals',
    access: 'PATIENTS (authenticated)',
    pitch: 'The patient-facing self-service web portal. Patients book their own OPD appointments, view their treatment plan and billing folio, manage their profile and dietary preferences, and access concierge services — without going through front desk for routine requests.',
    features: [
      'Online OPD appointment self-booking',
      'Personal billing folio view with itemized charges',
      'Dietary preference and allergy management',
      'Concierge request submission (transport, special requirements)',
      'Secure patient profile and contact management',
    ],
    dataFlow: 'Patient logs in → Books appointment → Appointment appears in Z-05 queue → Admitted → Patient views folio → Discharge settled in Z-08.',
    icon: '🏥',
    imageUrl: '',
    cloudPrice: 0,
    localPrice: 0,
    carouselMedia: [
      "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1000&auto=format&fit=crop"
    ],

  },
  {
    id: 'HMS-Z-OWNER',
    code: 'Z-OWNER',
    name: 'Director Bridge — Executive Portal',
    category: 'portals',
    access: 'HOSPITAL DIRECTORS, BOARD MEMBERS',
    pitch: 'The hospital director\'s strategic overview portal. Executives see the financial intelligence summary, department performance, compliance dashboards, and approve or reject key operational requests (facility expansions, vendor contracts, vacancy listings) — without being involved in day-to-day clinical operations.',
    features: [
      'Executive financial summary: revenue, cost burden, EBITDA',
      'Department performance scores and ROI by division',
      'Approval queue: vacancy listings, large purchase requests, policy changes',
      'Compliance overview: staff document expiry, SLA performance',
      'Strategic directives board (read from Synapse Nexus Z-20)',
    ],
    dataFlow: 'GM submits vacancy for approval → Appears in Director queue → Director approves → HR Talent Engine activates recruitment pipeline.',
    icon: '🏆',
    imageUrl: '',
    cloudPrice: 0,
    localPrice: 0,
    carouselMedia: [
      "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1000&auto=format&fit=crop"
    ],

  },
];
