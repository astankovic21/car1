import type { InsurerAdapter } from "./base";
import type { LeadPayload, QuoteInput } from "@/types/quote";

function quote(input: QuoteInput) {
  const mileageFactor = input.car.annualMileage > 20000 ? 1.14 : 1;
  const youngFactor = input.person.yearsLicensed < 3 ? 1.22 : 1;
  const claimsFactor = 1 + input.person.claimsLast5Years * 0.08;
  const glassFactor = input.coveragePreferences.glass ? 1.04 : 1;
  return Math.round(3600 * mileageFactor * youngFactor * claimsFactor * glassFactor);
}

export const mockBeta: InsurerAdapter = {
  key: "mock-beta",
  displayName: "Topdanmark Demo",
  async getQuote(input: QuoteInput) {
    const annual = quote(input);
    return {
      insurerKey: "mock-beta",
      insurerName: "Topdanmark Demo",
      productName: "Bil Favorit",
      monthlyPrice: Math.round(annual / 12),
      annualPrice: annual,
      currency: "DKK",
      deductible: input.coveragePreferences.deductiblePreference || 3000,
      coverageSummary: ["Ansvar", input.coveragePreferences.comprehensive ? "Kasko" : "Basis", "Glasskade"],
      disclaimers: ["Ikke bindende pris", "Mock partnerresponse"],
      sourceType: "mock",
      deepLink: "https://example.com/topdanmark-demo",
      status: "ok"
    };
  },
  async sendLead(payload: LeadPayload) {
    return { delivered: true, reference: `BETA-${payload.quoteRequestId}` };
  }
};
