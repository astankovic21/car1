"use client";

import { useEffect, useMemo, useState } from "react";

type ApiResponse = {
  quoteRequestId: string;
  results: {
    insurerKey: string;
    insurerName: string;
    productName: string;
    monthlyPrice?: number;
    annualPrice?: number;
    deductible?: number;
    coverageSummary?: string[];
    disclaimers?: string[];
    deepLink?: string;
    status: string;
    score: number;
  }[];
};

export function ResultsClient() {
  const [data, setData] = useState<ApiResponse | null>(null);
  const [leadStatus, setLeadStatus] = useState<string | null>(null);
  const [contact, setContact] = useState({ name: "Demo Bruger", email: "demo@example.com", phone: "+4511122233" });

  useEffect(() => {
    const raw = sessionStorage.getItem("quote-results");
    if (raw) setData(JSON.parse(raw));
  }, []);

  const cheapest = useMemo(() => data?.results?.[0]?.insurerKey, [data]);

  async function sendLead(insurerKey: string) {
    if (!data) return;
    setLeadStatus("Sender lead...");
    const response = await fetch("/api/leads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        quoteRequestId: data.quoteRequestId,
        insurerKey,
        ...contact
      })
    });
    const json = await response.json();
    setLeadStatus(json.message ?? "Færdig");
  }

  if (!data) {
    return <p>Ingen resultater fundet. Gå tilbage og udfyld formularen først.</p>;
  }

  return (
    <div className="space-y-6">
      <div className="rounded-[2rem] bg-white p-6 shadow-sm ring-1 ring-slate-200">
        <h2 className="text-lg font-semibold">Kontaktoplysninger til lead-demo</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          <input value={contact.name} onChange={(e) => setContact((prev) => ({ ...prev, name: e.target.value }))} placeholder="Navn" />
          <input value={contact.email} onChange={(e) => setContact((prev) => ({ ...prev, email: e.target.value }))} placeholder="E-mail" />
          <input value={contact.phone} onChange={(e) => setContact((prev) => ({ ...prev, phone: e.target.value }))} placeholder="Telefon" />
        </div>
        {leadStatus ? <p className="mt-3 text-sm text-slate-600">{leadStatus}</p> : null}
      </div>

      {data.results.map((result) => (
        <div key={result.insurerKey} className="rounded-[2rem] bg-white p-6 shadow-sm ring-1 ring-slate-200">
          <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <h3 className="text-2xl font-bold">{result.insurerName}</h3>
                {cheapest === result.insurerKey ? (
                  <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">Billigst</span>
                ) : null}
              </div>
              <p className="text-slate-600">{result.productName}</p>
              <div className="flex flex-wrap gap-2">
                {(result.coverageSummary ?? []).map((item) => (
                  <span key={item} className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-700">{item}</span>
                ))}
              </div>
              <ul className="text-sm text-slate-500">
                {(result.disclaimers ?? []).map((item) => <li key={item}>• {item}</li>)}
              </ul>
            </div>
            <div className="min-w-[220px] space-y-3 rounded-2xl bg-slate-50 p-4">
              <p className="text-sm text-slate-500">Pris</p>
              <p className="text-3xl font-bold">{result.monthlyPrice} kr/md</p>
              <p className="text-sm text-slate-500">{result.annualPrice} kr/år · selvrisiko {result.deductible} kr</p>
              <div className="flex flex-col gap-2">
                <button onClick={() => sendLead(result.insurerKey)} className="rounded-xl bg-slate-900 px-4 py-3 text-white">Send lead</button>
                {result.deepLink ? (
                  <a href={result.deepLink} target="_blank" className="rounded-xl border border-slate-300 px-4 py-3 text-center">
                    Gå til partner
                  </a>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
