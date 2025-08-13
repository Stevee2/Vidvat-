export default function WatchLaterPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-xl font-semibold">Watch later</h1>
      <div className="space-y-3">
        {Array.from({ length: 12 }).map((_, i) => (
          <div key={i} className="h-20 rounded-md bg-neutral-50 dark:bg-neutral-900" />
        ))}
      </div>
    </div>
  );
}