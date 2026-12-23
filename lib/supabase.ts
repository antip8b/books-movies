import { createClient } from "@supabase/supabase-js";

// These two values come from .env.local (never from the code itself).
const url = process.env.SUPABASE_URL;
const key = process.env.SUPABASE_PUBLISHABLE_KEY;

if (!url || !key) {
  throw new Error(
    "Missing Supabase settings. Check SUPABASE_URL and SUPABASE_PUBLISHABLE_KEY in .env.local"
  );
}

// One shared client. Other files import it with: import { supabase } from "@/lib/supabase"
export const supabase = createClient(url, key);
