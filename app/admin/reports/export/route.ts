import { getCurrentStaff } from "@/lib/admin";
export const runtime="nodejs";
function csvCell(value:unknown){return '"'+String(value??"").replaceAll('"','""')+'"';}
export async function GET(){
 const staff=await getCurrentStaff();
 if(!staff)return new Response("Unauthorized",{status:401});
 if(!["admin","finance"].includes(staff.profile.role))return new Response("Forbidden",{status:403});
 const [donations,expenses]=await Promise.all([
  staff.db.collection("donations").orderBy("donated_on","desc").limit(10000).get(),
  staff.db.collection("expenses").orderBy("spent_on","desc").limit(10000).get()
 ]);
 const lines=["TYPE,DATE,DESCRIPTION_OR_CAMPAIGN,CATEGORY_OR_METHOD,AMOUNT,CURRENCY,STATUS,REFERENCE"];
 for(const doc of donations.docs){const row=doc.data();lines.push(["DONATION",row.donated_on,row.campaign,row.payment_method,row.amount,row.currency||"INR",row.status,row.transaction_reference].map(csvCell).join(","));}
 for(const doc of expenses.docs){const row=doc.data();lines.push(["EXPENSE",row.spent_on,row.description,row.category,row.amount,"INR",row.status,row.reference_number].map(csvCell).join(","));}
 return new Response("\uFEFF"+lines.join("\r\n"),{headers:{"Content-Type":"text/csv; charset=utf-8","Content-Disposition":'attachment; filename="prathmik-financial-report.csv"',"Cache-Control":"no-store"}});
}
