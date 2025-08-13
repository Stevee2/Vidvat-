export default function ShortsPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-xl font-semibold">Shorts</h1>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {Array.from({ length: 18 }).map((_, i) => (
          <div key={i} className="aspect-[9/16] bg-neutral-200 dark:bg-neutral-800 rounded-lg" />
        ))}
      </div>
    </div>
  );
}