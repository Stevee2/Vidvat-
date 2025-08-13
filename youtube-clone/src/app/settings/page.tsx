export default function SettingsPage() {
  return (
    <div className="space-y-6 max-w-2xl">
      <h1 className="text-xl font-semibold">Settings</h1>
      <div className="space-y-4 p-4 rounded-lg bg-neutral-50 dark:bg-neutral-900">
        <label className="flex items-center gap-3">
          <input type="checkbox" />
          <span>Enable dark theme</span>
        </label>
        <label className="flex items-center gap-3">
          <input type="checkbox" />
          <span>Autoplay next video</span>
        </label>
        <label className="flex items-center gap-3">
          <input type="checkbox" />
          <span>Allow notifications</span>
        </label>
      </div>
    </div>
  );
}