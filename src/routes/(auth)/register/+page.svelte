<script lang="ts">
	import { enhance } from '$app/forms';
	import { Button } from '$lib/components/ui/button';
	import * as Card from '$lib/components/ui/card';

	import RegistrationForm from '$lib/forms/RegistrationForm.svelte';
	import GoogleIcon from '$lib/GoogleIcon.svelte';

	const { data } = $props();
</script>

<svelte:head>
	<title>Create account | Stride</title>
	<meta
		name="description"
		content="Create your Stride account and find your perfect sneaker fit."
	/>
</svelte:head>

<main class="flex min-h-dvh items-center justify-center px-4 pt-24 pb-8 sm:px-6">
	<Card.Root class="w-full max-w-lg">
		<Card.Header class="mb-3">
			<Card.Title class="text-xl font-semibold">Create account</Card.Title>

			<Card.Description>Create your account to get started with Stride.</Card.Description>
		</Card.Header>

		<Card.Content class="space-y-5">
			<RegistrationForm form={data.form} />

			<div class="flex items-center gap-4">
				<div class="h-px flex-1 bg-border"></div>
				<span class="text-xs font-medium text-muted-foreground"> OR </span>
				<div class="h-px flex-1 bg-border"></div>
			</div>

			<div class="space-y-4 text-center">
				<form method="POST" action="?/loginWithGoogle" use:enhance>
					<Button type="submit" size="lg" variant="outline" class="w-full gap-2">
						<GoogleIcon />
						Login with Google
					</Button>
				</form>

				<p class="mt-2 text-xs text-muted-foreground">
					Already have an account?
					<Button variant="link" href="/login" class="h-auto p-0 text-xs">Log in</Button>
				</p>
			</div>
		</Card.Content>
	</Card.Root>
</main>
