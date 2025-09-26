import { PrismaClient, RiskBand } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const demo = await prisma.user.upsert({
    where: { email: 'demo@easywealth.ai' },
    update: {},
    create: {
      email: 'demo@easywealth.ai',
      name: 'Demo Investor',
      profile: {
        create: {
          riskBand: RiskBand.Balanced,
          income: 1800000,
          expenses: 900000,
          goals: {
            retirementAge: 55,
            childrenEducation: true
          },
          answers: {
            dependents: 2,
            tolerance: 'Moderate',
            goals: ['Retirement', 'Travel']
          }
        }
      },
      scenarios: {
        create: [
          {
            inputs: {
              sip: { monthlyInvestment: 15000, annualReturn: 12, durationYears: 15 }
            },
            outputs: {
              corpus: 6834386,
              recommendation: 'Continue SIP, review annually.'
            }
          }
        ]
      },
      insights: {
        create: [
          {
            title: 'Rebalance Reminder',
            body: 'Equity allocation exceeded band. Review and rebalance to maintain target risk.',
            tags: ['rebalance', 'equity']
          },
          {
            title: 'Tax Harvest Window',
            body: 'Book long-term losses before March 31 for tax efficiency.',
            tags: ['tax', 'planning']
          }
        ]
      },
      watchlist: {
        create: {
          items: {
            indices: ['nifty-50', 'sensex'],
            equities: ['tcs', 'hdfcbank'],
            crypto: ['btc-usd']
          }
        }
      }
    }
  });

  console.log('Seeded demo user', demo.email);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
