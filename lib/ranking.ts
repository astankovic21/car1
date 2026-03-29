import type { QuoteResult } from "@/types/quote";

export function calculateScore(result: Omit<QuoteResult, "score">): number {
  const price = result.annualPrice ?? 999999;
  const deductiblePenalty = Math.round((result.deductible ?? 0) / 100);
  const coverageBonus = (result.coverageSummary?.length ?? 0) * 50;
  return price + deductiblePenalty - coverageBonus;
}

export function sortResults(results: QuoteResult[]) {
  return [...results].sort((a, b) => a.score - b.score);
}
