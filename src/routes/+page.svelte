<script lang="ts">
	import { onMount } from 'svelte';
	import EarthquakeMap from '$lib/components/earthquake-map.svelte';
	import EarthquakeStats from '$lib/components/earthquake-stats.svelte';
	import EarthquakeList from '$lib/components/earthquake-list.svelte';

	interface Earthquake {
		id: string;
		properties: {
			mag: number;
			place: string;
			time: number;
			url: string;
			title: string;
		};
		geometry: {
			coordinates: [number, number, number];
		};
	}

	let earthquakes: Earthquake[] = $state([]);
	let loading = $state(true);
	let error: string | null = $state(null);
	let selectedEarthquake: Earthquake | null = $state(null);
	let filteredMagnitude = $state(0);
	let filteredEarthquakes: Earthquake[] = $state([]);

	onMount(async () => {
		await fetchEarthquakes();
	});

	async function fetchEarthquakes() {
		try {
			loading = true;
			error = null;
			const response = await fetch(
				'https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_day.geojson'
			);

			if (!response.ok) {
				throw new Error('Failed to fetch earthquake data');
			}

			const data = await response.json();
			earthquakes = data.features || [];
			filteredEarthquakes = earthquakes.filter((eq) => eq.properties.mag >= filteredMagnitude);
		} catch (err) {
			error = err instanceof Error ? err.message : 'An error occurred while fetching data';
			console.error('Error fetching earthquakes:', err);
		} finally {
			loading = false;
		}
	}

	function handleRefresh() {
		fetchEarthquakes();
	}

	function handleSelectEarthquake(earthquake: Earthquake) {
		selectedEarthquake = earthquake;
	}

	// $derived filteredEarthquakes = earthquakes.filter((eq) => eq.properties.mag >= filteredMagnitude);
</script>

<main class="min-h-screen bg-background">
	<!-- Header -->
	<header class="bg-card border-b border-border shadow-sm sticky top-0 z-40">
		<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
			<div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
				<div>
					<h1 class="text-2xl sm:text-3xl font-bold text-foreground flex items-center gap-2">
						<svg
							class="w-8 h-8 text-destructive"
							fill="none"
							stroke="currentColor"
							viewBox="0 0 24 24"
						>
							<path
								stroke-linecap="round"
								stroke-linejoin="round"
								stroke-width="2"
								d="M13 10V3L4 14h7v7l9-11h-7z"
							/>
						</svg>
						Earthquake Visualizer
					</h1>
					<p class="text-sm text-muted-foreground mt-1">
						Real-time seismic activity monitoring
					</p>
				</div>
				<button
					onclick={handleRefresh}
					disabled={loading}
					class="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:opacity-90 disabled:opacity-50 transition-opacity duration-200 flex items-center gap-2 justify-center"
				>
					<svg
						class="w-4 h-4 {loading ? 'animate-spin' : ''}"
						fill="none"
						stroke="currentColor"
						viewBox="0 0 24 24"
					>
						<path
							stroke-linecap="round"
							stroke-linejoin="round"
							stroke-width="2"
							d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
						/>
					</svg>
					{loading ? 'Refreshing...' : 'Refresh'}
				</button>
			</div>
		</div>
	</header>

	<!-- Main Content -->
	<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
		{#if error}
			<div class="bg-destructive/10 border border-destructive/20 rounded-lg p-4 mb-6">
				<p class="text-destructive font-medium">Error: {error}</p>
				<button
					onclick={handleRefresh}
					class="mt-2 text-sm text-destructive hover:underline"
				>
					Try again
				</button>
			</div>
		{/if}

		{#if loading}
			<div class="flex items-center justify-center py-12">
				<div class="text-center">
					<div class="w-12 h-12 border-4 border-secondary border-t-primary rounded-full animate-spin mx-auto mb-4"></div>
					<p class="text-muted-foreground">Loading earthquake data...</p>
				</div>
			</div>
		{:else}
			<!-- Stats Section -->
			<EarthquakeStats {earthquakes} {filteredEarthquakes} />

			<!-- Main Grid -->
			<div class="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
				<!-- Map Section -->
				<div class="lg:col-span-2">
					<div class="bg-card rounded-lg border border-border shadow-sm overflow-hidden">
						<div class="p-4 border-b border-border">
							<h2 class="text-lg font-semibold text-foreground">Seismic Activity Map</h2>
						</div>
						<div class="h-96 sm:h-[500px]">
							<EarthquakeMap
								{earthquakes}
								{selectedEarthquake}
								onSelectEarthquake={handleSelectEarthquake}
							/>
						</div>
					</div>
				</div>

				<!-- Sidebar -->
				<div class="flex flex-col gap-6">
					<!-- Filter Section -->
					<div class="bg-card rounded-lg border border-border shadow-sm p-4">
						<h3 class="text-sm font-semibold text-foreground mb-4">Filter by Magnitude</h3>
						<div class="space-y-3">
							<input
								type="range"
								min="0"
								max="9"
								step="0.1"
								bind:value={filteredMagnitude}
								class="w-full h-2 bg-secondary rounded-lg appearance-none cursor-pointer accent-primary"
							/>
							<div class="flex items-center justify-between">
								<span class="text-sm text-muted-foreground">Magnitude:</span>
								<span class="text-lg font-bold text-primary">{filteredMagnitude.toFixed(1)}</span>
							</div>
							<p class="text-xs text-muted-foreground">
								Showing {filteredEarthquakes.length} of {earthquakes.length} earthquakes
							</p>
						</div>
					</div>

					<!-- Selected Earthquake Details -->
					{#if selectedEarthquake}
						<div class="bg-card rounded-lg border border-border shadow-sm p-4">
							<h3 class="text-sm font-semibold text-foreground mb-3">Details</h3>
							<div class="space-y-3 text-sm">
								<div>
									<p class="text-muted-foreground">Location</p>
									<p class="font-medium text-foreground truncate">
										{selectedEarthquake.properties.place}
									</p>
								</div>
								<div>
									<p class="text-muted-foreground">Magnitude</p>
									<p class="font-bold text-lg text-destructive">
										{selectedEarthquake.properties.mag.toFixed(1)}
									</p>
								</div>
								<div>
									<p class="text-muted-foreground">Depth</p>
									<p class="font-medium text-foreground">
										{selectedEarthquake.geometry.coordinates[2].toFixed(1)} km
									</p>
								</div>
								<div>
									<p class="text-muted-foreground">Time</p>
									<p class="font-medium text-foreground text-xs">
										{new Date(selectedEarthquake.properties.time).toLocaleString()}
									</p>
								</div>
								<a
									href={selectedEarthquake.properties.url}
									target="_blank"
									rel="noopener noreferrer"
									class="inline-block mt-2 text-primary hover:underline text-xs font-medium"
								>
									View on USGS →
								</a>
							</div>
						</div>
					{/if}
				</div>
			</div>

			<!-- Earthquake List -->
			<div class="mt-6">
				<EarthquakeList
					earthquakes={filteredEarthquakes}
					{selectedEarthquake}
					onSelectEarthquake={handleSelectEarthquake}
				/>
			</div>
		{/if}
	</div>
</main>
