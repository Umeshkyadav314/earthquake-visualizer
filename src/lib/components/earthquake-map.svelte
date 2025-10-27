<script lang="ts">
	import { onMount } from 'svelte';
	import L from 'leaflet';
	import 'leaflet/dist/leaflet.css';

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

	let { earthquakes = [], selectedEarthquake = null, onSelectEarthquake } = $props();

	let mapContainer: HTMLDivElement;
	let map: L.Map;
	let markers: L.CircleMarker[] = [];

	onMount(() => {
		// Initialize map
		map = L.map(mapContainer).setView([20, 0], 2);

		// Add tile layer
		L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
			attribution: '© OpenStreetMap contributors',
			maxZoom: 19,
		}).addTo(map);

		// Add earthquakes
		updateMarkers();

		return () => {
			map.remove();
		};
	});

	function getMagnitudeColor(magnitude: number): string {
		if (magnitude < 2) return '#90EE90'; // Light green
		if (magnitude < 3) return '#FFD700'; // Gold
		if (magnitude < 4) return '#FFA500'; // Orange
		if (magnitude < 5) return '#FF6347'; // Tomato
		if (magnitude < 6) return '#DC143C'; // Crimson
		return '#8B0000'; // Dark red
	}

	function getMagnitudeRadius(magnitude: number): number {
		return Math.max(5, magnitude * 3);
	}

	function updateMarkers() {
		if (!map) return;

		// Remove old markers
		markers.forEach((marker) => map.removeLayer(marker));
		markers = [];

		// Add new markers
		earthquakes.forEach((earthquake) => {
			const [lon, lat] = earthquake.geometry.coordinates;
			const magnitude = earthquake.properties.mag;

			const circle = L.circleMarker([lat, lon], {
				radius: getMagnitudeRadius(magnitude),
				fillColor: getMagnitudeColor(magnitude),
				color: '#000',
				weight: 1,
				opacity: 0.8,
				fillOpacity: 0.7,
			});

			circle.bindPopup(`
				<div class="text-sm">
					<p class="font-bold">${earthquake.properties.place}</p>
					<p>Magnitude: ${magnitude.toFixed(1)}</p>
					<p>Depth: ${earthquake.geometry.coordinates[2].toFixed(1)} km</p>
				</div>
			`);

			circle.on('click', () => {
				onSelectEarthquake(earthquake);
			});

			circle.addTo(map);
			markers.push(circle);
		});

		// Highlight selected earthquake
		if (selectedEarthquake) {
			const [lon, lat] = selectedEarthquake.geometry.coordinates;
			const magnitude = selectedEarthquake.properties.mag;

			const selectedCircle = L.circleMarker([lat, lon], {
				radius: getMagnitudeRadius(magnitude) + 5,
				fillColor: getMagnitudeColor(magnitude),
				color: '#fff',
				weight: 3,
				opacity: 1,
				fillOpacity: 0.9,
			});

			selectedCircle.addTo(map);
			map.setView([lat, lon], 5);
		}
	}

	$effect(() => {
		updateMarkers();
	});
</script>

<div bind:this={mapContainer} class="w-full h-full"></div>

<style>
	:global(.leaflet-container) {
		font-family: inherit;
	}

	:global(.dark .leaflet-container) {
		background-color: hsl(240 10% 3.9%);
	}

	:global(.leaflet-popup-content-wrapper) {
		background-color: hsl(var(--color-card));
		color: hsl(var(--color-card-foreground));
		border-radius: 0.5rem;
	}

	:global(.leaflet-popup-tip) {
		background-color: hsl(var(--color-card));
	}
</style>
