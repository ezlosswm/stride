<script lang="ts">
	import { enhance } from '$app/forms';
	import Button from '$lib/components/ui/button/button.svelte';
	import type { PageData } from './$types';

	const { data }: { data: PageData } = $props();
	const user = $derived(data.user);
</script>

<main class="relative mt-20 min-h-screen">
	<h1 class="text-xl">Dashboard</h1>

	<form method="POST" action="?/logout" use:enhance>
		<Button type="submit" variant="destructive">Logout</Button>
	</form>

	<h2>User Profile</h2>
	<!-- <pre>{JSON.stringify(data.sampleProfile, null, 2)}</pre> -->
	<p>Hey {user?.user_metadata.first_name}</p>
	<div class="text-muted-foreground">
		<!-- <p>
			{data.sampleProfile.gender}
		</p>
		<p>
			{data.sampleProfile.shoeSize}
		</p> -->
	</div>
</main>
