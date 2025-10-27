"use client"

import { useEffect, useState } from "react"
import EarthquakeMap from "@/components/earthquake-map"
import EarthquakeStats from "@/components/earthquake-stats"
import EarthquakeList from "@/components/earthquake-list"
import { useTheme } from "@/components/theme-provider"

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

export default function Home() {
  const [earthquakes, setEarthquakes] = useState<Earthquake[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [selectedEarthquake, setSelectedEarthquake] = useState<Earthquake | null>(null)
  const [filteredMagnitude, setFilteredMagnitude] = useState(0)
  const { isDark } = useTheme()

  const filteredEarthquakes = earthquakes.filter((eq) => eq.properties.mag >= filteredMagnitude)

  useEffect(() => {
    fetchEarthquakes()
  }, [])

  async function fetchEarthquakes() {
    try {
      setLoading(true)
      setError(null)
      const response = await fetch("https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_day.geojson")

      if (!response.ok) {
        throw new Error("Failed to fetch earthquake data")
      }

      const data = await response.json()
      setEarthquakes(data.features || [])
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred while fetching data")
      console.error("Error fetching earthquakes:", err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border shadow-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-foreground flex items-center gap-2">
                <svg className="w-8 h-8 text-destructive" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                Earthquake Visualizer
              </h1>
              <p className="text-sm text-muted-foreground mt-1">Real-time seismic activity monitoring</p>
            </div>
            <button
              onClick={fetchEarthquakes}
              disabled={loading}
              className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:opacity-90 disabled:opacity-50 transition-opacity duration-200 flex items-center gap-2 justify-center"
            >
              <svg
                className={`w-4 h-4 ${loading ? "animate-spin" : ""}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                />
              </svg>
              {loading ? "Refreshing..." : "Refresh"}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {error && (
          <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-4 mb-6">
            <p className="text-destructive font-medium">Error: {error}</p>
            <button onClick={fetchEarthquakes} className="mt-2 text-sm text-destructive hover:underline">
              Try again
            </button>
          </div>
        )}

        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="text-center">
              <div className="w-12 h-12 border-4 border-secondary border-t-primary rounded-full animate-spin mx-auto mb-4"></div>
              <p className="text-muted-foreground">Loading earthquake data...</p>
            </div>
          </div>
        ) : (
          <>
            {/* Stats Section */}
            <EarthquakeStats earthquakes={earthquakes} filteredEarthquakes={filteredEarthquakes} />

            {/* Main Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
              {/* Map Section */}
              <div className="lg:col-span-2">
                <div className="bg-card rounded-lg border border-border shadow-sm overflow-hidden">
                  <div className="p-4 border-b border-border">
                    <h2 className="text-lg font-semibold text-foreground">Seismic Activity Map</h2>
                  </div>
                  <div className="h-96 sm:h-[500px]">
                    <EarthquakeMap
                      earthquakes={earthquakes}
                      selectedEarthquake={selectedEarthquake}
                      onSelectEarthquake={setSelectedEarthquake}
                    />
                  </div>
                </div>
              </div>

              {/* Sidebar */}
              <div className="flex flex-col gap-6">
                {/* Filter Section */}
                <div className="bg-card rounded-lg border border-border shadow-sm p-4">
                  <h3 className="text-sm font-semibold text-foreground mb-4">Filter by Magnitude</h3>
                  <div className="space-y-3">
                    <input
                      type="range"
                      min="0"
                      max="9"
                      step="0.1"
                      value={filteredMagnitude}
                      onChange={(e) => setFilteredMagnitude(Number.parseFloat(e.target.value))}
                      className="w-full h-2 bg-secondary rounded-lg appearance-none cursor-pointer accent-primary"
                    />
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Magnitude:</span>
                      <span className="text-lg font-bold text-primary">{filteredMagnitude.toFixed(1)}</span>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Showing {filteredEarthquakes.length} of {earthquakes.length} earthquakes
                    </p>
                  </div>
                </div>

                {/* Selected Earthquake Details */}
                {selectedEarthquake && (
                  <div className="bg-card rounded-lg border border-border shadow-sm p-4">
                    <h3 className="text-sm font-semibold text-foreground mb-3">Details</h3>
                    <div className="space-y-3 text-sm">
                      <div>
                        <p className="text-muted-foreground">Location</p>
                        <p className="font-medium text-foreground truncate">{selectedEarthquake.properties.place}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Magnitude</p>
                        <p className="font-bold text-lg text-destructive">
                          {selectedEarthquake.properties.mag.toFixed(1)}
                        </p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Depth</p>
                        <p className="font-medium text-foreground">
                          {selectedEarthquake.geometry.coordinates[2].toFixed(1)} km
                        </p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Time</p>
                        <p className="font-medium text-foreground text-xs">
                          {new Date(selectedEarthquake.properties.time).toLocaleString()}
                        </p>
                      </div>
                      <a
                        href={selectedEarthquake.properties.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block mt-2 text-primary hover:underline text-xs font-medium"
                      >
                        View on USGS →
                      </a>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Earthquake List */}
            <div className="mt-6">
              <EarthquakeList
                earthquakes={filteredEarthquakes}
                selectedEarthquake={selectedEarthquake}
                onSelectEarthquake={setSelectedEarthquake}
              />
            </div>
          </>
        )}
      </div>
    </main>
  )
}
