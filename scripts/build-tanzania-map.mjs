import fs from 'node:fs'
import path from 'node:path'

const url =
  'https://www.geoboundaries.org/data/snapshots/1c423398df24ddf6e730b116567d2181c9782778d0459c3f3b76ca2f9f12b6bc/gbOpen/TZA/ADM1/geoBoundaries-TZA-ADM1_simplified.geojson'
const res = await fetch(url, { headers: { 'User-Agent': 'KapongoEnergySite/1.0 (local map build)' } })
if (!res.ok) throw new Error(`map download ${res.status}`)
const geo = await res.json()
console.log('features', geo.features.length, 'bytes', JSON.stringify(geo).length)
console.log(geo.features.map((feature) => feature.properties.shapeName).join(', '))

function ringLength(ring) {
  return ring.length
}

for (const feature of geo.features) {
  const geom = feature.geometry
  const rings = geom.type === 'Polygon' ? geom.coordinates : geom.coordinates.flat()
  const points = rings.reduce((sum, ring) => sum + ring.length, 0)
  if (points > 400) console.log(feature.properties.shapeName, geom.type, 'points', points)
}

const pad = 0.35
let minLon = Infinity
let maxLon = -Infinity
let minLat = Infinity
let maxLat = -Infinity
for (const feature of geo.features) {
  const geom = feature.geometry
  const polygons = geom.type === 'Polygon' ? [geom.coordinates] : geom.coordinates
  for (const polygon of polygons) {
    for (const [lon, lat] of polygon[0]) {
      minLon = Math.min(minLon, lon)
      maxLon = Math.max(maxLon, lon)
      minLat = Math.min(minLat, lat)
      maxLat = Math.max(maxLat, lat)
    }
  }
}
minLon -= pad
maxLon += pad
minLat -= pad
maxLat += pad
const width = 1000
const height = ((maxLat - minLat) / (maxLon - minLon)) * width

function project(lon, lat) {
  const x = ((lon - minLon) / (maxLon - minLon)) * width
  const y = ((maxLat - lat) / (maxLat - minLat)) * height
  return [Number(x.toFixed(2)), Number(y.toFixed(2))]
}

function simplify(points, tolerance) {
  if (points.length < 4) return points
  let maxDistance = 0
  let index = 0
  const end = points.length - 1
  for (let i = 1; i < end; i += 1) {
    const dx = points[end][0] - points[0][0]
    const dy = points[end][1] - points[0][1]
    const length = Math.hypot(dx, dy) || 1
    const distance = Math.abs(dy * points[i][0] - dx * points[i][1] + points[end][0] * points[0][1] - points[end][1] * points[0][0]) / length
    if (distance > maxDistance) {
      maxDistance = distance
      index = i
    }
  }
  if (maxDistance > tolerance) {
    const left = simplify(points.slice(0, index + 1), tolerance)
    const right = simplify(points.slice(index), tolerance)
    return left.slice(0, -1).concat(right)
  }
  return [points[0], points[end]]
}

function simplifyGeometry(geometry) {
  const polygons = geometry.type === 'Polygon' ? [geometry.coordinates] : geometry.coordinates
  const next = polygons.map((polygon) =>
    polygon
      .map((ring) => {
        const closed = ring[0][0] === ring.at(-1)[0] && ring[0][1] === ring.at(-1)[1]
        const open = closed ? ring.slice(0, -1) : ring
        const reduced = simplify(open, 0.03)
        const body = reduced.length < 4 ? open.filter((_, index) => index % 3 === 0) : reduced
        return [...body, body[0]]
      })
      .filter((ring) => ring.length >= 4),
  )
  return geometry.type === 'Polygon' ? { type: 'Polygon', coordinates: next[0] } : { type: 'MultiPolygon', coordinates: next }
}

function contains(lon, lat, geometry) {
  const polygons = geometry.type === 'Polygon' ? [geometry.coordinates] : geometry.coordinates
  return polygons.some((polygon) => {
    const ring = polygon[0]
    let inside = false
    for (let i = 0, j = ring.length - 1; i < ring.length; j = i, i += 1) {
      const [xi, yi] = ring[i]
      const [xj, yj] = ring[j]
      const intersect = yi > lat !== yj > lat && lon < ((xj - xi) * (lat - yi)) / (yj - yi || 1e-9) + xi
      if (intersect) inside = !inside
    }
    return inside
  })
}

const pins = [
  ['Tanga', -5.06893, 39.09875],
  ['Arusha', -3.3696827, 36.6880794],
  ['Bunda', -2.0418184, 33.8467867],
  ['Musoma Vijijini', -1.683674, 33.6837441],
  ['Kariakoo', -6.8204216, 39.2758064],
]
for (const [label, lat, lon] of pins) {
  const hit = geo.features.find((feature) => contains(lon, lat, feature.geometry))
  console.log(label, 'inside', hit?.properties.shapeName ?? 'NONE')
}

function pathFromGeometry(geometry) {
  const polygons = geometry.type === 'Polygon' ? [geometry.coordinates] : geometry.coordinates
  return polygons
    .map((polygon) =>
      polygon
        .map((ring) => {
          const [start, ...rest] = ring
          const [x, y] = project(start[0], start[1])
          const commands = [`M${x} ${y}`]
          for (const [lon, lat] of rest) {
            const [px, py] = project(lon, lat)
            commands.push(`L${px} ${py}`)
          }
          commands.push('Z')
          return commands.join('')
        })
        .join(''),
    )
    .join('')
}

const regions = geo.features
  .map((feature) => ({
    name: feature.properties.shapeName,
    d: pathFromGeometry(simplifyGeometry(feature.geometry)),
  }))
  .sort((a, b) => a.name.localeCompare(b.name))

for (const [label, lat, lon] of pins) {
  console.log(label, project(lon, lat).join(','))
}

const file = `/** Tanzania regions from geoBoundaries gbOpen ADM1 (Tanzania National Bureau of Statistics, CC BY 4.0). */
export const TANZANIA_VIEW = { width: ${width.toFixed(2)}, height: ${height.toFixed(2)} } as const

export const TANZANIA_BOUNDS = {
  minLon: ${minLon},
  maxLon: ${maxLon},
  minLat: ${minLat},
  maxLat: ${maxLat},
} as const

export function projectTanzania(lon: number, lat: number): [number, number] {
  const x = ((lon - TANZANIA_BOUNDS.minLon) / (TANZANIA_BOUNDS.maxLon - TANZANIA_BOUNDS.minLon)) * TANZANIA_VIEW.width
  const y = ((TANZANIA_BOUNDS.maxLat - lat) / (TANZANIA_BOUNDS.maxLat - TANZANIA_BOUNDS.minLat)) * TANZANIA_VIEW.height
  return [x, y]
}

export const tanzaniaRegions: { name: string; d: string }[] = ${JSON.stringify(regions)}
`

fs.mkdirSync(path.resolve('src/data'), { recursive: true })
fs.writeFileSync(path.resolve('src/data/tanzaniaRegions.ts'), file)
console.log('wrote regions', regions.length, 'view', width.toFixed(1), height.toFixed(1), 'chars', file.length)
