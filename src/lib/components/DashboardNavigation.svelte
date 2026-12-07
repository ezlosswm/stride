<script lang="ts">
	import { MoonIcon } from '@lucide/svelte';
	import { Button } from './ui/button';

	const navigationLinks = [
		{
			title: 'Dashboard',
			href: '/dashboard'
		},
		{
			title: 'My Collection',
			href: '/collections'
		},
		{
			title: 'Profile',
			href: '/profile'
		}
	];

	function getInitials(fullName: string): string {
		const names = fullName.split(' ');
		const initials = names.map((name) => name.charAt(0).toUpperCase());
		return initials.join('');
	}

	let { userName } = $props();
</script>

<header class="sticky top-0 z-50 w-full bg-background/90 backdrop-blur-md">
	<div class="mx-auto w-full max-w-7xl">
		<nav class="flex h-20 items-center justify-between gap-4 px-6">
			<Button
				variant="ghost"
				href="/dashboard"
				class="font-heading text-2xl font-semibold uppercase">Stride</Button
			>

			<div class="flex items-center gap-8">
				<ul class="hidden items-center gap-4 sm:flex">
					{#each navigationLinks as link (link.title)}
						<li>
							<Button
								variant="ghost"
								class="tracking-wider text-muted-foreground uppercase hover:text-foreground"
								href={link.href}
							>
								{link.title}
							</Button>
						</li>
					{/each}
				</ul>

				<div class="flex items-center gap-2">
					<Button variant="outline" class="size-10">
						<MoonIcon class="size-5" />
					</Button>

					<!-- Profile user name initial -->
					<Button
						href="/profile"
						variant="outline"
						class="size-10 bg-foreground! font-bold text-background hover:text-background/85"
						>{getInitials(userName)}</Button
					>
				</div>
			</div>
		</nav>
	</div>
</header>
