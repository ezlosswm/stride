<script lang="ts">
	import * as Card from '$lib/components/ui/card';
	import { Button } from '$lib/components/ui/button';
	import { LogOut } from '@lucide/svelte';
	import ProfileForm from '$lib/forms/ProfileForm.svelte';
	import { enhance } from '$app/forms';
	import type { User } from '$lib/domain/User.js';
	import type { UserProfile } from '$lib/domain/UserProfile.js';
	import type { SuperValidated } from 'sveltekit-superforms';
	import type { ProfileSchema } from '$lib/schemas/profile.js';

	type PageData = {
		user: User;
		profile: UserProfile;
		form: SuperValidated<ProfileSchema>;
	};

	const { data }: { data: PageData } = $props();
	const { user, profile } = $derived(data);
</script>

<main class="mx-auto max-w-7xl space-y-5 px-4 py-8 sm:px-6 lg:px-8">
	<Card.Root class="gap-0">
		<Card.Header class="flex items-center gap-2 p-(--card-spacing)">
			<!-- Avatar -->
			<div class="size-16 rounded-full bg-neutral-300 sm:size-12"></div>

			<!-- Name & email -->
			<div class="flex flex-col gap-px">
				<Card.Title class="text-lg">{user.fullName}</Card.Title>
				<Card.Description class="flex flex-col sm:flex-row">
					<span>{user.email}</span>
					<span class="hidden sm:block">•</span>
					<span class="capitalize">US {profile?.gender}'s Size {profile?.shoeSize}</span>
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
			<ProfileForm {user} {profile} form={data.form} />
		</Card.Content>
	</Card.Root>

	<Card.Root class="sm:flex-row">
		<Card.Header class="w-full flex-1">
			<Card.Title class="text-2xl">Google Account</Card.Title>
			<Card.Description>
				Link your Google account for one-click sign-in across devices.
			</Card.Description>
		</Card.Header>
		<Card.Action class="w-full p-(--card-spacing) sm:w-1/4">
			<Button variant="outline" size="lg" class="w-full rounded-full font-semibold tracking-[1px]"
				>Link Google</Button
			>
		</Card.Action>
	</Card.Root>

	<Card.Root class="border border-danger sm:flex-row">
		<Card.Header class="w-full flex-1">
			<Card.Title class="text-2xl text-danger">Delete Account</Card.Title>
			<Card.Description>
				Permanently delete your STRIDE account, favorited sneakers, and purchase history. This
				action cannot be undone.
			</Card.Description>
		</Card.Header>
		<Card.Action class="w-full p-(--card-spacing) sm:w-1/4">
			<Button
				size="lg"
				class="w-full rounded-full border bg-destructive font-semibold tracking-[1px] text-background"
				>Delete Account</Button
			>
		</Card.Action>
	</Card.Root>
</main>
