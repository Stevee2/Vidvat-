import VideoCard from "@/components/VideoCard";

export default function SubscriptionsPage() {
  const subs = Array.from({ length: 16 }).map((_, i) => ({
    id: `sub-${i + 1}`,
    title: `From your subscriptions ${i + 1}`,
    channel: `sub-channel-${(i % 8) + 1}`,
  }));
  return (
    <div className="space-y-4">
      <h1 className="text-xl font-semibold">Subscriptions</h1>
      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {subs.map((v) => (
          <VideoCard key={v.id} id={v.id} title={v.title} channel={v.channel} />
        ))}
      </div>
    </div>
  );
}