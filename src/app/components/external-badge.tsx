import { Cloud } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { SimpleTooltip } from '@/app/components/ui/simple-tooltip'
import { cn } from '@/lib/utils'

interface ExternalBadgeProps {
  isExternal?: boolean
  className?: string
}

export function ExternalBadge({ isExternal, className }: ExternalBadgeProps) {
  const { t } = useTranslation()

  if (!isExternal) {
    return null
  }

  const label = t('external.notInLibrary')

  return (
    <SimpleTooltip text={label}>
      <Cloud
        role="img"
        aria-label={label}
        data-testid="external-badge"
        className={cn('size-3.5 shrink-0 text-muted-foreground', className)}
      />
    </SimpleTooltip>
  )
}
