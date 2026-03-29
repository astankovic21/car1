"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { QuoteInput } from "@/types/quote";

const initialForm: QuoteInput = {
  insuranceType: "car",
  person: {
    age: 36,
    zipCode: "2100",
    yearsLicensed: 14,
    claimsLast5Years: 0
  },
  car: {
    plate: "AB12345",
    year: 2022,
    fuelType: "hybrid",
    annualMileage: 15000,
    ownership: "owned"
  },
  coveragePreferences: {
    liability: true,
    comprehensive: true,
    roadside: true,
    driverCoverage: false,
    glass: true,
    deductiblePreference: 3000
  },
  consents: {
    comparison: true,
    leadForwarding: true
  }
};

export function QuoteForm() {
  const [form, setForm] = useState<QuoteInput>(initialForm);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  function update(path: string, value: string | number | boolean) {
    setForm((prev) => {
      const next = structuredClone(prev);
      const keys = path.split(".");
      let ref: Record<string, unknown> = next as unknown as Record<string, unknown>;
      for (let i = 0; i < keys.length - 1; i++) {
        ref = ref[keys[i]] as Record<string, unknown>;
      }
      ref[keys[keys.length - 1]] = value;
      return next;
    });
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/quotes/car", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error ?? "Kunne ikke hente tilbud");
      }

      sessionStorage.setItem("quote-results", JSON.stringify(data));
      router.push("/bilforsikring/resultat");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Ukendt fejl");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-8 rounded-[2rem] bg-white p-8 shadow-sm ring-1 ring-slate-200">
      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-2">
          <label htmlFor="age">Alder</label>
          <input id="age" type="number" value={form.person.age} onChange={(e) => update("person.age", Number(e.target.value))} />
        </div>
        <div className="space-y-2">
          <label htmlFor="zipCode">Postnummer</label>
          <input id="zipCode" value={form.person.zipCode} onChange={(e) => update("person.zipCode", e.target.value)} />
        </div>
        <div className="space-y-2">
          <label htmlFor="yearsLicensed">År med kørekort</label>
          <input id="yearsLicensed" type="number" value={form.person.yearsLicensed} onChange={(e) => update("person.yearsLicensed", Number(e.target.value))} />
        </div>
        <div className="space-y-2">
          <label htmlFor="claims">Skader sidste 5 år</label>
          <input id="claims" type="number" value={form.person.claimsLast5Years} onChange={(e) => update("person.claimsLast5Years", Number(e.target.value))} />
        </div>
        <div className="space-y-2">
          <label htmlFor="plate">Registreringsnummer</label>
          <input id="plate" value={form.car.plate ?? ""} onChange={(e) => update("car.plate", e.target.value)} />
        </div>
        <div className="space-y-2">
          <label htmlFor="year">Bilens årgang</label>
          <input id="year" type="number" value={form.car.year} onChange={(e) => update("car.year", Number(e.target.value))} />
        </div>
        <div className="space-y-2">
          <label htmlFor="fuel">Brændstof</label>
          <select id="fuel" value={form.car.fuelType} onChange={(e) => update("car.fuelType", e.target.value)}>
            <option value="petrol">Benzin</option>
            <option value="diesel">Diesel</option>
            <option value="hybrid">Hybrid</option>
            <option value="electric">El</option>
          </select>
        </div>
        <div className="space-y-2">
          <label htmlFor="mileage">Årligt km-forbrug</label>
          <input id="mileage" type="number" value={form.car.annualMileage} onChange={(e) => update("car.annualMileage", Number(e.target.value))} />
        </div>
        <div className="space-y-2">
          <label htmlFor="ownership">Ejerforhold</label>
          <select id="ownership" value={form.car.ownership} onChange={(e) => update("car.ownership", e.target.value)}>
            <option value="owned">Ejet</option>
            <option value="leased">Leaset</option>
          </select>
        </div>
        <div className="space-y-2">
          <label htmlFor="deductible">Ønsket selvrisiko</label>
          <input id="deductible" type="number" value={form.coveragePreferences.deductiblePreference} onChange={(e) => update("coveragePreferences.deductiblePreference", Number(e.target.value))} />
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        {[
          ["Ansvar", "coveragePreferences.liability"],
          ["Kasko", "coveragePreferences.comprehensive"],
          ["Vejhjælp", "coveragePreferences.roadside"],
          ["Glasskade", "coveragePreferences.glass"]
        ].map(([label, path]) => (
          <label key={path} className="flex items-center gap-3 rounded-2xl border border-slate-200 p-4">
            <input
              type="checkbox"
              className="h-4 w-4"
              checked={Boolean(path.split(".").reduce((acc: unknown, key) => (acc as Record<string, unknown>)[key], form as unknown))}
              onChange={(e) => update(path, e.target.checked)}
            />
            <span>{label}</span>
          </label>
        ))}
      </div>

      <label className="flex items-center gap-3 rounded-2xl border border-slate-200 p-4">
        <input
          type="checkbox"
          className="h-4 w-4"
          checked={form.consents.leadForwarding}
          onChange={(e) => update("consents.leadForwarding", e.target.checked)}
        />
        <span>Jeg giver samtykke til sammenligning og videresendelse af lead</span>
      </label>

      {error ? <p className="text-sm text-red-600">{error}</p> : null}

      <button disabled={loading} className="rounded-xl bg-slate-900 px-5 py-3 text-white disabled:opacity-50" type="submit">
        {loading ? "Henter tilbud..." : "Se tilbud"}
      </button>
    </form>
  );
}
