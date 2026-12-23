"use client";

import { useState } from "react";

// "Delete" first asks "Are you sure?"; only "Yes, delete" runs the action.
export default function DeleteButton({
  action,
  name,
}: {
  action: () => void | Promise<void>;
  name: string;
}) {
  const [confirming, setConfirming] = useState(false);

  if (!confirming) {
    return (
      <button
        type="button"
        onClick={() => setConfirming(true)}
        className="underline"
      >
        Delete
      </button>
    );
  }

  return (
    <form action={action} className="flex items-center gap-3">
      <span>Delete &ldquo;{name}&rdquo;?</span>
      <button type="submit" className="font-semibold text-red-600 underline">
        Yes, delete
      </button>
      <button
        type="button"
        onClick={() => setConfirming(false)}
        className="underline"
      >
        Cancel
      </button>
    </form>
  );
}
