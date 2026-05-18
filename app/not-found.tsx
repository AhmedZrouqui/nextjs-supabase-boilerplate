import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-zinc-50 px-4 py-12 text-zinc-950">
      <div className="w-full max-w-md rounded-lg border border-zinc-200 bg-white p-6">
        <p className="text-sm font-medium text-zinc-500">404</p>
        <h1 className="mt-2 text-2xl font-semibold text-zinc-950">
          Page not found
        </h1>
        <p className="mt-3 text-sm leading-6 text-zinc-600">
          The route you requested does not exist in this boilerplate.
        </p>
        <Link
          className="mt-6 inline-flex rounded-md bg-zinc-950 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800"
          href="/"
        >
          Go home
        </Link>
      </div>
    </main>
  );
}
