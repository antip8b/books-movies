import { Suspense } from "react";
import { notFound } from "next/navigation";
import EntryForm from "@/components/EntryForm";
import { updateEntry } from "@/app/entries/actions";
import { requireLogin } from "@/lib/auth";
import { ENTRY_CONFIG, toEntry, type EntryKind } from "@/lib/entries";
import { createClient } from "@/lib/supabase/server";

// The "Edit book" and "Edit film" screens are the same, only the kind differs.
export default function EditEntryPage({
  kind,
  params,
  searchParams,
}: {
  kind: EntryKind;
  params: Promise<{ id: string }>;
  searchParams: Promise<{ error?: string }>;
}) {
  return (
    <main className="mx-auto w-full max-w-2xl p-6">
      <h1 className="mb-6 text-3xl font-bold">Edit {kind}</h1>
      <Suspense fallback={<p>Loading...</p>}>
        <EditEntryForm
          kind={kind}
          params={params}
          searchParams={searchParams}
        />
      </Suspense>
    </main>
  );
}

async function EditEntryForm({
  kind,
  params,
  searchParams,
}: {
  kind: EntryKind;
  params: Promise<{ id: string }>;
  searchParams: Promise<{ error?: string }>;
}) {
  await requireLogin(); // visitors are sent to /login
  const { id } = await params;
  const { error } = await searchParams;
  const config = ENTRY_CONFIG[kind];

  const supabase = await createClient();
  const { data } = await supabase
    .from(config.table)
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (!data) {
    notFound(); // unknown id: show the "page not found" screen
  }

  return (
    <EntryForm
      kind={kind}
      action={updateEntry.bind(null, kind, id)}
      entry={toEntry(kind, data)}
      errorCode={error}
      submitLabel="Save changes"
      cancelHref={config.listPath}
    />
  );
}
