import { ResultsClient } from "@/app/components/ResultsClient";

export default function ResultPage() {
  return (
    <main className="space-y-6">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-sky-700">Resultater</p>
        <h1 className="mt-2 text-3xl font-bold">Dine tilbud</h1>
      </div>
      <ResultsClient />
    </main>
  );
}
