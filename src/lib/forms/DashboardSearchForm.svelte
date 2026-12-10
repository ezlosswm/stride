<script lang="ts">
	import { Search } from '@lucide/svelte';
	import * as Form from '$lib/components/ui/form';
	import * as InputGroup from '$lib/components/ui/input-group';
	import { superForm } from 'sveltekit-superforms';
	import { untrack } from 'svelte';
	import { zod4 } from 'sveltekit-superforms/adapters';
	import { searchFormSchema } from '$lib/schemas/search';

	let { form: initialForm, samplequery } = $props();

	const form = superForm(
		untrack(() => initialForm),
		{
			validators: zod4(searchFormSchema)
		}
	);

	const { form: formData, enhance } = form;
</script>

<form method="POST" action="?/search" use:enhance>
	<Form.Field {form} name="query">
		<Form.Control>
			{#snippet children({ props })}
				<InputGroup.Root>
					<InputGroup.Input {...props} bind:value={$formData.query} placeholder={samplequery} />
					<InputGroup.Addon>
						<Search />
					</InputGroup.Addon>

					<InputGroup.Addon align="inline-end">
						<InputGroup.Button type="submit" variant="default" class="rounded-full px-2"
							>Search</InputGroup.Button
						>
					</InputGroup.Addon>
				</InputGroup.Root>
			{/snippet}
		</Form.Control>
		<Form.FieldErrors />
	</Form.Field>
</form>
