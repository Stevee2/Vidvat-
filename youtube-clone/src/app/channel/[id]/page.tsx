export default async function ChannelPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return (
    <div className="space-y-6">
      <div className="h-40 w-full rounded-lg bg-neutral-200 dark:bg-neutral-800" />
      <div className="flex items-center gap-4">
        <div className="h-20 w-20 rounded-full bg-neutral-200 dark:bg-neutral-800" />
        <div>
          <h1 className="text-2xl font-semibold">Channel {id}</h1>
          <div className="text-sm text-neutral-500">1.23M subscribers • 123 videos</div>
        </div>
      </div>
      <div className="flex gap-4 border-b border-neutral-200 dark:border-neutral-800 pb-2">
        <span className="font-medium">Home</span>
        <span className="text-neutral-500">Videos</span>
        <span className="text-neutral-500">Playlists</span>
        <span className="text-neutral-500">About</span>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {Array.from({ length: 9 }).map((_, i) => (
          <div key={i} className="rounded-lg p-4 bg-neutral-50 dark:bg-neutral-900 h-28" />
        ))}
      </div>
    </div>
  );
}