import type { InsurerAdapter } from "./base";
import type { LeadPayload, QuoteInput } from "@/types/quote";

function quote(input: QuoteInput) {
  const hybridFactor = input.car.fuelType === "hybrid" ? 0.96 : 1;
  const leaseFactor = input.car.ownership === "leased" ? 1.1 : 1;
  const roadsideFactor = input.coveragePreferences.roadside ? 1.08 : 1;
  const youngFactor = input.person.age < 30 ? 1.18 : 1;
  return Math.round(3400 * hybridFactor * leaseFactor * roadsideFactor * youngFactor);
}

export const mockGamma: InsurerAdapter = {
  key: "mock-gamma",
  displayName: "GF Demo",
  async getQuote(input: QuoteInput) {
    const annual = quote(input);
    return {
      insurerKey: "mock-gamma",
      insurerName: "GF Demo",
      productName: "Bil Basis",
      monthlyPrice: Math.round(annual / 12),
      annualPrice: annual,
      currency: "DKK",
      deductible: Math.max(2500, input.coveragePreferences.deductiblePreference),
      coverageSummary: ["Ansvar", input.coveragePreferences.roadside ? "Vejhjælp" : "Ingen vejhjælp"],
      disclaimers: ["Mock quote", "Dækninger skal valideres hos partner"],
      sourceType: "mock",
      deepLink: "https://example.com/gf-demo",
      status: "ok"
    };
  },
  async sendLead(payload: LeadPayload) {
    return { delivered: true, reference: `GAMMA-${payload.quoteRequestId}` };
  }
};
