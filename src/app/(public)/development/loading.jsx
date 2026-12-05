export default function DevelopmentLoading() {
  return (
    <div role="status" aria-label="Loading projects" className="space-y-12 motion-safe:animate-pulse">
      <div className="space-y-4">
        <div className="h-12 w-72 max-w-full rounded-full bg-stone-800" />
        <div className="h-4 w-96 max-w-full rounded-full bg-stone-900" />
      </div>
      <div className="h-64 rounded-3xl bg-stone-900" />
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 6 }, (_, i) => (
          <div key={i} className="overflow-hidden rounded-3xl border border-stone-800">
            <div className="aspect-video bg-stone-800" />
            <div className="space-y-4 p-6">
              <div className="h-5 w-2/3 rounded-full bg-stone-800" />
              <div className="h-3 w-full rounded-full bg-stone-900" />
              <div className="h-3 w-4/5 rounded-full bg-stone-900" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}