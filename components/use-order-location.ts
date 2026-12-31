'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { requestOrderLocation, type OrderLocation } from '@/lib/location'

export type LocationShareStatus =
  | 'idle'
  | 'locating'
  | 'ready'
  | 'denied'
  | 'unavailable'

export function useOrderLocation(active: boolean) {
  const [enabled, setEnabled] = useState(true)
  const [status, setStatus] = useState<LocationShareStatus>('idle')
  const [location, setLocation] = useState<OrderLocation | null>(null)
  const startedRef = useRef(false)
  const pendingRef = useRef<Promise<OrderLocation | null> | null>(null)

  const start = useCallback(() => {
    if (startedRef.current) return pendingRef.current
    startedRef.current = true
    setStatus('locating')
    const pending = requestOrderLocation().then((result) => {
      if (result.status === 'ready') {
        setLocation(result.location)
        setStatus('ready')
        return result.location
      }
      setStatus(result.status)
      return null
    })
    pendingRef.current = pending
    return pending
  }, [])

  useEffect(() => {
    if (!active || !enabled) return
    void start()
  }, [active, enabled, start])

  const toggle = useCallback(() => {
    if (enabled) {
      setEnabled(false)
      return
    }
    setEnabled(true)
    if (status === 'denied' || status === 'unavailable') {
      startedRef.current = false
      pendingRef.current = null
      setStatus('idle')
    }
  }, [enabled, status])

  const attachedLocation = enabled && status === 'ready' ? location : null

  const resolveLocation = useCallback(
    async (timeoutMs: number): Promise<OrderLocation | null> => {
      if (!enabled) return null
      if (status === 'ready') return location
      if (status !== 'locating' || !pendingRef.current) return null
      return Promise.race([
        pendingRef.current,
        new Promise<null>((resolve) => setTimeout(() => resolve(null), timeoutMs)),
      ])
    },
    [enabled, status, location],
  )

  return {
    enabled,
    status,
    location,
    attachedLocation,
    toggle,
    resolveLocation,
    start,
  }
}
