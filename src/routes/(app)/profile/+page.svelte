<!-- Beginning card -->
<script lang="ts">
	import * as Card from '$lib/components/ui/card';
	import { Button } from '$lib/components/ui/button';
	import { LogOut } from '@lucide/svelte';
	import ProfileForm from '$lib/forms/ProfileForm.svelte';
	import { enhance } from '$app/forms';

	let { data } = $props();
</script>

<main class="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
	<Card.Root class="gap-0">
		<Card.Header class="flex items-center gap-2 p-(--card-spacing)">
			<!-- Avatar -->
			<div class="size-16 rounded-full bg-neutral-300 sm:size-12"></div>

			<!-- Name & email -->
			<div class="flex flex-col gap-px">
				<Card.Title class="text-lg">Carlos Gomez</Card.Title>
				<Card.Description class="flex flex-col sm:flex-row">
					<span>carlos.gomez@example.com</span>
					<span class="hidden sm:block">•</span>
					<span>US Men's US 10</span>
				</Card.Description>
			</div>
		</Card.Header>
		<Card.Action class="w-full p-(--card-spacing)">
			<form method="POST" action="?/logout" use:enhance>
				<Button type="submit" variant="outline" class="w-full gap-1.5 rounded-full" size="lg">
					<LogOut class="size-4" />

					<span class="text-xs tracking-[1px]"> Sign Out </span>
				</Button>
			</form>
		</Card.Action>
	</Card.Root>

	<Card.Root>
		<Card.Header>
			<Card.Title class="text-xl">Personal & Fit Details</Card.Title>
			<Card.Description>
				Keep your contact details and default sneaker sizing up to date.
			</Card.Description>
		</Card.Header>
		<Card.Content>
			<ProfileForm form={data.form} />
		</Card.Content>
	</Card.Root>
</main>
