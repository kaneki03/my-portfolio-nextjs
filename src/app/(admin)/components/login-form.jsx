"use client";

import { useActionState } from "react";
import { login } from "@/lib/admin/actions";
import { input, primary } from "./styles";

export default function LoginForm({ notice }) {
  const [state, action, pending] = useActionState(login, null);
  const message = state?.error ?? notice;

  return (
    <form action={action} className="space-y-4">
      <label className="block space-y-2">
        <span className="text-sm text-stone-300">Email</span>
        <input name="email" type="email" autoComplete="username" required className={input} />
      </label>
      <label className="block space-y-2">
        <span className="text-sm text-stone-300">Password</span>
        <input name="password" type="password" autoComplete="current-password" required className={input} />
      </label>
      {message && <p role="alert" className="text-light-red">{message}</p>}
      <button disabled={pending} className={`${primary} w-full`}>
        {pending ? "Signing in..." : "Sign in"}
      </button>
    </form>
  );
}