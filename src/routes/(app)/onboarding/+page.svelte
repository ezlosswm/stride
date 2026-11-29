<script lang="ts">
	import * as Card from '$lib/components/ui/card';
	import OnboardingForm from '$lib/forms/OnboardingForm.svelte';

	const { data } = $props();
</script>

<svelte:head>
	<title>Set your shoe size | Stride</title>
	<meta
		name="description"
		content="Set your default shoe size to personalize your Stride experience."
	/>
</svelte:head>

<main class="flex min-h-dvh items-center justify-center px-4 pt-24 pb-8 sm:px-6">
	<Card.Root class="w-full max-w-3xl space-y-5">
		<!-- Progress -->
		<div class="space-y-2 px-(--card-spacing)">
			<div class="flex justify-between text-xs">
				<p class="font-medium text-primary">Step 1 of 1 - Fit preferences</p>
				<p class="text-muted-foreground">US Sizing</p>
			</div>

			<div
				class="h-1 w-full overflow-hidden rounded-full bg-primary/20"
				role="progressbar"
				aria-label="Onboarding progress"
				aria-valuemin={0}
				aria-valuemax={1}
				aria-valuenow={1}
			>
				<div class="h-full w-full rounded-full bg-primary"></div>
			</div>
		</div>

		<Card.Header>
			<Card.Title class="text-2xl leading-9 tracking-tight">
				Set your default sneaker size.
			</Card.Title>

			<Card.Description>
				We use your gender and shoe size to show the most accurate information when searching for
				your favorite shoes.
			</Card.Description>
		</Card.Header>

		<Card.Content>
			<OnboardingForm form={data.form} />
		</Card.Content>
	</Card.Root>
</main>
