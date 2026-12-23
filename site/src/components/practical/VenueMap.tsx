import { useEffect, useMemo, useRef } from 'react'
import { MapContainer, Marker, Popup, TileLayer, useMap } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { mapPointKinds, mapPoints, venue, type MapPoint } from '../../config/practical'

/** Marcador próprio (sem imagens): círculo numerado na cor da categoria. */
function icon(p: MapPoint, n: number) {
  const k = mapPointKinds[p.kind]
  const big = p.kind === 'venue'
  const size = big ? 46 : 34
  // Área de toque de pelo menos 44 px; o círculo visível mantém o tamanho.
  const hit = Math.max(size, 44)
  return L.divIcon({
    className: 'p3-marker',
    iconSize: [hit, hit],
    iconAnchor: [hit / 2, hit / 2],
    popupAnchor: [0, -size / 2],
    html: `<span style="--c:${k.color};--t:${k.text};width:${size}px;height:${size}px;font-size:${big ? 18 : 14}px">${n}</span>`,
  })
}

function FlyTo({ selected, markers }: { selected: string | null; markers: React.RefObject<Record<string, L.Marker | null>> }) {
  const map = useMap()
  useEffect(() => {
    if (!selected) return
    const p = mapPoints.find((x) => x.id === selected)
    if (!p) return
    map.flyTo(p.coords, 18, { duration: 0.6 })
    const t = window.setTimeout(() => markers.current?.[selected]?.openPopup(), 650)
    return () => window.clearTimeout(t)
  }, [selected, map, markers])
  return null
}

export default function VenueMap({ selected, onSelect }: { selected: string | null; onSelect: (id: string) => void }) {
  const markers = useRef<Record<string, L.Marker | null>>({})
  const bounds = useMemo(() => L.latLngBounds(mapPoints.map((p) => p.coords)).pad(0.25), [])
  return (
    <MapContainer
      bounds={bounds}
      scrollWheelZoom={false}
      className="p3-map h-full w-full"
      attributionControl
      aria-label={`Mapa da envolvente do ${venue.name}`}
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        maxZoom={19}
      />
      {mapPoints.map((p, i) => (
        <Marker
          key={p.id}
          position={p.coords}
          icon={icon(p, i + 1)}
          zIndexOffset={p.kind === 'venue' ? 1000 : 0}
          title={p.name}
          alt={p.name}
          ref={(m) => {
            markers.current[p.id] = m
          }}
          eventHandlers={{ click: () => onSelect(p.id) }}
        >
          <Popup>
            <strong className="block text-[0.95rem]">{p.name}</strong>
            <span className="block text-[0.82rem] text-muted">{p.detail}</span>
            <a href={p.url} target="_blank" rel="noopener noreferrer" aria-describedby="desc-nova-janela" className="mt-1 inline-block text-[0.8rem] font-bold">
              Abrir no Google Maps ↗
            </a>
          </Popup>
        </Marker>
      ))}
      <FlyTo selected={selected} markers={markers} />
    </MapContainer>
  )
}
