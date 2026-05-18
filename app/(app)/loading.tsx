export default function AppLoading() {
  return (
    <div className="min-h-screen bg-zinc-50 px-4 py-8 md:px-8">
      <div className="mx-auto max-w-5xl">
        <div className="h-8 w-48 animate-pulse rounded-md bg-zinc-200" />
        <div className="mt-3 h-4 w-80 max-w-full animate-pulse rounded-md bg-zinc-100" />
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {[0, 1, 2].map((item) => (
            <div
              className="h-36 animate-pulse rounded-lg border border-zinc-200 bg-white"
              key={item}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
