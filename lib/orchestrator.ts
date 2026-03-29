import { adapters } from "@/lib/adapters";
import { calculateScore, sortResults } from "@/lib/ranking";
import type { QuoteInput, QuoteResult } from "@/types/quote";

export async function getCarQuotes(input: QuoteInput): Promise<QuoteResult[]> {
  const settled = await Promise.all(
    adapters.map(async (adapter) => {
      try {
        const result = await adapter.getQuote(input);
        return {
          ...result,
          score: calculateScore(result)
        } satisfies QuoteResult;
      } catch {
        return {
          insurerKey: adapter.key,
          insurerName: adapter.displayName,
          productName: "Ikke tilgængelig",
          currency: "DKK",
          disclaimers: ["Adapter-fejl"],
          sourceType: "mock",
          status: "unavailable",
          score: 999999
        } satisfies QuoteResult;
      }
    })
  );

  return sortResults(settled.filter((item) => item.status !== "unavailable"));
}
