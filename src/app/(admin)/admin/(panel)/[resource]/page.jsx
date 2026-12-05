import Link from "next/link";
import { notFound } from "next/navigation";
import DeleteButton from "../../../components/delete-button";
import { heading, input, primary, secondary } from "../../../components/styles";
import { requireAdmin } from "@/lib/admin/auth";
import { getResource } from "@/lib/admin/resources";
import { mediaUrl } from "@/lib/supabase/media";

export default async function ListPage({ params, searchParams }) {
  const { resource: key } = await params;
  const resource = getResource(key);
  if (!resource) notFound();

  const { q = "" } = await searchParams;
  const { supabase } = await requireAdmin();
  const [column, ascending] = resource.orderBy;
  let query = supabase.from(key).select("*").order(column, { ascending });
  if (q) query = query.ilike(resource.titleField, `%${q}%`);
  const { data, error } = await query;
  if (error) throw new Error(error.message);

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className={heading}>{resource.label}</h1>
        <Link href={`/admin/${key}/new`} className={primary}>
          Add {resource.singular}
        </Link>
      </div>

      <form className="flex gap-3 max-w-md">
        <input
          type="search"
          name="q"
          defaultValue={q}
          placeholder="Search by title"
          aria-label="Search by title"
          className={input}
        />
        <button className={secondary}>Search</button>
      </form>

      {data.length === 0 ? (
        <p className="text-stone-300">
          {q ? "Nothing matches your search." : "Nothing here yet."}
        </p>
      ) : (
        <ul className="border-t border-stone-700">
          {data.map((row) => (
            <li
              key={row.id}
              className="flex flex-wrap items-center gap-4 py-4 border-b border-stone-700"
            >
              {resource.imageField &&
                (row[resource.imageField] ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={mediaUrl(row[resource.imageField])}
                    alt=""
                    className="size-16 object-cover"
                  />
                ) : (
                  <div className="size-16 bg-stone-800" />
                ))}
              <div className="flex-1 min-w-40">
                <p className="font-semibold">{row[resource.titleField]}</p>
                <p className="text-sm text-stone-300">
                  {resource.subtitle
                    .map((f) =>
                      f === "start_date" && row[f]
                        ? new Date(row[f]).toLocaleDateString("en-US", {
                            month: "short",
                            year: "numeric",
                            timeZone: "UTC",
                          })
                        : row[f],
                    )
                    .filter(Boolean)
                    .join(" • ")}
                </p>
              </div>
              {"published" in row && (
                <span className="text-sm text-stone-300">
                  {row.published ? "Published" : "Draft"}
                </span>
              )}
              <Link href={`/admin/${key}/${row.id}`} className={secondary}>
                Edit
              </Link>
              <DeleteButton
                resourceKey={key}
                id={row.id}
                title={row[resource.titleField]}
              />
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
