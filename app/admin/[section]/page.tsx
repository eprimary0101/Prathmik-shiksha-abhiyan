import { notFound } from "next/navigation";
import Link from "next/link";
import { requireAdmin, isAdminSection, sectionConfig, canManageSection } from "@/lib/admin";
import { createRecord } from "@/app/admin/actions";
export const dynamic = "force-dynamic";

export default async function SectionPage({ params, searchParams }: { params: Promise<{ section: string }>; searchParams: Promise<{ saved?: string; error?: string }> }) {
  const { section } = await params;
  const { saved, error: formError } = await searchParams;
  if (!isAdminSection(section)) notFound();
  const config = sectionConfig[section];
  const { db, profile } = await requireAdmin();
  const canWrite = canManageSection(profile.role, section);
  if (!canWrite) return <main className="admin-content"><div className="error">Your staff role does not have access to this module.</div></main>;
  const snapshot = await db.collection(section).orderBy("created_at", "desc").limit(100).get();
  const rows = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })) as Record<string, unknown>[];
  return <main className="admin-content">
    <div className="page-title"><div><span className="eyebrow">MANAGE RECORDS</span><h1>{config.title}</h1><p>{config.description}</p></div><span className="pill">{rows.length} shown</span></div>
    {saved && <div className="notice">Record saved successfully.</div>}
    {formError && <div className="error">The record could not be saved. Check required fields and database configuration.</div>}
    <section className="panel"><h2>Add {config.singular.toLowerCase()}</h2>
      <form action={createRecord.bind(null, section)} className="record-form">
        {config.fields.map((field) => <div key={field.name} className="field"><label htmlFor={field.name}>{field.label}{("required" in field && field.required) ? " *" : ""}</label>
          {("type" in field && field.type === "select") ? <select id={field.name} name={field.name} defaultValue={field.options[0]}>{field.options.map((option) => <option key={option} value={option}>{option.replaceAll("_", " ")}</option>)}</select>
          : ("type" in field && field.type === "textarea") ? <textarea id={field.name} name={field.name} />
          : <input id={field.name} name={field.name} type={"type" in field && field.type ? field.type : "text"} required={"required" in field && field.required} step={"type" in field && field.type === "number" ? "0.01" : undefined} />}
        </div>)}
        <div className="wide"><button className="btn" type="submit">Save {config.singular} →</button></div>
      </form>
    </section>
    <section className="panel"><h2>Recent {config.title.toLowerCase()}</h2>
      {rows.length === 0 ? <div className="empty">No records yet. Add your first {config.singular.toLowerCase()} above.</div> :
      <div className="table-wrap"><table><thead><tr>{config.columns.map((col) => <th key={col}>{col.replaceAll("_", " ")}</th>)}<th>Action</th></tr></thead>
        <tbody>{rows.map((row, index) => <tr key={String(row.id || index)}>{config.columns.map((col) => <td key={col}>{col === "created_at" || col.endsWith("_on") || col.endsWith("_date") ? String(row[col] || "").slice(0, 10) : col === "amount" || col === "budget" ? Number(row[col] || 0).toLocaleString("en-IN") : (row[col] === null || row[col] === undefined || row[col] === "" ? "—" : String(row[col]))}</td>)}<td><Link className="text-link" href={"/admin/" + section + "/" + String(row.id)}>Edit</Link></td></tr>)}</tbody>
      </table></div>}
    </section>
  </main>;
}
