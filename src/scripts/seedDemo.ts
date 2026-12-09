import 'dotenv/config'
import { prisma } from '@/lib/prisma'

async function main() {
  const groupId = 'final-demo'

  const participants = [
    { id: 'final-demo-kassim', name: 'Kassim' },
    { id: 'final-demo-alex', name: 'Alex' },
    { id: 'final-demo-john', name: 'John' },
  ]

  const expenses = [
    {
      id: 'final-demo-dinner',
      title: 'Dinner',
      amount: 9000,
      paidById: 'final-demo-kassim',
    },
    {
      id: 'final-demo-lunch',
      title: 'Lunch',
      amount: 3000,
      paidById: 'final-demo-alex',
    },
    {
      id: 'final-demo-parking',
      title: 'Parking',
      amount: 3000,
      paidById: 'final-demo-john',
    },
  ]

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
        create: participants,
      },
      expenses: {
        create: expenses.map((expense) => ({
          ...expense,
          splitMode: 'EVENLY',
          paidFor: {
            create: participants.map((participant) => ({
              participantId: participant.id,
              shares: 1,
            })),
          },
        })),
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
