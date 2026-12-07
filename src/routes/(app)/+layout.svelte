<script lang="ts">
	// import favicon from '$lib/assets/favicon.svg';
	// import stride from '$lib/assets/stride-s.svg';
	import Footer from '$lib/components/Footer.svelte';
	import DashboardNavigation from '$lib/components/DashboardNavigation.svelte';
	import DashboardMobileNavigation from '$lib/components/DashboardMobileNavigation.svelte';

	let { data, children } = $props();

	const userInfo = $derived(data.user);
</script>

<!-- <svelte:head><link rel="icon" href={stride} /></svelte:head> -->

<DashboardNavigation userName={userInfo.fullName} />

{@render children()}

<DashboardMobileNavigation />
<Footer />
