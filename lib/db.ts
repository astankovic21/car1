import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

export const prisma = globalForPrisma.prisma ?? new PrismaClient();

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}

export async function ensureSeedData() {
  const count = await prisma.insurer.count();
  if (count > 0) return;

  await prisma.insurer.createMany({
    data: [
      { key: "mock-alpha", displayName: "Tryg Demo", integrationType: "mock", active: true },
      { key: "mock-beta", displayName: "Topdanmark Demo", integrationType: "mock", active: true },
      { key: "mock-gamma", displayName: "GF Demo", integrationType: "mock", active: true }
    ]
  });
}
