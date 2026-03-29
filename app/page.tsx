import Link from "next/link";

const bullets = [
  "1 formular for bilforsikring",
  "3 mock-selskaber og ranking af billigste tilbud",
  "Database persistence med Prisma",
  "Leadflow og admin-dashboard"
];

export default function HomePage() {
  return (
    <main className="space-y-12">
      <section className="grid gap-8 rounded-[2rem] bg-white p-8 shadow-sm ring-1 ring-slate-200 md:grid-cols-[1.2fr_0.8fr] md:p-12">
        <div className="space-y-5">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-sky-700">Bilforsikring MVP</p>
          <h1 className="text-4xl font-bold tracking-tight md:text-5xl">Sammenlign priser og fang leads i ét flow.</h1>
          <p className="max-w-2xl text-lg text-slate-600">
            Denne demo viser, hvordan din portal kan se ud med formular, resultatside, lead-knapper og et simpelt adminpanel.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/bilforsikring" className="rounded-xl bg-slate-900 px-5 py-3 text-white">Se kundeoplevelsen</Link>
            <Link href="/admin/login" className="rounded-xl border border-slate-300 px-5 py-3">Åbn admin</Link>
          </div>
        </div>
        <div className="rounded-[2rem] bg-slate-900 p-6 text-slate-50">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-sky-300">Indhold</p>
          <ul className="mt-5 space-y-3 text-sm text-slate-200">
            {bullets.map((bullet) => (
              <li key={bullet} className="rounded-2xl border border-slate-700 px-4 py-3">{bullet}</li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
