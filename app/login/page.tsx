import { Suspense } from "react";
import { login } from "@/app/auth/actions";

export default function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  return (
    <main className="mx-auto w-full max-w-sm p-6">
      <h1 className="mb-6 text-3xl font-bold">Log in</h1>

      <Suspense>
        <LoginError searchParams={searchParams} />
      </Suspense>

      <form action={login} className="space-y-4">
        <label className="block">
          <span className="mb-1 block text-sm">Email</span>
          <input
            type="email"
            name="email"
            required
            autoComplete="email"
            className="w-full rounded-lg border border-zinc-300 bg-transparent p-2 dark:border-zinc-700"
          />
        </label>

        <label className="block">
          <span className="mb-1 block text-sm">Password</span>
          <input
            type="password"
            name="password"
            required
            autoComplete="current-password"
            className="w-full rounded-lg border border-zinc-300 bg-transparent p-2 dark:border-zinc-700"
          />
        </label>

        <button
          type="submit"
          className="w-full rounded-lg bg-foreground p-2 font-semibold text-background"
        >
          Log in
        </button>
      </form>
    </main>
  );
}

// Shows a message after a failed login (the address then ends with ?error=invalid).
async function LoginError({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;
  if (!error) return null;

  return (
    <p
      role="alert"
      className="mb-4 rounded-lg border border-red-400 p-3 text-sm text-red-600 dark:text-red-400"
    >
      Wrong email or password. Please try again.
    </p>
  );
}
