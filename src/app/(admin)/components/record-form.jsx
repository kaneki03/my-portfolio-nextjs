"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { BUCKET, mediaUrl } from "@/lib/supabase/media";
import { saveRecord } from "@/lib/admin/actions";
import { isFile } from "@/lib/admin/resources";
import { input, primary, secondary } from "./styles";

const MAX_BYTES = 10 * 1024 * 1024;

const initialValue = (field, record) => {
  const v = record?.[field.name];
  if (field.type === "checkbox") return Boolean(v);
  if (field.type === "list") return (v ?? []).join(", ");
  if (field.type === "month") return v ? String(v).slice(0, 7) : "";
  return v ?? "";
};

export default function RecordForm({ resourceKey, fields, record, backHref }) {
  const router = useRouter();
  const [values, setValues] = useState(() =>
    Object.fromEntries(fields.map((f) => [f.name, initialValue(f, record)]))
  );
  const [files, setFiles] = useState({});
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState(null);

  const set = (name, value) => {
    setValues((v) => ({ ...v, [name]: value }));
    setMessage(null);
  };

  async function onSubmit(event) {
    event.preventDefault();
    setBusy(true);
    setMessage(null);
    const supabase = createClient();
    const uploaded = [];
    const next = { ...values };

    try {
      // Files go straight from the browser to Supabase Storage
      for (const [name, file] of Object.entries(files)) {
        if (!file) continue;
        if (file.size > MAX_BYTES) throw new Error(`${file.name} is larger than 10 MB.`);
        const ext = file.name.split(".").pop().toLowerCase();
        const path = `${resourceKey}/${crypto.randomUUID()}.${ext}`;
        const { error } = await supabase.storage.from(BUCKET).upload(path, file);
        if (error) throw new Error(error.message);
        uploaded.push(path);
        next[name] = path;
      }

      const result = await saveRecord(resourceKey, record?.id ?? null, next);
      if (result.error) throw new Error(result.error);

      setValues(next);
      setFiles({});
      if (backHref) router.push(backHref);
      else setMessage({ text: "Saved." });
      router.refresh();
    } catch (e) {
      if (uploaded.length) await supabase.storage.from(BUCKET).remove(uploaded);
      setMessage({ error: true, text: e.message });
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="max-w-2xl space-y-6">
      {fields.map((field) => {
        const id = `field-${field.name}`;
        const value = values[field.name];

        if (field.type === "checkbox")
          return (
            <label key={field.name} className="flex items-center gap-3 min-h-11">
              <input type="checkbox" className="size-5" checked={value} onChange={(e) => set(field.name, e.target.checked)} />
              <span>{field.label}</span>
            </label>
          );

        const common = { id, value, required: field.required, className: input, onChange: (e) => set(field.name, e.target.value) };

        return (
          <div key={field.name} className="space-y-2">
            <label htmlFor={id} className="block text-sm text-stone-300">
              {field.label}
              {field.required && " *"}
            </label>

            {isFile(field) ? (
              <div className="space-y-3 border border-dashed border-stone-700 p-4">
                {value && field.type === "image" && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={mediaUrl(value)} alt={`Current ${field.label}`} className="max-h-48" />
                )}
                {value && field.type === "pdf" && (
                  <a href={mediaUrl(value)} target="_blank" rel="noreferrer" className="underline">View current file</a>
                )}
                <input
                  id={id}
                  type="file"
                  key={value}
                  accept={field.type === "pdf" ? "application/pdf" : "image/jpeg,image/png,image/webp,image/gif"}
                  onChange={(e) => setFiles((f) => ({ ...f, [field.name]: e.target.files[0] }))}
                  className="block w-full text-sm text-stone-300"
                />
                {value && (
                  <button type="button" className={secondary} onClick={() => set(field.name, "")}>
                    Remove file
                  </button>
                )}
              </div>
            ) : field.type === "textarea" ? (
              <textarea {...common} rows={field.rows ?? 4} />
            ) : field.type === "select" ? (
              <select {...common}>
                <option value="">Choose...</option>
                {field.options.map((o) => (
                  <option key={o} value={o}>{o}</option>
                ))}
              </select>
            ) : (
              <input {...common} type={field.type === "list" ? "text" : field.type} />
            )}

            {field.hint && <p className="text-sm text-stone-400">{field.hint}</p>}
          </div>
        );
      })}

      {message && (
        <p role={message.error ? "alert" : "status"} className={message.error ? "text-light-red" : "text-stone-300"}>
          {message.text}
        </p>
      )}
      <button disabled={busy} className={primary}>{busy ? "Saving..." : "Save"}</button>
    </form>
  );
}