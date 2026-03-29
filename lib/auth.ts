import { cookies } from "next/headers";

const COOKIE_NAME = "admin_session";

export function isAdminAuthenticated() {
  const cookieStore = cookies();
  return cookieStore.get(COOKIE_NAME)?.value === "ok";
}

export function setAdminCookie() {
  cookies().set(COOKIE_NAME, "ok", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 8
  });
}

export function clearAdminCookie() {
  cookies().set(COOKIE_NAME, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    expires: new Date(0)
  });
}
