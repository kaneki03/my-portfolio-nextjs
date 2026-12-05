"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { deleteRecord } from "@/lib/admin/actions";
import { secondary } from "./styles";

export default function DeleteButton({ resourceKey, id, title }) {
  const router = useRouter();
  const [pending, start] = useTransition();

  function onClick() {
    if (!window.confirm(`Delete "${title}"? This cannot be undone.`)) return;
    start(async () => {
      const result = await deleteRecord(resourceKey, id);
      if (result.error) window.alert(result.error);
      else router.refresh();
    });
  }

  return (
    <button type="button" onClick={onClick} disabled={pending} className={secondary}>
      {pending ? "Deleting..." : "Delete"}
    </button>
  );
}