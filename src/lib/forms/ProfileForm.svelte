<script lang="ts">
	import { zod4 } from 'sveltekit-superforms/adapters';
	import { superForm } from 'sveltekit-superforms';
	import { untrack } from 'svelte';
	import { Button } from '$lib/components/ui/button';
	import * as Form from '$lib/components/ui/form';
	import { Input } from '$lib/components/ui/input';
	import { profileSchema } from '$lib/schemas/profile';
	import { Mail } from '@lucide/svelte';

	let { form: initialForm } = $props();

	const form = superForm(
		untrack(() => initialForm),
		{
			validators: zod4(profileSchema)
		}
	);

	const { form: formData, enhance, message: formMessage } = form;
</script>

<!-- {#if formMessage}
	<div class="rounded-lg border border-border bg-background p-4 text-sm text-foreground">
		{formMessage}
	</div>
{/if} -->

<form method="POST" use:enhance>
	<div class="space-y-3">
		<Form.Field class="flex flex-col" {form} name="fullName">
			<Form.Control>
				{#snippet children({ props })}
					<div class="flex w-full flex-col gap-2">
						<Form.Label>Full name</Form.Label>
						<Input
							bind:value={$formData.fullName}
							{...props}
							type="text"
							placeholder="Carlos Gomez"
						/>
					</div>
				{/snippet}
			</Form.Control>
			<Form.FieldErrors />
		</Form.Field>

		<Form.Field class="flex flex-col" {form} name="email">
			<Form.Control>
				{#snippet children({ props })}
					<div class="flex w-full flex-col gap-2">
						<Form.Label>Email address</Form.Label>
						<div class="relative">
							<Input
								bind:value={$formData.email}
								{...props}
								type="email"
								class="pl-9"
								placeholder="carlos.gomez@example.com"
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

		<Button type="submit" class="w-full" size="lg">Save Profile Changes</Button>
	</div>
</form>
