'use client'

import { Button } from '@/components/ui/button'
import { useToast } from '@/components/ui/use-toast'
import { trpc } from '@/trpc/client'
import { useCurrentGroup } from './current-group-context'

export function GroupStatus() {
  const { group, groupId } = useCurrentGroup()
  const { toast } = useToast()
  const utils = trpc.useUtils()

  const closeGroup = trpc.groups.close.useMutation()
  const reopenGroup = trpc.groups.reopen.useMutation()

  if (!group) return null

  const isClosed = group.isClosed
  const isPending = closeGroup.isPending || reopenGroup.isPending

  async function changeStatus() {
    if (
      !isClosed &&
      !window.confirm('Are you sure you want to close this group?')
    )
      return

    try {
      if (isClosed) {
        await reopenGroup.mutateAsync({ groupId })
      } else {
        await closeGroup.mutateAsync({ groupId })
      }

      await utils.groups.invalidate()

      toast({
        title: isClosed ? 'Group reopened' : 'Group closed',
        description: isClosed
          ? 'You can now modify expenses.'
          : 'All expenses are now read-only.',
      })
    } catch (error) {
      toast({
        title: 'Unable to change group status',
        description:
          error instanceof Error ? error.message : 'Please try again.',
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
        {isClosed ? 'Closed' : 'Open'}
      </span>

      <Button variant="outline" disabled={isPending} onClick={changeStatus}>
        {isPending
          ? 'Please wait...'
          : isClosed
            ? 'Reopen Group'
            : 'Close Group'}
      </Button>

      {isClosed && (
        <p className="text-sm text-muted-foreground">
          This group is closed. Reopen it to modify expenses.
        </p>
      )}
    </div>
  )
}
