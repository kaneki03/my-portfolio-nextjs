export default function ArtLoading() {
  return (
    <div role="status" aria-label="Loading artwork" className="space-y-12 motion-safe:animate-pulse">
      <div className="space-y-4">
        <div className="h-12 w-72 max-w-full rounded-full bg-stone-800" />
        <div className="h-4 w-96 max-w-full rounded-full bg-stone-900" />
      </div>
      <div className="h-56 rounded-3xl bg-stone-900" />
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {Array.from({ length: 8 }, (_, i) => (
          <div key={i} className="aspect-4/5 rounded-3xl bg-stone-900" />
        ))}
      </div>
    </div>
  );
}