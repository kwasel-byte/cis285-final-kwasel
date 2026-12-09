import { ensureGroupIsOpen } from './group-status'
import { prisma } from './prisma'

jest.mock('./prisma', () => ({
  prisma: {
    group: {
      findUnique: jest.fn(),
    },
  },
}))

describe('Closed group protection', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('allows expense changes when the group is open', async () => {
    jest
      .mocked(prisma.group.findUnique)
      .mockResolvedValue({ isClosed: false } as never)

    await expect(ensureGroupIsOpen('group-1')).resolves.toBeUndefined()
  })

  it('blocks expense changes when the group is closed', async () => {
    jest
      .mocked(prisma.group.findUnique)
      .mockResolvedValue({ isClosed: true } as never)

    await expect(ensureGroupIsOpen('group-1')).rejects.toMatchObject({
      code: 'FORBIDDEN',
    })
  })

  it('rejects requests for a nonexistent group', async () => {
    jest.mocked(prisma.group.findUnique).mockResolvedValue(null)

    await expect(ensureGroupIsOpen('missing-group')).rejects.toMatchObject({
      code: 'NOT_FOUND',
    })
  })
})
