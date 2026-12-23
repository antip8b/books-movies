// Everything the books and films have in common lives here, so the forms,
// the actions and the pages do not repeat it.

export type EntryKind = "book" | "film";

export const ENTRY_CONFIG = {
  book: {
    table: "books",
    creatorColumn: "author",
    creatorLabel: "Author",
    listPath: "/books",
  },
  film: {
    table: "films",
    creatorColumn: "director",
    creatorLabel: "Director",
    listPath: "/films",
  },
} as const;

export function isEntryKind(value: string): value is EntryKind {
  return value === "book" || value === "film";
}

export const STATUSES = [
  { value: "planned", label: "Planned" },
  { value: "in_progress", label: "In progress" },
  { value: "done", label: "Done" },
] as const;

export type Status = (typeof STATUSES)[number]["value"];

// One book or film as the forms use it ("creator" = author or director).
export type Entry = {
  id: string;
  title: string;
  creator: string | null;
  status: Status;
  rating: number | null;
  finished_on: string | null;
  notes: string | null;
};

export type EntryValues = Omit<Entry, "id">;

// Short codes for form errors; they travel in the address as ?error=title
export type FormError = "title" | "status" | "rating" | "date" | "save";

export const ERROR_MESSAGES: Record<FormError, string> = {
  title: "Please enter a title.",
  status: "Please choose a status.",
  rating: "The rating must be 1, 2 or 3 stars, or empty.",
  date: "Please enter a valid date.",
  save: "Sorry, saving failed. Please try again.",
};

export function isFormError(value: string | undefined): value is FormError {
  return value !== undefined && value in ERROR_MESSAGES;
}

type ParseResult =
  | { ok: true; values: EntryValues }
  | { ok: false; error: FormError };

// Reads the form and checks every value on the server.
export function parseEntryForm(formData: FormData): ParseResult {
  const text = (name: string) => String(formData.get(name) ?? "").trim();

  const title = text("title");
  if (title.length === 0) return { ok: false, error: "title" };

  const status = text("status");
  if (!STATUSES.some((s) => s.value === status)) {
    return { ok: false, error: "status" };
  }

  let rating: number | null = null;
  const ratingText = text("rating");
  if (ratingText !== "") {
    rating = Number(ratingText);
    if (!Number.isInteger(rating) || rating < 1 || rating > 3) {
      return { ok: false, error: "rating" };
    }
  }

  const finishedOn = text("finished_on");
  if (finishedOn !== "" && !/^\d{4}-\d{2}-\d{2}$/.test(finishedOn)) {
    return { ok: false, error: "date" };
  }

  return {
    ok: true,
    values: {
      title,
      creator: text("creator") || null,
      status: status as Status,
      rating,
      finished_on: finishedOn || null,
      notes: text("notes") || null,
    },
  };
}

// Turns form values into a database row ("creator" becomes author or director).
export function toRow(kind: EntryKind, values: EntryValues) {
  return {
    title: values.title,
    [ENTRY_CONFIG[kind].creatorColumn]: values.creator,
    status: values.status,
    rating: values.rating,
    finished_on: values.finished_on,
    notes: values.notes,
  };
}

// Turns a database row into an Entry for the edit form.
export function toEntry(kind: EntryKind, row: Record<string, unknown>): Entry {
  return {
    id: String(row.id),
    title: String(row.title),
    creator: (row[ENTRY_CONFIG[kind].creatorColumn] as string | null) ?? null,
    status: row.status as Status,
    rating: (row.rating as number | null) ?? null,
    finished_on: (row.finished_on as string | null) ?? null,
    notes: (row.notes as string | null) ?? null,
  };
}
