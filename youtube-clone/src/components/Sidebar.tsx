"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/shorts", label: "Shorts" },
  { href: "/subscriptions", label: "Subscriptions" },
  { href: "/library", label: "Library" },
  { href: "/history", label: "History" },
  { href: "/watch-later", label: "Watch later" },
  { href: "/explore", label: "Explore" },
  { href: "/live", label: "Live" },
  { href: "/notifications", label: "Notifications" },
  { href: "/premium", label: "Premium" },
  { href: "/upload", label: "Upload" },
  { href: "/settings", label: "Settings" },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden md:block w-56 shrink-0 border-r border-neutral-200 dark:border-neutral-800 h-[calc(100vh-57px)] sticky top-[57px] overflow-y-auto">
      <nav className="p-2 space-y-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`block rounded-md px-3 py-2 hover:bg-neutral-100 dark:hover:bg-neutral-900 ${isActive ? "bg-neutral-100 dark:bg-neutral-900 font-medium" : ""}`}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}