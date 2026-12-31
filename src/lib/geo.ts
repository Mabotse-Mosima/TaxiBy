export type LatLng = [number, number]

/** Returns the point at fraction `t` (0–1) along a polyline of [lat, lng] pairs. */
export function pointAlong(points: LatLng[], t: number): LatLng {
  if (points.length === 0) return [0, 0]
  if (t <= 0) return points[0]
  if (t >= 1) return points[points.length - 1]

  const segments = points.length - 1
  const scaled = t * segments
  const index = Math.min(segments - 1, Math.floor(scaled))
  const local = scaled - index
  const [aLat, aLng] = points[index]
  const [bLat, bLng] = points[index + 1]

  return [aLat + (bLat - aLat) * local, aLng + (bLng - aLng) * local]
}
