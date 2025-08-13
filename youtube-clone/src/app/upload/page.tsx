export default function UploadPage() {
  return (
    <div className="space-y-6 max-w-2xl">
      <h1 className="text-xl font-semibold">Upload video</h1>
      <div className="space-y-4 p-4 rounded-lg bg-neutral-50 dark:bg-neutral-900">
        <div>
          <label className="block text-sm mb-1">Title</label>
          <input className="w-full rounded-md border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-950 px-3 py-2" />
        </div>
        <div>
          <label className="block text-sm mb-1">Description</label>
          <textarea className="w-full rounded-md border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-950 px-3 py-2 h-32" />
        </div>
        <button className="px-4 py-2 rounded-md bg-neutral-200 dark:bg-neutral-800">Upload</button>
      </div>
    </div>
  );
}