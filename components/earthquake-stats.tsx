interface Earthquake {
  properties: {
    mag: number
  }
}

interface EarthquakeStatsProps {
  earthquakes: Earthquake[]
  filteredEarthquakes: Earthquake[]
}

export default function EarthquakeStats({ earthquakes, filteredEarthquakes }: EarthquakeStatsProps) {
  const maxMagnitude = earthquakes.length > 0 ? Math.max(...earthquakes.map((e) => e.properties.mag)) : 0
  const avgMagnitude =
    earthquakes.length > 0 ? earthquakes.reduce((sum, e) => sum + e.properties.mag, 0) / earthquakes.length : 0
  const strongEarthquakes = earthquakes.filter((e) => e.properties.mag >= 4).length

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <div className="bg-card rounded-lg border border-border shadow-sm p-4">
        <p className="text-sm text-muted-foreground mb-1">Total Earthquakes</p>
        <p className="text-2xl sm:text-3xl font-bold text-foreground">{earthquakes.length}</p>
      </div>
      <div className="bg-card rounded-lg border border-border shadow-sm p-4">
        <p className="text-sm text-muted-foreground mb-1">Max Magnitude</p>
        <p className="text-2xl sm:text-3xl font-bold text-destructive">{maxMagnitude.toFixed(1)}</p>
      </div>
      <div className="bg-card rounded-lg border border-border shadow-sm p-4">
        <p className="text-sm text-muted-foreground mb-1">Avg Magnitude</p>
        <p className="text-2xl sm:text-3xl font-bold text-primary">{avgMagnitude.toFixed(2)}</p>
      </div>
      <div className="bg-card rounded-lg border border-border shadow-sm p-4">
        <p className="text-sm text-muted-foreground mb-1">Strong Events (4+)</p>
        <p className="text-2xl sm:text-3xl font-bold text-orange-500">{strongEarthquakes}</p>
      </div>
    </div>
  )
}
