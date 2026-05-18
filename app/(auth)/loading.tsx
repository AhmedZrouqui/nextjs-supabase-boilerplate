export default function AuthLoading() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-zinc-50 px-4 py-12">
      <div className="w-full max-w-sm">
        <div className="h-5 w-24 animate-pulse rounded-md bg-zinc-200" />
        <div className="mt-3 h-8 w-64 animate-pulse rounded-md bg-zinc-200" />
        <div className="mt-8 space-y-4">
          <div className="h-10 animate-pulse rounded-md bg-zinc-100" />
          <div className="h-10 animate-pulse rounded-md bg-zinc-100" />
          <div className="h-10 animate-pulse rounded-md bg-zinc-200" />
        </div>
      </div>
    </main>
  );
}
