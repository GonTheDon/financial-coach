import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  await prisma.user.upsert({
    where: { email: "demo@easywealth.ai" },
    update: {},
    create: {
      email: "demo@easywealth.ai",
      name: "Demo User",
      profile: {
        create: {
          income: 1800000,
          expenses: 900000,
          goals: { primary: "Retire at 50", secondary: "Fund children's education" },
          answers: { drawdownTolerance: "Medium", riskComfort: "Balanced" },
          riskBand: "Balanced",
        },
      },
      scenarios: {
        create: [
          {
            inputs: { sip: { monthlyInvestment: 15000, annualReturn: 11, durationYears: 15 } },
            outputs: { finalValue: 6500000, totalInvestment: 2700000 },
          },
        ],
      },
      insights: {
        create: [
          {
            title: "Increase equity SIP",
            body: "Rising cash surplus allows you to increase monthly equity SIP by ₹5,000 without breaching risk guardrails.",
            tags: ["cashflow", "equity"],
          },
          {
            title: "Top up gold allocation",
            body: "Current allocation is below 7%. Add sovereign gold bonds to hedge currency shocks.",
            tags: ["diversification"],
          },
        ],
      },
      watchlist: {
        create: {
          items: ["NIFTY50", "SENSEX", "USDINR", "BTCUSD"],
        },
      },
    },
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
