import { getGroupExpenses } from '@/lib/api'
import { getBalances } from '@/lib/balances'
import { prisma } from '@/lib/prisma'
import { baseProcedure } from '@/trpc/init'
import { TRPCError } from '@trpc/server'
import { z } from 'zod'

export const closeGroupProcedure = baseProcedure
  .input(z.object({ groupId: z.string().min(1) }))
  .mutation(async ({ input: { groupId } }) => {
    const group = await prisma.group.findUnique({
      where: { id: groupId },
    })

    if (!group) {
      throw new TRPCError({
        code: 'NOT_FOUND',
        message: 'Group not found',
      })
    }

    if (group.isClosed) {
      return group
    }

    const expenses = await getGroupExpenses(groupId)
    const balances = getBalances(expenses)

    const hasOutstandingBalances = Object.values(balances).some(
      (balance) => balance.total !== 0,
    )

    if (hasOutstandingBalances) {
      throw new TRPCError({
        code: 'BAD_REQUEST',
        message: 'All balances must be settled before closing the group',
      })
    }

    return prisma.group.update({
      where: { id: groupId },
      data: { isClosed: true },
    })
  })
