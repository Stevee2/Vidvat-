import VideoCard from "@/components/VideoCard";

export default async function ResultsPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await searchParams;
  const query = typeof sp.search_query === "string" ? sp.search_query : "";
  const results = Array.from({ length: 12 }).map((_, i) => ({
    id: `result-${i + 1}`,
    title: `Result ${i + 1} for "${query}"`,
    channel: `channel-${(i % 5) + 1}`,
  }));

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-semibold">Results for: {query || "(empty)"}</h1>
      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {results.map((v) => (
          <VideoCard key={v.id} id={v.id} title={v.title} channel={v.channel} />
        ))}
      </div>
    </div>
  );
}