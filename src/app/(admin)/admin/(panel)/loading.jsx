export default function AdminLoading() {
  return (
    <div role="status" className="flex min-h-[60vh] flex-col items-center justify-center gap-4">
      <div aria-hidden="true" className="size-12 rounded-full border-4 border-stone-800 border-t-light-red motion-safe:animate-spin" />
      <p className="text-sm text-stone-300">Loading...</p>
    </div>
  );
}