import type { Location } from './data'

/** OpenFreeMap style, works without a key. */
export const MAP_STYLE_URL = 'https://tiles.openfreemap.org/styles/liberty'

const SEARCH_URL = 'https://api.geoapify.com/v1/geocode/autocomplete'
const API_KEY = import.meta.env.VITE_GEOAPIFY_KEY as string | undefined

export const isSearchAvailable = Boolean(API_KEY)

export type SearchResult = Location & { id: string }

/** The part of a Geoapify result that we use. */
type GeoapifyResult = {
  place_id: string
  lat: number
  lon: number
  name?: string
  formatted: string
  address_line1?: string
  address_line2?: string
}

/** Finds places by text, preferring those close to the given point. */
export async function searchPlaces(
  text: string,
  near: { lon: number; lat: number },
  signal: AbortSignal,
): Promise<SearchResult[]> {
  const params = new URLSearchParams({
    text,
    lang: 'pl',
    limit: '6',
    format: 'json',
    bias: `proximity:${near.lon},${near.lat}`,
    apiKey: API_KEY ?? '',
  })
  const response = await fetch(`${SEARCH_URL}?${params}`, { signal })
  if (!response.ok) throw new Error(`Geoapify responded with ${response.status}`)

  const { results = [] } = (await response.json()) as { results?: GeoapifyResult[] }
  return results.map((result) => ({
    id: result.place_id,
    name: result.name ?? result.address_line1 ?? result.formatted,
    address: result.address_line2 ?? result.formatted,
    lat: result.lat,
    lon: result.lon,
  }))
}
