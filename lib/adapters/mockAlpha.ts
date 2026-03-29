import type { InsurerAdapter } from "./base";
import type { LeadPayload, QuoteInput } from "@/types/quote";

function quote(input: QuoteInput) {
  const ageFactor = input.person.age < 25 ? 1.35 : input.person.age > 60 ? 1.08 : 1;
  const claimFactor = 1 + input.person.claimsLast5Years * 0.12;
  const electricFactor = input.car.fuelType === "electric" ? 0.92 : 1;
  const comprehensiveFactor = input.coveragePreferences.comprehensive ? 1.25 : 1;
  return Math.round(3900 * ageFactor * claimFactor * electricFactor * comprehensiveFactor);
}

export const mockAlpha: InsurerAdapter = {
  key: "mock-alpha",
  displayName: "Tryg Demo",
  async getQuote(input: QuoteInput) {
    const annual = quote(input);
    return {
      insurerKey: "mock-alpha",
      insurerName: "Tryg Demo",
      productName: "Bil Plus",
      monthlyPrice: Math.round(annual / 12),
      annualPrice: annual,
      currency: "DKK",
      deductible: Math.max(2500, input.coveragePreferences.deductiblePreference),
      coverageSummary: ["Ansvar", input.coveragePreferences.comprehensive ? "Kasko" : "Basis", input.coveragePreferences.roadside ? "Vejhjælp" : "Ingen vejhjælp"],
      disclaimers: ["Mock-tilbud", "Ikke bindende pris"],
      sourceType: "mock",
      deepLink: "https://example.com/tryg-demo",
      status: "ok"
    };
  },
  async sendLead(payload: LeadPayload) {
    return { delivered: true, reference: `ALPHA-${payload.quoteRequestId}` };
  }
};
