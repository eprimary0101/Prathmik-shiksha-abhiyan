import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getAdminAuth, getAdminDb } from "@/lib/firebase/admin";

export type StaffRole = "admin" | "finance" | "educator" | "coordinator";
export type StaffProfile = { id: string; full_name: string; role: StaffRole; is_active: boolean };

export async function getCurrentStaff() {
  const sessionCookie = (await cookies()).get("__session")?.value;
  if (!sessionCookie) return null;
  try {
    const auth = getAdminAuth();
    const decoded = await auth.verifySessionCookie(sessionCookie, true);
    const db = getAdminDb();
    const staffSnap = await db.collection("staff").doc(decoded.uid).get();
    if (!staffSnap.exists) return null;
    const staff = staffSnap.data() || {};
    if (staff.is_active !== true || !["admin", "finance", "educator", "coordinator"].includes(String(staff.role))) return null;
    const profile: StaffProfile = {
      id: decoded.uid,
      full_name: String(staff.full_name || decoded.name || decoded.email || "Team member"),
      role: staff.role as StaffRole,
      is_active: true
    };
    return { db, user: decoded, profile };
  } catch {
    return null;
  }
}

export function isFirebaseAdminConfigured() {
  return Boolean(process.env.FIREBASE_SERVICE_ACCOUNT_JSON ||
    (process.env.FIREBASE_CLIENT_EMAIL && process.env.FIREBASE_PRIVATE_KEY &&
     (process.env.FIREBASE_PROJECT_ID || process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID)));
}

export async function requireAdmin() {
  if (!isFirebaseAdminConfigured()) redirect("/setup");
  const staff = await getCurrentStaff();
  if (!staff) redirect("/login");
  return staff;
}

export const sectionConfig = {
  students: { title:"Students",singular:"Student",description:"Student records and learning support.",columns:["full_name","grade","school_name","village","guardian_name","guardian_phone","status"],fields:[{name:"full_name",label:"Student name",required:true},{name:"grade",label:"Class / grade"},{name:"school_name",label:"School"},{name:"village",label:"Village / area"},{name:"guardian_name",label:"Parent / guardian"},{name:"guardian_phone",label:"Guardian phone"},{name:"status",label:"Status",type:"select",options:["active","inactive","completed"]}] },
  volunteers: { title:"Volunteers",singular:"Volunteer",description:"People who give their time and skills.",columns:["full_name","email","phone","skills","status"],fields:[{name:"full_name",label:"Full name",required:true},{name:"email",label:"Email",type:"email"},{name:"phone",label:"Phone"},{name:"skills",label:"Skills / interests"},{name:"status",label:"Status",type:"select",options:["applicant","active","inactive"]}] },
  donors: { title:"Donors",singular:"Donor",description:"Donor contact records and relationships.",columns:["full_name","organization","email","phone","created_at"],fields:[{name:"full_name",label:"Donor name",required:true},{name:"organization",label:"Organisation"},{name:"email",label:"Email",type:"email"},{name:"phone",label:"Phone"}] },
  donations: { title:"Donations",singular:"Donation",description:"Record contributions received by the organisation.",columns:["amount","currency","donated_on","payment_method","campaign","status"],fields:[{name:"amount",label:"Amount",type:"number",required:true},{name:"currency",label:"Currency",type:"select",options:["INR","USD"]},{name:"donated_on",label:"Date",type:"date",required:true},{name:"payment_method",label:"Payment method",type:"select",options:["bank_transfer","upi","cash","cheque","milaap","other"]},{name:"campaign",label:"Campaign / purpose"},{name:"status",label:"Status",type:"select",options:["received","pledged","refunded"]}] },
  programs: { title:"Programs",singular:"Program",description:"Education initiatives and programme activities.",columns:["name","status","start_date","end_date","budget"],fields:[{name:"name",label:"Program name",required:true},{name:"description",label:"Description",type:"textarea"},{name:"status",label:"Status",type:"select",options:["planned","active","completed","paused"]},{name:"start_date",label:"Start date",type:"date"},{name:"end_date",label:"End date",type:"date"},{name:"budget",label:"Budget (INR)",type:"number"}] },
  expenses: { title:"Expenses",singular:"Expense",description:"Track approved organisational expenditure.",columns:["description","category","amount","spent_on","payment_method","status"],fields:[{name:"description",label:"Description",required:true},{name:"category",label:"Category"},{name:"amount",label:"Amount (INR)",type:"number",required:true},{name:"spent_on",label:"Date",type:"date",required:true},{name:"payment_method",label:"Payment method"},{name:"status",label:"Status",type:"select",options:["paid","pending","cancelled"]}] }
} as const;

export type AdminSection = keyof typeof sectionConfig;
export function isAdminSection(value:string): value is AdminSection {
  return Object.prototype.hasOwnProperty.call(sectionConfig,value);
}
export function canManageSection(role:string,section:string) {
  return role==="admin" ||
    (role==="finance" && ["donations","donors","expenses"].includes(section)) ||
    (role==="educator" && ["students","programs"].includes(section)) ||
    (role==="coordinator" && ["students","volunteers","programs"].includes(section));
}
