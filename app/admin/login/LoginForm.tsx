"use client";

import { useFormState } from "react-dom";
import { loginAction } from "./actions";

export function LoginForm() {
  const [state, action] = useFormState(loginAction, undefined);

  return (
    <form action={action} className="space-y-5 rounded-[2rem] bg-white p-8 shadow-sm ring-1 ring-slate-200">
      <div>
        <label htmlFor="password">Admin password</label>
        <input id="password" name="password" type="password" placeholder="demo123" />
      </div>
      {state?.error ? <p className="text-sm text-red-600">{state.error}</p> : null}
      <button className="rounded-xl bg-slate-900 px-5 py-3 text-white" type="submit">Log ind</button>
    </form>
  );
}
