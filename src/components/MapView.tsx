import { useEffect, useRef } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { cn } from '@/lib/utils'

export type MapMarkerKind =
  'rank' | 'rank-muted' | 'driver' | 'pickup' | 'dropoff'

export type MapMarker = {
  id: string
  kind: MapMarkerKind
  lat: number
  lng: number
  label?: string
  z?: number
}

type MapViewProps = {
  center: [number, number]
  zoom: number
  markers: MapMarker[]
  route?: [number, number][]
  className?: string
}

const BUS_ICON =
  '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 17V7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v10M5 17h14M5 17v2M19 17v2M5 12h14"/></svg>'
const CAR_ICON =
  '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 15l1.5-5a2 2 0 0 1 1.9-1.4h7.2a2 2 0 0 1 1.9 1.4L19 15M4 15h16v3H4zM7 18v1.5M17 18v1.5"/></svg>'

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function markerHtml(marker: MapMarker): string {
  const tag = (value: string | undefined, muted = false) =>
    value
      ? `<span class="map-tag${muted ? ' map-tag--muted' : ''}">${escapeHtml(value)}</span>`
      : ''

  switch (marker.kind) {
    case 'rank':
      return `<div class="map-pin-wrap"><div class="map-pin">${BUS_ICON}</div>${tag(marker.label)}</div>`
    case 'rank-muted':
      return `<div class="map-pin-wrap"><div class="map-pin map-pin--muted">${BUS_ICON}</div>${tag(marker.label, true)}</div>`
    case 'driver':
      return `<div class="map-pin-wrap"><div class="map-pin map-pin--driver">${CAR_ICON}</div></div>`
    case 'pickup':
      return '<div class="map-pin-wrap"><span class="map-pin map-pin--origin map-pin--pulse"></span></div>'
    case 'dropoff':
      return '<div class="map-pin-wrap"><span class="map-pin map-pin--dest"></span></div>'
    default:
      return ''
  }
}

/**
 * A light, non-interactive Leaflet map. The surrounding screen owns the
 * interaction (buttons, sheets); the map is context, so it is aria-hidden.
 */
export function MapView({
  center,
  zoom,
  markers,
  route,
  className,
}: MapViewProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const mapRef = useRef<L.Map | null>(null)
  const markerLayerRef = useRef<L.LayerGroup | null>(null)
  const markersRef = useRef<
    globalThis.Map<string, { marker: L.Marker; signature: string }>
  >(new globalThis.Map())
  const routeRef = useRef<L.Polyline | null>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const map = L.map(container, {
      center,
      zoom,
      zoomControl: false,
      attributionControl: false,
      dragging: false,
      scrollWheelZoom: false,
      doubleClickZoom: false,
      touchZoom: false,
      keyboard: false,
    })

    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
    }).addTo(map)

    const layer = L.layerGroup().addTo(map)
    mapRef.current = map
    markerLayerRef.current = layer
    const registry = markersRef.current

    const observer = new ResizeObserver(() => map.invalidateSize())
    observer.observe(container)
    const frame = requestAnimationFrame(() => map.invalidateSize())

    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      map.remove()
      mapRef.current = null
      markerLayerRef.current = null
      routeRef.current = null
      registry.clear()
    }
    // The map is created once per mounted view.
  }, [])

  useEffect(() => {
    const map = mapRef.current
    if (!map) return
    map.setView(center, zoom, { animate: false })
  }, [center[0], center[1], zoom])

  useEffect(() => {
    const layer = markerLayerRef.current
    if (!layer) return
    const registry = markersRef.current
    const ids = new Set(markers.map((marker) => marker.id))

    registry.forEach((entry, id) => {
      if (!ids.has(id)) {
        entry.marker.remove()
        registry.delete(id)
      }
    })

    markers.forEach((marker) => {
      const signature = `${marker.kind}|${marker.label ?? ''}`
      const existing = registry.get(marker.id)

      if (existing && existing.signature === signature) {
        existing.marker.setLatLng([marker.lat, marker.lng])
        return
      }

      existing?.marker.remove()
      const icon = L.divIcon({
        className: 'map-icon',
        html: markerHtml(marker),
        iconSize: [0, 0],
        iconAnchor: [0, 0],
      })
      const leafletMarker = L.marker([marker.lat, marker.lng], {
        icon,
        interactive: false,
        keyboard: false,
        zIndexOffset: marker.z ?? 0,
      }).addTo(layer)
      registry.set(marker.id, { marker: leafletMarker, signature })
    })
  }, [markers])

  useEffect(() => {
    const map = mapRef.current
    if (!map) return
    routeRef.current?.remove()
    routeRef.current = null
    if (route && route.length > 1) {
      routeRef.current = L.polyline(route, {
        color: '#101a15',
        weight: 4,
        opacity: 0.85,
        dashArray: '1 9',
        lineCap: 'round',
      }).addTo(map)
    }
  }, [route])

  return (
    <div className="map-wrap">
      <div
        ref={containerRef}
        className={cn('map', className)}
        aria-hidden="true"
      />
      <span className="map-credit">© OpenStreetMap contributors</span>
    </div>
  )
}
