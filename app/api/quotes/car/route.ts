import { NextResponse } from "next/server";
import { getCarQuotes } from "@/lib/orchestrator";
import { prisma, ensureSeedData } from "@/lib/db";
import { quoteSchema } from "@/lib/validation";

export async function POST(request: Request) {
  try {
    await ensureSeedData();
    const body = await request.json();
    const parsed = quoteSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json({ error: "Ugyldigt input", details: parsed.error.flatten() }, { status: 400 });
    }

    const quoteRequest = await prisma.quoteRequest.create({
      data: {
        insuranceType: parsed.data.insuranceType,
        inputJson: parsed.data,
        consentVersion: "v1",
        consentGivenAt: new Date(),
        status: "pending"
      }
    });

    const results = await getCarQuotes(parsed.data);

    await prisma.quoteResult.createMany({
      data: results.map((result) => ({
        quoteRequestId: quoteRequest.id,
        insurerKey: result.insurerKey,
        insurerName: result.insurerName,
        productName: result.productName,
        monthlyPrice: result.monthlyPrice,
        annualPrice: result.annualPrice,
        deductible: result.deductible,
        coverageJson: result.coverageSummary ?? [],
        disclaimersJson: result.disclaimers ?? [],
        sourceType: result.sourceType,
        sourceReference: result.deepLink,
        status: result.status,
        score: result.score,
        rawResponseJson: result
      }))
    });

    await prisma.quoteRequest.update({
      where: { id: quoteRequest.id },
      data: { status: "completed" }
    });

    return NextResponse.json({ quoteRequestId: quoteRequest.id, results });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Serverfejl" }, { status: 500 });
  }
}
