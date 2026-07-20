import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://ikdgdefpnvbwlqtkhzhc.supabase.co";
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || '';

const supabase = createClient(supabaseUrl, supabaseKey);

async function run() {
  console.log("=== CLIENTS IN DB ===");
  const { data: clients, error } = await supabase
    .from("clients")
    .select("*");
  
  if (error) {
    console.error("Error fetching clients:", error.message);
  } else {
    for (const c of clients) {
      console.log(`- ID: ${c.id} | Email: ${c.email} | Name: ${c.name} | Role: ${c.role}`);
    }
  }

  console.log("\n=== AUTH USERS ===");
  const { data: { users }, error: authError } = await supabase.auth.admin.listUsers();
  if (authError) {
    console.error("Error fetching auth users:", authError.message);
  } else {
    for (const u of users) {
      console.log(`- ID: ${u.id} | Email: ${u.email} | Created At: ${u.created_at}`);
    }
  }
}

run();
