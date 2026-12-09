import 'dotenv/config'
import { prisma } from '@/lib/prisma'

async function main() {
  const groupId = 'final-demo'

  await prisma.group.upsert({
    where: { id: groupId },
    update: {},
    create: {
      id: groupId,
      name: 'CIS 285 Final Demo',
      information: 'Close Group feature demonstration',
      currency: '$',
      currencyCode: 'USD',
      isClosed: false,
      participants: {
        create: [
          { id: 'final-demo-kassim', name: 'Kassim' },
          { id: 'final-demo-alex', name: 'Alex' },
          { id: 'final-demo-john', name: 'John' },
        ],
      },
      expenses: {
        create: {
          id: 'final-demo-dinner',
          title: 'Dinner',
          amount: 9000,
          paidById: 'final-demo-kassim',
          splitMode: 'EVENLY',
          paidFor: {
            create: [
              { participantId: 'final-demo-kassim', shares: 1 },
              { participantId: 'final-demo-alex', shares: 1 },
              { participantId: 'final-demo-john', shares: 1 },
            ],
          },
        },
      },
    },
  })

  console.log('Demo group is ready.')
  console.log('Group ID: final-demo')
  console.log('Open: /groups/final-demo')
}

main()
  .catch((error) => {
    console.error(error)
    process.exitCode = 1
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
