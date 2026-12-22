import { createClient } from "@supabase/supabase-js";

// These two values come from .env.local (never from the code itself).
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

if (!url || !key) {
  throw new Error(
    "Missing Supabase settings. Check NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY in .env.local"
  );
}

// One shared client. Other files import it with: import { supabase } from "@/lib/supabase"
export const supabase = createClient(url, key);
