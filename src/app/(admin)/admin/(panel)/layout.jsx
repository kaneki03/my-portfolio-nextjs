import Sidebar from "../../components/sidebar";
import { requireAdmin } from "@/lib/admin/auth";

export default async function PanelLayout({ children }) {
  const { email } = await requireAdmin();

  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      <Sidebar email={email} />
      <main className="flex-1 min-w-0 px-6 py-8 md:px-16 md:py-16 space-y-8">{children}</main>
    </div>
  );
}