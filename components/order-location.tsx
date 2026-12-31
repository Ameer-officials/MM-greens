'use client'

import { useId } from 'react'
import { Check, LoaderCircle, MapPin } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { LocationShareStatus } from '@/components/use-order-location'

type OrderLocationToggleProps = {
  enabled: boolean
  status: LocationShareStatus
  place: string | null
  onToggle: () => void
}

function statusCopy(enabled: boolean, status: LocationShareStatus, place: string | null) {
  if (!enabled) return 'Skipped — order sends without it.'
  if (status === 'locating') return 'Finding your location…'
  if (status === 'ready') {
    return place ? `${place} + map pin added` : 'Map pin added to your message.'
  }
  if (status === 'denied') {
    return 'Permission blocked — sending without it.'
  }
  if (status === 'unavailable') {
    return "Couldn't find your location — sending without it."
  }
  return 'Adds a map pin so delivery finds you.'
}

export function OrderLocationToggle({
  enabled,
  status,
  place,
  onToggle,
}: OrderLocationToggleProps) {
  const labelId = useId()
  const locating = enabled && status === 'locating'
  const ready = enabled && status === 'ready'

  return (
    <div className="mb-2.5 flex items-start justify-between gap-2.5 rounded-2xl border border-milk/10 bg-milk/[0.06] px-3.5 py-2.5">
      <div className="flex min-w-0 items-start gap-2.5">
        <span
          className={cn(
            'mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full transition-colors',
            enabled ? 'bg-sun text-forest' : 'bg-milk/10 text-milk/60',
          )}
        >
          {locating ? (
            <LoaderCircle className="size-3.5 animate-spin" aria-hidden="true" />
          ) : ready ? (
            <Check className="size-3.5" aria-hidden="true" />
          ) : (
            <MapPin className="size-3.5" aria-hidden="true" />
          )}
        </span>
        <div className="min-w-0">
          <p id={labelId} className="text-sm font-bold leading-tight">
            Attach my location
          </p>
          <p
            className="mt-0.5 text-xs leading-snug text-milk/65"
            aria-live="polite"
          >
            {statusCopy(enabled, status, place)}
          </p>
        </div>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={enabled}
        aria-labelledby={labelId}
        onClick={onToggle}
        className={cn(
          'mt-0.5 inline-flex h-6 w-11 shrink-0 items-center rounded-full border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sun',
          enabled ? 'border-sun bg-sun' : 'border-milk/25 bg-milk/10',
        )}
      >
        <span
          className={cn(
            'block size-4 rounded-full transition-transform',
            enabled ? 'translate-x-6 bg-forest' : 'translate-x-1 bg-milk/70',
          )}
        />
      </button>
    </div>
  )
}
