import { prisma } from '@/lib/prisma'
import { TRPCError } from '@trpc/server'

export async function ensureGroupIsOpen(groupId: string) {
  const group = await prisma.group.findUnique({
    where: { id: groupId },
    select: { isClosed: true },
  })

  if (!group) {
    throw new TRPCError({
      code: 'NOT_FOUND',
      message: 'Group not found',
    })
  }

  if (group.isClosed) {
    throw new TRPCError({
      code: 'FORBIDDEN',
      message: 'This group is closed. Reopen it to modify expenses.',
    })
  }
}
