import Link from "next/link";
import { Suspense } from "react";
import { logout } from "@/app/auth/actions";
import { createClient } from "@/lib/supabase/server";
import ThemeToggle from "@/components/ThemeToggle";

// Top bar on every page: links, plus "Log in" for visitors or "Log out" for the owner.
export default function SiteHeader() {
  return (
    <header className="border-b border-zinc-300 dark:border-zinc-700">
      <nav className="mx-auto flex w-full max-w-2xl items-center gap-4 p-4">
        <Link href="/books" className="font-semibold">
          Books
        </Link>
        <Link href="/films" className="font-semibold">
          Films
        </Link>
        <div className="ml-auto flex items-center gap-4">
          <ThemeToggle />
          <Suspense fallback={null}>
            <AuthButton />
          </Suspense>
        </div>
      </nav>
    </header>
  );
}

// Checks the login cookie on every request, so it is always up to date.
async function AuthButton() {
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();

  if (data?.claims) {
    return (
      <form action={logout}>
        <button type="submit" className="underline">
          Log out
        </button>
      </form>
    );
  }

  return (
    <Link href="/login" className="underline">
      Log in
    </Link>
  );
}
