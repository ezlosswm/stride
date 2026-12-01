<script lang="ts">
	import { enhance } from '$app/forms';
	import { Button } from '$lib/components/ui/button';
	import * as Card from '$lib/components/ui/card';
	import LoginForm from '$lib/forms/LoginForm.svelte';

	import GoogleIcon from '$lib/GoogleIcon.svelte';

	const { data } = $props();

	// TODO: ADD FORGOT PASSWORD FLOW
</script>

<svelte:head>
	<title>Login to your account | Stride</title>
	<meta
		name="description"
		content="Login to your Stride account and view your perfect sneaker fit."
	/>
</svelte:head>

<main class="flex min-h-dvh items-center justify-center px-4 pt-24 pb-8 sm:px-6">
	<Card.Root class="w-full max-w-lg">
		<Card.Header class="mb-3">
			<Card.Title class="text-xl font-semibold">Welcome back</Card.Title>

			<Card.Description>Sign in to track your favorited pairs of sneakers.</Card.Description>
		</Card.Header>

		<Card.Content class="space-y-5">
			<LoginForm form={data.form} />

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
					Don't have an account?
					<Button variant="link" href="/register" class="h-auto p-0 text-xs"
						>Create an account</Button
					>
				</p>
			</div>
		</Card.Content>
	</Card.Root>
</main>
