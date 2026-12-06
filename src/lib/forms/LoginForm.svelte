<script lang="ts">
	import { Button } from '$lib/components/ui/button';
	import * as Form from '$lib/components/ui/form';
	import { Input } from '$lib/components/ui/input';
	import PasswordInput from '$lib/components/ui/PasswordInput.svelte';
	import { zod4 } from 'sveltekit-superforms/adapters';
	import { superForm } from 'sveltekit-superforms';
	import { untrack } from 'svelte';
	import { loginFormSchema } from '$lib/schemas/login';
	import { Lock, Mail } from '@lucide/svelte';

	let { form: initialForm } = $props();

	const form = superForm(
		untrack(() => initialForm),
		{
			validators: zod4(loginFormSchema)
		}
	);

	const { form: formData, enhance, message: formMessage } = form;
</script>

<form method="POST" action="?/loginWithPassword" use:enhance>
	<div class="space-y-3">
		<Form.Field class="flex flex-col" {form} name="email">
			<Form.Control>
				{#snippet children({ props })}
					<div class="flex w-full flex-col gap-2">
						<Form.Label>Email</Form.Label>
						<div class="relative">
							<Input
								bind:value={$formData.email}
								{...props}
								type="email"
								class="pl-9"
								placeholder="example@stride.com"
							/>
							<Mail
								class="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
							/>
						</div>
					</div>
				{/snippet}
			</Form.Control>
			<Form.FieldErrors />
		</Form.Field>

		<Form.Field class="flex flex-col" {form} name="password">
			<Form.Control>
				{#snippet children({ props })}
					<div class="flex flex-col gap-2">
						<Form.Label>Password</Form.Label>
						<div class="relative">
							<PasswordInput
								bind:value={$formData.password}
								{...props}
								type="password"
								class="pl-9"
								placeholder="•••••••••"
							/>
							<Lock
								class="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
							/>
						</div>
					</div>
				{/snippet}
			</Form.Control>
			<Form.FieldErrors />
		</Form.Field>

		{#if $formMessage}
			<div
				role="alert"
				class="rounded border border-destructive/30 bg-danger-subtle p-3 text-sm text-destructive"
			>
				{$formMessage}
			</div>
		{/if}

		<div class="mt-7">
			<Button type="submit" size="lg" class="w-full">Submit</Button>
		</div>
	</div>
</form>
