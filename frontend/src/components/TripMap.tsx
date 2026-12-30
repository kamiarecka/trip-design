import { useEffect, useEffectEvent, useRef, useState } from 'react'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import { LngLatBounds, Map as MapLibreMap, Marker, setWorkerUrl } from 'maplibre-gl'
import workerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url'
import 'maplibre-gl/dist/maplibre-gl.css'
import type { Activity, Draft } from '../data'
import { MAP_STYLE_URL } from '../geo'
import PlaceCard from './PlaceCard'
import PlaceSearch from './PlaceSearch'

setWorkerUrl(workerUrl)

const POLAND: [[number, number], [number, number]] = [
  [14.1, 49.0],
  [24.2, 54.9],
]
const PLACE_ZOOM = 15
const PLACE_OFFSET: [number, number] = [0, -60]

type Props = {
  date: string
  activities: Activity[]
  draft: Draft | null
  selected: { id: number } | null
  onDraftChange: (draft: Draft | null) => void
  onSelect: (id: number | null) => void
  onPin: (id: number) => void
  onPinNew: () => void
  onUnpin: (id: number) => void
}

function setUpMarker(marker: Marker, label: string, onClick?: () => void) {
  const element = marker.getElement()
  element.setAttribute('aria-label', label)
  element.addEventListener('click', (event) => {
    event.stopPropagation()
    onClick?.()
  })
  if (!onClick) return
  element.setAttribute('role', 'button')
  element.tabIndex = 0
  element.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter' && event.key !== ' ') return
    event.preventDefault()
    onClick()
  })
}

function TripMap({
  date,
  activities,
  draft,
  selected,
  onDraftChange,
  onSelect,
  onPin,
  onPinNew,
  onUnpin,
}: Props) {
  const containerRef = useRef<HTMLDivElement>(null)
  const mapRef = useRef<MapLibreMap>(null)
  const [isBroken, setIsBroken] = useState(false)
  const selectedActivity = activities.find(({ id }) => id === selected?.id)

  function showPlace({ lon, lat }: { lon: number; lat: number }) {
    mapRef.current?.flyTo({ center: [lon, lat], zoom: PLACE_ZOOM, offset: PLACE_OFFSET })
  }

  const pickPoint = useEffectEvent((lon: number, lat: number) => {
    const name = draft?.isCustom ? draft.name : ''
    onDraftChange({ name, address: '', lon, lat, isCustom: true })
  })
  const moveDraft = useEffectEvent((lon: number, lat: number) => {
    if (draft) onDraftChange({ ...draft, lon, lat })
  })
  const select = useEffectEvent((id: number) => onSelect(id))

  useEffect(() => {
    if (!containerRef.current) return
    let map: MapLibreMap
    try {
      map = new MapLibreMap({
        container: containerRef.current,
        style: MAP_STYLE_URL,
        bounds: POLAND,
        fitBoundsOptions: { padding: 20 },
        attributionControl: {
          compact: false,
          customAttribution:
            '<a href="https://www.geoapify.com/" target="_blank" rel="noopener">Powered by Geoapify</a>',
        },
      })
    } catch (error) {
      console.error(error)
      queueMicrotask(() => setIsBroken(true))
      return
    }
    map.on('click', ({ lngLat }) => pickPoint(lngLat.lng, lngLat.lat))
    mapRef.current = map
    return () => {
      mapRef.current = null
      map.remove()
    }
  }, [])

  useEffect(() => {
    const map = mapRef.current
    if (!map) return
    const markers = activities.flatMap(({ id, name, location }, index) => {
      if (!location) return []
      const number = String(index + 1)
      const element = document.createElement('div')
      element.className = 'map-marker'
      element.textContent = number
      const marker = new Marker({ element })
      setUpMarker(marker, `${number}. ${location.name} (${name})`, () => select(id))
      return marker.setLngLat([location.lon, location.lat]).addTo(map)
    })
    return () => markers.forEach((marker) => marker.remove())
  }, [activities])

  const draftLon = draft?.lon
  const draftLat = draft?.lat
  useEffect(() => {
    const map = mapRef.current
    if (!map || draftLon === undefined || draftLat === undefined) return
    const marker = new Marker({ color: 'var(--mui-palette-warning-main)', draggable: true })
    setUpMarker(marker, 'New place, drag to move')
    marker.on('dragend', () => {
      const { lng, lat } = marker.getLngLat()
      moveDraft(lng, lat)
    })
    marker.setLngLat([draftLon, draftLat]).addTo(map)
    return () => {
      marker.remove()
    }
  }, [draftLon, draftLat])

  const showDay = useEffectEvent(() => {
    const bounds = new LngLatBounds()
    activities.forEach(({ location }) => location && bounds.extend([location.lon, location.lat]))
    if (bounds.isEmpty()) return
    mapRef.current?.fitBounds(bounds, {
      padding: { top: 100, bottom: 60, left: 50, right: 50 },
      maxZoom: PLACE_ZOOM,
    })
  })
  useEffect(() => showDay(), [date])

  const showSelected = useEffectEvent(() => {
    if (selectedActivity?.location) showPlace(selectedActivity.location)
  })
  useEffect(() => {
    if (selected) showSelected()
  }, [selected])

  function getCenter() {
    const center = mapRef.current?.getCenter()
    return { lon: center?.lng ?? 19.2, lat: center?.lat ?? 52 }
  }

  return (
    <Box
      component="section"
      aria-label="Map"
      sx={{
        position: 'relative',
        minHeight: 476,
        overflow: 'hidden',
        bgcolor: '#e6e9df',
        borderRadius: 1.5,
      }}
    >
      <Box ref={containerRef} sx={{ '&&': { position: 'absolute', inset: 0 } }} />
      {isBroken && (
        <Typography sx={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center' }}>
          The map could not be loaded.
        </Typography>
      )}
      <PlaceSearch
        getCenter={getCenter}
        onSelect={({ name, address, lat, lon }) => {
          onDraftChange({ name, address, lat, lon, isCustom: false })
          showPlace({ lon, lat })
        }}
      />
      <PlaceCard
        key={draft ? `draft ${date}` : selected?.id}
        activities={activities}
        draft={draft}
        activity={selectedActivity}
        onRename={(name) => draft && onDraftChange({ ...draft, name })}
        onPin={onPin}
        onPinNew={onPinNew}
        onUnpin={onUnpin}
        onClose={() => (draft ? onDraftChange(null) : onSelect(null))}
      />
    </Box>
  )
}

export default TripMap
