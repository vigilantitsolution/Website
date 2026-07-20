// lib/marketThemes.ts
// 8 Professional Market-Grade Website Themes for Miracle Web Builder

export interface MarketTheme {
  id: string;
  name: string;
  category:
    | 'saas'
    | 'agency'
    | 'ecommerce'
    | 'portfolio'
    | 'corporate'
    | 'startup'
    | 'creative'
    | 'restaurant';
  description: string;
  preview: string;
  accentColor: string;
  layout: {
    logo: { text: string; alignment: 'left' | 'center' };
    headerAlignment: 'between' | 'center';
    cssClasses: string;
    navigation: Array<{ id: string; label: string; isSystem: boolean }>;
    theme?: string;
    components: Array<any>;
    pageMetadata: Record<string, { title: string; description: string; keywords: string }>;
  };
}

export const MARKET_THEMES: MarketTheme[] = [
  // ─────────────────────────────────────────────────────────────────────────────
  // 0. Miracle Light Suite
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: 'miracle-light-suite',
    name: 'Miracle Light Suite',
    category: 'corporate',
    description: 'Sleek, eye-soothing off-white corporate layout with soft blue accents, circulating globe, and high-readability slate typography.',
    preview: '☀️',
    accentColor: 'cyan',
    layout: {
      logo: { text: 'Miracle OS', alignment: 'left' },
      headerAlignment: 'between',
      cssClasses: 'font-sans bg-slate-50 text-slate-900',
      theme: 'light',
      navigation: [
        { id: 'features', label: 'Features', isSystem: false },
        { id: 'solutions', label: 'Solutions', isSystem: false },
        { id: 'testimonials', label: 'Testimonials', isSystem: false },
        { id: 'contact', label: 'Contact', isSystem: false },
      ],
      components: [
        {
          type: 'hero',
          title: 'The Sovereign Business OS',
          subtitle: 'Unifying Front Desk, Global Procurement, and Facilities Under One Master Ledger.',
          badgeText: 'MIRACLE OS KERNEL',
          accentColor: 'cyan',
          elements: [
            { label: 'CONTROL STATUS', value: 'Absolute Control', icon: 'shield' },
            { label: 'INTELLIGENCE LAYER', value: 'AI-Driven AGI', icon: 'cpu' },
            { label: 'MASTER LEDGER', value: 'Double-Entry Vault', icon: 'database' }
          ],
          buttonText: 'Access Miracle Demo'
        },
        {
          type: 'container',
          title: 'Core Architecture & Modules',
          subtitle: 'Fully integrated, sovereign system modules engineered for high-performance scale.',
          badgeText: 'SYSTEM ARCHITECTURE',
          accentColor: 'green',
          layoutType: 'grid',
          elements: [
            { label: 'Unified Financial Ledger', value: 'Reconcile every department instantly. Our Double-Entry Accounting Engine connects multi-lane POS terminals directly to master guest folios.', icon: 'database', imageUrl: '/web images/z11_accounts.png' },
            { label: 'Sovereign Asset Vault', value: 'Command your supply chain. Our system features complex BOM ingredient explosion, bulk conversions, and real-time profit telemetry.', icon: 'shield', imageUrl: '/web images/z12_inventory.png' },
            { label: 'Biometric Workforce Engine', value: 'Elevate human capital. Utilize facial recognition check-ins, real-time duty efficiency tracking, and payroll integration.', icon: 'cpu', imageUrl: '/web images/z09_hr.png' },
            { label: 'Autonomous Guest Experience', value: 'Deploy the "Silent Concierge". Empower guests and tenants to order food and book services from in-room smart devices.', icon: 'activity', imageUrl: '/web images/z07_grid.png' }
          ]
        },
        {
          type: 'carousel',
          title: 'Sovereign Interface Showcase',
          subtitle: 'Click through some of the core management zones of the active Miracle OS Kernel.',
          badgeText: 'SCREENSHOT SHOWCASE',
          accentColor: 'cyan',
          elements: [
            { label: 'Staff Login Portal', value: 'Zone 02 Identity Clearance login gate with visitor bypass options.', icon: 'shield', imageUrl: '/web images/z00_login.png' },
            { label: 'Live Tape Chart Grid', value: 'Zone 05 operational room matrix and front desk folio controls.', icon: 'activity', imageUrl: '/web images/z07_grid.png' },
            { label: 'PMS Owner Console', value: 'Zone 30 real-estate leasing ledger and payout dashboard.', icon: 'database', imageUrl: '/web images/z30_pms.png' }
          ]
        },
        {
          type: 'contact',
          title: 'Get In Touch',
          subtitle: 'Connect with our global offices to deploy Miracle OS in your enterprise.',
          badgeText: 'CONTACT PORTAL',
          accentColor: 'amber',
          elements: [
            { label: 'Head Office', value: 'Office 19669 182-184 High Street East Ham London E6 2JA', icon: 'globe' },
            { label: 'Global Contact', value: '+880 1711 477 509', icon: 'activity' }
          ],
          buttonText: 'Send Inquiry'
        },
        {
          type: 'footer',
          title: 'VIGILANT IT SOLUTION',
          subtitle: 'Copyright © 2026 Vigilant IT Solution. All rights reserved. Sovereign Software as a Service.',
          badgeText: 'SECURE NODE',
          accentColor: 'green',
          elements: [
            { label: 'VERSION', value: 'v2.4.1-LTS', icon: 'terminal' },
            { label: 'STATUS', value: 'SECURE', icon: 'shield' }
          ]
        }
      ],
      pageMetadata: {
        index: {
          title: 'Miracle OS - Sovereign Business OS',
          description: 'Unifying Front Desk, Global Procurement, and Facilities Under One Master Ledger.',
          keywords: 'Miracle OS, Sovereign OS, Ledger ERP'
        }
      }
    }
  },
  // ─────────────────────────────────────────────────────────────────────────────
  // 1. NexaFlow SaaS
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: 'nexaflow-saas',
    name: 'NexaFlow SaaS',
    category: 'saas',
    description: 'Modern SaaS product page with hero, metrics, features, pricing & testimonials.',
    preview: '⚡',
    accentColor: 'cyan',
    layout: {
      logo: { text: 'NexaFlow', alignment: 'left' },
      headerAlignment: 'between',
      cssClasses: 'font-sans bg-gray-950 text-white',
      navigation: [
        { id: 'features', label: 'Features', isSystem: false },
        { id: 'pricing', label: 'Pricing', isSystem: false },
        { id: 'testimonials', label: 'Testimonials', isSystem: false },
        { id: 'contact', label: 'Contact', isSystem: false },
      ],
      components: [
        {
          type: 'hero',
          title: 'Ship 10× Faster, Scale Without Limits',
          subtitle:
            'NexaFlow gives engineering teams the real-time infrastructure, AI-powered workflows, and zero-downtime deploys they need to go from idea to production in hours—not weeks.',
          badgeText: 'NOW IN PUBLIC BETA',
          buttonText: 'Start Free Trial',
          accentColor: 'cyan',
          alignText: 'center',
          paddingY: 'py-24',
        },
        {
          type: 'metrics',
          title: 'Trusted by thousands of engineering teams',
          accentColor: 'cyan',
          items: [
            { label: 'Active Users', value: '48,000+' },
            { label: 'Uptime SLA', value: '99.99%' },
            { label: 'Deploys Per Day', value: '2.1M' },
            { label: 'Avg. Build Time', value: '< 90s' },
          ],
        },
        {
          type: 'feature',
          title: 'Everything Your Team Needs',
          subtitle: 'Powerful primitives that plug into any stack',
          accentColor: 'cyan',
          elements: [
            {
              label: 'Real-time Sync',
              value: 'Changes propagate instantly across all connected clients with sub-10ms latency.',
              icon: 'activity',
            },
            {
              label: 'AI-Powered CI/CD',
              value: 'Intelligent pipeline suggestions that learn from your deploy history.',
              icon: 'cpu',
            },
            {
              label: 'Edge Caching',
              value: 'Assets cached at 300+ PoPs worldwide for blazing-fast global delivery.',
              icon: 'globe',
            },
            {
              label: 'One-Click Rollbacks',
              value: 'Instantly revert to any previous deployment with a single click.',
              icon: 'refresh-cw',
            },
            {
              label: 'Observability Suite',
              value: 'Full-stack tracing, metrics, and logs in a unified dashboard.',
              icon: 'bar-chart-2',
            },
            {
              label: 'Team Collaboration',
              value: 'Role-based access, shared environments, and inline code reviews.',
              icon: 'users',
            },
          ],
        },
        {
          type: 'container',
          title: 'Flexible Pricing for Every Stage',
          subtitle: 'Start free. Scale as you grow. No surprise bills.',
          accentColor: 'cyan',
          columns: 3,
          items: [
            {
              title: 'Starter',
              description: 'Perfect for side projects and small teams just getting started.',
              value: 'Free',
              badge: '',
            },
            {
              title: 'Pro',
              description: 'Advanced features, priority support, and unlimited deployments.',
              value: '$49 / mo',
              badge: 'Most Popular',
            },
            {
              title: 'Enterprise',
              description: 'Custom SLAs, SSO, dedicated infra, and a dedicated success manager.',
              value: 'Custom',
              badge: '',
            },
          ],
        },
        {
          type: 'testimonials',
          title: 'Loved by developers worldwide',
          subtitle: 'Don\'t take our word for it',
          accentColor: 'cyan',
          items: [
            {
              name: 'Sarah Chen',
              role: 'CTO, Velox Labs',
              avatar: '👩‍💻',
              text: 'NexaFlow cut our deployment pipeline from 40 minutes to under 90 seconds. The ROI was immediate.',
            },
            {
              name: 'Marcus Webb',
              role: 'Lead Engineer, Orbita',
              avatar: '👨‍🔧',
              text: 'The real-time sync alone is worth the switch. Our users stopped complaining about stale data overnight.',
            },
            {
              name: 'Priya Nair',
              role: 'VP Engineering, Stackly',
              avatar: '👩‍🏫',
              text: 'We scaled from 1,000 to 500,000 users without touching the infra config. Genuinely magical.',
            },
          ],
        },
        {
          type: 'contact',
          title: 'Ready to Ship Faster?',
          subtitle: 'Talk to our team and get a personalized onboarding plan.',
          accentColor: 'cyan',
          buttonText: 'Get in Touch',
          fields: ['name', 'email', 'company', 'message'],
        },
        {
          type: 'footer',
          logo: 'NexaFlow',
          tagline: 'Infrastructure for teams that ship.',
          accentColor: 'cyan',
          links: [
            { label: 'Docs', href: '#' },
            { label: 'Blog', href: '#' },
            { label: 'Status', href: '#' },
            { label: 'Privacy', href: '#' },
          ],
          copyright: '© 2025 NexaFlow Inc. All rights reserved.',
        },
      ],
      pageMetadata: {
        home: {
          title: 'NexaFlow — Ship 10× Faster with Real-Time Infrastructure',
          description:
            'NexaFlow gives engineering teams real-time sync, AI-powered CI/CD, and zero-downtime deploys. Start free today.',
          keywords: 'saas, developer tools, ci/cd, real-time, deployment, devops',
        },
      },
    },
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // 2. Luminary Agency
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: 'luminary-agency',
    name: 'Luminary Agency',
    category: 'agency',
    description: 'Creative digital agency with bold hero, portfolio gallery, team & contact.',
    preview: '✦',
    accentColor: 'pink',
    layout: {
      logo: { text: 'Luminary', alignment: 'left' },
      headerAlignment: 'between',
      cssClasses: 'font-sans bg-gray-900 text-white',
      navigation: [
        { id: 'work', label: 'Work', isSystem: false },
        { id: 'services', label: 'Services', isSystem: false },
        { id: 'team', label: 'Team', isSystem: false },
        { id: 'contact', label: 'Contact', isSystem: false },
      ],
      components: [
        {
          type: 'hero',
          title: 'We Build Brands That Actually Move People',
          subtitle:
            'Luminary is a full-service digital agency crafting bold identities, immersive experiences, and conversion-obsessed campaigns for brands that refuse to blend in.',
          badgeText: '✦ AWARD-WINNING STUDIO',
          buttonText: 'See Our Work',
          accentColor: 'pink',
          alignText: 'left',
          paddingY: 'py-28',
        },
        {
          type: 'split_feature',
          title: 'Strategy Meets Craft',
          subtitle:
            'We combine rigorous market research with boundary-pushing design to create brand experiences that resonate deeply and convert powerfully.',
          accentColor: 'pink',
          imageAlt: 'Agency creative process',
          reverse: false,
          bulletPoints: [
            'Brand Strategy & Identity Design',
            'Campaign Concepting & Execution',
            'UX/UI for Web & Mobile',
            'Growth Marketing & Performance Ads',
          ],
          buttonText: 'Our Services',
        },
        {
          type: 'gallery',
          title: 'Selected Work',
          subtitle: 'A curated look at projects we\'re proud of',
          accentColor: 'pink',
          items: [
            { caption: 'Velo — Brand Identity & Campaign', tag: 'Branding' },
            { caption: 'Meridian — E-Commerce Redesign', tag: 'Web Design' },
            { caption: 'Kova — Product Launch Campaign', tag: 'Marketing' },
            { caption: 'Fenix — Mobile App UX', tag: 'UX/UI' },
            { caption: 'Strato — Annual Report', tag: 'Print & Digital' },
            { caption: 'Auris — Social Media System', tag: 'Social' },
          ],
        },
        {
          type: 'container',
          title: 'Meet the Team',
          subtitle: 'Strategists, designers, and storytellers obsessed with your success.',
          accentColor: 'pink',
          columns: 3,
          items: [
            { title: 'Jade Moreau', description: 'Creative Director — 12 years shaping brand narratives for Fortune 500s.', value: '🎨', badge: 'Founding Member' },
            { title: 'Liam Torres', description: 'Head of Strategy — Former McKinsey consultant turned brand architect.', value: '🧠', badge: '' },
            { title: 'Anya Patel', description: 'Lead UX Designer — Previously at Google Design, obsessed with micro-interactions.', value: '✏️', badge: '' },
          ],
        },
        {
          type: 'testimonials',
          title: 'Clients Who Trust Us',
          subtitle: '',
          accentColor: 'pink',
          items: [
            {
              name: 'David Kim',
              role: 'CEO, Velo',
              avatar: '👔',
              text: 'Luminary didn\'t just design our brand—they uncovered what we actually stand for. Sales are up 60% since launch.',
            },
            {
              name: 'Carla Ruiz',
              role: 'CMO, Meridian',
              avatar: '💼',
              text: 'The site redesign increased our conversion rate by 3.2×. The team truly understood our customer journey.',
            },
          ],
        },
        {
          type: 'contact',
          title: 'Let\'s Create Something Remarkable',
          subtitle: 'Tell us about your project and we\'ll respond within one business day.',
          accentColor: 'pink',
          buttonText: 'Start the Conversation',
          fields: ['name', 'email', 'company', 'budget', 'message'],
        },
        {
          type: 'footer',
          logo: 'Luminary',
          tagline: 'Bold ideas. Beautiful execution.',
          accentColor: 'pink',
          links: [
            { label: 'Work', href: '#' },
            { label: 'Services', href: '#' },
            { label: 'Careers', href: '#' },
            { label: 'Privacy', href: '#' },
          ],
          copyright: '© 2025 Luminary Studio Ltd. All rights reserved.',
        },
      ],
      pageMetadata: {
        home: {
          title: 'Luminary Agency — Award-Winning Brand & Digital Studio',
          description:
            'Luminary crafts bold brand identities, immersive web experiences, and performance campaigns for ambitious companies.',
          keywords: 'digital agency, branding, web design, creative studio, UX/UI, marketing',
        },
      },
    },
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // 3. ShopVault Commerce
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: 'shopvault-commerce',
    name: 'ShopVault Commerce',
    category: 'ecommerce',
    description: 'E-commerce landing with product hero, feature grid, gallery & social proof.',
    preview: '🛍️',
    accentColor: 'amber',
    layout: {
      logo: { text: 'ShopVault', alignment: 'left' },
      headerAlignment: 'between',
      cssClasses: 'font-sans bg-white text-gray-900',
      navigation: [
        { id: 'products', label: 'Products', isSystem: false },
        { id: 'collections', label: 'Collections', isSystem: false },
        { id: 'reviews', label: 'Reviews', isSystem: false },
        { id: 'contact', label: 'Contact', isSystem: false },
      ],
      components: [
        {
          type: 'hero',
          title: 'Premium Goods, Delivered to Your Door',
          subtitle:
            'ShopVault curates the world\'s finest home, lifestyle, and tech products—backed by our 30-day happiness guarantee and free worldwide shipping over $75.',
          badgeText: '🛍️ FREE SHIPPING ON ORDERS $75+',
          buttonText: 'Shop Now',
          accentColor: 'amber',
          alignText: 'center',
          paddingY: 'py-20',
        },
        {
          type: 'feature',
          title: 'Why Customers Choose ShopVault',
          subtitle: 'Every promise we make, we keep.',
          accentColor: 'amber',
          elements: [
            { label: '30-Day Returns', value: 'No questions asked. Return anything within 30 days for a full refund.', icon: 'refresh-cw' },
            { label: 'Free Worldwide Shipping', value: 'Orders over $75 ship free to 120+ countries within 5 business days.', icon: 'package' },
            { label: 'Authentic Products', value: 'Every item is verified for authenticity before it reaches your door.', icon: 'shield' },
            { label: '24/7 Support', value: 'Real humans available around the clock via chat, email, or phone.', icon: 'headphones' },
          ],
        },
        {
          type: 'gallery',
          title: 'Best-Selling Collections',
          subtitle: 'Handpicked for quality, design, and lasting value.',
          accentColor: 'amber',
          items: [
            { caption: 'Minimal Home Office Set', tag: 'Home & Office' },
            { caption: 'Premium Leather Carry-On', tag: 'Travel' },
            { caption: 'Artisan Pour-Over Kit', tag: 'Kitchen' },
            { caption: 'Wireless Noise-Cancelling Headphones', tag: 'Tech' },
            { caption: 'Hand-Stitched Wool Blanket', tag: 'Lifestyle' },
            { caption: 'Sustainable Skincare Bundle', tag: 'Beauty' },
          ],
        },
        {
          type: 'testimonials',
          title: 'What Shoppers Are Saying',
          subtitle: '4.9 / 5 stars from over 24,000 verified reviews',
          accentColor: 'amber',
          items: [
            {
              name: 'Emily T.',
              role: 'Verified Buyer',
              avatar: '⭐',
              text: 'Shipping was faster than expected and the quality blew me away. I\'ve already ordered three more times.',
            },
            {
              name: 'James K.',
              role: 'Verified Buyer',
              avatar: '⭐',
              text: 'The return process was genuinely painless. Got my refund in 2 days. Rare for any online store.',
            },
            {
              name: 'Sofia M.',
              role: 'Verified Buyer',
              avatar: '⭐',
              text: 'Gifted the leather bag to my husband—he hasn\'t put it down. Worth every penny.',
            },
          ],
        },
        {
          type: 'contact',
          title: 'Questions? We\'re Here for You.',
          subtitle: 'Our team responds to every message within 2 hours during business hours.',
          accentColor: 'amber',
          buttonText: 'Send a Message',
          fields: ['name', 'email', 'order_number', 'message'],
        },
        {
          type: 'footer',
          logo: 'ShopVault',
          tagline: 'The goods you love, guaranteed.',
          accentColor: 'amber',
          links: [
            { label: 'FAQ', href: '#' },
            { label: 'Shipping', href: '#' },
            { label: 'Returns', href: '#' },
            { label: 'Privacy', href: '#' },
          ],
          copyright: '© 2025 ShopVault Commerce. All rights reserved.',
        },
      ],
      pageMetadata: {
        home: {
          title: 'ShopVault — Premium Products with Free Worldwide Shipping',
          description:
            'Shop ShopVault for curated premium home, lifestyle, and tech products. Free shipping over $75 and 30-day returns.',
          keywords: 'ecommerce, premium products, online shopping, free shipping, lifestyle goods',
        },
      },
    },
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // 4. Prism Portfolio
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: 'prism-portfolio',
    name: 'Prism Portfolio',
    category: 'portfolio',
    description: 'Minimal designer/developer portfolio with work samples, gallery & contact.',
    preview: '🔮',
    accentColor: 'cyan',
    layout: {
      logo: { text: 'Alex Rivera', alignment: 'left' },
      headerAlignment: 'between',
      cssClasses: 'font-mono bg-gray-950 text-white',
      navigation: [
        { id: 'work', label: 'Work', isSystem: false },
        { id: 'about', label: 'About', isSystem: false },
        { id: 'contact', label: 'Contact', isSystem: false },
      ],
      components: [
        {
          type: 'hero',
          title: 'I Design & Build Digital Products',
          subtitle:
            'Hi, I\'m Alex—a product designer and front-end engineer with 8 years of experience turning complex problems into elegant, pixel-perfect interfaces. Currently open to senior roles.',
          badgeText: '🟢 OPEN TO OPPORTUNITIES',
          buttonText: 'View My Work',
          accentColor: 'cyan',
          alignText: 'left',
          paddingY: 'py-24',
        },
        {
          type: 'split_feature',
          title: 'Recent Featured Work',
          subtitle:
            'A selection of projects spanning product design, design systems, and full-stack web development. Each project started with deep user research and ended with measurable outcomes.',
          accentColor: 'cyan',
          imageAlt: 'Design work samples',
          reverse: true,
          bulletPoints: [
            'Redesigned Quanta\'s onboarding → 40% drop in churn',
            'Built Fenix design system — adopted by 12 teams',
            'Shipped ClearFlow mobile app — 4.8⭐ App Store rating',
            'Led accessibility audit for 3 enterprise SaaS products',
          ],
          buttonText: 'All Case Studies',
        },
        {
          type: 'gallery',
          title: 'Work Samples',
          subtitle: 'Hover to explore',
          accentColor: 'cyan',
          items: [
            { caption: 'Quanta — Onboarding Redesign', tag: 'Product Design' },
            { caption: 'Fenix Design System', tag: 'Design Systems' },
            { caption: 'ClearFlow Mobile App', tag: 'Mobile UX' },
            { caption: 'Orbital Dashboard', tag: 'Data Viz' },
            { caption: 'Lux E-Commerce', tag: 'Web Design' },
            { caption: 'Motif Brand Identity', tag: 'Branding' },
          ],
        },
        {
          type: 'feature',
          title: 'Skills & Tools',
          subtitle: 'My core toolkit',
          accentColor: 'cyan',
          elements: [
            { label: 'Figma & FigJam', value: 'Component libraries, auto-layout, prototyping, and collaborative workshops.', icon: 'pen-tool' },
            { label: 'React & Next.js', value: 'Type-safe, accessible component development with end-to-end testing.', icon: 'code' },
            { label: 'User Research', value: 'Interview design, usability testing, journey mapping, and synthesis.', icon: 'search' },
            { label: 'Design Systems', value: 'Scalable token-based systems with Storybook documentation.', icon: 'layers' },
          ],
        },
        {
          type: 'contact',
          title: 'Let\'s Work Together',
          subtitle: 'Have a project in mind? I\'d love to hear about it. I typically respond within 24 hours.',
          accentColor: 'cyan',
          buttonText: 'Send a Message',
          fields: ['name', 'email', 'project_type', 'message'],
        },
        {
          type: 'footer',
          logo: 'Alex Rivera',
          tagline: 'Designing with purpose. Building with precision.',
          accentColor: 'cyan',
          links: [
            { label: 'Dribbble', href: '#' },
            { label: 'GitHub', href: '#' },
            { label: 'LinkedIn', href: '#' },
            { label: 'Resume', href: '#' },
          ],
          copyright: '© 2025 Alex Rivera. All rights reserved.',
        },
      ],
      pageMetadata: {
        home: {
          title: 'Alex Rivera — Product Designer & Front-End Engineer',
          description:
            'Portfolio of Alex Rivera, a product designer and front-end engineer specializing in complex SaaS interfaces, design systems, and user research.',
          keywords: 'product designer, UX designer, front-end developer, portfolio, design systems, React',
        },
      },
    },
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // 5. Apex Corporate
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: 'apex-corporate',
    name: 'Apex Corporate',
    category: 'corporate',
    description: 'Enterprise B2B site with metrics, services, FAQ & professional contact form.',
    preview: '🏛️',
    accentColor: 'cyan',
    layout: {
      logo: { text: 'Apex Group', alignment: 'left' },
      headerAlignment: 'between',
      cssClasses: 'font-sans bg-slate-950 text-white',
      navigation: [
        { id: 'services', label: 'Services', isSystem: false },
        { id: 'about', label: 'About', isSystem: false },
        { id: 'insights', label: 'Insights', isSystem: false },
        { id: 'contact', label: 'Contact', isSystem: false },
      ],
      components: [
        {
          type: 'hero',
          title: 'Strategic Consulting for Enterprise Growth',
          subtitle:
            'Apex Group partners with Fortune 1000 companies to design operational transformations, accelerate market expansion, and build the resilient organizations of tomorrow.',
          badgeText: 'GLOBAL MANAGEMENT CONSULTANCY',
          buttonText: 'Schedule a Consultation',
          accentColor: 'cyan',
          alignText: 'left',
          paddingY: 'py-24',
        },
        {
          type: 'metrics',
          title: 'Delivering Results Across Industries',
          accentColor: 'cyan',
          items: [
            { label: 'Years of Practice', value: '28+' },
            { label: 'Enterprise Clients', value: '340+' },
            { label: 'Countries Active', value: '42' },
            { label: 'Avg. Revenue Lift', value: '31%' },
          ],
        },
        {
          type: 'feature',
          title: 'Our Practice Areas',
          subtitle: 'Integrated expertise across the enterprise lifecycle',
          accentColor: 'cyan',
          elements: [
            { label: 'Strategy & M&A', value: 'Market entry analysis, competitive positioning, post-merger integration.', icon: 'trending-up' },
            { label: 'Operations Excellence', value: 'Lean transformation, supply chain optimization, cost reduction programs.', icon: 'settings' },
            { label: 'Digital Transformation', value: 'Technology adoption, data strategy, AI integration roadmaps.', icon: 'cpu' },
            { label: 'Talent & Organization', value: 'Leadership development, org design, and change management.', icon: 'users' },
          ],
        },
        {
          type: 'container',
          title: 'Industries We Serve',
          subtitle: 'Deep sector expertise, delivered with a global perspective.',
          accentColor: 'cyan',
          columns: 3,
          items: [
            { title: 'Financial Services', description: 'Banking, insurance, asset management, and fintech transformation programs.', value: '🏦', badge: '' },
            { title: 'Healthcare & Life Sciences', description: 'Payer-provider integration, pharma commercialization, and digital health.', value: '⚕️', badge: '' },
            { title: 'Energy & Industrials', description: 'Decarbonization strategy, operational resilience, and capital projects.', value: '⚡', badge: '' },
          ],
        },
        {
          type: 'faq',
          title: 'Frequently Asked Questions',
          subtitle: '',
          accentColor: 'cyan',
          items: [
            {
              question: 'How do you typically structure an engagement?',
              answer: 'Most engagements begin with a 4-week diagnostic phase, followed by a tailored transformation program ranging from 3 to 18 months depending on scope and complexity.',
            },
            {
              question: 'What size organizations do you work with?',
              answer: 'We focus exclusively on mid-market and enterprise clients with annual revenues of $100M and above, across both public and private sectors.',
            },
            {
              question: 'Do you offer implementation support or advisory only?',
              answer: 'We provide both. Our integrated model embeds consultants alongside client teams to ensure recommendations are fully implemented and outcomes are sustained.',
            },
          ],
        },
        {
          type: 'contact',
          title: 'Speak with Our Team',
          subtitle: 'Reach out to discuss how we can accelerate your organization\'s most critical priorities.',
          accentColor: 'cyan',
          buttonText: 'Request a Meeting',
          fields: ['name', 'email', 'company', 'role', 'message'],
        },
        {
          type: 'footer',
          logo: 'Apex Group',
          tagline: 'Strategy. Transformation. Results.',
          accentColor: 'cyan',
          links: [
            { label: 'Insights', href: '#' },
            { label: 'Careers', href: '#' },
            { label: 'Press', href: '#' },
            { label: 'Legal', href: '#' },
          ],
          copyright: '© 2025 Apex Group International LLC. All rights reserved.',
        },
      ],
      pageMetadata: {
        home: {
          title: 'Apex Group — Global Enterprise Management Consultancy',
          description:
            'Apex Group is a global management consultancy delivering strategy, operational transformation, and digital programs to Fortune 1000 companies.',
          keywords: 'management consulting, enterprise strategy, business transformation, B2B consulting, digital transformation',
        },
      },
    },
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // 6. LaunchPad Startup
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: 'launchpad-startup',
    name: 'LaunchPad Startup',
    category: 'startup',
    description: 'Punchy early-stage startup page with metrics, features, testimonials & pricing.',
    preview: '🚀',
    accentColor: 'green',
    layout: {
      logo: { text: 'LaunchPad', alignment: 'center' },
      headerAlignment: 'center',
      cssClasses: 'font-sans bg-black text-white',
      navigation: [
        { id: 'product', label: 'Product', isSystem: false },
        { id: 'pricing', label: 'Pricing', isSystem: false },
        { id: 'blog', label: 'Blog', isSystem: false },
        { id: 'contact', label: 'Contact', isSystem: false },
      ],
      components: [
        {
          type: 'hero',
          title: 'Stop Juggling Tools. Start Moving Fast.',
          subtitle:
            'LaunchPad is the all-in-one workspace for early-stage teams—tasks, docs, roadmaps, and OKRs in one place so you can focus on building, not organizing.',
          badgeText: '🚀 BACKED BY Y COMBINATOR',
          buttonText: 'Get Early Access',
          accentColor: 'green',
          alignText: 'center',
          paddingY: 'py-24',
        },
        {
          type: 'metrics',
          title: 'Traction speaks for itself',
          accentColor: 'green',
          items: [
            { label: 'Teams Onboarded', value: '1,400+' },
            { label: 'Tasks Completed', value: '8.2M' },
            { label: 'NPS Score', value: '72' },
            { label: 'MoM Growth', value: '34%' },
          ],
        },
        {
          type: 'feature',
          title: 'One Workspace. Zero Friction.',
          subtitle: 'Everything a fast-moving team actually needs.',
          accentColor: 'green',
          elements: [
            { label: 'Unified Task Board', value: 'Kanban, list, and table views synced across every team member in real time.', icon: 'layout' },
            { label: 'Living Roadmap', value: 'Drag-and-drop quarterly planning tied directly to your team\'s daily tasks.', icon: 'map' },
            { label: 'OKR Tracking', value: 'Set objectives, track key results, and align every task to company goals.', icon: 'target' },
            { label: 'Docs & Wikis', value: 'Collaborative docs that live alongside your projects—no switching tabs.', icon: 'file-text' },
            { label: 'Native Integrations', value: 'Connects with Slack, GitHub, Figma, Linear, and 40+ more tools.', icon: 'link' },
          ],
        },
        {
          type: 'testimonials',
          title: 'Founders Love LaunchPad',
          subtitle: '',
          accentColor: 'green',
          items: [
            {
              name: 'Theo Walsh',
              role: 'CEO, Capsule',
              avatar: '👨‍💼',
              text: 'We replaced 4 tools with LaunchPad in one afternoon. The team hasn\'t looked back since.',
            },
            {
              name: 'Nina Schulz',
              role: 'Co-Founder, Volta',
              avatar: '👩‍💼',
              text: 'As a solo founder, this is the closest thing to having an operations team. Game-changer.',
            },
            {
              name: 'Ravi Mehta',
              role: 'CTO, Bloom',
              avatar: '👨‍💻',
              text: 'Our sprint velocity jumped 28% in the first month. The roadmap-to-task link is genius.',
            },
          ],
        },
        {
          type: 'container',
          title: 'Simple, Transparent Pricing',
          subtitle: 'No feature gating. No per-seat traps. Just honest pricing.',
          accentColor: 'green',
          columns: 3,
          items: [
            { title: 'Solo', description: 'For founders and freelancers who move fast alone.', value: 'Free', badge: '' },
            { title: 'Team', description: 'Up to 15 seats with full feature access and priority support.', value: '$29 / mo', badge: '🔥 Best Value' },
            { title: 'Scale', description: 'Unlimited seats, SSO, audit logs, and dedicated Slack support.', value: '$99 / mo', badge: '' },
          ],
        },
        {
          type: 'footer',
          logo: 'LaunchPad',
          tagline: 'Built for founders. Loved by teams.',
          accentColor: 'green',
          links: [
            { label: 'Product', href: '#' },
            { label: 'Blog', href: '#' },
            { label: 'Changelog', href: '#' },
            { label: 'Privacy', href: '#' },
          ],
          copyright: '© 2025 LaunchPad Inc. All rights reserved.',
        },
      ],
      pageMetadata: {
        home: {
          title: 'LaunchPad — The All-in-One Workspace for Startups',
          description:
            'LaunchPad combines tasks, docs, roadmaps, and OKRs into one workspace for early-stage teams. Free to start.',
          keywords: 'startup tools, project management, OKRs, roadmap, task management, team collaboration',
        },
      },
    },
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // 7. Artisan Creative
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: 'artisan-creative',
    name: 'Artisan Creative',
    category: 'creative',
    description: 'Immersive artist/studio site with gallery, split feature & testimonials.',
    preview: '🎨',
    accentColor: 'pink',
    layout: {
      logo: { text: 'Artisan', alignment: 'center' },
      headerAlignment: 'center',
      cssClasses: 'font-serif bg-stone-950 text-white',
      navigation: [
        { id: 'gallery', label: 'Gallery', isSystem: false },
        { id: 'commissions', label: 'Commissions', isSystem: false },
        { id: 'about', label: 'About', isSystem: false },
        { id: 'contact', label: 'Contact', isSystem: false },
      ],
      components: [
        {
          type: 'hero',
          title: 'Art That Lives in the Space Between Worlds',
          subtitle:
            'Original paintings, prints, and murals by Elena Voss — an internationally exhibited artist whose work explores the intersection of memory, landscape, and human emotion.',
          badgeText: '🎨 COMMISSIONS NOW OPEN',
          buttonText: 'Explore the Gallery',
          accentColor: 'pink',
          alignText: 'center',
          paddingY: 'py-28',
        },
        {
          type: 'gallery',
          title: 'Selected Works',
          subtitle: '2022 — 2025',
          accentColor: 'pink',
          items: [
            { caption: 'Liminal, Oil on Canvas, 48×72"', tag: 'Original' },
            { caption: 'Estuary Series II, Mixed Media', tag: 'Series' },
            { caption: 'Drift, Acrylic & Resin, 36×36"', tag: 'Original' },
            { caption: 'Cartography of Loss, Ink on Paper', tag: 'Works on Paper' },
            { caption: 'Threshold, Large-Scale Mural', tag: 'Mural' },
            { caption: 'After the Storm, Limited Print', tag: 'Prints' },
          ],
        },
        {
          type: 'split_feature',
          title: 'Custom Commissions',
          subtitle:
            'Elena accepts a limited number of bespoke commissions each quarter. Whether for a private residence, corporate lobby, or personal gift, each commission is a deeply collaborative process resulting in a work that is entirely yours.',
          accentColor: 'pink',
          imageAlt: 'Artist at work in studio',
          reverse: false,
          bulletPoints: [
            'In-depth discovery session to understand your vision',
            'Curated mood board and color consultation',
            'Progress updates at every major milestone',
            'Certificate of authenticity with every original',
          ],
          buttonText: 'Enquire About a Commission',
        },
        {
          type: 'testimonials',
          title: 'Words from Collectors',
          subtitle: '',
          accentColor: 'pink',
          items: [
            {
              name: 'Thomas & Claire H.',
              role: 'Private Collectors, London',
              avatar: '🖼️',
              text: '"Liminal" stops every guest in their tracks. It\'s the most meaningful object in our home. Elena captured something we couldn\'t articulate ourselves.',
            },
            {
              name: 'Mira Osei',
              role: 'Art Director, Culver Hotel Group',
              avatar: '🏨',
              text: 'Elena\'s lobby installation became the defining visual identity of our refurbished property. The response from guests has been extraordinary.',
            },
          ],
        },
        {
          type: 'contact',
          title: 'Get in Touch',
          subtitle: 'For commission enquiries, press requests, or gallery partnerships, reach out directly.',
          accentColor: 'pink',
          buttonText: 'Send Enquiry',
          fields: ['name', 'email', 'enquiry_type', 'message'],
        },
        {
          type: 'footer',
          logo: 'Artisan',
          tagline: 'Original works by Elena Voss.',
          accentColor: 'pink',
          links: [
            { label: 'Gallery', href: '#' },
            { label: 'Prints Shop', href: '#' },
            { label: 'Press', href: '#' },
            { label: 'Instagram', href: '#' },
          ],
          copyright: '© 2025 Elena Voss Studio. All rights reserved.',
        },
      ],
      pageMetadata: {
        home: {
          title: 'Artisan — Original Paintings & Commissions by Elena Voss',
          description:
            'Original oil paintings, mixed media works, and bespoke commissions by internationally exhibited artist Elena Voss. Commissions now open.',
          keywords: 'artist, original paintings, commissions, contemporary art, fine art, murals, prints',
        },
      },
    },
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // 8. Savoria Restaurant
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: 'savoria-restaurant',
    name: 'Savoria Restaurant',
    category: 'restaurant',
    description: 'Restaurant landing with hero, menu split, gallery, metrics & reservation form.',
    preview: '🍽️',
    accentColor: 'amber',
    layout: {
      logo: { text: 'Savoria', alignment: 'center' },
      headerAlignment: 'center',
      cssClasses: 'font-serif bg-stone-900 text-stone-100',
      navigation: [
        { id: 'menu', label: 'Menu', isSystem: false },
        { id: 'gallery', label: 'Gallery', isSystem: false },
        { id: 'about', label: 'Our Story', isSystem: false },
        { id: 'reservations', label: 'Reservations', isSystem: false },
      ],
      components: [
        {
          type: 'hero',
          title: 'Where Every Meal Becomes a Memory',
          subtitle:
            'Savoria is an intimate fine-dining restaurant celebrating the bold flavors of the Mediterranean, crafted with seasonal ingredients from local farms and served in an atmosphere of effortless elegance.',
          badgeText: '🌿 OPEN TUESDAY — SUNDAY FROM 6PM',
          buttonText: 'Reserve a Table',
          accentColor: 'amber',
          alignText: 'center',
          paddingY: 'py-28',
        },
        {
          type: 'split_feature',
          title: 'A Menu Rooted in the Season',
          subtitle:
            'Executive Chef Marco Bellini\'s menu changes with the harvest, honoring the ingredients at their peak. Expect handmade pastas, wood-fire grilled proteins, and desserts that earn their own conversation.',
          accentColor: 'amber',
          imageAlt: 'Chef Marco Bellini plating a dish',
          reverse: false,
          bulletPoints: [
            'Burrata & Heirloom Tomato — aged balsamic, basil oil',
            'Saffron Tagliolini — blue prawn, nduja, bottarga',
            'Lamb Rack — chermoula, freekeh, preserved lemon',
            'Dark Chocolate Fondant — sea salt caramel, crème fraîche',
          ],
          buttonText: 'View Full Menu',
        },
        {
          type: 'gallery',
          title: 'The Savoria Experience',
          subtitle: 'From the kitchen to the table',
          accentColor: 'amber',
          items: [
            { caption: 'The Dining Room', tag: 'Ambience' },
            { caption: 'Chef\'s Tasting Menu', tag: 'Menu' },
            { caption: 'Private Wine Cellar', tag: 'Cellar' },
            { caption: 'The Bar', tag: 'Cocktails' },
            { caption: 'Garden Terrace', tag: 'Outdoor' },
            { caption: 'Seasonal Tasting Menu', tag: 'Events' },
          ],
        },
        {
          type: 'metrics',
          title: 'A Dining Destination',
          accentColor: 'amber',
          items: [
            { label: 'Michelin Stars', value: '2 ⭐' },
            { label: 'Years Established', value: '14' },
            { label: 'Seasonal Menu Changes', value: '4× / Year' },
            { label: 'Guest Satisfaction', value: '98%' },
          ],
        },
        {
          type: 'contact',
          title: 'Make a Reservation',
          subtitle: 'We recommend booking at least one week in advance. For parties of 8 or more, please call us directly.',
          accentColor: 'amber',
          buttonText: 'Confirm Reservation',
          fields: ['name', 'email', 'phone', 'date', 'guests', 'message'],
        },
        {
          type: 'footer',
          logo: 'Savoria',
          tagline: 'Mediterranean Fine Dining · Est. 2011',
          accentColor: 'amber',
          links: [
            { label: 'Menu', href: '#' },
            { label: 'Private Dining', href: '#' },
            { label: 'Gift Cards', href: '#' },
            { label: 'Instagram', href: '#' },
          ],
          copyright: '© 2025 Savoria Restaurant. All rights reserved.',
        },
      ],
      pageMetadata: {
        home: {
          title: 'Savoria — Two Michelin Star Mediterranean Fine Dining',
          description:
            'Savoria is an intimate fine-dining restaurant by Chef Marco Bellini, celebrating seasonal Mediterranean cuisine. Reserve your table today.',
          keywords: 'fine dining, Mediterranean restaurant, Michelin star, seasonal menu, private dining, reservations',
        },
      },
    },
  },
];

export default MARKET_THEMES;
