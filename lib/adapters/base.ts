import type { LeadPayload, QuoteInput, QuoteResult } from "@/types/quote";

export interface InsurerAdapter {
  key: string;
  displayName: string;
  getQuote(input: QuoteInput): Promise<Omit<QuoteResult, "score">>;
  sendLead?(payload: LeadPayload): Promise<{ delivered: boolean; reference: string }>;
}
