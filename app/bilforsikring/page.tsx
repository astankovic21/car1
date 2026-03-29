import { QuoteForm } from "@/app/components/QuoteForm";

export default function CarInsurancePage() {
  return (
    <main className="space-y-8">
      <div className="space-y-3">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-sky-700">Bilforsikring</p>
        <h1 className="text-3xl font-bold">Beregn og sammenlign tilbud</h1>
        <p className="max-w-2xl text-slate-600">
          Udfyld formularen. Demoen henter mock-tilbud, gemmer dem i databasen og viser den billigste øverst.
        </p>
      </div>
      <QuoteForm />
    </main>
  );
}
