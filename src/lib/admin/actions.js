"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { BUCKET } from "@/lib/supabase/media";
import { requireAdmin } from "./auth";
import { getResource, isFile, profileResource } from "./resources";

export async function login(_state, formData) {
  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({
    email: String(formData.get("email")),
    password: String(formData.get("password")),
  });
  if (error) return { error: "Wrong email or password." };
  redirect("/admin");
}

export async function logout() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/admin/login");
}

// Accept only fields listed in resources.js, converted to the right type.
function clean(fields, values) {
  const row = {};
  for (const field of fields) {
    const value = values[field.name];
    if (field.type === "checkbox") row[field.name] = Boolean(value);
    else if (field.type === "list")
      row[field.name] = String(value ?? "").split(",").map((v) => v.trim()).filter(Boolean);
    else {
      const s = String(value ?? "").trim();
      if (field.required && !s) throw new Error(`${field.label} is required.`);
      if (field.type === "number") {
        if (s && !Number.isInteger(Number(s))) throw new Error(`${field.label} must be a whole number.`);
        row[field.name] = s ? Number(s) : field.name === "sort_order" ? 0 : null;
      } else if (field.type === "month") {
        const m = s.slice(0, 7); // "2024-03-01" becomes "2024-03"
        if (s && !/^\d{4}-(0[1-9]|1[0-2])(-\d{2})?$/.test(s))
          throw new Error(`${field.label} must look like 2024-03.`);
        row[field.name] = m ? `${m}-01` : null;
      } else {
        if (field.type === "url" && s && !/^https?:\/\//i.test(s))
          throw new Error(`${field.label} must start with http:// or https://`);
        row[field.name] = s || null;
      }
    }
  }
  return row;
}

const slugify = (s) =>
  s.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

// resourceKey "profile" updates the single profile row.
export async function saveRecord(resourceKey, id, values) {
  const { supabase } = await requireAdmin();
  const isProfile = resourceKey === "profile";
  const resource = isProfile ? profileResource : getResource(resourceKey);
  if (!resource) return { error: "Unknown content type." };

  let row;
  try {
    row = clean(resource.fields, values);
  } catch (e) {
    return { error: e.message };
  }

  if (resourceKey === "posts") {
    row.slug = slugify(row.slug || row.title);
    if (!row.slug) return { error: "Please type a URL slug using letters or numbers." };
    // Date in Philippine time, formatted YYYY-MM-DD
    if (row.published && !row.published_at)
      row.published_at = new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Manila" });
  }

  const recordId = isProfile ? 1 : id;
  let old = null;
  if (recordId) {
    const { data, error } = await supabase.from(resourceKey).select("*").eq("id", recordId).single();
    if (error) return { error: "That record no longer exists." };
    old = data;
  }
  if (isProfile) row.updated_at = new Date().toISOString();

  const query = recordId
    ? supabase.from(resourceKey).update(row).eq("id", recordId)
    : supabase.from(resourceKey).insert(row);
  const { error } = await query.select("id").single();
  if (error) return { error: error.code === "23505" ? "That URL slug is already used." : error.message };

  // Delete files that were replaced or removed
  const stale = resource.fields
    .filter((f) => isFile(f) && old?.[f.name] && old[f.name] !== row[f.name])
    .map((f) => old[f.name]);
  if (stale.length) await supabase.storage.from(BUCKET).remove(stale);

  revalidatePath("/", "layout");
  return { ok: true };
}

export async function deleteRecord(resourceKey, id) {
  const { supabase } = await requireAdmin();
  const resource = getResource(resourceKey);
  if (!resource) return { error: "Unknown content type." };

  const { data, error } = await supabase.from(resourceKey).delete().eq("id", id).select("*").single();
  if (error) return { error: error.message };

  const files = resource.fields.filter((f) => isFile(f) && data[f.name]).map((f) => data[f.name]);
  if (files.length) await supabase.storage.from(BUCKET).remove(files);

  revalidatePath("/", "layout");
  return { ok: true };
}