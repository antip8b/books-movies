import Link from "next/link";
import { Suspense } from "react";
import { io } from "next/cache";
import { supabase } from "@/lib/supabase";
import { isLoggedIn } from "@/lib/auth";
import { deleteEntry } from "@/app/entries/actions";
import DeleteButton from "@/components/DeleteButton";

// Shape of one row we read from the "books" table.
type Book = {
  id: string;
  title: string;
  author: string | null;
  status: "planned" | "in_progress" | "done";
  rating: number | null;
};

const STATUS_LABELS: Record<Book["status"], string> = {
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
// while the books load.
export default function BooksPage() {
  return (
    <main className="mx-auto w-full max-w-2xl p-6">
      <h1 className="mb-6 text-3xl font-bold">Books</h1>
      <Suspense fallback={<p>Loading books...</p>}>
        <BookList />
      </Suspense>
    </main>
  );
}

// Reads the books from Supabase on every visit, so new rows appear without a rebuild.
async function BookList() {
  await io(); // "this part needs fresh data for each request"

  const loggedIn = await isLoggedIn(); // add, edit and delete are for the owner only

  const { data, error } = await supabase
    .from("books")
    .select("id, title, author, status, rating")
    .order("created_at", { ascending: false });

  if (error) {
    return <p>Sorry, the books could not be loaded.</p>;
  }

  const books = (data ?? []) as Book[];

  const addLink = loggedIn ? (
    <p className="mb-4">
      <Link href="/books/new" className="underline">
        + Add a book
      </Link>
    </p>
  ) : null;

  if (books.length === 0) {
    return (
      <>
        {addLink}
        <p>No books yet</p>
      </>
    );
  }

  return (
    <>
      {addLink}
      <ul className="space-y-3">
        {books.map((book) => (
          <li
            key={book.id}
            className="rounded-lg border border-zinc-300 p-4 dark:border-zinc-700"
          >
            <p className="text-lg font-semibold">{book.title}</p>
            <p className="text-zinc-600 dark:text-zinc-400">
              {book.author ?? "Unknown author"}
            </p>
            <p className="mt-2 flex items-center gap-4 text-sm">
              <span>{STATUS_LABELS[book.status]}</span>
              <Stars rating={book.rating} />
            </p>
            {loggedIn && (
              <div className="mt-3 flex items-center gap-4 text-sm">
                <Link href={`/books/${book.id}/edit`} className="underline">
                  Edit
                </Link>
                <DeleteButton
                  action={deleteEntry.bind(null, "book", book.id)}
                  name={book.title}
                />
              </div>
            )}
          </li>
        ))}
      </ul>
    </>
  );
}
