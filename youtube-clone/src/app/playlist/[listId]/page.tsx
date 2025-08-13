export default async function PlaylistPage({ params }: { params: Promise<{ listId: string }> }) {
  const { listId } = await params;
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold">Playlist {listId}</h1>
        <div className="text-sm text-neutral-500">42 videos • Updated today</div>
      </div>
      <div className="grid gap-3">
        {Array.from({ length: 20 }).map((_, i) => (
          <div key={i} className="h-20 rounded-md bg-neutral-50 dark:bg-neutral-900" />
        ))}
      </div>
    </div>
  );
}