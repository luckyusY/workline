"use client";

import { useActionState } from "react";
import { login } from "@/lib/actions";
import { FormMessage, SubmitButton } from "@/components/forms/FormBits";

export function LoginForm() {
  const [state, action] = useActionState(login, {});
  return (
    <form action={action} className="mt-8 space-y-4 rounded-2xl border border-line bg-white p-6">
      <div>
        <label htmlFor="password" className="label">
          Password
        </label>
        <input id="password" name="password" type="password" required autoComplete="current-password" className="field" />
      </div>
      <FormMessage state={state} />
      <SubmitButton className="btn-primary w-full">Sign in</SubmitButton>
    </form>
  );
}
