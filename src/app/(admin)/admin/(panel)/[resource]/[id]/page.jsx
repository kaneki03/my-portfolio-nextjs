import { notFound } from "next/navigation";
import RecordForm from "../../../../components/record-form";
import { heading } from "../../../../components/styles";
import { requireAdmin } from "@/lib/admin/auth";
import { getResource } from "@/lib/admin/resources";

export default async function EditPage({ params }) {
  const { resource: key, id } = await params;
  const resource = getResource(key);
  if (!resource) notFound();

  const { supabase } = await requireAdmin();
  const { data } = await supabase.from(key).select("*").eq("id", id).maybeSingle();
  if (!data) notFound();

  return (
    <>
      <h1 className={heading}>Edit {resource.singular}</h1>
      <RecordForm key={data.id} resourceKey={key} fields={resource.fields} record={data} backHref={`/admin/${key}`} />
    </>
  );
}