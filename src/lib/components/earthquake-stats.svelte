<script lang="ts">
	import { run } from 'svelte/legacy';

	interface Earthquake {
		properties: {
			mag: number;
		};
	}

	let earthquakes = [], filteredEarthquakes = [];
	let maxMagnitude = $state(0);
	let avgMagnitude = $state(0);
	let strongEarthquakes = $state(0);

	run(() => {
		if (earthquakes.length > 0) {
			maxMagnitude = Math.max(...earthquakes.map((e) => e.properties.mag));
			avgMagnitude = (earthquakes.reduce((sum, e) => sum + e.properties.mag, 0) / earthquakes.length).toFixed(1);
			strongEarthquakes = earthquakes.filter((e) => e.properties.mag >= 4).length;
		}
	});
</script>

<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
	<div class="bg-card rounded-lg border border-border shadow-sm p-4">
		<p class="text-sm text-muted-foreground mb-1">Total Earthquakes</p>
		<p class="text-3xl font-bold text-foreground">{earthquakes.length}</p>
		<p class="text-xs text-muted-foreground mt-2">Last 24 hours</p>
	</div>

	<div class="bg-card rounded-lg border border-border shadow-sm p-4">
		<p class="text-sm text-muted-foreground mb-1">Max Magnitude</p>
		<p class="text-3xl font-bold text-destructive">{maxMagnitude.toFixed(1)}</p>
		<p class="text-xs text-muted-foreground mt-2">Strongest event</p>
	</div>

	<div class="bg-card rounded-lg border border-border shadow-sm p-4">
		<p class="text-sm text-muted-foreground mb-1">Average Magnitude</p>
		<p class="text-3xl font-bold text-primary">{avgMagnitude}</p>
		<p class="text-xs text-muted-foreground mt-2">Mean value</p>
	</div>

	<div class="bg-card rounded-lg border border-border shadow-sm p-4">
		<p class="text-sm text-muted-foreground mb-1">Strong Events (M≥4)</p>
		<p class="text-3xl font-bold text-orange-500">{strongEarthquakes}</p>
		<p class="text-xs text-muted-foreground mt-2">Significant activity</p>
	</div>
</div>
