<script lang="ts">
	import { onMount } from 'svelte';
	import { slide } from 'svelte/transition';

	import logo from '$lib/assets/stride-logo.svg';
	import { navLinks } from '$lib/navLinks';

	import { Button } from '$lib/components/ui/button/index.js';
	import { Menu, X } from '@lucide/svelte';

	let scrolled = $state(false);
	let isMenuOpen = $state(false);

	onMount(() => {
		function handleScroll() {
			scrolled = window.scrollY > 0;
		}

		window.addEventListener('scroll', handleScroll, { passive: true });
		handleScroll();

		return () => {
			window.removeEventListener('scroll', handleScroll);
		};
	});
</script>

<header class="fixed inset-x-0 top-0 z-50 w-full bg-background" class:shadow-md={scrolled}>
	<div class="mx-auto max-w-7xl px-6">
		<nav aria-label="Primary navigation" class="flex h-20 items-center justify-between">
			<!-- Logo -->
			<Button href="/" class="size-20 p-0" variant="ghost">
				<img class="size-full object-contain" src={logo} alt="Stride Logo" />
			</Button>

			<!-- Desktop Navigation -->
			<ul class="hidden items-center gap-2 md:flex">
				{#each navLinks as nav (nav.title)}
					<li>
						<Button variant={nav.variant} href={nav.href}>
							{nav.title}
						</Button>
					</li>
				{/each}
			</ul>

			<!-- Mobile Menu Toggle -->
			<Button
				variant="outline"
				size="icon-lg"
				class="rounded-full md:hidden"
				aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
				aria-expanded={isMenuOpen}
				aria-controls="mobile-navigation"
				onclick={() => (isMenuOpen = !isMenuOpen)}
			>
				{#if isMenuOpen}
					<X />
				{:else}
					<Menu />
				{/if}
			</Button>
		</nav>

		<!-- Mobile Navigation -->
		{#if isMenuOpen}
			<div
				id="mobile-navigation"
				class="flex flex-col gap-3 border-t py-4 md:hidden"
				transition:slide={{ duration: 200 }}
			>
				{#each navLinks as nav (nav.title)}
					<Button
						variant={nav.variant}
						size="lg"
						class="w-full justify-start"
						href={nav.href}
						onclick={() => (isMenuOpen = false)}
					>
						{nav.title}
					</Button>
				{/each}
			</div>
		{/if}
	</div>
</header>
