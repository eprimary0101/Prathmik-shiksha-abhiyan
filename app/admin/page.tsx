import { requireAdmin } from "@/lib/admin";
import Link from "next/link";
export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const { db, profile } = await requireAdmin();
  const tables = ["students", "volunteers", "donors", "donations", "expenses", "programs"] as const;
  const countSnapshots = await Promise.all(tables.map((table) => db.collection(table).count().get()));
  const counts = countSnapshots.map((snapshot) => snapshot.data().count);
  const [donationsSnap, expensesSnap] = await Promise.all([
    db.collection("donations").where("status", "==", "received").limit(5000).get(),
    db.collection("expenses").where("status", "==", "paid").limit(5000).get()
  ]);
  const income = donationsSnap.docs.filter((doc) => (doc.data().currency || "INR") === "INR").reduce((sum, doc) => sum + Number(doc.data().amount || 0), 0);
  const spent = expensesSnap.docs.reduce((sum, doc) => sum + Number(doc.data().amount || 0), 0);
  const stats = [
    ["Students", counts[0], "Learner records", "/admin/students"],
    ["Volunteers", counts[1], "Volunteer records", "/admin/volunteers"],
    ["Donors", counts[2], "Donor relationships", "/admin/donors"],
    ["Programs", counts[5], "Education initiatives", "/admin/programs"]
  ];
  return <main className="admin-content">
    <div className="page-title"><div><span className="eyebrow">ORGANISATION OVERVIEW</span><h1>Welcome{profile.full_name ? ", " + profile.full_name.split(" ")[0] : ""}.</h1><p>Here is a snapshot of your organisation's records.</p></div><Link className="btn btn-small" href="/admin/students">Manage records →</Link></div>
    <section className="stat-grid">{stats.map(([label, value, sub, href]) => <Link href={String(href)} className="stat-card" key={String(label)}><small>{label}</small><strong>{Number(value).toLocaleString("en-IN")}</strong><small>{sub}</small></Link>)}</section>
    <section className="stat-grid"><div className="stat-card"><small>Recorded donations · INR</small><strong>₹{income.toLocaleString("en-IN")}</strong><small>Received donations only</small></div><div className="stat-card"><small>Recorded expenses · INR</small><strong>₹{spent.toLocaleString("en-IN")}</strong><small>Paid expenses only</small></div><div className="stat-card"><small>Donation entries</small><strong>{counts[3].toLocaleString("en-IN")}</strong><small>All recorded statuses</small></div><div className="stat-card"><small>Expense entries</small><strong>{counts[4].toLocaleString("en-IN")}</strong><small>All recorded statuses</small></div></section>
    <section className="panel"><h2>Quick actions</h2><div style={{display:"flex",gap:10,flexWrap:"wrap"}}><Link className="btn btn-small" href="/admin/students">Add student</Link><Link className="btn btn-small" href="/admin/volunteers">Add volunteer</Link><Link className="btn btn-small" href="/admin/donations">Record donation</Link><Link className="btn btn-small btn-outline" href="/admin/expenses">Record expense</Link></div></section>
    <section className="panel"><h2>Financial reporting note</h2><p className="section-copy" style={{fontSize:12}}>Dashboard totals are based only on records entered into this system. They are not bank balances, audited statements or tax receipts. Reconcile them with bank statements and supporting documents before publishing or using them for compliance.</p></section>
  </main>;
}
