'use client'

import { Button } from '@/components/ui/button'
import { useToast } from '@/components/ui/use-toast'
import { trpc } from '@/trpc/client'
import { useTranslations } from 'next-intl'
import { useCurrentGroup } from './current-group-context'

export function GroupStatus() {
  const t = useTranslations('GroupStatus')
  const { group, groupId } = useCurrentGroup()
  const { toast } = useToast()
  const utils = trpc.useUtils()

  const closeGroup = trpc.groups.close.useMutation()
  const reopenGroup = trpc.groups.reopen.useMutation()

  if (!group) return null

  const isClosed = group.isClosed
  const isPending = closeGroup.isPending || reopenGroup.isPending

  async function changeStatus() {
    if (!isClosed && !window.confirm(t('confirm'))) return

    try {
      if (isClosed) {
        await reopenGroup.mutateAsync({ groupId })
      } else {
        await closeGroup.mutateAsync({ groupId })
      }

      await utils.groups.invalidate()

      toast({
        title: isClosed ? t('reopened') : t('closedSuccess'),
        description: isClosed
          ? t('reopenedDescription')
          : t('closedDescription'),
      })
    } catch (error) {
      toast({
        title: t('error'),
        description: error instanceof Error ? error.message : t('retry'),
        variant: 'destructive',
      })
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      <span
        className={
          isClosed
            ? 'rounded-full bg-gray-200 px-3 py-1 text-sm text-gray-800'
            : 'rounded-full bg-green-100 px-3 py-1 text-sm text-green-800'
        }
      >
        {isClosed ? t('closed') : t('open')}
      </span>

      <Button variant="outline" disabled={isPending} onClick={changeStatus}>
        {isPending ? t('pending') : isClosed ? t('reopen') : t('close')}
      </Button>

      {isClosed && (
        <p className="text-sm text-muted-foreground">{t('warning')}</p>
      )}
    </div>
  )
}
