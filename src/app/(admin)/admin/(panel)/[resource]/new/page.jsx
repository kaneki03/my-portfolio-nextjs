import { notFound } from "next/navigation";
import RecordForm from "../../../../components/record-form";
import { heading } from "../../../../components/styles";
import { requireAdmin } from "@/lib/admin/auth";
import { getResource } from "@/lib/admin/resources";

export default async function NewPage({ params }) {
  const { resource: key } = await params;
  const resource = getResource(key);
  if (!resource) notFound();
  await requireAdmin();

  return (
    <>
      <h1 className={heading}>Add {resource.singular}</h1>
      <RecordForm key={key} resourceKey={key} fields={resource.fields} backHref={`/admin/${key}`} />
    </>
  );
}