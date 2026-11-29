"use server";

import { redirect } from "next/navigation";
import { requireAdmin, isAdminSection, sectionConfig, canManageSection } from "@/lib/admin";

function buildPayload(section: keyof typeof sectionConfig, formData: FormData) {
  const payload: Record<string, unknown> = {};
  for (const field of sectionConfig[section].fields) {
    const value = String(formData.get(field.name) || "").trim();
    if ("required" in field && field.required && !value) redirect("/admin/" + section + "?error=missing");
    if (!value) {
      if ("type" in field && field.type === "number") continue;
      payload[field.name] = null;
      continue;
    }
    if ("type" in field && field.type === "number") {
      const number = Number(value);
      if (!Number.isFinite(number) || number < 0) redirect("/admin/" + section + "?error=invalid");
      payload[field.name] = number;
    } else {
      payload[field.name] = value;
    }
  }
  return payload;
}

export async function createRecord(section: string, formData: FormData) {
  if (!isAdminSection(section)) throw new Error("Invalid record type.");
  const { db, profile } = await requireAdmin();
  if (!canManageSection(profile.role, section)) throw new Error("You do not have permission to add this record.");
  const now = new Date().toISOString();
  const payload = { ...buildPayload(section, formData), created_by: profile.id, created_at: now, updated_at: now };
  try {
    await db.collection(section).add(payload);
  } catch {
    redirect("/admin/" + section + "?error=save");
  }
  redirect("/admin/" + section + "?saved=1");
}

export async function updateRecord(section: string, id: string, formData: FormData) {
  if (!isAdminSection(section)) throw new Error("Invalid record type.");
  const { db, profile } = await requireAdmin();
  if (!canManageSection(profile.role, section)) throw new Error("You do not have permission to edit this record.");
  try {
    const ref = db.collection(section).doc(id);
    const snapshot = await ref.get();
    if (!snapshot.exists) redirect("/admin/" + section + "?error=notfound");
    await ref.update({ ...buildPayload(section, formData), updated_at: new Date().toISOString() });
  } catch {
    redirect("/admin/" + section + "/" + id + "?error=save");
  }
  redirect("/admin/" + section + "?saved=1");
}
