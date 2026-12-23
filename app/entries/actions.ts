"use server";

import { redirect } from "next/navigation";
import { requireLogin } from "@/lib/auth";
import {
  ENTRY_CONFIG,
  isEntryKind,
  parseEntryForm,
  toRow,
} from "@/lib/entries";
import { createClient } from "@/lib/supabase/server";

// Every action first checks the login again on the server. The forms are only
// shown to the owner, but a stranger could still try to call an action directly.

export async function createEntry(kind: string, formData: FormData) {
  if (!isEntryKind(kind)) throw new Error("Unknown kind");
  await requireLogin();

  const config = ENTRY_CONFIG[kind];
  const parsed = parseEntryForm(formData);
  if (!parsed.ok) {
    redirect(`${config.listPath}/new?error=${parsed.error}`);
  }

  // user_id is filled in by the database from the login.
  const supabase = await createClient();
  const { error } = await supabase
    .from(config.table)
    .insert(toRow(kind, parsed.values));

  if (error) {
    redirect(`${config.listPath}/new?error=save`);
  }
  redirect(config.listPath);
}

export async function updateEntry(
  kind: string,
  id: string,
  formData: FormData
) {
  if (!isEntryKind(kind)) throw new Error("Unknown kind");
  await requireLogin();

  const config = ENTRY_CONFIG[kind];
  const parsed = parseEntryForm(formData);
  if (!parsed.ok) {
    redirect(`${config.listPath}/${id}/edit?error=${parsed.error}`);
  }

  const supabase = await createClient();
  const { data, error } = await supabase
    .from(config.table)
    .update(toRow(kind, parsed.values))
    .eq("id", id)
    .select("id");

  // No row changed: the entry does not exist, or it is not yours.
  if (error || !data || data.length === 0) {
    redirect(`${config.listPath}/${id}/edit?error=save`);
  }
  redirect(config.listPath);
}

export async function deleteEntry(kind: string, id: string) {
  if (!isEntryKind(kind)) throw new Error("Unknown kind");
  await requireLogin();

  const config = ENTRY_CONFIG[kind];
  const supabase = await createClient();
  await supabase.from(config.table).delete().eq("id", id);

  redirect(config.listPath);
}
