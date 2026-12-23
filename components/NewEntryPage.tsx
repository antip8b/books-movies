import { Suspense } from "react";
import EntryForm from "@/components/EntryForm";
import { createEntry } from "@/app/entries/actions";
import { requireLogin } from "@/lib/auth";
import { ENTRY_CONFIG, type EntryKind } from "@/lib/entries";

// The "Add a book" and "Add a film" screens are the same, only the kind differs.
export default function NewEntryPage({
  kind,
  searchParams,
}: {
  kind: EntryKind;
  searchParams: Promise<{ error?: string }>;
}) {
  return (
    <main className="mx-auto w-full max-w-2xl p-6">
      <h1 className="mb-6 text-3xl font-bold">Add a {kind}</h1>
      <Suspense fallback={<p>Loading...</p>}>
        <NewEntryForm kind={kind} searchParams={searchParams} />
      </Suspense>
    </main>
  );
}

async function NewEntryForm({
  kind,
  searchParams,
}: {
  kind: EntryKind;
  searchParams: Promise<{ error?: string }>;
}) {
  await requireLogin(); // visitors are sent to /login
  const { error } = await searchParams;

  return (
    <EntryForm
      kind={kind}
      action={createEntry.bind(null, kind)}
      errorCode={error}
      submitLabel={`Add ${kind}`}
      cancelHref={ENTRY_CONFIG[kind].listPath}
    />
  );
}
