<script lang="ts">
	interface Earthquake {
		id: string;
		properties: {
			mag: number;
			place: string;
			time: number;
			title: string;
		};
		geometry: {
			coordinates: [number, number, number];
		};
	}

	let { earthquakes = [], selectedEarthquake = null, onSelectEarthquake } = $props();
	let sortBy = $state<'magnitude' | 'time'>('magnitude');

	const sortedEarthquakes = [...earthquakes].sort((a, b) => {
		if (sortBy === 'magnitude') {
			return b.properties.mag - a.properties.mag;
		} else {
			return b.properties.time - a.properties.time;
		}
	});

	function getMagnitudeColor(magnitude: number): string {
		if (magnitude < 2) return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
		if (magnitude < 3) return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
		if (magnitude < 4) return 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200';
		if (magnitude < 5) return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
		if (magnitude < 6) return 'bg-red-200 text-red-900 dark:bg-red-800 dark:text-red-100';
		return 'bg-red-300 text-red-900 dark:bg-red-700 dark:text-red-100';
	}
</script>

<div class="bg-card rounded-lg border border-border shadow-sm overflow-hidden">
	<div class="p-4 border-b border-border flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
		<h2 class="text-lg font-semibold text-foreground">Recent Earthquakes</h2>
		<div class="flex gap-2">
			<button
				onclick={() => (sortBy = 'magnitude')}
				class="px-3 py-1 text-sm rounded-lg transition-colors {sortBy === 'magnitude'
					? 'bg-primary text-primary-foreground'
					: 'bg-secondary text-secondary-foreground hover:bg-accent'}"
			>
				By Magnitude
			</button>
			<button
				onclick={() => (sortBy = 'time')}
				class="px-3 py-1 text-sm rounded-lg transition-colors {sortBy === 'time'
					? 'bg-primary text-primary-foreground'
					: 'bg-secondary text-secondary-foreground hover:bg-accent'}"
			>
				By Time
			</button>
		</div>
	</div>

	<div class="overflow-x-auto">
		<table class="w-full text-sm">
			<thead class="bg-secondary border-b border-border">
				<tr>
					<th class="px-4 py-3 text-left font-semibold text-foreground">Location</th>
					<th class="px-4 py-3 text-left font-semibold text-foreground">Magnitude</th>
					<th class="px-4 py-3 text-left font-semibold text-foreground">Depth (km)</th>
					<th class="px-4 py-3 text-left font-semibold text-foreground">Time</th>
				</tr>
			</thead>
			<tbody>
				{#each sortedEarthquakes.slice(0, 10) as earthquake (earthquake.id)}
					<tr
						class="border-b border-border hover:bg-secondary/50 cursor-pointer transition-colors {selectedEarthquake?.id === earthquake.id
							? 'bg-primary/10'
							: ''}"
						onclick={() => onSelectEarthquake(earthquake)}
					>
						<td class="px-4 py-3 text-foreground truncate max-w-xs">
							{earthquake.properties.place}
						</td>
						<td class="px-4 py-3">
							<span class="px-2 py-1 rounded-full text-xs font-bold {getMagnitudeColor(earthquake.properties.mag)}">
								{earthquake.properties.mag.toFixed(1)}
							</span>
						</td>
						<td class="px-4 py-3 text-foreground">
							{earthquake.geometry.coordinates[2].toFixed(1)}
						</td>
						<td class="px-4 py-3 text-muted-foreground text-xs">
							{new Date(earthquake.properties.time).toLocaleTimeString()}
						</td>
					</tr>
				{/each}
			</tbody>
		</table>
	</div>

	{#if sortedEarthquakes.length === 0}
		<div class="p-8 text-center">
			<p class="text-muted-foreground">No earthquakes found with the current filter.</p>
		</div>
	{/if}
</div>
