const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function main() {
  const insurers = [
    { key: "mock-alpha", displayName: "Tryg Demo", integrationType: "mock" },
    { key: "mock-beta", displayName: "Topdanmark Demo", integrationType: "mock" },
    { key: "mock-gamma", displayName: "GF Demo", integrationType: "mock" }
  ];

  for (const insurer of insurers) {
    await prisma.insurer.upsert({
      where: { key: insurer.key },
      update: insurer,
      create: insurer
    });
  }
}

main().finally(() => prisma.$disconnect());
