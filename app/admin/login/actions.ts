"use server";

import { redirect } from "next/navigation";
import { adminLoginSchema } from "@/lib/validation";
import { setAdminCookie } from "@/lib/auth";

export async function loginAction(_: { error?: string } | undefined, formData: FormData) {
  const parsed = adminLoginSchema.safeParse({ password: formData.get("password") });
  if (!parsed.success) {
    return { error: "Ugyldigt password" };
  }

  if (parsed.data.password !== (process.env.ADMIN_PASSWORD ?? "demo123")) {
    return { error: "Forkert password" };
  }

  setAdminCookie();
  redirect("/admin");
}
