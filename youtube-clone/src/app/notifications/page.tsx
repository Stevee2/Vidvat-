export default function NotificationsPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-xl font-semibold">Notifications</h1>
      <div className="space-y-3">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="h-20 rounded-md bg-neutral-50 dark:bg-neutral-900" />
        ))}
      </div>
    </div>
  );
}