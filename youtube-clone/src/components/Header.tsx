"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";

export default function Header() {
  const router = useRouter();
  const [query, setQuery] = useState("");

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = query.trim();
    if (trimmed.length === 0) return;
    router.push(`/results?search_query=${encodeURIComponent(trimmed)}`);
  }

  return (
    <header className="sticky top-0 z-40 bg-white dark:bg-black border-b border-neutral-200 dark:border-neutral-800">
      <div className="flex items-center gap-4 px-4 py-2 max-w-[1400px] mx-auto">
        <Link href="/" className="font-semibold text-lg">YouTube Clone</Link>
        <form onSubmit={onSubmit} className="flex-1 flex items-center max-w-xl gap-2 ml-auto">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search"
            className="w-full rounded-full border border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-900 px-4 py-2 focus:outline-none"
            aria-label="Search"
          />
          <button type="submit" className="px-4 py-2 rounded-full bg-neutral-200 dark:bg-neutral-800">Search</button>
        </form>
      </div>
    </header>
  );
}