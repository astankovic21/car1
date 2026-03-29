import { prisma, ensureSeedData } from "@/lib/db";
import { clearAdminCookie } from "@/lib/auth";

async function logout() {
  "use server";
  clearAdminCookie();
}

export default async function AdminPage() {
  await ensureSeedData();

  const [quotes, leads, insurers] = await Promise.all([
    prisma.quoteRequest.findMany({ orderBy: { createdAt: "desc" }, include: { results: true }, take: 20 }),
    prisma.lead.findMany({ orderBy: { createdAt: "desc" }, take: 20 }),
    prisma.insurer.findMany({ orderBy: { displayName: "asc" } })
  ]);

  return (
    <main className="space-y-8">
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-sky-700">Admin</p>
          <h1 className="mt-2 text-3xl font-bold">Dashboard</h1>
        </div>
        <form action={logout}>
          <button className="rounded-xl border border-slate-300 px-4 py-2">Log ud</button>
        </form>
      </div>

      <section className="grid gap-4 md:grid-cols-3">
        <StatCard label="Quote requests" value={String(quotes.length)} />
        <StatCard label="Leads" value={String(leads.length)} />
        <StatCard label="Aktive selskaber" value={String(insurers.filter((item) => item.active).length)} />
      </section>

      <section className="rounded-[2rem] bg-white p-6 shadow-sm ring-1 ring-slate-200">
        <h2 className="text-xl font-semibold">Selskaber</h2>
        <div className="mt-4 grid gap-3 md:grid-cols-3">
          {insurers.map((insurer) => (
            <div key={insurer.key} className="rounded-2xl border border-slate-200 p-4">
              <p className="font-semibold">{insurer.displayName}</p>
              <p className="text-sm text-slate-500">{insurer.integrationType}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-[2rem] bg-white p-6 shadow-sm ring-1 ring-slate-200">
        <h2 className="text-xl font-semibold">Seneste quotes</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead className="text-slate-500">
              <tr>
                <th className="pb-3 pr-4">Tid</th>
                <th className="pb-3 pr-4">ID</th>
                <th className="pb-3 pr-4">Status</th>
                <th className="pb-3 pr-4">Resultater</th>
              </tr>
            </thead>
            <tbody>
              {quotes.map((quote) => (
                <tr key={quote.id} className="border-t border-slate-100">
                  <td className="py-3 pr-4">{quote.createdAt.toLocaleString("da-DK")}</td>
                  <td className="py-3 pr-4 font-mono text-xs">{quote.id}</td>
                  <td className="py-3 pr-4">{quote.status}</td>
                  <td className="py-3 pr-4">{quote.results.length}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="rounded-[2rem] bg-white p-6 shadow-sm ring-1 ring-slate-200">
        <h2 className="text-xl font-semibold">Seneste leads</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead className="text-slate-500">
              <tr>
                <th className="pb-3 pr-4">Tid</th>
                <th className="pb-3 pr-4">Selskab</th>
                <th className="pb-3 pr-4">Navn</th>
                <th className="pb-3 pr-4">E-mail</th>
                <th className="pb-3 pr-4">Status</th>
              </tr>
            </thead>
            <tbody>
              {leads.map((lead) => (
                <tr key={lead.id} className="border-t border-slate-100">
                  <td className="py-3 pr-4">{lead.createdAt.toLocaleString("da-DK")}</td>
                  <td className="py-3 pr-4">{lead.selectedInsurerKey}</td>
                  <td className="py-3 pr-4">{lead.contactName}</td>
                  <td className="py-3 pr-4">{lead.contactEmail}</td>
                  <td className="py-3 pr-4">{lead.leadStatus}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[2rem] bg-white p-6 shadow-sm ring-1 ring-slate-200">
      <p className="text-sm text-slate-500">{label}</p>
      <p className="mt-3 text-3xl font-bold">{value}</p>
    </div>
  );
}
