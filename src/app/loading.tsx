export default function Loading() {
  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-red-500 px-6 py-4 shadow-md">
        <div className="h-7 w-32 animate-pulse rounded bg-red-400" />
        <div className="mt-1 h-4 w-44 animate-pulse rounded bg-red-400" />
      </header>

      <main className="mx-auto max-w-7xl px-4 py-6">
        <div className="grid grid-cols-3 gap-3 sm:grid-cols-5 lg:grid-cols-8">
          {Array.from({ length: 40 }).map((_, i) => (
            <div
              key={i}
              className="h-32 animate-pulse rounded-2xl bg-white"
            />
          ))}
        </div>
      </main>
    </div>
  );
}
