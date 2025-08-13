import Link from "next/link";

interface VideoCardProps {
  id: string;
  title: string;
  channel: string;
}

export default function VideoCard({ id, title, channel }: VideoCardProps) {
  return (
    <div className="space-y-2">
      <Link href={`/watch/${id}`} className="block aspect-video bg-neutral-200 dark:bg-neutral-800 rounded-lg" />
      <div className="flex gap-3">
        <div className="h-9 w-9 rounded-full bg-neutral-200 dark:bg-neutral-800" />
        <div className="space-y-1">
          <Link href={`/watch/${id}`} className="block font-medium leading-snug line-clamp-2">{title}</Link>
          <Link href={`/channel/${channel}`} className="text-sm text-neutral-500 hover:underline">{channel}</Link>
        </div>
      </div>
    </div>
  );
}