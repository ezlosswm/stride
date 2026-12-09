<script lang="ts">
	import * as Form from '$lib/components/ui/form';
	import * as RadioGroup from '$lib/components/ui/radio-group';
	import { onboardingFormSchema } from '$lib/schemas/onboarding';
	import { superForm } from 'sveltekit-superforms';
	import { zod4 } from 'sveltekit-superforms/adapters';
	import { genderCategories } from '$lib/constants/genderCategories';
	import { Button } from '$lib/components/ui/button';
	import { shoeSizes } from '$lib/constants/shoeSizes';
	import { untrack } from 'svelte';

	let { form: initialForm } = $props();

	const form = superForm(
		untrack(() => initialForm),
		{
			validators: zod4(onboardingFormSchema)
		}
	);

	const { form: formData, enhance } = form;

	const selectedShoeSize = $derived(
		shoeSizes.find((size) => {
			if ($formData.gender === 'women') {
				return size.female === $formData.shoeSize;
			}

			return size.male === $formData.shoeSize;
		})
	);

	function handleGenderChange(value: string | undefined) {
		if (!value) return;

		if (!['men', 'women', 'unisex'].includes(value)) return;

		$formData.gender = value as 'men' | 'women' | 'unisex';
		$formData.shoeSize = '';
	}
</script>

<form method="POST" use:enhance>
	<div class="space-y-3">
		<Form.Fieldset class="flex flex-col gap-2" {form} name="gender">
			<Form.Legend>Select gender</Form.Legend>

			<RadioGroup.Root
				value={$formData.gender}
				onValueChange={handleGenderChange}
				class="grid grid-cols-1 gap-4 sm:grid-cols-3"
				name="gender"
			>
				{#each genderCategories as category}
					<Form.Control>
						{#snippet children({ props })}
							<Form.Label
								class="w-full cursor-pointer rounded-lg border border-border p-3 transition-colors duration-100 ease-in hover:border-primary/60 has-data-[state=checked]:border-primary has-data-[state=checked]:bg-primary/8"
							>
								<div class="flex w-full flex-col place-content-center gap-2">
									<div class="flex w-full flex-1 justify-between">
										<Form.Label class="text-sm font-medium">
											{category.label}
										</Form.Label>

										<RadioGroup.Item
											{...props}
											value={category.value}
											class="size-4 shrink-0 border border-input text-primary data-[state=checked]:border-primary"
										/>
									</div>

									<p class="text-muted-foreground">
										{category.description}
									</p>
								</div>
							</Form.Label>
						{/snippet}
					</Form.Control>
				{/each}
			</RadioGroup.Root>

			<Form.FieldErrors />
		</Form.Fieldset>

		<Form.Fieldset class="flex flex-col" {form} name="shoeSize">
			<div class="flex justify-between">
				<Form.Legend>Select your US shoe size</Form.Legend>
			</div>

			<RadioGroup.Root
				bind:value={$formData.shoeSize}
				class="grid grid-cols-4 sm:grid-cols-6"
				name="shoeSize"
			>
				{#each shoeSizes as shoeSize}
					<Form.Control>
						{#snippet children({ props })}
							<Form.Label
								class="flex cursor-pointer justify-center rounded-lg border border-border p-3 transition-colors duration-100 ease-in hover:border-primary/60 has-data-[state=checked]:bg-primary/80 has-data-[state=checked]:text-background"
							>
								<div>
									<RadioGroup.Item
										class="hidden"
										{...props}
										value={$formData.gender === 'women' ? shoeSize.female : shoeSize.male}
									/>

									<p>
										{#if $formData.gender === 'men'}
											{shoeSize.male}
										{:else if $formData.gender === 'women'}
											{shoeSize.female}
										{:else}
											{shoeSize.male} / {shoeSize.female}
										{/if}
									</p>
								</div>
							</Form.Label>
						{/snippet}
					</Form.Control>
				{/each}
			</RadioGroup.Root>

			{#if selectedShoeSize}
				<p class="text-sm text-muted-foreground">
					Equivalent sizing: {selectedShoeSize.value}
				</p>
			{/if}

			<Form.FieldErrors />
		</Form.Fieldset>

		<div
			class="flex flex-col-reverse items-center justify-between gap-3 border-t border-border pt-(--card-spacing) sm:flex-row"
		>
			<p class="text-muted-foreground">You can update your size anytime in Profile</p>

			<Button type="submit" class="h-11 w-full rounded-full px-6 sm:w-auto" size="lg">
				Save & Go to Dashboard
			</Button>
		</div>
	</div>
</form>
