import { createClient } from "@supabase/supabase-js";

const supabaseUrl  = process.env.NEXT_PUBLIC_SUPABASE_URL  || "";
const supabaseAnon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";

export const supabase = supabaseUrl
  ? createClient(supabaseUrl, supabaseAnon)
  : null;

// ─── CRM Lead ────────────────────────────────────────────────────────────────
export interface CrmLead {
  id?: string;
  name: string;
  company: string;
  phone: string;
  employees: string;
  address: string;
  plan: string;
  zones: number;
  price: number;
  status: string;
  notes?: string;
  created_at?: string;
}

export async function saveCrmLead(lead: CrmLead): Promise<{ error: string | null }> {
  if (!supabase) return { error: null }; // fallback: localStorage handled in page
  const { error } = await supabase.from("crm_leads").insert([lead]);
  return { error: error?.message || null };
}

export async function fetchCrmLeads(): Promise<CrmLead[]> {
  if (!supabase) return [];
  try {
    const { data, error } = await supabase
      .from("crm_leads")
      .select("*")
      .order("created_at", { ascending: false });
    // RLS policy recursion on 'clients' table is a Supabase config issue — non-blocking
    if (error) { console.warn("[CRM] Supabase unavailable:", error.message); return []; }
    return (data as CrmLead[]) || [];
  } catch { return []; }
}

export async function updateLeadStatus(id: string, status: string): Promise<void> {
  if (!supabase) return;
  await supabase.from("crm_leads").update({ status }).eq("id", id);
}

// ─── Auth ─────────────────────────────────────────────────────────────────────
export async function signInWithGoogle() {
  if (!supabase) return { error: "Supabase not configured" };
  const { error } = await supabase.auth.signInWithOAuth({
    provider: "google",
    options: {
      redirectTo: typeof window !== "undefined"
        ? `${window.location.origin}/`
        : "https://vigilantitsolution.com/",
    },
  });
  return { error: error?.message || null };
}

export async function signInWithEmail(email: string, password: string) {
  if (!supabase) return { error: "Supabase not configured", user: null };
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  return { error: error?.message || null, user: data?.user || null };
}

export async function signUpWithEmail(email: string, password: string, meta: Record<string, string>) {
  if (!supabase) return { error: "Supabase not configured", user: null };
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: { data: meta },
  });
  return { error: error?.message || null, user: data?.user || null };
}

export async function signOut() {
  if (!supabase) return;
  try {
    await supabase.auth.signOut();
  } catch (err) {
    console.warn("[Auth] Supabase signout failed (offline fallback active):", err);
  }
}

export async function getSession() {
  if (!supabase) return null;
  const { data } = await supabase.auth.getSession();
  return data?.session || null;
}

// ─── Client Profile ───────────────────────────────────────────────────────────
export interface ClientProfile {
  id?: string;
  auth_id: string;
  email: string;
  name: string;
  company: string;
  phone: string;
  role: "admin" | "client" | "visitor";
  token_balance: number;
  stripe_customer_id?: string;
  created_at?: string;
}

export async function getClientProfile(authId: string): Promise<ClientProfile | null> {
  if (!supabase) return null;
  try {
    const { data, error } = await supabase
      .from("clients")
      .select("*")
      .eq("auth_id", authId)
      .single();
    if (error) { console.warn("[Client Profile] Supabase unavailable:", error.message); return null; }
    return (data as ClientProfile) || null;
  } catch { return null; }
}

export async function upsertClientProfile(profile: Partial<ClientProfile>): Promise<void> {
  if (!supabase) return;
  await supabase.from("clients").upsert([profile], { onConflict: "auth_id" });
}

// ─── Subscriptions ────────────────────────────────────────────────────────────
export interface Subscription {
  id?: string;
  client_id: string;
  plan: string;
  zones: number;
  price: number;
  billing_cycle: string;
  status: "active" | "cancelled" | "trial" | "past_due";
  next_billing?: string;
  stripe_sub_id?: string;
  created_at?: string;
}

export async function getClientSubscription(clientId: string): Promise<Subscription | null> {
  if (!supabase) return null;
  const { data } = await supabase
    .from("subscriptions")
    .select("*")
    .eq("client_id", clientId)
    .eq("status", "active")
    .order("created_at", { ascending: false })
    .limit(1)
    .single();
  return (data as Subscription) || null;
}

// ─── Invoices ─────────────────────────────────────────────────────────────────
export interface Invoice {
  id?: string;
  client_id: string;
  amount: number;
  currency: string;
  status: "paid" | "pending" | "overdue";
  description: string;
  pdf_url?: string;
  sent_at?: string;
  paid_at?: string;
  created_at?: string;
}

export async function getClientInvoices(clientId: string): Promise<Invoice[]> {
  if (!supabase) return [];
  const { data } = await supabase
    .from("invoices")
    .select("*")
    .eq("client_id", clientId)
    .order("created_at", { ascending: false });
  return (data as Invoice[]) || [];
}

// ════════════ System Settings / Stripe Helpers ════════════
export async function getSystemSetting(key: string): Promise<string | null> {
  if (!supabase) return null;
  const { data } = await supabase
    .from("system_settings")
    .select("value")
    .eq("key", key)
    .single();
  return data?.value || null;
}

export async function saveSystemSetting(key: string, value: string): Promise<{ error: string | null }> {
  if (!supabase) return { error: "Supabase not configured" };
  const { error } = await supabase
    .from("system_settings")
    .upsert([{ key, value }]);
  return { error: error?.message || null };
}

export async function getStripeSecretKey(): Promise<string> {
  const envKey = process.env.STRIPE_SECRET_KEY;
  if (envKey) return envKey;
  const dbKey = await getSystemSetting("STRIPE_SECRET_KEY");
  return dbKey || "";
}

export async function getStripeWebhookSecret(): Promise<string> {
  const envKey = process.env.STRIPE_WEBHOOK_SECRET;
  if (envKey) return envKey;
  const dbKey = await getSystemSetting("STRIPE_WEBHOOK_SECRET");
  return dbKey || "";
}
