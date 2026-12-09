import { prisma } from '@/lib/prisma'
import { baseProcedure } from '@/trpc/init'
import { TRPCError } from '@trpc/server'
import { z } from 'zod'

export const reopenGroupProcedure = baseProcedure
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

    return prisma.group.update({
      where: { id: groupId },
      data: { isClosed: false },
    })
  })
