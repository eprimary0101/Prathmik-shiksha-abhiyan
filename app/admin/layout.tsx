import { requireAdmin } from "@/lib/admin";
import { AdminSidebar } from "@/components/admin-sidebar";
export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const { profile } = await requireAdmin();
  return <div className="admin-shell"><AdminSidebar name={profile.full_name || ""} role={profile.role}/><div className="admin-main"><header className="admin-top"><strong style={{fontSize:13,color:"#244431"}}>Organisation workspace</strong><small>Signed in as {profile.full_name || "Team member"}</small></header>{children}</div></div>;
}
