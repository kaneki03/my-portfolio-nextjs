import RecordForm from "../../../components/record-form";
import { heading } from "../../../components/styles";
import { requireAdmin } from "@/lib/admin/auth";
import { profileResource } from "@/lib/admin/resources";

export default async function ProfilePage() {
  const { supabase } = await requireAdmin();
  const { data, error } = await supabase.from("profile").select("*").eq("id", 1).single();
  if (error) throw new Error(error.message);

  return (
    <>
      <h1 className={heading}>Profile</h1>
      <RecordForm resourceKey="profile" fields={profileResource.fields} record={data} />
    </>
  );
}