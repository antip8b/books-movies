// Shared logic for the read-only API. The route files only call these functions.
import { io } from "next/cache";
import { supabase } from "@/lib/supabase";
import { ENTRY_CONFIG, STATUSES, type EntryKind } from "@/lib/entries";

// The columns we hand out. user_id is deliberately NOT in these lists,
// so it can never leave the server.
const COLUMNS = {
  book: "id, title, author, status, rating, finished_on, notes, created_at",
  film: "id, title, director, status, rating, finished_on, notes, created_at",
} as const;

// An id looks like 3f2b8c1e-0a4d-4c55-9e6b-2d7f1a9c8b10
const UUID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

// Every error answer has the same shape: { "error": "message" }
function errorResponse(status: number, message: string) {
  return Response.json({ error: message }, { status });
}

// GET /api/books or /api/films, with an optional ?status=done filter.
export async function listEntries(kind: EntryKind, request: Request) {
  await io(); // fresh data on every request

  const status = new URL(request.url).searchParams.get("status");
  if (status !== null && !STATUSES.some((s) => s.value === status)) {
    const allowed = STATUSES.map((s) => s.value).join(", ");
    return errorResponse(400, `Invalid status. Use one of: ${allowed}.`);
  }

  let query = supabase
    .from(ENTRY_CONFIG[kind].table)
    .select(COLUMNS[kind])
    .order("created_at", { ascending: false });
  if (status !== null) query = query.eq("status", status);

  const { data, error } = await query;
  if (error) return errorResponse(500, "Could not load the data.");
  return Response.json(data);
}

// GET /api/books/{id} or /api/films/{id}
export async function getEntry(kind: EntryKind, id: string) {
  await io();

  // A malformed id can never exist, so answer 404 without asking the database.
  if (!UUID_PATTERN.test(id)) return errorResponse(404, "Not found.");

  const { data, error } = await supabase
    .from(ENTRY_CONFIG[kind].table)
    .select(COLUMNS[kind])
    .eq("id", id)
    .maybeSingle();

  if (error) return errorResponse(500, "Could not load the data.");
  if (!data) return errorResponse(404, "Not found.");
  return Response.json(data);
}
