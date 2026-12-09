import { getGroupExpenses } from '@/lib/api'
import { getBalances } from '@/lib/balances'
import { prisma } from '@/lib/prisma'
import { createTRPCRouter } from '@/trpc/init'
import { closeGroupProcedure } from './close.procedure'
import { reopenGroupProcedure } from './reopen.procedure'

jest.mock('superjson', () => ({
  __esModule: true,
  default: {
    registerCustom: jest.fn(),
    serialize: (value: unknown) => value,
    deserialize: (value: unknown) => value,
  },
}))

jest.mock('@/lib/prisma', () => ({
  prisma: {
    group: {
      findUnique: jest.fn(),
      update: jest.fn(),
    },
  },
}))

jest.mock('@/lib/api', () => ({
  getGroupExpenses: jest.fn(),
}))

jest.mock('@/lib/balances', () => ({
  getBalances: jest.fn(),
}))

const router = createTRPCRouter({
  close: closeGroupProcedure,
  reopen: reopenGroupProcedure,
})

const caller = router.createCaller({})

describe('Close and reopen group', () => {
  beforeEach(() => {
    jest.resetAllMocks()

    jest
      .mocked(prisma.group.findUnique)
      .mockResolvedValue({ id: 'group-1', isClosed: false } as never)

    jest.mocked(getGroupExpenses).mockResolvedValue([])
    jest.mocked(getBalances).mockReturnValue({})
  })

  it('closes a settled group', async () => {
    await caller.close({ groupId: 'group-1' })

    expect(prisma.group.update).toHaveBeenCalledWith({
      where: { id: 'group-1' },
      data: { isClosed: true },
    })
  })

  it('rejects closing a group with unpaid balances', async () => {
    jest.mocked(getBalances).mockReturnValue({
      alice: { paid: 6000, paidFor: 3000, total: 3000 },
      bob: { paid: 0, paidFor: 3000, total: -3000 },
    })

    await expect(caller.close({ groupId: 'group-1' })).rejects.toMatchObject({
      code: 'BAD_REQUEST',
    })

    expect(prisma.group.update).not.toHaveBeenCalled()
  })

  it('reopens a closed group', async () => {
    jest
      .mocked(prisma.group.findUnique)
      .mockResolvedValue({ id: 'group-1', isClosed: true } as never)

    await caller.reopen({ groupId: 'group-1' })

    expect(prisma.group.update).toHaveBeenCalledWith({
      where: { id: 'group-1' },
      data: { isClosed: false },
    })
  })

  it('rejects closing a nonexistent group', async () => {
    jest.mocked(prisma.group.findUnique).mockResolvedValue(null)

    await expect(
      caller.close({ groupId: 'missing-group' }),
    ).rejects.toMatchObject({
      code: 'NOT_FOUND',
    })
  })

  it('rejects reopening a nonexistent group', async () => {
    jest.mocked(prisma.group.findUnique).mockResolvedValue(null)

    await expect(
      caller.reopen({ groupId: 'missing-group' }),
    ).rejects.toMatchObject({
      code: 'NOT_FOUND',
    })
  })
})
