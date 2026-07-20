"use client";

import React, { useState, useEffect } from "react";
import Canvas3D from "@/components/Canvas3D";
import { renderComponent, FuturisticImage } from "@/lib/templateEngine";
import { GeneratedLayout } from "@/lib/gemini";
import { ZONES_DATA, ZoneDefinition } from "@/lib/zonesData";
import { 
  ShieldAlert, 
  Terminal, 
  Check, 
  X,
  Server, 
  Cpu, 
  Globe, 
  Lock, 
  Briefcase, 
  Smartphone, 
  ChevronRight, 
  LogOut, 
  Compass, 
  CheckCircle2, 
  Minus,
  Plus,
  CreditCard,
  Save,
  Menu,
  Search
} from "lucide-react";
// import initialLayoutData from "@/lib/layout.json"; // Load from seeded file
import { supabase, saveCrmLead, fetchCrmLeads, signInWithGoogle, signInWithEmail, signUpWithEmail, signOut, getSession, getClientProfile, getClientSubscription, getClientInvoices, saveSystemSetting, getSystemSetting } from "@/lib/supabase";
import ClientAreaTab from '@/app/tabs/ClientAreaTab';
import PricePlanTab from '@/app/tabs/PricePlanTab';
import BlogTab      from '@/app/tabs/BlogTab';
import SolutionsTab from '@/app/tabs/SolutionsTab';
import DemoTab      from '@/app/tabs/DemoTab';
import AboutTab     from '@/app/tabs/AboutTab';
import GlobalSearchBar from '@/components/GlobalSearchBar';

const resolveDirectImageUrl = (url: string) => {
  if (!url) return "";
  const driveRegex = /(?:drive\.google\.com\/(?:file\/d\/|open\?id=)|docs\.google\.com\/file\/d\/)([a-zA-Z0-9_-]+)/;
  const driveMatch = url.match(driveRegex);
  if (driveMatch) {
    const fileId = driveMatch[1];
    return `https://drive.google.com/thumbnail?id=${fileId}&sz=w2000`;
  }
  return url;
};

export default function Home({ initialLayoutData }: { initialLayoutData: any }) {
  // Load layout from our saved JSON layout configuration with fallback hydration
  // Iron Law: system tabs ALWAYS use their dedicated React components.
  // These IDs must NEVER be overridden by layout.pages entries.
  const SYSTEM_TAB_IDS = ["demo", "client-area", "blog", "solutions", "pricing", "about"];

  const getHydratedLayout = (rawLayout: any): GeneratedLayout => {
    const pages = { ...(rawLayout.pages || {}) };
    // Wipe system-tab page entries (except solutions and blog, which contain custom configurations)
    SYSTEM_TAB_IDS.forEach((tab) => {
      if (tab !== "solutions" && tab !== "blog") {
        pages[tab] = null;
      }
    });

    // Auto-detect light theme from cssClasses to guarantee variable synchronization
    const isLightTheme = rawLayout.cssClasses?.includes("bg-slate-50") ||
                        rawLayout.cssClasses?.includes("bg-white") ||
                        rawLayout.cssClasses?.includes("bg-slate-100") ||
                        rawLayout.cssClasses?.includes("bg-gray-50") ||
                        rawLayout.cssClasses?.includes("bg-gray-100");
    const theme = isLightTheme ? "light" : (rawLayout.theme || "cyberpunk");

    return {
      ...rawLayout,
      theme,
      logo: rawLayout.logo || { text: "VIGILANT // IT SOLUTION", imageUrl: "", alignment: "left" },
      navigation: rawLayout.navigation || [
        { id: "home", label: "HOME", isSystem: true },
        { id: "solutions", label: "OUR SOLUTIONS", isSystem: true },
        { id: "demo", label: "DEMO", isSystem: true },
        { id: "pricing", label: "PRICE PLAN", isSystem: true },
        { id: "about", label: "ABOUT US", isSystem: true },
        { id: "client-area", label: "CLIENT AREA", isSystem: true }
      ],
      headerAlignment: rawLayout.headerAlignment || "between",
      footerAlignment: rawLayout.footerAlignment || "between",
      pages,
    };
  };

  // Start with the static import (fast initial render), then refresh from the
  // live API endpoint so any saves from the Web Builder are reflected immediately
  // without requiring a dev-server restart.
  const [layout, setLayout] = useState<GeneratedLayout>(() => getHydratedLayout(initialLayoutData));
  const isLight = layout?.theme === 'light';
  const [isSupabaseOnline, setIsSupabaseOnline] = useState(false);

  // Intercept anchor links that point to internal tabs
  useEffect(() => {
    const handleGlobalClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const anchor = target.closest('a');
      if (anchor) {
        const href = anchor.getAttribute('href');
        if (href?.startsWith('#')) {
          const hash = href.replace('#', '');
          const tabs = ["home", "solutions", "demo", "pricing", "blog", "about", "client-area"];
          if (tabs.includes(hash)) {
            e.preventDefault();
            setActiveTab(hash as any);
          }
        }
      }
    };
    document.addEventListener('click', handleGlobalClick);
    return () => document.removeEventListener('click', handleGlobalClick);
  }, []);

  useEffect(() => {
    fetch("/api/layout")
      .then((res) => res.ok ? res.json() : null)
      .then((data) => {
        if (data) setLayout(getHydratedLayout(data));
      })
      .catch(() => { /* silently use static import fallback */ });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Tab Navigation State
  const [activeTab, setActiveTab] = useState<string>("home");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // User Authentication State
  const [authSession, setAuthSession] = useState<{
    isLoggedIn: boolean;
    role: "VISITOR" | "ADMIN" | "CLIENT";
    username: string;
    licenseKey?: string;
    tokens?: number;
    clientId?: string;
    email?: string;
  } | null>(null);

  // Client & Admin Billing states
  const [clientInvoices, setClientInvoices] = useState<any[]>([]);
  const [clientSubscription, setClientSubscription] = useState<any>(null);
  const [adminSubscriptions, setAdminSubscriptions] = useState<any[]>([]);
  const [adminInvoices, setAdminInvoices] = useState<any[]>([]);
  const [adminAnalytics, setAdminAnalytics] = useState<any>({ mrr: 0, arr: 0, churnRate: 0, activeUsers: 0 });
  const [tokenTransactions, setTokenTransactions] = useState<any[]>([]);
  const [adminActiveTab, setAdminActiveTab] = useState<string>("crm");
  const [isRegistering, setIsRegistering] = useState<boolean>(false);
  const [registerName, setRegisterName] = useState<string>("");
  const [registerCompany, setRegisterCompany] = useState<string>("");
  const [registerPhone, setRegisterPhone] = useState<string>("");

  // Demo Terminal Credentials Input
  const [terminalUser, setTerminalUser] = useState("");
  const [terminalPass, setTerminalPass] = useState("");
  const [terminalError, setTerminalError] = useState("");
  const [terminalSuccess, setTerminalSuccess] = useState(false);
  const [manualInvEmail, setManualInvEmail] = useState("");
  const [manualInvAmount, setManualInvAmount] = useState("");
  const [manualInvDesc, setManualInvDesc] = useState("");

  // Dynamic Price Plan Configuration States
  const [priceType, setPriceType] = useState<"cloud" | "local">("cloud");
  const [cloudCycle, setCloudCycle] = useState<"monthly" | "six_months" | "yearly">("monthly");
  const [selectedZones, setSelectedZones] = useState<string[]>(ZONES_DATA.map(z => z.id)); // Select all by default
  const [deviceTerminals, setDeviceTerminals] = useState<number>(0);
  const [deviceScanners, setDeviceScanners] = useState<number>(0);
  const [deviceTablets, setDeviceTablets] = useState<number>(0);
  const [customTokens, setCustomTokens] = useState<number>(0);
  const [checkoutModal, setCheckoutModal] = useState(false);
  const [checkoutName, setCheckoutName] = useState("");
  const [checkoutEmail, setCheckoutEmail] = useState("");
  const [checkoutCompany, setCheckoutCompany] = useState("");
  const [checkoutPhone, setCheckoutPhone] = useState("");
  const [checkoutEmployees, setCheckoutEmployees] = useState("");
  const [checkoutAddress, setCheckoutAddress] = useState("");
  const [stripePub, setStripePub] = useState("");
  const [stripeSecret, setStripeSecret] = useState("");
  const [stripeWebhook, setStripeWebhook] = useState("");
  const [crmLeads, setCrmLeads] = useState<any[]>(() => {
    try { return JSON.parse(localStorage.getItem("miracle_crm_leads") || "[]"); } catch { return []; }
  });

  // ─── Supabase session sync ────────────────────────────────────────────────
  useEffect(() => {
    // Process Stripe checkout success/cancel query params
    const query = new URLSearchParams(window.location.search);
    if (query.get("payment_success") === "true") {
      alert("🎉 Payment Successful!\n\nYour Miracle OS instance and cloud nodes are being provisioned. Your login details and receipt invoice have been dispatched to your email.\n\nPlease check your inbox and sign in to the Client Area.");
      window.history.replaceState({}, document.title, window.location.pathname);
    } else if (query.get("payment_cancelled") === "true") {
      alert("⚠️ Checkout Cancelled.\n\nYour payment transaction was cancelled. If you encountered an issue, feel free to contact our support team.");
      window.history.replaceState({}, document.title, window.location.pathname);
    }

    // Test connection to Supabase and set online flag
    if (supabase) {
      const client = supabase;
      const runTest = async () => {
        try {
          const { error } = await client.from("crm_leads").select("id").limit(1);
          if (error && (error.message.includes("Failed to fetch") || error.message.includes("fetch") || error.message.includes("network"))) {
            setIsSupabaseOnline(false);
          } else {
            setIsSupabaseOnline(true);
          }
        } catch {
          setIsSupabaseOnline(false);
        }
      };
      runTest();
    }

    // Restore session from Supabase on mount
    getSession().then(async (session) => {
      if (session?.user && !authSession) {
        const profile = await getClientProfile(session.user.id);
        if (profile) {
          setIsSupabaseOnline(true);
          const role = profile.role === "admin" ? "ADMIN" : profile.role === "visitor" ? "VISITOR" : "CLIENT";
          setAuthSession({
            isLoggedIn: true,
            role: role as any,
            username: profile.name || profile.email,
            tokens: profile.token_balance || 0,
            clientId: profile.id,
            email: profile.email
          });
          if (profile.role === "admin") {
            const pubKey = await getSystemSetting("NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY");
            const secretKey = await getSystemSetting("STRIPE_SECRET_KEY");
            const webhookSec = await getSystemSetting("STRIPE_WEBHOOK_SECRET");
            if (pubKey) setStripePub(pubKey);
            if (secretKey) setStripeSecret(secretKey);
            if (webhookSec) setStripeWebhook(webhookSec);
          }
        }
      }
    }).catch(() => {
      setIsSupabaseOnline(false);
    });
    // Fetch CRM from Supabase if available
    fetchCrmLeads().then(leads => { if (leads.length > 0) { setIsSupabaseOnline(true); setCrmLeads(leads); } });
    // Listen for OAuth redirect back
    if (supabase) {
      supabase.auth.onAuthStateChange(async (_event, session) => {
        if (session?.user) {
          const profile = await getClientProfile(session.user.id);
          if (profile) {
            const role = profile.role === "admin" ? "ADMIN" : "CLIENT";
            setAuthSession({
              isLoggedIn: true,
              role: role as any,
              username: profile.name || session.user.email || "",
              tokens: profile.token_balance || 0,
              clientId: profile.id,
              email: profile.email
            });
            if (profile.role === "admin") {
              const pubKey = await getSystemSetting("NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY");
              const secretKey = await getSystemSetting("STRIPE_SECRET_KEY");
              const webhookSec = await getSystemSetting("STRIPE_WEBHOOK_SECRET");
              if (pubKey) setStripePub(pubKey);
              if (secretKey) setStripeSecret(secretKey);
              if (webhookSec) setStripeWebhook(webhookSec);
            }
          } else {
            // New Google sign-in — create visitor session
            setAuthSession({ isLoggedIn: true, role: "VISITOR", username: session.user.user_metadata?.full_name || session.user.email || "Google User", tokens: 0 });
          }
          setActiveTab("client-area");
        }
      });
    }
  }, []);

  // Client Area Diagnostic Metrics (Simulated Live Fluctuations)
  const [clientCpu, setClientCpu] = useState(42);
  const [clientRam, setClientRam] = useState(58.3);
  const [clientPing, setClientPing] = useState(15);
  const [clientTickets, setClientTickets] = useState<Array<{ id: string | number; subject: string; priority: string; status: string; date?: string; created_at?: string }>>([
    { id: 101, subject: "Need custom F&B recipe adjustments on Z-29", priority: "Medium", status: "In-Progress", date: "2026-06-05" },
    { id: 102, subject: "AC failing in Villa 05 - Grid strobe check", priority: "High", status: "Resolved", date: "2026-06-06" }
  ]);
  const [clientFeatures, setClientFeatures] = useState<Array<{ id: number; request: string; tokenCost: number; status: string }>>([]);
  const [featureRequestText, setFeatureRequestText] = useState("");
  const [ticketSubject, setTicketSubject] = useState("");
  const [ticketPriority, setTicketPriority] = useState("Medium");
  const [ticketDesc, setTicketDesc] = useState("");

  // Selected Zone Details (Solutions Tab Drawer)
  const [selectedZoneDetail, setSelectedZoneDetail] = useState<ZoneDefinition | null>(null);

  // Selected Blog ID (Blog Reader tab)
  const [selectedBlogId, setSelectedBlogId] = useState<string>("");

  // Cookie Consent Banner States
  const [showConsentBanner, setShowConsentBanner] = useState(false);

  useEffect(() => {
    if (layout.analyticsSettings?.consentModeEnabled) {
      const saved = localStorage.getItem("miracle_consent_mode");
      if (!saved) {
        setShowConsentBanner(true);
      }
    }
  }, [layout.analyticsSettings]);

  const handleAcceptAllConsent = () => {
    localStorage.setItem("miracle_consent_mode", "granted");
    setShowConsentBanner(false);
    if (typeof window !== "undefined" && (window as any).gtag) {
      (window as any).gtag("consent", "update", {
        ad_storage: "granted",
        analytics_storage: "granted",
        ad_user_data: "granted",
        ad_personalization: "granted",
      });
    }
  };

  const handleDeclineConsent = () => {
    localStorage.setItem("miracle_consent_mode", "denied");
    setShowConsentBanner(false);
  };

  // Google Analytics & GTM Injection with EEA Consent Mode v2 support
  useEffect(() => {
    const googleTagId = layout.analyticsSettings?.googleTagId;
    if (!googleTagId) return;

    if (typeof window !== "undefined" && !(window as any).gtag) {
      const dataLayer = ((window as any).dataLayer = (window as any).dataLayer || []);
      (window as any).gtag = function () {
        dataLayer.push(arguments);
      };
      (window as any).gtag("js", new Date());
      
      const consentState = localStorage.getItem("miracle_consent_mode");
      if (layout.analyticsSettings?.consentModeEnabled && !consentState) {
        (window as any).gtag("consent", "default", {
          ad_storage: "denied",
          analytics_storage: "denied",
          ad_user_data: "denied",
          ad_personalization: "denied",
        });
      } else if (consentState === "granted") {
        (window as any).gtag("consent", "default", {
          ad_storage: "granted",
          analytics_storage: "granted",
          ad_user_data: "granted",
          ad_personalization: "granted",
        });
      }
      
      (window as any).gtag("config", googleTagId);

      const script = document.createElement("script");
      script.src = `https://www.googletagmanager.com/gtag/js?id=${googleTagId}`;
      script.async = true;
      document.head.appendChild(script);
    }
  }, [layout.analyticsSettings]);

  // Filter category for Solutions tab
  const [solutionsCategory, setSolutionsCategory] = useState<string>("all");

  // Mobile navigation states
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);

  // Load auth session from localStorage on mount
  useEffect(() => {
    const savedAuth = localStorage.getItem("miracle_auth_session");
    if (savedAuth) {
      try {
        setAuthSession(JSON.parse(savedAuth));
      } catch (e) {
        console.error("Failed to parse saved auth session:", e);
      }
    }
  }, []);

  useEffect(() => {
    const handleShowZone = (e: Event) => {
      const zoneCode = (e as CustomEvent).detail;
      const zone = ZONES_DATA.find(z => z.code === zoneCode);
      if (zone) {
        setSelectedZoneDetail(zone);
      }
    };
    const handleNavigate = (e: Event) => {
      const pageId = (e as CustomEvent).detail;
      setActiveTab(pageId);
    };
    window.addEventListener("miracle-show-zone", handleShowZone);
    window.addEventListener("miracle-navigate", handleNavigate);
    return () => {
      window.removeEventListener("miracle-show-zone", handleShowZone);
      window.removeEventListener("miracle-navigate", handleNavigate);
    };
  }, []);

  // Security event listeners: active unconditionally on live production site
  useEffect(() => {
    // 1. Prevent context menu (blocks right-click save image)
    const handleContextMenu = (e: MouseEvent) => {
      e.preventDefault();
    };

    // 2. Prevent dragging images
    const handleDragStart = (e: DragEvent) => {
      if ((e.target as HTMLElement).tagName === "IMG") {
        e.preventDefault();
      }
    };

    // 3. Prevent copy event
    const handleCopy = (e: ClipboardEvent) => {
      e.preventDefault();
      if (e.clipboardData) {
        e.clipboardData.setData("text/plain", "Security Alert: Copying content is disabled on this secure portal.");
      }
    };

    // 4. Intercept keypresses: PrintScreen, devtools, print, save, view-source
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "PrintScreen" || e.keyCode === 44) {
        e.preventDefault();
        navigator.clipboard.writeText("Security Alert: Screenshots are disabled on this secure corporate portal.").catch(() => {});
        alert("Security System: Screenshots are not allowed on this secure portal.");
      }

      if ((e.ctrlKey || e.metaKey) && e.key === "p") {
        e.preventDefault();
        alert("Security System: Printing is disabled on this secure portal.");
      }

      if ((e.ctrlKey || e.metaKey) && e.key === "s") {
        e.preventDefault();
      }

      if ((e.ctrlKey || e.metaKey) && e.key === "u") {
        e.preventDefault();
      }

      if (e.key === "F12") {
        e.preventDefault();
      }

      if ((e.ctrlKey || e.metaKey) && e.shiftKey && (e.key === "I" || e.key === "i" || e.key === "J" || e.key === "j" || e.key === "C" || e.key === "c")) {
        e.preventDefault();
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      if (e.key === "PrintScreen" || e.keyCode === 44) {
        navigator.clipboard.writeText("Security Alert: Screenshots are disabled on this secure corporate portal.").catch(() => {});
      }
    };

    window.addEventListener("contextmenu", handleContextMenu);
    window.addEventListener("dragstart", handleDragStart);
    window.addEventListener("copy", handleCopy);
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);

    return () => {
      window.removeEventListener("contextmenu", handleContextMenu);
      window.removeEventListener("dragstart", handleDragStart);
      window.removeEventListener("copy", handleCopy);
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
    };
  }, []);

  // Client Area metrics fluctuations
  useEffect(() => {
    if (activeTab !== "client-area") return;
    const interval = setInterval(() => {
      setClientCpu((prev) => {
        const change = Math.floor(Math.random() * 9) - 4;
        return Math.min(Math.max(prev + change, 20), 80);
      });
      setClientRam((prev) => {
        const change = parseFloat((Math.random() * 0.4 - 0.2).toFixed(1));
        return Math.min(Math.max(prev + change, 55), 72);
      });
      setClientPing((prev) => {
        const change = Math.floor(Math.random() * 3) - 1;
        return Math.min(Math.max(prev + change, 10), 28);
      });
    }, 3000);

    return () => clearInterval(interval);
  }, [activeTab]);

  // Load dashboard data reactively
  useEffect(() => {
    if (!authSession || !authSession.isLoggedIn) {
      setClientInvoices([]);
      setClientSubscription(null);
      setAdminSubscriptions([]);
      setAdminInvoices([]);
      setAdminAnalytics({ mrr: 0, arr: 0, churnRate: 0, activeUsers: 0 });
      setTokenTransactions([]);
      return;
    }

    const loadDashboardData = async () => {
      // 1. Check local offline developer bypass first to prevent network exceptions
      if (!isSupabaseOnline && authSession?.email === "smartcrusher909@gmail.com") {
        setClientSubscription({
          plan: "Miracle POS + HMS Enterprise Bundle",
          billing_cycle: "Yearly (Renewable)",
          zones: 5,
          price: 1500,
          status: "active",
          next_billing: "2027-07-03"
        } as any);

        setClientInvoices([
          {
            id: "inv-pos-001",
            description: "Miracle POS Enterprise Node setup + Perpetual License key Handover",
            amount: 1500,
            status: "paid",
            created_at: "2026-07-03T12:00:00Z"
          },
          {
            id: "inv-hms-002",
            description: "Miracle HMS Cloud Node setup + Room management module validation",
            amount: 900,
            status: "paid",
            created_at: "2026-07-02T12:00:00Z"
          }
        ] as any);

        setClientTickets([
          {
            id: "tick-001",
            subject: "Initial setup verification on POS client end",
            priority: "Low",
            status: "Resolved",
            created_at: "2026-07-03T01:00:00Z"
          }
        ] as any);
        return;
      }

      try {
        const session = await getSession();
        if (session?.user) {
          const profile = await getClientProfile(session.user.id);
          if (profile && profile.id) {
            // Update token balance / clientId / email on authSession
            setAuthSession((prev) => {
              if (!prev) return null;
              return {
                ...prev,
                tokens: profile.token_balance || 0,
                clientId: profile.id,
                email: profile.email
              };
            });

            // 1. Client Subscriptions
            const sub = await getClientSubscription(profile.id);
            setClientSubscription(sub);

            // 2. Client Invoices
            const invoices = await getClientInvoices(profile.id);
            setClientInvoices(invoices);

            // 3. Client Tokens Balance & Transactions
            const tokenRes = await fetch(`/api/tokens/balance?clientId=${profile.id}`);
            if (tokenRes.ok) {
              const tokenData = await tokenRes.json();
              setTokenTransactions(tokenData.history || []);
            }

            // 4. Client SLA Support Tickets
            const ticketRes = await fetch(`/api/tickets?clientId=${profile.id}`);
            if (ticketRes.ok) {
              const ticketData = await ticketRes.json();
              setClientTickets(ticketData.tickets || []);
            }
          }
        }

        // Load Admin Ledger & Analytics if Role is ADMIN
        if (authSession.role === "ADMIN") {
          const res = await fetch("/api/admin");
          if (res.ok) {
            const data = await res.json();
            setAdminSubscriptions(data.subscriptions || []);
            setAdminInvoices(data.invoices || []);
            setCrmLeads(data.leads || []);
            setAdminAnalytics(data.analytics || { mrr: 0, arr: 0, churnRate: 0, activeUsers: 0 });
          }
        }
      } catch (err) {
        console.error("Failed to load dashboard data:", err);
      }
    };

    loadDashboardData();
  }, [authSession?.isLoggedIn, authSession?.role, authSession?.email, isSupabaseOnline]);

  // Log in user — Supabase Auth with local fallback when Supabase is not configured
  const handleTerminalLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setTerminalError("");
    setTerminalSuccess(false);

    if (!terminalUser || !terminalPass) {
      setTerminalError("Email and Access Code are required.");
      return;
    }

    // ── LOCAL ADMIN BYPASS (unconditional bypass for admin convenience) ──
    if (
      (terminalUser.toLowerCase() === "admin@vigilantitsolution.com" ||
       terminalUser.toLowerCase() === "smartcrusher909@gmail.com") &&
      terminalPass === "Admin@2026!Vigilant"
    ) {
      const session = {
        isLoggedIn: true,
        role: "ADMIN" as const,
        username: "Vigilant Admin",
        tokens: 999,
        email: terminalUser,
        clientId: "local-admin",
      };
      setAuthSession(session);
      localStorage.setItem("miracle_auth_session", JSON.stringify(session));
      setTerminalSuccess(true);
      setTimeout(() => { setActiveTab("client-area"); setTerminalSuccess(false); }, 1200);
      return;
    }

    // ── LOCAL FALLBACK (works without Supabase) ──────────────────────────
    if (!supabase || !isSupabaseOnline) {
      if (terminalUser.includes("@") && terminalPass.length >= 6) {
        const session = {
          isLoggedIn: true,
          role: "CLIENT" as const,
          username: terminalUser.split("@")[0],
          tokens: 50,
          email: terminalUser,
          clientId: `local-${Date.now()}`,
        };
        setAuthSession(session);
        localStorage.setItem("miracle_auth_session", JSON.stringify(session));
        setTerminalSuccess(true);
        setTimeout(() => { setActiveTab("client-area"); setTerminalSuccess(false); }, 1200);
        return;
      }
      setTerminalError("HANDSHAKE REFUSED: Use valid email and password (min 6 chars).");
      return;
    }

    // ── SUPABASE AUTH ────────────────────────────────────────────────────
    try {
      const { error, user } = await signInWithEmail(terminalUser, terminalPass);
      if (error) {
        setTerminalError(`HANDSHAKE REFUSED: ${error.toUpperCase()}`);
        return;
      }
      if (user) {
        let profile = await getClientProfile(user.id);
        if (!profile) {
          // If the profile query fails in Supabase (e.g. due to broken RLS recursion policies),
          // fall back to a constructed session so the user can access the dashboard.
          console.warn("[Auth Fallback] Supabase profile query failed, using metadata fallback.");
          const role = user.email === "admin@vigilantitsolution.com" ? "ADMIN" : "CLIENT";
          profile = {
            id: `fb-${user.id}`,
            auth_id: user.id,
            email: user.email || terminalUser,
            name: user.user_metadata?.name || user.email?.split("@")[0] || "Client Node",
            company: user.user_metadata?.company || "Vigilant Partner",
            phone: user.user_metadata?.phone || "N/A",
            role: role.toLowerCase() as any,
            token_balance: 50
          };
        }

        const role = profile.role === "admin" ? "ADMIN" : profile.role === "visitor" ? "VISITOR" : "CLIENT";
        const session = {
          isLoggedIn: true,
          role: role as any,
          username: profile.name || profile.email || user.email || "Client Node",
          tokens: profile.token_balance || 0,
          clientId: profile.id,
          email: profile.email
        };
        setAuthSession(session);
        localStorage.setItem("miracle_auth_session", JSON.stringify(session));
        setTerminalSuccess(true);
        setTimeout(() => { setActiveTab("client-area"); setTerminalSuccess(false); }, 1200);
      }
    } catch (err: any) {
      setTerminalError(`HANDSHAKE REFUSED: ${err.message.toUpperCase()}`);
    }
  };

  const handleGoogleSignInMock = async () => {
    if (!supabase || !isSupabaseOnline) {
      // Mock Google Login for development convenience when Supabase is not connected
      const session = {
        isLoggedIn: true,
        role: "CLIENT" as const,
        username: "smartcrusher909",
        tokens: 50,
        email: "smartcrusher909@gmail.com",
        clientId: "local-mock-google-client",
      };
      setAuthSession(session);
      localStorage.setItem("miracle_auth_session", JSON.stringify(session));
      setTerminalSuccess(true);
      setTimeout(() => { setActiveTab("client-area"); setTerminalSuccess(false); }, 1200);
      return { error: null };
    }
    return signInWithGoogle();
  };

  // Register user trial account — Supabase with local fallback
  const handleTerminalRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setTerminalError("");
    setTerminalSuccess(false);

    if (!registerName || !registerCompany || !registerPhone || !terminalUser || !terminalPass) {
      setTerminalError("All fields are required to create your account.");
      return;
    }
    if (!terminalUser.includes("@")) {
      setTerminalError("Please enter a valid email address.");
      return;
    }
    if (terminalPass.length < 6) {
      setTerminalError("Password must be at least 6 characters.");
      return;
    }

    // ── LOCAL FALLBACK (works without Supabase) ──────────────────────────
    if (!supabase || !isSupabaseOnline) {
      const session = {
        isLoggedIn: true,
        role: "CLIENT" as const,
        username: registerName,
        tokens: 50,
        email: terminalUser,
        clientId: `local-${Date.now()}`,
      };
      // Save to CRM ledger locally
      const record = {
        id: `CRM-${Date.now()}`,
        name: registerName,
        company: registerCompany,
        email: terminalUser,
        phone: registerPhone,
        employees: "N/A",
        address: "N/A",
        plan: "Trial Account",
        zones: 0,
        price: 0,
        date: new Date().toISOString().split("T")[0],
        status: "Trial",
      };
      const existing = (() => { try { return JSON.parse(localStorage.getItem("miracle_crm_leads") || "[]"); } catch { return []; } })();
      localStorage.setItem("miracle_crm_leads", JSON.stringify([record, ...existing]));
      setAuthSession(session);
      localStorage.setItem("miracle_auth_session", JSON.stringify(session));
      setTerminalSuccess(true);
      setTimeout(() => {
        setActiveTab("client-area");
        setTerminalSuccess(false);
        setIsRegistering(false);
      }, 1400);
      return;
    }

    // ── SUPABASE AUTH ────────────────────────────────────────────────────
    try {
      const { error, user } = await signUpWithEmail(terminalUser, terminalPass, {
        name: registerName,
        company: registerCompany,
        phone: registerPhone,
      });

      if (error) {
        setTerminalError(`REGISTRATION FAILED: ${error.toUpperCase()}`);
        return;
      }

      if (user) {
        if (supabase) {
          await supabase.from("clients").insert([{
            auth_id: user.id,
            email: terminalUser,
            name: registerName,
            company: registerCompany,
            phone: registerPhone,
            role: "client",
            token_balance: 50,
          }]);
        }
        setTerminalSuccess(true);
        setTimeout(() => {
          alert("🎉 Account Created!\n\nCheck your email to verify, then log in.");
          setIsRegistering(false);
          setTerminalSuccess(false);
        }, 1000);
      }
    } catch (err: any) {
      setTerminalError(`REGISTRATION FAILED: ${err.message.toUpperCase()}`);
    }
  };

  // Handle user logout
  const handleLogout = async () => {
    try {
      await signOut();
    } catch (err) {
      console.warn("Local signOut warning:", err);
    }
    setAuthSession(null);
    localStorage.removeItem("miracle_auth_session");
    setActiveTab("home");
  };

  // Pricing Plan Calculations
  const calculatePrice = () => {
    // Read custom prices: layout.zoneOverrides[id] > zonesData default
    const overrides = (layout as any).zoneOverrides || {};
    const pricingComp = (layout.pages?.pricing as any[])?.[0] as any;
    const compCloudDefault = Number(pricingComp?.cloudZonePrice ?? 25);
    const terminalPx = Number(pricingComp?.terminalPrice ?? 450);
    const scannerPx  = Number(pricingComp?.scannerPrice  ?? 300);
    const tabletPx   = Number(pricingComp?.tabletPrice   ?? 150);
    const tokenPx    = Number(pricingComp?.tokenPrice    ?? 500);

    // Sum individual zone cloud prices (override > zonesData.cloudPrice > compDefault)
    const monthlyCloudBase = selectedZones.reduce((sum, id) => {
      const zone = ZONES_DATA.find(z => z.id === id);
      const price = overrides[id]?.cloudPrice ?? zone?.cloudPrice ?? compCloudDefault;
      return sum + price;
    }, 0);

    if (priceType === "cloud") {
      let months = 1;
      let discount = 1.0;
      if (cloudCycle === "six_months") { discount = 0.85; months = 6; }
      else if (cloudCycle === "yearly")  { discount = 0.70; months = 12; }
      return Math.round(monthlyCloudBase * discount * months) + (customTokens * tokenPx);
    } else {
      // Industry standard: On-premises = Yearly cloud total × 1.40
      const yearlyCloud = Math.round(monthlyCloudBase * 0.70 * 12);
      const localTotal  = Math.round(yearlyCloud * 1.40);
      const hardwareCost = (deviceTerminals * terminalPx) + (deviceScanners * scannerPx) + (deviceTablets * tabletPx);
      return localTotal + hardwareCost + (customTokens * tokenPx);
    }
  };

  // Handle purchase query — sends WhatsApp + saves to CRM ledger
  const handleCheckoutSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!checkoutName || !checkoutCompany || !checkoutPhone || !checkoutEmail) {
      alert("Please fill in all required fields.");
      return;
    }

    const totalPrice = calculatePrice();
    const record = {
      id: `CRM-${Date.now()}`,
      name: checkoutName,
      company: checkoutCompany,
      email: checkoutEmail,
      phone: checkoutPhone,
      employees: checkoutEmployees || "N/A",
      address: checkoutAddress || "N/A",
      plan: priceType === "cloud" ? `Cloud (${cloudCycle})` : "Local Install",
      zones: selectedZones.length,
      price: totalPrice,
      date: new Date().toISOString().split("T")[0],
      status: "New Lead",
    };

    // Save to Supabase (primary) + localStorage (fallback)
    const { error: dbErr } = await saveCrmLead({
      name: record.name, company: record.company, phone: record.phone,
      employees: record.employees, address: record.address,
      plan: record.plan, zones: record.zones, price: record.price, status: record.status
    });
    if (dbErr) console.warn("Supabase save failed, using localStorage:", dbErr);

    // Notify admin of new lead via email
    try {
      await fetch("/api/email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          trigger: "lead",
          lead: record,
        }),
      });
    } catch (e) {
      console.warn("Failed to send admin lead notification email:", e);
    }
    const existing = (() => { try { return JSON.parse(localStorage.getItem("miracle_crm_leads") || "[]"); } catch { return []; } })();
    const updated = [record, ...existing];
    localStorage.setItem("miracle_crm_leads", JSON.stringify(updated));
    // Refresh from Supabase if connected, else use local
    const fresh = await fetchCrmLeads();
    setCrmLeads(fresh.length > 0 ? fresh : updated);

    // Build & open WhatsApp message in new tab/window
    const waMsg = encodeURIComponent(
      `⚡ NEW PURCHASE QUERY ⚡ MIRACLE OS\n\n` +
      `👤 Name: ${checkoutName}\n` +
      `📧 Email: ${checkoutEmail}\n` +
      `🏢 Company: ${checkoutCompany}\n` +
      `📞 Phone: ${checkoutPhone}\n` +
      `👥 Employees: ${checkoutEmployees || "Not specified"}\n` +
      `📍 Address: ${checkoutAddress || "Not specified"}\n\n` +
      `📊 Plan: ${priceType === "cloud" ? `Cloud (${cloudCycle})` : "Local Install"}\n` +
      `🌐 Zones Selected: ${selectedZones.length}\n` +
      `💸 Estimated Price: $${totalPrice.toLocaleString()} USD\n\n` +
      `Please follow up at your earliest convenience.`
    );
    try {
      window.open(`https://wa.me/8801711477509?text=${waMsg}`, "_blank");
    } catch (waErr) {
      console.warn("Popup blocked, WhatsApp link could not be opened automatically.");
    }

    // Attempt Stripe checkout redirect
    try {
      const checkoutRes = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          plan: priceType === "cloud" ? "Cloud" : "Local Install",
          billingCycle: priceType === "cloud" ? (cloudCycle === "yearly" ? "Yearly" : cloudCycle === "six_months" ? "Six Months" : "Monthly") : "On-Premises",
          price: totalPrice,
          zonesCount: selectedZones.length,
          selectedZonesList: selectedZones,
          clientEmail: checkoutEmail,
          name: checkoutName,
          company: checkoutCompany,
          phone: checkoutPhone,
          employees: checkoutEmployees || "",
          address: checkoutAddress || "",
        }),
      });

      const checkoutData = await checkoutRes.json();

      if (checkoutRes.ok && checkoutData.url) {
        // Redirect client to Stripe Checkout page
        window.location.href = checkoutData.url;
        return;
      } else {
        throw new Error(checkoutData.error || "Failed to create Stripe checkout session.");
      }
    } catch (checkoutErr: any) {
      console.warn("Stripe Checkout failed, using manual fallback:", checkoutErr.message);
      
      // Clear forms
      setCheckoutModal(false);
      setCheckoutName(""); setCheckoutEmail(""); setCheckoutCompany(""); setCheckoutPhone("");
      setCheckoutEmployees(""); setCheckoutAddress("");
      
      alert(`⚠️ Stripe Checkout unavailable. Fallback to manual setup initiated.\n\nYour query has been sent to WhatsApp and logged in our CRM. We will follow up to configure your payment gateway manually.`);

      // Auto-generate license key and log in user as CLIENT for visual trial mode
      const clientLicense = `MIRC-${Math.random().toString(36).substring(2, 6).toUpperCase()}-${Math.random().toString(36).substring(2, 6).toUpperCase()}-${Math.random().toString(36).substring(2, 6).toUpperCase()}`;
      const session = {
        isLoggedIn: true,
        role: "CLIENT" as const,
        username: checkoutName,
        licenseKey: clientLicense,
        tokens: customTokens,
        email: checkoutEmail,
        clientId: record.id
      };
      setAuthSession(session);
      localStorage.setItem("miracle_auth_session", JSON.stringify(session));
      setCheckoutModal(false);
      setActiveTab("client-area");
    }
  };

  // Client Area ticket submission
  const handleTicketSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!ticketSubject || !ticketDesc || !authSession) return;

    try {
      const session = await getSession();
      let clientId = authSession.clientId;
      if (session?.user && !clientId) {
        const profile = await getClientProfile(session.user.id);
        if (profile) clientId = profile.id;
      }

      if (!clientId) {
        alert("Client profile not found. Please log in to submit tickets.");
        return;
      }

      const res = await fetch("/api/tickets", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          clientId,
          subject: ticketSubject,
          description: ticketDesc,
          priority: ticketPriority,
        }),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        setClientTickets((prev) => [data.ticket, ...prev]);
        setTicketSubject("");
        setTicketDesc("");
        alert("Support Ticket submitted successfully under SLA coverage.");
      } else {
        alert(`Failed to submit ticket: ${data.error}`);
      }
    } catch (err: any) {
      alert(`Error submitting ticket: ${err.message}`);
    }
  };

  // Client Area token request submission
  const handleFeatureRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!featureRequestText || !authSession) return;

    try {
      const session = await getSession();
      let clientId = authSession.clientId;
      if (session?.user && !clientId) {
        const profile = await getClientProfile(session.user.id);
        if (profile) clientId = profile.id;
      }

      if (!clientId) {
        alert("Client profile not found. Please log in to submit requests.");
        return;
      }

      const tokenBalance = authSession.tokens || 0;
      if (tokenBalance < 1) {
        alert("INSUFFICIENT CUSTOM TOKENS. Purchase tokens in the Price Plan tab or the Client Portal.");
        return;
      }

      const res = await fetch("/api/tokens/spend", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          clientId,
          amount: 1,
          description: `Custom Dev Request: ${featureRequestText.substring(0, 80)}`,
        }),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        // Update local authSession tokens
        setAuthSession((prev: any) => prev ? { ...prev, tokens: data.balance } : null);

        const newRequest = {
          id: Math.floor(Math.random() * 9000) + 1000,
          request: featureRequestText,
          tokenCost: 1,
          status: "Queueing AGI compiler..."
        };
        setClientFeatures((prev) => [newRequest, ...prev]);
        setFeatureRequestText("");

        // Reload token transactions list
        const tokenRes = await fetch(`/api/tokens/balance?clientId=${clientId}`);
        if (tokenRes.ok) {
          const tokenData = await tokenRes.json();
          setTokenTransactions(tokenData.history || []);
        }

        alert("Token redeemed. Dev ticket queued with our team.");
      } else {
        alert(`Failed to redeem token: ${data.error}`);
      }
    } catch (err: any) {
      alert(`Error redeeming token: ${err.message}`);
    }
  };

  // Preset package selection helpers in pricing tab
  const selectPricePreset = (preset: "all" | "basic" | "none") => {
    if (preset === "all") {
      setSelectedZones(ZONES_DATA.map(z => z.id));
    } else if (preset === "none") {
      setSelectedZones([]);
    } else if (preset === "basic") {
      // Basic CRM, POS, Accounts, Inventory, Tickets
      const basicIds = ZONES_DATA.filter(z => 
        ["Z-06", "Z-07", "Z-08", "Z-11", "Z-12", "Z-16"].includes(z.code)
      ).map(z => z.id);
      setSelectedZones(basicIds);
    }
  };

  // Render Blog Reader view
  // Aggregated state object passed to extracted tab components
  // Kernel state object — passed to all tab components
  const appState = {
    // Layout
    layout, isLight,
    // Auth
    authSession, setActiveTab,
    // Demo/Auth tab
    terminalUser, setTerminalUser, terminalPass, setTerminalPass,
    terminalError, setTerminalError, terminalSuccess, setTerminalSuccess,
    isRegistering, setIsRegistering,
    registerName, setRegisterName, registerCompany, setRegisterCompany,
    registerPhone, setRegisterPhone,
    handleTerminalLogin, handleTerminalRegister,
    // Solutions tab
    solutionsCategory, setSolutionsCategory,
    selectedZoneDetail, setSelectedZoneDetail,
    // Blog tab
    selectedBlogId, setSelectedBlogId,
    // Client area tab
    clientInvoices, clientSubscription,
    adminSubscriptions, setAdminSubscriptions, adminInvoices, setAdminInvoices, adminAnalytics, setAdminAnalytics, tokenTransactions,
    adminActiveTab, setAdminActiveTab,
    manualInvEmail, setManualInvEmail, manualInvAmount, setManualInvAmount,
    manualInvDesc, setManualInvDesc,
    stripePub, setStripePub, stripeSecret, setStripeSecret,
    stripeWebhook, setStripeWebhook,
    crmLeads, setCrmLeads, clientCpu, clientRam, clientPing,
    clientTickets, setClientTickets, clientFeatures, setClientFeatures,
    featureRequestText, setFeatureRequestText,
    ticketSubject, setTicketSubject, ticketPriority, setTicketPriority,
    ticketDesc, setTicketDesc,
    signOut, saveSystemSetting, saveCrmLead, signInWithGoogle: handleGoogleSignInMock, handleLogout, handleTicketSubmit, handleFeatureRequest,
    // Price plan tab
    priceType, setPriceType, cloudCycle, setCloudCycle,
    selectedZones, setSelectedZones, deviceTerminals, setDeviceTerminals,
    deviceScanners, setDeviceScanners, deviceTablets, setDeviceTablets,
    customTokens, setCustomTokens, checkoutModal, setCheckoutModal,
    checkoutName, setCheckoutName, checkoutEmail, setCheckoutEmail,
    checkoutCompany, setCheckoutCompany, checkoutPhone, setCheckoutPhone,
    checkoutEmployees, setCheckoutEmployees, checkoutAddress, setCheckoutAddress,
    calculatePrice, ZONES_DATA,
  };

  const renderBlog        = () => <BlogTab        {...appState} />;
  const renderSolutions   = () => <SolutionsTab   {...appState} />;
  const renderDemo        = () => <DemoTab />;  // Demo has no props needed
  const renderPricePlan   = () => <PricePlanTab   {...appState} />;
  const renderAboutUs     = () => <AboutTab       {...appState} />;
  const renderClientArea  = () => <ClientAreaTab  {...appState} />;

  const renderClassyLogoText = (text: string, isMobile = false) => {
    if (!text) return null;
    const isLightVal = layout?.theme === 'light';
    const textSizeClass = isMobile ? "text-[11px]" : "text-sm";
    const letterSpacing = isMobile ? "tracking-[0.16em]" : "tracking-[0.22em]";
    if (text.includes("//")) {
      const parts = text.split("//");
      const leftText = parts[0].trim();
      const rightText = parts[1].trim();
      const finalRightText = isMobile && (leftText + " " + rightText).length > 20 ? "IT" : rightText;
      return (
        <span className={`font-orbitron tracking-widest ${textSizeClass} flex items-center gap-1.5 uppercase select-none animate-pulse`}>
          <span 
            className={`font-black ${isLightVal ? "text-cyan-600" : "text-cyan-400"}`} 
            style={{ 
              filter: isLightVal ? 'drop-shadow(0 0 4px rgba(8,145,178,0.3))' : 'drop-shadow(0 0 10px rgba(34,211,238,0.8))'
            }}
          >
            {leftText}
          </span>
          <span className="text-gray-400 font-light opacity-50">//</span>
          <span 
            className={`font-light ${isLightVal ? "text-rose-700" : "text-rose-500"}`} 
            style={{ 
              letterSpacing,
              filter: isLightVal ? 'drop-shadow(0 0 4px rgba(190,18,60,0.3))' : 'drop-shadow(0 0 10px rgba(244,63,94,0.8))'
            }}
          >
            {finalRightText}
          </span>
        </span>
      );
    }
    return (
      <span 
        className={`font-orbitron font-extrabold tracking-widest ${textSizeClass} animate-pulse ${isLightVal ? "text-cyan-600" : "text-cyan-400"}`} 
        style={{ filter: isLightVal ? 'drop-shadow(0 0 4px rgba(8,145,178,0.3))' : 'drop-shadow(0 0 10px rgba(34,211,238,0.8))' }}
      >
        {text}
      </span>
    );
  };

  return (
    <main data-theme={layout.theme || "cyberpunk"} className="@container relative min-h-screen w-full flex flex-col p-4 @md:p-8 overflow-y-auto selection:bg-cyan-500 selection:text-black">
      {/* 3D WebGL Background Layer */}
      <Canvas3D theme={layout.theme || "cyberpunk"} />

      {/* Main Core Layout Shell */}
      <div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col gap-6 transition-all duration-300">
        {/* Desktop Navigation Header */}
        <header className={`sticky top-4 z-[100] glass-panel px-6 py-4 rounded-2xl border shadow-2xl hidden @lg:flex ${
          isLight ? "border-slate-200 bg-white/80" : "border-white/5 bg-black/45"
        } ${
          layout.headerAlignment === "center"
            ? "flex-col gap-4 items-center justify-center"
            : "flex-col @lg:flex-row gap-4 justify-between items-center"
        }`}>
          <div 
            className={`flex items-center gap-3 cursor-pointer ${
              layout.logo?.alignment === "center" || layout.headerAlignment === "center"
                ? "justify-center mx-auto @lg:mx-0"
                : ""
            }`} 
            onClick={() => setActiveTab("home")}
          >
            {layout.logo?.imageUrl ? (
              <img 
                src={resolveDirectImageUrl(layout.logo.imageUrl)} 
                alt="Logo" 
                className="h-6 object-contain animate-pulse drop-shadow-[0_0_8px_rgba(0,242,255,0.8)]" 
                onError={(e) => {
                  (e.target as HTMLElement).style.display = 'none';
                }}
                referrerPolicy="no-referrer"
              />
            ) : (
              <div className="h-2.5 w-2.5 rounded-full bg-cyan-400 animate-pulse" />
            )}
            {renderClassyLogoText(layout.logo?.text || "VIGILANT // IT SOLUTION")}
          </div>
          
          {/* Main Website Navigation Tabs */}
          <nav className="flex flex-wrap items-center justify-center gap-1 @sm:gap-2">
            {(layout.navigation || [
              { id: "home", label: "HOME" },
              { id: "solutions", label: "OUR SOLUTIONS" },
              { id: "demo", label: "OUR DEMOS" },
              { id: "pricing", label: "PRICE PLAN" },
              { id: "blog", label: "BLOG" },
              { id: "about", label: "ABOUT US" },
              { id: "client-area", label: "CLIENT AREA" }
            ]).map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`nav-tab-btn text-[10px] font-orbitron font-bold px-3 py-1.5 rounded-lg border transition-all duration-300 ${
                  activeTab === tab.id ? "active" : ""
                }`}
              >
                {tab.id === "demo" && <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse inline-block mr-1.5" />}
                {tab.label}
              </button>
            ))}
          </nav>

          {/* Global Enterprise Search Bar */}
          <GlobalSearchBar
            onZoneSelect={(zone) => {
              setSelectedZoneDetail(zone);
              setActiveTab('solutions');
            }}
          />

          <div className="flex items-center gap-3">
            {authSession && authSession.isLoggedIn && authSession.role !== "VISITOR" ? (
              <div className="flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1.5 rounded-lg text-xs font-orbitron font-bold text-emerald-400">
                <Check className="w-3.5 h-3.5" />
                <span>{authSession.role}: {authSession.username.split(" ")[0].toUpperCase()}</span>
              </div>
            ) : (
              <button
                onClick={() => {
                  setActiveTab("client-area");
                  setIsRegistering(false);
                  setTerminalError("");
                }}
                className="text-[10px] font-orbitron font-bold bg-cyan-500 hover:bg-cyan-400 text-black px-4 py-1.5 rounded-lg transition-all shadow-[0_0_10px_rgba(6,182,212,0.15)] cursor-pointer"
              >
                LOG IN / REGISTER
              </button>
            )}
          </div>
        </header>

        {/* Mobile Navigation Header */}
        <header className={`sticky top-4 z-[100] glass-panel px-4 py-3 rounded-2xl border shadow-2xl flex @lg:hidden items-center justify-between relative ${
          isLight ? "border-slate-200 bg-white/80" : "border-white/5 bg-black/45"
        }`}>
          {mobileSearchOpen ? (
            <div className="flex-1 flex items-center gap-2 animate-in fade-in duration-200">
              <div className="flex-1">
                <GlobalSearchBar
                  onZoneSelect={(zone) => {
                    setSelectedZoneDetail(zone);
                    setActiveTab('solutions');
                    setMobileSearchOpen(false);
                  }}
                />
              </div>
              <button
                onClick={() => setMobileSearchOpen(false)}
                className={`p-2 border rounded-xl transition-all cursor-pointer ${
                  isLight ? "border-slate-200 bg-slate-100 text-slate-600 hover:text-slate-900" : "border-white/10 bg-black/40 text-gray-400 hover:text-white"
                }`}
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div className="flex items-center justify-between w-full">
              {/* Logo */}
              <div 
                className="flex items-center gap-2.5 cursor-pointer" 
                onClick={() => setActiveTab("home")}
              >
                {layout.logo?.imageUrl ? (
                  <img 
                    src={resolveDirectImageUrl(layout.logo.imageUrl)} 
                    alt="Logo" 
                    className="h-5 object-contain" 
                    onError={(e) => {
                      (e.target as HTMLElement).style.display = 'none';
                    }}
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <div className="h-2 w-2 rounded-full bg-cyan-400 animate-pulse" />
                )}
                {renderClassyLogoText(layout.logo?.text || "VIGILANT // IT SOLUTION", true)}
              </div>

              {/* Action Triggers */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setMobileSearchOpen(true)}
                  className={`p-2 border rounded-xl transition-all cursor-pointer ${
                    isLight 
                      ? "border-slate-200 bg-slate-100/60 text-slate-600 hover:text-slate-900 hover:bg-slate-200/80" 
                      : "border-white/10 bg-black/30 text-gray-400 hover:text-white hover:border-white/20"
                  }`}
                >
                  <Search className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                  className={`p-2 border rounded-xl transition-all cursor-pointer ${
                    isLight 
                      ? "border-slate-200 bg-slate-100/60 text-slate-600 hover:text-slate-900 hover:bg-slate-200/80" 
                      : "border-white/10 bg-black/30 text-gray-400 hover:text-white hover:border-white/20"
                  }`}
                >
                  {mobileMenuOpen ? <X className="w-3.5 h-3.5" /> : <Menu className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>
          )}

          {/* Floating Mobile Dropdown */}
          {mobileMenuOpen && (
            <div className={`absolute top-[calc(100%+0.5rem)] left-0 right-0 z-[200] flex flex-col p-3 rounded-2xl border shadow-2xl animate-in fade-in zoom-in-95 duration-200 backdrop-blur-xl ${
              isLight ? "bg-white/95 border-slate-200" : "bg-black/85 border-white/10"
            }`}>
              <div className="flex flex-col gap-1.5">
                {(layout.navigation || [
                  { id: "home", label: "HOME" },
                  { id: "solutions", label: "OUR SOLUTIONS" },
                  { id: "demo", label: "OUR DEMOS" },
                  { id: "pricing", label: "PRICE PLAN" },
                  { id: "blog", label: "BLOG" },
                  { id: "about", label: "ABOUT US" },
                  { id: "client-area", label: "CLIENT AREA" }
                ]).map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => {
                      setActiveTab(tab.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`flex flex-col items-center justify-center p-4 rounded-xl border font-orbitron font-bold text-xs text-center transition-all min-h-[75px] cursor-pointer ${
                      activeTab === tab.id
                        ? "bg-cyan-500/15 border-cyan-400/50 text-cyan-300 shadow-[0_0_12px_rgba(6,182,212,0.15)]"
                        : (isLight 
                            ? "bg-white border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-50" 
                            : "bg-black/40 border-white/5 text-gray-400 hover:text-white")
                    }`}
                  >
                    <span className="text-[8px] text-gray-500 mb-1 uppercase tracking-widest">{tab.id === "home" ? "Portal" : "Module"}</span>
                    {tab.label}
                  </button>
                ))}
                
                {/* Demos link fallback if not present in navigation */}
                {!(layout.navigation || []).some((n: any) => n.id === 'demo') && (
                  <button
                    onClick={() => {
                      setActiveTab("demo");
                      setMobileMenuOpen(false);
                    }}
                    className="flex flex-col items-center justify-center p-4 rounded-xl border border-cyan-400/30 bg-cyan-500/10 text-cyan-300 font-orbitron font-bold text-xs text-center transition-all hover:bg-cyan-500/20 min-h-[75px] cursor-pointer"
                  >
                    <span className="text-[8px] text-cyan-400/70 mb-1">LIVE DEMOS ↗</span>
                    OUR DEMOS
                  </button>
                )}
              </div>
              
              {/* Quick Search Inside Drawer */}
              <div className="bg-black/40 border border-white/5 p-4 rounded-2xl space-y-2">
                <span className="text-[8px] font-orbitron font-bold text-gray-500 tracking-wider block">SEARCH ABILITIES & SERVICES</span>
                <div className="w-full max-w-none">
                  <GlobalSearchBar
                    onZoneSelect={(zone) => {
                      setSelectedZoneDetail(zone);
                      setActiveTab('solutions');
                      setMobileMenuOpen(false);
                    }}
                  />
                </div>
              </div>

              {/* Drawer Footer - User Auth info */}
            <div className="border-t border-white/10 pt-4 mt-auto">
              {authSession && authSession.isLoggedIn && authSession.role !== "VISITOR" ? (
                <div className="space-y-3">
                  <div className="flex items-center justify-between bg-emerald-500/10 border border-emerald-500/20 px-4 py-3 rounded-xl">
                    <div className="text-left min-w-0">
                      <span className="text-[8px] font-orbitron text-emerald-400 uppercase tracking-widest">{authSession.role} MODE</span>
                      <div className="text-xs font-bold text-emerald-300 uppercase truncate pr-2">{authSession.username}</div>
                    </div>
                    {authSession.tokens !== undefined && (
                      <span className="text-[10px] font-mono font-bold text-amber-400 bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded shrink-0">
                        {authSession.tokens} TOKENS
                      </span>
                    )}
                  </div>
                </div>
              ) : (
                <button
                  onClick={() => {
                    setActiveTab("client-area");
                    setIsRegistering(false);
                    setTerminalError("");
                    setMobileMenuOpen(false);
                  }}
                  className="w-full bg-cyan-500 hover:bg-cyan-400 text-black font-orbitron font-bold text-xs py-3.5 rounded-xl transition-all shadow-[0_0_15px_rgba(6,182,212,0.2)] cursor-pointer"
                >
                  LOG IN / REGISTER NODE
                </button>
              )}
            </div>
          </div>
        )}
      </header>

        {(() => {
          // ── IRON LAW: System tabs ALWAYS use their dedicated React components ──
          // Layout.pages entries for system tabs are wiped at hydration time.
          // This switch must come FIRST — before any hasCustomComponents check.
          if (SYSTEM_TAB_IDS.includes(activeTab)) {
            switch (activeTab) {
              case "solutions":   return renderSolutions();
              case "demo":        return renderDemo();
              case "pricing":     return renderPricePlan();
              case "about":       return renderAboutUs();
              case "client-area": return renderClientArea();
              case "blog":        return renderBlog();
              default:            return null;
            }
          }

          // ── Render custom builder components for active tab ──
          const activeComps = activeTab === "home" ? layout.components : (layout.pages?.[activeTab] || []);
          if (activeComps && activeComps.length > 0) {
            return (
              <div className="grid grid-cols-1 @lg:grid-cols-12 gap-6 items-start">
                <div className="col-span-12 flex flex-col gap-4 animate-in fade-in duration-300">
                  <div className="glass-panel p-6 shadow-3xl bg-black/50 min-h-[600px] transition-all duration-300 relative rounded-2xl">
                    <div className={layout.cssClasses || "space-y-12"}>
                      {activeComps.map((comp: any, idx: number) => renderComponent(comp, idx, layout))}
                    </div>
                  </div>
                </div>
              </div>
            );
          }

          return null;
        })()}
        
        {/* Glassmorphic Cookie Consent Banner */}
        {showConsentBanner && (
          <div className="fixed bottom-6 right-6 z-50 max-w-sm p-5 rounded-2xl glass-panel border border-cyan-400/30 shadow-2xl shadow-cyan-500/10 animate-in slide-in-from-bottom duration-500 text-left">
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-cyan-400 animate-ping" />
                <h4 className="text-xs font-bold font-orbitron text-white uppercase tracking-widest">EEA Security & Consent Banner</h4>
              </div>
              <p className="text-[10px] text-gray-400 leading-relaxed font-sans">
                We use secure, enterprise analytics tags to optimize operational views and personalizations. You can adjust your preferences below in accordance with EEA compliance guidelines.
              </p>
              <div className="flex gap-2 pt-1">
                <button
                  onClick={handleAcceptAllConsent}
                  className="flex-1 bg-cyan-500 hover:bg-cyan-400 text-black font-orbitron font-bold text-[10px] py-2 rounded-lg transition-colors"
                >
                  ACCEPT ALL
                </button>
                <button
                  onClick={handleDeclineConsent}
                  className="flex-1 bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white border border-white/10 font-orbitron font-bold text-[10px] py-2 rounded-lg transition-colors"
                >
                  DECLINE
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
