import Link from "next/link";
import { requireAdmin } from "@/lib/admin/auth";
import { resources } from "@/lib/admin/resources";
import { heading } from "../../components/styles";

export default async function Dashboard() {
  const { supabase } = await requireAdmin();
  const cards = await Promise.all(
    Object.entries(resources).map(async ([key, resource]) => {
      const { count, error } = await supabase.from(key).select("*", { count: "exact", head: true });
      return { key, label: resource.label, count: error ? "!" : count };
    })
  );

  return (
    <>
      <h1 className={heading}>Dashboard</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {cards.map((card) => (
          <Link key={card.key} href={`/admin/${card.key}`} className="bg-stone-800 border border-stone-700 p-6 hover:opacity-80">
            <p className="text-sm text-stone-300">{card.label}</p>
            <p className="text-4xl font-semibold">{card.count}</p>
          </Link>
        ))}
      </div>
    </>
  );
}