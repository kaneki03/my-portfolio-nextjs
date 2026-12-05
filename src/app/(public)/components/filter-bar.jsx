"use client";

import { useEffect, useRef, useTransition } from "react";
import { useRouter } from "next/navigation";

export default function FilterBar({ basePath, filters, tabs, selects, placeholder, shown, total }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const input = useRef(null);
  const timer = useRef(null);
  const latest = useRef(filters);

  // Keep in step with the URL, for example when the Back button is used
  const key = JSON.stringify(filters);
  useEffect(() => {
    latest.current = JSON.parse(key);
    if (document.activeElement !== input.current) input.current.value = latest.current.q;
  }, [key]);

  useEffect(() => () => clearTimeout(timer.current), []);

  function apply(changes) {
    clearTimeout(timer.current);
    const next = { ...latest.current, q: input.current.value.trim(), ...changes };
    latest.current = next;
    const query = new URLSearchParams(Object.entries(next).filter(([, v]) => v)).toString();
    startTransition(() => {
      router.replace(query ? `${basePath}?${query}` : basePath, { scroll: false });
    });
  }

  function onType() {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => apply({}), 350);
  }

  function clearAll() {
    input.current.value = "";
    apply(Object.fromEntries(Object.keys(filters).map((name) => [name, ""])));
  }

  const isFiltered = Object.values(filters).some(Boolean);

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        {/* Tabs */}
        <div className="flex max-w-full gap-1 self-start overflow-x-auto rounded-full border border-stone-700/70 bg-stone-900 p-1">
          {tabs.options.map((option) => {
            const active = filters[tabs.name] === option.value;
            return (
              <button
                key={option.label}
                type="button"
                aria-pressed={active}
                onClick={() => apply({ [tabs.name]: option.value })}
                className={`shrink-0 cursor-pointer rounded-full px-5 py-2 text-sm transition ${
                  active ? "bg-stone-50 font-semibold text-stone-950" : "text-stone-300 hover:text-stone-50"
                }`}
              >
                {option.label}
                <span className="ml-2 text-xs opacity-60">{option.count}</span>
              </button>
            );
          })}
        </div>

        {/* Search */}
        <label className="flex items-center gap-3 rounded-full border border-stone-700/70 bg-stone-900 px-5 py-3 focus-within:border-light-red lg:w-80">
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-4 shrink-0 text-stone-400">
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
          <input
            ref={input}
            type="search"
            defaultValue={filters.q}
            onChange={onType}
            placeholder={placeholder}
            aria-label={placeholder}
            className="w-full min-w-0 bg-transparent text-sm text-stone-50 outline-none [color-scheme:dark]"
          />
        </label>
      </div>

      {/* Count and dropdowns */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-stone-800 pb-4">
        <p role="status" className="text-sm text-stone-400">
          {pending ? "Updating..." : `Showing ${shown} of ${total}`}
        </p>
        <div className="flex flex-wrap items-center gap-2">
          {isFiltered && (
            <button type="button" onClick={clearAll} className="cursor-pointer px-3 text-sm font-semibold text-light-red hover:underline">
              Clear
            </button>
          )}
          {selects.map((select) => (
            <select
              key={select.name}
              aria-label={select.label}
              value={filters[select.name]}
              onChange={(e) => apply({ [select.name]: e.target.value })}
              className={`cursor-pointer rounded-full border bg-stone-950 px-4 py-2 text-sm text-stone-300 [color-scheme:dark] hover:border-light-red ${
                filters[select.name] ? "border-light-red" : "border-stone-700/70"
              }`}
            >
              {select.options.map((option) => (
                <option key={option.label} value={option.value}>{option.label}</option>
              ))}
            </select>
          ))}
        </div>
      </div>
    </div>
  );
}