<script lang="ts">
	import { zod4 } from 'sveltekit-superforms/adapters';
	import { superForm } from 'sveltekit-superforms';
	import { untrack } from 'svelte';
	import { Button } from '$lib/components/ui/button';
	import * as Form from '$lib/components/ui/form';
	import { Input } from '$lib/components/ui/input';
	import { profileSchema } from '$lib/schemas/profile';
	import { Mail } from '@lucide/svelte';
	import type { User } from '$lib/domain/User';
	import type { UserProfile } from '$lib/domain/UserProfile';
	import type { SuperValidated } from 'sveltekit-superforms';
	import type { ProfileSchema } from '$lib/schemas/profile.js';
	import * as Select from '$lib/components/ui/select';
	import { genderCategories } from '$lib/constants/genderCategories';
	import { shoeSizes } from '$lib/constants/shoeSizes';

	// TODO: Needs to partially submit

	type Props = {
		user: User;
		profile: UserProfile;
		form: SuperValidated<ProfileSchema>;
	};

	let { form: initialForm, user, profile }: Props = $props();

	const form = superForm(
		untrack(() => initialForm),
		{
			validators: zod4(profileSchema)
		}
	);

	const { form: formData, enhance, message: formMessage } = form;

	const selectedShoeSize = $derived(
		shoeSizes.find((size) => {
			if ($formData.gender === 'women') {
				return size.female === $formData.shoeSize;
			}

			return size.male === $formData.shoeSize;
		})
	);

	const shoeSizeLabel = $derived.by(() => {
		if (!selectedShoeSize) return 'Select shoe size';

		if ($formData.gender === 'men') {
			return `US M ${selectedShoeSize.male}`;
		}

		if ($formData.gender === 'women') {
			return `US W ${selectedShoeSize.female}`;
		}

		return selectedShoeSize.value;
	});

	function handleGenderChange(value: string | undefined) {
		if (!value) return;

		if (!['men', 'women', 'unisex'].includes(value)) return;

		$formData.gender = value as 'men' | 'women' | 'unisex';
		$formData.shoeSize = '';
	}
</script>

<!-- {#if formMessage}
	<div class="rounded-lg border border-border bg-background p-4 text-sm text-foreground">
		{formMessage}
	</div>
{/if} -->

<form method="POST" action="?/save" use:enhance>
	<div class="space-y-3">
		<div class="flex flex-col gap-3 sm:flex-row">
			<Form.Field class="flex w-full flex-col" {form} name="fullName">
				<Form.Control>
					{#snippet children({ props })}
						<div class="flex w-full flex-col gap-2">
							<Form.Label>Full name</Form.Label>
							<Input
								bind:value={$formData.fullName}
								{...props}
								type="text"
								placeholder={user.fullName}
							/>
						</div>
					{/snippet}
				</Form.Control>
				<Form.FieldErrors />
			</Form.Field>

			<Form.Field class="flex w-full flex-col" {form} name="email">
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
									placeholder={user.email}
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
		</div>

		<div class="flex flex-col gap-3 sm:flex-row">
			<Form.Fieldset class="flex w-full flex-col" {form} name="gender">
				<Form.Legend class="text-xs">Sizing category</Form.Legend>

				<Select.Root
					name="gender"
					type="single"
					value={$formData.gender}
					onValueChange={handleGenderChange}
				>
					<Form.Control>
						{#snippet children({ props })}
							<Select.Trigger {...props} class="w-full">
								<Select.Value placeholder={`${profile.gender}`}>
									{genderCategories.find((category) => category.value === $formData.gender)
										?.label ?? 'Select sizing category'}
								</Select.Value>
							</Select.Trigger>
						{/snippet}
					</Form.Control>

					<Select.Content class="w-full">
						{#each genderCategories as category}
							<Select.Item class="capitalize" value={category.value}>
								{category.label}
							</Select.Item>
						{/each}
					</Select.Content>
				</Select.Root>

				<Form.FieldErrors />
			</Form.Fieldset>

			<Form.Fieldset class="flex w-full flex-col" {form} name="shoeSize">
				<Form.Legend class="text-xs">Default US shoe size</Form.Legend>

				<Select.Root name="shoeSize" type="single" bind:value={$formData.shoeSize}>
					<Form.Control>
						{#snippet children({ props })}
							<Select.Trigger {...props} class="w-full">
								<Select.Value placeholder={`${profile.shoeSize}`}>
									<!-- {shoeSizeLabel} -->
									{profile.shoeSize.toString()}
								</Select.Value>
							</Select.Trigger>
						{/snippet}
					</Form.Control>

					<Select.Content class="w-full">
						{#each shoeSizes as size}
							<Select.Item value={$formData.gender === 'women' ? size.female : size.male}>
								{#if $formData.gender === 'men'}
									US M {size.male}
								{:else if $formData.gender === 'women'}
									US W {size.female}
								{:else}
									{size.value}
								{/if}
							</Select.Item>
						{/each}
					</Select.Content>
				</Select.Root>
				{#if selectedShoeSize}
					<span class="text-xs text-muted-foreground">
						Equivalent sizing: {selectedShoeSize.value}
					</span>
				{/if}

				<Form.FieldErrors />
			</Form.Fieldset>
		</div>

		<Button type="submit" class="w-full rounded-full" size="lg">Save Profile Changes</Button>
	</div>
</form>
