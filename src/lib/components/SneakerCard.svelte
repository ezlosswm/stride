<script lang="ts">
	import type { Sneaker } from '$lib/domain/Sneaker';
	import * as Card from '$lib/components/ui/card';
	import { HeartIcon } from '@lucide/svelte';

	let { sneaker }: { sneaker: Sneaker } = $props();
</script>

<Card.Root class="w-[400px]">
	<div class="px-(--card-spacing)">
		<div class="relative size-full bg-neutral-200/60">
			<div
				class="absolute top-3 right-3 rounded-lg border border-border bg-background p-3"
				class:fill-red-600={sneaker.isFavorite}
			>
				<HeartIcon class="size-4 " />
			</div>

			<!-- Image -->
			<div class="aspect-square rounded-(--card-radius)"></div>

			<!-- Sneaker category -->
			<div
				class="absolute bottom-3 left-3 rounded-lg border border-border bg-background/30 px-4 py-2"
			>
				<p class="rounded-lg text-muted-foreground">Basketball</p>
			</div>
		</div>
	</div>

	<Card.Header>
		<span class="font-heading tracking-wider text-muted-foreground uppercase">
			{sneaker.brand}
		</span>
		<Card.Title class="text-lg font-medium">{sneaker.name}</Card.Title>
		<Card.Description>{sneaker.colorway}</Card.Description>
	</Card.Header>

	<Card.Content>
		<div class="flex items-end justify-between">
			<div class="flex flex-col">
				<span class="font-heading tracking-wider uppercase">Lowest</span>
				<p class="font-heading text-lg font-bold">${sneaker.price.toFixed(2)}</p>
			</div>

			<div class="border border-border px-3 py-1 tracking-wide text-muted-foreground uppercase">
				<p>GOAT</p>
			</div>
		</div>
	</Card.Content>
</Card.Root>
