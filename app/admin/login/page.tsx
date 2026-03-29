import { LoginForm } from "./LoginForm";

export default function AdminLoginPage() {
  return (
    <main className="mx-auto max-w-md space-y-4">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-sky-700">Admin</p>
        <h1 className="mt-2 text-3xl font-bold">Log ind</h1>
      </div>
      <LoginForm />
    </main>
  );
}
