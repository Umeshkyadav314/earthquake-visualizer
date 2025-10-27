"use client"

import { useState } from "react"

interface Earthquake {
  id: string
  properties: {
    mag: number
    place: string
    time: number
    url: string
    title: string
  }
  geometry: {
    coordinates: [number, number, number]
  }
}

interface EarthquakeMapProps {
  earthquakes: Earthquake[]
  selectedEarthquake: Earthquake | null
  onSelectEarthquake: (earthquake: Earthquake) => void
}

export default function EarthquakeMap({ earthquakes, selectedEarthquake, onSelectEarthquake }: EarthquakeMapProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null)

  // This approach is compatible with the v0 browser runtime and provides better performance

  const getMagnitudeColor = (magnitude: number) => {
    if (magnitude >= 7) return "#dc2626" // red - major
    if (magnitude >= 6) return "#ea580c" // orange-red - strong
    if (magnitude >= 5) return "#f97316" // orange - moderate
    if (magnitude >= 4) return "#eab308" // yellow - light
    if (magnitude >= 3) return "#84cc16" // lime - minor
    return "#22c55e" // green - very minor
  }

  const getMagnitudeSize = (magnitude: number) => {
    return Math.max(4, Math.min(20, magnitude * 2.5))
  }

  // Convert lat/lon to SVG coordinates (Mercator projection)
  const latLonToSVG = (lat: number, lon: number, width: number, height: number) => {
    const x = ((lon + 180) / 360) * width
    const y = ((90 - lat) / 180) * height
    return { x, y }
  }

  return (
    <div className="w-full h-full bg-gradient-to-br from-slate-900 to-slate-800 dark:from-slate-950 dark:to-slate-900 relative overflow-hidden">
      <svg
        viewBox="0 0 1000 600"
        className="w-full h-full"
        style={{ background: "linear-gradient(135deg, #1e293b 0%, #0f172a 100%)" }}
      >
        {/* Grid lines */}
        <defs>
          <pattern id="grid" width="100" height="100" patternUnits="userSpaceOnUse">
            <path d="M 100 0 L 0 0 0 100" fill="none" stroke="#334155" strokeWidth="0.5" opacity="0.2" />
          </pattern>
        </defs>
        <rect width="1000" height="600" fill="url(#grid)" />

        {/* Equator and Prime Meridian */}
        <line x1="0" y1="300" x2="1000" y2="300" stroke="#475569" strokeWidth="1" opacity="0.3" strokeDasharray="5,5" />
        <line x1="500" y1="0" x2="500" y2="600" stroke="#475569" strokeWidth="1" opacity="0.3" strokeDasharray="5,5" />

        {/* Earthquake markers */}
        {earthquakes.map((earthquake) => {
          const { x, y } = latLonToSVG(
            earthquake.geometry.coordinates[1],
            earthquake.geometry.coordinates[0],
            1000,
            600,
          )
          const size = getMagnitudeSize(earthquake.properties.mag)
          const color = getMagnitudeColor(earthquake.properties.mag)
          const isSelected = selectedEarthquake?.id === earthquake.id
          const isHovered = hoveredId === earthquake.id

          return (
            <g key={earthquake.id}>
              {/* Outer ring for selected */}
              {isSelected && (
                <circle
                  cx={x}
                  cy={y}
                  r={size + 8}
                  fill="none"
                  stroke="#60a5fa"
                  strokeWidth="2"
                  opacity="0.6"
                  className="animate-pulse"
                />
              )}

              {/* Ripple effect for hovered */}
              {isHovered && (
                <circle cx={x} cy={y} r={size + 4} fill="none" stroke={color} strokeWidth="1.5" opacity="0.4" />
              )}

              {/* Main marker */}
              <circle
                cx={x}
                cy={y}
                r={size}
                fill={color}
                opacity={isSelected || isHovered ? 0.9 : 0.7}
                className="cursor-pointer transition-all duration-200 hover:opacity-100"
                onClick={() => onSelectEarthquake(earthquake)}
                onMouseEnter={() => setHoveredId(earthquake.id)}
                onMouseLeave={() => setHoveredId(null)}
              />

              {/* Magnitude label for large earthquakes */}
              {earthquake.properties.mag >= 5 && (
                <text
                  x={x}
                  y={y}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  className="text-xs font-bold fill-white pointer-events-none"
                  fontSize="10"
                >
                  {earthquake.properties.mag.toFixed(1)}
                </text>
              )}
            </g>
          )
        })}
      </svg>

      {/* Legend */}
      <div className="absolute bottom-4 left-4 bg-card/90 backdrop-blur border border-border rounded-lg p-3 text-xs">
        <p className="font-semibold text-foreground mb-2">Magnitude Scale</p>
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: "#dc2626" }}></div>
            <span className="text-muted-foreground">7.0+ Major</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: "#ea580c" }}></div>
            <span className="text-muted-foreground">6.0-6.9 Strong</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: "#f97316" }}></div>
            <span className="text-muted-foreground">5.0-5.9 Moderate</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: "#eab308" }}></div>
            <span className="text-muted-foreground">4.0-4.9 Light</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: "#84cc16" }}></div>
            <span className="text-muted-foreground">3.0-3.9 Minor</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: "#22c55e" }}></div>
            <span className="text-muted-foreground">&lt;3.0 Very Minor</span>
          </div>
        </div>
      </div>

      {/* Info tooltip */}
      {hoveredId && (
        <div className="absolute top-4 right-4 bg-card/90 backdrop-blur border border-border rounded-lg p-3 text-sm max-w-xs">
          {earthquakes.find((eq) => eq.id === hoveredId) && (
            <>
              <p className="font-semibold text-foreground">
                {earthquakes.find((eq) => eq.id === hoveredId)?.properties.place}
              </p>
              <p className="text-muted-foreground text-xs mt-1">
                Magnitude: {earthquakes.find((eq) => eq.id === hoveredId)?.properties.mag.toFixed(1)}
              </p>
            </>
          )}
        </div>
      )}
    </div>
  )
}
