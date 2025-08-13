export default function LibraryPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-xl font-semibold">Library</h1>
      <section className="space-y-2">
        <h2 className="font-medium">Playlists</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="rounded-lg p-4 bg-neutral-50 dark:bg-neutral-900 h-28" />
          ))}
        </div>
      </section>
      <section className="space-y-2">
        <h2 className="font-medium">Your videos</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="rounded-lg p-4 bg-neutral-50 dark:bg-neutral-900 h-28" />
          ))}
        </div>
      </section>
    </div>
  );
}