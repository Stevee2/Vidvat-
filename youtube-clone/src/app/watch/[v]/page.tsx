export default async function WatchPage({ params }: { params: Promise<{ v: string }> }) {
  const { v } = await params;
  return (
    <div className="space-y-4">
      <div className="aspect-video bg-black/5 dark:bg-white/5 rounded-lg" />
      <h1 className="text-xl font-semibold">Watching: {v}</h1>
      <div className="text-sm text-neutral-500">Channel name • 123,456 views • 1 day ago</div>
      <p className="whitespace-pre-line text-sm leading-6 bg-neutral-50 dark:bg-neutral-900 p-4 rounded-lg">
        This is a placeholder for the video description. It would include links, chapters, and more.
      </p>
      <section className="space-y-2">
        <h2 className="font-medium">Comments</h2>
        <div className="space-y-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="p-3 rounded-md bg-neutral-50 dark:bg-neutral-900" />
          ))}
        </div>
      </section>
    </div>
  );
}