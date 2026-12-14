<script lang="ts">
	import SneakerCard from '$lib/components/SneakerCard.svelte';
	import * as Card from '$lib/components/ui/card';
	import { Sneaker } from '$lib/domain/sneakers/Sneaker';
	import type { PageProps } from './$types';
	import DashboardSearchForm from '$lib/forms/DashboardSearchForm.svelte';

	const { data, form: actionData }: PageProps = $props();

	let products = $derived(actionData?.products ?? []);

	let samplequery = $state('Sample query ...');

	const sneakerSample = new Sneaker(
		'1',
		'Nike',
		'Air Jordan 41',
		'https://example.com/image.jpg',
		199,
		new Date(),
		'Core Black / Cloud White',
		'Men',
		'123456789',
		false,
		'air-jordan-1'
	);
</script>

<main>
	<div class="w-full max-w-sm p-(--card-spacing)">
		<h1 class="font-heading text-2xl font-medium tracking-[-1px]">Your favorited sneakers.</h1>
		<p class="text-sm text-muted-foreground">
			Live lowest asks across StockX and GOAT. Search below to add more pairs to your watchlist.
		</p>
	</div>

	<Card.Root>
		<Card.Header>
			<DashboardSearchForm {samplequery} form={data.form} />
		</Card.Header>
	</Card.Root>

	<div class="px-5 md:px-8">
		<pre>{samplequery}</pre>
	</div>

	<!-- Card component to display sneakers -->
	{#if products.length > 0}
		<pre>{JSON.stringify(products.length, null, 2)}</pre>
	{:else}
		<p>No products found</p>
	{/if}
	<SneakerCard sneaker={sneakerSample} />
</main>
