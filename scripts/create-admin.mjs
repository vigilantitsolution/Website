import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://ikdgdefpnvbwlqtkhzhc.supabase.co";
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || '';

const supabase = createClient(supabaseUrl, supabaseKey);

const adminEmail = "admin@vigilantitsolution.com";
const adminPassword = "Admin@2026!Vigilant"; // Secure default password

async function run() {
  console.log(`Checking if admin user ${adminEmail} already exists...`);
  
  const { data: { users }, error: listError } = await supabase.auth.admin.listUsers();
  if (listError) {
    console.error("Error listing users:", listError.message);
    return;
  }

  let user = users.find(u => u.email?.toLowerCase() === adminEmail.toLowerCase());
  
  if (!user) {
    console.log("Creating new auth user...");
    const { data: newUser, error: createError } = await supabase.auth.admin.createUser({
      email: adminEmail,
      password: adminPassword,
      email_confirm: true,
      user_metadata: { name: "Sovereign CDO", company: "Vigilant IT Solution Limited" }
    });

    if (createError) {
      console.error("Error creating auth user:", createError.message);
      return;
    }
    user = newUser.user;
    console.log(`Auth user created successfully with ID: ${user.id}`);
  } else {
    console.log(`Auth user already exists with ID: ${user.id}`);
  }

  console.log("Upserting client profile with admin role...");
  const { error: profileError } = await supabase
    .from("clients")
    .upsert([
      {
        auth_id: user.id,
        email: adminEmail,
        name: "Sovereign CDO",
        company: "Vigilant IT Solution Limited",
        role: "admin",
        token_balance: 999
      }
    ], { onConflict: "auth_id" });

  if (profileError) {
    console.error("Error creating client profile:", profileError.message);
  } else {
    console.log("=== ADMIN USER CONFIGURATION COMPLETE ===");
    console.log(`Email:    ${adminEmail}`);
    console.log(`Password: ${adminPassword}`);
    console.log("==========================================");
  }
}

run();
