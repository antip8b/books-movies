import Link from "next/link";
import {
  ENTRY_CONFIG,
  ERROR_MESSAGES,
  STATUSES,
  isFormError,
  type Entry,
  type EntryKind,
} from "@/lib/entries";

const inputClass =
  "w-full rounded-lg border border-zinc-300 bg-transparent p-2 dark:border-zinc-700";

// One form for adding and editing, for both books and films.
export default function EntryForm({
  kind,
  action,
  entry,
  errorCode,
  submitLabel,
  cancelHref,
}: {
  kind: EntryKind;
  action: (formData: FormData) => void | Promise<void>;
  entry?: Entry;
  errorCode?: string;
  submitLabel: string;
  cancelHref: string;
}) {
  const config = ENTRY_CONFIG[kind];

  return (
    <form action={action} className="space-y-4">
      {isFormError(errorCode) && (
        <p
          role="alert"
          className="rounded-lg border border-red-400 p-3 text-sm text-red-600 dark:text-red-400"
        >
          {ERROR_MESSAGES[errorCode]}
        </p>
      )}

      <label className="block">
        <span className="mb-1 block text-sm">Title (required)</span>
        <input
          type="text"
          name="title"
          required
          defaultValue={entry?.title ?? ""}
          className={inputClass}
        />
      </label>

      <label className="block">
        <span className="mb-1 block text-sm">{config.creatorLabel}</span>
        <input
          type="text"
          name="creator"
          defaultValue={entry?.creator ?? ""}
          className={inputClass}
        />
      </label>

      <label className="block">
        <span className="mb-1 block text-sm">Status</span>
        <select
          name="status"
          defaultValue={entry?.status ?? "planned"}
          className={inputClass}
        >
          {STATUSES.map((s) => (
            <option key={s.value} value={s.value}>
              {s.label}
            </option>
          ))}
        </select>
      </label>

      <label className="block">
        <span className="mb-1 block text-sm">Rating</span>
        <select
          name="rating"
          defaultValue={entry?.rating ? String(entry.rating) : ""}
          className={inputClass}
        >
          <option value="">No rating</option>
          <option value="1">★☆☆ (1)</option>
          <option value="2">★★☆ (2)</option>
          <option value="3">★★★ (3)</option>
        </select>
      </label>

      <label className="block">
        <span className="mb-1 block text-sm">Finished on</span>
        <input
          type="date"
          name="finished_on"
          defaultValue={entry?.finished_on ?? ""}
          className={inputClass}
        />
      </label>

      <label className="block">
        <span className="mb-1 block text-sm">Notes (visible to everyone)</span>
        <textarea
          name="notes"
          rows={4}
          defaultValue={entry?.notes ?? ""}
          className={inputClass}
        />
      </label>

      <div className="flex items-center gap-4">
        <button
          type="submit"
          className="rounded-lg bg-foreground px-4 py-2 font-semibold text-background"
        >
          {submitLabel}
        </button>
        <Link href={cancelHref} className="underline">
          Cancel
        </Link>
      </div>
    </form>
  );
}
