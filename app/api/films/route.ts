import { listEntries } from "@/lib/api";

// Only GET is exported, so POST, PUT and DELETE get "405 Method Not Allowed".
export function GET(request: Request) {
  return listEntries("film", request);
}
