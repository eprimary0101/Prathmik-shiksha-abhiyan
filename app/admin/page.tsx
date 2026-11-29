import {requireAdmin} from "@/lib/admin";
import Link from "next/link";
export const dynamic="force-dynamic";
export default async function DashboardPage(){
 const {db,profile}=await requireAdmin();
 const role=profile.role;
 const allowed:Record<string,string[]>={admin:["students","volunteers","donors","donations","expenses","programs"],finance:["donors","donations","expenses"],educator:["students","programs"],coordinator:["students","volunteers","programs"]};
 const tables=allowed[role]||[];
 const counts=await Promise.all(tables.map(async table=>({table,count:(await db.collection(table).count().get()).data().count})));
 const countFor=(name:string)=>counts.find(x=>x.table===name)?.count||0;
 let income:number|null=null,spent:number|null=null;
 if(role==="admin"||role==="finance"){
  const [ds,es]=await Promise.all([db.collection("donations").where("status","==","received").limit(5000).get(),db.collection("expenses").where("status","==","paid").limit(5000).get()]);
  income=ds.docs.filter(x=>(x.data().currency||"INR")==="INR").reduce((s,x)=>s+Number(x.data().amount||0),0);
  spent=es.docs.reduce((s,x)=>s+Number(x.data().amount||0),0);
 }
 const moduleOptions:[string,string][]=[["Students","students"],["Volunteers","volunteers"],["Donors","donors"],["Donations","donations"],["Programs","programs"],["Expenses","expenses"]];
 const moduleLinks=moduleOptions.filter(([,table])=>tables.includes(table));
 const money=role==="admin"||role==="finance";
 return <main className="admin-content"><div className="page-title"><div><span className="eyebrow">ORGANISATION OVERVIEW</span><h1>Welcome{profile.full_name?", "+profile.full_name.split(" ")[0]:""}.</h1><p>Your role: {role}. Here is a snapshot of the records available to you.</p></div><Link className="btn btn-small" href={"/admin/"+(moduleLinks[0]?.[1]||"")}>Manage records →</Link></div>
 <section className="stat-grid">{moduleLinks.slice(0,4).map(([label,table])=><Link href={"/admin/"+table} className="stat-card" key={table}><small>{label}</small><strong>{countFor(table).toLocaleString("en-IN")}</strong><small>Records</small></Link>)}</section>
 {money&&<section className="stat-grid"><div className="stat-card"><small>Recorded donations · INR</small><strong>₹{(income||0).toLocaleString("en-IN")}</strong><small>Received donation entries</small></div><div className="stat-card"><small>Recorded expenses · INR</small><strong>₹{(spent||0).toLocaleString("en-IN")}</strong><small>Paid expense entries</small></div><div className="stat-card"><small>Donation entries</small><strong>{countFor("donations").toLocaleString("en-IN")}</strong><small>All recorded statuses</small></div><div className="stat-card"><small>Expense entries</small><strong>{countFor("expenses").toLocaleString("en-IN")}</strong><small>All recorded statuses</small></div></section>}
 <section className="panel"><h2>Quick actions</h2><div style={{display:"flex",gap:10,flexWrap:"wrap"}}>{moduleLinks.map(([label,table])=><Link className="btn btn-small" href={"/admin/"+table} key={table}>Open {label.toLowerCase()}</Link>)}{money&&<Link className="btn btn-small btn-outline" href="/admin/reports">Financial reports</Link>}</div></section>
 {money&&<section className="panel"><h2>Financial reporting note</h2><p className="section-copy" style={{fontSize:12}}>Dashboard totals are based only on records entered into this system. They are not bank balances, audited statements or tax receipts. Reconcile them with bank statements and supporting documents before publishing or using them for compliance.</p></section>}
 </main>;
}
