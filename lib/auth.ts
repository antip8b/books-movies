import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

// True when somebody is logged in (checks the login cookie of this request).
export async function isLoggedIn() {
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  return Boolean(data?.claims);
}

// For owner-only pages and actions: visitors are sent to the login page.
export async function requireLogin() {
  if (!(await isLoggedIn())) {
    redirect("/login");
  }
}
