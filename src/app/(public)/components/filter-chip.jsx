import Link from "next/link";

export default function FilterChip({ href, active = false, count, children }) {
  return (
    <Link
      href={href}
      scroll={false}
      aria-current={active ? "true" : undefined}
      className={`inline-flex min-h-10 items-center gap-2 rounded-full border px-4 text-sm transition ${
        active
          ? "border-light-red bg-linear-to-tl from-dark-red to-light-red font-semibold text-stone-950 shadow-lg shadow-dark-red/40"
          : "border-stone-700 text-stone-300 hover:border-light-red hover:text-stone-50"
      }`}
    >
      {children}
      {count !== undefined && (
        <span
          className={`rounded-full px-2 text-xs ${
            active ? "bg-stone-950 text-stone-50" : "bg-stone-800 text-stone-300"
          }`}
        >
          {count}
        </span>
      )}
    </Link>
  );
}