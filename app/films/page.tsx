import Link from "next/link";
import { Suspense } from "react";
import { io } from "next/cache";
import { supabase } from "@/lib/supabase";
import { isLoggedIn } from "@/lib/auth";
import { deleteEntry } from "@/app/entries/actions";
import DeleteButton from "@/components/DeleteButton";

// Shape of one row we read from the "films" table.
type Film = {
  id: string;
  title: string;
  director: string | null;
  status: "planned" | "in_progress" | "done";
  rating: number | null;
};

const STATUS_LABELS: Record<Film["status"], string> = {
  planned: "Planned",
  in_progress: "In progress",
  done: "Done",
};

// Shows the rating as stars, for example 2 -> ★★☆ (maximum 3).
function Stars({ rating }: { rating: number | null }) {
  if (rating === null) {
    return <span className="text-zinc-500">Not rated</span>;
  }
  return (
    <span aria-label={`${rating} out of 3 stars`}>
      {"★".repeat(rating)}
      {"☆".repeat(3 - rating)}
    </span>
  );
}

// The page itself. The list is wrapped in <Suspense> so the title shows at once
// while the films load.
export default function FilmsPage() {
  return (
    <main className="mx-auto w-full max-w-2xl p-6">
      <h1 className="mb-6 text-3xl font-bold">Films</h1>
      <Suspense fallback={<p>Loading films...</p>}>
        <FilmList />
      </Suspense>
    </main>
  );
}

// Reads the films from Supabase on every visit, so new rows appear without a rebuild.
async function FilmList() {
  await io(); // "this part needs fresh data for each request"

  const loggedIn = await isLoggedIn(); // add, edit and delete are for the owner only

  const { data, error } = await supabase
    .from("films")
    .select("id, title, director, status, rating")
    .order("created_at", { ascending: false });

  if (error) {
    return <p>Sorry, the films could not be loaded.</p>;
  }

  const films = (data ?? []) as Film[];

  const addLink = loggedIn ? (
    <p className="mb-4">
      <Link href="/films/new" className="underline">
        + Add a film
      </Link>
    </p>
  ) : null;

  if (films.length === 0) {
    return (
      <>
        {addLink}
        <p>No films yet</p>
      </>
    );
  }

  return (
    <>
      {addLink}
      <ul className="space-y-3">
        {films.map((film) => (
          <li
            key={film.id}
            className="rounded-lg border border-zinc-300 p-4 dark:border-zinc-700"
          >
            <p className="text-lg font-semibold">{film.title}</p>
            <p className="text-zinc-600 dark:text-zinc-400">
              {film.director ?? "Unknown director"}
            </p>
            <p className="mt-2 flex items-center gap-4 text-sm">
              <span>{STATUS_LABELS[film.status]}</span>
              <Stars rating={film.rating} />
            </p>
            {loggedIn && (
              <div className="mt-3 flex items-center gap-4 text-sm">
                <Link href={`/films/${film.id}/edit`} className="underline">
                  Edit
                </Link>
                <DeleteButton
                  action={deleteEntry.bind(null, "film", film.id)}
                  name={film.title}
                />
              </div>
            )}
          </li>
        ))}
      </ul>
    </>
  );
}
