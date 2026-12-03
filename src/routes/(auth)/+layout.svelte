<script lang="ts">
	import Footer from '$lib/components/Footer.svelte';
	import NavigationHeader from '$lib/components/NavigationHeader.svelte';

	let { children } = $props();
</script>

<!-- <svelte:head><link rel="icon" href={stride} /></svelte:head> -->

<NavigationHeader />
{@render children()}
<Footer />
