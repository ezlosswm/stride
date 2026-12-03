<script lang="ts">
	import { enhance } from '$app/forms';
	import SneakerCard from '$lib/components/SneakerCard.svelte';
	import { Sneaker } from '$lib/domain/Sneaker';
	import Button from '$lib/components/ui/button/button.svelte';
	import type { PageData } from './$types';

	const { data }: { data: PageData } = $props();
	const user = $derived(data.user);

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

<main class="relative mt-20 min-h-screen">
	<h1 class="text-xl">Dashboard</h1>

	<form method="POST" action="?/logout" use:enhance>
		<Button type="submit" variant="destructive">Logout</Button>
	</form>

	<h2>User Profile</h2>
	<p>Hey {user?.user_metadata.first_name}</p>
	<div class="text-muted-foreground">
		<p>
			{data.userProfile.gender}
		</p>
		<p>
			{data.userProfile.shoeSize}
		</p>

		<!-- Card component to display sneakers -->
		<SneakerCard sneaker={sneakerSample} />
	</div>
</main>
