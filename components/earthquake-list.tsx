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

interface EarthquakeListProps {
  earthquakes: Earthquake[]
  selectedEarthquake: Earthquake | null
  onSelectEarthquake: (earthquake: Earthquake) => void
}

export default function EarthquakeList({ earthquakes, selectedEarthquake, onSelectEarthquake }: EarthquakeListProps) {
  const [sortBy, setSortBy] = useState<"magnitude" | "time">("magnitude")

  const sortedEarthquakes = [...earthquakes].sort((a, b) => {
    if (sortBy === "magnitude") {
      return b.properties.mag - a.properties.mag
    } else {
      return b.properties.time - a.properties.time
    }
  })

  return (
    <div className="bg-card rounded-lg border border-border shadow-sm overflow-hidden">
      <div className="p-4 border-b border-border flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <h2 className="text-lg font-semibold text-foreground">Recent Earthquakes</h2>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as "magnitude" | "time")}
          className="px-3 py-2 bg-secondary text-foreground rounded-lg border border-border text-sm"
        >
          <option value="magnitude">Sort by Magnitude</option>
          <option value="time">Sort by Time</option>
        </select>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-secondary border-b border-border">
            <tr>
              <th className="px-4 py-3 text-left font-semibold text-foreground">Location</th>
              <th className="px-4 py-3 text-left font-semibold text-foreground">Magnitude</th>
              <th className="px-4 py-3 text-left font-semibold text-foreground">Depth (km)</th>
              <th className="px-4 py-3 text-left font-semibold text-foreground">Time</th>
            </tr>
          </thead>
          <tbody>
            {sortedEarthquakes.map((earthquake) => (
              <tr
                key={earthquake.id}
                onClick={() => onSelectEarthquake(earthquake)}
                className={`border-b border-border cursor-pointer transition-colors ${
                  selectedEarthquake?.id === earthquake.id ? "bg-primary/10" : "hover:bg-secondary"
                }`}
              >
                <td className="px-4 py-3 text-foreground truncate">{earthquake.properties.place}</td>
                <td className="px-4 py-3">
                  <span className="font-bold text-destructive">{earthquake.properties.mag.toFixed(1)}</span>
                </td>
                <td className="px-4 py-3 text-foreground">{earthquake.geometry.coordinates[2].toFixed(1)}</td>
                <td className="px-4 py-3 text-muted-foreground text-xs">
                  {new Date(earthquake.properties.time).toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
