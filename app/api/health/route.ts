import { supabase } from "@/lib/supabase";

// TEMPORARY connection check. Delete this file in issue 3, when the real tables exist.
// Open http://localhost:3000/api/health in the browser to run it.
export async function GET() {
  // Ask for a table that does not exist yet.
  const { error } = await supabase.from("books").select("id").limit(1);

  // No error: connected and the table exists.
  // "Table not found" (PGRST205 or 42P01): Supabase answered, so the URL and key work.
  if (!error || error.code === "PGRST205" || error.code === "42P01") {
    return Response.json({ connected: true });
  }

  // Anything else (wrong key, wrong URL, no network) means the connection failed.
  return Response.json({ connected: false, message: error.message }, { status: 500 });
}
