export default function Loading() {
  return (
    <main className="min-h-screen bg-white px-4 py-10 text-zinc-950">
      <div className="mx-auto max-w-6xl">
        <div className="h-5 w-48 animate-pulse rounded-md bg-zinc-200" />
        <div className="mt-10 grid gap-8 md:grid-cols-[1fr_0.9fr]">
          <div>
            <div className="h-10 w-3/4 animate-pulse rounded-md bg-zinc-200" />
            <div className="mt-4 h-4 w-full animate-pulse rounded-md bg-zinc-100" />
            <div className="mt-2 h-4 w-2/3 animate-pulse rounded-md bg-zinc-100" />
            <div className="mt-8 h-11 w-36 animate-pulse rounded-md bg-zinc-200" />
          </div>
          <div className="h-72 animate-pulse rounded-lg bg-zinc-100" />
        </div>
      </div>
    </main>
  );
}
