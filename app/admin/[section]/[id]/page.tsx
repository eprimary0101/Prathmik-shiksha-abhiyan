import { notFound, redirect } from "next/navigation";
import Link from "next/link";
import { requireAdmin, isAdminSection, sectionConfig, canManageSection } from "@/lib/admin";
import { updateRecord } from "@/app/admin/actions";
export const dynamic = "force-dynamic";

export default async function EditRecordPage({ params, searchParams }: { params: Promise<{ section: string; id: string }>; searchParams: Promise<{ error?: string }> }) {
  const { section, id } = await params;
  const { error } = await searchParams;
  if (!isAdminSection(section)) notFound();
  const config = sectionConfig[section];
  const { db, profile } = await requireAdmin();
  if (!canManageSection(profile.role, section)) redirect("/unauthorized");
  const recordSnap = await db.collection(section).doc(id).get();
  if (!recordSnap.exists) notFound();
  const record = recordSnap.data() || {};
  return <main className="admin-content">
    <div className="page-title"><div><span className="eyebrow">EDIT RECORD</span><h1>Edit {config.singular}</h1><p>Update the information and save your changes.</p></div><Link className="btn btn-outline btn-small" href={"/admin/" + section}>← Back to {config.title}</Link></div>
    {error && <div className="error">The record could not be updated. Check the fields and try again.</div>}
    <section className="panel"><form action={updateRecord.bind(null, section, id)} className="record-form">
      {config.fields.map((field) => <div key={field.name} className="field"><label htmlFor={field.name}>{field.label}{("required" in field && field.required) ? " *" : ""}</label>
        {("type" in field && field.type === "select") ? <select id={field.name} name={field.name} defaultValue={String(record[field.name] || field.options[0])}>{field.options.map((option) => <option key={option} value={option}>{option.replaceAll("_", " ")}</option>)}</select>
        : ("type" in field && field.type === "textarea") ? <textarea id={field.name} name={field.name} defaultValue={String(record[field.name] || "")} />
        : <input id={field.name} name={field.name} type={"type" in field && field.type ? field.type : "text"} defaultValue={String(record[field.name] ?? "")} required={"required" in field && field.required} step={"type" in field && field.type === "number" ? "0.01" : undefined} />}
      </div>)}
      <div className="wide" style={{display:"flex",gap:10}}><button className="btn" type="submit">Save changes →</button><Link className="btn btn-outline" href={"/admin/" + section}>Cancel</Link></div>
    </form></section>
  </main>;
}
