"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { logout } from "@/lib/admin/actions";
import { resources } from "@/lib/admin/resources";
import { secondary } from "./styles";

const links = [
  ["/admin", "Dashboard"],
  ["/admin/profile", "Profile"],
  ...Object.entries(resources).map(([key, r]) => [`/admin/${key}`, r.label]),
];

export default function Sidebar({ email }) {
  const pathname = usePathname();

  return (
    <aside className="md:w-64 shrink-0 bg-stone-800 border-b md:border-b-0 md:border-r border-stone-700 p-6 space-y-6">
      <p className="text-2xl font-mono font-semibold">Admin</p>
      <nav aria-label="Admin" className="flex flex-wrap md:flex-col gap-1">
        {links.map(([href, label]) => {
          const active = href === "/admin" ? pathname === href : pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? "page" : undefined}
              className={`px-3 py-2 ${active ? "bg-light-red text-stone-950 font-semibold" : "text-stone-300 hover:bg-stone-700"}`}
            >
              {label}
            </Link>
          );
        })}
      </nav>
      <div className="space-y-3">
        <p className="text-sm text-stone-300 break-all">{email}</p>
        <Link href="/" className="block underline text-sm">View website</Link>
        <form action={logout}>
          <button className={secondary}>Sign out</button>
        </form>
      </div>
    </aside>
  );
}