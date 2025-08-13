export default function ExplorePage() {
  const categories = ["Trending", "Music", "Gaming", "Movies", "News", "Sports", "Learning", "Fashion & Beauty"];
  return (
    <div className="space-y-4">
      <h1 className="text-xl font-semibold">Explore</h1>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {categories.map((c) => (
          <div key={c} className="rounded-lg p-6 bg-neutral-50 dark:bg-neutral-900 text-center font-medium">
            {c}
          </div>
        ))}
      </div>
    </div>
  );
}