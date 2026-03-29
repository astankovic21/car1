import { NextResponse } from "next/server";
import { adapters } from "@/lib/adapters";
import { prisma } from "@/lib/db";
import { leadSchema } from "@/lib/validation";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = leadSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json({ error: "Ugyldigt lead" }, { status: 400 });
    }

    const adapter = adapters.find((item) => item.key === parsed.data.insurerKey);
    if (!adapter?.sendLead) {
      return NextResponse.json({ error: "Ingen lead-adapter fundet" }, { status: 404 });
    }

    const partnerResponse = await adapter.sendLead(parsed.data);

    await prisma.lead.create({
      data: {
        quoteRequestId: parsed.data.quoteRequestId,
        selectedInsurerKey: parsed.data.insurerKey,
        contactName: parsed.data.name,
        contactEmail: parsed.data.email,
        contactPhone: parsed.data.phone,
        deliveryMethod: "api",
        sentAt: new Date(),
        leadStatus: partnerResponse.delivered ? "delivered" : "failed",
        partnerResponse
      }
    });

    return NextResponse.json({
      ok: true,
      message: `Lead sendt til ${parsed.data.insurerKey}`,
      partnerResponse
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Serverfejl" }, { status: 500 });
  }
}
