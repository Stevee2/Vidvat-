import VideoCard from "@/components/VideoCard";

const demoVideos = Array.from({ length: 24 }).map((_, i) => ({
  id: `demo-${i + 1}`,
  title: `Sample Video Title ${i + 1}`,
  channel: `channel-${(i % 6) + 1}`,
}));

export default function Home() {
  return (
    <div className="space-y-4">
      <h1 className="text-xl font-semibold">Home</h1>
      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {demoVideos.map((v) => (
          <VideoCard key={v.id} id={v.id} title={v.title} channel={v.channel} />
        ))}
      </div>
    </div>
  );
}
