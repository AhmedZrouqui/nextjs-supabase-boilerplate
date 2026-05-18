"use client";

export default function AppError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-zinc-50 px-4 py-12 text-zinc-950">
      <div className="w-full max-w-md rounded-lg border border-zinc-200 bg-white p-6">
        <p className="text-sm font-medium text-red-600">Application error</p>
        <h1 className="mt-2 text-2xl font-semibold text-zinc-950">
          This protected page failed to load.
        </h1>
        <p className="mt-3 text-sm leading-6 text-zinc-600">
          {error.message || "Try again, then check auth, Supabase, and Stripe environment values."}
        </p>
        {error.digest ? (
          <p className="mt-3 text-xs text-zinc-500">Error digest: {error.digest}</p>
        ) : null}
        <button
          className="mt-6 rounded-md bg-zinc-950 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800"
          onClick={reset}
          type="button"
        >
          Try again
        </button>
      </div>
    </main>
  );
}
