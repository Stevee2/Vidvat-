export default function PremiumPage() {
  return (
    <div className="space-y-4 max-w-3xl">
      <h1 className="text-2xl font-semibold">Premium</h1>
      <p className="text-neutral-600 dark:text-neutral-400">
        Enjoy ad-free videos, background play, and downloads. This is a placeholder for a Premium upsell page.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="rounded-lg p-6 bg-neutral-50 dark:bg-neutral-900">
            <div className="font-medium mb-2">Plan {i + 1}</div>
            <div className="text-sm text-neutral-500">Feature details</div>
          </div>
        ))}
      </div>
    </div>
  );
}