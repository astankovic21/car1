export type QuoteInput = {
  insuranceType: "car";
  person: {
    age: number;
    zipCode: string;
    yearsLicensed: number;
    claimsLast5Years: number;
  };
  car: {
    plate?: string;
    make?: string;
    model?: string;
    year: number;
    fuelType: "petrol" | "diesel" | "hybrid" | "electric";
    annualMileage: number;
    ownership: "owned" | "leased";
  };
  coveragePreferences: {
    liability: boolean;
    comprehensive: boolean;
    roadside: boolean;
    driverCoverage: boolean;
    glass: boolean;
    deductiblePreference: number;
  };
  consents: {
    comparison: boolean;
    leadForwarding: boolean;
  };
};

export type QuoteResult = {
  insurerKey: string;
  insurerName: string;
  productName: string;
  monthlyPrice?: number;
  annualPrice?: number;
  currency: "DKK";
  deductible?: number;
  coverageSummary?: string[];
  disclaimers?: string[];
  sourceType: "api" | "partner-link" | "manual" | "mock";
  deepLink?: string;
  status: "ok" | "partial" | "unavailable";
  score: number;
};

export type LeadPayload = {
  quoteRequestId: string;
  insurerKey: string;
  name: string;
  email: string;
  phone: string;
};
