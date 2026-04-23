const { createClient } = require("@supabase/supabase-js");

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "https://gwbtpbjrardixripccvc.supabase.co";
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imd3YnRwYmpyYXJkaXhyaXBjY3ZjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzY4ODc5NjUsImV4cCI6MjA5MjQ2Mzk2NX0.F4rPreld7i03p4acjzOJkmczAtmNwsVZnxZIGVpNrxA";

const supabase = createClient(supabaseUrl, supabaseKey);

async function main() {
  const { data, error } = await supabase.auth.signUp({
    email: "admin@craftstudio.com",
    password: "admin123456",
  });
  if (error) {
    console.error("Error signing up:", error.message);
  } else {
    console.log("User signed up successfully:", data.user?.id);
  }
}

main();
