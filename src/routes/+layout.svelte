<script lang="ts">
	import '../app.css';
	import { onMount } from 'svelte';

	let { children } = $props();
	let isDark = $state(false);

	onMount(() => {
		// Check for saved theme preference or system preference
		const saved = localStorage.getItem('theme');
		if (saved) {
			isDark = saved === 'dark';
		} else {
			isDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
		}
		applyTheme();
	});

	function applyTheme() {
		const html = document.documentElement;
		if (isDark) {
			html.classList.add('dark');
		} else {
			html.classList.remove('dark');
		}
		localStorage.setItem('theme', isDark ? 'dark' : 'light');
	}

	function toggleTheme() {
		isDark = !isDark;
		applyTheme();
	}
</script>

<div class="min-h-screen bg-background text-foreground transition-colors duration-300">
	<!-- Theme Toggle Button -->
	<div class="fixed top-4 right-4 z-50">
		<button
			onclick={toggleTheme}
			class="p-2 rounded-lg bg-secondary hover:bg-accent transition-colors duration-200 shadow-lg"
			aria-label="Toggle theme"
		>
			{#if isDark}
				<svg
					class="w-5 h-5 text-yellow-400"
					fill="currentColor"
					viewBox="0 0 20 20"
				>
					<path
						fill-rule="evenodd"
						d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4.22 1.78a1 1 0 011.414 0l.707.707a1 1 0 01-1.414 1.414l-.707-.707a1 1 0 010-1.414zm2.828 2.828a1 1 0 011.414 0l.707.707a1 1 0 01-1.414 1.414l-.707-.707a1 1 0 010-1.414zm2.828 2.829a1 1 0 011.414 0l.707.707a1 1 0 01-1.414 1.414l-.707-.707a1 1 0 010-1.414zM10 7a3 3 0 100 6 3 3 0 000-6zm-4.22-1.78a1 1 0 011.414 0l.707.707a1 1 0 01-1.414 1.414L5.78 5.22a1 1 0 010-1.414zm2.828-2.829a1 1 0 011.414 0l.707.707a1 1 0 01-1.414 1.414l-.707-.707a1 1 0 010-1.414zM10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1z"
						clip-rule="evenodd"
					/>
				</svg>
			{:else}
				<svg
					class="w-5 h-5 text-slate-700"
					fill="currentColor"
					viewBox="0 0 20 20"
				>
					<path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
				</svg>
			{/if}
		</button>
	</div>

	{@render children()}
</div>
