<script lang="ts">
	import './layout.css';
	// import favicon from '$lib/assets/favicon.svg';
	import stride from '$lib/assets/stride-s.svg';
	import Analytics from '$lib/components/Analytics.svelte';

	let { children } = $props();
</script>

<svelte:head><link rel="icon" href={stride} /></svelte:head>

<Analytics />

{@render children()}
