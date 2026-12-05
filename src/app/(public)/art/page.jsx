import Image from "next/image";
import Form from "next/form";

import SampleImage from "@/app/assets/gener_logo.png";
import { getArtworks } from "@/lib/public-data";
import FilterBar from "../components/filter-bar";
import { routes } from "../constants";

export const metadata = {
  title: "Artwork | Gener Castillon",
  description:
    "Graphic design, digital illustration and traditional art by Gener Castillon.",
};

const TYPES = ["Graphic", "Digital", "Traditional"];

const details = (artwork) =>
  [...(artwork.medium ?? []), ...(artwork.tools ?? [])].join(" • ");

function matches(artwork, { type, year, q }) {
  const text = [
    artwork.title,
    artwork.type,
    artwork.year,
    artwork.purpose,
    details(artwork),
  ]
    .join(" ")
    .toLowerCase();

  return (
    (!type || artwork.type === type) &&
    (!year || String(artwork.year) === year) &&
    (!q || text.includes(q.toLowerCase()))
  );
}

function ArtworkCard({ artwork }) {
  return (
    <article className="group relative aspect-4/5 overflow-hidden rounded-3xl border border-stone-700/70 bg-stone-900 transition duration-300 hover:border-light-red/60 hover:shadow-2xl hover:shadow-dark-red/20 motion-safe:hover:-translate-y-1">
      <Image
        src={artwork.image ?? SampleImage}
        fill
        sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
        alt={artwork.title}
        className="object-cover transition duration-500 motion-safe:group-hover:scale-105"
      />
      <div className="absolute inset-x-0 bottom-0 space-y-1 bg-linear-to-t from-stone-950 via-stone-950/85 to-transparent p-6 pt-24">
        <p className="text-xs uppercase tracking-widest text-light-red">
          {[artwork.type, artwork.year].filter(Boolean).join(" • ")}
        </p>
        <h2 className="text-xl font-semibold text-stone-50">{artwork.title}</h2>
        {details(artwork) && (
          <p className="text-sm text-stone-300">{details(artwork)}</p>
        )}
        {artwork.purpose && (
          <p className="line-clamp-2 text-sm text-stone-400">
            {artwork.purpose}
          </p>
        )}
      </div>
      {artwork.image && (
        <a
          href={artwork.image}
          target="_blank"
          rel="noreferrer"
          aria-label={`View ${artwork.title} full size`}
          className="absolute inset-0 z-10 rounded-3xl"
        />
      )}
    </article>
  );
}

export default async function ArtPage({ searchParams }) {
  const params = await searchParams;
  const read = (key) => (typeof params[key] === "string" ? params[key] : "");
  const filters = {
    type: read("type"),
    year: read("year"),
    q: read("q").trim(),
    sort: read("sort"),
  };

  const artworks = await getArtworks();
  const years = [
    ...new Set(artworks.filter((a) => a.year).map((a) => String(a.year))),
  ]
    .sort()
    .reverse();

  const oldestFirst = filters.sort === "oldest";
  const results = artworks
    .filter((a) => matches(a, filters))
    .sort((a, b) => {
      const difference = (b.year ?? 0) - (a.year ?? 0);
      return oldestFirst ? -difference : difference;
    });

  return (
    <div className="space-y-12">
      <header className="relative isolate space-y-4">
        <div
          aria-hidden="true"
          className="absolute -top-16 left-0 -z-10 size-72 rounded-full bg-dark-red/30 blur-3xl md:size-96"
        />
        <p className="text-xs uppercase tracking-[0.3em] text-stone-400">
          The Artist
        </p>
        <h1 className="text-4xl font-mono font-semibold text-stone-50 sm:text-5xl xl:text-7xl">
          All{" "}
          <span className="bg-linear-to-r from-light-red to-stone-50 bg-clip-text text-transparent">
            artwork
          </span>
        </h1>
        <p className="max-w-2xl text-lg text-stone-300">
          Graphic design, digital illustration and traditional pieces.
        </p>
      </header>

      <section aria-label="Artwork" className="space-y-8">
        <FilterBar
          basePath={routes.ART_PAGE}
          filters={filters}
          placeholder="Search artwork"
          shown={results.length}
          total={artworks.length}
          tabs={{
            name: "type",
            options: ["", ...TYPES].map((value) => ({
              value,
              label: value || "All",
              count: artworks.filter((a) =>
                matches(a, { ...filters, type: value }),
              ).length,
            })),
          }}
          selects={[
            {
              name: "year",
              label: "Year",
              options: [
                { value: "", label: "All years" },
                ...years.map((y) => ({ value: y, label: y })),
              ],
            },
            {
              name: "sort",
              label: "Sort",
              options: [
                { value: "", label: "Newest first" },
                { value: "oldest", label: "Oldest first" },
              ],
            },
          ]}
        />

        {results.length === 0 ? (
          <p className="rounded-3xl border border-dashed border-stone-700 p-12 text-center text-stone-400">
            {artworks.length === 0
              ? "New artwork is coming soon."
              : "Nothing matches these filters."}
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {results.map((artwork) => (
              <ArtworkCard key={artwork.id} artwork={artwork} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
