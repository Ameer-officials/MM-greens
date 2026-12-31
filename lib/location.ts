export type OrderLocation = {
  lat: number
  lng: number
  place: string | null
}

export type OrderLocationResult =
  | { status: 'ready'; location: OrderLocation }
  | { status: 'denied' }
  | { status: 'unavailable' }

function mapsPinUrl(lat: number, lng: number) {
  return `https://www.google.com/maps/search/?api=1&query=${lat.toFixed(5)}%2C${lng.toFixed(5)}`
}

export function formatOrderLocation(location: OrderLocation) {
  const pin = mapsPinUrl(location.lat, location.lng)
  return location.place
    ? `My location: ${location.place}\nMap pin: ${pin}`
    : `My location: ${pin}`
}

type CoordinatesResult =
  | { status: 'ready'; lat: number; lng: number }
  | { status: 'denied' }
  | { status: 'unavailable' }

function readCoordinates(): Promise<CoordinatesResult> {
  return new Promise((resolve) => {
    let settled = false
    const settle = (result: CoordinatesResult) => {
      if (settled) return
      settled = true
      clearTimeout(guard)
      resolve(result)
    }
    // Browsers don't start their own timeout until the user answers the permission prompt.
    const guard = setTimeout(
      () => settle({ status: 'unavailable' }),
      12_000,
    )
    navigator.geolocation.getCurrentPosition(
      (position) =>
        settle({
          status: 'ready',
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        }),
      (error) =>
        settle(
          error.code === error.PERMISSION_DENIED
            ? { status: 'denied' }
            : { status: 'unavailable' },
        ),
      { enableHighAccuracy: true, timeout: 9_000, maximumAge: 5 * 60_000 },
    )
  })
}

type GeocodeResponse = {
  display_name?: string
  address?: Record<string, string | undefined>
}

function shortPlaceFrom(
  address: GeocodeResponse['address'],
  displayName: string | undefined,
) {
  if (address) {
    const area =
      address.neighbourhood ??
      address.suburb ??
      address.residential ??
      address.village ??
      address.hamlet
    const city =
      address.city ??
      address.town ??
      address.municipality ??
      address.city_district ??
      address.county
    const parts = [area, city, address.state]
      .filter((part): part is string => Boolean(part))
      .filter((part, index, all) => all.indexOf(part) === index)
    if (parts.length > 0) return parts.slice(0, 3).join(', ')
  }
  if (!displayName) return null
  const parts = displayName
    .split(',')
    .map((part) => part.trim())
    .filter(Boolean)
  return parts.length > 0 ? parts.slice(0, 3).join(', ') : null
}

async function reverseGeocode(lat: number, lng: number) {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), 2_500)
  try {
    const url =
      `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lng}` +
      '&zoom=16&addressdetails=1&accept-language=en'
    const response = await fetch(url, {
      signal: controller.signal,
      headers: { Accept: 'application/json' },
    })
    if (!response.ok) return null
    const data = (await response.json()) as GeocodeResponse
    return shortPlaceFrom(data.address, data.display_name)
  } catch {
    return null
  } finally {
    clearTimeout(timer)
  }
}

export async function requestOrderLocation(): Promise<OrderLocationResult> {
  if (typeof navigator === 'undefined' || !('geolocation' in navigator)) {
    return { status: 'unavailable' }
  }
  const coords = await readCoordinates()
  if (coords.status !== 'ready') return coords
  const place = await reverseGeocode(coords.lat, coords.lng)
  return {
    status: 'ready',
    location: { lat: coords.lat, lng: coords.lng, place },
  }
}
