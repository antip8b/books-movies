"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

// Called by the login form. Checks email and password with Supabase.
export async function login(formData: FormData) {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) {
    // Wrong email or password: back to the form with an error message.
    redirect("/login?error=invalid");
  }

  redirect("/books");
}

// Called by the Log out button. Ends the session.
export async function logout() {
  const supabase = await createClient();
  await supabase.auth.signOut();

  redirect("/books");
}
